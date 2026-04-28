import { useState, useEffect, useRef } from 'react';
import { decks } from '@data/decks';
import { DeckProgress, type AnswerQuality } from '@lib/srs';
import { speak } from '@lib/tts';
import { settings } from '@lib/settings';
import type { FlashcardItem } from '@data/types';

type Phase = 'idle' | 'front' | 'back';

export default function FlashcardTrainer() {
  const [activeDeckId, setActiveDeckId] = useState<string | null>(null);
  const [phase, setPhase] = useState<Phase>('idle');
  const [currentCard, setCurrentCard] = useState<FlashcardItem | null>(null);
  const [masteredCount, setMasteredCount] = useState(0);
  const progressRef = useRef<DeckProgress<FlashcardItem> | null>(null);

  const startDeck = (deckId: string) => {
    const deck = decks.find((d) => d.id === deckId);
    if (!deck) return;
    progressRef.current = new DeckProgress(deck.cards);
    setActiveDeckId(deckId);
    setMasteredCount(0);
    showNext();
  };

  const showNext = () => {
    const next = progressRef.current?.pickNext();
    if (next) {
      setCurrentCard(next);
      setPhase('front');
      setMasteredCount(progressRef.current?.masteredCount ?? 0);
      // 自动朗读
      setTimeout(() => {
        speak({
          text: next.es.replace(/[¿¡]/g, '').trim(),
          variant: settings.variant,
          rate: settings.rate,
        });
      }, 200);
    }
  };

  const flip = () => {
    if (phase === 'front') setPhase('back');
  };

  const answer = (quality: AnswerQuality) => {
    if (!currentCard || !progressRef.current) return;
    progressRef.current.answer(currentCard.id, quality);
    showNext();
  };

  // 键盘快捷键
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (phase === 'idle') return;
      if (phase === 'front' && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        flip();
      } else if (phase === 'back') {
        if (e.key === '1') answer('again');
        else if (e.key === '2') answer('hard');
        else if (e.key === '3') answer('good');
        else if (e.key === '4') answer('easy');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [phase, currentCard]);

  const total = activeDeckId ? decks.find((d) => d.id === activeDeckId)?.cards.length ?? 0 : 0;

  return (
    <div className="space-y-6">
      {/* 牌组选择 */}
      <div className="flex gap-3 flex-wrap">
        {decks.map((deck) => (
          <button
            key={deck.id}
            onClick={() => startDeck(deck.id)}
            className={`px-4 py-2 rounded-full font-mono text-xs tracking-wider transition-colors ${
              activeDeckId === deck.id
                ? 'bg-terracotta-deep text-paper'
                : 'bg-ink text-paper hover:bg-terracotta-deep'
            }`}
            title={deck.description}
          >
            {deck.name}
          </button>
        ))}
      </div>

      {phase === 'idle' && (
        <div className="postcard text-center py-16">
          <div className="font-display text-3xl text-terracotta-deep">¡Vamos!</div>
          <div className="mt-2 text-ink-soft">选一个牌组开始练习</div>
        </div>
      )}

      {phase !== 'idle' && currentCard && (
        <>
          {/* 卡片 */}
          <div
            className={`postcard !p-12 sm:!p-16 min-h-[320px] flex flex-col justify-center items-center text-center cursor-pointer ink-shadow-lg transition-colors ${
              phase === 'back' ? 'bg-paper-deep' : ''
            }`}
            onClick={flip}
            role="button"
            tabIndex={0}
          >
            <div className="absolute top-4 left-6 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
              {phase === 'front' ? '西语 → 中文' : '答案'}
            </div>
            <div className="font-display text-5xl font-semibold text-terracotta-deep mb-4">
              {currentCard.es}
            </div>
            {phase === 'back' && (
              <div className="text-2xl text-ink mt-2">{currentCard.zh}</div>
            )}
            {phase === 'front' && (
              <div className="font-mono text-xs text-ink-soft mt-4">点击或按空格翻面</div>
            )}
          </div>

          {/* 评价按钮 */}
          {phase === 'back' && (
            <div className="flex gap-3 justify-center flex-wrap">
              <AnswerButton color="bg-[#f5d4c8]" onClick={() => answer('again')}>
                重来 <kbd>1</kbd>
              </AnswerButton>
              <AnswerButton color="bg-[#f5e4c8]" onClick={() => answer('hard')}>
                难 <kbd>2</kbd>
              </AnswerButton>
              <AnswerButton color="bg-[#d4e5c1]" onClick={() => answer('good')}>
                中 <kbd>3</kbd>
              </AnswerButton>
              <AnswerButton color="bg-[#c1d8e5]" onClick={() => answer('easy')}>
                易 <kbd>4</kbd>
              </AnswerButton>
            </div>
          )}

          <div className="text-center font-mono text-xs text-ink-soft tracking-wider">
            已熟悉 <span className="text-terracotta">{masteredCount}</span> / {total}
          </div>
        </>
      )}
    </div>
  );
}

function AnswerButton({
  children,
  onClick,
  color,
}: {
  children: React.ReactNode;
  onClick: () => void;
  color: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`${color} border border-ink px-6 py-2.5 rounded-full font-display font-medium ink-shadow active:translate-x-0.5 active:translate-y-0.5 active:shadow-none hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-card-hover transition-all`}
    >
      {children}
    </button>
  );
}

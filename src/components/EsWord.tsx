import { useState, useEffect, useRef } from 'react';
import { speak, cancel } from '@lib/tts';
import { settings } from '@lib/settings';

interface Props {
  /** 要朗读的文本(默认就是 children) */
  text?: string;
  /** 显示文本(可与 text 不同,例如显示 ¿qué? 但朗读 qué) */
  children: React.ReactNode;
  /** 不朗读(纯标记,例如 IPA) */
  silent?: boolean;
  /** 朗读结束后的回调 */
  onEnd?: () => void;
}

/**
 * 可点击的西语词
 *
 * 用法(在 .astro / .tsx 里):
 *   <EsWord client:load>hola</EsWord>
 *   <EsWord client:load text="cómo se dice esto">¿Cómo se dice esto?</EsWord>
 */
export default function EsWord({ text, children, silent, onEnd }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [variant, setVariant] = useState(settings.variant);
  const [rate, setRate] = useState(settings.rate);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const off1 = settings.onVariantChange(setVariant);
    const off2 = settings.onRateChange(setRate);
    return () => {
      off1();
      off2();
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (silent) return;

    // 提取要朗读的文本
    let toSpeak = text;
    if (!toSpeak) {
      toSpeak = ref.current?.textContent ?? '';
    }
    // 清掉 ¿? ¡! 这些标点(TTS 引擎不会读出来,但有时会让停顿不自然)
    toSpeak = toSpeak.replace(/[¿¡]/g, '').trim();
    if (!toSpeak) return;

    speak({
      text: toSpeak,
      variant,
      rate,
      onStart: () => setIsPlaying(true),
      onEnd: () => {
        setIsPlaying(false);
        onEnd?.();
      },
      onError: () => setIsPlaying(false),
    });
  };

  return (
    <span
      ref={ref}
      className={`es-word ${isPlaying ? 'is-playing' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick(e as unknown as React.MouseEvent);
        }
      }}
    >
      {children}
    </span>
  );
}

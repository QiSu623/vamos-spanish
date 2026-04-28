import { useState } from 'react';
import { speakSequence, cancel } from '@lib/tts';
import { settings } from '@lib/settings';

interface Props {
  lines: { es: string }[];
}

export default function PlayDialogueButton({ lines }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });

  const play = async () => {
    if (isPlaying) {
      cancel();
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
    setProgress({ current: 0, total: lines.length });
    await speakSequence(
      lines.map((l) => ({ text: l.es.replace(/[¿¡]/g, '').trim() })),
      {
        variant: settings.variant,
        rate: settings.rate,
        onProgress: (idx, total) => setProgress({ current: idx + 1, total }),
      }
    );
    setIsPlaying(false);
  };

  return (
    <button
      onClick={play}
      className="bg-ink text-paper px-4 py-2 rounded-full font-mono text-xs tracking-wider hover:bg-terracotta-deep transition-colors"
    >
      {isPlaying ? `⏸ 停止 (${progress.current}/${progress.total})` : '▶ 整段播放'}
    </button>
  );
}

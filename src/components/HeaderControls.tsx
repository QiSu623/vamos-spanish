import { useState, useEffect } from 'react';
import { settings } from '@lib/settings';
import { checkSpanishSupport } from '@lib/tts';
import type { SpanishVariant } from '@data/types';

export default function HeaderControls() {
  const [variant, setVariantLocal] = useState<SpanishVariant>(settings.variant);
  const [rate, setRateLocal] = useState(settings.rate);
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    setVariantLocal(settings.variant);
    setRateLocal(settings.rate);
    checkSpanishSupport().then(setSupported);
  }, []);

  const onVariantClick = (v: SpanishVariant) => {
    settings.setVariant(v);
    setVariantLocal(v);
  };

  const onRateChange = (r: number) => {
    settings.setRate(r);
    setRateLocal(r);
  };

  return (
    <>
      {supported === false && (
        <div
          className="fixed top-0 left-0 right-0 z-[200] bg-terracotta text-paper px-8 py-3 text-center text-xs font-mono"
          role="alert"
        >
          ⚠ 你的浏览器或系统没有安装西班牙语语音包,点击发音功能不可用。建议使用 Chrome / Edge,或前往系统设置安装西语语音。
        </div>
      )}
      <div className="flex items-center gap-3">
        {/* 变体切换 */}
        <div className="flex bg-paper-deep border border-ink rounded-full p-[3px] font-mono text-xs ink-shadow-sm">
          <button
            onClick={() => onVariantClick('es-ES')}
            className={`px-3.5 py-1.5 rounded-full transition-all font-medium ${
              variant === 'es-ES' ? 'bg-ink text-paper' : 'text-ink-soft'
            }`}
          >
            España
          </button>
          <button
            onClick={() => onVariantClick('es-MX')}
            className={`px-3.5 py-1.5 rounded-full transition-all font-medium ${
              variant === 'es-MX' ? 'bg-ink text-paper' : 'text-ink-soft'
            }`}
          >
            Latam
          </button>
        </div>

        {/* 速度滑块 */}
        <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-ink-soft">
          <span>速度</span>
          <input
            type="range"
            min="0.5"
            max="1.2"
            step="0.05"
            value={rate}
            onChange={(e) => onRateChange(parseFloat(e.target.value))}
            className="w-20 accent-terracotta"
          />
          <span>{rate.toFixed(2)}×</span>
        </div>
      </div>
    </>
  );
}

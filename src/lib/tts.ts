/**
 * TTS 引擎
 *
 * 封装 Web Speech API,处理:
 * - 异步加载语音列表(某些浏览器是异步的)
 * - 西班牙本土 vs 拉美口音切换
 * - 速度控制
 * - 优雅降级(没有西语语音包时通知调用方)
 */

import type { SpanishVariant } from '@data/types';

let voicesCache: SpeechSynthesisVoice[] = [];
let voicesLoaded = false;

/** 等待浏览器加载完语音列表 */
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    let voices = synth.getVoices();
    if (voices.length > 0) {
      voicesCache = voices;
      voicesLoaded = true;
      resolve(voices);
      return;
    }
    // 某些浏览器(尤其 Chrome)需要等 voiceschanged 事件
    synth.addEventListener(
      'voiceschanged',
      () => {
        voices = synth.getVoices();
        voicesCache = voices;
        voicesLoaded = true;
        resolve(voices);
      },
      { once: true }
    );
    // 兜底:1 秒后还没拿到就强制返回
    setTimeout(() => {
      if (!voicesLoaded) {
        voicesCache = synth.getVoices();
        voicesLoaded = true;
        resolve(voicesCache);
      }
    }, 1000);
  });
}

/** 检查浏览器是否支持西语 TTS */
export async function checkSpanishSupport(): Promise<boolean> {
  if (typeof window === 'undefined' || !window.speechSynthesis) return false;
  const voices = await loadVoices();
  return voices.some((v) => v.lang.startsWith('es'));
}

const voiceCache: Map<SpanishVariant, SpeechSynthesisVoice | undefined> = new Map();

/** 选择最匹配的语音 */
function pickVoice(variant: SpanishVariant): SpeechSynthesisVoice | undefined {
  if (voiceCache.has(variant)) return voiceCache.get(variant);

  // 1. 精确匹配
  let voice = voicesCache.find((v) => v.lang === variant);
  // 2. 语言族匹配:任何 es-* 都行
  if (!voice) {
    voice = voicesCache.find((v) => v.lang.startsWith('es'));
  }
  voiceCache.set(variant, voice);
  return voice;
}

export interface SpeakOptions {
  text: string;
  variant?: SpanishVariant;
  rate?: number; // 0.1 - 10,默认 1
  pitch?: number; // 0 - 2,默认 1
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (event: SpeechSynthesisErrorEvent) => void;
}

/** 朗读一段西语文本 */
export async function speak({
  text,
  variant = 'es-ES',
  rate = 0.85,
  pitch = 1,
  onStart,
  onEnd,
  onError,
}: SpeakOptions): Promise<void> {
  if (typeof window === 'undefined' || !window.speechSynthesis) {
    onError?.({ error: 'not-supported' } as SpeechSynthesisErrorEvent);
    return;
  }

  // 取消正在播放的(避免堆积)
  window.speechSynthesis.cancel();

  if (!voicesLoaded) await loadVoices();

  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickVoice(variant);
  if (voice) utterance.voice = voice;
  utterance.lang = variant;
  utterance.rate = rate;
  utterance.pitch = pitch;

  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;
  if (onError) utterance.onerror = onError;

  window.speechSynthesis.speak(utterance);
}

/** 朗读多句,顺序播放 */
export async function speakSequence(
  items: { text: string; pauseAfterMs?: number }[],
  options: Omit<SpeakOptions, 'text'> & { onProgress?: (idx: number, total: number) => void } = {}
): Promise<void> {
  for (let i = 0; i < items.length; i++) {
    const { text, pauseAfterMs = 400 } = items[i];
    options.onProgress?.(i, items.length);
    await new Promise<void>((resolve) => {
      speak({
        ...options,
        text,
        onEnd: () => {
          options.onEnd?.();
          setTimeout(resolve, pauseAfterMs);
        },
      });
    });
  }
}

/** 立刻停止 */
export function cancel(): void {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

/** 调试用:列出所有可用的西语语音 */
export async function listSpanishVoices(): Promise<SpeechSynthesisVoice[]> {
  await loadVoices();
  return voicesCache.filter((v) => v.lang.startsWith('es'));
}

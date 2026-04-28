/**
 * 极简的全局状态(变体 / 速度)
 *
 * 为什么不用 zustand/jotai/redux:
 * - 状态量极小,不需要重型库
 * - Astro 多个 React island 之间无法直接共享 React context
 * - 用浏览器 storage + 自定义事件就够了
 */

import type { SpanishVariant } from '@data/types';

const STORAGE_KEYS = {
  variant: 'vamos:variant',
  rate: 'vamos:rate',
} as const;

const EVENTS = {
  variantChange: 'vamos:variantChange',
  rateChange: 'vamos:rateChange',
} as const;

export type Listener<T> = (value: T) => void;

class SettingsStore {
  private _variant: SpanishVariant = 'es-ES';
  private _rate = 0.85;

  init() {
    if (typeof window === 'undefined') return;
    const v = localStorage.getItem(STORAGE_KEYS.variant);
    const r = localStorage.getItem(STORAGE_KEYS.rate);
    if (v === 'es-ES' || v === 'es-MX') this._variant = v;
    if (r) this._rate = parseFloat(r) || 0.85;
  }

  get variant(): SpanishVariant {
    return this._variant;
  }

  get rate(): number {
    return this._rate;
  }

  setVariant(v: SpanishVariant) {
    this._variant = v;
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.variant, v);
      window.dispatchEvent(new CustomEvent(EVENTS.variantChange, { detail: v }));
    }
  }

  setRate(r: number) {
    this._rate = r;
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.rate, String(r));
      window.dispatchEvent(new CustomEvent(EVENTS.rateChange, { detail: r }));
    }
  }

  onVariantChange(fn: Listener<SpanishVariant>): () => void {
    const handler = (e: Event) => fn((e as CustomEvent<SpanishVariant>).detail);
    window.addEventListener(EVENTS.variantChange, handler);
    return () => window.removeEventListener(EVENTS.variantChange, handler);
  }

  onRateChange(fn: Listener<number>): () => void {
    const handler = (e: Event) => fn((e as CustomEvent<number>).detail);
    window.addEventListener(EVENTS.rateChange, handler);
    return () => window.removeEventListener(EVENTS.rateChange, handler);
  }
}

export const settings = new SettingsStore();

// 客户端立刻初始化
if (typeof window !== 'undefined') {
  settings.init();
}

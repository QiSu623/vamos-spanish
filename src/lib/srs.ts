/**
 * 简化版 SM-2 (SuperMemo 2) 间隔复习算法
 *
 * 这是 Anki 等 SRS 工具的核心算法。
 * 我们这里做了简化:
 * - 不区分"学习中"和"复习中"
 * - 间隔单位是"还要看几张其他卡之后再回到这张"
 *   (而不是真实时间,因为我们是单次会话)
 *
 * 未来如果加用户系统,这套算法可以无缝改成"几天后复习"。
 */

export type AnswerQuality = 'again' | 'hard' | 'good' | 'easy';

export interface CardSrsState {
  /** 用户连续答对次数(0 重置) */
  repetitions: number;
  /** 简易难度系数,1.3 - 2.5 */
  easiness: number;
  /** 距离下次出现还需要看多少张其他卡(单次会话内) */
  intervalRank: number;
  /** 用于排序的位置(数值越小越早出现) */
  position: number;
}

export function initialState(): CardSrsState {
  return {
    repetitions: 0,
    easiness: 2.5,
    intervalRank: 0,
    position: Math.random(), // 初始打乱
  };
}

/** 把"质量"转成 0-5 的数值,SM-2 用 */
const QUALITY_MAP: Record<AnswerQuality, number> = {
  again: 1, // 完全忘了
  hard: 3, // 想起来但费劲
  good: 4, // 顺利想起
  easy: 5, // 太简单
};

/**
 * 根据回答质量更新卡片状态
 *
 * @param state 旧状态
 * @param quality 用户的回答评价
 * @returns 新状态
 */
export function reviewCard(state: CardSrsState, quality: AnswerQuality): CardSrsState {
  const q = QUALITY_MAP[quality];
  const nextState = { ...state };

  if (quality === 'again') {
    // 答错:重置 repetitions,很快再出现
    nextState.repetitions = 0;
    nextState.intervalRank = 1;
  } else {
    nextState.repetitions = state.repetitions + 1;

    // 间隔策略:repetitions 越多,间隔越大
    if (nextState.repetitions === 1) {
      nextState.intervalRank = 3;
    } else if (nextState.repetitions === 2) {
      nextState.intervalRank = 8;
    } else {
      nextState.intervalRank = Math.round(state.intervalRank * state.easiness);
    }
  }

  // 更新难度系数(SM-2 公式简化)
  nextState.easiness = Math.max(
    1.3,
    state.easiness + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  );

  return nextState;
}

/** 一组卡片状态的容器 */
export class DeckProgress<T extends { id: string }> {
  private states: Map<string, CardSrsState> = new Map();
  private currentTime = 0; // 已答题数,用于推进 position

  constructor(public cards: T[]) {
    cards.forEach((c) => this.states.set(c.id, initialState()));
  }

  /** 选下一张要展示的卡 */
  pickNext(): T | null {
    if (this.cards.length === 0) return null;
    let best: T | null = null;
    let bestPos = Infinity;
    for (const card of this.cards) {
      const s = this.states.get(card.id);
      if (!s) continue;
      if (s.position < bestPos) {
        bestPos = s.position;
        best = card;
      }
    }
    return best;
  }

  answer(cardId: string, quality: AnswerQuality): void {
    const old = this.states.get(cardId);
    if (!old) return;
    const next = reviewCard(old, quality);
    next.position = this.currentTime + next.intervalRank + Math.random() * 0.5;
    this.states.set(cardId, next);
    this.currentTime += 1;
  }

  /** 已熟练的卡片数量(repetitions >= 3) */
  get masteredCount(): number {
    let n = 0;
    this.states.forEach((s) => {
      if (s.repetitions >= 3) n += 1;
    });
    return n;
  }

  getState(cardId: string): CardSrsState | undefined {
    return this.states.get(cardId);
  }
}

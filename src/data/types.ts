/**
 * 共享数据类型定义
 *
 * 设计原则:所有学习内容都是结构化数据,
 * 类型安全 + git diff 友好 + 易于程序化生成测验。
 */

/** 西语变体 */
export type SpanishVariant = 'es-ES' | 'es-MX';

/** 词性标签 */
export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'preposition'
  | 'conjunction'
  | 'article'
  | 'numeral'
  | 'interjection'
  | 'phrase';

/** 名词性别 */
export type Gender = 'm' | 'f' | 'mf';

/** 一个词条 */
export interface VocabEntry {
  /** 主键,稳定 ID(用于 SRS 进度记录、跨牌组引用) */
  id: string;
  /** 西语原文(显示用,可带变音符号) */
  es: string;
  /** 中文释义 */
  zh: string;
  /** 英文释义(可选) */
  en?: string;
  /** 词性 */
  pos: PartOfSpeech;
  /** 名词性别(仅 noun 时有意义) */
  gender?: Gender;
  /** 例句(可多个) */
  examples?: ExampleSentence[];
  /** 备注:不规则、词干变化、地区差异等 */
  note?: string;
  /** CEFR 级别 */
  level?: 'A1' | 'A2' | 'B1' | 'B2';
  /** 主题标签,可用于过滤(travel, food, family 等) */
  tags?: string[];
  /** 在不同变体里有不同说法,例如 coche/carro */
  regional?: {
    es?: string;
    mx?: string;
  };
}

/** 例句 */
export interface ExampleSentence {
  es: string;
  zh: string;
}

/** 对话场景 */
export interface DialogueScene {
  id: string;
  title: string;
  /** 用于卡片副标题的简介 */
  meta: string;
  /** 场景标签 */
  tags?: string[];
  level?: 'A1' | 'A2' | 'B1';
  lines: DialogueLine[];
}

export interface DialogueLine {
  /** 说话人代号:A / B / 留空 */
  speaker: string;
  es: string;
  zh: string;
}

/** 闪卡牌组 */
export interface FlashcardDeck {
  id: string;
  name: string;
  description: string;
  /** 这个牌组里的卡片(用 VocabEntry 的 id 引用,或直接内嵌) */
  cards: FlashcardItem[];
}

export interface FlashcardItem {
  id: string;
  es: string;
  zh: string;
  hint?: string;
}

/** 动词变位表 */
export interface ConjugationTable {
  /** 动词原形 */
  infinitive: string;
  zh: string;
  /** 时态 */
  tense: 'present' | 'preterite' | 'imperfect' | 'future' | 'conditional' | 'present_subjunctive';
  /** 不规则备注 */
  note?: string;
  forms: {
    yo: string;
    tu: string;
    el: string;
    nosotros: string;
    vosotros: string;
    ellos: string;
  };
}

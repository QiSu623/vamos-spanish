import type { ConjugationTable } from './types';

/**
 * 动词变位表
 *
 * 当前覆盖现在时陈述式的核心动词。
 * 未来扩展:
 * - tense: 'preterite' / 'imperfect' / 'future' / 'subjunctive'
 * - 添加更多动词:在 conjugations 数组追加
 */

export const conjugations: ConjugationTable[] = [
  // 规则三类
  {
    infinitive: 'hablar',
    zh: '说话',
    tense: 'present',
    note: '规则 -ar 范本',
    forms: {
      yo: 'hablo',
      tu: 'hablas',
      el: 'habla',
      nosotros: 'hablamos',
      vosotros: 'habláis',
      ellos: 'hablan',
    },
  },
  {
    infinitive: 'comer',
    zh: '吃',
    tense: 'present',
    note: '规则 -er 范本',
    forms: {
      yo: 'como',
      tu: 'comes',
      el: 'come',
      nosotros: 'comemos',
      vosotros: 'coméis',
      ellos: 'comen',
    },
  },
  {
    infinitive: 'vivir',
    zh: '住',
    tense: 'present',
    note: '规则 -ir 范本(只在 nosotros/vosotros 与 -er 不同)',
    forms: {
      yo: 'vivo',
      tu: 'vives',
      el: 'vive',
      nosotros: 'vivimos',
      vosotros: 'vivís',
      ellos: 'viven',
    },
  },
  // Super 7 不规则
  {
    infinitive: 'ser',
    zh: '是(本质)',
    tense: 'present',
    note: '不规则 #1 — 身份、国籍、职业、时间',
    forms: {
      yo: 'soy',
      tu: 'eres',
      el: 'es',
      nosotros: 'somos',
      vosotros: 'sois',
      ellos: 'son',
    },
  },
  {
    infinitive: 'estar',
    zh: '是(状态)',
    tense: 'present',
    note: '不规则 #2 — 位置、临时状态、情绪',
    forms: {
      yo: 'estoy',
      tu: 'estás',
      el: 'está',
      nosotros: 'estamos',
      vosotros: 'estáis',
      ellos: 'están',
    },
  },
  {
    infinitive: 'tener',
    zh: '有',
    tense: 'present',
    note: '不规则;tengo hambre/sed/años',
    forms: {
      yo: 'tengo',
      tu: 'tienes',
      el: 'tiene',
      nosotros: 'tenemos',
      vosotros: 'tenéis',
      ellos: 'tienen',
    },
  },
  {
    infinitive: 'ir',
    zh: '去',
    tense: 'present',
    note: '不规则;ir + a + 原形 = 即将做某事',
    forms: {
      yo: 'voy',
      tu: 'vas',
      el: 'va',
      nosotros: 'vamos',
      vosotros: 'vais',
      ellos: 'van',
    },
  },
  {
    infinitive: 'hacer',
    zh: '做/制作',
    tense: 'present',
    note: 'yo 形不规则;天气表达 hace frío/calor',
    forms: {
      yo: 'hago',
      tu: 'haces',
      el: 'hace',
      nosotros: 'hacemos',
      vosotros: 'hacéis',
      ellos: 'hacen',
    },
  },
  {
    infinitive: 'poder',
    zh: '能',
    tense: 'present',
    note: 'o→ue 词干变化',
    forms: {
      yo: 'puedo',
      tu: 'puedes',
      el: 'puede',
      nosotros: 'podemos',
      vosotros: 'podéis',
      ellos: 'pueden',
    },
  },
  {
    infinitive: 'querer',
    zh: '想要',
    tense: 'present',
    note: 'e→ie 词干变化',
    forms: {
      yo: 'quiero',
      tu: 'quieres',
      el: 'quiere',
      nosotros: 'queremos',
      vosotros: 'queréis',
      ellos: 'quieren',
    },
  },
];

export const conjugationsByInfinitive = new Map(
  conjugations.map((c) => [`${c.infinitive}-${c.tense}`, c])
);

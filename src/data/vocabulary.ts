import type { VocabEntry } from './types';

/**
 * 高频词数据
 *
 * 维护说明:
 * - id 一旦确定就不要改(SRS 进度依赖它)
 * - 新增词条按主题分组追加
 * - 想加例句的词,在 examples 数组里加
 * - 想标注地区差异的,用 regional 字段
 *
 * 数据来源:Wiktionary 西语高频词表(基于 27.4M 词影视字幕语料)
 *           + Instituto Cervantes Plan Curricular A1-A2 大纲
 */

export const vocabFunction: VocabEntry[] = [
  { id: 'que', es: 'que', zh: '那个;什么', pos: 'conjunction', level: 'A1' },
  { id: 'de', es: 'de', zh: '的;从', pos: 'preposition', level: 'A1' },
  { id: 'no', es: 'no', zh: '不', pos: 'adverb', level: 'A1' },
  { id: 'a', es: 'a', zh: '到;给', pos: 'preposition', level: 'A1' },
  { id: 'en', es: 'en', zh: '在', pos: 'preposition', level: 'A1' },
  { id: 'y', es: 'y', zh: '和', pos: 'conjunction', level: 'A1' },
  { id: 'un', es: 'un', zh: '一个(阳)', pos: 'article', level: 'A1' },
  { id: 'una', es: 'una', zh: '一个(阴)', pos: 'article', level: 'A1' },
  { id: 'el-art', es: 'el', zh: '(定冠词阳)', pos: 'article', level: 'A1' },
  { id: 'la-art', es: 'la', zh: '(定冠词阴)', pos: 'article', level: 'A1' },
  { id: 'yo', es: 'yo', zh: '我', pos: 'pronoun', level: 'A1' },
  { id: 'tu-pron', es: 'tú', zh: '你', pos: 'pronoun', level: 'A1' },
  { id: 'el-pron', es: 'él', zh: '他', pos: 'pronoun', level: 'A1' },
  { id: 'ella', es: 'ella', zh: '她', pos: 'pronoun', level: 'A1' },
  { id: 'nosotros', es: 'nosotros', zh: '我们', pos: 'pronoun', level: 'A1' },
  { id: 'ustedes', es: 'ustedes', zh: '你们/您们', pos: 'pronoun', level: 'A1' },
  { id: 'con', es: 'con', zh: '和……一起', pos: 'preposition', level: 'A1' },
  { id: 'por', es: 'por', zh: '因为/通过', pos: 'preposition', level: 'A1' },
  { id: 'para', es: 'para', zh: '为了', pos: 'preposition', level: 'A1' },
  { id: 'si', es: 'si', zh: '如果', pos: 'conjunction', level: 'A1' },
  { id: 'pero', es: 'pero', zh: '但是', pos: 'conjunction', level: 'A1' },
  { id: 'o', es: 'o', zh: '或者', pos: 'conjunction', level: 'A1' },
  { id: 'porque', es: 'porque', zh: '因为', pos: 'conjunction', level: 'A1' },
  { id: 'cuando', es: 'cuando', zh: '当', pos: 'conjunction', level: 'A1' },
  { id: 'como', es: 'como', zh: '像/如何', pos: 'adverb', level: 'A1' },
  { id: 'muy', es: 'muy', zh: '非常', pos: 'adverb', level: 'A1' },
  { id: 'mas', es: 'más', zh: '更', pos: 'adverb', level: 'A1' },
  { id: 'tambien', es: 'también', zh: '也', pos: 'adverb', level: 'A1' },
  { id: 'ya', es: 'ya', zh: '已经', pos: 'adverb', level: 'A1' },
  { id: 'aqui', es: 'aquí', zh: '这里', pos: 'adverb', level: 'A1' },
  { id: 'alli', es: 'allí', zh: '那里', pos: 'adverb', level: 'A1' },
  { id: 'hoy', es: 'hoy', zh: '今天', pos: 'adverb', level: 'A1' },
  { id: 'manana-adv', es: 'mañana', zh: '明天', pos: 'adverb', level: 'A1' },
  { id: 'ayer', es: 'ayer', zh: '昨天', pos: 'adverb', level: 'A1' },
  { id: 'bien', es: 'bien', zh: '好', pos: 'adverb', level: 'A1' },
  { id: 'mal', es: 'mal', zh: '坏', pos: 'adverb', level: 'A1' },
];

export const vocabVerbs: VocabEntry[] = [
  {
    id: 'ser',
    es: 'ser',
    zh: '是(本质)',
    pos: 'verb',
    note: '不规则 #1 — 身份/职业/国籍/时间',
    level: 'A1',
    examples: [
      { es: 'Soy de China.', zh: '我来自中国。' },
      { es: 'Es médico.', zh: '他是医生。' },
    ],
  },
  {
    id: 'estar',
    es: 'estar',
    zh: '是(状态/位置)',
    pos: 'verb',
    note: '不规则 #2 — 位置/临时状态/情绪',
    level: 'A1',
    examples: [
      { es: 'Estoy cansado.', zh: '我累了。' },
      { es: 'Está en casa.', zh: '他在家。' },
    ],
  },
  { id: 'tener', es: 'tener', zh: '有', pos: 'verb', note: '不规则;tengo hambre 我饿', level: 'A1' },
  { id: 'haber', es: 'haber', zh: '有(存在)', pos: 'verb', note: 'hay = 存在某物', level: 'A1' },
  { id: 'hacer', es: 'hacer', zh: '做/制作', pos: 'verb', note: '不规则;hace frío 天冷', level: 'A1' },
  { id: 'ir', es: 'ir', zh: '去', pos: 'verb', note: '不规则;ir + a + 原形 = 即将', level: 'A1' },
  { id: 'poder', es: 'poder', zh: '能', pos: 'verb', note: 'o→ue 词干变化', level: 'A1' },
  { id: 'querer', es: 'querer', zh: '想要', pos: 'verb', note: 'e→ie 词干变化', level: 'A1' },
  { id: 'saber', es: 'saber', zh: '知道(知识)', pos: 'verb', note: 'yo: sé', level: 'A1' },
  { id: 'conocer', es: 'conocer', zh: '认识(人/地方)', pos: 'verb', note: 'yo: conozco', level: 'A1' },
  { id: 'decir', es: 'decir', zh: '说', pos: 'verb', note: '不规则', level: 'A1' },
  { id: 'dar', es: 'dar', zh: '给', pos: 'verb', note: '不规则', level: 'A1' },
  { id: 'ver', es: 'ver', zh: '看到', pos: 'verb', note: 'yo: veo', level: 'A1' },
  { id: 'hablar', es: 'hablar', zh: '说话', pos: 'verb', note: '规则 -ar', level: 'A1' },
  { id: 'comer', es: 'comer', zh: '吃', pos: 'verb', note: '规则 -er', level: 'A1' },
  { id: 'vivir', es: 'vivir', zh: '住', pos: 'verb', note: '规则 -ir', level: 'A1' },
  { id: 'trabajar', es: 'trabajar', zh: '工作', pos: 'verb', level: 'A1' },
  { id: 'estudiar', es: 'estudiar', zh: '学习', pos: 'verb', level: 'A1' },
  {
    id: 'gustar',
    es: 'gustar',
    zh: '使……喜欢',
    pos: 'verb',
    note: '反向结构:Me gusta el café',
    level: 'A1',
    examples: [{ es: 'Me gustan los gatos.', zh: '我喜欢猫(复数所以 gustan)。' }],
  },
  { id: 'venir', es: 'venir', zh: '来', pos: 'verb', note: '不规则', level: 'A1' },
  { id: 'salir', es: 'salir', zh: '出去', pos: 'verb', note: 'yo: salgo', level: 'A1' },
  { id: 'llegar', es: 'llegar', zh: '到达', pos: 'verb', level: 'A1' },
  { id: 'pensar', es: 'pensar', zh: '想/认为', pos: 'verb', note: 'e→ie', level: 'A1' },
  { id: 'buscar', es: 'buscar', zh: '找', pos: 'verb', level: 'A1' },
  { id: 'encontrar', es: 'encontrar', zh: '找到', pos: 'verb', note: 'o→ue', level: 'A1' },
];

export const vocabNouns: VocabEntry[] = [
  { id: 'dia', es: 'día', zh: '天', pos: 'noun', gender: 'm', note: '阳性 -a 词', level: 'A1' },
  { id: 'noche', es: 'noche', zh: '夜晚', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'casa', es: 'casa', zh: '家/房子', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'agua', es: 'agua', zh: '水', pos: 'noun', gender: 'f', note: '单数用 el(发音冲突)', level: 'A1' },
  { id: 'cosa', es: 'cosa', zh: '东西', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'tiempo', es: 'tiempo', zh: '时间/天气', pos: 'noun', gender: 'm', level: 'A1' },
  { id: 'vida', es: 'vida', zh: '生活', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'ano', es: 'año', zh: '年', pos: 'noun', gender: 'm', level: 'A1' },
  { id: 'hombre', es: 'hombre', zh: '男人', pos: 'noun', gender: 'm', level: 'A1' },
  { id: 'mujer', es: 'mujer', zh: '女人', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'nino', es: 'niño', zh: '男孩', pos: 'noun', gender: 'm', level: 'A1' },
  { id: 'nina', es: 'niña', zh: '女孩', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'amigo', es: 'amigo', zh: '朋友(男)', pos: 'noun', gender: 'm', level: 'A1' },
  { id: 'amiga', es: 'amiga', zh: '朋友(女)', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'familia', es: 'familia', zh: '家庭', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'padre', es: 'padre', zh: '父亲', pos: 'noun', gender: 'm', level: 'A1' },
  { id: 'madre', es: 'madre', zh: '母亲', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'trabajo', es: 'trabajo', zh: '工作', pos: 'noun', gender: 'm', level: 'A1' },
  { id: 'comida', es: 'comida', zh: '食物/饭', pos: 'noun', gender: 'f', level: 'A1' },
  { id: 'dinero', es: 'dinero', zh: '钱', pos: 'noun', gender: 'm', level: 'A1' },
  {
    id: 'coche',
    es: 'coche',
    zh: '车',
    pos: 'noun',
    gender: 'm',
    regional: { es: 'coche', mx: 'carro' },
    level: 'A1',
  },
  { id: 'calle', es: 'calle', zh: '街道', pos: 'noun', gender: 'f', level: 'A1' },
  {
    id: 'problema',
    es: 'problema',
    zh: '问题',
    pos: 'noun',
    gender: 'm',
    note: '-ma 来自希腊语,阳性',
    level: 'A1',
  },
];

export const vocabAdjectives: VocabEntry[] = [
  { id: 'bueno', es: 'bueno', zh: '好的', pos: 'adjective', level: 'A1' },
  { id: 'malo', es: 'malo', zh: '坏的', pos: 'adjective', level: 'A1' },
  { id: 'grande', es: 'grande', zh: '大的', pos: 'adjective', level: 'A1' },
  { id: 'pequeno', es: 'pequeño', zh: '小的', pos: 'adjective', level: 'A1' },
  { id: 'nuevo', es: 'nuevo', zh: '新的', pos: 'adjective', level: 'A1' },
  { id: 'viejo', es: 'viejo', zh: '旧的/老的', pos: 'adjective', level: 'A1' },
  { id: 'mismo', es: 'mismo', zh: '同一个', pos: 'adjective', level: 'A1' },
  { id: 'otro', es: 'otro', zh: '另一个', pos: 'adjective', level: 'A1' },
  { id: 'mucho', es: 'mucho', zh: '许多', pos: 'adjective', level: 'A1' },
  { id: 'poco', es: 'poco', zh: '少', pos: 'adjective', level: 'A1' },
  { id: 'uno', es: 'uno', zh: '一', pos: 'numeral', level: 'A1' },
  { id: 'dos', es: 'dos', zh: '二', pos: 'numeral', level: 'A1' },
  { id: 'tres', es: 'tres', zh: '三', pos: 'numeral', level: 'A1' },
  { id: 'cuatro', es: 'cuatro', zh: '四', pos: 'numeral', level: 'A1' },
  { id: 'cinco', es: 'cinco', zh: '五', pos: 'numeral', level: 'A1' },
  { id: 'primero', es: 'primero', zh: '第一', pos: 'adjective', level: 'A1' },
  { id: 'ultimo', es: 'último', zh: '最后', pos: 'adjective', level: 'A1' },
];

export const vocabQuestions: VocabEntry[] = [
  { id: 'q-que', es: '¿qué?', zh: '什么?', pos: 'pronoun', level: 'A1' },
  { id: 'q-quien', es: '¿quién?', zh: '谁?', pos: 'pronoun', level: 'A1' },
  { id: 'q-cuando', es: '¿cuándo?', zh: '什么时候?', pos: 'adverb', level: 'A1' },
  { id: 'q-donde', es: '¿dónde?', zh: '哪里?', pos: 'adverb', level: 'A1' },
  { id: 'q-como', es: '¿cómo?', zh: '怎么样?', pos: 'adverb', level: 'A1' },
  { id: 'q-cuanto', es: '¿cuánto?', zh: '多少?', pos: 'adjective', level: 'A1' },
  { id: 'q-cual', es: '¿cuál?', zh: '哪一个?', pos: 'pronoun', level: 'A1' },
  { id: 'q-porque', es: '¿por qué?', zh: '为什么?', pos: 'adverb', level: 'A1' },
];

/** 全部高频词的扁平索引,可按 id 查找 */
export const allVocab: VocabEntry[] = [
  ...vocabFunction,
  ...vocabVerbs,
  ...vocabNouns,
  ...vocabAdjectives,
  ...vocabQuestions,
];

export const vocabById = new Map(allVocab.map((v) => [v.id, v]));

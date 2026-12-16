/**
 * 三国历史时期分段（时间轴用）
 * 184 黄巾起义 — 280 西晋灭吴
 */

export interface EraInfo {
  startYear: number;
  endYear: number;
  /** 阶段名 */
  eraName: string;
  /** 时间轴短标签 */
  shortName: string;
  /** 说明 */
  note: string;
  /** 主导势力色提示（中性，不强绑定） */
  accent: string;
}

export const SANGUO_ERAS: EraInfo[] = [
  { startYear: 184, endYear: 188, eraName: '黄巾起义', shortName: '黄巾', note: '乱世开场', accent: '#d97706' },
  { startYear: 189, endYear: 192, eraName: '董卓之乱', shortName: '董卓', note: '诸侯讨董', accent: '#b45309' },
  { startYear: 193, endYear: 199, eraName: '群雄逐鹿', shortName: '群雄', note: '割据兼并', accent: '#7c3aed' },
  { startYear: 200, endYear: 207, eraName: '官渡前后', shortName: '官渡', note: '曹操定北方', accent: '#2563eb' },
  { startYear: 208, endYear: 219, eraName: '赤壁前后', shortName: '赤壁', note: '三分雏形', accent: '#dc2626' },
  { startYear: 220, endYear: 234, eraName: '三国鼎立', shortName: '鼎立', note: '称帝·北伐', accent: '#16a34a' },
  { startYear: 235, endYear: 262, eraName: '后三国', shortName: '后三国', note: '司马专权', accent: '#0891b2' },
  { startYear: 263, endYear: 280, eraName: '三国归晋', shortName: '归晋', note: '灭蜀灭吴', accent: '#475569' },
];

export function getEraInfo(year: number): EraInfo | undefined {
  return SANGUO_ERAS.find((e) => year >= e.startYear && year <= e.endYear);
}

export const SANGUO_START_YEAR = 184;
export const SANGUO_END_YEAR = 280;

/** 该年对应的政权 / 年号（用于详情与时间轴对照） */
export interface RegimeYear {
  /** 曹魏/东汉（北方） */
  north: string;
  shu?: string;
  wu?: string;
}

const REGIME_TABLE: Array<{ start: number; end: number; north: string; shu?: string; wu?: string }> = [
  { start: 184, end: 188, north: '东汉中平' },
  { start: 189, end: 189, north: '东汉光熹/昭宁' },
  { start: 190, end: 193, north: '东汉初平' },
  { start: 194, end: 195, north: '东汉兴平' },
  { start: 196, end: 220, north: '东汉建安' },
  { start: 220, end: 226, north: '魏黄初', wu: '222年吴称王·黄武' },
  { start: 227, end: 232, north: '魏太和', shu: '蜀建兴', wu: '吴黄武/黄龙' },
  { start: 233, end: 237, north: '魏青龙', shu: '蜀建兴', wu: '吴嘉禾' },
  { start: 238, end: 246, north: '魏景初/正始', shu: '蜀延熙', wu: '吴赤乌' },
  { start: 247, end: 253, north: '魏正始/嘉平', shu: '蜀延熙', wu: '吴赤乌/建兴' },
  { start: 254, end: 262, north: '魏正元/景元', shu: '蜀延熙/景耀', wu: '吴五凤/永安' },
  { start: 263, end: 264, north: '魏景元/咸熙', wu: '吴永安/元兴' },
  { start: 265, end: 274, north: '晋泰始', wu: '吴甘露/建衡' },
  { start: 275, end: 280, north: '晋咸宁', wu: '吴天纪' },
];

export function getRegimeYear(year: number): RegimeYear {
  const hit = REGIME_TABLE.find((r) => year >= r.start && year <= r.end);
  return { north: hit?.north ?? '', shu: hit?.shu, wu: hit?.wu };
}

/**
 * 三国人物时空地图 · 数据类型
 * 时间范围 184（黄巾起义）— 280（西晋灭吴）
 * 内容以《三国志》等正史为主干，《三国演义》经典情节保留并在 source 中标注
 */

export type Faction = 'shu' | 'wei' | 'wu' | 'qun';

/** 名言 / 言语文段 */
export interface Quote {
  text: string;
  source: string;
  kind: 'history' | 'novel'; // history=正史记载 novel=演义虚构或加工
}

/** 典故 */
export interface Anecdote {
  title: string;
  content: string;
  /** 出处（书名+篇目，尽量精确） */
  source: string;
  kind: 'history' | 'novel';
}

/** 人物生平节点 */
export interface FigureEvent {
  /** 公元年份 */
  year: number;
  /** 时年岁数（虚岁，按生年推算，存疑者按通行说法） */
  age: number;
  /** 古地名 */
  location: string;
  /** 现代地名 */
  modernLocation: string;
  /** 经度 */
  lon: number;
  /** 纬度 */
  lat: number;
  /** 当时身份 / 职务 */
  role: string;
  /** 事件经过 */
  description: string;
  /** 名言 */
  quotes?: Quote[];
  /** 典故 */
  anecdotes?: Anecdote[];
  /** 关联战役 ID */
  battle?: string;
}

export interface Figure {
  id: string;
  name: string;
  courtesyName: string; // 字
  pseudonym?: string; // 号 / 别称
  faction: Faction;
  birthYear: number;
  deathYear: number;
  birthplace: string;
  /** 地图标记颜色 */
  color: string;
  /** 一句话标签 */
  tagline: string;
  /** 简介 */
  intro: string;
  events: FigureEvent[];
}

/** 城池 / 地点 */
export interface City {
  name: string;
  modernLocation: string;
  lon: number;
  lat: number;
  /** 是否军事关隘 */
  pass?: boolean;
}

/** 战役交战方 */
export interface BattleSide {
  label: string;
  faction: Faction;
  commanders: string[];
  /** 兵力（史载或估计，无确载则写"不详"） */
  strength: string;
  result: 'win' | 'lose';
}

/** 战役 */
export interface Battle {
  id: string;
  name: string;
  alias?: string[];
  year: number;
  startYear?: number;
  endYear?: number;
  lon: number;
  lat: number;
  location: string;
  modernLocation: string;
  sides: BattleSide[];
  summary: string;
  course: string[];
  consequence: string;
  source: '三国志' | '资治通鉴' | '三国演义';
  /** 演义成分说明（如连环计、借东风等） */
  novelNote?: string;
}

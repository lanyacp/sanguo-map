/**
 * 三国人物数据汇总入口
 * 蜀汉 13 + 曹魏 14 + 东吴 14 + 群雄 4 = 45 人
 */
import type { Figure } from './types';
import { SHU_FIGURES } from './figures-shu';
import { WEI_FIGURES } from './figures-wei';
import { WU_FIGURES } from './figures-wu';
import { QUN_FIGURES } from './figures-qun';

export const FIGURES: Figure[] = [
  ...SHU_FIGURES,
  ...WEI_FIGURES,
  ...WU_FIGURES,
  ...QUN_FIGURES,
];

export { SHU_FIGURES, WEI_FIGURES, WU_FIGURES, QUN_FIGURES };

/** 势力元信息 */
export const FACTION_META: Record<
  Figure['faction'],
  { label: string; color: string; short: string }
> = {
  shu: { label: '蜀汉', color: '#15803d', short: '蜀' },
  wei: { label: '曹魏', color: '#1d4ed8', short: '魏' },
  wu: { label: '东吴', color: '#b91c1c', short: '吴' },
  qun: { label: '群雄', color: '#9333ea', short: '群' },
};

/** 获取在指定年份在世人物（±容差年） */
export function getFiguresAtYear(year: number): Figure[] {
  return FIGURES.filter((f) => year >= f.birthYear && year <= f.deathYear);
}

/** 按 ID 查人物 */
export function getFigure(id: string): Figure | undefined {
  return FIGURES.find((f) => f.id === id);
}

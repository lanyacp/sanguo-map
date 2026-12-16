'use client';

import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { SanguoMap, type MapDisplayMode } from '@/components/sanguo-map';
import { Timeline } from '@/components/timeline';
import { FigureCardOverlay } from '@/components/figure-card-overlay';
import { FigureDetailDialog } from '@/components/figure-detail-dialog';
import { FigureCompareDialog } from '@/components/figure-compare-dialog';
import { BattleDetailDialog } from '@/components/battle-detail-dialog';
import {
  FIGURES,
  FACTION_META,
} from '@/lib/figure-data';
import type { Figure } from '@/lib/types';
import { getBattle } from '@/lib/battles';
import { getRegimeYear } from '@/lib/eras';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, Calendar, Play, Pause, RotateCcw, Map as MapIcon, Layers, GitCompare, Swords, Zap, Flag, Eye, EyeOff } from 'lucide-react';

const FACTION_ORDER: Array<Figure['faction']> = ['shu', 'wei', 'wu', 'qun'];

export default function Home() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapContainerEl, setMapContainerEl] = useState<HTMLDivElement | null>(null);
  const [mapObj, setMapObj] = useState<any>(null);
  /** 稳定的 ref 回调，避免每次渲染都解绑/绑定容器导致浮层反复重算 */
  const setMapEl = useCallback((el: HTMLDivElement | null) => {
    mapContainerRef.current = el;
    setMapContainerEl(el);
  }, []);
  const [year, setYear] = useState(208);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogData, setDialogData] = useState<{ figure: Figure; event: (typeof FIGURES)[0]['events'][0] } | null>(null);
  const [playing, setPlaying] = useState(false);
  const [visibleFigureIds, setVisibleFigureIds] = useState<Set<string>>(
    new Set(FIGURES.map((f) => f.id))
  );
  const [mapMode, setMapMode] = useState<MapDisplayMode>('detailed');
  /** 多人对比模式：选中的人物 ID 列表 */
  const [focusedFigureIds, setFocusedFigureIds] = useState<string[]>([]);
  /** 并排对比弹窗开关 */
  const [compareOpen, setCompareOpen] = useState(false);
  /** 路径模式下当前激活的节点 */
  const [activeNodeKey, setActiveNodeKey] = useState<string | null>(null);
  /** 战役详情弹窗 */
  const [battleDialogOpen, setBattleDialogOpen] = useState(false);
  const [activeBattleId, setActiveBattleId] = useState<string | null>(null);
  const [showBattles, setShowBattles] = useState(true);
  const [showCards, setShowCards] = useState(true);
  /** 窄屏（手机）时收敛地图卡片数量，避免遮住地图 */
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const apply = () => setNarrow(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setYear((y) => {
        if (y >= 280) {
          setPlaying(false);
          return 280;
        }
        return y + 1;
      });
    }, 800);
    return () => clearInterval(timer);
  }, [playing]);

  const currentEvents = useMemo(() => {
    const result: Array<{ figure: Figure; event: Figure['events'][0] }> = [];
    for (const figure of FIGURES) {
      if (!visibleFigureIds.has(figure.id)) continue;
      if (year < figure.birthYear || year > figure.deathYear) continue;
      let best = figure.events[0];
      let bestDiff = Infinity;
      for (const ev of figure.events) {
        const diff = Math.abs(ev.year - year);
        if (diff < bestDiff) {
          bestDiff = diff;
          best = ev;
        }
      }
      if (best && bestDiff <= 5) {
        result.push({ figure, event: best });
      }
    }
    return result;
  }, [year, visibleFigureIds]);

  /** 地图上的事件卡片：只保留 ±2 年内的事件并限制数量，避免低缩放时卡片糊成一片 */
  const mapCards = useMemo(() => {
    const limit = narrow ? 5 : 12;
    return currentEvents
      .map((item) => ({ ...item, diff: Math.abs(item.event.year - year) }))
      .filter((item) => item.diff <= 2)
      .sort((a, b) => a.diff - b.diff)
      .slice(0, limit)
      .map(({ figure, event }) => ({ figure, event }));
  }, [currentEvents, year, narrow]);

  const focusedFigures = useMemo(() => {
    return focusedFigureIds.map((id) => FIGURES.find((f) => f.id === id)).filter((f): f is Figure => !!f);
  }, [focusedFigureIds]);

  const focusedFiguresEvents = useMemo(() => {
    const all: Array<{ figure: Figure; event: Figure['events'][0] }> = [];
    for (const figure of focusedFigures) {
      for (const event of figure.events) {
        all.push({ figure, event });
      }
    }
    return all.sort((a, b) => a.event.year - b.event.year);
  }, [focusedFigures]);

  // 轨迹配色：第一位沿用人物本来的阵营色，后面每位都强制换成与已显示轨迹色相差异明显的颜色
  const pathColorMap = useMemo(() => {
    const toHue = (hex: string) => {
      const h = hex.replace('#', '');
      const r = parseInt(h.slice(0, 2), 16) / 255;
      const g = parseInt(h.slice(2, 4), 16) / 255;
      const b = parseInt(h.slice(4, 6), 16) / 255;
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const d = max - min;
      if (d === 0) return 0;
      let hue = 0;
      if (max === r) hue = ((g - b) / d) % 6;
      else if (max === g) hue = (b - r) / d + 2;
      else hue = (r - g) / d + 4;
      hue *= 60;
      return hue < 0 ? hue + 360 : hue;
    };
    const gap = (a: number, b: number) => {
      const diff = Math.abs(a - b) % 360;
      return Math.min(diff, 360 - diff);
    };
    const ALTERNATES = ['#7c3aed', '#0891b2', '#c2410c', '#be123c', '#4d7c0f', '#1d4ed8', '#a21caf'];
    const used: number[] = [];
    const result = new Map<string, string>();
    focusedFigures.forEach((figure) => {
      let color = figure.color;
      if (used.some((u) => gap(u, toHue(color)) < 45)) {
        const alt = ALTERNATES.find((c) => used.every((u) => gap(u, toHue(c)) >= 45));
        if (alt) color = alt;
      }
      used.push(toHue(color));
      result.set(figure.id, color);
    });
    return result;
  }, [focusedFigures]);

  const figurePaths = useMemo(() => {
    return focusedFigures.map((figure) => ({
      figureId: figure.id,
      figureName: figure.name,
      color: pathColorMap.get(figure.id) ?? figure.color,
      points: figure.events
        .slice()
        .sort((a, b) => a.year - b.year)
        .map((event) => ({
          lon: event.lon,
          lat: event.lat,
          year: event.year,
          location: event.location,
          color: pathColorMap.get(figure.id) ?? figure.color,
        })),
    }));
  }, [focusedFigures, pathColorMap]);

  // 交集检测：不同人物同年（±8年）同地（±5度或现代地名相同）
  const intersections = useMemo(() => {
    if (focusedFiguresEvents.length < 2) return [];
    const result: Array<{
      figureA: Figure; eventA: Figure['events'][0];
      figureB: Figure; eventB: Figure['events'][0];
      distance: number; yearDiff: number;
    }> = [];
    for (let i = 0; i < focusedFiguresEvents.length; i++) {
      for (let j = i + 1; j < focusedFiguresEvents.length; j++) {
        const a = focusedFiguresEvents[i];
        const b = focusedFiguresEvents[j];
        if (a.figure.id === b.figure.id) continue;
        const yearDiff = Math.abs(a.event.year - b.event.year);
        if (yearDiff > 8) continue;
        const dist = Math.sqrt(
          Math.pow(a.event.lon - b.event.lon, 2) +
          Math.pow(a.event.lat - b.event.lat, 2)
        );
        const sameLocation = a.event.modernLocation === b.event.modernLocation;
        if (dist > 5 && !sameLocation) continue;
        result.push({
          figureA: a.figure, eventA: a.event,
          figureB: b.figure, eventB: b.event,
          distance: dist, yearDiff,
        });
      }
    }
    return result;
  }, [focusedFiguresEvents]);

  const activeEventKeys = useMemo(() => {
    if (focusedFigures.length === 0) return new Set<string>();
    const keys = new Set<string>();
    for (const figure of focusedFigures) {
      const found = figure.events
        .slice()
        .sort((a, b) => Math.abs(a.year - year) - Math.abs(b.year - year))[0];
      if (found && Math.abs(found.year - year) <= 5) {
        keys.add(`${figure.id}-${found.year}`);
      }
    }
    return keys;
  }, [focusedFigures, year]);

  const highlightPoints = useMemo(() => {
    return currentEvents.map(({ figure, event }) => ({
      lon: event.lon,
      lat: event.lat,
      color: pathColorMap.get(figure.id) ?? figure.color,
      id: `${figure.id}-${event.year}`,
    }));
  }, [currentEvents, pathColorMap]);

  const handleCardSelect = (id: string) => {
    setSelectedEventId(id);
    const searchList = focusedFigureIds.length > 0 ? focusedFiguresEvents : currentEvents;
    const found = searchList.find(
      ({ figure, event }) => `${figure.id}-${event.year}` === id
    );
    if (found) {
      setDialogData(found);
      setDialogOpen(true);
      if (focusedFigureIds.length > 0) {
        setYear(found.event.year);
      }
    }
  };

  const toggleFocusedFigure = (figureId: string) => {
    setFocusedFigureIds((prev) => {
      if (prev.includes(figureId)) {
        return prev.filter((id) => id !== figureId);
      }
      if (prev.length >= 5) return prev;
      const figure = FIGURES.find((f) => f.id === figureId);
      if (figure) {
        setYear(figure.events[0]?.year || figure.birthYear + 20);
      }
      return [...prev, figureId];
    });
    setActiveNodeKey(null);
  };

  const handleNodeClick = (figureId: string, eventYear: number) => {
    const figure = FIGURES.find((f) => f.id === figureId);
    if (!figure) return;
    const event = figure.events.find((e) => e.year === eventYear);
    if (!event) return;
    const key = `${figureId}-${eventYear}`;
    setActiveNodeKey(key);
    setYear(event.year);
    setDialogData({ figure, event });
    setDialogOpen(true);
    setSelectedEventId(key);
  };

  const clearFocusedFigures = () => {
    setFocusedFigureIds([]);
    setActiveNodeKey(null);
  };

  const handleBattleClick = (battleId: string) => {
    setActiveBattleId(battleId);
    const battle = getBattle(battleId);
    if (battle) setYear(battle.year);
    setBattleDialogOpen(true);
  };

  const toggleFigure = (id: string) => {
    setVisibleFigureIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const nearbyEvents = useMemo(() => {
    const list: Array<{ figure: Figure; event: Figure['events'][0]; diff: number }> = [];
    for (const figure of FIGURES) {
      if (!visibleFigureIds.has(figure.id)) continue;
      for (const ev of figure.events) {
        const diff = ev.year - year;
        if (Math.abs(diff) <= 10) {
          list.push({ figure, event: ev, diff });
        }
      }
    }
    return list.sort((a, b) => Math.abs(a.diff) - Math.abs(b.diff));
  }, [year, visibleFigureIds]);

  const livingFigures = useMemo(() => {
    return FIGURES.filter(
      (f) => visibleFigureIds.has(f.id) && year >= f.birthYear && year <= f.deathYear
    );
  }, [year, visibleFigureIds]);

  const regime = getRegimeYear(year);

  return (
    <main className="min-h-screen flex flex-col sanguo-paper-bg">
      <header className="border-b border-stone-300 bg-white/90 backdrop-blur-md">
        <div className="max-w-[1700px] mx-auto px-6 py-3 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-baseline gap-3">
            <h1
              className="text-2xl md:text-3xl font-bold text-stone-900"
              style={{ fontFamily: 'var(--font-serif-sc), serif' }}
            >
              三国人物时空地图
            </h1>
            <span
              className="text-sm text-stone-500 italic hidden md:inline"
              style={{ fontFamily: 'var(--font-serif-sc), serif' }}
            >
              · 汉末风云 ·
            </span>
            <span className="text-xs text-stone-500 hidden lg:inline">
              {FIGURES.length} 位人物 · 真实中国地理底图 · 184—280 年
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-1.5">
            <Badge variant="outline" className="hidden sm:flex">
              <Users className="w-3 h-3 mr-1" />
              {livingFigures.length} 位在世
            </Badge>
            <Badge variant="outline" className="hidden sm:flex">
              <Swords className="w-3 h-3 mr-1" />
              {currentEvents.length} 处事件
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setPlaying((p) => !p)}
              className="whitespace-nowrap text-stone-700 hover:text-stone-900 hover:bg-stone-100"
            >
              {playing ? <Pause className="w-4 h-4 mr-1" /> : <Play className="w-4 h-4 mr-1" />}
              {playing ? '暂停' : '播放'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setPlaying(false);
                setYear(208);
              }}
              className="whitespace-nowrap text-stone-700 hover:text-stone-900 hover:bg-stone-100"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              重置
            </Button>
            {/* 地图显示模式切换 */}
            <div className="flex items-center bg-white border border-stone-300 rounded-md overflow-hidden">
              <button
                onClick={() => setMapMode('simple')}
                className={`whitespace-nowrap flex items-center px-2.5 py-1 text-xs transition-colors ${
                  mapMode === 'simple'
                    ? 'bg-stone-800 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
                title="简洁模式：只显示主要城池"
              >
                <MapIcon className="w-3 h-3 mr-1" />
                简洁
              </button>
              <button
                onClick={() => setMapMode('detailed')}
                className={`whitespace-nowrap flex items-center px-2.5 py-1 text-xs transition-colors ${
                  mapMode === 'detailed'
                    ? 'bg-stone-800 text-white'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
                title="详细模式：显示所有省份名称和行政界"
              >
                <Layers className="w-3 h-3 mr-1" />
                行政区
              </button>
            </div>
            <button
              onClick={() => setShowBattles((v) => !v)}
              className={`whitespace-nowrap flex items-center px-2.5 py-1 text-xs rounded-md border transition-colors ${
                showBattles
                  ? 'bg-red-700 text-white border-red-700'
                  : 'bg-white text-stone-600 border-stone-300 hover:text-stone-900'
              }`}
              title="显示/隐藏战役旗帜（只显示当前年份前后 15 年内的战役）"
            >
              <Flag className="w-3 h-3 mr-1" />
              战役
            </button>
            <button
              onClick={() => setShowCards((v) => !v)}
              className={`whitespace-nowrap flex items-center px-2.5 py-1 text-xs rounded-md border transition-colors ${
                showCards
                  ? 'bg-stone-800 text-white border-stone-800'
                  : 'bg-white text-stone-600 border-stone-300 hover:text-stone-900'
              }`}
              title="显示/隐藏人物卡片（关掉后地图只剩圆点、路线和地名）"
            >
              {showCards ? <Eye className="w-3 h-3 mr-1" /> : <EyeOff className="w-3 h-3 mr-1" />}
              人物卡片
            </button>
            {/* 多人对比 */}
            {focusedFigureIds.length > 0 && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCompareOpen(true)}
                  disabled={focusedFigureIds.length < 2}
                  title={
                    focusedFigureIds.length < 2
                      ? '请再选一位人物（至少 2 位）即可并排对比'
                      : '并排查看这些人物「本年」的活动地点与事迹'
                  }
                  className="whitespace-nowrap text-amber-600 hover:text-amber-800 hover:bg-amber-50 disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-amber-600"
                >
                  <Zap className="w-4 h-4 mr-1" />
                  并排看这一年 ({focusedFigureIds.length})
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFocusedFigures}
                  className="whitespace-nowrap text-red-600 hover:text-red-800 hover:bg-red-50"
                >
                  清空对比 ({focusedFigureIds.length})
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-[1700px] w-full mx-auto px-4 md:px-6 py-4 flex gap-4">
        {/* 左侧人物列表（按势力分组） */}
        <aside className="hidden lg:flex flex-col w-60 flex-shrink-0">
          <div className="rounded-lg border border-stone-300 bg-white/80 backdrop-blur-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-stone-300 bg-stone-50">
              <h2 className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                人物 ({FIGURES.length})
              </h2>
              <p className="text-[11px] text-stone-500 mt-0.5">
                {focusedFigureIds.length > 0 ? (
                  <button
                    onClick={clearFocusedFigures}
                    className="text-red-700 hover:text-red-900 underline"
                  >
                    ← 返回全部人物 (已选 {focusedFigureIds.length}/5)
                  </button>
                ) : (
                  '点击圆点显隐，点姓名加入对比（可多选）'
                )}
              </p>
            </div>
            <ScrollArea className="h-[calc(100vh-280px)]">
              <div className="p-2 space-y-1">
                {FACTION_ORDER.map((faction) => {
                  const members = FIGURES.filter((f) => f.faction === faction);
                  const meta = FACTION_META[faction];
                  return (
                    <div key={faction}>
                      <div
                        className="flex items-center gap-1.5 px-2 py-1 text-[11px] font-bold sticky top-0 bg-white/95 backdrop-blur-sm z-10"
                        style={{ color: meta.color }}
                      >
                        <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: meta.color }} />
                        {meta.label}
                        <span className="text-stone-400 font-normal">{members.length}</span>
                      </div>
                      {members.map((figure) => {
                        const visible = visibleFigureIds.has(figure.id);
                        const isAlive = year >= figure.birthYear && year <= figure.deathYear;
                        const isFocused = focusedFigureIds.includes(figure.id);
                        return (
                          <div
                            key={figure.id}
                            className={`rounded-md transition-colors ${
                              isFocused
                                ? 'bg-amber-50 ring-1 ring-amber-400'
                                : visible
                                ? 'bg-stone-50 hover:bg-stone-100'
                                : 'opacity-40 hover:opacity-70'
                            }`}
                          >
                            <div className="flex items-center gap-1 px-2 py-1.5">
                              <button
                                onClick={() => toggleFigure(figure.id)}
                                className="flex-shrink-0 p-0.5"
                                title={visible ? '隐藏该人物' : '显示该人物'}
                              >
                                <span
                                  className="w-3 h-3 rounded-full block"
                                  style={{
                                    backgroundColor: figure.color,
                                    opacity: visible ? 1 : 0.3,
                                    boxShadow: visible ? `0 0 6px ${figure.color}` : 'none',
                                  }}
                                />
                              </button>
                              <button
                                onClick={() => toggleFocusedFigure(figure.id)}
                                className={`flex-1 text-left text-sm font-medium hover:text-amber-700 transition-colors ${
                                  isFocused ? 'text-amber-700' : 'text-stone-900'
                                }`}
                                title={isFocused ? '退出年谱视图' : '查看该人物年谱'}
                              >
                                {figure.name}
                                {isFocused && <span className="ml-1 text-[10px] text-amber-600">▸年谱</span>}
                              </button>
                              {isAlive && visible && !isFocused && (
                                <Badge variant="secondary" className="text-[9px] px-1 py-0 h-4">
                                  在世
                                </Badge>
                              )}
                            </div>
                            <div className="text-[10px] text-stone-500 mb-1 tabular-nums ml-6">
                              {figure.birthYear}—{figure.deathYear}
                              {isFocused && (
                                <span className="ml-1 text-amber-600">
                                  · {figure.events.length}个节点
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
          </div>
        </aside>

        {/* 主区域：地图 + 时间轴 */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {/* 时间轴（放在地图上方，打开即可见、方便拖动） */}
          <div className="rounded-xl border border-stone-300 bg-white/90 backdrop-blur-sm px-5 py-4 shadow-sm flex-shrink-0">
            <Timeline
              year={year}
              onChange={setYear}
              onBattleClick={handleBattleClick}
            />
          </div>

          {/* 地图 */}
          <div
            ref={setMapEl}
            className="relative flex-1 min-h-0 rounded-xl overflow-hidden border-2 border-stone-400 bg-white shadow-md"
            style={{ minHeight: '500px' }}
          >
            <SanguoMap
              displayMode={mapMode}
              highlightPoints={highlightPoints}
              figurePaths={figurePaths}
              intersections={intersections}
              onNodeClick={handleNodeClick}
              onPointClick={handleCardSelect}
              activeNodeKey={activeNodeKey}
              activeEventKeys={activeEventKeys}
              showBattles={showBattles}
              nearYear={year}
              hostElement={mapContainerEl}
              onMapInstance={setMapObj}
              onBattleClick={handleBattleClick}
              activeBattleId={activeBattleId}
            />
            <FigureCardOverlay
              events={focusedFigureIds.length > 0 ? focusedFiguresEvents : mapCards}
              selectedId={selectedEventId}
              onSelect={handleCardSelect}
              mapContainer={mapContainerEl}
              map={mapObj}
              hidden={!showCards}
              figurePathMode={focusedFigureIds.length > 0}
              activeEventKeys={activeEventKeys}
            />

            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm rounded-md px-2.5 py-1 text-[11px] text-stone-700 border border-stone-300 max-w-[60%] z-10">
              {focusedFigures.length > 0 ? (
                <span>
                  对比 {focusedFigures.map((f) => (
                    <span key={f.id} style={{ color: f.color }} className="font-bold mr-1">{f.name}</span>
                  ))}
                  {intersections.length > 0 && (
                    <span className="ml-2 text-amber-700 font-bold">⚡ {intersections.length} 处交集</span>
                  )}
                  <span className="ml-2 text-stone-500 text-[11px]">仅显示所选人物轨迹</span>
                </span>
              ) : (
                '🗺️ 点击人物圆点或卡片看其当年事迹 · 点击旗帜看战役'
              )}
            </div>

            <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm rounded-md px-3 py-1.5 border border-stone-300 text-right">
              <div className="text-[10px] text-stone-500">当前年份</div>
              <div className="text-xl font-bold text-stone-900 tabular-nums leading-none">
                {year}
              </div>
              <div className="text-[9px] text-stone-500 mt-0.5">
                {regime.north}
                {regime.shu ? ` · 蜀${regime.shu}` : ''}
                {regime.wu ? ` · 吴${regime.wu}` : ''}
              </div>
            </div>

            {focusedFigureIds.length === 0 && currentEvents.length === 0 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white/95 border border-stone-300 rounded-md px-4 py-2 text-sm text-stone-700 backdrop-blur-sm">
                该年份附近无人物事件记录，请拖动时间轴查看其他年份
              </div>
            )}
          </div>
        </div>

        {/* 右侧：事件列表 */}
        <aside className="hidden xl:flex flex-col w-72 flex-shrink-0">
          <div className="rounded-lg border border-stone-300 bg-white/80 backdrop-blur-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-stone-300 bg-stone-50">
              <h2 className="text-sm font-bold text-stone-900 flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                {focusedFigures.length > 0 ? (
                  <span>
                    轨迹对比
                    <span className="text-xs font-normal text-stone-500 ml-1">（{focusedFiguresEvents.length} 个事件 · {intersections.length} 交集）</span>
                  </span>
                ) : (
                  '附近事件（±10年）'
                )}
              </h2>
              <p className="text-[11px] text-stone-500 mt-0.5">
                {focusedFigures.length > 0 ? '按时间排列，⚡为交集事件' : '点击查看详情'}
              </p>
            </div>
            <ScrollArea className="h-[calc(100vh-280px)]">
              <div className="p-2 space-y-2">
                {focusedFigures.length > 0 ? (
                  focusedFiguresEvents.map(({ figure, event }, idx) => {
                    const key = `${figure.id}-${event.year}`;
                    const id = `${key}-${idx}`;
                    const isActive = activeEventKeys.has(key) || activeNodeKey === key;
                    const poetSeq = figure.events
                      .slice()
                      .sort((a, b) => a.year - b.year)
                      .findIndex((e) => e.year === event.year) + 1;
                    const isIntersection = intersections.some(
                      (inter) =>
                        (inter.figureA.id === figure.id && inter.eventA.year === event.year) ||
                        (inter.figureB.id === figure.id && inter.eventB.year === event.year)
                    );
                    return (
                      <button
                        key={id}
                        onClick={() => handleNodeClick(figure.id, event.year)}
                        className={`w-full text-left rounded-md p-2 border-l-2 transition-colors ${
                          isActive ? 'bg-amber-100 ring-1 ring-amber-400' : 'bg-stone-50 hover:bg-stone-100'
                        } ${isIntersection ? 'ring-1 ring-amber-400' : ''}`}
                        style={{ borderColor: pathColorMap.get(figure.id) ?? figure.color }}
                      >
                        <div className="flex items-baseline gap-1.5 mb-0.5">
                          <span
                            className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold text-white flex-shrink-0"
                            style={{ backgroundColor: pathColorMap.get(figure.id) ?? figure.color }}
                            title={`${figure.name} 第${poetSeq}站`}
                          >
                            {poetSeq}
                          </span>
                          <span className="font-bold text-sm" style={{ color: pathColorMap.get(figure.id) ?? figure.color }}>
                            {figure.name}
                          </span>
                          <span className="font-bold text-sm tabular-nums text-stone-700">
                            {event.year}年
                          </span>
                          <span className="text-[10px] text-stone-500 tabular-nums">
                            ({event.age}岁)
                          </span>
                          {isIntersection && (
                            <Badge className="text-[9px] px-1 py-0 h-4 ml-auto bg-amber-500 text-white">
                              ⚡交集
                            </Badge>
                          )}
                          {isActive && !isIntersection && (
                            <Badge variant="default" className="text-[9px] px-1 py-0 h-4 ml-auto">
                              当前
                            </Badge>
                          )}
                        </div>
                        <div className="text-[11px] text-stone-700 ml-5">
                          📍 {event.location} · {event.role}
                        </div>
                        {event.battle && (
                          <div className="text-[10px] text-red-700 ml-5 mt-0.5">
                            ⚔ {getBattle(event.battle)?.name}
                          </div>
                        )}
                      </button>
                    );
                  })
                ) : nearbyEvents.length === 0 ? (
                  <div className="text-center text-xs text-stone-400 py-8">
                    附近无人物事件
                  </div>
                ) : (
                  nearbyEvents.map(({ figure, event, diff }, idx) => {
                    const id = `${figure.id}-${event.year}-${idx}`;
                    return (
                      <button
                        key={id}
                        onClick={() => {
                          setYear(event.year);
                          setDialogData({ figure, event });
                          setDialogOpen(true);
                          setSelectedEventId(`${figure.id}-${event.year}`);
                        }}
                        className="w-full text-left rounded-md p-2 border-l-2 bg-stone-50 hover:bg-stone-100 transition-colors"
                        style={{ borderColor: pathColorMap.get(figure.id) ?? figure.color }}
                      >
                        <div className="flex items-baseline gap-1.5 mb-0.5">
                          <span className="font-bold text-sm" style={{ color: pathColorMap.get(figure.id) ?? figure.color }}>
                            {figure.name}
                          </span>
                          <span className="text-[11px] text-stone-500 tabular-nums">
                            {event.year}年
                          </span>
                          {diff === 0 ? (
                            <Badge variant="default" className="text-[9px] px-1 py-0 h-4 ml-auto">
                              本年
                            </Badge>
                          ) : (
                            <span className="text-[10px] text-stone-500 ml-auto tabular-nums">
                              {diff > 0 ? `+${diff}` : diff}年
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-stone-700">
                          📍 {event.location} · {event.role}
                        </div>
                        {event.battle && (
                          <div className="text-[10px] text-red-700 mt-0.5">
                            ⚔ {getBattle(event.battle)?.name}
                          </div>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </ScrollArea>
          </div>
        </aside>
      </div>

      <FigureDetailDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        figure={dialogData?.figure ?? null}
        event={dialogData?.event ?? null}
      />

      <FigureCompareDialog
        open={compareOpen}
        onOpenChange={setCompareOpen}
        figures={focusedFigures}
        year={year}
      />

      <BattleDetailDialog
        open={battleDialogOpen}
        onOpenChange={setBattleDialogOpen}
        battleId={activeBattleId}
      />

      {/* 移动端人物选择 */}
      <div className="lg:hidden border-t border-stone-300 bg-white/90 backdrop-blur-sm px-4 py-2">
        <div className="flex gap-1.5 overflow-x-auto custom-scroll">
          {FIGURES.map((figure) => {
            const visible = visibleFigureIds.has(figure.id);
            const isFocused = focusedFigureIds.includes(figure.id);
            return (
              <div
                key={figure.id}
                className={`flex-shrink-0 flex items-center gap-1 pl-1.5 pr-2 py-1 rounded-full text-xs border ${
                  isFocused
                    ? 'bg-amber-100 border-amber-400 text-amber-900 ring-1 ring-amber-400'
                    : visible
                    ? 'bg-amber-50/60 border-stone-300 text-stone-800'
                    : 'bg-transparent border-stone-300 text-stone-400'
                }`}
                style={{ borderColor: isFocused ? undefined : visible ? figure.color : undefined }}
              >
                <button
                  onClick={() => toggleFigure(figure.id)}
                  className="flex items-center justify-center w-3.5 h-3.5 rounded-full"
                  title={visible ? '隐藏该人物' : '显示该人物'}
                >
                  <span
                    className="w-2 h-2 rounded-full block"
                    style={{ backgroundColor: figure.color, opacity: visible ? 1 : 0.3 }}
                  />
                </button>
                <button
                  onClick={() => toggleFocusedFigure(figure.id)}
                  className="whitespace-nowrap"
                  title={isFocused ? '退出对比' : '加入对比（看生平轨迹）'}
                >
                  {figure.name}
                  {isFocused && <span className="ml-0.5 text-[10px]">▸</span>}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

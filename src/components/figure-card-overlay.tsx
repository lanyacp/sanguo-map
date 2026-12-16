'use client';

import { useEffect, useState, useRef } from 'react';
import type { Map as MapLibreMap } from 'maplibre-gl';
import type { Figure, FigureEvent } from '@/lib/types';

const CARD_W = 104;
const CARD_H = 62;
/** 卡片避让偏移：优先放在原位，其次上下左右错开，避免文字卡片互相压住 */
const CARD_OFFSETS: Array<[number, number]> = [
  [0, 0], [0, -CARD_H], [-58, 0], [58, 0], [0, CARD_H],
  [-58, -CARD_H], [58, -CARD_H], [-58, CARD_H], [58, CARD_H],
  [0, -2 * CARD_H], [-116, 0], [116, 0], [0, 2 * CARD_H],
  [-116, -CARD_H], [116, -CARD_H], [-116, CARD_H], [116, CARD_H],
];

function spreadCards<T extends { x: number; y: number }>(items: T[]): T[] {
  const placed: Array<{ x: number; y: number }> = [];
  const collides = (x: number, y: number) =>
    placed.some((p) => Math.abs(p.x - x) < CARD_W && Math.abs(p.y - y) < CARD_H);

  return items.map((item) => {
    for (const [dx, dy] of CARD_OFFSETS) {
      const x = item.x + dx;
      const y = item.y + dy;
      if (!collides(x, y)) {
        placed.push({ x, y });
        return { ...item, x, y };
      }
    }
    placed.push({ x: item.x, y: item.y });
    return item;
  });
}

interface FigureCardOverlayProps {
  events: Array<{ figure: Figure; event: FigureEvent }>;
  selectedId?: string | null;
  onSelect: (id: string) => void;
  /** 地图容器 ref（用于获取 maplibre map 实例） */
  mapContainer?: HTMLElement | null;
  /** 地图实例（由地图组件直接下发，缩放/拖动时用它重算位置） */
  map?: MapLibreMap | null;
  figurePathMode?: boolean;
  /** 外部开关：隐藏全部卡片 */
  hidden?: boolean;
  activeEventKeys?: Set<string>;
}

export function FigureCardOverlay({
  events,
  selectedId,
  onSelect,
  mapContainer,
  map,
  figurePathMode = false,
  hidden = false,
  activeEventKeys,
}: FigureCardOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [cards, setCards] = useState<Array<{
    id: string;
    figure: Figure;
    event: FigureEvent;
    x: number;
    y: number;
    order: number;
    isActive?: boolean;
  }>>([]);

  // 路径模式下不显示卡片（地图上已有序号节点）；外部开关关闭时也全部隐藏
  const effectiveEvents = figurePathMode || hidden ? [] : events;

  // 更新卡片位置（地图实例可能晚于本组件就绪，做短轮询等待；滚动用 rAF 节流）
  useEffect(() => {
    let disposed = false;
    let rafId = 0;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;
    let boundMap: MapLibreMap | null = null;

    const update = (map: MapLibreMap) => {
      // 同位置分组
      const groups = new Map<string, typeof effectiveEvents>();
      effectiveEvents.forEach(({ figure, event }) => {
        const key = `${event.lon.toFixed(2)}-${event.lat.toFixed(2)}`;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push({ figure, event });
      });

      const result: Array<{
        id: string;
        figure: Figure;
        event: FigureEvent;
        x: number;
        y: number;
        order: number;
        isActive?: boolean;
      }> = [];

      groups.forEach((group) => {
        group.forEach(({ figure, event }, idx) => {
          const id = `${figure.id}-${event.year}`;
          const pt = map.project([event.lon, event.lat]);
          // 同位置错开
          const offsetY = -idx * 50;
          result.push({
            id, figure, event,
            x: pt.x,
            y: pt.y + offsetY,
            order: idx,
            isActive: activeEventKeys?.has(id) ?? false,
          });
        });
      });
      setCards(spreadCards(result));
    };

    const onMove = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (!disposed && boundMap) update(boundMap);
      });
    };

    const viewEvents = ['move', 'zoom', 'moveend', 'zoomend', 'rotate', 'pitch', 'resize'] as const;

    const unbind = () => {
      if (!boundMap) return;
      viewEvents.forEach((ev) => boundMap!.off(ev as never, onMove));
      boundMap = null;
    };

    const bind = (map: MapLibreMap) => {
      if (boundMap === map) {
        update(map);
        return;
      }
      unbind();
      boundMap = map;
      viewEvents.forEach((ev) => map.on(ev as never, onMove));
      update(map);
    };

    const resolveMap = (): MapLibreMap | null =>
      (map as MapLibreMap | null) ??
      ((mapContainer as unknown as { _maplibreMap?: MapLibreMap })?._maplibreMap ?? null);

    const tryBind = (attempt = 0) => {
      if (disposed) return;
      const m = resolveMap();
      if (m) {
        bind(m);
        return;
      }
      if (attempt < 40) {
        retryTimer = setTimeout(() => tryBind(attempt + 1), 150);
      }
    };

    if (effectiveEvents.length === 0) {
      setCards([]);
    }
    tryBind();

    return () => {
      disposed = true;
      if (retryTimer) clearTimeout(retryTimer);
      if (rafId) cancelAnimationFrame(rafId);
      unbind();
    };
  }, [effectiveEvents, mapContainer, map, activeEventKeys]);

  return (
    <div ref={overlayRef} className="absolute inset-0 pointer-events-none z-20">
      {cards.map(({ id, figure, event, x, y, order, isActive }) => {
        const isSelected = selectedId === id;
        return (
          <div
            key={id}
            className="absolute pointer-events-auto cursor-pointer"
            style={{
              left: `${x}px`,
              top: `${y}px`,
              transform: 'translate(-50%, -110%)',
              zIndex: isSelected || isActive ? 30 : 10 + order,
            }}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(id);
            }}
          >
            <div
              className={`relative rounded shadow-sm border backdrop-blur-md px-2 py-1.5 min-w-[86px] max-w-[120px] hover:scale-105 transition-transform ${
                isActive ? 'bg-amber-200' : 'bg-white/95'
              }`}
              style={{
                borderColor: figure.color,
                boxShadow: `0 2px 6px ${figure.color}40`,
              }}
            >
              <div className="flex items-center gap-0.5 mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: figure.color }} />
                <span
                  className="font-semibold text-[12px]"
                  style={{ color: isActive ? '#713f12' : '#1c1917', fontFamily: 'var(--font-serif-sc), "Kaiti SC", serif' }}
                >
                  {figure.name}
                </span>
                <span
                  className="text-[9px] tabular-nums"
                  style={{ color: isActive ? '#78350f' : '#57534e' }}
                >
                  {event.age}岁
                </span>
              </div>
              <div
                className="text-[10px] mb-0.5 tabular-nums"
                style={{ color: isActive ? '#78350f' : '#44403c' }}
              >
                <span className="font-medium" style={{ color: figure.color }}>
                  {event.year}年
                </span>
                {' · '}
                <span style={{ color: isActive ? '#78350f' : '#1c1917' }}>
                  {event.location}
                </span>
              </div>
              <div
                className="text-[10px] leading-tight"
                style={{ color: isActive ? '#78350f' : '#44403c' }}
              >
                <span style={{ color: isActive ? '#92400e' : '#a8a29e' }}>身份：</span>
                {event.role}
              </div>
              <div
                className="absolute left-1/2 -bottom-0.5 -translate-x-1/2 w-1.5 h-1.5 rotate-45 border-r border-b"
                style={{
                  backgroundColor: isActive ? '#fbbf24' : '#fff',
                  borderColor: figure.color,
                }}
              />
              {event.battle && (
                <div
                  className="absolute -top-1 -right-1 w-3 h-3 rounded-full text-[7px] font-bold text-white flex items-center justify-center"
                  style={{ backgroundColor: figure.color }}
                  title="该年有重大战役"
                >
                  ⚔
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

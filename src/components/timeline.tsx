'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { SANGUO_START_YEAR, SANGUO_END_YEAR, SANGUO_ERAS, getEraInfo } from '@/lib/eras';
import { BATTLES } from '@/lib/battles';

interface TimelineProps {
  year: number;
  onChange: (year: number) => void;
  /** 战役点击 */
  onBattleClick?: (id: string) => void;
}

export function Timeline({ year, onChange, onBattleClick }: TimelineProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const era = getEraInfo(year);

  const totalYears = SANGUO_END_YEAR - SANGUO_START_YEAR;
  const yearToPercent = useCallback((y: number) => {
    return ((y - SANGUO_START_YEAR) / totalYears) * 100;
  }, []);

  const percentToYear = useCallback((p: number) => {
    const clamped = Math.max(0, Math.min(100, p));
    return Math.round(SANGUO_START_YEAR + (clamped / 100) * totalYears);
  }, []);

  const updateFromClientX = useCallback(
    (clientX: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      if (!rect) return;
      const percent = ((clientX - rect.left) / rect.width) * 100;
      onChange(percentToYear(percent));
    },
    [onChange, percentToYear]
  );

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => updateFromClientX(e.clientX);
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) updateFromClientX(e.touches[0].clientX);
    };
    const handleUp = () => setIsDragging(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleUp);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleUp);
    };
  }, [isDragging, updateFromClientX]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange(Math.max(SANGUO_START_YEAR, year - 1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      onChange(Math.min(SANGUO_END_YEAR, year + 1));
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      onChange(Math.max(SANGUO_START_YEAR, year - 10));
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      onChange(Math.min(SANGUO_END_YEAR, year + 10));
    }
  };

  const currentPercent = yearToPercent(year);

  return (
    <div className="w-full select-none">
      {/* 当前年份显示 */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-baseline gap-3">
          <div className="text-4xl font-bold tabular-nums text-stone-900">
            {year}
            <span className="text-lg font-normal ml-1 text-stone-500">年</span>
          </div>
          {era && (
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold" style={{ color: era.accent }}>
                {era.eraName}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-stone-100 text-stone-700 border border-stone-300">
                {era.note}
              </span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onChange(Math.max(SANGUO_START_YEAR, year - 10))}
            className="px-2 py-1 text-xs rounded border border-stone-300 hover:bg-stone-100 text-stone-700"
            title="后退十年（PageDown）"
          >
            «10年
          </button>
          <button
            onClick={() => onChange(Math.max(SANGUO_START_YEAR, year - 1))}
            className="px-2 py-1 text-xs rounded border border-stone-300 hover:bg-stone-100 text-stone-700"
            title="后退一年（←）"
          >
            ‹1年
          </button>
          <button
            onClick={() => onChange(Math.min(SANGUO_END_YEAR, year + 1))}
            className="px-2 py-1 text-xs rounded border border-stone-300 hover:bg-stone-100 text-stone-700"
            title="前进一年（→）"
          >
            1年›
          </button>
          <button
            onClick={() => onChange(Math.min(SANGUO_END_YEAR, year + 10))}
            className="px-2 py-1 text-xs rounded border border-stone-300 hover:bg-stone-100 text-stone-700"
            title="前进十年（PageUp）"
          >
            10年»
          </button>
        </div>
      </div>

      {/* 主时间轴 */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="slider"
        aria-valuemin={SANGUO_START_YEAR}
        aria-valuemax={SANGUO_END_YEAR}
        aria-valuenow={year}
        aria-label="三国年份选择"
        className="relative h-20 w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 rounded-lg"
        onMouseDown={handleMouseDown}
        onTouchStart={(e) => {
          if (e.touches.length > 0) {
            setIsDragging(true);
            updateFromClientX(e.touches[0].clientX);
          }
        }}
        onKeyDown={handleKeyDown}
      >
        {/* 轨道背景 */}
        <div className="absolute inset-x-0 top-7 h-3 bg-gradient-to-r from-stone-200 via-stone-300 to-stone-200 rounded-full border border-stone-400" />

        {/* 时期分段 */}
        {SANGUO_ERAS.map((e, idx) => {
          const left = yearToPercent(e.startYear);
          const width = yearToPercent(Math.min(e.endYear, SANGUO_END_YEAR)) - left;
          const isCurrentEra = era?.eraName === e.eraName;
          return (
            <div
              key={e.eraName}
              className={`absolute top-7 h-3 border-l border-stone-500/50 ${
                isCurrentEra ? 'bg-amber-200/70' : idx % 2 === 0 ? 'bg-stone-100/40' : 'bg-transparent'
              }`}
              style={{ left: `${left}%`, width: `${Math.max(width, 0.6)}%` }}
              title={`${e.eraName} (${e.startYear}-${e.endYear})`}
            />
          );
        })}

        {/* 战役刻度 */}
        {BATTLES.map((b) => {
          const left = yearToPercent(b.year);
          return (
            <button
              key={b.id}
              className="absolute top-[22px] w-1.5 h-1.5 -translate-x-1/2 rounded-full bg-red-600 hover:scale-150 transition-transform"
              style={{ left: `${left}%` }}
              title={`${b.name} · ${b.year}年`}
              onClick={(e) => {
                e.stopPropagation();
                onChange(b.year);
                onBattleClick?.(b.id);
              }}
            />
          );
        })}

        {/* 当前年份手柄 */}
        <div
          className="absolute top-3 -translate-x-1/2 flex flex-col items-center pointer-events-none"
          style={{ left: `${currentPercent}%` }}
        >
          <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-amber-700" />
          <div className="w-1 h-10 bg-amber-700 rounded-full shadow-md" />
        </div>

        {/* 起止年份 */}
        <div className="absolute -bottom-5 left-0 text-xs text-stone-500 tabular-nums">
          {SANGUO_START_YEAR}
        </div>
        <div className="absolute -bottom-5 right-0 text-xs text-stone-500 tabular-nums">
          {SANGUO_END_YEAR}
        </div>

        {/* 时期标签 */}
        {SANGUO_ERAS.map((e) => {
          const mid = (e.startYear + Math.min(e.endYear, SANGUO_END_YEAR)) / 2;
          const left = yearToPercent(mid);
          const isCurrentEra = era?.eraName === e.eraName;
          return (
            <div
              key={`label-${e.eraName}`}
              className={`absolute top-12 -translate-x-1/2 whitespace-nowrap ${
                isCurrentEra ? 'text-amber-800 font-bold text-[11px]' : 'text-stone-600 text-[10px]'
              }`}
              style={{ left: `${left}%` }}
            >
              {e.shortName}
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-xs text-stone-500">
        拖动时间轴或用 ← → 调整年份，PageUp/PageDown 跳跃十年，红点为重要战役
      </div>
    </div>
  );
}

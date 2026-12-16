'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Figure, FigureEvent } from '@/lib/types';
import { FACTION_META } from '@/lib/figure-data';
import {
  X,
  Quote,
  MapPin,
  Swords,
  Sparkles,
  Calendar,
  Zap,
  Link2,
  Maximize2,
  Minimize2,
} from 'lucide-react';

interface FigureCompareDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** 已选中的武将（按对比顺序） */
  figures: Figure[];
  /** 当前时间轴年份 */
  year: number;
}

/** 取该人物「最接近 year」的事件；diff 为与 year 的年份差 */
function pickEvent(figure: Figure, year: number): { event: FigureEvent | null; diff: number } {
  let best: FigureEvent | null = null;
  let bestDiff = Infinity;
  for (const e of figure.events) {
    const d = Math.abs(e.year - year);
    if (d < bestDiff) {
      bestDiff = d;
      best = e;
    }
  }
  return { event: best, diff: bestDiff };
}

export function FigureCompareDialog({ open, onOpenChange, figures, year }: FigureCompareDialogProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  // 统计「同年同地」的人物
  const sharedLocs = useMemo(() => {
    const m = new Map<string, { count: number; label: string }>();
    for (const figure of figures) {
      const { event } = pickEvent(figure, year);
      if (!event) continue;
      const key = event.modernLocation || event.location;
      const cur = m.get(key);
      if (cur) cur.count += 1;
      else m.set(key, { count: 1, label: `${event.location}（${event.modernLocation}）` });
    }
    return [...m.entries()].filter(([, v]) => v.count >= 2).map(([, v]) => v.label);
  }, [figures, year]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const overlayRef = useRef<HTMLDivElement | null>(null);

  if (!open) return null;

  const overlayBase: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(28, 25, 23, 0.55)',
    backdropFilter: 'blur(2px)',
    WebkitBackdropFilter: 'blur(2px)',
    zIndex: 60,
    display: 'flex',
    alignItems: isFullscreen ? 'stretch' : 'center',
    justifyContent: isFullscreen ? 'stretch' : 'center',
    padding: isFullscreen ? 0 : 16,
    boxSizing: 'border-box',
  };

  const panelBase: React.CSSProperties = isFullscreen
    ? {
        position: 'relative',
        width: '100vw',
        height: '100vh',
        backgroundColor: '#ffffff',
        borderRadius: 0,
        boxShadow: 'none',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        resize: 'none',
      }
    : {
        position: 'relative',
        width: '96vw',
        height: '88vh',
        maxWidth: 'none',
        maxHeight: 'none',
        backgroundColor: '#ffffff',
        borderRadius: 12,
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4)',
        border: '1px solid #d6d3d1',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        resize: 'both',
      };

  return (
    <div
      ref={overlayRef}
      onClick={(e) => {
        if (e.target === overlayRef.current) onOpenChange(false);
      }}
      style={overlayBase}
    >
      <div
        style={panelBase}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 装饰条 */}
        <div style={{ height: 8, background: 'linear-gradient(to right, #b45309, #d97706)', flexShrink: 0 }} />

        {/* Header */}
        <div style={{
          flexShrink: 0,
          padding: '20px 28px 16px',
          borderBottom: '1px solid #e7e5e4',
          backgroundColor: '#ffffff',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, minWidth: 0 }}>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <Zap size={22} color="#b45309" />
                <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#1c1917' }}>
                  公元 {year} 年 · 并排对比 {figures.length} 位人物
                </h2>
              </div>
              <p style={{ margin: '4px 0 0 30px', fontSize: 13, color: '#57534e' }}>
                以下为各位人物「{year} 年前后」的活动地点、身份与事迹
              </p>
              {sharedLocs.length > 0 && (
                <div style={{
                  marginTop: 10,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 13,
                  color: '#b45309',
                  backgroundColor: '#fffbeb',
                  border: '1px solid #fde68a',
                  borderRadius: 6,
                  padding: '6px 12px',
                }}>
                  <Link2 size={16} style={{ flexShrink: 0 }} />
                  <span>
                    其中 <b>{sharedLocs.join('、')}</b> 有 {sharedLocs.length > 1 ? '多处' : '至少两位'} 人物同在这一年同地活动
                  </span>
                </div>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
              <button
                type="button"
                onClick={() => setIsFullscreen((v) => !v)}
                title={isFullscreen ? '还原到原大小' : '全屏铺满'}
                style={{
                  border: '1px solid #d6d3d1',
                  background: '#fff',
                  color: '#44403c',
                  borderRadius: 6,
                  padding: '6px 8px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </button>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                title="关闭（Esc）"
                style={{
                  border: '1px solid #d6d3d1',
                  background: '#fff',
                  color: '#44403c',
                  borderRadius: 6,
                  padding: '6px 8px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* 内容区 */}
        <div style={{
          flex: '1 1 0',
          minHeight: 0,
          overflowY: 'auto',
          padding: '24px',
          backgroundColor: '#fafaf9',
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 20,
          }}>
            {figures.map((figure) => {
              const { event, diff } = pickEvent(figure, year);
              const faction = FACTION_META[figure.faction];
              return (
                <div
                  key={figure.id}
                  style={{
                    borderRadius: 12,
                    border: `2px solid ${figure.color}55`,
                    backgroundColor: '#ffffff',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  {/* 人物头部 */}
                  <div style={{
                    padding: '12px 16px',
                    backgroundColor: `${figure.color}14`,
                    borderBottom: '1px solid #e7e5e4',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    flexShrink: 0,
                  }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: '50%',
                      backgroundColor: figure.color, color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: 16,
                      boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
                      flexShrink: 0,
                    }}>
                      {figure.name[0]}
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0, flexWrap: 'wrap' }}>
                        <span style={{ fontWeight: 700, color: '#1c1917', fontSize: 15 }}>{figure.name}</span>
                        <span style={{
                          fontSize: 11, color: '#57534e',
                          border: '1px solid #d6d3d1', borderRadius: 4,
                          padding: '1px 6px', backgroundColor: '#fff',
                        }}>
                          字 {figure.courtesyName}
                        </span>
                        <span style={{
                          fontSize: 11, color: faction.color, fontWeight: 700,
                          border: `1px solid ${faction.color}66`, borderRadius: 4,
                          padding: '1px 6px', backgroundColor: `${faction.color}11`,
                        }}>
                          {faction.label}
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: '#78716c', marginTop: 2 }}>
                        {figure.birthYear}—{figure.deathYear}
                      </div>
                    </div>
                  </div>

                  {/* 卡片主体 */}
                  <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                    {event ? (
                      <>
                        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: 12 }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 700, color: figure.color }}>
                            <Calendar size={14} /> {event.year}年
                          </span>
                          <span style={{ color: '#78716c' }}>时年 {event.age} 岁</span>
                          {diff > 0 && (
                            <span style={{
                              fontSize: 10,
                              backgroundColor: '#f5f5f4',
                              color: '#57534e',
                              border: '1px solid #e7e5e4',
                              borderRadius: 4,
                              padding: '1px 6px',
                            }}>
                              距今年 {diff} 年
                            </span>
                          )}
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, fontSize: 13 }}>
                          <MapPin size={16} color="#78716c" style={{ flexShrink: 0, marginTop: 2 }} />
                          <span>
                            <b style={{ color: '#1c1917' }}>{event.location}</b>
                            <span style={{ fontSize: 11, color: '#78716c' }}>（{event.modernLocation}）</span>
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                          <Swords size={16} color="#78716c" />
                          <span style={{ fontWeight: 600, color: '#1c1917' }}>{event.role}</span>
                        </div>

                        <div style={{ display: 'flex', gap: 8 }}>
                          <Sparkles size={16} color={figure.color} style={{ flexShrink: 0, marginTop: 2 }} />
                          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: '#292524' }}>
                            {event.description}
                          </p>
                        </div>

                        {event.quotes && event.quotes.length > 0 && (
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                              <Quote size={16} color={figure.color} />
                              <span style={{ fontSize: 13, fontWeight: 700, color: '#1c1917' }}>
                                名言语录 {event.quotes.length} 条
                              </span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                              {event.quotes.map((q, i) => (
                                <div
                                  key={i}
                                  style={{
                                    borderRadius: 8,
                                    border: '1px solid #e7e5e4',
                                    backgroundColor: '#fffbeb',
                                    padding: 12,
                                  }}
                                >
                                  <p style={{
                                    margin: 0,
                                    fontFamily: '"Noto Serif SC","Songti SC","STSong",serif',
                                    fontSize: 13,
                                    lineHeight: 1.8,
                                    color: '#292524',
                                  }}>
                                    「{q.text}」
                                  </p>
                                  <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                                    <span style={{ fontSize: 11, color: '#78716c' }}>—— {q.source}</span>
                                    <span style={{
                                      fontSize: 10, padding: '1px 6px', borderRadius: 4,
                                      border: `1px solid ${q.kind === 'history' ? '#86efac' : '#d8b4fe'}`,
                                      color: q.kind === 'history' ? '#15803d' : '#7c3aed',
                                      fontWeight: 600,
                                    }}>
                                      {q.kind === 'history' ? '正史' : '演义'}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div style={{ textAlign: 'center', fontSize: 13, color: '#a8a29e', padding: '32px 0' }}>
                        暂无生平记录
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 底部状态条 */}
        <div style={{
          flexShrink: 0,
          padding: '8px 24px',
          borderTop: '1px solid #e7e5e4',
          backgroundColor: '#ffffff',
          fontSize: 11,
          color: '#78716c',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}>
          <span>
            对比 {figures.length} 位人物 · 拖动面板右下角可改变大小 · 顶部按钮可全屏
          </span>
          <span>Esc 关闭</span>
        </div>

        {!isFullscreen && (
          <div style={{
            position: 'absolute',
            right: 6,
            bottom: 36,
            width: 14, height: 14,
            pointerEvents: 'none',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'flex-end',
          }}>
            <div style={{
              width: 10, height: 10,
              borderRight: '2px solid #a8a29e',
              borderBottom: '2px solid #a8a29e',
            }} />
          </div>
        )}
      </div>
    </div>
  );
}

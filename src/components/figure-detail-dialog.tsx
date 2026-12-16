'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { Figure, FigureEvent } from '@/lib/types';
import { getBattle } from '@/lib/battles';
import { FACTION_META } from '@/lib/figure-data';
import { Quote, MapPin, Swords, Sparkles, Calendar, BookMarked, ScrollText } from 'lucide-react';

interface FigureDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  figure: Figure | null;
  event: FigureEvent | null;
}

export function FigureDetailDialog({ open, onOpenChange, figure, event }: FigureDetailDialogProps) {
  if (!figure || !event) {
    return null;
  }
  const battle = event.battle ? getBattle(event.battle) : undefined;
  const faction = FACTION_META[figure.faction];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[88vh] p-0 overflow-hidden gap-0 bg-white border-stone-300">
        <div
          className="h-2"
          style={{ backgroundColor: figure.color }}
        />

        <DialogHeader className="px-6 pt-5 pb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-md flex items-center justify-center text-white font-bold text-lg shadow-md"
              style={{ backgroundColor: figure.color, fontFamily: 'serif' }}
            >
              {figure.name[0]}
            </div>
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold flex items-center gap-2 text-stone-900">
                {figure.name}
                <Badge variant="secondary" className="text-xs font-normal">
                  字 {figure.courtesyName}
                </Badge>
                {figure.pseudonym && (
                  <Badge variant="outline" className="text-xs font-normal">
                    {figure.pseudonym}
                  </Badge>
                )}
                <Badge
                  variant="outline"
                  className="text-xs font-bold border-2"
                  style={{ color: faction.color, borderColor: faction.color }}
                >
                  {faction.label}
                </Badge>
              </DialogTitle>
              <DialogDescription className="text-sm mt-1 text-stone-600">
                {figure.birthYear}—{figure.deathYear}（终年约 {figure.deathYear - figure.birthYear} 岁）·
                籍贯：{figure.birthplace}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Separator />

        <ScrollArea className="max-h-[60vh]">
          <div className="px-6 py-4 space-y-4">
            <div
              className="rounded-lg p-4 border-2"
              style={{
                borderColor: `${figure.color}55`,
                backgroundColor: `${figure.color}10`,
              }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: figure.color }}>
                  <Calendar className="w-4 h-4" />
                  <span className="tabular-nums">{event.year}年</span>
                  <span className="text-stone-500 font-normal">·</span>
                  <span>时年 {event.age} 岁</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <MapPin className="w-4 h-4 text-stone-500" />
                  <span className="font-medium text-stone-900">{event.location}</span>
                  <span className="text-xs text-stone-500">（{event.modernLocation}）</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm">
                  <Swords className="w-4 h-4 text-stone-500" />
                  <span className="font-medium text-stone-900">{event.role}</span>
                </div>
              </div>

              <Separator className="my-3 bg-stone-200" />

              <div className="flex gap-2">
                <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: figure.color }} />
                <div className="flex-1">
                  <div className="text-xs font-semibold text-stone-500 mb-1">事迹</div>
                  <p className="text-sm leading-relaxed text-stone-800">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>

            {/* 关联战役 */}
            {battle && (
              <div className="rounded-lg border-2 border-red-300 bg-red-50/60 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Swords className="w-5 h-5 text-red-700" />
                  <h3 className="text-base font-bold text-red-900">
                    关联战役：{battle.name}
                  </h3>
                  <span className="text-xs text-red-700 font-medium tabular-nums">
                    {battle.year}年 · {battle.location}（{battle.modernLocation}）
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {battle.sides.map((side, i) => (
                    <div
                      key={i}
                      className={`rounded-md border p-2.5 ${
                        side.result === 'win'
                          ? 'border-green-400 bg-green-50/80'
                          : 'border-red-300 bg-red-50/80'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold text-stone-900">{side.label}</span>
                        <Badge
                          variant="outline"
                          className={`text-[10px] px-1 py-0 h-4 ${
                            side.result === 'win'
                              ? 'bg-green-600 text-white border-0'
                              : 'bg-red-600 text-white border-0'
                          }`}
                        >
                          {side.result === 'win' ? '胜' : '败'}
                        </Badge>
                      </div>
                      <div className="text-xs text-stone-600">
                        统帅：{side.commanders.join('、')}
                      </div>
                      <div className="text-xs text-stone-500 mt-0.5">兵力：{side.strength}</div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-stone-800 leading-relaxed mb-2">{battle.summary}</p>
                <ol className="space-y-1 mb-2">
                  {battle.course.map((step, i) => (
                    <li key={i} className="text-xs text-stone-700 leading-relaxed flex gap-1.5">
                      <span className="text-red-700 font-bold flex-shrink-0">{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="rounded bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900">
                  影响：{battle.consequence}
                </div>
                {battle.novelNote && (
                  <div className="mt-2 rounded bg-stone-100 border border-stone-300 px-3 py-2 text-xs text-stone-700 flex gap-1.5">
                    <BookMarked className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-stone-500" />
                    <span>{battle.novelNote}</span>
                  </div>
                )}
              </div>
            )}

            {/* 名言 */}
            {event.quotes && event.quotes.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Quote className="w-5 h-5" style={{ color: figure.color }} />
                  <h3 className="text-base font-bold text-stone-900">名言语录</h3>
                </div>
                <div className="space-y-3">
                  {event.quotes.map((q, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-stone-200 bg-amber-50/40 p-4"
                    >
                      <p
                        className="text-base leading-loose text-stone-800"
                        style={{ fontFamily: '"Noto Serif SC", "Songti SC", serif' }}
                      >
                        「{q.text}」
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="text-xs text-stone-500">—— {q.source}</span>
                        <Badge
                          variant="outline"
                          className={`text-[10px] px-1.5 py-0 h-4 ${
                            q.kind === 'history'
                              ? 'text-green-700 border-green-400'
                              : 'text-purple-700 border-purple-400'
                          }`}
                        >
                          {q.kind === 'history' ? '正史' : '演义'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 典故 */}
            {event.anecdotes && event.anecdotes.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <ScrollText className="w-5 h-5" style={{ color: figure.color }} />
                  <h3 className="text-base font-bold text-stone-900">相关典故</h3>
                </div>
                <div className="space-y-3">
                  {event.anecdotes.map((a, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-stone-200 bg-white p-4"
                    >
                      <div className="flex items-baseline gap-2 mb-2">
                        <h4 className="text-base font-bold text-stone-900">{a.title}</h4>
                        <Badge
                          variant="outline"
                          className={`text-[10px] px-1.5 py-0 h-4 ${
                            a.kind === 'history'
                              ? 'text-green-700 border-green-400'
                              : 'text-purple-700 border-purple-400'
                          }`}
                        >
                          {a.kind === 'history' ? '正史' : '演义'}
                        </Badge>
                      </div>
                      <p className="text-sm leading-relaxed text-stone-700">{a.content}</p>
                      <div className="text-xs text-stone-400 mt-2">出处：{a.source}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="text-xs font-semibold text-stone-500 mb-1.5">人物简介</div>
              <p className="text-sm leading-relaxed text-stone-700">{figure.intro}</p>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

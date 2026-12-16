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
import { getBattle } from '@/lib/battles';
import { FACTION_META } from '@/lib/figure-data';
import { Swords, BookMarked, Trophy, ScrollText } from 'lucide-react';

interface BattleDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  battleId: string | null;
}

export function BattleDetailDialog({ open, onOpenChange, battleId }: BattleDetailDialogProps) {
  const battle = battleId ? getBattle(battleId) : undefined;
  if (!battle) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[88vh] p-0 overflow-hidden gap-0 bg-white border-red-300">
        <div className="h-2 bg-gradient-to-r from-red-800 via-amber-600 to-red-800" />

        <DialogHeader className="px-6 pt-5 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-md flex items-center justify-center text-white font-bold text-xl shadow-md bg-gradient-to-br from-red-800 to-red-600">
              ⚔
            </div>
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold flex items-center gap-2 text-stone-900">
                {battle.name}
                <Badge variant="outline" className="text-xs font-normal">
                  {battle.year} 年
                </Badge>
                {battle.alias?.map((a) => (
                  <Badge key={a} variant="secondary" className="text-xs font-normal">
                    又称 {a}
                  </Badge>
                ))}
              </DialogTitle>
              <DialogDescription className="text-sm mt-1 text-stone-600">
                地点：{battle.location}（今 {battle.modernLocation}）
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Separator />

        <ScrollArea className="max-h-[60vh]">
          <div className="px-6 py-4 space-y-4">
            {/* 交战双方 */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Swords className="w-5 h-5 text-red-700" />
                <h3 className="text-base font-bold text-stone-900">交战双方</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {battle.sides.map((side, i) => {
                  const fm = FACTION_META[side.faction];
                  return (
                    <div
                      key={i}
                      className={`rounded-lg border-2 p-3 ${
                        side.result === 'win'
                          ? 'border-green-400 bg-green-50/70'
                          : 'border-red-300 bg-red-50/70'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-stone-900">{side.label}</span>
                        <Badge
                          className={`text-[11px] px-2 py-0 h-5 border-0 ${
                            side.result === 'win' ? 'bg-green-600' : 'bg-red-600'
                          } text-white`}
                        >
                          {side.result === 'win' ? '胜' : '败'}
                        </Badge>
                      </div>
                      <div className="text-sm text-stone-700 mb-1">
                        统帅：{side.commanders.map((c) => (
                          <span
                            key={c}
                            className="inline-block rounded px-1 mr-1"
                            style={{ backgroundColor: `${fm.color}18`, color: fm.color }}
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                      <div className="text-xs text-stone-500">兵力：{side.strength}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator />

            {/* 战役经过 */}
            <div className="flex gap-2">
              <ScrollText className="w-4 h-4 mt-0.5 flex-shrink-0 text-stone-500" />
              <div className="flex-1">
                <div className="text-xs font-semibold text-stone-500 mb-1.5">战役概括</div>
                <p className="text-sm leading-relaxed text-stone-800 mb-3">{battle.summary}</p>
                <div className="text-xs font-semibold text-stone-500 mb-1.5">战役经过</div>
                <ol className="space-y-2 mb-3">
                  {battle.course.map((step, i) => (
                    <li key={i} className="text-sm text-stone-700 leading-relaxed flex gap-2">
                      <span
                        className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold text-white flex-shrink-0 mt-0.5"
                        style={{ backgroundColor: '#b45309' }}
                      >
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="rounded-lg bg-amber-50 border border-amber-300 p-3 flex gap-2">
                  <Trophy className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-700" />
                  <div>
                    <div className="text-xs font-semibold text-amber-800 mb-0.5">历史影响</div>
                    <p className="text-sm text-amber-900 leading-relaxed">{battle.consequence}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 演义 vs 正史 */}
            {battle.novelNote && (
              <div className="rounded-lg border border-purple-200 bg-purple-50/60 p-3 flex gap-2">
                <BookMarked className="w-4 h-4 flex-shrink-0 mt-0.5 text-purple-600" />
                <div>
                  <div className="text-xs font-semibold text-purple-800 mb-0.5">演义与正史的差别</div>
                  <p className="text-sm text-purple-900 leading-relaxed">{battle.novelNote}</p>
                </div>
              </div>
            )}

            <div className="text-xs text-stone-400">
              主要史料出处：{battle.source}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

import type { ReactNode } from 'react';
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react';
import { Reorder, motion, useDragControls } from 'motion/react';
import { getCardAnimationProfile, type SectionCardId } from '../utils/portfolio';
import { ScrollRuleAccent } from './ScrollMotion';

interface SectionCardShellProps {
  id: SectionCardId;
  title: string;
  orderIndex: number;
  totalCards: number;
  cardMoveCount: number;
  onMove: (id: SectionCardId, direction: 'up' | 'down') => void;
  children: ReactNode;
}

export function SectionCardShell({
  id,
  title,
  orderIndex,
  totalCards,
  cardMoveCount,
  onMove,
  children,
}: SectionCardShellProps) {
  const dragControls = useDragControls();
  const profile = getCardAnimationProfile(orderIndex);
  const isFirst = orderIndex === 0;
  const isLast = orderIndex === totalCards - 1;
  const hasMoved = cardMoveCount > 0;

  return (
    <Reorder.Item
      as="section"
      value={id}
      id={id}
      dragListener={false}
      dragControls={dragControls}
      layout="position"
      whileDrag={{
        scale: 1.012,
        zIndex: 30,
      }}
      transition={{
        layout: { type: 'spring', stiffness: 360, damping: 32 },
      }}
      className="scroll-mt-20 px-4 sm:px-8"
    >
      <motion.div
        key={hasMoved ? `${id}-${orderIndex}-${cardMoveCount}` : id}
        data-card-order={orderIndex + 1}
        data-card-animation={profile.id}
        initial={profile.initial}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
        viewport={{ once: false, amount: 0.05 }}
        transition={profile.transition}
        className="relative max-w-[1200px] mx-auto overflow-hidden rounded-3xl bg-white/95 dark:bg-[#14161A]/95 border border-zinc-200/90 dark:border-white/12 p-6 sm:p-10 shadow-[0_14px_38px_-20px_rgba(17,17,19,0.09)] dark:shadow-[0_18px_44px_-18px_rgba(0,0,0,0.58)] transition-colors duration-200"
      >
        <ScrollRuleAccent className="mb-6 sm:mb-7" />

        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-7 border-b border-zinc-200/80 dark:border-white/10">
          <div className="flex items-center gap-2.5 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
            <span className="font-mono font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              {String(orderIndex + 1).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-zinc-800 dark:text-zinc-100">{title}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {profile.label}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onPointerDown={(event) => dragControls.start(event)}
              aria-label={`Drag to reorder ${title} card`}
              title="Drag to reorder"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-zinc-400 hover:text-[#111113] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 cursor-grab active:cursor-grabbing transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB]"
            >
              <GripVertical className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onMove(id, 'up')}
              disabled={isFirst}
              aria-label={`Move ${title} card up`}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-200/80 dark:border-white/12 text-zinc-600 dark:text-zinc-300 hover:text-[#111113] dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/25 hover:bg-zinc-50 dark:hover:bg-white/10 active:scale-95 disabled:opacity-35 disabled:pointer-events-none transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB]"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onMove(id, 'down')}
              disabled={isLast}
              aria-label={`Move ${title} card down`}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-zinc-200/80 dark:border-white/12 text-zinc-600 dark:text-zinc-300 hover:text-[#111113] dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/25 hover:bg-zinc-50 dark:hover:bg-white/10 active:scale-95 disabled:opacity-35 disabled:pointer-events-none transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB]"
            >
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div>{children}</div>
      </motion.div>
    </Reorder.Item>
  );
}

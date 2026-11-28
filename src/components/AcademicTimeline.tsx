import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import type { AcademicMilestone } from '../data/portfolioData';
import {
  formatMilestoneCounter,
  stepMilestoneIndex,
  type TimelineOrientation,
} from '../utils/portfolio';

interface AcademicTimelineProps {
  milestones: AcademicMilestone[];
}

function VerticalScrollRail({ containerRef }: { containerRef: RefObject<HTMLDivElement | null> }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ container: containerRef });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    mass: 0.35,
  });

  return (
    <motion.span
      aria-hidden="true"
      style={{
        scaleY: prefersReduced ? 1 : smoothProgress,
        transformOrigin: 'top center',
      }}
      className="pointer-events-none absolute left-[15px] top-4 bottom-4 w-[2px] rounded-full bg-gradient-to-b from-[#2563EB] via-[#60A5FA] to-zinc-300 dark:from-[#60A5FA] dark:to-white/30"
    />
  );
}

export function AcademicTimeline({ milestones }: AcademicTimelineProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [orientation, setOrientation] = useState<TimelineOrientation>('vertical');
  const verticalListRef = useRef<HTMLDivElement | null>(null);
  const horizontalTrackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasInteractedRef = useRef<boolean>(false);

  const activeMilestone = milestones[activeIndex] ?? milestones[0];
  const counterLabel = formatMilestoneCounter(activeIndex, milestones.length);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const target = itemRefs.current[activeIndex];
    if (!target) return;
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
  }, [activeIndex, orientation]);

  const selectIndex = (nextIndex: number) => {
    hasInteractedRef.current = true;
    setActiveIndex(nextIndex);
  };

  const handleStep = (direction: 'prev' | 'next') => {
    selectIndex(stepMilestoneIndex(activeIndex, milestones.length, direction));
  };

  const handleItemKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const isPrev =
      orientation === 'vertical' ? event.key === 'ArrowUp' : event.key === 'ArrowLeft';
    const isNext =
      orientation === 'vertical' ? event.key === 'ArrowDown' : event.key === 'ArrowRight';

    if (isPrev) {
      event.preventDefault();
      const next = stepMilestoneIndex(index, milestones.length, 'prev');
      selectIndex(next);
      itemRefs.current[next]?.focus();
    } else if (isNext) {
      event.preventDefault();
      const next = stepMilestoneIndex(index, milestones.length, 'next');
      selectIndex(next);
      itemRefs.current[next]?.focus();
    }
  };

  if (milestones.length === 0) return null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
          <span className="font-medium text-zinc-700 dark:text-zinc-200">
            2026 Academic Timeline
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[#2563EB] dark:text-[#60A5FA]" data-testid="timeline-counter">
            {counterLabel}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Timeline layout orientation"
            className="inline-flex items-center p-0.5 rounded-lg bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/10"
          >
            {(['vertical', 'horizontal'] as const).map((mode) => {
              const isSelected = orientation === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setOrientation(mode)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? 'bg-white dark:bg-[#1E2128] text-[#111113] dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-[#111113] dark:hover:text-white'
                  }`}
                >
                  {mode === 'vertical' ? 'Vertical' : 'Horizontal'}
                </button>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              onClick={() => handleStep('prev')}
              disabled={activeIndex === 0}
              aria-label="Previous milestone"
              className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-zinc-200/80 dark:border-white/12 text-zinc-600 dark:text-zinc-300 hover:text-[#111113] dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-white/10 active:scale-95 disabled:opacity-35 disabled:pointer-events-none transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB]"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleStep('next')}
              disabled={activeIndex === milestones.length - 1}
              aria-label="Next milestone"
              className="inline-flex items-center justify-center w-7 h-7 rounded-lg border border-zinc-200/80 dark:border-white/12 text-zinc-600 dark:text-zinc-300 hover:text-[#111113] dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-white/10 active:scale-95 disabled:opacity-35 disabled:pointer-events-none transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB]"
            >
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {orientation === 'vertical' ? (
        <div
          ref={verticalListRef}
          data-testid="academic-timeline-scroll"
          className="relative max-h-[340px] overflow-y-auto pr-2 border-t border-b border-zinc-200/80 dark:border-white/12 py-2 scroll-smooth"
        >
          <div className="relative space-y-1.5">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[15px] top-4 bottom-4 w-[2px] bg-zinc-200/80 dark:bg-white/10 rounded-full"
            />
            <VerticalScrollRail containerRef={verticalListRef} />

            {milestones.map((milestone, index) => {
              const isActive = index === activeIndex;
              return (
                <div key={milestone.id} className="relative pl-10">
                  <span
                    aria-hidden="true"
                    className={`absolute left-[9px] top-4 z-10 w-3.5 h-3.5 rounded-full border-2 transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#2563EB] dark:bg-[#60A5FA] border-white dark:border-[#14161A]'
                        : 'bg-white dark:bg-[#14161A] border-zinc-300 dark:border-white/30'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="timeline-vertical-ring"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute -inset-1.5 rounded-full border border-[#2563EB]/45 dark:border-[#60A5FA]/55"
                      />
                    )}
                  </span>

                  <button
                    ref={(el) => {
                      itemRefs.current[index] = el;
                    }}
                    type="button"
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => selectIndex(index)}
                    onKeyDown={(e) => handleItemKeyDown(e, index)}
                    className={`w-full text-left rounded-xl px-4 py-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                      isActive
                        ? 'bg-[#F5F7FA] dark:bg-white/[0.06] border border-[#2563EB]/25 dark:border-[#60A5FA]/30'
                        : 'border border-transparent hover:bg-zinc-50 dark:hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                      <span
                        className={`font-mono ${
                          isActive
                            ? 'text-[#2563EB] dark:text-[#60A5FA] font-medium'
                            : 'text-zinc-500 dark:text-zinc-400'
                        }`}
                      >
                        {milestone.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{milestone.track}</span>
                    </div>

                    <h3 className="mt-1 font-display text-[15px] font-semibold text-[#111113] dark:text-zinc-50 leading-snug">
                      {milestone.title}
                    </h3>

                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {milestone.detail}
                    </p>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.ul
                          key={`${milestone.id}-takeaways`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden mt-2.5 pt-2.5 border-t border-zinc-200/70 dark:border-white/10 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-300"
                        >
                          {milestone.takeaways.map((note) => (
                            <li key={note} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="font-mono text-[#2563EB] dark:text-[#60A5FA] mt-0.5"
                              >
                                —
                              </span>
                              <span>{note}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-4 border-t border-b border-zinc-200/80 dark:border-white/12 py-4">
          <div
            ref={horizontalTrackRef}
            data-testid="academic-timeline-horizontal"
            className="relative flex items-stretch gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
          >
            {milestones.map((milestone, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={milestone.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => selectIndex(index)}
                  onKeyDown={(e) => handleItemKeyDown(e, index)}
                  className={`relative min-w-[225px] max-w-[245px] shrink-0 snap-start text-left rounded-xl p-3.5 border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'bg-[#F5F7FA] dark:bg-white/[0.06] border-[#2563EB]/40 dark:border-[#60A5FA]/45'
                      : 'bg-transparent border-zinc-200/80 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-mono tabular-nums">
                    <span
                      className={
                        isActive
                          ? 'text-[#2563EB] dark:text-[#60A5FA] font-semibold'
                          : 'text-zinc-400 dark:text-zinc-500'
                      }
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-zinc-500 dark:text-zinc-400 truncate">
                      {milestone.period}
                    </span>
                  </div>
                  <p className="font-display text-sm font-semibold text-[#111113] dark:text-zinc-50 leading-snug line-clamp-2">
                    {milestone.title}
                  </p>
                  <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {milestone.track}
                  </p>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMilestone.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl bg-[#F7F8FA] dark:bg-white/[0.04] border border-zinc-200/75 dark:border-white/10 p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                <span className="font-mono text-[#2563EB] dark:text-[#60A5FA]">
                  {activeMilestone.period}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeMilestone.track}</span>
              </div>
              <h3 className="font-display text-base font-semibold text-[#111113] dark:text-zinc-50">
                {activeMilestone.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {activeMilestone.detail}
              </p>
              <ul className="pt-2 border-t border-zinc-200/70 dark:border-white/10 space-y-1 text-xs text-zinc-600 dark:text-zinc-300">
                {activeMilestone.takeaways.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="font-mono text-[#2563EB] dark:text-[#60A5FA] mt-0.5"
                    >
                      —
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}

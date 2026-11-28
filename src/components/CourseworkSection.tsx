import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COURSEWORK, TOOLKIT_GROUPS } from '../data/portfolioData';
import { UNHURRIED_SPRING_TRANSITION } from '../utils/portfolio';
import { Reveal } from './Reveal';
import { ScrollParallax } from './ScrollMotion';

export function CourseworkSection() {
  const [expandedCode, setExpandedCode] = useState<string>(COURSEWORK[0].code);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <p className="font-['Times_New_Roman',Times,serif] text-[50px] leading-tight font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
              Academic Foundation
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111113] dark:text-zinc-50 mb-8"
              style={{ textWrap: 'balance' }}
            >
              First-year CSE coursework
            </h2>

            <div className="divide-y divide-zinc-200 dark:divide-white/12 border-t border-b border-zinc-200 dark:border-white/12">
              {COURSEWORK.map((course) => {
                const isOpen = expandedCode === course.code;
                return (
                  <div key={course.code}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setExpandedCode(isOpen ? '' : course.code)
                      }
                      className="w-full py-4 flex items-center justify-between gap-4 text-left group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0 transition-colors duration-150 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]">
                          {course.code}
                        </span>
                        <span className="font-display text-base font-semibold text-[#111113] dark:text-zinc-50 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors duration-150">
                          {course.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                          {course.semester}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-zinc-400 dark:text-zinc-400 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isOpen ? 'rotate-180 text-[#2563EB] dark:text-[#60A5FA]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key={`${course.code}-content`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 sm:pl-14 space-y-2.5">
                            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                              {course.focus}
                            </p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-300">
                              <span className="font-medium text-zinc-700 dark:text-zinc-100">Topics: </span>
                              {course.topics.join(' · ')}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>

          <div id="toolkit" className="lg:col-span-5 scroll-mt-24">
            <ScrollParallax from={14} to={-14}>
              <Reveal delay={0.08}>
              <p className="font-['Times_New_Roman',Times,serif] text-[50px] leading-tight font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
                Technical Toolkit
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111113] dark:text-zinc-50 mb-8">
                Languages & tools
              </h2>

              <div className="space-y-8 border-t border-zinc-200 dark:border-white/12 pt-6">
                {TOOLKIT_GROUPS.map((group, index) => (
                  <motion.div
                    key={group.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{
                      ...UNHURRIED_SPRING_TRANSITION,
                      delay: 0.06 + index * 0.06,
                    }}
                    className="space-y-2 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1"
                  >
                    <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      {group.label}
                    </h3>
                    <p className="text-base font-medium text-[#111113] dark:text-zinc-100 leading-relaxed">
                      {group.items.join(' · ')}
                    </p>
                  </motion.div>
                ))}
              </div>
              </Reveal>
            </ScrollParallax>
          </div>
    </div>
  );
}


import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { filterProjects, getProjectCategoryCounts } from '../utils/portfolio';
import { ImageWithFallback } from './ImageWithFallback';
import { Reveal } from './Reveal';
import { ScrollParallax, ScrollVelocityDrift } from './ScrollMotion';

const CATEGORIES: ProjectCategory[] = ['All', 'Systems & C', 'Web', 'Coursework'];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const visibleProjects = filterProjects(PROJECTS, activeCategory);
  const counts = getProjectCategoryCounts(PROJECTS);

  return (
    <>
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <div>
            <p className="font-['Times_New_Roman',Times,serif] text-[40px] leading-tight font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
              Selected Explorations
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111113] dark:text-zinc-50"
              style={{ textWrap: 'balance' }}
            >
              First-year builds & lab work
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-nowrap overflow-x-auto max-w-full items-center gap-1 p-1 bg-zinc-200/60 dark:bg-white/10 border border-transparent dark:border-white/12 rounded-lg self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'text-[#111113] dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-[#111113] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-md bg-white dark:bg-[#17191E] shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                  <span className="relative z-10 ml-1.5 font-mono text-[11px] tabular-nums text-zinc-400 dark:text-zinc-400">
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal y={14}>
          <ScrollVelocityDrift maxPx={6} sensitivity={0.006}>
            <div
              data-testid="projects-grid"
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.34,
                    delay: Math.min(index * 0.04, 0.16),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group"
                >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full text-left bg-[#F7F8FA] dark:bg-[#1B1D22] hover:bg-white dark:hover:bg-[#1F2229] border border-zinc-200/80 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/25 rounded-2xl overflow-hidden transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_14px_30px_-14px_rgba(17,17,19,0.12)] dark:hover:shadow-[0_18px_36px_-14px_rgba(0,0,0,0.6)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100 dark:bg-[#14161A] border-b border-zinc-100 dark:border-white/10">
                    <ScrollParallax
                      from={-14}
                      to={14}
                      scaleFrom={1.06}
                      scaleTo={1.06}
                      className="w-full h-full"
                      innerClassName="w-full h-full"
                    >
                      {project.id === 'python-number-lab' ? (
                        <div className="w-full h-full bg-[#F4F5F7] dark:bg-[#121418] p-6 sm:p-8 flex flex-col justify-between group-hover:scale-[1.015] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-300 tabular-nums">
                            <span>RADIX CONVERSION TRACE</span>
                            <span>8-BIT SIGNED</span>
                          </div>
                          <div className="grid grid-cols-4 gap-2.5 font-mono text-xs tabular-nums">
                            {[
                              { label: 'DEC', val: '42' },
                              { label: 'BIN', val: '00101010' },
                              { label: 'OCT', val: '052' },
                              { label: 'HEX', val: '0x2A' },
                            ].map((row) => (
                              <div
                                key={row.label}
                                className="bg-white dark:bg-[#1D2026] border border-zinc-200/90 dark:border-white/12 rounded-lg p-3"
                              >
                                <div className="text-[10px] text-zinc-400 dark:text-zinc-400 mb-1">{row.label}</div>
                                <div className="text-[#111113] dark:text-zinc-100 font-medium truncate">{row.val}</div>
                              </div>
                            ))}
                          </div>
                          <div className="grid grid-cols-8 gap-1.5">
                            {[0, 0, 1, 0, 1, 0, 1, 0].map((bit, idx) => (
                              <div
                                key={idx}
                                className={`h-9 rounded-md flex items-center justify-center font-mono text-xs font-medium tabular-nums border ${
                                  bit === 1
                                    ? 'bg-[#2563EB] text-white border-[#2563EB]'
                                    : 'bg-white dark:bg-[#1D2026] text-zinc-500 dark:text-zinc-300 border-zinc-200 dark:border-white/12'
                                }`}
                              >
                                {bit}
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <ImageWithFallback
                          src={project.imageUrl}
                          alt={project.imageAlt}
                          title={project.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        />
                      )}
                    </ScrollParallax>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-300 mb-2.5 tabular-nums">
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.semester}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-lg font-semibold text-[#111113] dark:text-zinc-50 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors duration-150">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="w-4 h-4 text-zinc-400 dark:text-zinc-400 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] shrink-0 mt-1 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 line-clamp-2">
                      {project.summary}
                    </p>

                    <p className="mt-4 pt-4 border-t border-zinc-100 dark:border-white/10 text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {project.stack.join(' · ')}
                    </p>
                  </div>
                </button>
              </motion.article>
            ))}
            </AnimatePresence>
            </div>
          </ScrollVelocityDrift>
        </Reveal>
    </>
  );
}


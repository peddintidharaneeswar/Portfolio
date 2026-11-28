import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ProjectItem } from '../data/portfolioData';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09090B]/75"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 18, scale: 0.965 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.975 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#14161A] border border-zinc-200 dark:border-white/15 rounded-2xl shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white dark:bg-[#14161A] border-b border-zinc-100 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-300 tabular-nums">
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.semester}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-[#111113] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 active:scale-95 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="h-52 sm:h-60 w-full rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/70 dark:border-white/10">
                <ImageWithFallback
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  title={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-semibold text-[#111113] dark:text-zinc-50 tracking-tight"
                >
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {project.overview}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-200/80 dark:border-white/10">
                <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-300 mb-2.5">
                  Key Takeaways & Implementation
                </h4>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  {project.highlights.map((highlight, idx) => (
                    <motion.li
                      key={highlight}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.08 + idx * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-start gap-2.5"
                    >
                      <span
                        className="text-[#2563EB] dark:text-[#60A5FA] font-mono text-xs mt-1"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{highlight}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-zinc-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-zinc-500 dark:text-zinc-300">
                  <span className="font-medium text-zinc-700 dark:text-zinc-100">Stack: </span>
                  {project.stack.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-white dark:text-[#111113] bg-[#111113] dark:bg-zinc-50 hover:bg-[#2563EB] dark:hover:bg-[#60A5FA] dark:hover:text-white active:scale-[0.98] rounded-lg transition-all duration-150 self-start sm:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Done Reading
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}


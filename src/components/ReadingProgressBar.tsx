import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { calculateReadingProgress } from '../utils/portfolio';

export function ReadingProgressBar() {
  const [percentage, setPercentage] = useState<number>(0);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const next = calculateReadingProgress(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight,
      );
      setPercentage(Math.round(next * 100));
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleUpdate);
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label="Page reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentage}
      className="pointer-events-none fixed top-0 inset-x-0 z-50 h-[2.5px] bg-zinc-900/[0.04] dark:bg-white/[0.07]"
    >
      <motion.div
        style={{ scaleX: prefersReduced ? scrollYProgress : smoothProgress }}
        className="reading-progress-fill h-full w-full origin-left shadow-[0_0_8px_rgba(37,99,235,0.45)] dark:shadow-[0_0_10px_rgba(96,165,250,0.55)]"
      />
    </div>
  );
}

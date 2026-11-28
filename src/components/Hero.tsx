import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Sun } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { ACADEMIC_STRIP, STUDENT_PROFILE } from '../data/portfolioData';
import { formatAcademicStanding, type PortfolioTheme } from '../utils/portfolio';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroProps {
  theme: PortfolioTheme;
  onSelectTheme: (theme: PortfolioTheme) => void;
}

export function Hero({ theme, onSelectTheme }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.35,
  });

  const textY = useTransform(smoothProgress, [0, 1], [0, -24]);
  const textOpacity = useTransform(smoothProgress, [0, 0.85, 1], [1, 0.94, 0.82]);
  const portraitY = useTransform(smoothProgress, [0, 1], [0, 26]);
  const portraitScale = useTransform(smoothProgress, [0, 1], [1, 0.965]);
  const stripY = useTransform(smoothProgress, [0, 1], [0, -10]);

  const fullBio = STUDENT_PROFILE.bioLead;
  const [visibleChars, setVisibleChars] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return fullBio.length;
    }
    return 0;
  });

  useEffect(() => {
    if (visibleChars >= fullBio.length) return;
    const timer = window.setTimeout(() => {
      setVisibleChars((prev) => Math.min(prev + 2, fullBio.length));
    }, 24);
    return () => window.clearTimeout(timer);
  }, [visibleChars, fullBio.length]);

  const isTypingDone = visibleChars >= fullBio.length;

  return (
    <section ref={heroRef} id="top" className="pt-8 pb-16 sm:pt-10 sm:pb-20 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="relative flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-zinc-200/80 dark:border-white/15">
          <p className="launch-rise [animation-delay:40ms] text-sm font-medium text-zinc-600 dark:text-zinc-200 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{formatAcademicStanding(STUDENT_PROFILE.year, STUDENT_PROFILE.branchShort)}</span>
            <span aria-hidden="true" className="text-zinc-400 dark:text-zinc-300">·</span>
            <span>{STUDENT_PROFILE.college}</span>
          </p>

          <div
            role="group"
            aria-label="Page color theme"
            className="launch-rise [animation-delay:60ms] inline-flex items-center gap-1 p-1 rounded-lg bg-zinc-200/70 dark:bg-white/10 border border-zinc-200/80 dark:border-white/15"
          >
            <button
              type="button"
              aria-pressed={theme === 'light'}
              onClick={() => onSelectTheme('light')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                theme === 'light'
                  ? 'bg-white text-[#111113] shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-200 hover:text-[#111113] dark:hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Light</span>
            </button>
          </div>
          <span
            aria-hidden="true"
            className="launch-rule-sweep pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-[#2563EB]/75 via-[#60A5FA]/50 to-transparent"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            style={prefersReduced ? undefined : { y: textY, opacity: textOpacity }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              <h1
                className="launch-rise [animation-delay:100ms] font-display font-semibold tracking-tight text-[#111113] dark:text-zinc-50 leading-[1.08] mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                {STUDENT_PROFILE.headline}
              </h1>

              <p
                aria-label={fullBio}
                className="launch-fade [animation-delay:170ms] relative font-['Courier_New',Courier,monospace] text-base sm:text-[17px] leading-[1.65] text-zinc-600 dark:text-zinc-200 max-w-[54ch] transition-opacity duration-300"
              >
                <span className="invisible select-none" aria-hidden="true">
                  {fullBio}
                </span>
                <span className="absolute inset-0" aria-hidden="true">
                  {fullBio.slice(0, visibleChars)}
                  {!isTypingDone && (
                    <span className="inline-block w-[2px] h-[1em] align-middle ml-0.5 bg-current animate-pulse" />
                  )}
                </span>
              </p>
            </div>

            <div className="launch-rise [animation-delay:210ms] mt-8 pt-2 flex flex-wrap items-center gap-5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white dark:text-[#111113] bg-[#111113] dark:bg-zinc-50 hover:bg-[#2563EB] dark:hover:bg-[#60A5FA] dark:hover:text-white active:scale-[0.98] rounded-lg transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Explore Projects</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#coursework"
                className="inline-flex items-center py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:text-[#111113] dark:hover:text-white underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-400 hover:decoration-[#111113] dark:hover:decoration-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm"
              >
                View 1st-Year Coursework
              </a>
            </div>
          </motion.div>

          <motion.div
            style={prefersReduced ? undefined : { y: portraitY, scale: portraitScale }}
            className="lg:col-span-6"
          >
            <div className="launch-portrait [animation-delay:140ms] relative group h-full min-h-[320px] sm:min-h-[380px] lg:h-[440px] rounded-2xl p-[2px] shadow-[0_12px_32px_-14px_rgba(37,99,235,0.2)] dark:shadow-[0_14px_38px_-14px_rgba(37,99,235,0.34)]">
              <div
                aria-hidden="true"
                className="hero-portrait-orbit-container pointer-events-none absolute -inset-1 rounded-[20px] overflow-hidden opacity-35 dark:opacity-55 blur-lg transition-opacity duration-300 group-hover:opacity-65 dark:group-hover:opacity-80"
              >
                <div className="hero-portrait-orbit-disc" />
              </div>

              <div
                aria-hidden="true"
                className="hero-portrait-orbit-container pointer-events-none absolute inset-0 rounded-2xl overflow-hidden bg-zinc-200/80 dark:bg-white/15"
              >
                <div className="hero-portrait-orbit-disc transition-opacity duration-300 opacity-90 group-hover:opacity-100" />
              </div>

              <ImageWithFallback
                src={STUDENT_PROFILE.heroImage}
                alt={STUDENT_PROFILE.heroImageAlt}
                title={STUDENT_PROFILE.name}
                className="relative z-10 w-full h-full object-cover object-[50%_16%] rounded-[14px] bg-zinc-100 dark:bg-zinc-800"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          style={prefersReduced ? undefined : { y: stripY }}
          className="mt-12 sm:mt-14"
        >
          <div className="launch-fade [animation-delay:250ms] relative overflow-hidden border-t border-b border-zinc-200 dark:border-white/15 px-4 sm:px-6 py-6 rounded-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 transition-[transform,box-shadow,background-color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.01] hover:bg-white/75 dark:hover:bg-white/[0.04] hover:border-[#2563EB]/30 dark:hover:border-[#60A5FA]/35 hover:shadow-[0_10px_28px_-10px_rgba(37,99,235,0.16)] dark:hover:shadow-[0_12px_30px_-10px_rgba(96,165,250,0.22)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#2563EB]/45 to-zinc-300/80 dark:from-transparent dark:via-[#60A5FA]/55 dark:to-zinc-300/35"
            />
            {ACADEMIC_STRIP.map((item, index) => (
              <div
                key={item.label}
                style={{ animationDelay: `${290 + index * 55}ms` }}
                className="launch-rise space-y-1"
              >
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-300">{item.label}</p>
                <p className="font-display text-base font-semibold text-[#111113] dark:text-zinc-50 tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

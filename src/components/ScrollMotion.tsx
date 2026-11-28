import { useRef, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { clampVelocityOffset } from '../utils/portfolio';

interface ScrollParallaxProps {
  children: ReactNode;
  from?: number;
  to?: number;
  scaleFrom?: number;
  scaleTo?: number;
  className?: string;
  innerClassName?: string;
}

export function ScrollParallax({
  children,
  from = -12,
  to = 12,
  scaleFrom = 1,
  scaleTo = 1,
  className = '',
  innerClassName = '',
}: ScrollParallaxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [from, to]);
  const smoothY = useSpring(rawY, {
    stiffness: 190,
    damping: 28,
    mass: 0.35,
  });

  const rawScale = useTransform(scrollYProgress, [0, 1], [scaleFrom, scaleTo]);
  const smoothScale = useSpring(rawScale, {
    stiffness: 190,
    damping: 28,
    mass: 0.35,
  });

  const hasScale = scaleFrom !== 1 || scaleTo !== 1;

  return (
    <div ref={containerRef} className={className}>
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                y: smoothY,
                ...(hasScale ? { scale: smoothScale } : {}),
              }
        }
        className={innerClassName}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ScrollVelocityDriftProps {
  children: ReactNode;
  maxPx?: number;
  sensitivity?: number;
  invert?: boolean;
  className?: string;
}

export function ScrollVelocityDrift({
  children,
  maxPx = 8,
  sensitivity = 0.008,
  invert = false,
  className = '',
}: ScrollVelocityDriftProps) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  const rawDrift = useTransform(scrollVelocity, (latest) => {
    const clamped = clampVelocityOffset(latest, maxPx, sensitivity);
    return invert ? -clamped : clamped;
  });

  const smoothDrift = useSpring(rawDrift, {
    stiffness: 220,
    damping: 26,
    mass: 0.35,
  });

  return (
    <motion.div
      style={prefersReduced ? undefined : { y: smoothDrift }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ScrollRuleAccentProps {
  className?: string;
}

export function ScrollRuleAccent({ className = '' }: ScrollRuleAccentProps) {
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ruleRef,
    offset: ['start 92%', 'start 40%'],
  });

  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    mass: 0.35,
  });

  return (
    <div ref={ruleRef} className={`relative h-px w-full overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-zinc-200/80 dark:bg-white/12"
      />
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: prefersReduced ? 1 : smoothScaleX,
          transformOrigin: 'left center',
        }}
        className="absolute inset-0 bg-gradient-to-r from-[#2563EB]/70 via-[#60A5FA]/50 to-zinc-300/60 dark:from-[#60A5FA]/75 dark:via-[#93C5FD]/45 dark:to-white/20"
      />
    </div>
  );
}

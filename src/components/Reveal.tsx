import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { UNHURRIED_SPRING_TRANSITION } from '../utils/portfolio';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, y = 18, className = '' }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.06 }}
      transition={{
        ...UNHURRIED_SPRING_TRANSITION,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

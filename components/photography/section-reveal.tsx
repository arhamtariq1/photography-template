'use client';

import { motion, useReducedMotion } from 'framer-motion';

import { LUX_EASE, REVEAL_DURATION } from '@/lib/motion';
import { cn } from '@/lib/utils';

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in ms after element enters view */
  delayMs?: number;
}

export function SectionReveal({
  children,
  className,
  delayMs = 0,
}: SectionRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px -6% 0px', amount: 0.12 }}
      transition={{
        duration: REVEAL_DURATION,
        ease: LUX_EASE,
        delay: delayMs / 1000,
      }}
    >
      {children}
    </motion.div>
  );
}

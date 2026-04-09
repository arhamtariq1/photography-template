'use client';

import * as React from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

import { cn } from '@/lib/utils';

export interface CreditCardHeroProps
  extends React.HTMLAttributes<HTMLDivElement> {
  headline: string;
  subtext: string;
  cta: string;
  onCtaClick?: () => void;
  primaryCardImage?: string;
  secondaryCardImage?: string;
  /** Small line on primary frame (e.g. collection name) */
  primaryEyebrow?: string;
  /** Title on primary frame */
  primaryTitle?: string;
  /** Meta on primary frame (e.g. location or deliverables) */
  primaryMeta?: string;
  secondaryEyebrow?: string;
  secondaryTitle?: string;
  secondaryMeta?: string;
}

const DEFAULT_PRIMARY =
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85';
const DEFAULT_SECONDARY =
  'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=85';

export const CreditCardHero = React.forwardRef<
  HTMLDivElement,
  CreditCardHeroProps
>(
  (
    {
      className,
      headline,
      subtext,
      cta,
      onCtaClick,
      primaryCardImage = DEFAULT_PRIMARY,
      secondaryCardImage = DEFAULT_SECONDARY,
      primaryEyebrow = 'Signature',
      primaryTitle = 'Wedding collection',
      primaryMeta = 'Full day · fine art album',
      secondaryEyebrow = 'Editorial',
      secondaryTitle = 'Brand lookbook',
      secondaryMeta = 'Studio · 120 selects',
      ...props
    },
    ref
  ) => {
    const mouseX = useMotionValue(300);
    const mouseY = useMotionValue(200);

    const handleMouseMove = ({
      clientX,
      clientY,
      currentTarget,
    }: React.MouseEvent<HTMLDivElement>) => {
      const { left, top, width, height } =
        currentTarget.getBoundingClientRect();
      mouseX.set(((clientX - left) / width) * 600);
      mouseY.set(((clientY - top) / height) * 400);
    };

    const rotateX = useTransform(mouseY, [0, 400], [7, -7]);
    const rotateY = useTransform(mouseX, [0, 600], [-7, 7]);
    const springRotateX = useSpring(rotateX, { stiffness: 280, damping: 22 });
    const springRotateY = useSpring(rotateY, { stiffness: 280, damping: 22 });

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
      const { width, height } = e.currentTarget.getBoundingClientRect();
      mouseX.set(width / 2);
      mouseY.set(height / 2);
    };

    return (
      <div
        className={cn(
          'mx-auto w-full max-w-3xl [perspective:1100px]',
          className
        )}
        {...props}
      >
        <motion.div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX: springRotateX,
            rotateY: springRotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative flex flex-col items-center justify-center rounded-3xl border border-stone-200/90 bg-[hsl(var(--card))] px-6 py-16 text-center shadow-[var(--lux-shadow)] md:px-10 md:py-20"
        >
        <div className="relative z-20 max-w-xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-lux-text md:text-4xl">
            {headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-lux-text-muted md:text-[1.05rem]">
            {subtext}
          </p>
          <button
            type="button"
            onClick={onCtaClick}
            className="mt-8 cursor-pointer rounded-full bg-[hsl(var(--primary))] px-7 py-3 text-sm font-semibold text-[hsl(var(--primary-foreground))] transition hover:opacity-90"
          >
            {cta}
          </button>
        </div>

        <motion.div
          style={{ transform: 'translateZ(48px)' }}
          className="pointer-events-none absolute -bottom-10 left-0 z-10 hidden h-36 w-56 rounded-xl shadow-2xl ring-1 ring-black/10 sm:block md:-bottom-14 md:-left-6 md:h-40 md:w-72 lg:-bottom-16 lg:-left-10 lg:h-44 lg:w-80"
        >
          <div
            className="absolute inset-0 rounded-xl"
            style={{
              backgroundImage: `url(${primaryCardImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-end p-4 text-left text-white">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
              {primaryEyebrow}
            </p>
            <p className="mt-1 text-sm font-semibold md:text-base">
              {primaryTitle}
            </p>
            <p className="mt-0.5 text-[11px] text-white/80">{primaryMeta}</p>
          </div>
        </motion.div>

        <motion.div
          style={{ transform: 'translateZ(36px)' }}
          className="pointer-events-none absolute -right-4 -top-8 z-10 hidden h-28 w-48 rounded-xl shadow-xl ring-1 ring-black/10 sm:block md:-right-6 md:-top-10 md:h-32 md:w-56 lg:-right-8 lg:-top-12 lg:h-36 lg:w-64"
        >
          <div
            className="absolute inset-0 rounded-xl"
            style={{
              backgroundImage: `url(${secondaryCardImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-end p-3 text-left text-white">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75">
              {secondaryEyebrow}
            </p>
            <p className="mt-0.5 text-xs font-semibold md:text-sm">
              {secondaryTitle}
            </p>
            <p className="mt-0.5 text-[10px] text-white/80">{secondaryMeta}</p>
          </div>
        </motion.div>
      </motion.div>
      </div>
    );
  }
);

CreditCardHero.displayName = 'CreditCardHero';

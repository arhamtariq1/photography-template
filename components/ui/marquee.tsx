'use client';

import type { HTMLAttributes } from 'react';

import { cn } from '@/lib/utils';

export interface MarqueeProps extends HTMLAttributes<HTMLDivElement> {
  pauseOnHover?: boolean;
}

export function Marquee({
  className,
  pauseOnHover = false,
  children,
  ...props
}: MarqueeProps) {
  return (
    <div
      className={cn(
        'flex w-full overflow-hidden',
        pauseOnHover && 'marquee-group',
        className
      )}
      {...props}
    >
      <div className="marquee-track flex w-max shrink-0 gap-[var(--gap,1.5rem)]">
        {children}
        {children}
      </div>
    </div>
  );
}

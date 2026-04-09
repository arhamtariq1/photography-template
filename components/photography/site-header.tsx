'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { LUX_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Collections', href: '#experience' },
  { label: 'Clients', href: '#clients' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

const SCROLL_SOLID = 56;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY > SCROLL_SOLID);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const transparent = !solid;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        solid
          ? 'border-b border-stone-200/90 bg-white/90 shadow-sm backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <motion.div
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: LUX_EASE }}
      >
        <motion.a
          href="#hero"
          className={cn(
            'font-display text-xl tracking-tight transition-colors',
            transparent
              ? 'text-white drop-shadow-md hover:text-amber-100'
              : 'text-lux-text hover:text-lux-accent'
          )}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        >
          Your Brand
        </motion.a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV.map((item, i) => (
            <motion.a
              key={item.href}
              href={item.href}
              className={cn(
                'text-sm font-medium transition-colors',
                transparent
                  ? 'text-white/90 drop-shadow-sm hover:text-amber-100'
                  : 'text-lux-text-muted hover:text-lux-accent'
              )}
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                ease: LUX_EASE,
                delay: prefersReducedMotion ? 0 : 0.06 + i * 0.04,
              }}
            >
              {item.label}
            </motion.a>
          ))}
        </nav>

        <motion.button
          type="button"
          className={cn(
            'inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden',
            transparent
              ? 'border border-white/35 bg-white/10 text-white shadow-sm backdrop-blur-sm'
              : 'border border-stone-200 bg-white/80 text-lux-text shadow-sm'
          )}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </motion.div>

      <div
        className={cn(
          'border-t md:hidden',
          solid
            ? 'border-stone-200/80 bg-white/95 backdrop-blur-lg'
            : 'border-white/10 bg-black/40 backdrop-blur-xl',
          open ? 'block' : 'hidden'
        )}
      >
        <nav className="flex flex-col gap-1 px-6 py-4" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                'rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                transparent
                  ? 'text-white/95 hover:bg-white/10 hover:text-amber-100'
                  : 'text-lux-text-muted hover:bg-stone-100 hover:text-lux-accent'
              )}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

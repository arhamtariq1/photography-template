'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { useEffect, useState } from 'react';

import {
  GALLERY_CATEGORIES,
  PHOTOGRAPHY_IMAGES,
} from '@/lib/photography-constants';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { LUX_EASE } from '@/lib/motion';
import { cn } from '@/lib/utils';

import { SectionReveal } from './section-reveal';

const AUTOPLAY_MS = 3800;

export function GallerySection() {
  const [api, setApi] = useState<CarouselApi>();
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!api) {
      return;
    }
    const embla = api;
    function updateSelected() {
      setSelected(embla.selectedScrollSnap());
    }
    updateSelected();
    embla.on('select', updateSelected);
    embla.on('reInit', updateSelected);
    return () => {
      embla.off('select', updateSelected);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused) {
      return;
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      api.scrollNext();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [api, paused]);

  const slides = PHOTOGRAPHY_IMAGES.gallery;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden border-t border-stone-200/80 bg-gradient-to-b from-white via-lux-bg/30 to-white py-28 md:py-36"
    >
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-stone-200/50 blur-[80px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-[1600px] px-6">
        <SectionReveal className="mx-auto max-w-2xl text-center" delayMs={0}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-lux-accent">
            Portfolio
          </p>
          <h2 className="font-display text-3xl text-lux-text md:text-4xl lg:text-5xl">
            Our Work
          </h2>
          <p className="mt-5 text-lux-text-muted leading-relaxed">
            Explore a collection of our finest shots. Each photograph reflects
            our commitment to quality, creativity, and storytelling. From
            candid moments to carefully crafted compositions, every frame
            speaks for itself.
          </p>
          <ul className="mt-10 flex flex-wrap justify-center gap-2.5">
            {GALLERY_CATEGORIES.map((cat, i) => (
              <motion.li
                key={cat}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  duration: 0.45,
                  ease: LUX_EASE,
                  delay: prefersReducedMotion ? 0 : i * 0.06,
                }}
              >
                <span className="inline-flex rounded-full border border-stone-200/90 bg-white/90 px-4 py-2 text-xs font-semibold text-lux-text-muted shadow-sm ring-1 ring-transparent transition-all hover:border-lux-accent/35 hover:bg-lux-bg/90 hover:text-lux-accent hover:ring-lux-accent/15">
                  {cat}
                </span>
              </motion.li>
            ))}
          </ul>
        </SectionReveal>

        <SectionReveal className="mt-14 md:mt-16" delayMs={120}>
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent md:w-14"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent md:w-14"
              aria-hidden
            />

            <Carousel
              setApi={setApi}
              opts={{
                align: 'start',
                loop: true,
                skipSnaps: false,
                dragFree: false,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-3 md:-ml-4">
                {slides.map((src, index) => (
                  <CarouselItem
                    key={src}
                    className={cn(
                      'pl-3 md:pl-4',
                      'basis-[88%] sm:basis-[55%] md:basis-[42%] lg:basis-[32%] xl:basis-[26%] 2xl:basis-[calc((100%-4rem)/6)]'
                    )}
                  >
                    <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-stone-200/90 bg-stone-100 shadow-lux ring-1 ring-stone-900/[0.04] transition-all duration-500 hover:-translate-y-1 hover:shadow-lux-lg hover:ring-lux-accent/10">
                      <Image
                        src={src}
                        alt={`Gallery ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 88vw, (max-width: 1024px) 42vw, 26vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            <div className="mt-8 flex flex-col items-center gap-3">
              <div className="flex flex-wrap justify-center gap-2">
                {slides.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => api?.scrollTo(i)}
                    className={cn(
                      'h-2 rounded-full transition-all duration-300',
                      i === selected
                        ? 'w-8 bg-lux-accent'
                        : 'w-2 bg-stone-300 hover:bg-stone-400'
                    )}
                    aria-label={`Go to slide ${i + 1}`}
                    aria-current={i === selected}
                  />
                ))}
              </div>
              {paused ? (
                <span className="text-[10px] font-medium uppercase tracking-widest text-lux-text-muted">
                  Paused
                </span>
              ) : null}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

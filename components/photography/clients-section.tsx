'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { useEffect, useState } from 'react';

import { LUX_EASE } from '@/lib/motion';
import { TESTIMONIALS } from '@/lib/photography-constants';
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

import { SectionReveal } from './section-reveal';

const AUTOPLAY_MS = 5200;
const STAR_COUNT = 5;

function TestimonialStars() {
  return (
    <div
      className="mb-4 flex justify-center gap-0.5 md:justify-start"
      role="img"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: STAR_COUNT }, (_, index) => (
        <Star
          key={index}
          className="h-3.5 w-3.5 fill-lux-accent text-lux-accent"
          strokeWidth={0}
          aria-hidden
        />
      ))}
    </div>
  );
}

export function ClientsSection() {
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

  return (
    <section
      id="clients"
      className="border-t border-stone-200/80 bg-gradient-to-b from-lux-bg via-amber-50/30 to-lux-bg py-28 md:py-36"
    >
      <div className="mx-auto max-w-6xl px-6">
        <SectionReveal className="mx-auto max-w-2xl text-center" delayMs={0}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-lux-accent">
            Testimonials
          </p>
          <h2 className="font-display text-3xl text-lux-text md:text-4xl lg:text-5xl">
            Trusted By Our Clients
          </h2>
          <p className="mt-6 text-lux-text-muted leading-relaxed">
            We&apos;ve had the privilege of working with people who trust us
            with their most important moments. Their words mean more than any
            portfolio ever could.
          </p>
        </SectionReveal>

        <SectionReveal className="mt-14 md:mt-20" delayMs={100}>
          <div
            className="relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              className="pointer-events-none absolute -top-6 left-1/2 z-0 h-32 w-32 -translate-x-1/2 rounded-full bg-lux-accent/10 blur-3xl md:h-40 md:w-40"
              aria-hidden
            />

            <Carousel
              setApi={setApi}
              opts={{
                align: 'center',
                loop: true,
                skipSnaps: false,
                dragFree: false,
              }}
              className="relative z-[1] w-full"
            >
              <CarouselContent className="-ml-4 md:-ml-6">
                {TESTIMONIALS.map((item, index) => (
                  <CarouselItem
                    key={`${item.name}-${index}`}
                    className="pl-4 md:pl-6 basis-full md:basis-[88%] lg:basis-[78%]"
                  >
                    <motion.article
                      className={cn(
                        'group relative mx-auto max-w-3xl overflow-hidden rounded-[2rem] border border-stone-200/90 bg-white/95 px-8 py-10 shadow-lux backdrop-blur-sm transition-shadow duration-500 md:px-12 md:py-12',
                        'hover:border-lux-accent/25 hover:shadow-lux-lg'
                      )}
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : {
                              y: -6,
                              transition: {
                                duration: 0.4,
                                ease: LUX_EASE,
                              },
                            }
                      }
                    >
                      <div
                        className="pointer-events-none absolute -right-4 -top-6 font-display text-[7rem] leading-none text-lux-accent/[0.12] select-none md:text-[9rem]"
                        aria-hidden
                      >
                        &ldquo;
                      </div>

                      <div className="relative flex flex-col items-center text-center md:flex-row md:items-start md:gap-10 md:text-left">
                        <div className="relative shrink-0">
                          <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-lux-accent/40 via-amber-100/80 to-stone-200/60 opacity-80 blur-sm transition-opacity duration-500 group-hover:opacity-100" />
                          <div className="relative h-20 w-20 overflow-hidden rounded-full border-4 border-white shadow-md ring-2 ring-lux-accent/20 md:h-24 md:w-24">
                            <Image
                              src={item.avatarUrl}
                              alt=""
                              width={96}
                              height={96}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>

                        <div className="mt-8 min-w-0 flex-1 md:mt-0">
                          <TestimonialStars />
                          <blockquote>
                            <p className="font-display text-xl italic leading-relaxed text-lux-text md:text-2xl md:leading-snug">
                              {item.quote}
                            </p>
                          </blockquote>
                          <footer className="mt-8 flex flex-col items-center gap-1 border-t border-stone-200/80 pt-6 md:items-start">
                            <cite className="not-italic">
                              <span className="text-base font-semibold tracking-tight text-lux-text">
                                {item.name}
                              </span>
                            </cite>
                            <span className="text-sm text-lux-text-muted">
                              {item.role}
                            </span>
                          </footer>
                        </div>
                      </div>
                    </motion.article>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            <div className="mt-10 flex flex-col items-center gap-3">
              <div className="flex flex-wrap justify-center gap-2">
                {TESTIMONIALS.map((item, i) => (
                  <button
                    key={`${item.name}-dot-${i}`}
                    type="button"
                    onClick={() => api?.scrollTo(i)}
                    className={cn(
                      'h-2 rounded-full transition-all duration-300',
                      i === selected
                        ? 'w-8 bg-lux-accent'
                        : 'w-2 bg-stone-300 hover:bg-stone-400'
                    )}
                    aria-label={`Show testimonial ${i + 1}`}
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

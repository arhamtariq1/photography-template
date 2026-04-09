'use client';

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { useId } from 'react';

import { Marquee } from '@/components/ui/marquee';
import {
  HERO_MARQUEE_FRAMES,
  HERO_TESTIMONIAL,
} from '@/lib/photography-constants';

export function PhotographyHero() {
  const decorClipId = `hero-decor-${useId().replace(/:/g, '')}`;

  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-neutral-950 py-14 md:py-24"
    >
      <div className="pointer-events-none absolute bottom-0 right-0 text-neutral-800">
        <svg
          fill="none"
          height="154"
          viewBox="0 0 460 154"
          width="460"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <g clipPath={`url(#${decorClipId})`}>
            <path
              d="M-87.463 458.432C-102.118 348.092 -77.3418 238.841 -15.0744 188.274C57.4129 129.408 180.708 150.071 351.748 341.128C278.246 -374.233 633.954 380.602 548.123 42.7707"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="40"
            />
          </g>
          <defs>
            <clipPath id={decorClipId}>
              <rect fill="white" height="154" width="460" />
            </clipPath>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mx-auto mb-12 flex max-w-5xl flex-col items-center px-6 text-center md:mb-16 lg:px-0">


          <h1 className="relative mb-4 text-4xl font-medium tracking-tight text-neutral-100 sm:text-5xl">
            <span className="block sm:inline">Signature work & </span>
            <span className="relative inline-block">
              stories
              <svg
                className="absolute -right-10 -top-2 -z-10 w-24 text-neutral-700 sm:-right-8"
                fill="none"
                height="86"
                viewBox="0 0 108 86"
                width="108"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M38.8484 16.236L15 43.5793L78.2688 15L18.1218 71L93 34.1172L70.2047 65.2739"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="28"
                />
              </svg>
            </span>
          </h1>

          <p className="max-w-2xl text-neutral-400">
            Editorial weddings, intimate portraits, and brand imagery — crafted
            with patience, light, and a quiet eye for what matters. Scroll the
            strip for a taste of recent frames.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex min-w-[200px] items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
            >
              Book a session
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#gallery"
              className="group inline-flex min-w-[200px] items-center justify-center gap-2 rounded-full border border-neutral-600 bg-neutral-900/50 px-8 py-3.5 text-sm font-medium text-neutral-100 backdrop-blur-sm transition hover:border-neutral-500 hover:bg-neutral-800/80"
            >
              View portfolio
              <ArrowUpRight className="h-4 w-4 opacity-95 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-neutral-950 to-transparent md:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-neutral-950 to-transparent md:w-32" />

          <Marquee
            className="[--duration:52s] [--gap:1.5rem]"
            pauseOnHover
          >
            {HERO_MARQUEE_FRAMES.map((frame) => (
              <div
                className="group flex w-64 shrink-0 flex-col"
                key={frame.title}
              >
                <div className="relative h-[23rem] w-full overflow-hidden rounded-2xl bg-neutral-800">
                  <Image
                    alt={`${frame.title} — ${frame.category}`}
                    className="h-full w-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                    fill
                    sizes="256px"
                    src={frame.image}
                  />
                  <div className="absolute inset-x-0 bottom-0 rounded-b-2xl bg-neutral-950/85 p-3 backdrop-blur-sm">
                    <h3 className="font-semibold text-neutral-100">
                      {frame.title}
                    </h3>
                    <p className="text-sm text-neutral-400">{frame.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </Marquee>
        </div>



        <div className="mt-12 flex justify-center px-6">
          <a
            href="#about"
            className="text-[10px] font-medium uppercase tracking-[0.35em] text-neutral-500 transition hover:text-neutral-300"
          >
            Scroll to story
          </a>
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import { Aperture, Heart, Sparkles } from 'lucide-react';

import { PHOTOGRAPHY_IMAGES } from '@/lib/photography-constants';

import { SectionReveal } from './section-reveal';

const HIGHLIGHTS = [
  {
    icon: Aperture,
    label: 'Craft & light',
    text: 'Composition and colour graded with care.',
  },
  {
    icon: Heart,
    label: 'Human-first',
    text: 'Natural direction so you never feel stiff.',
  },
  {
    icon: Sparkles,
    label: 'Full service',
    text: 'Shoot, edit, and delivery — end to end.',
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-stone-200/80 bg-gradient-to-b from-white to-lux-bg/35 py-28 md:py-32 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-amber-100/45 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-stone-100/90 blur-[80px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <SectionReveal
            className="order-2 lg:order-1 lg:col-span-5"
            delayMs={0}
          >
            <div className="relative mx-auto max-w-md lg:mx-0 lg:max-w-none">
              <div
                className="absolute -bottom-5 -right-5 z-0 hidden h-40 w-40 rounded-3xl border border-lux-accent/25 bg-gradient-to-br from-amber-50/90 to-white shadow-lux sm:block"
                aria-hidden
              />
              <div
                className="absolute -left-4 -top-4 z-0 h-24 w-24 rounded-2xl bg-lux-accent/15 blur-2xl"
                aria-hidden
              />
              <div className="relative z-10">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-stone-200/90 bg-stone-100 shadow-lux-lg ring-[6px] ring-white">
                  <Image
                    src={PHOTOGRAPHY_IMAGES.about}
                    alt="Photographer creating images on location"
                    fill
                    className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-stone-900/10 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-stone-900/[0.06]" />
                </div>
                <p className="mt-5 text-center text-xs font-medium uppercase tracking-[0.2em] text-lux-text-muted lg:text-left">
                  Behind the lens
                </p>
              </div>
            </div>
          </SectionReveal>

          <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-7 lg:pl-4 xl:pl-10">
            <SectionReveal delayMs={80}>
              <div className="mb-6 flex items-center gap-4">
                <span
                  className="h-px w-10 shrink-0 bg-gradient-to-r from-lux-accent to-lux-accent/20"
                  aria-hidden
                />
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-lux-accent">
                  Who we are
                </p>
              </div>
              <h2 className="font-display text-3xl leading-tight tracking-tight text-lux-text md:text-4xl lg:text-[2.75rem] xl:text-5xl">
                About{' '}
                <span className="bg-gradient-to-r from-lux-accent to-amber-600/90 bg-clip-text text-transparent">
                  Us
                </span>
              </h2>
            </SectionReveal>

            <SectionReveal className="mt-6" delayMs={160}>
              <div className="max-w-xl space-y-5 text-base leading-relaxed text-lux-text-muted md:text-lg">
                <p>
                  We are a passionate team of photographers dedicated to
                  capturing life&apos;s most meaningful moments. With a
                  creative eye and attention to detail, we transform ordinary
                  scenes into extraordinary memories.
                </p>
                <p>
                  Whether it&apos;s a wedding, a personal portrait, or a
                  commercial project, our goal is simple — to tell your story
                  through powerful and elegant imagery.
                </p>
              </div>
            </SectionReveal>

            <SectionReveal className="mt-10" delayMs={240}>
              <ul className="grid gap-4 sm:grid-cols-3">
                {HIGHLIGHTS.map(({ icon: Icon, label, text }) => (
                  <li
                    key={label}
                    className="rounded-2xl border border-stone-200/90 bg-white/80 p-5 shadow-sm ring-1 ring-stone-900/[0.03] transition-all duration-300 hover:-translate-y-0.5 hover:border-lux-accent/25 hover:shadow-md hover:ring-lux-accent/10"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lux-accent shadow-sm ring-1 ring-stone-200/80">
                      <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                    </div>
                    <p className="text-sm font-semibold text-lux-text">
                      {label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-lux-text-muted">
                      {text}
                    </p>
                  </li>
                ))}
              </ul>
            </SectionReveal>

            <SectionReveal className="mt-10" delayMs={320}>
              <a
                href="#gallery"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-lux-accent transition-colors hover:text-amber-700"
              >
                Explore our portfolio
                <span
                  aria-hidden
                  className="transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

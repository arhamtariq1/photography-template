'use client';

import { CreditCardHero } from '@/components/ui/credit-card-hero';
import { PHOTOGRAPHY_IMAGES } from '@/lib/photography-constants';

export function SpotlightSection() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 px-4 py-20 md:scroll-mt-28 md:py-28"
      aria-label="Studio collections and packages"
    >
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.28em] text-lux-accent">
          Collections
        </p>
        <CreditCardHero
          headline="Collections crafted around your story"
          subtext="From intimate elopements to full editorial campaigns — every package includes planning, shooting, and a refined edit. Two floating previews show the tone we bring to weddings and brand work."
          cta="Plan your shoot"
          onCtaClick={() => {
            document.getElementById('contact')?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }}
          primaryCardImage={PHOTOGRAPHY_IMAGES.hero}
          secondaryCardImage={PHOTOGRAPHY_IMAGES.gallery[3]}
          primaryEyebrow="Signature"
          primaryTitle="Wedding weekend"
          primaryMeta="Rehearsal · ceremony · celebration"
          secondaryEyebrow="Commercial"
          secondaryTitle="Lookbook & social"
          secondaryMeta="Studio + location · colour-graded"
        />
      </div>
    </section>
  );
}

import { FAQ_ITEMS } from '@/lib/photography-constants';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

import { SectionReveal } from './section-reveal';

export function FaqSection() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden border-t border-stone-200/80 bg-gradient-to-b from-white via-lux-bg/40 to-white py-28 md:py-36"
    >
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-64 w-64 rounded-full bg-amber-100/35 blur-[90px]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionReveal className="text-center" delayMs={0}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-lux-accent">
            Questions
          </p>
          <h2 className="font-display text-3xl text-lux-text md:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-lux-text-muted md:text-base">
            Everything you need to know before we work together — timelines,
            travel, and how booking works.
          </p>
        </SectionReveal>

        <SectionReveal className="mt-14" delayMs={120}>
          <div className="rounded-[1.75rem] border border-stone-200/90 bg-white/90 p-2 shadow-lux backdrop-blur-sm sm:p-3 md:p-4">
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`item-${index}`}
                  className="overflow-hidden rounded-xl border-stone-200/80 px-1 data-[state=open]:bg-lux-bg/40"
                >
                  <AccordionTrigger className="rounded-lg px-3 py-4 text-left text-[15px] font-medium text-lux-text transition-colors hover:bg-lux-bg/50 hover:text-lux-accent hover:no-underline [&[data-state=open]]:bg-lux-bg/50 [&[data-state=open]]:text-lux-accent">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pb-4 pt-0 text-[15px] leading-relaxed text-lux-text-muted">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

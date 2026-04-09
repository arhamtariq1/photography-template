'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import type { LucideIcon } from 'lucide-react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  type ContactFormValues,
  contactFormSchema,
} from '@/lib/contact-schema';
import { CONTACT_STUDIO, PHOTOGRAPHY_IMAGES } from '@/lib/photography-constants';
import { cn } from '@/lib/utils';

import { SectionReveal } from './section-reveal';

const luxInputClassName = cn(
  'rounded-none border-0 border-b border-stone-300/90 bg-transparent px-0 py-2.5 text-[0.9375rem] text-lux-text shadow-none',
  'transition-[border-color,box-shadow] duration-300 placeholder:text-lux-text-muted/60',
  'focus-visible:border-lux-accent focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0'
);

const luxTextareaClassName = cn(
  'min-h-[108px] w-full resize-y rounded-lg border border-stone-200/90 bg-stone-50/50 px-3 py-2.5 text-[0.9375rem] leading-relaxed text-lux-text shadow-none md:min-h-[120px]',
  'transition-[border-color,box-shadow] duration-300 placeholder:text-lux-text-muted/60',
  'focus-visible:border-lux-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lux-accent/20 focus-visible:ring-offset-0'
);

interface ContactChannelRow {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
}

const contactChannels: ContactChannelRow[] = [
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT_STUDIO.email,
    href: `mailto:${CONTACT_STUDIO.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: CONTACT_STUDIO.phone,
    href: `tel:${CONTACT_STUDIO.phone.replace(/[^\d+]/g, '')}`,
  },
  {
    icon: MapPin,
    label: 'Visit',
    value: CONTACT_STUDIO.location,
  },
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  });

  function onSubmit(_data: ContactFormValues) {
    setSubmitted(true);
    reset();
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-stone-200/80 bg-gradient-to-b from-lux-bg via-amber-50/20 to-white py-16 md:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-lux-accent/10 blur-[100px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-stone-200/40 blur-[90px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-6">
        <SectionReveal className="mx-auto max-w-xl text-center" delayMs={0}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.26em] text-lux-accent">
            Contact
          </p>
          <h2 className="font-display text-2xl text-lux-text sm:text-3xl md:text-[2rem]">
            Get in touch
          </h2>
          <p className="mt-3 text-sm text-lux-text-muted leading-relaxed md:text-[0.9375rem]">
            Share your date or idea — we usually reply within one business day.
          </p>
        </SectionReveal>

        <div className="mt-10 grid items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          <SectionReveal
            className="lg:col-span-5 lg:sticky lg:top-24"
            delayMs={60}
          >
            <div className="mx-auto max-w-md space-y-5 lg:mx-0">
              <div className="rounded-2xl border border-stone-200/80 bg-gradient-to-br from-stone-100/90 via-white to-amber-50/30 px-5 py-4 shadow-sm">
                <p className="text-center font-display text-base italic leading-snug text-lux-text md:text-lg">
                  &ldquo;Let&apos;s make something worth framing.&rdquo;
                </p>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-stone-200/90 bg-stone-100 shadow-md ring-2 ring-white">
                <div className="relative aspect-[5/3] max-h-[200px] w-full sm:max-h-[220px]">
                  <Image
                    src={PHOTOGRAPHY_IMAGES.contactPanel}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                    sizes="(max-width: 1024px) 100vw, 320px"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-stone-900/25 to-transparent"
                    aria-hidden
                  />
                </div>
              </div>
            </div>

            <div className="mx-auto mt-6 max-w-md space-y-4 lg:mx-0">
              <h3 className="font-display text-lg text-lux-text md:text-xl">
                Direct line to the studio
              </h3>
              <ul className="space-y-2">
                {contactChannels.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        className="group flex gap-3 rounded-xl border border-transparent py-1.5 pl-0.5 pr-2 transition-colors hover:border-stone-200/80 hover:bg-white/70"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lux-accent/10 text-lux-accent transition-colors group-hover:bg-lux-accent/15">
                          <Icon className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0 pt-0.5">
                          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-lux-text-muted">
                            {label}
                          </span>
                          <span className="mt-0.5 block text-sm font-medium text-lux-text transition-colors group-hover:text-lux-accent">
                            {value}
                          </span>
                        </span>
                      </a>
                    ) : (
                      <div className="flex gap-3 rounded-xl border border-transparent py-1.5 pl-0.5 pr-2">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lux-accent/10 text-lux-accent">
                          <Icon className="h-4 w-4" strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0 pt-0.5">
                          <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-lux-text-muted">
                            {label}
                          </span>
                          <span className="mt-0.5 block text-sm font-medium text-lux-text">
                            {value}
                          </span>
                        </span>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>

          <SectionReveal className="lg:col-span-7" delayMs={120}>
            {submitted ? (
              <div
                className="rounded-2xl border border-lux-accent/35 bg-white/95 px-6 py-10 text-center shadow-lux backdrop-blur-sm md:px-8 md:py-12"
                role="status"
              >
                <p className="font-display text-xl italic text-lux-text md:text-2xl">
                  Thank you — we&apos;ll be in touch shortly.
                </p>
                <p className="mt-3 text-sm text-lux-text-muted">
                  We read every message and respond personally.
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  className="mt-6 text-lux-accent hover:bg-lux-accent/10 hover:text-lux-accent-hover"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </Button>
              </div>
            ) : (
              <div className="rounded-2xl border border-stone-200/90 bg-white/95 p-6 shadow-lux ring-1 ring-stone-900/[0.04] backdrop-blur-sm md:p-7 lg:p-8">
                <div className="mb-5 border-b border-stone-200/80 pb-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-lux-accent">
                    Enquiry form
                  </p>
                  <p className="mt-1.5 font-display text-lg text-lux-text md:text-xl">
                    Share a few details
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-lux-text-muted md:text-sm">
                    Weddings, portraits, events, or commercial — we&apos;ll match
                    our reply to your project.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5"
                  noValidate
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-1.5 sm:col-span-2">
                      <Label
                        htmlFor="name"
                        className="text-xs font-semibold uppercase tracking-[0.2em] text-lux-text-muted"
                      >
                        Name
                      </Label>
                      <Input
                        id="name"
                        {...register('name')}
                        className={luxInputClassName}
                        placeholder="Your name"
                        autoComplete="name"
                      />
                      {errors.name ? (
                        <p className="text-sm text-destructive">
                          {errors.name.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="text-xs font-semibold uppercase tracking-[0.2em] text-lux-text-muted"
                      >
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        {...register('email')}
                        className={luxInputClassName}
                        placeholder="you@example.com"
                        autoComplete="email"
                      />
                      {errors.email ? (
                        <p className="text-sm text-destructive">
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <Label
                        htmlFor="phone"
                        className="text-xs font-semibold uppercase tracking-[0.2em] text-lux-text-muted"
                      >
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        {...register('phone')}
                        className={luxInputClassName}
                        placeholder="+1 · · · · · · · · ·"
                        autoComplete="tel"
                      />
                      {errors.phone ? (
                        <p className="text-sm text-destructive">
                          {errors.phone.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="text-xs font-semibold uppercase tracking-[0.2em] text-lux-text-muted"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      {...register('message')}
                      className={luxTextareaClassName}
                      placeholder="Tell us about your event, timeline, or creative direction..."
                    />
                    {errors.message ? (
                      <p className="text-sm text-destructive">
                        {errors.message.message}
                      </p>
                    ) : null}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="h-11 w-full rounded-full bg-lux-accent text-sm font-semibold tracking-wide text-white shadow-md transition-all hover:bg-lux-accent-hover hover:shadow-md md:h-12"
                  >
                    Send message
                  </Button>
                </form>
              </div>
            )}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

import { Facebook, Instagram, MessageCircle } from 'lucide-react';

import { SectionReveal } from './section-reveal';

const FOOTER_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

const SOCIAL = [
  { label: 'Instagram', href: 'https://instagram.com', icon: Instagram },
  { label: 'Facebook', href: 'https://facebook.com', icon: Facebook },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/',
    icon: MessageCircle,
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="relative border-t border-stone-200/90 bg-gradient-to-b from-lux-bg/80 to-white py-20 shadow-[0_-8px_40px_-16px_rgba(28,25,23,0.07)] md:py-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lux-accent/35 to-transparent"
        aria-hidden
      />
      <SectionReveal className="w-full" delayMs={0}>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6 md:flex-row md:items-start md:justify-between md:gap-10">
          <div className="max-w-sm text-center md:text-left">
            <p className="font-display text-xl tracking-tight text-lux-text md:text-2xl">
              Your Brand Name
            </p>
            <p className="mt-3 text-sm leading-relaxed text-lux-text-muted">
              © 2026 Your Brand Name. All rights reserved.
            </p>
            <p className="mt-1 text-sm text-lux-text-muted/90">
              Capturing moments, creating memories.
            </p>
          </div>

          <nav
            className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-lux-text-muted md:justify-end"
            aria-label="Footer"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-1 transition-colors hover:text-lux-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {SOCIAL.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-200/90 bg-white text-lux-text-muted shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-lux-accent/45 hover:text-lux-accent hover:shadow-md"
                aria-label={label}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </a>
            ))}
          </div>
        </div>
      </SectionReveal>
    </footer>
  );
}

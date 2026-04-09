import { AboutSection } from './about-section';
import { ClientsSection } from './clients-section';
import { ContactSection } from './contact-section';
import { FaqSection } from './faq-section';
import { GallerySection } from './gallery-section';
import { PhotographyHero } from './photography-hero';
import { SpotlightSection } from './spotlight-section';
import { SiteFooter } from './site-footer';
import { SiteHeader } from './site-header';

export function PhotographyLanding() {
  return (
    <div className="min-h-screen overflow-x-clip bg-lux-bg text-lux-text antialiased">
      <SiteHeader />
      <main className="relative isolate">
        <PhotographyHero />
        <AboutSection />
        <GallerySection />
        <SpotlightSection />
        <ClientsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}

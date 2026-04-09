/** Curated photography imagery (Unsplash CDN — stable, high quality). */

export const PHOTOGRAPHY_IMAGES = {
  hero:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=85',
  about:
    'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1400&q=85',
  /** Contact section — editorial / studio mood */
  contactPanel:
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=85',
  /** Gallery carousel — stable Unsplash URLs (w=1200) */
  gallery: [
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1529634806980-06c0d7fef9b1?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1429962714451-bb934ecdc4db?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=85',
    'https://images.unsplash.com/photo-1452587925148-ce544e29e822?auto=format&fit=crop&w=1200&q=85',
  ],
} as const;

/** Hero marquee — portfolio frames (Unsplash) */
export interface HeroMarqueeFrame {
  image: string;
  title: string;
  category: string;
}

export const HERO_MARQUEE_FRAMES: HeroMarqueeFrame[] = [
  {
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=85',
    title: 'Lake vows',
    category: 'Weddings',
  },
  {
    image:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85',
    title: 'Golden hour',
    category: 'Portraits',
  },
  {
    image:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=85',
    title: 'Runway light',
    category: 'Editorial',
  },
  {
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=85',
    title: 'Desert silence',
    category: 'Fine art',
  },
  {
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=85',
    title: 'Studio stills',
    category: 'Commercial',
  },
  {
    image:
      'https://images.unsplash.com/photo-1429962714451-bb934ecdc4db?auto=format&fit=crop&w=800&q=85',
    title: 'City after dark',
    category: 'Lifestyle',
  },
];

/** Short quote under hero marquee */
export const HERO_TESTIMONIAL = {
  quote:
    'The attention to light and composition was extraordinary. Our gallery feels like a magazine spread — every image earns its place on the wall.',
  name: 'Sarah & James',
  role: 'Wedding clients',
  avatarUrl:
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=200&h=200&q=85',
} as const;

export const GALLERY_CATEGORIES = [
  'Weddings',
  'Portraits',
  'Events',
  'Commercial',
] as const;

/** Shown beside the contact form — update for your studio */
export const CONTACT_STUDIO = {
  email: 'hello@yourstudio.com',
  phone: '+1 (555) 000-0000',
  location: 'Studio visits by appointment · NYC',
} as const;

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatarUrl: string;
}

/** Client stories — carousel in Clients section */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Every frame felt intentional. They disappeared into the day yet captured everything we will treasure for a lifetime — the laughter, the tears, and the light.',
    name: 'Sarah & James',
    role: 'Wedding clients · Lake Como',
    avatarUrl:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=200&h=200&q=85',
  },
  {
    quote:
      'Our brand shoot finally matches how premium we feel in person. Direction was clear, the gallery was delivered on time, and the images perform across every channel.',
    name: 'Elena Marchetti',
    role: 'Creative Director · Maison North',
    avatarUrl:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=85',
  },
  {
    quote:
      'Warm, patient, and absurdly talented. The portraits are the first thing guests comment on in our home — timeless without feeling stiff.',
    name: 'Michael Reyes',
    role: 'Portrait commission · London',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=85',
  },
  {
    quote:
      'They covered our gala like a documentary crew with an editor\'s eye. Crisp, emotive, and exactly what our sponsors needed for the press kit.',
    name: 'Priya Kapoor',
    role: 'Events lead · Aurora Foundation',
    avatarUrl:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=85',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How can I book a session?',
    answer:
      'You can easily book through our contact form or reach out to us directly via email or phone.',
  },
  {
    question: 'Do you travel for shoots?',
    answer:
      'Yes, we are available for travel depending on the project requirements.',
  },
  {
    question: 'How long does it take to deliver photos?',
    answer:
      'Typically, delivery takes 5–10 business days depending on the project.',
  },
  {
    question: 'Do you offer editing services?',
    answer:
      'Yes, all our photos are professionally edited to ensure the highest quality.',
  },
];

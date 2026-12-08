export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  deliverable: string;
  videoSrc: string;
  posterSrc: string;
  aspectRatio: '16:9';
  duration: string;
  description: string;
}

export const WHATSAPP_DISPLAY_NUMBER = '+91 7401543641';
export const STUDIO_EMAIL = 'aswin@aevanta.in';

export const WHATSAPP_CTA_URL =
  'https://wa.me/917401543641?text=Hi%20AEVANTA%21%20I%20would%20like%20to%20discuss%20our%20next%20property%20campaign.';

/** WhatsApp link for brands and agencies (Commercials pages). */
export const WHATSAPP_COMMERCIAL_URL =
  'https://wa.me/917401543641?text=Hi%20AEVANTA%21%20I%20would%20like%20to%20discuss%20a%20commercial%20for%20our%20brand.';

/** WhatsApp link for the home page, which serves both divisions. */
export const WHATSAPP_GENERAL_URL =
  'https://wa.me/917401543641?text=Hi%20AEVANTA%21%20I%20would%20like%20to%20discuss%20a%20film%20project.';

/** Picks the WhatsApp link that matches the page the visitor is on. */
export function getWhatsAppUrlForPath(path: string): string {
  if (path === '/commercials' || path.startsWith('/commercials/')) return WHATSAPP_COMMERCIAL_URL;
  if (path === '/real-estate') return WHATSAPP_CTA_URL;
  return WHATSAPP_GENERAL_URL;
}

export function getPackageWhatsAppUrl(planName: string, price: string): string {
  const message = `Hi AEVANTA! I would like to inquire about the ${planName} (${price}) real estate film package.`;
  return `https://wa.me/917401543641?text=${encodeURIComponent(message)}`;
}

export function getPackageMailtoUrl(planName: string, price: string): string {
  const subject = `Project Inquiry: ${planName} (${price}) — AEVANTA Real Estate Film Production`;
  const body = `Hi Aswin,\n\nI would like to discuss the ${planName} (${price}) package for our next property campaign.\n\nProperty details / references:\n`;
  return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const BRAND_LOGO_PATH = '/assets/aevanta-logo.png';

/**
 * Central portfolio data mapping all three Real Estate AI videos
 * to their stable root-relative static MP4 and poster paths inside public/assets/.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'property-1',
    index: '01',
    title: 'The Sanctuary Villa — Architectural Property Film',
    subtitle: 'Day-to-Night Exterior & Interior Cinema',
    category: 'Cinematic Property Film',
    location: 'Luxury Villa Residence',
    deliverable: '16:9 Widescreen · Day & Twilight Cut',
    videoSrc: '/assets/videos/property-1.mp4',
    posterSrc: '/assets/posters/property-1.jpg',
    aspectRatio: '16:9',
    duration: '0:39',
    description:
      'Fluid architectural camera movement through manicured courtyard entrances, double-height living spaces, crystal chandelier details, and twilight pool illumination.'
  },
  {
    id: 'property-2',
    index: '02',
    title: 'Al Barari Estate — Presenter & Aerial Property Film',
    subtitle: 'On-Camera Host, Interior Tour & Night Drone Reveal',
    category: 'Cinematic Property Film',
    location: 'Al Barari, Dubai',
    deliverable: '16:9 Widescreen · Host + Aerial Cut',
    videoSrc: '/assets/videos/property-2.mp4',
    posterSrc: '/assets/posters/property-2.jpg',
    aspectRatio: '16:9',
    duration: '0:59',
    description:
      'Presenter-led luxury estate showcase featuring spoken narrative, bespoke interior transitions, glass wine room, sunset pool terrace, and night aerial drone choreography.'
  },
  {
    id: 'property-3',
    index: '03',
    title: 'Rainforest Rammed-Earth Pavilion — Architectural Film',
    subtitle: 'Morning Sunbeams, Thermal Lap Pool & Dusk Terrace',
    category: 'Cinematic Property Film',
    location: 'Tropical Forest Sanctuary',
    deliverable: '16:9 Widescreen · Dawn to Dusk Cut',
    videoSrc: '/assets/videos/property-3.mp4',
    posterSrc: '/assets/posters/property-3.jpg',
    aspectRatio: '16:9',
    duration: '0:34',
    description:
      'Atmospheric architectural film moving through misty rainforest light, warm timber interiors, a steaming indoor-outdoor lap pool, circular oculus framing, and twilight reflection.'
  }
];

export interface PricingTier {
  index: string;
  name: string;
  price: string;
  videoCount: string;
  durationSpec: string;
  revisionsSpec: string;
  featured?: boolean;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    index: '01',
    name: 'ESSENTIAL',
    price: '$199',
    videoCount: '1 Film',
    durationSpec: '20–30 Seconds',
    revisionsSpec: '24h Delivery',
    features: [
      '1 cinematic property film',
      '20–30 seconds',
      'Professional editing and transitions',
      'Music and sound design',
      '1 revision',
      'Delivered in 24 hours'
    ]
  },
  {
    index: '02',
    name: 'SIGNATURE',
    price: '$350',
    videoCount: '2 Films',
    durationSpec: 'Up to 60s Each',
    revisionsSpec: '24h Delivery',
    featured: true,
    features: [
      '2 cinematic property films',
      'Up to 60 seconds each',
      'Includes 9:16 vertical for Reels',
      'Different creative approaches',
      'Premium editing and transitions',
      'Music and sound design',
      '1 revision per video',
      'Delivered in 24 hours'
    ]
  },
  {
    index: '03',
    name: 'EXCLUSIVE',
    price: '$600',
    videoCount: '4 Films',
    durationSpec: 'Up to 60s Each',
    revisionsSpec: '48h Delivery',
    features: [
      '4 cinematic property films',
      'Up to 60 seconds each',
      'Includes 9:16 vertical for Reels',
      'Individual creative direction',
      'Premium cinematic editing',
      'Music and sound design',
      'Priority production scheduling',
      '1 revision per video',
      'Delivered in 48 hours'
    ]
  }
];

export interface ProcessStep {
  index: string;
  title: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01.',
    title: 'Share your property photographs, footage and brief.'
  },
  {
    index: '02.',
    title: 'We develop the creative direction.'
  },
  {
    index: '03.',
    title: 'AEVANTA produces your cinematic property films.'
  },
  {
    index: '04.',
    title: 'Review, revise and receive your final videos.'
  }
];

export const PACKAGE_DISCLAIMER =
  'All packages are subject to asset review and production approval. AI-generated architectural changes or fictional property features will not be presented as verified features of an actual listing.';

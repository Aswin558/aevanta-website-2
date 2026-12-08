export interface CommercialProject {
  id: 'orrin' | 'car' | 'nomly';
  slug: string;
  brand: string;
  title: string;
  displayTitle: string;
  tag: 'Spec Ad';
  duration: string;
  format: string;
  genre: string;
  role: string;
  logline: string;
  videoSrc: string;
  posterSrc: string;
  detailUrl: string;
  featured?: boolean;
}

/**
 * Configurable title for the Car EV spec ad and detail links.
 */
export const CAR_COMMERCIAL_TITLE = 'Emerald Coupé';

export const COMMERCIAL_LINKS = {
  orrin: '/commercials/orrin',
  car: '/commercials/car',
  nomly: '/commercials/nomly'
} as const;

export const COMMERCIAL_PROJECTS: CommercialProject[] = [
  {
    id: 'car',
    slug: 'car',
    brand: 'Fictional EV Brand',
    title: CAR_COMMERCIAL_TITLE,
    displayTitle: `${CAR_COMMERCIAL_TITLE}`,
    tag: 'Spec Ad',
    duration: '2:17',
    format: 'Fictional EV brand spec ad · 16:9 Widescreen',
    genre: 'Automotive / Narrative EV Spec Ad',
    role: 'Concept, direction, AI generation, edit, color, sound',
    logline:
      'A green electric coupe, a sun-soaked city, and a drive with a charming driver and passenger.',
    videoSrc: '/assets/videos/car-podium-ad-1080.mp4?v=2',
    posterSrc: '/assets/posters/car-podium-ad-1080.jpg',
    detailUrl: COMMERCIAL_LINKS.car,
    featured: true
  },
  {
    id: 'nomly',
    slug: 'nomly',
    brand: 'Nomly (Fictional food delivery app)',
    title: 'Nomly',
    displayTitle: 'Nomly',
    tag: 'Spec Ad',
    duration: '0:42',
    format: 'Recreation study · 16:9 Widescreen',
    genre: 'Consumer App / Visual Effects Commercial',
    role: 'AI generation, edit, color, sound',
    logline: 'Friends order food from around the world without leaving the couch.',
    videoSrc: '/assets/videos/nomly-ad-1080.mp4?v=2',
    posterSrc: '/assets/posters/nomly-ad-1080.jpg',
    detailUrl: COMMERCIAL_LINKS.nomly,
    featured: false
  },
  {
    id: 'orrin',
    slug: 'orrin',
    brand: 'ORRIN (Fictional watch brand)',
    title: 'Borrowed Time',
    displayTitle: 'ORRIN — “Borrowed Time”',
    tag: 'Spec Ad',
    duration: '0:42',
    format: 'Fictional watch brand spec ad · 16:9 Widescreen',
    genre: 'Historical Drama / Heritage Horology Spec Ad',
    role: 'Concept, direction, AI generation, edit, color, sound',
    logline:
      "One watch, passed down through generations — from a boy, to a soldier in the trenches, to a grandfather's final gift.",
    videoSrc: '/assets/videos/orrin-borrowed-time-1080.mp4?v=2',
    posterSrc: '/assets/posters/orrin-borrowed-time-1080.jpg',
    detailUrl: COMMERCIAL_LINKS.orrin,
    featured: false
  }
];

/* =========================================================
   COMMERCIAL PACKAGES (USD, worldwide)
========================================================= */

export interface CommercialPackage {
  id: 'launch' | 'campaign' | 'studio';
  name: string;
  price: string;
  priceNote?: string;
  summary: string;
  delivery: string;
  recommended?: boolean;
  features: string[];
}

export const COMMERCIAL_PACKAGES: CommercialPackage[] = [
  {
    id: 'launch',
    name: 'Launch',
    price: '$800',
    summary: '1 × 30s commercial',
    delivery: '48 hours',
    features: [
      '1 × 30-second cinematic commercial (16:9)',
      '21:9 cinema version',
      '9:16 vertical cut for Reels, TikTok & Shorts',
      '2 × 6-second quick ads',
      'Script, AI voiceover, licensed music & sound design',
      '2 rounds of changes'
    ]
  },
  {
    id: 'campaign',
    name: 'Campaign',
    price: '$1,500',
    summary: '30s hero + hook variants',
    delivery: '48 hours',
    recommended: true,
    features: [
      'Everything in Launch',
      '2 × 15-second versions with different opening hooks',
      '4 × 6-second quick ads',
      'All formats: 16:9, 21:9, 9:16, 4:5 & 1:1',
      'Built for Meta, TikTok & YouTube ad testing',
      '3 rounds of changes'
    ]
  },
  {
    id: 'studio',
    name: 'Studio',
    price: '$2,500',
    priceNote: 'from',
    summary: '60s brand film or monthly production',
    delivery: '48h per film',
    features: [
      '60-second brand film, or monthly ad production',
      'Full set of cutdowns and formats',
      'White-label option for agencies',
      'Dedicated creative direction',
      'Priority production scheduling'
    ]
  }
];

export const COMMERCIAL_ADD_ONS: { label: string; price: string }[] = [
  { label: 'Extra 6-second ad', price: '$100' },
  { label: 'Extra format', price: '$75' },
  { label: 'Extra round of changes', price: '$150' },
  { label: 'Rush delivery in 24 hours', price: '+30%' }
];

export function getCommercialPackageWhatsAppUrl(pkg: CommercialPackage): string {
  const price = pkg.priceNote ? `${pkg.priceNote} ${pkg.price}` : pkg.price;
  const message = `Hi AEVANTA! I would like to inquire about the ${pkg.name} commercial package (${price}).`;
  return `https://wa.me/917401543641?text=${encodeURIComponent(message)}`;
}

export function getCommercialPackageMailtoUrl(pkg: CommercialPackage): string {
  const price = pkg.priceNote ? `${pkg.priceNote} ${pkg.price}` : pkg.price;
  const subject = `Commercial Inquiry: ${pkg.name} (${price}) — AEVANTA`;
  const body = `Hi Aswin,\n\nI would like to discuss the ${pkg.name} commercial package (${price}).\n\nBrand / product:\nWebsite:\nWhere the ad will run:\n`;
  return `mailto:aswin@aevanta.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

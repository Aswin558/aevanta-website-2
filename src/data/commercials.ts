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
    videoSrc: '/assets/videos/orrin-borrowed-time.mp4',
    posterSrc: '/assets/posters/orrin-borrowed-time.jpg',
    detailUrl: COMMERCIAL_LINKS.orrin,
    featured: true
  },
  {
    id: 'car',
    slug: 'car',
    brand: 'Fictional EV Brand',
    title: CAR_COMMERCIAL_TITLE,
    displayTitle: `${CAR_COMMERCIAL_TITLE}`,
    tag: 'Spec Ad',
    duration: '2:18',
    format: 'Fictional EV brand spec ad · 16:9 Widescreen',
    genre: 'Automotive / Narrative EV Spec Ad',
    role: 'Concept, direction, AI generation, edit, color, sound',
    logline:
      'A green electric coupe, a sun-soaked city, and a drive with a charming driver and passenger.',
    videoSrc: '/assets/videos/car-podium-ad.mp4',
    posterSrc: '/assets/posters/car-podium-ad.jpg',
    detailUrl: COMMERCIAL_LINKS.car,
    featured: false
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
    videoSrc: '/assets/videos/nomly-ad.mp4',
    posterSrc: '/assets/posters/nomly-ad.jpg',
    detailUrl: COMMERCIAL_LINKS.nomly,
    featured: false
  }
];

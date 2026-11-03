export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: string;
  filterKey: 'ugc' | 'commercial';
  videoSrc: string;
  posterSrc: string;
  aspectRatio: '16:9' | '9:16';
  duration: string;
  featuredSpan?: 'wide' | 'vertical' | 'standard';
  description: string;
}

export const WHATSAPP_CTA_URL =
  'https://wa.me/917401543641?text=Hi%20AEVANTA%21%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20advertising%20project.';

export const WHATSAPP_DISPLAY_NUMBER = '+91 7401543641';

export const BRAND_LOGO_PATH = '/assets/aevanta-logo.png';

/**
 * Central portfolio data mapping each of the five supplied portfolio videos
 * to its stable root-relative static MP4 and poster paths inside public/assets/.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'jewellery',
    index: '01',
    title: 'Jewellery Commercial',
    category: 'Cinematic Product Commercial',
    filterKey: 'commercial',
    videoSrc: '/assets/videos/jewellery.mp4',
    posterSrc: '/assets/posters/jewellery.jpg',
    aspectRatio: '16:9',
    duration: '0:33',
    featuredSpan: 'wide',
    description:
      'High-craft luxury jewellery showcase combining macro gemstone detailing, silk drapery motion, and editorial portrait lighting.'
  },
  {
    id: 'fizzyup-orange',
    index: '02',
    title: 'FizzyUp Orange Drink Commercial',
    category: 'Social Media Video Advertisement',
    filterKey: 'commercial',
    videoSrc: '/assets/videos/fizzyup-orange.mp4',
    posterSrc: '/assets/posters/fizzyup-orange.jpg',
    aspectRatio: '9:16',
    duration: '0:10',
    featuredSpan: 'vertical',
    description:
      'High-energy vertical 3D animated beverage spot engineered to capture attention in social feeds.'
  },
  {
    id: 'headphones',
    index: '03',
    title: 'Headphones Advertisement',
    category: 'Cinematic Product Commercial',
    filterKey: 'commercial',
    videoSrc: '/assets/videos/headphones.mp4',
    posterSrc: '/assets/posters/headphones.jpg',
    aspectRatio: '16:9',
    duration: '0:24',
    featuredSpan: 'standard',
    description:
      'Atmospheric acoustic hardware film transitioning from dark submerged ripples to tactile leather and studio lighting.'
  },
  {
    id: 'maya-skincare',
    index: '04',
    title: 'Maya Skincare UGC Advertisement',
    category: 'AI UGC Video Advertisement',
    filterKey: 'ugc',
    videoSrc: '/assets/videos/maya-skincare.mp4',
    posterSrc: '/assets/posters/maya-skincare.jpg',
    aspectRatio: '16:9',
    duration: '0:10',
    featuredSpan: 'standard',
    description:
      'Creator-style skincare review and product demonstration with natural daylight framing and direct-to-camera delivery.'
  },
  {
    id: 'face-serum-ugc',
    index: '05',
    title: 'Woman Applying Face Serum UGC Advertisement',
    category: 'AI UGC Video Advertisement',
    filterKey: 'ugc',
    videoSrc: '/assets/videos/face-serum-ugc.mp4',
    posterSrc: '/assets/posters/face-serum-ugc.jpg',
    aspectRatio: '16:9',
    duration: '0:10',
    featuredSpan: 'standard',
    description:
      'Intimate mirror-selfie routine spot highlighting serum texture, single-drop application, and authentic creator storytelling.'
  }
];

export interface StudioService {
  index: string;
  title: string;
  description: string;
  formats: string;
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    index: '01.',
    title: 'AI UGC Ads',
    description:
      'Authentic, creator-style advertising designed for modern social platforms.',
    formats: 'Direct-to-Camera · Product Demos · Creator Testimonials'
  },
  {
    index: '02.',
    title: 'Cinematic Product Commercials',
    description:
      'Premium product storytelling with cinematic visuals and engaging motion.',
    formats: 'Hero Brand Films · Macro Product Reveal · 16:9 Widescreen'
  },
  {
    index: '03.',
    title: 'Social Media Video Ads',
    description:
      'Attention-grabbing short-form video content built for digital campaigns.',
    formats: '9:16 Vertical Reels · High-Retention Hooks · Paid Social'
  }
];

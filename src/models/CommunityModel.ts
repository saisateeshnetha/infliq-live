/**
 * @module models/CommunityModel.ts
 * Domain models, seed fixtures, and constants for the Community module.
 */
import type { CommunityItem } from '../types';
import { FIGMA_ICONS, MEDIA } from './MediaModel';

export const FEATURED_COMMUNITIES: CommunityItem[] = [
  {
    id: 'comm-health',
    name: 'Health Care',
    country: 'INDIA',
    iconSrc: FIGMA_ICONS.communityHealth,
    image: MEDIA.community.healthBg,
    description:
      'The healthcare industry focuses on improving and maintaining people’s health through medical services, technology, pharmaceuticals, diagnostics, and patient care solutions. It includes hospitals, clinics, medical devices, telemedicine, health insurance, wellness platforms, and healthcare professionals working together to provide effective treatment, prevention, and care management.',
    members: [MEDIA.avatars[0], MEDIA.avatars[1], MEDIA.avatars[2]],
    extraCount: '18+',
    joined: false,
    bookmarked: false,
  },
  {
    id: 'comm-space',
    name: 'Deep Space',
    country: 'UK',
    iconType: 'orbit',
    image: MEDIA.community.deepSpaceBg,
    description:
      'Deep space refers to the vast regions of the universe beyond Earth’s atmosphere and our solar system, where galaxies, stars, planets, black holes, and cosmic phenomena exist across unimaginable distances. It represents exploration, discovery, and advanced scientific research aimed at understanding the origins of the universe, space environments, and the potential for life beyond Earth.',
    members: [MEDIA.avatars[3], MEDIA.avatars[4], MEDIA.avatars[5]],
    extraCount: '18+',
    joined: false,
    bookmarked: false,
  },
];

export const ALL_COMMUNITIES: CommunityItem[] = [
  { id: 'c1', name: 'Entrepreneurship', country: 'INDIA', image: MEDIA.community.enterpriseBg, iconSrc: FIGMA_ICONS.communityEnterprise, fullIcon: true },
  { id: 'c2', name: 'Automobiles', country: 'USA', image: MEDIA.community.autoBg, iconSrc: FIGMA_ICONS.communityCar, badgeBg: 'bg-[#ccf3ff]' },
  { id: 'c3', name: 'Health Care', country: 'INDIA', image: MEDIA.community.healthBg, iconSrc: FIGMA_ICONS.communityHealth, fullIcon: true },
  { id: 'c4', name: 'Careers', country: 'INDIA', image: MEDIA.community.techBg, lucideIcon: 'briefcase', badgeBg: 'bg-[#e9d5ff] text-[#6d28d9]' },
  { id: 'c5', name: 'Gaming & Esports', country: 'USA', image: MEDIA.community.gamingBg, iconSrc: FIGMA_ICONS.communityGaming, badgeBg: 'bg-[#dbeafe]' },
  { id: 'c6', name: 'Crypto Currency', country: 'AUS', image: MEDIA.feed.neonSwirl, lucideIcon: 'gem', badgeBg: 'bg-[#ecfccb] text-[#65a30d]' },
  { id: 'c7', name: 'Deep Space', country: 'UK', image: MEDIA.community.deepSpaceBg, lucideIcon: 'orbit', badgeBg: 'bg-[#dbeafe] text-[#1d4ed8]' },
  { id: 'c8', name: 'Quantum Computing', country: 'INDIA', image: MEDIA.community.quantumBg, iconSrc: FIGMA_ICONS.communityQuantum, fullIcon: true },
  { id: 'c9', name: 'Aerospace', country: 'CHINA', image: MEDIA.community.aerospaceBg, iconSrc: FIGMA_ICONS.communityAerospace, fullIcon: true },
  { id: 'c10', name: 'Manufacturing', country: 'INDIA', image: MEDIA.thumbs.studio, lucideIcon: 'factory', badgeBg: 'bg-[#ffedd5] text-[#c2410c]' },
  { id: 'c11', name: 'Politics', country: 'INDIA', image: MEDIA.feed.blueStreet, lucideIcon: 'landmark', badgeBg: 'bg-[#d1fae5] text-[#047857]' },
  { id: 'c12', name: 'Agriculture', country: 'INDIA', image: MEDIA.stories[2], lucideIcon: 'sprout', badgeBg: 'bg-[#dcfce7] text-[#15803d]' },
  { id: 'c13', name: 'Science', country: 'INDIA', image: MEDIA.thumbs.mosaic, lucideIcon: 'flask', badgeBg: 'bg-[#ede9fe] text-[#6d28d9]' },
  { id: 'c14', name: 'Travel & Tourism', country: 'JAPAN', image: MEDIA.feed.cottonCandy, lucideIcon: 'compass', badgeBg: 'bg-[#fce7f3] text-[#db2777]' },
  { id: 'c15', name: 'Technology', country: 'USA', image: MEDIA.stories[1], lucideIcon: 'laptop', badgeBg: 'bg-[#dbd2ff] text-[#3d269a]' },
].map((item) => ({
  ...item,
  members: [MEDIA.avatars[0], MEDIA.avatars[1], MEDIA.avatars[2]],
  extraCount: '18+',
  joined: false,
  bookmarked: false,
}));

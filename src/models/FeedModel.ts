/**
 * @module models/FeedModel.ts
 * Domain models, seed fixtures, and constants for the Feed module.
 */
import type { BuzzItem, FeedPost, FollowRequest, PopularProfile, StoryItem } from '../types';
import { MEDIA } from './MediaModel';

export const STORIES_DATA: StoryItem[] = [
  { id: 's1', name: 'Zoya Idris', location: 'Hoboken, NJ, US', count: '2 New', time: '3h ago', image: MEDIA.stories[0], avatar: MEDIA.rizwanaAvatar, verified: true },
  { id: 's2', name: 'Marcus Chen', location: 'Brooklyn, NY, US', count: '3 New', time: '3h ago', image: MEDIA.stories[1], avatar: MEDIA.avatars[0], verified: false },
  { id: 's3', name: 'Elena Rostova', location: 'Seattle, WA, US', count: '5 New', time: '4h ago', image: MEDIA.stories[2], avatar: MEDIA.avatars[1], verified: true },
  { id: 's4', name: 'Aria Patel', location: 'Austin, TX, US', count: '4 New', time: '5h ago', image: MEDIA.stories[3], avatar: MEDIA.avatars[2], verified: false },
  { id: 's5', name: 'Noah Brooks', location: 'Chicago, IL, US', count: '3 New', time: '6h ago', image: MEDIA.stories[4], avatar: MEDIA.avatars[3], verified: false },
  { id: 's6', name: 'Chloe Taylor', location: 'San Diego, CA, US', count: '7 New', time: '7h ago', image: MEDIA.stories[5], avatar: MEDIA.avatars[4], verified: true },
  { id: 's7', name: 'Sophia Lin', location: 'San Francisco, CA, US', count: '4 New', time: '8h ago', image: MEDIA.stories[6], avatar: MEDIA.avatars[5], verified: false },
  { id: 's8', name: 'Liam Brooks', location: 'Boston, MA, US', count: '2 New', time: '9h ago', image: MEDIA.stories[7], avatar: MEDIA.avatars[6], verified: true },
  { id: 's9', name: 'Hannah Kim', location: 'Portland, OR, US', count: '6 New', time: '10h ago', image: MEDIA.stories[8], avatar: MEDIA.avatars[7], verified: false },
];

export const INITIAL_POSTS: FeedPost[] = [
  {
    id: 'p1',
    author: 'Rizwana',
    verified: true,
    avatar: MEDIA.rizwanaAvatar,
    timeAgo: '2h ago',
    layout: 'five-bento',
    images: [
      MEDIA.feed.blueStreet,
      MEDIA.feed.neonSwirl,
      MEDIA.feed.purpleNebula,
      MEDIA.feed.cottonCandy,
      MEDIA.feed.coast,
    ],
    caption:
      'Great Nicobar Island is one of the most beautiful places I have ever seen. I will do everything I can to protect it from those who seek to destroy India’s incredible ecological wealth.',
    hashtags: ['#Landscape', '#Nature', '#Colors', '#Infliq'],
    likes: 2500,
    liked: false,
    commentsCount: 256,
    reposts: 32,
    shares: 44,
    comments: [
      { id: 'c1', author: 'Michael Chang', avatar: MEDIA.avatars[0], time: '2 h ago', text: 'I learned so much from this! Great work! 👍', likes: 45, replies: 3 },
      { id: 'c2', author: 'Emma Johnson', avatar: MEDIA.avatars[1], time: '5 h ago', text: 'This is a game-changer! Appreciate it! 🙏', likes: 39, replies: 5 },
      { id: 'c3', author: 'Liam Smith', avatar: MEDIA.avatars[2], time: '6 h ago', text: 'Incredible insights! Very helpful! 😊', likes: 28, replies: 1 },
      { id: 'c4', author: 'Jessica Patel', avatar: MEDIA.avatars[3], time: '3 h ago', text: 'Absolutely loved this! Keep it up! 🔥', likes: 27, replies: 2 },
      { id: 'c5', author: 'David Kim', avatar: MEDIA.avatars[4], time: '4 h ago', text: 'Such valuable information! Thanks a ton! 💡', likes: 50, replies: 4 },
    ],
  },
  {
    id: 'p2',
    author: 'Jeff Mark',
    verified: true,
    avatar: MEDIA.jeffAvatar,
    timeAgo: '4h ago',
    layout: 'four-hero',
    images: MEDIA.feed.p2,
    caption:
      'Chasing northern horizons, quiet city skylines, and neon night reflections—capturing the calm between every journey.',
    hashtags: ['#Travel', '#Photography', '#Nightscape', '#Infliq'],
    likes: 2500,
    liked: false,
    commentsCount: 256,
    reposts: 32,
    shares: 44,
    comments: [
      { id: 'c6', author: 'Maria Lopez', avatar: MEDIA.avatars[1], time: '1 h ago', text: 'The alpine tones look surreal! 🏔️', likes: 18, replies: 1 },
    ],
  },
  {
    id: 'p3',
    author: 'Rizwana',
    verified: true,
    avatar: MEDIA.rizwanaAvatar,
    timeAgo: '6h ago',
    layout: 'three-split',
    images: MEDIA.feed.p3,
    caption:
      'Coastal mornings and forest trails remind us why slow exploration feels so restorative.',
    hashtags: ['#Ocean', '#Nature', '#Mindful', '#Infliq'],
    likes: 2500,
    liked: false,
    commentsCount: 256,
    reposts: 32,
    shares: 44,
    comments: [
      { id: 'c7', author: 'David Chen', avatar: MEDIA.avatars[1], time: '3 h ago', text: 'Color grading on this set is super crisp!', likes: 31, replies: 2 },
    ],
  },
  {
    id: 'p4',
    author: 'Rizwana',
    verified: true,
    avatar: MEDIA.rizwanaAvatar,
    timeAgo: '9h ago',
    layout: 'four-wide-bottom',
    images: MEDIA.feed.p4,
    caption:
      'Color study across architecture, light refraction, and textured canvases from our weekend walk.',
    hashtags: ['#Art', '#Colors', '#Editorial', '#Infliq'],
    likes: 2500,
    liked: false,
    commentsCount: 256,
    reposts: 32,
    shares: 44,
    comments: [
      { id: 'c8', author: 'Alice Smith', avatar: MEDIA.avatars[2], time: '2 h ago', text: 'That composition at the bottom frame is stunning!', likes: 22, replies: 1 },
    ],
  },
];

export const FEED_POPULAR_PROFILES: PopularProfile[] = [
  { id: 'fpp1', name: 'Ariana', followers: '50M Follower', bg: MEDIA.popProfiles[0].bg, avatar: MEDIA.popProfiles[0].avatar, following: false },
  { id: 'fpp2', name: 'Mark Chira', followers: '50M Follower', bg: MEDIA.popProfiles[1].bg, avatar: MEDIA.popProfiles[1].avatar, following: false },
  { id: 'fpp3', name: 'Remo Andir', followers: '50M Follower', bg: MEDIA.popProfiles[2].bg, avatar: MEDIA.popProfiles[2].avatar, following: false },
  { id: 'fpp4', name: 'Jose Pablo', followers: '50M Follower', bg: MEDIA.popProfiles[3].bg, avatar: MEDIA.popProfiles[3].avatar, following: false },
  { id: 'fpp5', name: 'Elena Rostova', followers: '50M Follower', bg: MEDIA.popProfiles[4].bg, avatar: MEDIA.popProfiles[4].avatar, following: false },
];

export const FEED_POPULAR_VIDEOS = [
  { id: 'fpv1', title: 'Coastal Escape', creator: 'Rizwana', image: MEDIA.popVids[0] },
  { id: 'fpv2', title: 'Neon Motion', creator: 'David Chen', image: MEDIA.popVids[1] },
  { id: 'fpv3', title: 'City Twilight', creator: 'Jeff Mark', image: MEDIA.popVids[2] },
  { id: 'fpv4', title: 'Studio Rhythms', creator: 'Alice Smith', image: MEDIA.popVids[3] },
  { id: 'fpv5', title: 'Desert Light', creator: 'Maria Lopez', image: MEDIA.popVids[4] },
  { id: 'fpv6', title: 'Skyline Drift', creator: 'James Brown', image: MEDIA.popVids[5] },
];

export const FEED_LARGE_VIDEO_POST = {
  id: 'pv-feature',
  author: 'Rizwana',
  verified: true,
  avatar: MEDIA.feedVidAuthor,
  still: MEDIA.feed.vidStill,
  caption:
    'Behind the scenes capturing fluid color textures and ambient reflections for the upcoming Vision series.',
  hashtags: ['#Vision', '#Cinema', '#BehindTheScenes', '#Infliq'],
  likes: 2500,
  liked: false,
  commentsCount: 256,
  reposts: 32,
  shares: 44,
};

export const INITIAL_REQUESTS: FollowRequest[] = [
  { id: 'req1', name: 'Liam Johnson', avatar: MEDIA.avatars[0], action: 'wants to add you to friends', status: 'pending' },
  { id: 'req2', name: 'Sofia Lin', avatar: MEDIA.avatars[1], action: 'wants to add you to friends', status: 'pending' },
  { id: 'req3', name: 'Carlos Mendez', avatar: MEDIA.avatars[2], action: 'wants to add you to friends', status: 'pending' },
  { id: 'req4', name: 'Matthew', avatar: MEDIA.avatars[3], action: 'wants to add you to friends', status: 'pending' },
];

export const INITIAL_POPULAR_PROFILES = [
  { id: 'prof1', name: 'Mark Chira', location: 'Newark, NJ, US', avatar: MEDIA.avatars[0], following: false },
  { id: 'prof2', name: 'Ariana', location: 'Newark, NJ, US', avatar: MEDIA.avatars[1], following: false },
  { id: 'prof3', name: 'Remo Andir', location: 'Newark, NJ, US', avatar: MEDIA.avatars[2], following: false },
  { id: 'prof4', name: 'Jose Pablo', location: 'Newark, NJ, US', avatar: MEDIA.avatars[3], following: false },
];

export const BUZZ_GRID_ITEMS: BuzzItem[] = [
  { id: 'b1', image: MEDIA.feed.blueStreet, alt: 'Chefchaouen Steps' },
  { id: 'b2', image: MEDIA.feed.neonSwirl, alt: 'Iridescent Flow' },
  { id: 'b3', image: MEDIA.feed.purpleNebula, alt: 'Deep Nebula' },
  { id: 'b4', image: MEDIA.feed.cottonCandy, alt: 'Pastel Sky' },
  { id: 'b5', image: MEDIA.feed.coast, alt: 'Pacific Tide' },
  { id: 'b6', image: MEDIA.buzzGrid[0], alt: 'Northern Canyon' },
  { id: 'b7', image: MEDIA.buzzGrid[1], alt: 'Horizon Glow' },
  { id: 'b8', image: MEDIA.buzzGrid[2], alt: 'Magenta Nebula' },
  { id: 'b9', image: MEDIA.buzzGrid[3], alt: 'Violet Wave' },
  { id: 'b10', image: MEDIA.buzzGrid[4], alt: 'Color Bricks' },
  { id: 'b11', image: MEDIA.buzzGrid[5], alt: 'Vibrant Umbrellas' },
  { id: 'b12', image: MEDIA.buzzGrid[6], alt: 'Tropical Macaw' },
];

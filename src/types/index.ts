export type RouteId =
  | 'splash'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'explore'
  | 'feed'
  | 'videos'
  | 'community'
  | 'buzz'
  | 'messages'
  | 'notifications'
  | 'profile'
  | 'settings'
  | 'go-live'
  | 'create-studio';

export type ThemeMode = 'light' | 'dark';

export interface AuthUser {
  id: string;
  name: string;
  email?: string;
  username: string;
  avatar: string | null;
  verified?: boolean;
  isVerified?: boolean;
  phone?: string;
  location?: string;
  bio?: string;
  accountType?: 'personal' | 'creator' | 'business';
  accountStatus?: string;
}

export interface AuthSession {
  accessToken: string | null;
  refreshToken: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  rememberMe: boolean;
}

export interface LoginRequest {
  identifier: string;
  password: string;
  rememberMe: boolean;
}

export interface LoginResponse {
  success?: boolean;
  accessToken: string;
  refreshToken: string;
  sessionId?: string;
  twoFactorRequired?: boolean;
  user: AuthUser;
}

export interface OtpSendRequest {
  channel: 'email' | 'phone';
  target: string;
  purpose: 'register' | 'reset_password' | 'login' | 'verify_contact';
}

export interface OtpVerifyRequest {
  target: string;
  purpose: 'register' | 'reset_password' | 'login' | 'verify_contact';
  code: string;
}

export interface RegisterRequest {
  name?: string;
  username: string;
  email?: string;
  phone?: string;
  mobile?: string;
  otp?: string;
  password: string;
}

export interface ResetPasswordRequest {
  identifier?: string;
  target?: string;
  code: string;
  password: string;
}

export interface NavItem {
  id: RouteId | 'create';
  label: string;
  icon: string;
}

export interface FooterLink {
  label: string;
  route: RouteId;
  section?: string;
}

export interface StoryItem {
  id: string;
  name: string;
  location: string;
  count: string;
  time: string;
  image: string;
  avatar: string;
  verified: boolean;
}

export interface FeedComment {
  id: string;
  author: string;
  avatar: string;
  time: string;
  text: string;
  likes: number;
  replies: number;
}

export type PostLayoutType = 'five-bento' | 'four-hero' | 'three-split' | 'four-wide-bottom';

export interface FeedPost {
  id: string;
  authorId?: string;
  author: string;
  verified: boolean;
  avatar: string;
  timeAgo: string;
  layout?: PostLayoutType;
  images: string[];
  caption: string;
  hashtags: string[];
  likes: number;
  liked: boolean;
  commentsCount: number;
  reposts: number;
  shares: number;
  comments: FeedComment[];
}

export interface FollowRequest {
  id: string;
  name: string;
  avatar: string;
  subtitle?: string;
  action?: string;
  status?: string;
  accepted?: boolean;
}

export interface PopularProfile {
  id: string;
  name: string;
  location?: string;
  followers?: string;
  avatar: string;
  bg?: string;
  following: boolean;
  verified?: boolean;
}

export interface BuzzItem {
  id: string;
  image: string;
  alt: string;
}

export type ExploreTabId = 'verified' | 'global-pulse' | 'hashtags';

export interface EventFact {
  label: string;
  icon: string;
}

export interface ExplorePin {
  id: string;
  month: string;
  day: string;
  title: string;
  city: string;
  address: string;
  price: string;
  image: string;
  stackImages?: string[];
  x: string;
  y: string;
  rotate: string;
  badgeRight?: boolean;
  stacked?: boolean;
  count: number | null;
  avatars: string[];
  description: string;
  facts?: EventFact[];
  gatesOpen?: string;
}

export interface VerifiedPin {
  id: string;
  author: string;
  location?: string;
  caption?: string;
  hashtags?: string[];
  avatar: string;
  image: string;
  x: string;
  y: string;
  rotate?: string;
  featured?: boolean;
}

export interface HashtagTrend {
  rank: number;
  tag: string;
  category?: string;
  tagGroup?: string;
  subtitle: string;
  views: string;
  growth: string;
  color: string;
}

export interface ShareFriend {
  id: string;
  name: string;
  location: string;
  avatar: string;
}

export interface ShortItem {
  id: string;
  creator: string;
  verified: boolean;
  avatar: string;
  image: string;
  streamUrl?: string;
  discImage: string;
  caption: string;
  hashtag: string;
  likes: number;
  liked?: boolean;
  comments: number;
  reposts: number;
  shares: number;
}

export interface ShortComment {
  id: string;
  author: string;
  time: string;
  avatar: string;
  text: string;
  likes: number;
  replies: number;
}

export interface VisionVideo {
  id: string;
  title: string;
  creator: string;
  verified?: boolean;
  subscribers: string;
  avatar: string;
  thumbnail: string;
  streamUrl?: string;
  duration: string;
  views: string;
  age: string;
  category: string;
  likes: string;
  description: string;
  tags: string[];
}

export interface CommunityItem {
  id: string;
  name: string;
  country: string;
  image: string;
  description?: string;
  iconSrc?: string;
  iconType?: string;
  fullIcon?: boolean;
  lucideIcon?: string;
  badgeBg?: string;
  members: string[];
  extraCount: string;
  joined: boolean;
  bookmarked: boolean;
}

export interface PostTypeOption {
  id: string;
  label: string;
}

export interface StudioFilter {
  id: string;
  name: string;
  css: string;
}

export interface StudioMediaItem {
  id: string;
  label: string;
  src: string;
}

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  bpm: string;
  duration: string;
  cover: string;
}

export interface LiveMessage {
  id: string;
  user: string;
  text: string;
}

export interface ChatMessage {
  id: string;
  from: 'me' | 'them';
  text: string;
  time: string;
}

export interface ChatThread {
  id: string;
  name: string;
  preview: string;
  time: string;
  avatar: string;
  online: boolean;
  statusDot: 'red' | 'green' | null;
  messages: ChatMessage[];
}

export interface NotificationItem {
  id: string;
  group: 'Today' | 'Yesterday';
  type: 'request' | 'activity';
  name: string;
  time: string;
  text: string;
  avatar: string;
  accepted?: boolean;
}

export interface PersonalFormState {
  name: string;
  username: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
}

export interface UserProfile {
  name: string;
  headline: string;
  bio: string;
  email: string;
  username: string;
  phone: string;
  location: string;
  avatar: string;
  stats: {
    following: string;
    followers: string;
    posts: string;
    shorts: string;
  };
  gallery: string[];
}

export interface SettingItem {
  id: string;
  label: string;
  icon: string;
}

export interface SettingGroup {
  id: string;
  title: string;
  hideDesktopTitle?: boolean;
  items: SettingItem[];
}

export interface LanguageOption {
  id: string;
  primary: string;
  secondary: string;
}

export interface FollowingAccount {
  id: string;
  name: string;
  handle: string;
  bio: string;
  verified: boolean;
  avatar: string;
  following: boolean;
}

export type SettingsToggles = Record<string, boolean>;

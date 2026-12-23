/**
 * @module models/NavigationModel.ts
 * Domain models, seed fixtures, and constants for the Navigation module.
 */
import type { NavItem, RouteId } from '../types';

export const ROUTES: Record<string, RouteId> = {
  SPLASH: 'splash',
  LOGIN: 'login',
  REGISTER: 'register',
  FORGOT_PASSWORD: 'forgot-password',
  EXPLORE: 'explore',
  FEED: 'feed',
  VIDEOS: 'videos',
  COMMUNITY: 'community',
  BUZZ: 'buzz',
  MESSAGES: 'messages',
  NOTIFICATIONS: 'notifications',
  PROFILE: 'profile',
  SETTINGS: 'settings',
  GO_LIVE: 'go-live',
  CREATE_STUDIO: 'create-studio',
};

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: ROUTES.EXPLORE, label: 'Explore', icon: 'compass' },
  { id: ROUTES.FEED, label: 'Feed', icon: 'rss' },
  { id: ROUTES.VIDEOS, label: 'Videos', icon: 'play' },
  { id: ROUTES.COMMUNITY, label: 'Community', icon: 'users' },
  { id: ROUTES.BUZZ, label: 'Buzz', icon: 'trending' },
];

export const MOBILE_TAB_ITEMS: NavItem[] = [
  { id: ROUTES.EXPLORE, label: 'Explore', icon: 'compass' },
  { id: ROUTES.FEED, label: 'Feed', icon: 'rss' },
  { id: 'create', label: 'Create', icon: 'plus' },
  { id: ROUTES.VIDEOS, label: 'Videos', icon: 'play' },
  { id: ROUTES.PROFILE, label: 'Profile', icon: 'avatar' },
];

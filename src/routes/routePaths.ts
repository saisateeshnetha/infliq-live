/**
 * @module routes/routePaths.ts
 * Canonical URL path constants mapped to application route identifiers.
 */
import type { RouteId } from '../types';

export const ROUTE_PATHS: Record<RouteId, string> = {
  splash: '/splash',
  login: '/login',
  register: '/register',
  'forgot-password': '/forgot-password',
  explore: '/explore',
  feed: '/feed',
  videos: '/videos',
  community: '/community',
  buzz: '/buzz',
  messages: '/messages',
  notifications: '/notifications',
  profile: '/profile',
  settings: '/settings',
  'go-live': '/go-live',
  'create-studio': '/create-studio',
};

const PATH_TO_ROUTE: Record<string, RouteId> = Object.fromEntries(
  (Object.entries(ROUTE_PATHS) as Array<[RouteId, string]>).map(([id, path]) => [path, id])
) as Record<string, RouteId>;

export function getPathForRoute(route: RouteId): string {
  return ROUTE_PATHS[route] || ROUTE_PATHS.feed;
}

export function getRouteForPath(pathname: string): RouteId | null {
  const normalized = pathname === '/' ? '/feed' : pathname.replace(/\/+$/, '');
  return PATH_TO_ROUTE[normalized] || null;
}

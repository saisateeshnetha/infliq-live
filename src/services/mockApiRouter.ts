/**
 * @module services/mockApiRouter.ts
 * Stateful in-memory mock REST & CRUD backend router for local development and testing.
 */
import type { BaseQueryApi, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { createSignedToken, decodeToken, isTokenValid } from '../lib/tokenManager';
import type { LoginRequest, RegisterRequest, ResetPasswordRequest } from '../types';

const MOCK_USER_PROFILE = {
  name: 'Test User',
  email: 'test@infliq.app',
  username: 'testuser',
  avatar: '',
  bio: '',
};

type MockRecord = { id: string; [key: string]: unknown };

function ok<T>(data: T): { data: T } {
  return { data };
}

function err(status: number, message: string): { error: FetchBaseQueryError } {
  return { error: { status, data: { message } } };
}

function nextId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function createInitialCollections(): Record<string, MockRecord[]> {
  return {
    '/feed/posts': [
      { id: 'post-1', caption: 'Exploring global creative tech', author: 'Daniel', likes: 120 },
    ],
    '/feed/stories': [{ id: 'story-1', mediaUrl: '/story-1.png', caption: 'Studio live' }],
    '/explore/pins': [{ id: 'pin-1', title: 'Tokyo Pulse', lat: 35.6762, lng: 139.6503 }],
    '/explore/events': [
      { id: 'event-1', title: 'INFLIQ Global Summit', location: 'London', date: '2026-12-28' },
    ],
    '/videos/shorts': [{ id: 'short-1', title: '60s Creator Cut', videoUrl: '/short-1.mp4' }],
    '/videos/vision': [
      { id: 'vision-1', title: 'Future of Spatial Web', streamUrl: '/vision-1.m3u8' },
    ],
    '/community/list': [{ id: 'comm-1', name: 'Quantum Builders', category: 'Tech' }],
    '/creation/drafts': [{ id: 'draft-1', postKind: 'post', caption: 'Draft launch note' }],
    '/creation/live/streams': [{ id: 'stream-1', title: 'Live Q&A', status: 'live' }],
    '/messaging/chats': [{ id: 'chat-1', title: 'Rizwana', participantIds: ['u-1', 'u-2'] }],
    '/notifications': [{ id: 'notif-1', type: 'request', message: 'New follower request' }],
    '/profile/sessions': [{ id: 'sess-1', device: 'Chrome on Windows', current: true }],
  };
}

let collections = createInitialCollections();
let profileState: Record<string, unknown> = {
  id: 'usr-test',
  name: MOCK_USER_PROFILE.name,
  email: MOCK_USER_PROFILE.email,
  username: MOCK_USER_PROFILE.username,
  avatar: MOCK_USER_PROFILE.avatar,
  bio: MOCK_USER_PROFILE.bio,
};
let profileSettingsState: Record<string, unknown> = {
  language: 'en-us',
  region: 'global-edge',
  notificationsEnabled: true,
  privateAccount: false,
};

export function resetMockCrudStore(): void {
  collections = createInitialCollections();
  profileState = {
    id: 'usr-test',
    name: MOCK_USER_PROFILE.name,
    email: MOCK_USER_PROFILE.email,
    username: MOCK_USER_PROFILE.username,
    avatar: MOCK_USER_PROFILE.avatar,
    bio: MOCK_USER_PROFILE.bio,
  };
  profileSettingsState = {
    language: 'en-us',
    region: 'global-edge',
    notificationsEnabled: true,
    privateAccount: false,
  };
}

const COLLECTION_PREFIXES = Object.keys(collections).sort((a, b) => b.length - a.length);

function handleCollectionCrud(
  url: string,
  method: string,
  body?: unknown
): { data: unknown } | { error: FetchBaseQueryError } | null {
  // Nested sub-collection CRUD (e.g. /community/:id/posts, /messaging/chats/:id/messages)
  const nestedMatch = url.match(
    /^(\/community\/[^/]+\/posts|\/messaging\/chats\/[^/]+\/messages)(?:\/([^/]+))?$/
  );
  if (nestedMatch) {
    const [, basePath, itemId] = nestedMatch;
    if (!collections[basePath]) {
      collections[basePath] = [];
    }
    const list = collections[basePath];
    if (!itemId) {
      if (method === 'GET') return ok(list);
      if (method === 'POST') {
        const created: MockRecord = {
          id: nextId('item'),
          ...((body as Record<string, unknown>) || {}),
          createdAt: new Date().toISOString(),
        };
        list.unshift(created);
        return ok(created);
      }
    } else {
      const idx = list.findIndex((item) => item.id === itemId);
      if (idx === -1) return err(404, `Resource ${itemId} not found.`);
      if (method === 'GET') return ok(list[idx]);
      if (method === 'PATCH') {
        list[idx] = { ...list[idx], ...((body as Record<string, unknown>) || {}) };
        return ok(list[idx]);
      }
      if (method === 'DELETE') {
        const [removed] = list.splice(idx, 1);
        return ok({ deleted: true, id: removed.id });
      }
    }
  }

  // Community list (/community/list) and item (/community/:id) share the same collection
  const commItemMatch = url.match(/^\/community\/([^/]+)$/);
  if (commItemMatch && commItemMatch[1] !== 'list') {
    const commId = commItemMatch[1];
    const list = collections['/community/list'];
    const idx = list.findIndex((item) => item.id === commId);
    if (idx === -1) return err(404, `Resource ${commId} not found.`);
    if (method === 'GET') return ok(list[idx]);
    if (method === 'PATCH') {
      list[idx] = {
        ...list[idx],
        ...((body as Record<string, unknown>) || {}),
        updatedAt: new Date().toISOString(),
      };
      return ok(list[idx]);
    }
    if (method === 'DELETE') {
      const [removed] = list.splice(idx, 1);
      return ok({ deleted: true, id: removed.id });
    }
  }

  for (const prefix of COLLECTION_PREFIXES) {
    if (url === prefix) {
      const list = collections[prefix];
      if (method === 'GET') return ok(list);
      if (method === 'POST') {
        const created: MockRecord = {
          id: nextId(prefix.split('/').filter(Boolean).pop() || 'rec'),
          ...((body as Record<string, unknown>) || {}),
          createdAt: new Date().toISOString(),
        };
        list.unshift(created);
        return ok(created);
      }
    }

    if (url.startsWith(`${prefix}/`)) {
      const rest = url.slice(prefix.length + 1);
      if (!rest.includes('/')) {
        const list = collections[prefix];
        const idx = list.findIndex((item) => item.id === rest);
        if (idx === -1) return err(404, `Resource ${rest} not found.`);
        if (method === 'GET') return ok(list[idx]);
        if (method === 'PATCH') {
          list[idx] = {
            ...list[idx],
            ...((body as Record<string, unknown>) || {}),
            updatedAt: new Date().toISOString(),
          };
          return ok(list[idx]);
        }
        if (method === 'DELETE') {
          const [removed] = list.splice(idx, 1);
          return ok({ deleted: true, id: removed.id });
        }
      }
    }
  }

  return null;
}

function normalizeMockPath(rawUrl: string): string {
  const path = rawUrl.split('?')[0];
  if (path === '/api/users/me') return '/profile/me';
  if (path.startsWith('/api/users/me/preferences') || path === '/api/users/me/security' || path === '/api/social/privacy') {
    return '/profile/settings';
  }
  if (path.startsWith('/api/auth/sessions')) {
    return path.replace('/api/auth/sessions', '/profile/sessions');
  }
  if (path.startsWith('/api/auth/')) {
    return path.replace('/api/auth/', '/auth/');
  }
  if (path === '/api/posts' || path.startsWith('/api/posts/')) {
    if (path === '/api/posts/stories') return '/feed/stories';
    if (path === '/api/posts/shorts') return '/videos/shorts';
    if (path === '/api/posts/vision') return '/videos/vision';
    return path.replace('/api/posts', '/feed/posts');
  }
  if (path.startsWith('/api/feed/')) {
    if (path === '/api/feed/explore') return '/explore/pins';
    if (path === '/api/feed/shorts') return '/videos/shorts';
    if (path === '/api/feed/vision') return '/videos/vision';
    return '/feed/posts';
  }
  if (path.startsWith('/api/social/communities')) {
    if (path === '/api/social/communities' || path === '/api/social/communities/mine') return '/community/list';
    return path.replace('/api/social/communities', '/community');
  }
  if (path.startsWith('/api/engagement/posts/')) {
    return path.replace('/api/engagement/posts/', '/feed/posts/');
  }
  if (path === '/api/social/requests/incoming' || path === '/api/social/requests/outgoing') {
    return '/notifications';
  }
  if (path.startsWith('/api/social/requests/')) {
    return path.replace('/api/social/requests/', '/notifications/');
  }
  if (path === '/api/engagement/activity') return '/notifications';
  return path;
}

export async function resolveMockEndpoint(
  rawUrl: string,
  method: string,
  body?: unknown,
  accessToken?: string | null
): Promise<{ data: unknown } | { error: FetchBaseQueryError } | null> {
  const url = normalizeMockPath(rawUrl);
  const normalizedMethod = method.toUpperCase();

  await new Promise((resolve) => setTimeout(resolve, 25));

  if (url === '/auth/login' && normalizedMethod === 'POST') {
    const payload = (body || {}) as Partial<LoginRequest>;
    if (!payload.identifier?.trim() || !payload.password?.trim()) {
      return err(400, 'Identifier and password are required.');
    }
    const user = {
      id: 'usr-test',
      name: MOCK_USER_PROFILE.name,
      email: payload.identifier.includes('@') ? payload.identifier : MOCK_USER_PROFILE.email,
      username: MOCK_USER_PROFILE.username,
      avatar: MOCK_USER_PROFILE.avatar,
      verified: true,
    };
    const access = createSignedToken(user, 'access', 60 * 60);
    const refresh = createSignedToken(user, 'refresh', 60 * 60 * 24 * 7);
    return ok({
      accessToken: access.token,
      refreshToken: refresh.token,
      expiresAt: access.expiresAt,
      user,
    });
  }

  if (url === '/auth/refresh' && normalizedMethod === 'POST') {
    const payload = (body || {}) as { refreshToken?: string };
    const decoded = decodeToken(payload.refreshToken);
    if (!decoded || decoded.type !== 'refresh' || !isTokenValid(payload.refreshToken)) {
      return err(401, 'Refresh token is invalid or expired.');
    }
    const access = createSignedToken(
      { id: decoded.sub, email: decoded.email, username: decoded.username },
      'access',
      60 * 60
    );
    return ok({
      accessToken: access.token,
      expiresAt: access.expiresAt,
    });
  }

  if (url === '/auth/register' && normalizedMethod === 'POST') {
    const payload = (body || {}) as Partial<RegisterRequest>;
    if (!payload.mobile?.trim() || !payload.username?.trim() || !payload.password?.trim()) {
      return err(400, 'Please fill out all registration fields.');
    }
    return ok({
      registered: true,
      username: payload.username,
      message: 'Account created successfully.',
    });
  }

  if (url === '/auth/forgot-password' && normalizedMethod === 'POST') {
    const payload = (body || {}) as Partial<ResetPasswordRequest>;
    if (!payload.code?.trim() || !payload.password?.trim()) {
      return err(400, 'Verification code and new password are required.');
    }
    return ok({ reset: true, message: 'Password updated successfully.' });
  }

  if (url === '/auth/me' && normalizedMethod === 'GET') {
    if (!isTokenValid(accessToken)) {
      return err(401, 'Session expired or missing access token.');
    }
    const decoded = decodeToken(accessToken);
    return ok({
      id: decoded?.sub || 'usr-test',
      name: MOCK_USER_PROFILE.name,
      email: decoded?.email || MOCK_USER_PROFILE.email,
      username: decoded?.username || MOCK_USER_PROFILE.username,
      avatar: MOCK_USER_PROFILE.avatar,
      verified: true,
    });
  }

  if (url === '/auth/logout' && normalizedMethod === 'POST') {
    return ok({ loggedOut: true });
  }

  // Profile singleton CRUD
  if (url === '/profile/me') {
    if (normalizedMethod === 'GET') return ok(profileState);
    if (normalizedMethod === 'PATCH') {
      profileState = { ...profileState, ...((body as Record<string, unknown>) || {}) };
      return ok(profileState);
    }
    if (normalizedMethod === 'DELETE') {
      return ok({ deleted: true, id: profileState.id });
    }
  }

  if (url === '/profile/settings') {
    if (normalizedMethod === 'GET') return ok(profileSettingsState);
    if (normalizedMethod === 'PATCH') {
      profileSettingsState = {
        ...profileSettingsState,
        ...((body as Record<string, unknown>) || {}),
      };
      return ok(profileSettingsState);
    }
  }

  // Collection CRUD across all modules
  const crudResult = handleCollectionCrud(url, normalizedMethod, body);
  if (crudResult) return crudResult;

  // Action endpoints (like, comment, book, share, join, bookmark, publish, respond)
  if (
    url.startsWith('/feed') ||
    url.startsWith('/explore') ||
    url.startsWith('/videos') ||
    url.startsWith('/community') ||
    url.startsWith('/creation') ||
    url.startsWith('/messaging') ||
    url.startsWith('/notifications') ||
    url.startsWith('/profile') ||
    url.startsWith('/media')
  ) {
    return ok({ ok: true, url, method: normalizedMethod, payload: body ?? null });
  }

  return null;
}

export async function handleMockApiRequest(
  args: string | FetchArgs,
  api: BaseQueryApi
): Promise<{ data: unknown } | { error: FetchBaseQueryError } | null> {
  const url = typeof args === 'string' ? args : args.url;
  const method = (typeof args === 'string' ? 'GET' : args.method || 'GET').toUpperCase();
  const body = typeof args === 'string' ? undefined : args.body;
  const state = api.getState() as { auth?: { accessToken?: string | null } };
  return resolveMockEndpoint(url, method, body, state.auth?.accessToken);
}

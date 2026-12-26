/**
 * @module lib/tokenManager.ts
 * JWT token creation/decoding helpers and remember-me scoped session persistence.
 */
import type { AuthSession, AuthUser } from '../types';

export const AUTH_STORAGE_KEY = 'infliq_auth_session';

export interface TokenPayload {
  sub: string;
  email: string;
  username: string;
  iat: number;
  exp: number;
  type: 'access' | 'refresh';
}

function toBase64Url(input: string): string {
  return btoa(unescape(encodeURIComponent(input)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromBase64Url(input: string): string {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/');
  return decodeURIComponent(escape(atob(padded)));
}

export function createSignedToken(
  user: Pick<AuthUser, 'id' | 'email' | 'username'>,
  type: 'access' | 'refresh',
  ttlSeconds: number
): { token: string; expiresAt: number } {
  const nowSec = Math.floor(Date.now() / 1000);
  const expSec = nowSec + ttlSeconds;
  const header = toBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = toBase64Url(
    JSON.stringify({
      sub: user.id,
      email: user.email ?? '',
      username: user.username,
      iat: nowSec,
      exp: expSec,
      type,
    } satisfies TokenPayload)
  );
  const signature = toBase64Url(`infliq_sig_${user.id}_${expSec}_${type}`);
  return {
    token: `${header}.${payload}.${signature}`,
    expiresAt: expSec * 1000,
  };
}

export function decodeToken(token: string | null | undefined): TokenPayload | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const parsed = JSON.parse(fromBase64Url(parts[1])) as TokenPayload;
    if (!parsed || typeof parsed.exp !== 'number' || !parsed.sub) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function isTokenValid(token: string | null | undefined, bufferMs = 0): boolean {
  const payload = decodeToken(token);
  if (!payload) return false;
  return payload.exp * 1000 - bufferMs > Date.now();
}

export function loadPersistedSession(): AuthSession & { expiresAt?: number | null } {
  try {
    const raw =
      window.localStorage.getItem(AUTH_STORAGE_KEY) ||
      window.sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      return {
        accessToken: null,
        refreshToken: null,
        user: null,
        isAuthenticated: false,
        rememberMe: true,
        expiresAt: null,
      };
    }
    const parsed = JSON.parse(raw) as Partial<AuthSession & { expiresAt?: number }>;
    const validAccess = isTokenValid(parsed.accessToken);
    const validRefresh = isTokenValid(parsed.refreshToken);
    if (parsed.user && (validAccess || validRefresh)) {
      return {
        accessToken: parsed.accessToken ?? null,
        refreshToken: parsed.refreshToken ?? null,
        user: parsed.user,
        isAuthenticated: true,
        rememberMe: parsed.rememberMe ?? true,
        expiresAt: parsed.expiresAt ?? null,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    accessToken: null,
    refreshToken: null,
    user: null,
    isAuthenticated: false,
    rememberMe: true,
    expiresAt: null,
  };
}

export function savePersistedSession(
  session: AuthSession & { expiresAt?: number | null }
): void {
  try {
    if (session.isAuthenticated && session.accessToken) {
      const serialized = JSON.stringify(session);
      if (session.rememberMe) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, serialized);
        window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
      } else {
        window.sessionStorage.setItem(AUTH_STORAGE_KEY, serialized);
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch {
    // Ignore storage write errors
  }
}

export function clearPersistedSession(): void {
  try {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

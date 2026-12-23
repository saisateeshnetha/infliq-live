import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearPersistedSession,
  createSignedToken,
  decodeToken,
  isTokenValid,
  loadPersistedSession,
  savePersistedSession,
} from '../lib/tokenManager';

describe('tokenManager', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('creates and decodes a valid signed access token', () => {
    const { token, expiresAt } = createSignedToken(
      { id: 'u1', email: 'john@infliq.app', username: 'johndoe' },
      'access',
      3600
    );

    expect(token.split('.')).toHaveLength(3);
    expect(expiresAt).toBeGreaterThan(Date.now());
    expect(isTokenValid(token)).toBe(true);

    const decoded = decodeToken(token);
    expect(decoded?.sub).toBe('u1');
    expect(decoded?.email).toBe('john@infliq.app');
    expect(decoded?.type).toBe('access');
  });

  it('rejects expired or malformed tokens', () => {
    const expired = createSignedToken(
      { id: 'u1', email: 'a@b.com', username: 'u1' },
      'access',
      -10
    );
    expect(isTokenValid(expired.token)).toBe(false);
    expect(isTokenValid('not-a-jwt')).toBe(false);
    expect(isTokenValid(null)).toBe(false);
  });

  it('persists and clears auth session in localStorage', () => {
    const { token, expiresAt } = createSignedToken(
      { id: 'u2', email: 'john@infliq.app', username: 'johndoe' },
      'access',
      3600
    );
    savePersistedSession({
      isAuthenticated: true,
      rememberMe: true,
      accessToken: token,
      refreshToken: token,
      expiresAt,
      user: {
        id: 'u2',
        name: 'John Doe',
        email: 'john@infliq.app',
        username: 'johndoe',
        avatar: '/avatar.png',
        verified: true,
      },
    });

    const loaded = loadPersistedSession();
    expect(loaded.accessToken).toBe(token);
    expect(loaded.user?.username).toBe('johndoe');

    clearPersistedSession();
    expect(loadPersistedSession().accessToken).toBeNull();
  });
});

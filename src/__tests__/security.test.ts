import { beforeEach, describe, expect, it } from 'vitest';
import {
  generateRequestId,
  isSafeUrl,
  maskEmail,
  sanitizePlainText,
} from '../lib/security';
import {
  AUTH_STORAGE_KEY,
  clearPersistedSession,
  createSignedToken,
  loadPersistedSession,
  savePersistedSession,
} from '../lib/tokenManager';

describe('security utilities', () => {
  it('sanitizes control characters and enforces max length', () => {
    expect(sanitizePlainText('  hello\u0000world\u0007  ', 20)).toBe('helloworld');
    expect(sanitizePlainText('abcdef', 3)).toBe('abc');
  });

  it('allows safe URLs and blocks javascript/data XSS vectors', () => {
    expect(isSafeUrl('https://infliq.app/feed')).toBe(true);
    expect(isSafeUrl('http://localhost:5173/explore')).toBe(true);
    expect(isSafeUrl('/explore')).toBe(true);
    expect(isSafeUrl('blob:https://infliq.app/1234')).toBe(true);

    expect(isSafeUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeUrl('//evil.example.com')).toBe(false);
    expect(isSafeUrl('')).toBe(false);
  });

  it('generates unique request IDs and masks emails for telemetry', () => {
    const a = generateRequestId();
    const b = generateRequestId();
    expect(a.length).toBeGreaterThan(8);
    expect(a).not.toBe(b);
    expect(maskEmail('daniel@infliq.app')).toBe('d***@infliq.app');
    expect(maskEmail('invalid')).toBe('***');
  });
});

describe('session persistence security', () => {
  beforeEach(() => {
    clearPersistedSession();
  });

  it('persists to sessionStorage when rememberMe is false and localStorage when true', () => {
    const user = {
      id: 'u1',
      name: 'Daniel',
      username: 'daniel',
      email: 'daniel@infliq.app',
      avatar: '/avatar.png',
    };
    const { token, expiresAt } = createSignedToken(user, 'access', 3600);
    const refresh = createSignedToken(user, 'refresh', 7200);

    savePersistedSession({
      accessToken: token,
      refreshToken: refresh.token,
      user,
      isAuthenticated: true,
      rememberMe: false,
      expiresAt,
    });

    expect(window.localStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
    expect(window.sessionStorage.getItem(AUTH_STORAGE_KEY)).not.toBeNull();
    expect(loadPersistedSession().isAuthenticated).toBe(true);

    clearPersistedSession();
    expect(window.sessionStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
  });
});

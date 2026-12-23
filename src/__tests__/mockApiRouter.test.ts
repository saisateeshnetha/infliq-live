import { describe, expect, it } from 'vitest';
import { resolveMockEndpoint } from '../services/mockApiRouter';

describe('mockApiRouter', () => {
  it('authenticates valid login and rejects empty credentials', async () => {
    const bad = await resolveMockEndpoint('/auth/login', 'POST', { identifier: '', password: '' });
    expect(bad && 'error' in bad ? bad.error.status : null).toBe(400);

    const good = await resolveMockEndpoint('/auth/login', 'POST', {
      identifier: 'Michel.jordan@mail.com',
      password: 'password123',
    });
    expect(good && 'data' in good).toBe(true);
    if (good && 'data' in good) {
      const payload = good.data as { accessToken: string; refreshToken: string; user: { email: string } };
      expect(payload.accessToken).toBeTruthy();
      expect(payload.refreshToken).toBeTruthy();
      expect(payload.user.email).toBe('Michel.jordan@mail.com');
    }
  });

  it('resolves module REST endpoints cleanly in mock mode', async () => {
    const likeRes = await resolveMockEndpoint('/feed/posts/p1/like', 'POST');
    expect(likeRes && 'data' in likeRes).toBe(true);

    const joinRes = await resolveMockEndpoint('/community/comm-health/join', 'POST');
    expect(joinRes && 'data' in joinRes).toBe(true);

    const profileRes = await resolveMockEndpoint('/profile/settings', 'PATCH', { key: 'reduceMotion' });
    expect(profileRes && 'data' in profileRes).toBe(true);
  });
});

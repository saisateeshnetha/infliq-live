/**
 * @module routes/useAuthSession.ts
 * Hook exposing current authentication status, user profile, and session token.
 */
import { isTokenValid } from '../lib/tokenManager';
import { useAppSelector } from '../store/hooks';

export function useAuthSession() {
  const { isAuthenticated, accessToken, refreshToken } = useAppSelector((s) => s.auth);
  const hasValidSession =
    isAuthenticated && (isTokenValid(accessToken) || isTokenValid(refreshToken));

  return { hasValidSession };
}

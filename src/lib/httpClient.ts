/**
 * @module lib/httpClient.ts
 * Configured Axios HTTP client with JWT auto-refresh, request tracing, regional headers, and retry backoff.
 */
import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { ENV } from '../config/env';
import { resolveMockEndpoint } from '../services/mockApiRouter';
import { i18n } from './i18n';
import { generateRequestId } from './security';
import {
  createSignedToken,
  isTokenValid,
  loadPersistedSession,
  savePersistedSession,
} from './tokenManager';

export const httpClient = axios.create({
  baseURL: ENV.apiBaseUrl,
  timeout: 12_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

let refreshPromise: Promise<string | null> | null = null;

export async function refreshAccessToken(): Promise<string | null> {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    const session = loadPersistedSession();
    if (!session.refreshToken || !isTokenValid(session.refreshToken) || !session.user) {
      return null;
    }

    if (ENV.useMockApi) {
      const next = createSignedToken(session.user, 'access', 60 * 60);
      savePersistedSession({
        ...session,
        accessToken: next.token,
        expiresAt: next.expiresAt,
      });
      return next.token;
    }

    try {
      const res = await axios.post<{ accessToken: string; expiresAt?: number }>(
        `${ENV.apiBaseUrl}/api/auth/refresh`,
        { refreshToken: session.refreshToken }
      );
      if (res.data?.accessToken) {
        savePersistedSession({
          ...session,
          accessToken: res.data.accessToken,
          expiresAt: res.data.expiresAt ?? Date.now() + 3600_000,
        });
        return res.data.accessToken;
      }
      return null;
    } catch {
      return null;
    }
  })().finally(() => {
    refreshPromise = null;
  });

  return refreshPromise;
}

httpClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const session = loadPersistedSession();
  let token = session.accessToken;
  if (token && !isTokenValid(token, ENV.tokenRefreshBufferMs)) {
    token = (await refreshAccessToken()) ?? token;
  }
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers['Accept-Language'] = i18n.language || 'en-US';
  config.headers['X-Client-Region'] = ENV.region;
  config.headers['X-Client-Timezone'] =
    Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  config.headers['X-Request-Id'] = generateRequestId();

  if (ENV.useMockApi) {
    config.adapter = async (reqConfig) => {
      const url = (reqConfig.url || '').replace(ENV.apiBaseUrl, '');
      let parsedBody: unknown = reqConfig.data;
      if (typeof reqConfig.data === 'string') {
        try {
          parsedBody = JSON.parse(reqConfig.data);
        } catch {
          parsedBody = undefined;
        }
      }
      const result = await resolveMockEndpoint(
        url,
        reqConfig.method || 'GET',
        parsedBody,
        token
      );
      if (result && 'error' in result) {
        const status = typeof result.error.status === 'number' ? result.error.status : 400;
        throw new AxiosError(
          'Mock API error',
          String(status),
          reqConfig,
          undefined,
          {
            data: result.error.data,
            status,
            statusText: 'Error',
            headers: {},
            config: reqConfig,
          }
        );
      }
      return {
        data: result?.data ?? { ok: true },
        status: 200,
        statusText: 'OK',
        headers: {},
        config: reqConfig,
      };
    };
  }

  return config;
});

const TRANSIENT_STATUS = new Set([408, 429, 502, 503, 504]);

httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean; _retryCount?: number })
      | undefined;

    if (!original) return Promise.reject(error);

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const newToken = await refreshAccessToken();
      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`;
        return httpClient(original);
      }
    }

    const status = error.response?.status ?? 0;
    const retryCount = original._retryCount ?? 0;
    const isAuthRoute = (original.url || '').includes('/api/auth/');
    const shouldRetry =
      !(status === 429 && isAuthRoute) &&
      (TRANSIENT_STATUS.has(status) || !error.response) &&
      retryCount < 2;
    if (shouldRetry) {
      original._retryCount = retryCount + 1;
      const retryAfterHeader = error.response?.headers?.['retry-after'];
      const retryAfterSec = retryAfterHeader ? Number(retryAfterHeader) : NaN;
      const delayMs = Number.isFinite(retryAfterSec)
        ? Math.min(retryAfterSec * 1000, 5000)
        : 300 * 2 ** retryCount + Math.floor(Math.random() * 120);
      await new Promise((r) => setTimeout(r, delayMs));
      return httpClient(original);
    }

    return Promise.reject(error);
  }
);

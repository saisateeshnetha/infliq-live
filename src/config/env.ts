/**
 * @module config/env.ts
 * Centralized runtime environment configuration for API, WebSocket, LiveKit, CDN, Maps, and Sentry.
 */
export const ENV = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://16.112.220.169.sslip.io',
  useMockApi: import.meta.env.VITE_USE_MOCK_API === 'true',
  wsUrl: import.meta.env.VITE_WS_URL || 'wss://realtime.infliq.app',
  livekitUrl: import.meta.env.VITE_LIVEKIT_URL || 'wss://livekit.infliq.app',
  cdnBaseUrl: import.meta.env.VITE_CDN_BASE_URL || '',
  region: import.meta.env.VITE_APP_REGION || 'global-edge',
  googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  sentryDsn: import.meta.env.VITE_SENTRY_DSN || '',
  tokenRefreshBufferMs: 60_000,
} as const;

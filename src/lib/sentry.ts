/**
 * @module lib/sentry.ts
 * Sentry telemetry initialization with sensitive header/payload scrubbing and noise filtering.
 */
import * as Sentry from '@sentry/react';
import { ENV } from '../config/env';

let initialized = false;

const SENSITIVE_KEYS = /password|token|authorization|cookie|secret|refresh/i;

function scrubObject(obj: Record<string, unknown> | undefined): Record<string, unknown> | undefined {
  if (!obj) return obj;
  const cleaned: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    cleaned[key] = SENSITIVE_KEYS.test(key) ? '[REDACTED]' : value;
  }
  return cleaned;
}

export function initTelemetry(): void {
  if (initialized || !ENV.sentryDsn) return;
  Sentry.init({
    dsn: ENV.sentryDsn,
    tracesSampleRate: 0.2,
    environment: import.meta.env.MODE,
    ignoreErrors: ['ResizeObserver loop limit exceeded', 'ResizeObserver loop completed with undelivered notifications', 'AbortError'],
    beforeSend(event) {
      if (event.request?.headers) {
        event.request.headers = scrubObject(event.request.headers) as Record<string, string>;
      }
      if (event.extra) {
        event.extra = scrubObject(event.extra);
      }
      return event;
    },
  });
  initialized = true;
}

export { Sentry };

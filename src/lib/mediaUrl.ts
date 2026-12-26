/**
 * @module lib/mediaUrl.ts
 * Resolves relative API/CDN media paths against the configured CDN or API base URL,
 * falling back to the INFLIQ brand logo when no image URL is present.
 */
import logoBlack from '../assets/logo-black.svg';
import { ENV } from '../config/env';

export const INFLIQ_LOGO_FALLBACK = logoBlack;

export function resolveMediaUrl(url?: string | null, fallbackToLogo = false): string {
  if (!url) return fallbackToLogo ? logoBlack : '';
  const trimmed = url.trim();
  if (!trimmed) return fallbackToLogo ? logoBlack : '';
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('/assets/')
  ) {
    return trimmed;
  }
  const base = (ENV.cdnBaseUrl || ENV.apiBaseUrl).replace(/\/+$/, '');
  const path = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${base}${path}`;
}

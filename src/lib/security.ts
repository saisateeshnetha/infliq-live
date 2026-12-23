/**
 * @module lib/security.ts
 * Client-side security helpers for plain-text sanitization, safe URL validation, request IDs, and PII masking.
 */
function stripControlChars(value: string): string {
  let out = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code >= 0x20 && code !== 0x7f) {
      out += value[i];
    }
  }
  return out;
}

/**
 * Strips control characters and trims plain-text user input.
 */
export function sanitizePlainText(input: string, maxLength = 2000): string {
  return stripControlChars(input).trim().slice(0, maxLength);
}

/**
 * Validates that a URL uses an explicit safe protocol (http, https, blob, or relative path).
 * Blocks javascript:, data:text/html, vbscript:, and other XSS vectors.
 */
export function isSafeUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  if (trimmed.startsWith('blob:')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Generates a unique correlation ID for API request tracing.
 */
export function generateRequestId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Masks an email address for safe logging and telemetry (e.g. "j***@domain.com").
 */
export function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return '***';
  const visible = local.slice(0, 1);
  return `${visible}***@${domain}`;
}

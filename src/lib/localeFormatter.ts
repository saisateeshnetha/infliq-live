/**
 * @module lib/localeFormatter.ts
 * Intl-based formatting utilities for compact numbers, currencies, and localized timestamps.
 */
export interface LocaleRegionConfig {
  bcp47: string;
  currency: string;
  timeZone: string;
  rtl?: boolean;
}

export const LOCALE_REGION_MAP: Record<string, LocaleRegionConfig> = {
  'en-us': { bcp47: 'en-US', currency: 'USD', timeZone: 'America/Los_Angeles' },
  'en-uk': { bcp47: 'en-GB', currency: 'GBP', timeZone: 'Europe/London' },
  es: { bcp47: 'es-ES', currency: 'EUR', timeZone: 'Europe/Madrid' },
  fr: { bcp47: 'fr-FR', currency: 'EUR', timeZone: 'Europe/Paris' },
  de: { bcp47: 'de-DE', currency: 'EUR', timeZone: 'Europe/Berlin' },
  'pt-br': { bcp47: 'pt-BR', currency: 'BRL', timeZone: 'America/Sao_Paulo' },
  id: { bcp47: 'id-ID', currency: 'IDR', timeZone: 'Asia/Jakarta' },
  it: { bcp47: 'it-IT', currency: 'EUR', timeZone: 'Europe/Rome' },
  ar: { bcp47: 'ar-SA', currency: 'SAR', timeZone: 'Asia/Riyadh', rtl: true },
};

export function getLocaleConfig(localeId = 'en-us'): LocaleRegionConfig {
  return LOCALE_REGION_MAP[localeId] || LOCALE_REGION_MAP['en-us'];
}

export function formatCurrency(
  amount: number,
  localeId = 'en-us',
  currencyOverride?: string
): string {
  const cfg = getLocaleConfig(localeId);
  return new Intl.NumberFormat(cfg.bcp47, {
    style: 'currency',
    currency: currencyOverride || cfg.currency,
    maximumFractionDigits: cfg.currency === 'IDR' ? 0 : 2,
  }).format(amount);
}

export function formatCompactNumber(value: number, localeId = 'en-us'): string {
  const cfg = getLocaleConfig(localeId);
  return new Intl.NumberFormat(cfg.bcp47, {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);
}

export function formatLocalDateTime(
  date: Date | number | string,
  localeId = 'en-us',
  timeZoneOverride?: string
): string {
  const cfg = getLocaleConfig(localeId);
  const d = typeof date === 'string' || typeof date === 'number' ? new Date(date) : date;
  return new Intl.DateTimeFormat(cfg.bcp47, {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: timeZoneOverride || cfg.timeZone,
  }).format(d);
}

export function applyDocumentLocale(localeId: string): void {
  if (typeof document === 'undefined') return;
  const cfg = getLocaleConfig(localeId);
  document.documentElement.lang = cfg.bcp47;
  document.documentElement.dir = cfg.rtl ? 'rtl' : 'ltr';
}

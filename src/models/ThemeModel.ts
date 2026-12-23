/**
 * @module models/ThemeModel.ts
 * Domain models, seed fixtures, and constants for the Theme module.
 */
import type { ThemeMode } from '../types';

export const THEME_STORAGE_KEY = 'infliq_theme_mode';

export const THEMES: Record<'LIGHT' | 'DARK', ThemeMode> = {
  LIGHT: 'light',
  DARK: 'dark',
};

export function loadSavedTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === THEMES.DARK ? THEMES.DARK : THEMES.LIGHT;
  } catch {
    return THEMES.LIGHT;
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage issues
  }
}

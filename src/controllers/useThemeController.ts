/**
 * @module controllers/useThemeController.ts
 * Controller hook managing Theme state, side effects, and API actions.
 */
import { useEffect, useCallback } from 'react';
import { THEMES } from '../models/ThemeModel';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setTheme, toggleThemeMode } from '../store/slices/uiSlice';
import type { ThemeMode } from '../types';

export function useThemeController() {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((s) => s.ui.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === THEMES.DARK) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    dispatch(toggleThemeMode());
  }, [dispatch]);

  const updateTheme = useCallback(
    (next: ThemeMode) => {
      dispatch(setTheme(next));
    },
    [dispatch]
  );

  return {
    theme,
    isDark: theme === THEMES.DARK,
    setTheme: updateTheme,
    toggleTheme,
  };
}

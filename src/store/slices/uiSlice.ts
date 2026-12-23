/**
 * @module store/slices/uiSlice.ts
 * Redux Toolkit state slice and reducers for the ui module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { ROUTES } from '../../models/NavigationModel';
import { loadSavedTheme, saveTheme, THEMES } from '../../models/ThemeModel';
import type { RouteId, ThemeMode } from '../../types';

export interface UiSliceState {
  route: RouteId;
  theme: ThemeMode;
  locale: string;
  searchQuery: string;
  showNotifPopover: boolean;
  showUserMenu: boolean;
  showNewPostTypeModal: boolean;
  activeModalId: string | null;
}

const initialState: UiSliceState = {
  route: ROUTES.LOGIN,
  theme: loadSavedTheme(),
  locale: 'en-us',
  searchQuery: '',
  showNotifPopover: false,
  showUserMenu: false,
  showNewPostTypeModal: false,
  activeModalId: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setRoute(state, action: PayloadAction<RouteId>) {
      state.route = action.payload;
      state.showNotifPopover = false;
      state.showUserMenu = false;
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
      saveTheme(action.payload);
    },
    toggleThemeMode(state) {
      state.theme = state.theme === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;
      saveTheme(state.theme);
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setShowNotifPopover(state, action: PayloadAction<boolean>) {
      state.showNotifPopover = action.payload;
    },
    toggleNotifPopoverState(state) {
      state.showNotifPopover = !state.showNotifPopover;
      state.showUserMenu = false;
    },
    setShowUserMenu(state, action: PayloadAction<boolean>) {
      state.showUserMenu = action.payload;
    },
    toggleUserMenuState(state) {
      state.showUserMenu = !state.showUserMenu;
      state.showNotifPopover = false;
    },
    closeHeaderMenus(state) {
      state.showNotifPopover = false;
      state.showUserMenu = false;
    },
    setShowNewPostTypeModal(state, action: PayloadAction<boolean>) {
      state.showNewPostTypeModal = action.payload;
    },
    setLocale(state, action: PayloadAction<string>) {
      state.locale = action.payload;
    },
    setActiveModalId(state, action: PayloadAction<string | null>) {
      state.activeModalId = action.payload;
    },
  },
});

export const {
  setRoute,
  setTheme,
  toggleThemeMode,
  setSearchQuery,
  setShowNotifPopover,
  toggleNotifPopoverState,
  setShowUserMenu,
  toggleUserMenuState,
  closeHeaderMenus,
  setShowNewPostTypeModal,
  setLocale,
  setActiveModalId,
} = uiSlice.actions;

export default uiSlice.reducer;

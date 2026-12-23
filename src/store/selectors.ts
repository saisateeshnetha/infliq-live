/**
 * @module store/selectors.ts
 * Memoized Redux selectors for auth, UI preferences, unread chats, and notification badges.
 */
import { createSelector } from '@reduxjs/toolkit';
import { THEMES } from '../models/ThemeModel';
import type { RootState } from './index';

export const selectAuthState = (state: RootState) => state.auth;
export const selectIsAuthenticated = (state: RootState) => state.auth.isAuthenticated;
export const selectCurrentUser = (state: RootState) => state.auth.user;

export const selectUiState = (state: RootState) => state.ui;
export const selectCurrentRoute = (state: RootState) => state.ui.route;
export const selectThemeMode = (state: RootState) => state.ui.theme;
export const selectIsDark = (state: RootState) => state.ui.theme === THEMES.DARK;
export const selectGlobalLocale = (state: RootState) => state.ui.locale;

export const selectChats = (state: RootState) => state.messaging.chats;
export const selectNotifications = (state: RootState) => state.messaging.notifications;
export const selectFeedPosts = (state: RootState) => state.feed.posts;

export const selectUnreadChatsCount = createSelector([selectChats], (chats) =>
  chats.filter((chat) => chat.statusDot === 'red').length
);

export const selectUnreadNotificationsCount = createSelector(
  [selectNotifications],
  (notifications) => notifications.filter((item) => !item.accepted).length
);

export const selectTotalBadgeCount = createSelector(
  [selectUnreadChatsCount, selectUnreadNotificationsCount],
  (chatsCount, notifCount) => chatsCount + notifCount
);

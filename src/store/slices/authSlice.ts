/**
 * @module store/slices/authSlice.ts
 * Redux Toolkit state slice and reducers for the auth module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  clearPersistedSession,
  loadPersistedSession,
  savePersistedSession,
} from '../../lib/tokenManager';
import { INITIAL_AUTH_STATE } from '../../models/AuthModel';
import type { AuthSession, AuthUser, LoginResponse } from '../../types';

export interface AuthSliceState extends AuthSession {
  expiresAt: number | null;
  identifier: string;
  password: string;
  showPassword: boolean;
  authError: string | null;
}

const saved = loadPersistedSession();

const initialState: AuthSliceState = {
  ...saved,
  expiresAt: saved.expiresAt ?? null,
  identifier: INITIAL_AUTH_STATE.identifier,
  password: INITIAL_AUTH_STATE.password,
  showPassword: false,
  authError: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setIdentifier(state, action: PayloadAction<string>) {
      state.identifier = action.payload;
      state.authError = null;
    },
    setPassword(state, action: PayloadAction<string>) {
      state.password = action.payload;
      state.authError = null;
    },
    toggleRememberMe(state) {
      state.rememberMe = !state.rememberMe;
    },
    toggleShowPassword(state) {
      state.showPassword = !state.showPassword;
    },
    setAuthError(state, action: PayloadAction<string | null>) {
      state.authError = action.payload;
    },
    setCredentials(
      state,
      action: PayloadAction<LoginResponse & { expiresAt?: number; rememberMe?: boolean }>
    ) {
      const incomingUser = action.payload.user;
      const normalizedUser: AuthUser = {
        ...incomingUser,
        avatar: incomingUser.avatar ?? '',
        verified: incomingUser.verified ?? incomingUser.isVerified ?? false,
      };
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.expiresAt = action.payload.expiresAt ?? Date.now() + 3600_000;
      state.user = normalizedUser;
      state.isAuthenticated = true;
      state.authError = null;
      if (typeof action.payload.rememberMe === 'boolean') {
        state.rememberMe = action.payload.rememberMe;
      }
      savePersistedSession({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        expiresAt: state.expiresAt,
        user: state.user,
        isAuthenticated: true,
        rememberMe: state.rememberMe,
      });
    },
    setRefreshedAccessToken(
      state,
      action: PayloadAction<{ accessToken: string; expiresAt?: number }>
    ) {
      state.accessToken = action.payload.accessToken;
      state.expiresAt = action.payload.expiresAt ?? Date.now() + 3600_000;
      savePersistedSession({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        expiresAt: state.expiresAt,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        rememberMe: state.rememberMe,
      });
    },
    updateAuthUser(state, action: PayloadAction<Partial<AuthUser>>) {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        savePersistedSession({
          accessToken: state.accessToken,
          refreshToken: state.refreshToken,
          expiresAt: state.expiresAt,
          user: state.user,
          isAuthenticated: state.isAuthenticated,
          rememberMe: state.rememberMe,
        });
      }
    },
    clearSession(state) {
      state.accessToken = null;
      state.refreshToken = null;
      state.expiresAt = null;
      state.user = null;
      state.isAuthenticated = false;
      state.authError = null;
      clearPersistedSession();
    },
  },
});

export const {
  setIdentifier,
  setPassword,
  toggleRememberMe,
  toggleShowPassword,
  setAuthError,
  setCredentials,
  setRefreshedAccessToken,
  updateAuthUser,
  clearSession,
} = authSlice.actions;

export default authSlice.reducer;

/**
 * @module api/authApi.ts
 * REST API client for authentication, session refresh, registration, and password recovery.
 */
import { httpClient } from '../lib/httpClient';
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ResetPasswordRequest,
} from '../types';
import { API_ENDPOINTS } from './endpoints';

export const authRestApi = {
  async login(payload: LoginRequest): Promise<LoginResponse> {
    const { data } = await httpClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, payload);
    return data;
  },
  async register(payload: RegisterRequest): Promise<{ registered: boolean; message: string }> {
    const { data } = await httpClient.post<{ registered: boolean; message: string }>(
      API_ENDPOINTS.AUTH.REGISTER,
      payload
    );
    return data;
  },
  async resetPassword(payload: ResetPasswordRequest): Promise<{ reset: boolean; message: string }> {
    const { data } = await httpClient.post<{ reset: boolean; message: string }>(
      API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      payload
    );
    return data;
  },
  async getMe(): Promise<AuthUser> {
    const { data } = await httpClient.get<AuthUser>(API_ENDPOINTS.AUTH.ME);
    return data;
  },
  async refresh(refreshToken: string): Promise<{ accessToken: string; expiresAt?: number }> {
    const { data } = await httpClient.post<{ accessToken: string; expiresAt?: number }>(
      API_ENDPOINTS.AUTH.REFRESH,
      { refreshToken }
    );
    return data;
  },
  async logout(): Promise<{ loggedOut: boolean }> {
    const { data } = await httpClient.post<{ loggedOut: boolean }>(API_ENDPOINTS.AUTH.LOGOUT);
    return data;
  },
};

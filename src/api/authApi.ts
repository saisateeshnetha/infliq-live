/**
 * @module api/authApi.ts
 * REST API client for authentication, OTP, session refresh, registration, and password recovery.
 */
import { httpClient } from '../lib/httpClient';
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  OtpSendRequest,
  OtpVerifyRequest,
  RegisterRequest,
  ResetPasswordRequest,
} from '../types';
import { API_ENDPOINTS } from './endpoints';

export const authRestApi = {
  async sendOtp(payload: OtpSendRequest): Promise<{ success: boolean; message: string; expiresInSeconds?: number }> {
    const { data } = await httpClient.post<{ success: boolean; message: string; expiresInSeconds?: number }>(
      API_ENDPOINTS.AUTH.OTP_SEND,
      payload
    );
    return data;
  },
  async verifyOtp(payload: OtpVerifyRequest): Promise<{ success: boolean; verified?: boolean; message?: string }> {
    const { data } = await httpClient.post<{ success: boolean; verified?: boolean; message?: string }>(
      API_ENDPOINTS.AUTH.OTP_VERIFY,
      payload
    );
    return data;
  },
  async login(payload: LoginRequest): Promise<LoginResponse> {
    const { data } = await httpClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, payload);
    return data;
  },
  async register(payload: RegisterRequest): Promise<LoginResponse & { registered?: boolean; message?: string }> {
    const { data } = await httpClient.post<LoginResponse & { registered?: boolean; message?: string }>(
      API_ENDPOINTS.AUTH.REGISTER,
      payload
    );
    return data;
  },
  async forgotPassword(payload: { identifier?: string; channel?: 'email' | 'phone'; target?: string }): Promise<{ success: boolean; message: string }> {
    const { data } = await httpClient.post<{ success: boolean; message: string }>(
      API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      payload
    );
    return data;
  },
  async resetPassword(payload: ResetPasswordRequest): Promise<{ success?: boolean; reset?: boolean; message: string }> {
    const { data } = await httpClient.post<{ success?: boolean; reset?: boolean; message: string }>(
      API_ENDPOINTS.AUTH.RESET_PASSWORD,
      payload
    );
    return data;
  },
  async getMe(): Promise<{ success?: boolean; user?: AuthUser } | AuthUser> {
    const { data } = await httpClient.get<{ success?: boolean; user?: AuthUser } | AuthUser>(
      API_ENDPOINTS.AUTH.ME
    );
    return data;
  },
  async refresh(refreshToken: string): Promise<{ accessToken: string; refreshToken?: string; expiresAt?: number }> {
    const { data } = await httpClient.post<{ accessToken: string; refreshToken?: string; expiresAt?: number }>(
      API_ENDPOINTS.AUTH.REFRESH,
      { refreshToken }
    );
    return data;
  },
  async logout(): Promise<{ success?: boolean; loggedOut?: boolean }> {
    const { data } = await httpClient.post<{ success?: boolean; loggedOut?: boolean }>(
      API_ENDPOINTS.AUTH.LOGOUT
    );
    return data;
  },
};

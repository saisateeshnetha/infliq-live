/**
 * @module controllers/useAuthController.ts
 * Controller hook managing Auth state, OTP verification, side effects, and API actions.
 */
import { useState, useCallback, useEffect, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import {
  useForgotPasswordMutation,
  useGetMeQuery,
  useLoginMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useRegisterMutation,
  useResetPasswordMutation,
  useSendOtpMutation,
} from '../services/infliqApi';
import { baseApi } from '../services/baseApi';
import { normalizeApiError, reportError } from '../lib/errorHandler';
import { resolveMediaUrl } from '../lib/mediaUrl';
import { isTokenValid } from '../lib/tokenManager';
import {
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  validateWithSchema,
} from '../schemas/validationSchemas';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  clearSession,
  setAuthError,
  setCredentials,
  setIdentifier,
  setPassword,
  setRefreshedAccessToken,
  toggleRememberMe,
  toggleShowPassword,
  updateAuthUser,
} from '../store/slices/authSlice';
import type { AuthUser } from '../types';

interface UseAuthControllerOptions {
  onLoginSuccess?: () => void;
  onLogoutSuccess?: () => void;
}

export function useAuthController({ onLoginSuccess, onLogoutSuccess }: UseAuthControllerOptions = {}) {
  const dispatch = useAppDispatch();
  const {
    identifier,
    password,
    rememberMe,
    showPassword,
    isAuthenticated,
    accessToken,
    refreshToken,
    expiresAt,
    user,
    authError,
  } = useAppSelector((s) => s.auth);

  const [loginMutation, { isLoading: isLoggingIn }] = useLoginMutation();
  const [registerMutation, { isLoading: isRegistering }] = useRegisterMutation();
  const [sendOtpMutation, { isLoading: isSendingOtp }] = useSendOtpMutation();
  const [forgotPasswordMutation, { isLoading: isSendingResetCode }] = useForgotPasswordMutation();
  const [resetMutation, { isLoading: isResetting }] = useResetPasswordMutation();
  const [logoutMutation, { isLoading: isLoggingOut }] = useLogoutMutation();
  const [refreshMutation] = useRefreshTokenMutation();

  const { data: meResponse } = useGetMeQuery(undefined, {
    skip: !isAuthenticated || !accessToken,
  });

  useEffect(() => {
    if (!meResponse) return;
    const rawUser =
      'user' in meResponse && meResponse.user ? meResponse.user : (meResponse as AuthUser);
    if (rawUser && rawUser.id) {
      dispatch(
        updateAuthUser({
          ...rawUser,
          avatar: resolveMediaUrl(rawUser.avatar, true),
          verified: rawUser.verified ?? rawUser.isVerified ?? false,
        })
      );
    }
  }, [dispatch, meResponse]);

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regOtp, setRegOtp] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const [resetTarget, setResetTarget] = useState('');
  const [resetCodeSent, setResetCodeSent] = useState(false);
  const [resetCode, setResetCode] = useState('');
  const [resetPassword, setResetPassword] = useState('');
  const [resetConfirm, setResetConfirm] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleLoginSubmit = useCallback(
    async (event?: FormEvent) => {
      if (event) event.preventDefault();
      const validation = validateWithSchema(loginSchema, { identifier, password });
      if (!validation.success) {
        dispatch(setAuthError(validation.error));
        toast.error(validation.error);
        return;
      }
      try {
        const res = await loginMutation({
          identifier: validation.data.identifier,
          password: validation.data.password,
          rememberMe,
        }).unwrap();
        dispatch(setCredentials({ ...res, rememberMe }));
        toast.success(`Welcome back, ${res.user.name || res.user.username}`);
        onLoginSuccess?.();
      } catch (error) {
        const normalized = normalizeApiError(error, 'Sign in failed.');
        dispatch(setAuthError(normalized.message));
        toast.error(normalized.message);
      }
    },
    [dispatch, identifier, loginMutation, onLoginSuccess, password, rememberMe]
  );

  const handleRefreshSession = useCallback(async () => {
    if (!refreshToken || !isTokenValid(refreshToken)) {
      dispatch(clearSession());
      onLogoutSuccess?.();
      return false;
    }
    try {
      const res = await refreshMutation({ refreshToken }).unwrap();
      dispatch(setRefreshedAccessToken(res));
      toast.success('Session token refreshed');
      return true;
    } catch {
      dispatch(clearSession());
      onLogoutSuccess?.();
      return false;
    }
  }, [dispatch, onLogoutSuccess, refreshMutation, refreshToken]);

  const handleLogout = useCallback(async () => {
    try {
      await logoutMutation().unwrap();
    } catch {
      // Clear local session regardless of network outcome
    }
    dispatch(clearSession());
    dispatch(baseApi.util.resetApiState());
    toast.success('Signed out safely');
    onLogoutSuccess?.();
  }, [dispatch, logoutMutation, onLogoutSuccess]);

  const handleSendRegisterOtp = useCallback(async () => {
    const target = regMobile.trim() || regEmail.trim();
    if (!target || target.length < 5) {
      toast.error('Enter a valid mobile number or email first.');
      return;
    }
    const channel: 'email' | 'phone' = target.includes('@') ? 'email' : 'phone';
    try {
      const res = await sendOtpMutation({
        channel,
        target,
        purpose: 'register',
      }).unwrap();
      setOtpSent(true);
      toast.success(res.message || 'Verification code sent');
    } catch (error) {
      reportError(error, 'Failed to send OTP.');
    }
  }, [regEmail, regMobile, sendOtpMutation]);

  const handleRegisterSubmit = useCallback(
    async (event?: FormEvent) => {
      if (event) event.preventDefault();
      const validation = validateWithSchema(registerSchema, {
        mobile: regMobile,
        otp: regOtp,
        username: regUsername,
        password: regPassword,
        confirmPassword: regConfirm,
      });
      if (!validation.success) {
        toast.error(validation.error);
        return;
      }
      const isEmailTarget = validation.data.mobile.includes('@');
      try {
        await registerMutation({
          name: regName.trim() || validation.data.username,
          username: validation.data.username,
          email: regEmail.trim() || (isEmailTarget ? validation.data.mobile : undefined),
          phone: isEmailTarget ? undefined : validation.data.mobile,
          otp: validation.data.otp,
          password: validation.data.password,
        }).unwrap();
        dispatch(setIdentifier(validation.data.username));
        setRegSuccess(true);
        toast.success('Account created');
      } catch (error) {
        reportError(error, 'Registration failed.');
      }
    },
    [
      dispatch,
      regConfirm,
      regEmail,
      regMobile,
      regName,
      regOtp,
      regPassword,
      regUsername,
      registerMutation,
    ]
  );

  const handleSendResetCode = useCallback(async () => {
    const target = (resetTarget || identifier).trim();
    if (!target || target.length < 3) {
      toast.error('Enter your email, username, or mobile number first.');
      return;
    }
    try {
      const res = await forgotPasswordMutation({
        identifier: target,
        channel: target.includes('@') ? 'email' : 'phone',
        target,
      }).unwrap();
      setResetCodeSent(true);
      toast.success(res.message || 'Reset code sent');
    } catch (error) {
      reportError(error, 'Failed to send reset code.');
    }
  }, [forgotPasswordMutation, identifier, resetTarget]);

  const handleResetSubmit = useCallback(
    async (event?: FormEvent) => {
      if (event) event.preventDefault();
      const validation = validateWithSchema(resetPasswordSchema, {
        code: resetCode,
        password: resetPassword,
        confirmPassword: resetConfirm,
      });
      if (!validation.success) {
        toast.error(validation.error);
        return;
      }
      const target = (resetTarget || identifier).trim();
      try {
        await resetMutation({
          identifier: target,
          target,
          code: validation.data.code,
          password: validation.data.password,
        }).unwrap();
        setResetSuccess(true);
        toast.success('Password updated');
      } catch (error) {
        reportError(error, 'Password reset failed.');
      }
    },
    [identifier, resetCode, resetConfirm, resetMutation, resetPassword, resetTarget]
  );

  return {
    identifier,
    setIdentifier: (val: string) => dispatch(setIdentifier(val)),
    password,
    setPassword: (val: string) => dispatch(setPassword(val)),
    rememberMe,
    toggleRememberMe: () => dispatch(toggleRememberMe()),
    showPassword,
    toggleShowPassword: () => dispatch(toggleShowPassword()),
    isAuthenticated,
    accessToken,
    refreshToken,
    expiresAt,
    isSessionValid: isTokenValid(accessToken),
    user,
    authError,
    isLoggingIn,
    isRegistering,
    isSendingOtp,
    isSendingResetCode,
    isResetting,
    isLoggingOut,
    handleLoginSubmit,
    handleRefreshSession,
    handleLogout,
    regName,
    setRegName,
    regEmail,
    setRegEmail,
    regMobile,
    setRegMobile,
    regOtp,
    setRegOtp,
    regUsername,
    setRegUsername,
    regPassword,
    setRegPassword,
    regConfirm,
    setRegConfirm,
    regSuccess,
    setRegSuccess,
    otpSent,
    handleSendRegisterOtp,
    handleRegisterSubmit,
    resetTarget,
    setResetTarget,
    resetCodeSent,
    handleSendResetCode,
    resetCode,
    setResetCode,
    resetPassword,
    setResetPassword,
    resetConfirm,
    setResetConfirm,
    resetSuccess,
    setResetSuccess,
    handleResetSubmit,
  };
}

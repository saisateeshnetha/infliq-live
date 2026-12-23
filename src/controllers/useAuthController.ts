/**
 * @module controllers/useAuthController.ts
 * Controller hook managing Auth state, side effects, and API actions.
 */
import { useState, useCallback, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import {
  useGetMeQuery,
  useLoginMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useRegisterMutation,
  useResetPasswordMutation,
} from '../services/infliqApi';
import { baseApi } from '../services/baseApi';
import { normalizeApiError, reportError } from '../lib/errorHandler';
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
} from '../store/slices/authSlice';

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
  const [resetMutation, { isLoading: isResetting }] = useResetPasswordMutation();
  const [logoutMutation, { isLoading: isLoggingOut }] = useLogoutMutation();
  const [refreshMutation] = useRefreshTokenMutation();

  useGetMeQuery(undefined, { skip: !isAuthenticated || !accessToken });

  const [regMobile, setRegMobile] = useState('');
  const [regOtp, setRegOtp] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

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
        toast.success(`Welcome back, ${res.user.name}`);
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
      try {
        await registerMutation({
          mobile: validation.data.mobile,
          otp: validation.data.otp,
          username: validation.data.username,
          password: validation.data.password,
        }).unwrap();
        setRegSuccess(true);
        toast.success('Account created');
      } catch (error) {
        reportError(error, 'Registration failed.');
      }
    },
    [regConfirm, regMobile, regOtp, regPassword, regUsername, registerMutation]
  );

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
      try {
        await resetMutation({
          identifier,
          code: validation.data.code,
          password: validation.data.password,
        }).unwrap();
        setResetSuccess(true);
        toast.success('Password updated');
      } catch (error) {
        reportError(error, 'Password reset failed.');
      }
    },
    [identifier, resetCode, resetConfirm, resetMutation, resetPassword]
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
    isResetting,
    isLoggingOut,
    handleLoginSubmit,
    handleRefreshSession,
    handleLogout,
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
    handleRegisterSubmit,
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

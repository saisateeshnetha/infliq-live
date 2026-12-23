/**
 * @module lib/errorHandler.ts
 * Normalizes Axios, RTK Query, and runtime errors into structured API errors and toast notifications.
 */
import axios from 'axios';
import toast from 'react-hot-toast';
import { Sentry } from './sentry';

export interface AppApiError {
  status: number;
  message: string;
  code?: string;
}

export function normalizeApiError(error: unknown, fallback = 'Something went wrong.'): AppApiError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 500;
    const data = error.response?.data as { message?: string; code?: string } | undefined;
    return {
      status,
      message: data?.message || error.message || fallback,
      code: data?.code,
    };
  }
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const rtkErr = error as { status?: number; data?: { message?: string } };
    return {
      status: typeof rtkErr.status === 'number' ? rtkErr.status : 500,
      message: rtkErr.data?.message || fallback,
    };
  }
  if (error instanceof Error) {
    return { status: 500, message: error.message || fallback };
  }
  return { status: 500, message: fallback };
}

export function reportError(error: unknown, fallback = 'Request failed.', showToast = true): AppApiError {
  const normalized = normalizeApiError(error, fallback);
  if (showToast) {
    toast.error(normalized.message);
  }
  Sentry.captureException(error);
  return normalized;
}

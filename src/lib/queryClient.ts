/**
 * @module lib/queryClient.ts
 * Configured TanStack QueryClient with global staleTime, retry, and window-focus defaults.
 */
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

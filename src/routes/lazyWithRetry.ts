/**
 * @module routes/lazyWithRetry.ts
 * Module: lazyWithRetry.
 */
import { lazy, type ComponentType } from 'react';

/**
 * Wraps React.lazy with a single automatic retry and reload-safe recovery
 * for transient chunk load failures during rolling CDN deployments.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  importer: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      return await importer();
    } catch (firstError) {
      await new Promise((resolve) => setTimeout(resolve, 250));
      try {
        return await importer();
      } catch {
        throw firstError;
      }
    }
  });
}

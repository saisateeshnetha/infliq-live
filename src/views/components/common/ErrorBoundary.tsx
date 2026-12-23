/**
 * @module views/components/common/ErrorBoundary.tsx
 * Reusable global UI component (ErrorBoundary).
 */
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Sentry } from '../../../lib/sentry';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  resetKeys?: ReadonlyArray<unknown>;
}

interface ErrorBoundaryState {
  hasError: boolean;
  prevResetKeys?: ReadonlyArray<unknown>;
}

export class AppErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, prevResetKeys: this.props.resetKeys };

  static getDerivedStateFromError(): Partial<ErrorBoundaryState> {
    return { hasError: true };
  }

  static getDerivedStateFromProps(
    props: ErrorBoundaryProps,
    state: ErrorBoundaryState
  ): Partial<ErrorBoundaryState> | null {
    const prevKeys = state.prevResetKeys ?? [];
    const nextKeys = props.resetKeys ?? [];
    const changed =
      prevKeys.length !== nextKeys.length ||
      nextKeys.some((key, index) => !Object.is(key, prevKeys[index]));
    if (changed) {
      return {
        hasError: state.hasError ? false : state.hasError,
        prevResetKeys: props.resetKeys,
      };
    }
    return null;
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    Sentry.captureException(error, { extra: { componentStack: info.componentStack } });
  }

  private handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 p-6 text-center">
            <h2 className="text-lg font-bold text-black dark:text-white">Something went wrong</h2>
            <p className="max-w-sm text-xs text-[#595959] dark:text-slate-400">
              An unexpected error occurred in this view. You can retry without losing your session.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={this.handleReset}
                className="rounded-xl border border-black/15 px-4 py-2 text-sm font-semibold text-black transition hover:bg-black/5 dark:border-white/20 dark:text-white cursor-pointer"
              >
                Try again
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-xl bg-[#5f03ff] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#4900cc] cursor-pointer"
              >
                Reload INFLIQ
              </button>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}

/**
 * @module routes/PublicRoute.tsx
 * Route guard redirecting already-authenticated users away from public auth pages.
 */
import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTE_PATHS } from './routePaths';
import { useAuthSession } from './useAuthSession';

interface PublicRouteProps {
  children?: ReactNode;
  redirectTo?: string;
}

export function PublicRoute({ children, redirectTo = ROUTE_PATHS.feed }: PublicRouteProps) {
  const location = useLocation();
  const { hasValidSession } = useAuthSession();

  if (hasValidSession) {
    const fromState = location.state as { from?: { pathname?: string } } | null;
    const target = fromState?.from?.pathname || redirectTo;
    return <Navigate to={target} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
}

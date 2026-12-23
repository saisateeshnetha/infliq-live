/**
 * @module routes/PrivateRoute.tsx
 * Route guard restricting access to authenticated users and redirecting guests to login.
 */
import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTE_PATHS } from './routePaths';
import { useAuthSession } from './useAuthSession';

interface PrivateRouteProps {
  children?: ReactNode;
  redirectTo?: string;
}

export function PrivateRoute({ children, redirectTo = ROUTE_PATHS.login }: PrivateRouteProps) {
  const location = useLocation();
  const { hasValidSession } = useAuthSession();

  if (!hasValidSession) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
}

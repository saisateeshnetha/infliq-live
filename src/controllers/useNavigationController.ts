/**
 * @module controllers/useNavigationController.ts
 * Controller hook managing Navigation state, side effects, and API actions.
 */
import { useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '../models/NavigationModel';
import { getPathForRoute, getRouteForPath } from '../routes/routePaths';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  closeHeaderMenus,
  setRoute,
  setSearchQuery,
  setShowNewPostTypeModal,
  setShowNotifPopover,
  setShowUserMenu,
  toggleNotifPopoverState,
  toggleUserMenuState,
} from '../store/slices/uiSlice';
import type { RouteId } from '../types';

const ROUTE_TITLES: Partial<Record<RouteId, string>> = {
  [ROUTES.SPLASH]: 'INFLIQ',
  [ROUTES.LOGIN]: 'INFLIQ — Sign In',
  [ROUTES.REGISTER]: 'INFLIQ — Register',
  [ROUTES.FORGOT_PASSWORD]: 'INFLIQ — Reset Password',
  [ROUTES.EXPLORE]: 'INFLIQ — Explore',
  [ROUTES.FEED]: 'INFLIQ — Feed',
  [ROUTES.VIDEOS]: 'INFLIQ — Videos',
  [ROUTES.COMMUNITY]: 'INFLIQ — Community',
  [ROUTES.BUZZ]: 'INFLIQ — Buzz',
  [ROUTES.MESSAGES]: 'INFLIQ — Messages',
  [ROUTES.NOTIFICATIONS]: 'INFLIQ — Notifications',
  [ROUTES.PROFILE]: 'INFLIQ — Profile',
  [ROUTES.SETTINGS]: 'INFLIQ — Settings',
  [ROUTES.GO_LIVE]: 'INFLIQ — Live',
  [ROUTES.CREATE_STUDIO]: 'INFLIQ — Create',
};

export function useNavigationController() {
  const dispatch = useAppDispatch();
  const routerNavigate = useNavigate();
  const location = useLocation();

  const {
    route,
    searchQuery,
    showNotifPopover,
    showUserMenu,
    showNewPostTypeModal,
  } = useAppSelector((s) => s.ui);

  useEffect(() => {
    const matched = getRouteForPath(location.pathname);
    if (matched && matched !== route) {
      dispatch(setRoute(matched));
    }
  }, [dispatch, location.pathname, route]);

  useEffect(() => {
    document.title = ROUTE_TITLES[route] || 'INFLIQ';
  }, [route]);

  const navigate = useCallback(
    (nextRoute: RouteId) => {
      dispatch(setRoute(nextRoute));
      routerNavigate(getPathForRoute(nextRoute));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [dispatch, routerNavigate]
  );

  return {
    route,
    searchQuery,
    setSearchQuery: (q: string) => dispatch(setSearchQuery(q)),
    showNotifPopover,
    setShowNotifPopover: (open: boolean) => dispatch(setShowNotifPopover(open)),
    showUserMenu,
    setShowUserMenu: (open: boolean) => dispatch(setShowUserMenu(open)),
    showNewPostTypeModal,
    setShowNewPostTypeModal: (open: boolean) => dispatch(setShowNewPostTypeModal(open)),
    navigate,
    toggleNotifPopover: () => dispatch(toggleNotifPopoverState()),
    toggleUserMenu: () => dispatch(toggleUserMenuState()),
    closeMenus: () => dispatch(closeHeaderMenus()),
  };
}

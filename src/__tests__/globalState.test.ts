import { describe, expect, it } from 'vitest';
import {
  selectCurrentRoute,
  selectGlobalLocale,
  selectTotalBadgeCount,
  selectUnreadChatsCount,
  selectUnreadNotificationsCount,
  store,
  useAuxSessionStore,
} from '../store';
import { setActiveModalId, setLocale } from '../store/slices/uiSlice';

describe('global state management (Redux + Zustand + selectors)', () => {
  it('updates global UI locale and activeModalId and computes memoized badge counts', () => {
    store.dispatch(setLocale('es'));
    store.dispatch(setActiveModalId('confirm-delete'));

    const state = store.getState();
    expect(selectGlobalLocale(state)).toBe('es');
    expect(state.ui.activeModalId).toBe('confirm-delete');
    expect(selectCurrentRoute(state)).toBeTruthy();

    const chatsUnread = selectUnreadChatsCount(state);
    const notifUnread = selectUnreadNotificationsCount(state);
    expect(selectTotalBadgeCount(state)).toBe(chatsUnread + notifUnread);
  });

  it('tracks live realtime and filter engine state in Zustand aux store', () => {
    useAuxSessionStore.getState().setActiveFilterEngine('konva');
    useAuxSessionStore.getState().setAiRecommendation(true, 'Tech');

    const aux = useAuxSessionStore.getState();
    expect(aux.activeFilterEngine).toBe('konva');
    expect(aux.aiEngineReady).toBe(true);
    expect(aux.aiTopCategory).toBe('Tech');
  });
});

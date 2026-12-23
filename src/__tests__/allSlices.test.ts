import { describe, expect, it } from 'vitest';
import authReducer, { clearSession, setCredentials } from '../store/slices/authSlice';
import messagingReducer, {
  acceptNotification,
  appendChatMessage,
  setActiveChatId,
} from '../store/slices/messagingSlice';
import videosReducer, {
  setVideosMode,
  setVisionCategory,
  toggleLikeShort,
  toggleSaveVideo,
} from '../store/slices/videosSlice';
import profileReducer, {
  setSelectedLanguage,
  toggleFollowAccount,
  toggleSetting,
} from '../store/slices/profileSlice';
import uiReducer, { setSearchQuery, toggleThemeMode } from '../store/slices/uiSlice';

describe('Auth, Messaging, Videos, Profile & UI Redux slices', () => {
  it('handles setSession and clearSession in authSlice', () => {
    const initial = authReducer(undefined, { type: '@@INIT' });
    const authed = authReducer(
      initial,
      setCredentials({
        accessToken: 'tok-1',
        refreshToken: 'ref-1',
        user: {
          id: 'u1',
          name: 'John Doe',
          email: 'john@infliq.app',
          username: 'johndoe',
          avatar: '/a.png',
          verified: true,
        },
        rememberMe: true,
      })
    );
    expect(authed.isAuthenticated).toBe(true);
    expect(authed.accessToken).toBe('tok-1');

    const cleared = authReducer(authed, clearSession());
    expect(cleared.isAuthenticated).toBe(false);
    expect(cleared.accessToken).toBeNull();
  });

  it('appends chat messages and accepts notifications in messagingSlice', () => {
    const initial = messagingReducer(undefined, { type: '@@INIT' });
    const chatId = initial.chats[0]!.id;
    const prevCount = initial.chats[0]!.messages.length;

    const switched = messagingReducer(initial, setActiveChatId(chatId));
    const sent = messagingReducer(switched, appendChatMessage({ chatId, text: 'Hello!' }));
    expect(sent.chats[0]!.messages.length).toBe(prevCount + 1);
    expect(sent.messageDraft).toBe('');

    const notifId = initial.notifications[0]!.id;
    const accepted = messagingReducer(sent, acceptNotification(notifId));
    expect(accepted.notifications.find((n) => n.id === notifId)?.accepted).toBe(true);
  });

  it('handles videosSlice, profileSlice, and uiSlice transitions', () => {
    const vInit = videosReducer(undefined, { type: '@@INIT' });
    const vMode = videosReducer(vInit, setVideosMode('vision'));
    expect(vMode.mode).toBe('vision');
    const vCat = videosReducer(vMode, setVisionCategory('Design'));
    expect(vCat.visionCategory).toBe('Design');
    const vLiked = videosReducer(vCat, toggleLikeShort(vInit.shorts[0]!.id));
    expect(vLiked.shorts[0]!.liked).toBe(true);
    const vSaved = videosReducer(vLiked, toggleSaveVideo('vv-1'));
    expect(vSaved.savedVideos['vv-1']).toBe(true);

    const pInit = profileReducer(undefined, { type: '@@INIT' });
    const pToggle = profileReducer(pInit, toggleSetting('reduceMotion'));
    expect(pToggle.toggles.reduceMotion).toBe(!pInit.toggles.reduceMotion);
    const pLang = profileReducer(pToggle, setSelectedLanguage('Spanish'));
    expect(pLang.selectedLanguage).toBe('Spanish');
    const pFollow = profileReducer(pLang, toggleFollowAccount(pInit.followingList[0]!.id));
    expect(pFollow.followingList[0]!.following).toBe(!pInit.followingList[0]!.following);

    const uInit = uiReducer(undefined, { type: '@@INIT' });
    const uDark = uiReducer(uInit, toggleThemeMode());
    expect(uDark.theme).not.toBe(uInit.theme);
    const uSearch = uiReducer(uDark, setSearchQuery('ocean'));
    expect(uSearch.searchQuery).toBe('ocean');
  });
});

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
    const base = messagingReducer(undefined, { type: '@@INIT' });
    const initial = {
      ...base,
      chats: [
        {
          id: 'chat-1',
          name: 'Rizwana',
          avatar: '',
          preview: 'Hi',
          time: '1m',
          unread: 0,
          online: true,
          statusDot: 'green' as const,
          messages: [{ id: 'm-1', from: 'them' as const, text: 'Hi', time: '1m' }],
        },
      ],
      notifications: [
        {
          id: 'n-1',
          group: 'Today' as const,
          name: 'Alex',
          text: 'followed you',
          time: '1m',
          avatar: '',
          type: 'request' as const,
        },
      ],
    };
    const chatId = 'chat-1';
    const prevCount = initial.chats[0]!.messages.length;

    const switched = messagingReducer(initial, setActiveChatId(chatId));
    const sent = messagingReducer(switched, appendChatMessage({ chatId, text: 'Hello!' }));
    expect(sent.chats[0]!.messages.length).toBe(prevCount + 1);
    expect(sent.messageDraft).toBe('');

    const accepted = messagingReducer(sent, acceptNotification('n-1'));
    expect(accepted.notifications.find((n) => n.id === 'n-1')?.accepted).toBe(true);
  });

  it('handles videosSlice, profileSlice, and uiSlice transitions', () => {
    const vBase = videosReducer(undefined, { type: '@@INIT' });
    const vInit = {
      ...vBase,
      shorts: [
        {
          id: 'sh-1',
          creator: 'Creator',
          verified: true,
          avatar: '',
          image: '',
          discImage: '',
          caption: 'Short',
          hashtag: '#INFLIQ',
          likes: 0,
          liked: false,
          comments: 0,
          reposts: 0,
          shares: 0,
        },
      ],
    };
    const vMode = videosReducer(vInit, setVideosMode('vision'));
    expect(vMode.mode).toBe('vision');
    const vCat = videosReducer(vMode, setVisionCategory('Design'));
    expect(vCat.visionCategory).toBe('Design');
    const vLiked = videosReducer(vCat, toggleLikeShort('sh-1'));
    expect(vLiked.shorts[0]!.liked).toBe(true);
    const vSaved = videosReducer(vLiked, toggleSaveVideo('vv-1'));
    expect(vSaved.savedVideos['vv-1']).toBe(true);

    const pBase = profileReducer(undefined, { type: '@@INIT' });
    const pInit = {
      ...pBase,
      followingList: [
        { id: 'f-1', name: 'Alex', handle: '@alex', bio: '', verified: false, avatar: '', following: true },
      ],
    };
    const pToggle = profileReducer(pInit, toggleSetting('reduceMotion'));
    expect(pToggle.toggles.reduceMotion).toBe(!pInit.toggles.reduceMotion);
    const pLang = profileReducer(pToggle, setSelectedLanguage('Spanish'));
    expect(pLang.selectedLanguage).toBe('Spanish');
    const pFollow = profileReducer(pLang, toggleFollowAccount('f-1'));
    expect(pFollow.followingList[0]!.following).toBe(false);

    const uInit = uiReducer(undefined, { type: '@@INIT' });
    const uDark = uiReducer(uInit, toggleThemeMode());
    expect(uDark.theme).not.toBe(uInit.theme);
    const uSearch = uiReducer(uDark, setSearchQuery('ocean'));
    expect(uSearch.searchQuery).toBe('ocean');
  });
});

import { describe, expect, it } from 'vitest';
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../store/slices/authSlice';
import communityReducer from '../store/slices/communitySlice';
import creationReducer, { setCreationCaption, setPostKind } from '../store/slices/creationSlice';
import exploreReducer, {
  setSelectedVerifiedPin,
  setShareNote,
  toggleShareFriend,
} from '../store/slices/exploreSlice';
import feedReducer, { prependPost, prependStory, toggleLikePost } from '../store/slices/feedSlice';
import messagingReducer, { appendChatMessage } from '../store/slices/messagingSlice';
import profileReducer from '../store/slices/profileSlice';
import uiReducer from '../store/slices/uiSlice';
import videosReducer, { prependShort, toggleSaveVideo } from '../store/slices/videosSlice';
import { baseApi } from '../services/baseApi';

function createTestStore() {
  return configureStore({
    reducer: {
      auth: authReducer,
      ui: uiReducer,
      feed: feedReducer,
      explore: exploreReducer,
      videos: videosReducer,
      community: communityReducer,
      creation: creationReducer,
      messaging: messagingReducer,
      profile: profileReducer,
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
}

describe('Cross-module Redux & API integration', () => {
  it('publishes from Creation into Feed posts, Stories, and Shorts', () => {
    const store = createTestStore();
    const initialPosts = store.getState().feed.posts.length;
    const initialStories = store.getState().feed.stories.length;
    const initialShorts = store.getState().videos.shorts.length;

    store.dispatch(setPostKind('post'));
    store.dispatch(setCreationCaption('New studio post'));
    store.dispatch(
      prependPost({
        id: 'p-new',
        author: 'John Doe',
        verified: false,
        avatar: '/a.png',
        timeAgo: 'Just now',
        layout: 'four-hero',
        images: ['/1.png', '/1.png', '/1.png', '/1.png'],
        caption: store.getState().creation.caption,
        hashtags: ['#INFLIQ'],
        likes: 1,
        liked: false,
        commentsCount: 0,
        reposts: 0,
        shares: 0,
        comments: [],
      })
    );
    expect(store.getState().feed.posts.length).toBe(initialPosts + 1);
    expect(store.getState().feed.posts[0]!.caption).toBe('New studio post');

    store.dispatch(
      prependStory({
        id: 'st-new',
        name: 'John Doe',
        location: 'SF',
        count: '1 New',
        time: 'Just now',
        image: '/s.png',
        avatar: '/a.png',
        verified: true,
      })
    );
    expect(store.getState().feed.stories.length).toBe(initialStories + 1);

    store.dispatch(
      prependShort({
        id: 'sh-new',
        creator: 'John Doe',
        avatar: '/a.png',
        verified: true,
        image: '/sh.png',
        discImage: '/sh.png',
        caption: 'Short test',
        hashtag: '#INFLIQ',
        likes: 1,
        liked: false,
        comments: 0,
        reposts: 0,
        shares: 0,
      })
    );
    expect(store.getState().videos.shorts.length).toBe(initialShorts + 1);
  });

  it('syncs Explore Share selections into Messaging threads', () => {
    const store = createTestStore();
    const pin = store.getState().explore.verifiedPins[0]!;
    const chat = store.getState().messaging.chats[0]!;
    const prevMsgs = chat.messages.length;

    store.dispatch(setSelectedVerifiedPin(pin));
    store.dispatch(toggleShareFriend('sf-1'));
    store.dispatch(setShareNote('Must watch!'));
    store.dispatch(appendChatMessage({ chatId: chat.id, text: `Shared ${pin.author}'s post: "Must watch!"` }));

    const updatedChat = store.getState().messaging.chats.find((c) => c.id === chat.id)!;
    expect(updatedChat.messages.length).toBe(prevMsgs + 1);
    expect(updatedChat.preview).toContain(pin.author);
  });

  it('reflects Feed likes and Vision saves for Profile tabs', () => {
    const store = createTestStore();
    const post = store.getState().feed.posts[0]!;
    const video = store.getState().videos.visionVideos[0]!;

    store.dispatch(toggleLikePost(post.id));
    store.dispatch(toggleSaveVideo(video.id));

    const likedPosts = store.getState().feed.posts.filter((p) => p.liked);
    const saved = store.getState().videos.visionVideos.filter((v) => store.getState().videos.savedVideos[v.id]);

    expect(likedPosts.some((p) => p.id === post.id)).toBe(true);
    expect(saved.some((v) => v.id === video.id)).toBe(true);
  });
});

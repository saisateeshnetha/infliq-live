/**
 * @module store/slices/feedSlice.ts
 * Redux Toolkit state slice and reducers for the feed module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  BUZZ_GRID_ITEMS,
  INITIAL_POPULAR_PROFILES,
  INITIAL_POSTS,
  INITIAL_REQUESTS,
  STORIES_DATA,
} from '../../models/FeedModel';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';
import type {
  BuzzItem,
  FeedPost,
  FollowRequest,
  PopularProfile,
  StoryItem,
} from '../../types';

export interface FeedSliceState {
  stories: StoryItem[];
  posts: FeedPost[];
  requests: FollowRequest[];
  popularProfiles: PopularProfile[];
  buzzItems: BuzzItem[];
  activeStoryIndex: number | null;
  activePostModalId: string | null;
  activeExtraPost: FeedPost | null;
  commentInput: string;
  mobileFeedMode: 'cards' | 'carousel';
}

const initialState: FeedSliceState = {
  stories: STORIES_DATA,
  posts: INITIAL_POSTS,
  requests: INITIAL_REQUESTS,
  popularProfiles: INITIAL_POPULAR_PROFILES,
  buzzItems: BUZZ_GRID_ITEMS,
  activeStoryIndex: null,
  activePostModalId: null,
  activeExtraPost: null,
  commentInput: '',
  mobileFeedMode: 'cards',
};

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    setActiveStoryIndex(state, action: PayloadAction<number | null>) {
      state.activeStoryIndex = action.payload;
    },
    setActivePostModal(state, action: PayloadAction<FeedPost | null>) {
      if (!action.payload) {
        state.activePostModalId = null;
        state.activeExtraPost = null;
        return;
      }
      const inFeed = state.posts.some((p) => p.id === action.payload!.id);
      if (inFeed) {
        state.activePostModalId = action.payload.id;
        state.activeExtraPost = null;
      } else {
        state.activePostModalId = null;
        state.activeExtraPost = action.payload;
      }
    },
    setCommentInput(state, action: PayloadAction<string>) {
      state.commentInput = action.payload;
    },
    setMobileFeedMode(state, action: PayloadAction<'cards' | 'carousel'>) {
      state.mobileFeedMode = action.payload;
    },
    toggleLikePost(state, action: PayloadAction<string>) {
      const postId = action.payload;
      state.posts = state.posts.map((p) =>
        p.id === postId
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      );
      if (state.activeExtraPost && state.activeExtraPost.id === postId) {
        state.activeExtraPost = {
          ...state.activeExtraPost,
          liked: !state.activeExtraPost.liked,
          likes: state.activeExtraPost.liked
            ? state.activeExtraPost.likes - 1
            : state.activeExtraPost.likes + 1,
        };
      }
    },
    addCommentToPost(state, action: PayloadAction<{ postId: string; text?: string }>) {
      const text = (action.payload.text ?? state.commentInput).trim();
      if (!text) return;
      const newComment = {
        id: `c-${Date.now()}`,
        author: USER_PROFILE.name,
        avatar: USER_PROFILE.avatar,
        time: 'Just now',
        text,
        likes: 0,
        replies: 0,
      };
      state.posts = state.posts.map((p) =>
        p.id === action.payload.postId
          ? {
              ...p,
              commentsCount: p.commentsCount + 1,
              comments: [newComment, ...(p.comments || [])],
            }
          : p
      );
      if (state.activeExtraPost && state.activeExtraPost.id === action.payload.postId) {
        state.activeExtraPost = {
          ...state.activeExtraPost,
          commentsCount: state.activeExtraPost.commentsCount + 1,
          comments: [newComment, ...(state.activeExtraPost.comments || [])],
        };
      }
      state.commentInput = '';
    },
    acceptRequest(state, action: PayloadAction<string>) {
      state.requests = state.requests.map((r) =>
        r.id === action.payload ? { ...r, status: 'accepted', accepted: true } : r
      );
    },
    declineRequest(state, action: PayloadAction<string>) {
      state.requests = state.requests.filter((r) => r.id !== action.payload);
    },
    toggleFollowProfile(state, action: PayloadAction<string>) {
      state.popularProfiles = state.popularProfiles.map((p) =>
        p.id === action.payload ? { ...p, following: !p.following } : p
      );
    },
    prependPost(state, action: PayloadAction<FeedPost>) {
      state.posts.unshift(action.payload);
    },
    prependStory(state, action: PayloadAction<StoryItem>) {
      state.stories.unshift(action.payload);
    },
  },
});

export const {
  setActiveStoryIndex,
  setActivePostModal,
  setCommentInput,
  setMobileFeedMode,
  toggleLikePost,
  addCommentToPost,
  acceptRequest,
  declineRequest,
  toggleFollowProfile,
  prependPost,
  prependStory,
} = feedSlice.actions;

export default feedSlice.reducer;

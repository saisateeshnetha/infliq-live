/**
 * @module store/slices/videosSlice.ts
 * Redux Toolkit state slice and reducers for the videos module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { VISION_CATEGORIES } from '../../models/VideosModel';
import type { ShortItem, VisionVideo } from '../../types';

export interface VideosSliceState {
  mode: 'shorts' | 'vision';
  shorts: ShortItem[];
  currentShortIndex: number;
  visionCategory: string;
  visionVideos: VisionVideo[];
  categories: string[];
  watchingVideo: VisionVideo | null;
  followedCreators: Record<string, boolean>;
  subscribedCreators: Record<string, boolean>;
  savedVideos: Record<string, boolean>;
  autoplay: boolean;
}

const initialState: VideosSliceState = {
  mode: 'shorts',
  shorts: [],
  currentShortIndex: 0,
  visionCategory: 'All',
  visionVideos: [],
  categories: VISION_CATEGORIES,
  watchingVideo: null,
  followedCreators: {},
  subscribedCreators: {},
  savedVideos: {},
  autoplay: true,
};

const videosSlice = createSlice({
  name: 'videos',
  initialState,
  reducers: {
    setVideosMode(state, action: PayloadAction<'shorts' | 'vision'>) {
      state.mode = action.payload;
    },
    nextShort(state) {
      if (state.shorts.length === 0) return;
      state.currentShortIndex = (state.currentShortIndex + 1) % state.shorts.length;
    },
    prevShort(state) {
      if (state.shorts.length === 0) return;
      state.currentShortIndex =
        (state.currentShortIndex - 1 + state.shorts.length) % state.shorts.length;
    },
    toggleLikeShort(state, action: PayloadAction<string>) {
      state.shorts = state.shorts.map((s) =>
        s.id === action.payload
          ? { ...s, liked: !s.liked, likes: s.liked ? s.likes - 1 : s.likes + 1 }
          : s
      );
    },
    toggleFollowCreator(state, action: PayloadAction<string>) {
      const creator = action.payload;
      state.followedCreators[creator] = !state.followedCreators[creator];
    },
    setVisionCategory(state, action: PayloadAction<string>) {
      state.visionCategory = action.payload;
    },
    setWatchingVideo(state, action: PayloadAction<VisionVideo | null>) {
      state.watchingVideo = action.payload;
    },
    toggleSubscribe(state, action: PayloadAction<string>) {
      const creator = action.payload;
      state.subscribedCreators[creator] = !state.subscribedCreators[creator];
    },
    toggleSaveVideo(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.savedVideos[id] = !state.savedVideos[id];
    },
    toggleAutoplay(state) {
      state.autoplay = !state.autoplay;
    },
    prependShort(state, action: PayloadAction<ShortItem>) {
      state.shorts.unshift(action.payload);
      state.currentShortIndex = 0;
    },
  },
});

export const {
  setVideosMode,
  nextShort,
  prevShort,
  toggleLikeShort,
  toggleFollowCreator,
  setVisionCategory,
  setWatchingVideo,
  toggleSubscribe,
  toggleSaveVideo,
  toggleAutoplay,
  prependShort,
} = videosSlice.actions;

export default videosSlice.reducer;

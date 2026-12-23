import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '../services/baseApi';
import authReducer from './slices/authSlice';
import uiReducer from './slices/uiSlice';
import feedReducer from './slices/feedSlice';
import exploreReducer from './slices/exploreSlice';
import videosReducer from './slices/videosSlice';
import communityReducer from './slices/communitySlice';
import creationReducer from './slices/creationSlice';
import messagingReducer from './slices/messagingSlice';
import profileReducer from './slices/profileSlice';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    auth: authReducer,
    ui: uiReducer,
    feed: feedReducer,
    explore: exploreReducer,
    videos: videosReducer,
    community: communityReducer,
    creation: creationReducer,
    messaging: messagingReducer,
    profile: profileReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export { useAppDispatch, useAppSelector } from './hooks';
export { useAuxSessionStore } from './zustandSessionStore';
export * from './selectors';

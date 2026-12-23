/**
 * @module controllers/useVideosController.ts
 * Controller hook managing Videos state, side effects, and API actions.
 */
import { useCallback, useMemo } from 'react';
import {
  useSyncFollowProfileMutation,
  useSyncShortLikeMutation,
  useSyncToggleSaveVideoMutation,
} from '../services/infliqApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  nextShort,
  prevShort,
  setVideosMode,
  setVisionCategory,
  setWatchingVideo,
  toggleAutoplay,
  toggleFollowCreator,
  toggleLikeShort,
  toggleSaveVideo,
  toggleSubscribe,
} from '../store/slices/videosSlice';
import type { VisionVideo } from '../types';

export function useVideosController() {
  const dispatch = useAppDispatch();
  const {
    mode,
    shorts,
    currentShortIndex,
    visionCategory,
    visionVideos: allVisionVideos,
    categories,
    watchingVideo,
    followedCreators,
    subscribedCreators,
    savedVideos,
    autoplay,
  } = useAppSelector((s) => s.videos);

  const [syncShortLike] = useSyncShortLikeMutation();
  const [syncSaveVideo] = useSyncToggleSaveVideoMutation();
  const [syncFollowProfile] = useSyncFollowProfileMutation();

  const currentShort = shorts[currentShortIndex] || shorts[0];

  const filteredVisionVideos = useMemo(() => {
    if (visionCategory === 'All' || visionCategory === 'For you') return allVisionVideos;
    return allVisionVideos.filter((v) => v.category === visionCategory);
  }, [allVisionVideos, visionCategory]);

  const handleLikeShort = useCallback(
    (id: string) => {
      dispatch(toggleLikeShort(id));
      void syncShortLike({ shortId: id });
    },
    [dispatch, syncShortLike]
  );

  const handleToggleSaveVideo = useCallback(
    (id: string) => {
      dispatch(toggleSaveVideo(id));
      void syncSaveVideo({ videoId: id });
    },
    [dispatch, syncSaveVideo]
  );

  const handleFollowCreator = useCallback(
    (creator: string) => {
      dispatch(toggleFollowCreator(creator));
      void syncFollowProfile({ profileId: creator });
    },
    [dispatch, syncFollowProfile]
  );

  const handleSubscribe = useCallback(
    (creator: string) => {
      dispatch(toggleSubscribe(creator));
      void syncFollowProfile({ profileId: creator });
    },
    [dispatch, syncFollowProfile]
  );

  return {
    mode,
    setMode: (next: 'shorts' | 'vision') => dispatch(setVideosMode(next)),
    shorts,
    currentShort,
    currentShortIndex,
    nextShort: () => dispatch(nextShort()),
    prevShort: () => dispatch(prevShort()),
    toggleLikeShort: handleLikeShort,
    followedCreators,
    toggleFollowCreator: handleFollowCreator,
    categories,
    visionCategories: categories,
    visionCategory,
    setVisionCategory: (cat: string) => dispatch(setVisionCategory(cat)),
    visionVideos: filteredVisionVideos,
    filteredVisionVideos,
    allVisionVideos,
    watchingVideo,
    setWatchingVideo: (video: VisionVideo | null) => dispatch(setWatchingVideo(video)),
    subscribedCreators,
    toggleSubscribe: handleSubscribe,
    savedVideos,
    toggleSaveVideo: handleToggleSaveVideo,
    autoplay,
    toggleAutoplay: () => dispatch(toggleAutoplay()),
  };
}

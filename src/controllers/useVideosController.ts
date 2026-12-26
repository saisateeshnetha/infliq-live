/**
 * @module controllers/useVideosController.ts
 * Controller hook managing Videos (Shorts & Vision) state, live API queries, and engagement actions.
 */
import { useCallback, useMemo } from 'react';
import { resolveMediaUrl } from '../lib/mediaUrl';
import {
  useGetVideosShortsQuery,
  useGetVisionVideosQuery,
  useIncrementPostViewMutation,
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
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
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

  const { data: shortsData } = useGetVideosShortsQuery(undefined, { skip: !isAuthenticated });
  const { data: visionData } = useGetVisionVideosQuery(
    visionCategory === 'All' || visionCategory === 'For you'
      ? undefined
      : { category: visionCategory },
    { skip: !isAuthenticated }
  );

  const [syncShortLike] = useSyncShortLikeMutation();
  const [syncSaveVideo] = useSyncToggleSaveVideoMutation();
  const [syncFollowProfile] = useSyncFollowProfileMutation();
  const [incrementPostView] = useIncrementPostViewMutation();

  const mergedShorts = useMemo(() => {
    const apiShorts = Array.isArray(shortsData?.shorts)
      ? (shortsData.shorts as Array<Record<string, unknown>>).map((s) => {
          const author = (s.author as Record<string, unknown> | undefined) ?? {};
          const media = Array.isArray(s.media) ? (s.media as Array<Record<string, unknown>>) : [];
          const rawMediaUrl = String(
            media[0]?.hls_url || media[0]?.cdn_url || media[0]?.cdnUrl || media[0]?.url || ''
          );
          const isVideoStream =
            String(media[0]?.type || '').startsWith('video') ||
            /\.(mp4|webm|mov|m3u8)(\?|$)/i.test(rawMediaUrl);
          return {
            id: String(s.id || ''),
            creator: String(author.name || author.username || 'Creator'),
            avatar: resolveMediaUrl(String(author.avatar || ''), true),
            verified: Boolean(author.isVerified ?? false),
            image: resolveMediaUrl(
              String(
                media[0]?.thumbnail_url ||
                  media[0]?.thumbnailUrl ||
                  media[0]?.cdn_url ||
                  media[0]?.cdnUrl ||
                  media[0]?.url ||
                  ''
              ),
              true
            ),
            streamUrl: isVideoStream ? resolveMediaUrl(rawMediaUrl) : undefined,
            discImage: resolveMediaUrl(String(author.avatar || ''), true),
            caption: String(s.caption || ''),
            hashtag: String(s.caption || '').match(/#[a-zA-Z0-9_]+/g)?.join(' ') || '#INFLIQ',
            likes: Number(s.likesCount ?? 0),
            liked: Boolean(s.viewerHasLiked ?? false),
            comments: Number(s.commentsCount ?? 0),
            reposts: Number(s.repostsCount ?? 0),
            shares: Number(s.sharesCount ?? 0),
          };
        })
      : [];
    const seen = new Set(apiShorts.map((x) => x.id));
    return [...apiShorts, ...shorts.filter((x) => !seen.has(x.id))];
  }, [shorts, shortsData]);

  const currentShort = mergedShorts[currentShortIndex] || mergedShorts[0];

  const filteredVisionVideos = useMemo(() => {
    const apiVision: VisionVideo[] = Array.isArray(visionData?.videos)
      ? (visionData.videos as Array<Record<string, unknown>>).map((v) => {
          const author = (v.author as Record<string, unknown> | undefined) ?? {};
          const media = Array.isArray(v.media) ? (v.media as Array<Record<string, unknown>>) : [];
          return {
            id: String(v.id || ''),
            title: String(v.title || v.caption || 'Vision Video'),
            creator: String(author.name || author.username || 'Creator'),
            verified: Boolean(author.isVerified ?? false),
            avatar: resolveMediaUrl(String(author.avatar || ''), true),
            thumbnail: resolveMediaUrl(
              String(
                media[0]?.thumbnail_url ||
                  media[0]?.thumbnailUrl ||
                  media[0]?.cdn_url ||
                  media[0]?.cdnUrl ||
                  media[0]?.url ||
                  ''
              ),
              true
            ),
            duration: String(v.duration || '0:00'),
            views: String(v.viewsCount ? `${v.viewsCount} views` : '0 views'),
            age: v.createdAt ? new Date(String(v.createdAt)).toLocaleDateString() : 'Just now',
            category: String(v.category || 'All'),
            description: String(v.caption || ''),
            subscribers: String(author.followersCount ? `${author.followersCount} followers` : ''),
            likes: String(v.likesCount ?? 0),
            tags: Array.isArray(v.tags) ? v.tags.map(String) : [],
            streamUrl: resolveMediaUrl(
              String(media[0]?.hls_url || media[0]?.cdn_url || media[0]?.cdnUrl || media[0]?.url || '')
            ),
          };
        })
      : [];
    const seen = new Set(apiVision.map((x) => x.id));
    const combined = [...apiVision, ...allVisionVideos.filter((x) => !seen.has(x.id))];
    if (visionCategory === 'All' || visionCategory === 'For you') return combined;
    return combined.filter((v) => v.category === visionCategory);
  }, [allVisionVideos, visionCategory, visionData]);

  const handleLikeShort = useCallback(
    (id: string) => {
      const target = mergedShorts.find((s) => s.id === id);
      dispatch(toggleLikeShort(id));
      void syncShortLike({ shortId: id, unlike: Boolean(target?.liked) });
    },
    [dispatch, mergedShorts, syncShortLike]
  );

  const handleToggleSaveVideo = useCallback(
    (id: string) => {
      const alreadySaved = Boolean(savedVideos[id]);
      dispatch(toggleSaveVideo(id));
      void syncSaveVideo({ videoId: id, unsave: alreadySaved });
    },
    [dispatch, savedVideos, syncSaveVideo]
  );

  const handleFollowCreator = useCallback(
    (creator: string) => {
      const alreadyFollowing = Boolean(followedCreators[creator]);
      dispatch(toggleFollowCreator(creator));
      void syncFollowProfile({ profileId: creator, unfollow: alreadyFollowing });
    },
    [dispatch, followedCreators, syncFollowProfile]
  );

  const handleSubscribe = useCallback(
    (creator: string) => {
      const alreadySubscribed = Boolean(subscribedCreators[creator]);
      dispatch(toggleSubscribe(creator));
      void syncFollowProfile({ profileId: creator, unfollow: alreadySubscribed });
    },
    [dispatch, subscribedCreators, syncFollowProfile]
  );

  const handleSetWatchingVideo = useCallback(
    (video: VisionVideo | null) => {
      dispatch(setWatchingVideo(video));
      if (video?.id) {
        void incrementPostView({ postId: video.id });
      }
    },
    [dispatch, incrementPostView]
  );

  return {
    mode,
    setMode: (next: 'shorts' | 'vision') => dispatch(setVideosMode(next)),
    shorts: mergedShorts,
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
    setWatchingVideo: handleSetWatchingVideo,
    subscribedCreators,
    toggleSubscribe: handleSubscribe,
    savedVideos,
    toggleSaveVideo: handleToggleSaveVideo,
    autoplay,
    toggleAutoplay: () => dispatch(toggleAutoplay()),
  };
}

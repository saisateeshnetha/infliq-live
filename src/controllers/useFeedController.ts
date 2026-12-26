/**
 * @module controllers/useFeedController.ts
 * Controller hook managing Feed state, live API hydration, side effects, and engagement actions.
 */
import { useCallback, useMemo } from 'react';
import { resolveMediaUrl } from '../lib/mediaUrl';
import {
  useGetGlobalPulseFeedQuery,
  useGetHomeFeedQuery,
  useGetIncomingRequestsQuery,
  useGetStoriesQuery,
  useRespondNotificationMutation,
  useSyncFeedCommentMutation,
  useSyncFeedLikeMutation,
  useSyncFollowProfileMutation,
} from '../services/infliqApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  acceptRequest,
  addCommentToPost,
  declineRequest,
  setActivePostModal,
  setActiveStoryIndex,
  setCommentInput,
  setMobileFeedMode,
  toggleFollowProfile,
  toggleLikePost,
} from '../store/slices/feedSlice';
import type { BuzzItem, FeedPost, FollowRequest, PopularProfile, StoryItem } from '../types';

function mapApiPost(raw: Record<string, unknown>): FeedPost {
  const authorObj = (raw.author as Record<string, unknown> | undefined) ?? {};
  const mediaList = Array.isArray(raw.media) ? (raw.media as Array<Record<string, unknown>>) : [];
  const images = mediaList
    .map((m) =>
      resolveMediaUrl(String(m.cdn_url || m.cdnUrl || m.url || m.thumbnail_url || m.thumbnailUrl || ''))
    )
    .filter(Boolean);
  const caption = String(raw.caption || '');
  const hashtags = Array.isArray(raw.hashtags)
    ? raw.hashtags.map(String)
    : caption.match(/#[a-zA-Z0-9_]+/g) || ['#INFLIQ'];

  return {
    id: String(raw.id || ''),
    authorId: String(authorObj.id || raw.author_id || raw.authorId || ''),
    author: String(authorObj.name || authorObj.username || raw.authorName || 'INFLIQ Creator'),
    verified: Boolean(authorObj.isVerified ?? authorObj.verified ?? raw.verified),
    avatar: resolveMediaUrl(String(authorObj.avatar || raw.authorAvatar || ''), true),
    timeAgo: String(
      raw.timeAgo ||
        (raw.createdAt ? new Date(String(raw.createdAt)).toLocaleDateString() : 'Just now')
    ),
    layout:
      images.length >= 5
        ? 'five-bento'
        : images.length === 4
          ? 'four-hero'
          : images.length === 3
            ? 'three-split'
            : undefined,
    images,
    caption,
    hashtags,
    likes: Number(raw.likesCount ?? raw.likes ?? 0),
    liked: Boolean(raw.viewerHasLiked ?? raw.liked),
    commentsCount: Number(raw.commentsCount ?? 0),
    reposts: Number(raw.repostsCount ?? raw.reposts ?? 0),
    shares: Number(raw.sharesCount ?? raw.shares ?? 0),
    comments: Array.isArray(raw.comments) ? (raw.comments as FeedPost['comments']) : [],
  };
}

export function useFeedController() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const authUser = useAppSelector((s) => s.auth.user);
  const {
    stories,
    posts,
    requests,
    popularProfiles,
    buzzItems,
    activeStoryIndex,
    activePostModalId,
    activeExtraPost,
    commentInput,
    mobileFeedMode,
  } = useAppSelector((s) => s.feed);

  const { data: homeFeedData } = useGetHomeFeedQuery(undefined, { skip: !isAuthenticated });
  const { data: storiesData } = useGetStoriesQuery(undefined, { skip: !isAuthenticated });
  const { data: incomingReqData } = useGetIncomingRequestsQuery(undefined, { skip: !isAuthenticated });
  const { data: globalPulseData } = useGetGlobalPulseFeedQuery(undefined, { skip: !isAuthenticated });

  const [syncFeedLike] = useSyncFeedLikeMutation();
  const [syncFeedComment] = useSyncFeedCommentMutation();
  const [syncFollowProfile] = useSyncFollowProfileMutation();
  const [respondNotification] = useRespondNotificationMutation();

  const mergedPosts = useMemo(() => {
    const apiPosts = Array.isArray(homeFeedData?.posts)
      ? (homeFeedData.posts as Array<Record<string, unknown>>).map(mapApiPost).filter((p) => p.id)
      : [];
    const seen = new Set(apiPosts.map((p) => p.id));
    return [...apiPosts, ...posts.filter((p) => !seen.has(p.id))];
  }, [homeFeedData, posts]);

  const mergedStories = useMemo(() => {
    const apiStories = Array.isArray(storiesData?.stories)
      ? (storiesData.stories as Array<Record<string, unknown>>).map((s): StoryItem => {
          const authorObj = (s.author as Record<string, unknown> | undefined) ?? {};
          const media = Array.isArray(s.media) ? (s.media as Array<Record<string, unknown>>) : [];
          return {
            id: String(s.id || ''),
            name: String(authorObj.name || authorObj.username || 'Story'),
            location: String(s.location || 'Live'),
            count: '1 New',
            time: 'Just now',
            image: resolveMediaUrl(
              String(
                media[0]?.cdn_url ||
                  media[0]?.cdnUrl ||
                  media[0]?.url ||
                  media[0]?.thumbnail_url ||
                  s.mediaUrl ||
                  s.url ||
                  ''
              ),
              true
            ),
            avatar: resolveMediaUrl(String(authorObj.avatar || ''), true),
            verified: Boolean(authorObj.isVerified ?? false),
          };
        })
      : [];
    const seen = new Set(apiStories.map((s) => s.id));
    return [...apiStories, ...stories.filter((s) => !seen.has(s.id))];
  }, [stories, storiesData]);

  const mergedRequests = useMemo(() => {
    const apiReqs = Array.isArray(incomingReqData?.requests)
      ? (incomingReqData.requests as Array<Record<string, unknown>>).map((r): FollowRequest => {
          const fromUser = (r.fromUser as Record<string, unknown> | undefined) ?? r;
          return {
            id: String(r.id || r.requestId || ''),
            name: String(fromUser.name || fromUser.username || 'User'),
            avatar: resolveMediaUrl(String(fromUser.avatar || ''), true),
            subtitle: 'Requested to follow you',
            action: 'Follow back',
          };
        })
      : [];
    const seen = new Set(apiReqs.map((r) => r.id));
    return [...apiReqs, ...requests.filter((r) => !seen.has(r.id))];
  }, [incomingReqData, requests]);

  const mergedBuzzItems = useMemo(() => {
    const pulsePosts = Array.isArray(globalPulseData?.posts)
      ? (globalPulseData.posts as Array<Record<string, unknown>>)
      : [];
    const apiBuzz: BuzzItem[] = pulsePosts
      .map((p) => {
        const media = Array.isArray(p.media) ? (p.media as Array<Record<string, unknown>>) : [];
        const img = resolveMediaUrl(
          String(
            media[0]?.cdn_url ||
              media[0]?.cdnUrl ||
              media[0]?.url ||
              media[0]?.thumbnail_url ||
              media[0]?.thumbnailUrl ||
              p.mediaUrl ||
              ''
          ),
          true
        );
        if (!img) return null;
        return {
          id: String(p.id || ''),
          image: img,
          alt: String(p.caption || 'Buzz highlight'),
        };
      })
      .filter((x): x is BuzzItem => x !== null);
    const seen = new Set(apiBuzz.map((b) => b.id));
    return [...apiBuzz, ...buzzItems.filter((b) => !seen.has(b.id))];
  }, [buzzItems, globalPulseData]);

  const mergedPopularProfiles = useMemo(() => {
    if (popularProfiles.length > 0) return popularProfiles;
    const rawList = [
      ...(Array.isArray(homeFeedData?.posts) ? homeFeedData.posts : []),
      ...(Array.isArray(globalPulseData?.posts) ? globalPulseData.posts : []),
    ] as Array<Record<string, unknown>>;
    const byId = new Map<string, PopularProfile>();
    for (const p of rawList) {
      const a = (p.author as Record<string, unknown> | undefined) ?? {};
      const id = String(a.id || p.authorId || '');
      if (!id || id === authUser?.id || byId.has(id)) continue;
      byId.set(id, {
        id,
        name: String(a.name || a.username || 'Creator'),
        avatar: resolveMediaUrl(String(a.avatar || ''), true),
        followers: String(a.followersCount ? `${a.followersCount} followers` : 'Creator'),
        following: false,
      });
    }
    return Array.from(byId.values());
  }, [authUser?.id, globalPulseData, homeFeedData, popularProfiles]);

  const activePostModal =
    activeExtraPost ??
    (activePostModalId ? mergedPosts.find((p) => p.id === activePostModalId) ?? null : null);

  const handleToggleLike = useCallback(
    (postId: string) => {
      const target = mergedPosts.find((p) => p.id === postId);
      dispatch(toggleLikePost(postId));
      void syncFeedLike({ postId, unlike: Boolean(target?.liked) });
    },
    [dispatch, mergedPosts, syncFeedLike]
  );

  const handleAddComment = useCallback(
    (postId: string) => {
      const text = commentInput.trim();
      if (!text) return;
      dispatch(
        addCommentToPost({
          postId,
          text,
          author: authUser?.name || authUser?.username || 'You',
          avatar: authUser?.avatar || '',
        })
      );
      void syncFeedComment({ postId, text });
    },
    [authUser?.avatar, authUser?.name, authUser?.username, commentInput, dispatch, syncFeedComment]
  );

  const handleToggleFollow = useCallback(
    (profileId: string) => {
      const target = mergedPopularProfiles.find((p) => p.id === profileId);
      dispatch(toggleFollowProfile(profileId));
      void syncFollowProfile({ profileId, unfollow: Boolean(target?.following) });
    },
    [dispatch, mergedPopularProfiles, syncFollowProfile]
  );

  const handleAcceptRequest = useCallback(
    (id: string) => {
      dispatch(acceptRequest(id));
      void respondNotification({ notificationId: id, accept: true });
    },
    [dispatch, respondNotification]
  );

  const handleDeclineRequest = useCallback(
    (id: string) => {
      dispatch(declineRequest(id));
      void respondNotification({ notificationId: id, accept: false });
    },
    [dispatch, respondNotification]
  );

  return {
    stories: mergedStories,
    posts: mergedPosts,
    requests: mergedRequests,
    popularProfiles: mergedPopularProfiles,
    buzzItems: mergedBuzzItems,
    activeStoryIndex,
    setActiveStoryIndex: (idx: number | null) => dispatch(setActiveStoryIndex(idx)),
    activePostModal,
    setActivePostModal: (post: FeedPost | null) => dispatch(setActivePostModal(post)),
    commentInput,
    setCommentInput: (val: string) => dispatch(setCommentInput(val)),
    mobileFeedMode,
    setMobileFeedMode: (mode: 'cards' | 'carousel') => dispatch(setMobileFeedMode(mode)),
    toggleLikePost: handleToggleLike,
    addComment: handleAddComment,
    acceptRequest: handleAcceptRequest,
    declineRequest: handleDeclineRequest,
    toggleFollowProfile: handleToggleFollow,
  };
}

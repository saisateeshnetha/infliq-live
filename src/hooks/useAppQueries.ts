/**
 * @module hooks/useAppQueries.ts
 * TanStack Query CRUD queries and mutations aligned with Infliq API v2.1.0.
 */
import { useMutation, useQuery } from '@tanstack/react-query';
import { authRestApi } from '../api/authApi';
import {
  communityRestApi,
  creationRestApi,
  exploreRestApi,
  feedRestApi,
  messagingRestApi,
  profileRestApi,
  videosRestApi,
} from '../api/modulesApi';
import { queryClient } from '../lib/queryClient';

export const QUERY_KEYS = {
  authMe: ['auth', 'me'] as const,
  feed: ['feed'] as const,
  explore: ['explore'] as const,
  videos: ['videos'] as const,
  community: ['community'] as const,
  creation: ['creation'] as const,
  messaging: ['messaging'] as const,
  notifications: ['notifications'] as const,
  profile: ['profile'] as const,
};

export function useAuthMeQuery(enabled = true) {
  return useQuery({
    queryKey: QUERY_KEYS.authMe,
    queryFn: () => authRestApi.getMe(),
    enabled,
  });
}

export function useModuleCrudQueries(enabled = true) {
  const feedPosts = useQuery({
    queryKey: QUERY_KEYS.feed,
    queryFn: async () => (await feedRestApi.getHomeFeed()).data,
    enabled,
  });
  const exploreFeed = useQuery({
    queryKey: QUERY_KEYS.explore,
    queryFn: async () => (await exploreRestApi.getExploreFeed()).data,
    enabled,
  });
  const videoShorts = useQuery({
    queryKey: QUERY_KEYS.videos,
    queryFn: async () => (await videosRestApi.listShorts()).data,
    enabled,
  });
  const communities = useQuery({
    queryKey: QUERY_KEYS.community,
    queryFn: async () => (await communityRestApi.list()).data,
    enabled,
  });
  const notifications = useQuery({
    queryKey: QUERY_KEYS.notifications,
    queryFn: async () => (await messagingRestApi.listNotifications()).data,
    enabled,
  });
  const profilePreferences = useQuery({
    queryKey: QUERY_KEYS.profile,
    queryFn: async () => (await profileRestApi.getPreferences()).data,
    enabled,
  });

  return {
    feedPosts,
    exploreFeed,
    videoShorts,
    communities,
    notifications,
    profilePreferences,
  };
}

export function useModuleRestMutations() {
  const createFeedPost = useMutation({
    mutationFn: (body: { caption: string; type?: string; mediaIds?: string[]; hashtags?: string[] }) =>
      feedRestApi.createPost(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.feed }),
  });

  const updateFeedPost = useMutation({
    mutationFn: ({ postId, caption }: { postId: string; caption: string }) =>
      feedRestApi.updatePost(postId, { caption }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.feed }),
  });

  const deleteFeedPost = useMutation({
    mutationFn: (postId: string) => feedRestApi.deletePost(postId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.feed }),
  });

  const toggleFeedLike = useMutation({
    mutationFn: (postId: string) => feedRestApi.toggleLike(postId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.feed }),
  });

  const bookEvent = useMutation({
    mutationFn: (eventId: string) => exploreRestApi.bookEvent(eventId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.explore }),
  });

  const createShort = useMutation({
    mutationFn: (body: { caption: string; mediaIds?: string[] }) =>
      videosRestApi.createShort(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.videos }),
  });

  const likeShort = useMutation({
    mutationFn: (shortId: string) => videosRestApi.likeShort(shortId),
  });

  const createCommunity = useMutation({
    mutationFn: (body: { name: string; category: string; description?: string }) =>
      communityRestApi.create(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.community }),
  });

  const joinCommunity = useMutation({
    mutationFn: (communityId: string) => communityRestApi.join(communityId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.community }),
  });

  const publishPost = useMutation({
    mutationFn: (body: { postKind: string; caption: string; location?: string; mediaId?: string }) =>
      creationRestApi.publish(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.feed }),
  });

  const updateNotificationPreferences = useMutation({
    mutationFn: (body: Record<string, boolean>) => profileRestApi.updateNotifications(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.profile }),
  });

  return {
    createFeedPost,
    updateFeedPost,
    deleteFeedPost,
    toggleFeedLike,
    bookEvent,
    createShort,
    likeShort,
    createCommunity,
    joinCommunity,
    publishPost,
    updateNotificationPreferences,
  };
}

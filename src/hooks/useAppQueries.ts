/**
 * @module hooks/useAppQueries.ts
 * TanStack Query CRUD queries and mutations with automatic cache invalidation.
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

/**
 * TanStack Query hook for fetching the authenticated user profile.
 */
export function useAuthMeQuery(enabled = true) {
  return useQuery({
    queryKey: QUERY_KEYS.authMe,
    queryFn: () => authRestApi.getMe(),
    enabled,
  });
}

/**
 * TanStack Query CRUD list hooks for all primary modules.
 */
export function useModuleCrudQueries(enabled = true) {
  const feedPosts = useQuery({
    queryKey: QUERY_KEYS.feed,
    queryFn: async () => (await feedRestApi.listPosts()).data,
    enabled,
  });
  const exploreEvents = useQuery({
    queryKey: QUERY_KEYS.explore,
    queryFn: async () => (await exploreRestApi.listEvents()).data,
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
  const drafts = useQuery({
    queryKey: QUERY_KEYS.creation,
    queryFn: async () => (await creationRestApi.listDrafts()).data,
    enabled,
  });
  const chats = useQuery({
    queryKey: QUERY_KEYS.messaging,
    queryFn: async () => (await messagingRestApi.listChats()).data,
    enabled,
  });
  const profileSettings = useQuery({
    queryKey: QUERY_KEYS.profile,
    queryFn: async () => (await profileRestApi.getSettings()).data,
    enabled,
  });

  return {
    feedPosts,
    exploreEvents,
    videoShorts,
    communities,
    drafts,
    chats,
    profileSettings,
  };
}

/**
 * TanStack Query CRUD & action mutations wrapping centralized REST modules.
 */
export function useModuleRestMutations() {
  const createFeedPost = useMutation({
    mutationFn: (body: { caption: string; mediaUrl?: string; hashtags?: string[] }) =>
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

  const createExploreEvent = useMutation({
    mutationFn: (body: { title: string; location: string; date: string }) =>
      exploreRestApi.createEvent(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.explore }),
  });

  const deleteExploreEvent = useMutation({
    mutationFn: (eventId: string) => exploreRestApi.deleteEvent(eventId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.explore }),
  });

  const bookEvent = useMutation({
    mutationFn: (eventId: string) => exploreRestApi.bookEvent(eventId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.explore }),
  });

  const createShort = useMutation({
    mutationFn: (body: { title: string; videoUrl: string; tags?: string[] }) =>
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

  const createDraft = useMutation({
    mutationFn: (body: { postKind: string; caption: string; location?: string }) =>
      creationRestApi.createDraft(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.creation }),
  });

  const sendMessage = useMutation({
    mutationFn: ({ chatId, text }: { chatId: string; text: string }) =>
      messagingRestApi.sendMessage(chatId, text),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.messaging }),
  });

  const deleteMessage = useMutation({
    mutationFn: ({ chatId, messageId }: { chatId: string; messageId: string }) =>
      messagingRestApi.deleteMessage(chatId, messageId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.messaging }),
  });

  const updateProfileSettings = useMutation({
    mutationFn: (body: Record<string, unknown>) => profileRestApi.updateSettings(body),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEYS.profile }),
  });

  return {
    createFeedPost,
    updateFeedPost,
    deleteFeedPost,
    toggleFeedLike,
    createExploreEvent,
    deleteExploreEvent,
    bookEvent,
    createShort,
    likeShort,
    createCommunity,
    joinCommunity,
    createDraft,
    sendMessage,
    deleteMessage,
    updateProfileSettings,
  };
}

/**
 * @module services/infliqApi.ts
 * RTK Query injected CRUD and action endpoints for all application modules.
 */
import { baseApi } from './baseApi';
import { API_ENDPOINTS } from '../api/endpoints';
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ResetPasswordRequest,
} from '../types';

export const infliqApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ================= AUTHENTICATION =================
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: API_ENDPOINTS.AUTH.LOGIN,
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['Auth', 'Profile'],
    }),
    register: builder.mutation<{ registered: boolean; message: string }, RegisterRequest>({
      query: (payload) => ({
        url: API_ENDPOINTS.AUTH.REGISTER,
        method: 'POST',
        body: payload,
      }),
    }),
    resetPassword: builder.mutation<{ reset: boolean; message: string }, ResetPasswordRequest>({
      query: (payload) => ({
        url: API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
        method: 'POST',
        body: payload,
      }),
    }),
    getMe: builder.query<AuthUser, void>({
      query: () => API_ENDPOINTS.AUTH.ME,
      providesTags: ['Auth'],
    }),
    logout: builder.mutation<{ loggedOut: boolean }, void>({
      query: () => ({
        url: API_ENDPOINTS.AUTH.LOGOUT,
        method: 'POST',
      }),
    }),
    refreshToken: builder.mutation<{ accessToken: string; expiresAt?: number }, { refreshToken: string }>({
      query: (body) => ({
        url: API_ENDPOINTS.AUTH.REFRESH,
        method: 'POST',
        body,
      }),
    }),

    // ================= FEED & BUZZ CRUD =================
    getFeedPosts: builder.query<unknown[], void>({
      query: () => API_ENDPOINTS.FEED.POSTS,
      providesTags: ['Feed'],
    }),
    createFeedPost: builder.mutation<unknown, { caption: string; mediaUrl?: string; hashtags?: string[] }>({
      query: (body) => ({
        url: API_ENDPOINTS.FEED.POSTS,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Feed'],
    }),
    updateFeedPost: builder.mutation<unknown, { postId: string; caption?: string; hashtags?: string[] }>({
      query: ({ postId, ...body }) => ({
        url: API_ENDPOINTS.FEED.POST_BY_ID(postId),
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Feed'],
    }),
    deleteFeedPost: builder.mutation<unknown, { postId: string }>({
      query: ({ postId }) => ({
        url: API_ENDPOINTS.FEED.POST_BY_ID(postId),
        method: 'DELETE',
      }),
      invalidatesTags: ['Feed'],
    }),
    syncFeedLike: builder.mutation<unknown, { postId: string }>({
      query: ({ postId }) => ({
        url: API_ENDPOINTS.FEED.LIKE(postId),
        method: 'POST',
      }),
      invalidatesTags: ['Feed'],
    }),
    syncFeedComment: builder.mutation<unknown, { postId: string; text: string }>({
      query: ({ postId, text }) => ({
        url: API_ENDPOINTS.FEED.COMMENTS(postId),
        method: 'POST',
        body: { text },
      }),
      invalidatesTags: ['Feed'],
    }),
    syncFollowProfile: builder.mutation<unknown, { profileId: string }>({
      query: ({ profileId }) => ({
        url: API_ENDPOINTS.FEED.FOLLOW_PROFILE(profileId),
        method: 'POST',
      }),
      invalidatesTags: ['Feed', 'Profile'],
    }),

    // ================= EXPLORE CRUD =================
    getExplorePins: builder.query<unknown[], void>({
      query: () => API_ENDPOINTS.EXPLORE.PINS,
      providesTags: ['Explore'],
    }),
    getExploreEvents: builder.query<unknown[], void>({
      query: () => API_ENDPOINTS.EXPLORE.EVENTS,
      providesTags: ['Explore'],
    }),
    createExploreEvent: builder.mutation<unknown, { title: string; location: string; date: string }>({
      query: (body) => ({
        url: API_ENDPOINTS.EXPLORE.EVENTS,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Explore'],
    }),
    updateExploreEvent: builder.mutation<unknown, { eventId: string; title?: string; location?: string; date?: string }>({
      query: ({ eventId, ...body }) => ({
        url: API_ENDPOINTS.EXPLORE.EVENT_BY_ID(eventId),
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Explore'],
    }),
    deleteExploreEvent: builder.mutation<unknown, { eventId: string }>({
      query: ({ eventId }) => ({
        url: API_ENDPOINTS.EXPLORE.EVENT_BY_ID(eventId),
        method: 'DELETE',
      }),
      invalidatesTags: ['Explore'],
    }),
    bookExploreEvent: builder.mutation<unknown, { eventId: string }>({
      query: ({ eventId }) => ({
        url: API_ENDPOINTS.EXPLORE.BOOK_EVENT(eventId),
        method: 'POST',
      }),
      invalidatesTags: ['Explore'],
    }),
    shareExplorePost: builder.mutation<unknown, { pinId: string; friendIds: string[]; note: string }>({
      query: (body) => ({
        url: API_ENDPOINTS.EXPLORE.SHARE,
        method: 'POST',
        body,
      }),
    }),

    // ================= VIDEOS (SHORTS & VISION) CRUD =================
    getVideosShorts: builder.query<unknown[], void>({
      query: () => API_ENDPOINTS.VIDEOS.SHORTS,
      providesTags: ['Videos'],
    }),
    createVideoShort: builder.mutation<unknown, { title: string; videoUrl: string; tags?: string[] }>({
      query: (body) => ({
        url: API_ENDPOINTS.VIDEOS.SHORTS,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Videos'],
    }),
    updateVideoShort: builder.mutation<unknown, { shortId: string; title?: string; tags?: string[] }>({
      query: ({ shortId, ...body }) => ({
        url: API_ENDPOINTS.VIDEOS.SHORT_BY_ID(shortId),
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Videos'],
    }),
    deleteVideoShort: builder.mutation<unknown, { shortId: string }>({
      query: ({ shortId }) => ({
        url: API_ENDPOINTS.VIDEOS.SHORT_BY_ID(shortId),
        method: 'DELETE',
      }),
      invalidatesTags: ['Videos'],
    }),
    syncShortLike: builder.mutation<unknown, { shortId: string }>({
      query: ({ shortId }) => ({
        url: API_ENDPOINTS.VIDEOS.LIKE_SHORT(shortId),
        method: 'POST',
      }),
    }),
    getVisionVideos: builder.query<unknown[], void>({
      query: () => API_ENDPOINTS.VIDEOS.VISION,
      providesTags: ['Videos'],
    }),
    syncToggleSaveVideo: builder.mutation<unknown, { videoId: string }>({
      query: ({ videoId }) => ({
        url: API_ENDPOINTS.VIDEOS.SAVE_VISION(videoId),
        method: 'POST',
      }),
    }),

    // ================= COMMUNITY CRUD =================
    getCommunities: builder.query<unknown[], void>({
      query: () => API_ENDPOINTS.COMMUNITY.LIST,
      providesTags: ['Community'],
    }),
    createCommunity: builder.mutation<unknown, { name: string; category: string; description?: string }>({
      query: (body) => ({
        url: API_ENDPOINTS.COMMUNITY.LIST,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Community'],
    }),
    updateCommunity: builder.mutation<unknown, { communityId: string; name?: string; description?: string }>({
      query: ({ communityId, ...body }) => ({
        url: API_ENDPOINTS.COMMUNITY.BY_ID(communityId),
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Community'],
    }),
    deleteCommunity: builder.mutation<unknown, { communityId: string }>({
      query: ({ communityId }) => ({
        url: API_ENDPOINTS.COMMUNITY.BY_ID(communityId),
        method: 'DELETE',
      }),
      invalidatesTags: ['Community'],
    }),
    syncJoinCommunity: builder.mutation<unknown, { communityId: string }>({
      query: ({ communityId }) => ({
        url: API_ENDPOINTS.COMMUNITY.JOIN(communityId),
        method: 'POST',
      }),
      invalidatesTags: ['Community'],
    }),
    syncBookmarkCommunity: builder.mutation<unknown, { communityId: string }>({
      query: ({ communityId }) => ({
        url: API_ENDPOINTS.COMMUNITY.BOOKMARK(communityId),
        method: 'POST',
      }),
    }),

    // ================= CREATION & GO LIVE CRUD =================
    getCreationDrafts: builder.query<unknown[], void>({
      query: () => API_ENDPOINTS.CREATION.DRAFTS,
      providesTags: ['Feed'],
    }),
    createDraft: builder.mutation<unknown, { postKind: string; caption: string; location?: string }>({
      query: (body) => ({
        url: API_ENDPOINTS.CREATION.DRAFTS,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Feed'],
    }),
    updateDraft: builder.mutation<unknown, { draftId: string; caption?: string; location?: string }>({
      query: ({ draftId, ...body }) => ({
        url: API_ENDPOINTS.CREATION.DRAFT_BY_ID(draftId),
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Feed'],
    }),
    deleteDraft: builder.mutation<unknown, { draftId: string }>({
      query: ({ draftId }) => ({
        url: API_ENDPOINTS.CREATION.DRAFT_BY_ID(draftId),
        method: 'DELETE',
      }),
      invalidatesTags: ['Feed'],
    }),
    publishStudioPost: builder.mutation<
      unknown,
      { postKind: string; caption: string; location: string; mediaId: string }
    >({
      query: (body) => ({
        url: API_ENDPOINTS.CREATION.PUBLISH,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Feed'],
    }),
    sendLiveChatMessage: builder.mutation<unknown, { text: string }>({
      query: (body) => ({
        url: API_ENDPOINTS.CREATION.LIVE_MESSAGE,
        method: 'POST',
        body,
      }),
    }),

    // ================= MESSAGING & NOTIFICATIONS CRUD =================
    getChats: builder.query<unknown[], void>({
      query: () => API_ENDPOINTS.MESSAGING.CHATS,
      providesTags: ['Messaging'],
    }),
    createChat: builder.mutation<unknown, { participantIds: string[]; title?: string }>({
      query: (body) => ({
        url: API_ENDPOINTS.MESSAGING.CHATS,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Messaging'],
    }),
    updateChat: builder.mutation<unknown, { chatId: string; title?: string; muted?: boolean }>({
      query: ({ chatId, ...body }) => ({
        url: API_ENDPOINTS.MESSAGING.CHAT_BY_ID(chatId),
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Messaging'],
    }),
    deleteChat: builder.mutation<unknown, { chatId: string }>({
      query: ({ chatId }) => ({
        url: API_ENDPOINTS.MESSAGING.CHAT_BY_ID(chatId),
        method: 'DELETE',
      }),
      invalidatesTags: ['Messaging'],
    }),
    sendChatMessage: builder.mutation<unknown, { chatId: string; text: string }>({
      query: ({ chatId, text }) => ({
        url: API_ENDPOINTS.MESSAGING.SEND_MESSAGE(chatId),
        method: 'POST',
        body: { text },
      }),
      invalidatesTags: ['Messaging'],
    }),
    updateChatMessage: builder.mutation<unknown, { chatId: string; messageId: string; text: string }>({
      query: ({ chatId, messageId, text }) => ({
        url: API_ENDPOINTS.MESSAGING.MESSAGE_BY_ID(chatId, messageId),
        method: 'PATCH',
        body: { text },
      }),
      invalidatesTags: ['Messaging'],
    }),
    deleteChatMessage: builder.mutation<unknown, { chatId: string; messageId: string }>({
      query: ({ chatId, messageId }) => ({
        url: API_ENDPOINTS.MESSAGING.MESSAGE_BY_ID(chatId, messageId),
        method: 'DELETE',
      }),
      invalidatesTags: ['Messaging'],
    }),
    getNotifications: builder.query<unknown[], void>({
      query: () => API_ENDPOINTS.MESSAGING.NOTIFICATIONS,
      providesTags: ['Notifications'],
    }),
    respondNotification: builder.mutation<unknown, { notificationId: string; accept: boolean }>({
      query: ({ notificationId, accept }) => ({
        url: API_ENDPOINTS.MESSAGING.RESPOND_NOTIFICATION(notificationId),
        method: 'POST',
        body: { accept },
      }),
      invalidatesTags: ['Notifications'],
    }),
    deleteNotification: builder.mutation<unknown, { notificationId: string }>({
      query: ({ notificationId }) => ({
        url: API_ENDPOINTS.MESSAGING.NOTIFICATION_BY_ID(notificationId),
        method: 'DELETE',
      }),
      invalidatesTags: ['Notifications'],
    }),

    // ================= PROFILE & SETTINGS CRUD =================
    getProfileSettings: builder.query<Record<string, unknown>, void>({
      query: () => API_ENDPOINTS.PROFILE.SETTINGS,
      providesTags: ['Profile'],
    }),
    updateProfileSettings: builder.mutation<unknown, Record<string, unknown>>({
      query: (body) => ({
        url: API_ENDPOINTS.PROFILE.SETTINGS,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Profile'],
    }),
    deleteProfileAccount: builder.mutation<unknown, void>({
      query: () => ({
        url: API_ENDPOINTS.PROFILE.ME,
        method: 'DELETE',
      }),
      invalidatesTags: ['Profile', 'Auth'],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useResetPasswordMutation,
  useGetMeQuery,
  useLogoutMutation,
  useRefreshTokenMutation,
  useGetFeedPostsQuery,
  useCreateFeedPostMutation,
  useUpdateFeedPostMutation,
  useDeleteFeedPostMutation,
  useSyncFeedLikeMutation,
  useSyncFeedCommentMutation,
  useSyncFollowProfileMutation,
  useGetExplorePinsQuery,
  useGetExploreEventsQuery,
  useCreateExploreEventMutation,
  useUpdateExploreEventMutation,
  useDeleteExploreEventMutation,
  useBookExploreEventMutation,
  useShareExplorePostMutation,
  useGetVideosShortsQuery,
  useCreateVideoShortMutation,
  useUpdateVideoShortMutation,
  useDeleteVideoShortMutation,
  useSyncShortLikeMutation,
  useGetVisionVideosQuery,
  useSyncToggleSaveVideoMutation,
  useGetCommunitiesQuery,
  useCreateCommunityMutation,
  useUpdateCommunityMutation,
  useDeleteCommunityMutation,
  useSyncJoinCommunityMutation,
  useSyncBookmarkCommunityMutation,
  useGetCreationDraftsQuery,
  useCreateDraftMutation,
  useUpdateDraftMutation,
  useDeleteDraftMutation,
  usePublishStudioPostMutation,
  useSendLiveChatMessageMutation,
  useGetChatsQuery,
  useCreateChatMutation,
  useUpdateChatMutation,
  useDeleteChatMutation,
  useSendChatMessageMutation,
  useUpdateChatMessageMutation,
  useDeleteChatMessageMutation,
  useGetNotificationsQuery,
  useRespondNotificationMutation,
  useDeleteNotificationMutation,
  useGetProfileSettingsQuery,
  useUpdateProfileSettingsMutation,
  useDeleteProfileAccountMutation,
} = infliqApi;

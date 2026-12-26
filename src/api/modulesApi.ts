/**
 * @module api/modulesApi.ts
 * Typed REST CRUD and action clients aligned with Infliq API v2.1.0.
 */
import { httpClient } from '../lib/httpClient';
import { API_ENDPOINTS } from './endpoints';

export interface CrudPayload {
  id?: string;
  [key: string]: unknown;
}

export const feedRestApi = {
  listPosts: (params?: { type?: string; feedChannel?: string; communityId?: string; authorId?: string; category?: string }) =>
    httpClient.get(API_ENDPOINTS.POSTS.BASE, { params }),
  getHomeFeed: () => httpClient.get(API_ENDPOINTS.FEED.HOME),
  getVerifiedFeed: () => httpClient.get(API_ENDPOINTS.FEED.VERIFIED),
  getGlobalPulseFeed: () => httpClient.get(API_ENDPOINTS.FEED.GLOBAL_PULSE),
  getGhostNotesFeed: () => httpClient.get(API_ENDPOINTS.FEED.GHOST_NOTES),
  getPost: (postId: string) => httpClient.get(API_ENDPOINTS.POSTS.BY_ID(postId)),
  createPost: (body: { type?: string; caption: string; visibility?: string; mediaIds?: string[]; hashtags?: string[] }) =>
    httpClient.post(API_ENDPOINTS.POSTS.BASE, body),
  updatePost: (postId: string, body: { caption?: string; archived?: boolean; hashtags?: string[] }) =>
    httpClient.patch(API_ENDPOINTS.POSTS.BY_ID(postId), body),
  deletePost: (postId: string) => httpClient.delete(API_ENDPOINTS.POSTS.BY_ID(postId)),
  incrementView: (postId: string) => httpClient.post(API_ENDPOINTS.POSTS.VIEW(postId)),
  toggleLike: (postId: string, liked?: boolean) =>
    liked
      ? httpClient.delete(API_ENDPOINTS.ENGAGEMENT.LIKE(postId))
      : httpClient.post(API_ENDPOINTS.ENGAGEMENT.LIKE(postId)),
  reactPost: (postId: string, reaction: 'like' | 'love' | 'fire' | 'laugh' | 'clap' | 'wow') =>
    httpClient.post(API_ENDPOINTS.ENGAGEMENT.REACT(postId), { reaction }),
  savePost: (postId: string, saved?: boolean) =>
    saved
      ? httpClient.delete(API_ENDPOINTS.ENGAGEMENT.SAVE(postId))
      : httpClient.post(API_ENDPOINTS.ENGAGEMENT.SAVE(postId)),
  listSaved: () => httpClient.get(API_ENDPOINTS.ENGAGEMENT.SAVED),
  listArchived: () => httpClient.get(API_ENDPOINTS.POSTS.ARCHIVED),
  listComments: (postId: string, params?: { sort?: 'top' | 'newest'; parentId?: string }) =>
    httpClient.get(API_ENDPOINTS.ENGAGEMENT.COMMENTS(postId), { params }),
  addComment: (postId: string, text: string, parentId?: string) =>
    httpClient.post(API_ENDPOINTS.ENGAGEMENT.COMMENTS(postId), { text, parentId }),
  likeComment: (commentId: string, liked?: boolean) =>
    liked
      ? httpClient.delete(API_ENDPOINTS.ENGAGEMENT.COMMENT_LIKE(commentId))
      : httpClient.post(API_ENDPOINTS.ENGAGEMENT.COMMENT_LIKE(commentId)),
  listStories: () => httpClient.get(API_ENDPOINTS.POSTS.STORIES),
  createStory: (body: { mediaIds?: string[]; caption?: string }) =>
    httpClient.post(API_ENDPOINTS.POSTS.BASE, { type: 'story', ...body }),
  deleteStory: (storyId: string) => httpClient.delete(API_ENDPOINTS.POSTS.BY_ID(storyId)),
  followProfile: (profileId: string, following?: boolean) =>
    following
      ? httpClient.delete(API_ENDPOINTS.SOCIAL.FOLLOW(profileId))
      : httpClient.post(API_ENDPOINTS.SOCIAL.FOLLOW(profileId)),
};

export const exploreRestApi = {
  getExploreFeed: (params?: { tab?: 'all' | 'verified' | 'ghost_note'; category?: string }) =>
    httpClient.get(API_ENDPOINTS.FEED.EXPLORE, { params }),
  listPins: () => httpClient.get(API_ENDPOINTS.FEED.EXPLORE),
  listEvents: () => httpClient.get(API_ENDPOINTS.FEED.GLOBAL_PULSE),
  bookEvent: (eventId: string) =>
    httpClient.post(API_ENDPOINTS.ENGAGEMENT.SAVE(eventId)),
  sharePost: (body: { pinId: string; friendIds?: string[]; note?: string; channel?: string }) =>
    httpClient.post(API_ENDPOINTS.ENGAGEMENT.SHARE(body.pinId), {
      channel: body.channel || 'in_app',
      recipientIds: body.friendIds,
      note: body.note,
    }),
};

export const videosRestApi = {
  listShorts: () => httpClient.get(API_ENDPOINTS.FEED.SHORTS),
  getShort: (shortId: string) => httpClient.get(API_ENDPOINTS.POSTS.BY_ID(shortId)),
  createShort: (body: { caption: string; mediaIds?: string[] }) =>
    httpClient.post(API_ENDPOINTS.POSTS.BASE, { type: 'short', ...body }),
  likeShort: (shortId: string, liked?: boolean) =>
    liked
      ? httpClient.delete(API_ENDPOINTS.ENGAGEMENT.LIKE(shortId))
      : httpClient.post(API_ENDPOINTS.ENGAGEMENT.LIKE(shortId)),
  listVisionVideos: (category?: string) =>
    httpClient.get(API_ENDPOINTS.FEED.VISION, { params: category ? { category } : undefined }),
  getVisionVideo: (videoId: string) => httpClient.get(API_ENDPOINTS.POSTS.BY_ID(videoId)),
  saveVisionVideo: (videoId: string, saved?: boolean) =>
    saved
      ? httpClient.delete(API_ENDPOINTS.ENGAGEMENT.SAVE(videoId))
      : httpClient.post(API_ENDPOINTS.ENGAGEMENT.SAVE(videoId)),
};

export const communityRestApi = {
  list: () => httpClient.get(API_ENDPOINTS.COMMUNITY.LIST),
  listMine: () => httpClient.get(API_ENDPOINTS.COMMUNITY.MINE),
  getById: (communityId: string) => httpClient.get(API_ENDPOINTS.COMMUNITY.BY_ID(communityId)),
  create: (body: { name: string; category: string; description?: string }) =>
    httpClient.post(API_ENDPOINTS.COMMUNITY.LIST, body),
  join: (communityId: string) => httpClient.post(API_ENDPOINTS.COMMUNITY.JOIN(communityId)),
  leave: (communityId: string) => httpClient.delete(API_ENDPOINTS.COMMUNITY.LEAVE(communityId)),
  members: (communityId: string) => httpClient.get(API_ENDPOINTS.COMMUNITY.MEMBERS(communityId)),
  listPosts: (communityId: string) =>
    httpClient.get(API_ENDPOINTS.POSTS.BASE, { params: { communityId } }),
  createPost: (communityId: string, body: { caption: string; type?: string; mediaIds?: string[] }) =>
    httpClient.post(API_ENDPOINTS.POSTS.BASE, { communityId, ...body }),
};

export const creationRestApi = {
  presignMedia: (body: { kind: 'image' | 'video'; mimeType: string; sizeBytes: number }) =>
    httpClient.post(API_ENDPOINTS.MEDIA.PRESIGN, body),
  completeMedia: (mediaId: string) => httpClient.post(API_ENDPOINTS.MEDIA.COMPLETE(mediaId)),
  getMediaStatus: (mediaId: string) => httpClient.get(API_ENDPOINTS.MEDIA.STATUS(mediaId)),
  publish: (body: { postKind: string; caption: string; location?: string; mediaId?: string; mediaIds?: string[] }) => {
    const typeMap: Record<string, string> = {
      post: 'post',
      short: 'short',
      story: 'story',
      vision: 'vision',
      'ghost-note': 'ghost_note',
      'verified-voice': 'verified_voice',
    };
    return httpClient.post(API_ENDPOINTS.POSTS.BASE, {
      type: typeMap[body.postKind] || 'post',
      caption: body.caption,
      visibility: 'public',
      mediaIds: body.mediaIds ?? (body.mediaId ? [body.mediaId] : []),
    });
  },
};

export const messagingRestApi = {
  listNotifications: () => httpClient.get(API_ENDPOINTS.SOCIAL.REQUESTS_INCOMING),
  listActivity: () => httpClient.get(API_ENDPOINTS.ENGAGEMENT.ACTIVITY),
  respondNotification: (requestId: string, accept: boolean) =>
    accept
      ? httpClient.post(API_ENDPOINTS.SOCIAL.REQUEST_ACCEPT(requestId))
      : httpClient.post(API_ENDPOINTS.SOCIAL.REQUEST_REJECT(requestId)),
};

export const profileRestApi = {
  getMe: () => httpClient.get(API_ENDPOINTS.USERS.ME),
  updateMe: (body: { name?: string; username?: string; email?: string; phone?: string; location?: string; bio?: string; avatar?: string }) =>
    httpClient.patch(API_ENDPOINTS.USERS.ME, body),
  getPublicUser: (id: string) => httpClient.get(API_ENDPOINTS.USERS.BY_ID(id)),
  getStats: (userId: string) => httpClient.get(API_ENDPOINTS.SOCIAL.STATS(userId)),
  getFollowers: (userId: string) => httpClient.get(API_ENDPOINTS.SOCIAL.FOLLOWERS(userId)),
  getFollowing: (userId: string) => httpClient.get(API_ENDPOINTS.SOCIAL.FOLLOWING(userId)),
  getPreferences: () => httpClient.get(API_ENDPOINTS.USERS.PREFERENCES),
  updateNotifications: (body: Record<string, boolean>) =>
    httpClient.patch(API_ENDPOINTS.USERS.PREFERENCES_NOTIFICATIONS, body),
  updateLanguage: (appLanguage: string) =>
    httpClient.patch(API_ENDPOINTS.USERS.PREFERENCES_LANGUAGE, { appLanguage }),
  updateAccessibility: (body: Record<string, boolean>) =>
    httpClient.patch(API_ENDPOINTS.USERS.PREFERENCES_ACCESSIBILITY, body),
  getSecurity: () => httpClient.get(API_ENDPOINTS.USERS.SECURITY),
  updateSecurity: (body: { twoFactorEnabled?: boolean; loginAlertsEnabled?: boolean }) =>
    httpClient.patch(API_ENDPOINTS.USERS.SECURITY, body),
  changePassword: (body: { currentPassword: string; newPassword: string }) =>
    httpClient.post(API_ENDPOINTS.AUTH.CHANGE_PASSWORD, body),
  listSessions: () => httpClient.get(API_ENDPOINTS.AUTH.SESSIONS),
  revokeAllOtherSessions: () => httpClient.delete(API_ENDPOINTS.AUTH.SESSIONS),
  revokeSession: (sessionId: string) =>
    httpClient.delete(API_ENDPOINTS.AUTH.SESSION_BY_ID(sessionId)),
  getPrivacy: () => httpClient.get(API_ENDPOINTS.SOCIAL.PRIVACY),
  updatePrivacy: (body: Record<string, unknown>) =>
    httpClient.patch(API_ENDPOINTS.SOCIAL.PRIVACY, body),
  getBlocked: () => httpClient.get(API_ENDPOINTS.SOCIAL.BLOCKED),
  getMuted: () => httpClient.get(API_ENDPOINTS.SOCIAL.MUTED),
  getVerificationRequest: () => httpClient.get(API_ENDPOINTS.USERS.VERIFICATION_REQUEST),
  submitVerificationRequest: (body: Record<string, unknown>) =>
    httpClient.post(API_ENDPOINTS.USERS.VERIFICATION_REQUEST, body),
  updateAccountType: (accountType: 'personal' | 'creator' | 'business') =>
    httpClient.patch(API_ENDPOINTS.USERS.ACCOUNT_TYPE, { accountType }),
  requestDataExport: () => httpClient.post(API_ENDPOINTS.USERS.DATA_EXPORT),
  listDataExports: () => httpClient.get(API_ENDPOINTS.USERS.DATA_EXPORT),
  deactivateAccount: (body?: { reason?: string; password?: string }) =>
    httpClient.post(API_ENDPOINTS.USERS.DEACTIVATE, body),
  deleteAccountRequest: (body?: { reason?: string; password?: string }) =>
    httpClient.post(API_ENDPOINTS.USERS.DELETE_REQUEST, body),
};

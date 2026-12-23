/**
 * @module api/modulesApi.ts
 * Typed REST CRUD and action clients for Feed, Explore, Videos, Community, Creation, Messaging, and Profile.
 */
import { httpClient } from '../lib/httpClient';
import { API_ENDPOINTS } from './endpoints';

export interface CrudPayload {
  id?: string;
  [key: string]: unknown;
}

export const feedRestApi = {
  listPosts: () => httpClient.get(API_ENDPOINTS.FEED.POSTS),
  getPost: (postId: string) => httpClient.get(API_ENDPOINTS.FEED.POST_BY_ID(postId)),
  createPost: (body: { caption: string; mediaUrl?: string; hashtags?: string[] }) =>
    httpClient.post(API_ENDPOINTS.FEED.POSTS, body),
  updatePost: (postId: string, body: { caption?: string; hashtags?: string[] }) =>
    httpClient.patch(API_ENDPOINTS.FEED.POST_BY_ID(postId), body),
  deletePost: (postId: string) => httpClient.delete(API_ENDPOINTS.FEED.POST_BY_ID(postId)),
  toggleLike: (postId: string) => httpClient.post(API_ENDPOINTS.FEED.LIKE(postId)),
  addComment: (postId: string, text: string) =>
    httpClient.post(API_ENDPOINTS.FEED.COMMENTS(postId), { text }),
  deleteComment: (postId: string, commentId: string) =>
    httpClient.delete(API_ENDPOINTS.FEED.COMMENT_BY_ID(postId, commentId)),
  listStories: () => httpClient.get(API_ENDPOINTS.FEED.STORIES),
  createStory: (body: { mediaUrl: string; caption?: string }) =>
    httpClient.post(API_ENDPOINTS.FEED.STORIES, body),
  deleteStory: (storyId: string) => httpClient.delete(API_ENDPOINTS.FEED.STORY_BY_ID(storyId)),
  followProfile: (profileId: string) =>
    httpClient.post(API_ENDPOINTS.FEED.FOLLOW_PROFILE(profileId)),
};

export const exploreRestApi = {
  listPins: () => httpClient.get(API_ENDPOINTS.EXPLORE.PINS),
  createPin: (body: { title: string; description?: string; lat: number; lng: number }) =>
    httpClient.post(API_ENDPOINTS.EXPLORE.PINS, body),
  updatePin: (pinId: string, body: { title?: string; description?: string }) =>
    httpClient.patch(API_ENDPOINTS.EXPLORE.PIN_BY_ID(pinId), body),
  deletePin: (pinId: string) => httpClient.delete(API_ENDPOINTS.EXPLORE.PIN_BY_ID(pinId)),
  listEvents: () => httpClient.get(API_ENDPOINTS.EXPLORE.EVENTS),
  getEvent: (eventId: string) => httpClient.get(API_ENDPOINTS.EXPLORE.EVENT_BY_ID(eventId)),
  createEvent: (body: { title: string; location: string; date: string }) =>
    httpClient.post(API_ENDPOINTS.EXPLORE.EVENTS, body),
  updateEvent: (eventId: string, body: { title?: string; location?: string; date?: string }) =>
    httpClient.patch(API_ENDPOINTS.EXPLORE.EVENT_BY_ID(eventId), body),
  deleteEvent: (eventId: string) => httpClient.delete(API_ENDPOINTS.EXPLORE.EVENT_BY_ID(eventId)),
  bookEvent: (eventId: string) => httpClient.post(API_ENDPOINTS.EXPLORE.BOOK_EVENT(eventId)),
  sharePost: (body: { pinId: string; friendIds: string[]; note: string }) =>
    httpClient.post(API_ENDPOINTS.EXPLORE.SHARE, body),
};

export const videosRestApi = {
  listShorts: () => httpClient.get(API_ENDPOINTS.VIDEOS.SHORTS),
  getShort: (shortId: string) => httpClient.get(API_ENDPOINTS.VIDEOS.SHORT_BY_ID(shortId)),
  createShort: (body: { title: string; videoUrl: string; tags?: string[] }) =>
    httpClient.post(API_ENDPOINTS.VIDEOS.SHORTS, body),
  updateShort: (shortId: string, body: { title?: string; tags?: string[] }) =>
    httpClient.patch(API_ENDPOINTS.VIDEOS.SHORT_BY_ID(shortId), body),
  deleteShort: (shortId: string) => httpClient.delete(API_ENDPOINTS.VIDEOS.SHORT_BY_ID(shortId)),
  likeShort: (shortId: string) => httpClient.post(API_ENDPOINTS.VIDEOS.LIKE_SHORT(shortId)),
  listVisionVideos: () => httpClient.get(API_ENDPOINTS.VIDEOS.VISION),
  getVisionVideo: (videoId: string) => httpClient.get(API_ENDPOINTS.VIDEOS.VISION_BY_ID(videoId)),
  createVisionVideo: (body: { title: string; streamUrl: string; category?: string }) =>
    httpClient.post(API_ENDPOINTS.VIDEOS.VISION, body),
  updateVisionVideo: (videoId: string, body: { title?: string; category?: string }) =>
    httpClient.patch(API_ENDPOINTS.VIDEOS.VISION_BY_ID(videoId), body),
  deleteVisionVideo: (videoId: string) =>
    httpClient.delete(API_ENDPOINTS.VIDEOS.VISION_BY_ID(videoId)),
  saveVisionVideo: (videoId: string) => httpClient.post(API_ENDPOINTS.VIDEOS.SAVE_VISION(videoId)),
};

export const communityRestApi = {
  list: () => httpClient.get(API_ENDPOINTS.COMMUNITY.LIST),
  getById: (communityId: string) => httpClient.get(API_ENDPOINTS.COMMUNITY.BY_ID(communityId)),
  create: (body: { name: string; category: string; description?: string }) =>
    httpClient.post(API_ENDPOINTS.COMMUNITY.LIST, body),
  update: (communityId: string, body: { name?: string; description?: string }) =>
    httpClient.patch(API_ENDPOINTS.COMMUNITY.BY_ID(communityId), body),
  remove: (communityId: string) => httpClient.delete(API_ENDPOINTS.COMMUNITY.BY_ID(communityId)),
  join: (communityId: string) => httpClient.post(API_ENDPOINTS.COMMUNITY.JOIN(communityId)),
  bookmark: (communityId: string) => httpClient.post(API_ENDPOINTS.COMMUNITY.BOOKMARK(communityId)),
  listPosts: (communityId: string) => httpClient.get(API_ENDPOINTS.COMMUNITY.POSTS(communityId)),
  createPost: (communityId: string, body: { title: string; content: string }) =>
    httpClient.post(API_ENDPOINTS.COMMUNITY.POSTS(communityId), body),
  updatePost: (communityId: string, postId: string, body: { title?: string; content?: string }) =>
    httpClient.patch(API_ENDPOINTS.COMMUNITY.POST_BY_ID(communityId, postId), body),
  deletePost: (communityId: string, postId: string) =>
    httpClient.delete(API_ENDPOINTS.COMMUNITY.POST_BY_ID(communityId, postId)),
};

export const creationRestApi = {
  listDrafts: () => httpClient.get(API_ENDPOINTS.CREATION.DRAFTS),
  getDraft: (draftId: string) => httpClient.get(API_ENDPOINTS.CREATION.DRAFT_BY_ID(draftId)),
  createDraft: (body: { postKind: string; caption: string; location?: string }) =>
    httpClient.post(API_ENDPOINTS.CREATION.DRAFTS, body),
  updateDraft: (draftId: string, body: { caption?: string; location?: string }) =>
    httpClient.patch(API_ENDPOINTS.CREATION.DRAFT_BY_ID(draftId), body),
  deleteDraft: (draftId: string) => httpClient.delete(API_ENDPOINTS.CREATION.DRAFT_BY_ID(draftId)),
  publish: (body: { postKind: string; caption: string; location: string; mediaId: string }) =>
    httpClient.post(API_ENDPOINTS.CREATION.PUBLISH, body),
  listLiveStreams: () => httpClient.get(API_ENDPOINTS.CREATION.LIVE_STREAMS),
  createLiveStream: (body: { title: string; category?: string }) =>
    httpClient.post(API_ENDPOINTS.CREATION.LIVE_STREAMS, body),
  updateLiveStream: (streamId: string, body: { title?: string; status?: 'live' | 'ended' }) =>
    httpClient.patch(API_ENDPOINTS.CREATION.LIVE_STREAM_BY_ID(streamId), body),
  deleteLiveStream: (streamId: string) =>
    httpClient.delete(API_ENDPOINTS.CREATION.LIVE_STREAM_BY_ID(streamId)),
  sendLiveMessage: (text: string) => httpClient.post(API_ENDPOINTS.CREATION.LIVE_MESSAGE, { text }),
};

export const messagingRestApi = {
  listChats: () => httpClient.get(API_ENDPOINTS.MESSAGING.CHATS),
  getChat: (chatId: string) => httpClient.get(API_ENDPOINTS.MESSAGING.CHAT_BY_ID(chatId)),
  createChat: (body: { participantIds: string[]; title?: string }) =>
    httpClient.post(API_ENDPOINTS.MESSAGING.CHATS, body),
  updateChat: (chatId: string, body: { title?: string; muted?: boolean }) =>
    httpClient.patch(API_ENDPOINTS.MESSAGING.CHAT_BY_ID(chatId), body),
  deleteChat: (chatId: string) => httpClient.delete(API_ENDPOINTS.MESSAGING.CHAT_BY_ID(chatId)),
  listMessages: (chatId: string) => httpClient.get(API_ENDPOINTS.MESSAGING.MESSAGES(chatId)),
  sendMessage: (chatId: string, text: string) =>
    httpClient.post(API_ENDPOINTS.MESSAGING.SEND_MESSAGE(chatId), { text }),
  updateMessage: (chatId: string, messageId: string, text: string) =>
    httpClient.patch(API_ENDPOINTS.MESSAGING.MESSAGE_BY_ID(chatId, messageId), { text }),
  deleteMessage: (chatId: string, messageId: string) =>
    httpClient.delete(API_ENDPOINTS.MESSAGING.MESSAGE_BY_ID(chatId, messageId)),
  listNotifications: () => httpClient.get(API_ENDPOINTS.MESSAGING.NOTIFICATIONS),
  respondNotification: (id: string, accept: boolean) =>
    httpClient.post(API_ENDPOINTS.MESSAGING.RESPOND_NOTIFICATION(id), { accept }),
  deleteNotification: (id: string) => httpClient.delete(API_ENDPOINTS.MESSAGING.NOTIFICATION_BY_ID(id)),
};

export const profileRestApi = {
  getMe: () => httpClient.get(API_ENDPOINTS.PROFILE.ME),
  updateMe: (body: { name?: string; bio?: string; avatar?: string }) =>
    httpClient.patch(API_ENDPOINTS.PROFILE.ME, body),
  deleteMe: () => httpClient.delete(API_ENDPOINTS.PROFILE.ME),
  getSettings: () => httpClient.get(API_ENDPOINTS.PROFILE.SETTINGS),
  updateSettings: (body: Record<string, unknown>) =>
    httpClient.patch(API_ENDPOINTS.PROFILE.SETTINGS, body),
  listSessions: () => httpClient.get(API_ENDPOINTS.PROFILE.SESSIONS),
  revokeSession: (sessionId: string) =>
    httpClient.delete(API_ENDPOINTS.PROFILE.SESSION_BY_ID(sessionId)),
};

/**
 * @module api/endpoints.ts
 * Centralized REST endpoint definitions and path builders across all application modules.
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    FORGOT_PASSWORD: '/auth/forgot-password',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
    LOGOUT: '/auth/logout',
  },
  FEED: {
    POSTS: '/feed/posts',
    POST_BY_ID: (postId: string) => `/feed/posts/${postId}`,
    LIKE: (postId: string) => `/feed/posts/${postId}/like`,
    COMMENTS: (postId: string) => `/feed/posts/${postId}/comments`,
    COMMENT_BY_ID: (postId: string, commentId: string) =>
      `/feed/posts/${postId}/comments/${commentId}`,
    STORIES: '/feed/stories',
    STORY_BY_ID: (storyId: string) => `/feed/stories/${storyId}`,
    FOLLOW_PROFILE: (profileId: string) => `/feed/profiles/${profileId}/follow`,
  },
  EXPLORE: {
    PINS: '/explore/pins',
    PIN_BY_ID: (pinId: string) => `/explore/pins/${pinId}`,
    EVENTS: '/explore/events',
    EVENT_BY_ID: (eventId: string) => `/explore/events/${eventId}`,
    BOOK_EVENT: (eventId: string) => `/explore/events/${eventId}/book`,
    SHARE: '/explore/share',
  },
  VIDEOS: {
    SHORTS: '/videos/shorts',
    SHORT_BY_ID: (shortId: string) => `/videos/shorts/${shortId}`,
    LIKE_SHORT: (shortId: string) => `/videos/shorts/${shortId}/like`,
    VISION: '/videos/vision',
    VISION_BY_ID: (videoId: string) => `/videos/vision/${videoId}`,
    SAVE_VISION: (videoId: string) => `/videos/vision/${videoId}/save`,
  },
  COMMUNITY: {
    LIST: '/community/list',
    BY_ID: (communityId: string) => `/community/${communityId}`,
    JOIN: (communityId: string) => `/community/${communityId}/join`,
    BOOKMARK: (communityId: string) => `/community/${communityId}/bookmark`,
    POSTS: (communityId: string) => `/community/${communityId}/posts`,
    POST_BY_ID: (communityId: string, postId: string) =>
      `/community/${communityId}/posts/${postId}`,
  },
  CREATION: {
    DRAFTS: '/creation/drafts',
    DRAFT_BY_ID: (draftId: string) => `/creation/drafts/${draftId}`,
    PUBLISH: '/creation/publish',
    LIVE_STREAMS: '/creation/live/streams',
    LIVE_STREAM_BY_ID: (streamId: string) => `/creation/live/streams/${streamId}`,
    LIVE_MESSAGE: '/creation/live/message',
    PRESIGN_UPLOAD: '/media/presign-upload',
  },
  MESSAGING: {
    CHATS: '/messaging/chats',
    CHAT_BY_ID: (chatId: string) => `/messaging/chats/${chatId}`,
    MESSAGES: (chatId: string) => `/messaging/chats/${chatId}/messages`,
    SEND_MESSAGE: (chatId: string) => `/messaging/chats/${chatId}/messages`,
    MESSAGE_BY_ID: (chatId: string, messageId: string) =>
      `/messaging/chats/${chatId}/messages/${messageId}`,
    NOTIFICATIONS: '/notifications',
    NOTIFICATION_BY_ID: (id: string) => `/notifications/${id}`,
    RESPOND_NOTIFICATION: (id: string) => `/notifications/${id}/respond`,
  },
  PROFILE: {
    ME: '/profile/me',
    SETTINGS: '/profile/settings',
    SESSIONS: '/profile/sessions',
    SESSION_BY_ID: (sessionId: string) => `/profile/sessions/${sessionId}`,
  },
} as const;

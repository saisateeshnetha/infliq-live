/**
 * @module controllers/useFeedController.ts
 * Controller hook managing Feed state, side effects, and API actions.
 */
import { useCallback } from 'react';
import {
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
import type { FeedPost } from '../types';

export function useFeedController() {
  const dispatch = useAppDispatch();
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

  const [syncFeedLike] = useSyncFeedLikeMutation();
  const [syncFeedComment] = useSyncFeedCommentMutation();
  const [syncFollowProfile] = useSyncFollowProfileMutation();
  const [respondNotification] = useRespondNotificationMutation();

  const activePostModal =
    activeExtraPost ??
    (activePostModalId ? posts.find((p) => p.id === activePostModalId) ?? null : null);

  const handleToggleLike = useCallback(
    (postId: string) => {
      dispatch(toggleLikePost(postId));
      void syncFeedLike({ postId });
    },
    [dispatch, syncFeedLike]
  );

  const handleAddComment = useCallback(
    (postId: string) => {
      const text = commentInput.trim();
      if (!text) return;
      dispatch(addCommentToPost({ postId, text }));
      void syncFeedComment({ postId, text });
    },
    [commentInput, dispatch, syncFeedComment]
  );

  const handleToggleFollow = useCallback(
    (profileId: string) => {
      dispatch(toggleFollowProfile(profileId));
      void syncFollowProfile({ profileId });
    },
    [dispatch, syncFollowProfile]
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
    stories,
    posts,
    requests,
    popularProfiles,
    buzzItems,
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

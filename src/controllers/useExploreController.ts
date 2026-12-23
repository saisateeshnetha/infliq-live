/**
 * @module controllers/useExploreController.ts
 * Controller hook managing Explore state, side effects, and API actions.
 */
import { useCallback, useMemo } from 'react';
import {
  useBookExploreEventMutation,
  useShareExplorePostMutation,
} from '../services/infliqApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { appendChatMessage } from '../store/slices/messagingSlice';
import {
  markShareSent,
  setActiveTab,
  setBookedEventId,
  setHashtagFilter,
  setSelectedEvent,
  setSelectedVerifiedPin,
  setShareNote,
  toggleShareFriend,
} from '../store/slices/exploreSlice';
import type { ExplorePin, ExploreTabId, VerifiedPin } from '../types';

export function useExploreController() {
  const dispatch = useAppDispatch();
  const {
    activeTab,
    hashtagFilter,
    globalPulsePins,
    verifiedPins,
    hashtags,
    shareFriends,
    selectedEvent,
    selectedVerifiedPin,
    bookedEventId,
    selectedFriends,
    shareNote,
    shareSent,
  } = useAppSelector((s) => s.explore);

  const chats = useAppSelector((s) => s.messaging.chats);

  const [bookEventMutation] = useBookExploreEventMutation();
  const [sharePostMutation] = useShareExplorePostMutation();

  const filteredHashtags = useMemo(() => {
    if (hashtagFilter === 'All') return hashtags;
    return hashtags.filter(
      (h) => (h.tagGroup ?? h.category ?? '').toLowerCase() === hashtagFilter.toLowerCase()
    );
  }, [hashtagFilter, hashtags]);

  const handleBookEvent = useCallback(
    (eventId: string | null) => {
      dispatch(setBookedEventId(eventId));
      if (eventId) {
        void bookEventMutation({ eventId });
      }
    },
    [bookEventMutation, dispatch]
  );

  const sendShare = useCallback(() => {
    dispatch(markShareSent(true));
    if (selectedVerifiedPin) {
      const shareText = `Shared ${selectedVerifiedPin.author}'s post${shareNote.trim() ? `: "${shareNote.trim()}"` : ''}`;
      selectedFriends.forEach((friendId) => {
        const friend = shareFriends.find((f) => f.id === friendId);
        const matchedChat =
          chats.find((c) => friend && c.name.toLowerCase() === friend.name.toLowerCase()) ??
          chats[0];
        if (matchedChat) {
          dispatch(appendChatMessage({ chatId: matchedChat.id, text: shareText }));
        }
      });
      void sharePostMutation({
        pinId: selectedVerifiedPin.id,
        friendIds: selectedFriends,
        note: shareNote,
      });
    }
    setTimeout(() => dispatch(markShareSent(false)), 2200);
  }, [chats, dispatch, selectedFriends, selectedVerifiedPin, shareFriends, shareNote, sharePostMutation]);

  return {
    activeTab,
    setActiveTab: (tab: ExploreTabId) => dispatch(setActiveTab(tab)),
    hashtagFilter,
    setHashtagFilter: (filter: string) => dispatch(setHashtagFilter(filter)),
    globalPulsePins,
    verifiedPins,
    filteredHashtags,
    shareFriends,
    selectedEvent,
    setSelectedEvent: (ev: ExplorePin | null) => dispatch(setSelectedEvent(ev)),
    selectedVerifiedPin,
    setSelectedVerifiedPin: (pin: VerifiedPin | null) => dispatch(setSelectedVerifiedPin(pin)),
    bookedEventId,
    setBookedEventId: handleBookEvent,
    selectedFriends,
    toggleShareFriend: (id: string) => dispatch(toggleShareFriend(id)),
    shareNote,
    setShareNote: (val: string) => dispatch(setShareNote(val)),
    shareSent,
    sendShare,
  };
}

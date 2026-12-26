/**
 * @module controllers/useExploreController.ts
 * Controller hook managing Explore state, live API hydration, and share/book actions.
 */
import { useCallback, useMemo } from 'react';
import { resolveMediaUrl } from '../lib/mediaUrl';
import {
  useBookExploreEventMutation,
  useGetExploreFeedQuery,
  useGetFollowingListQuery,
  useGetGlobalPulseFeedQuery,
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
import type { ExplorePin, ExploreTabId, HashtagTrend, ShareFriend, VerifiedPin } from '../types';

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
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const authUserId = useAppSelector((s) => s.auth.user?.id || '');

  const exploreTabParam =
    activeTab === 'verified' ? 'verified' : activeTab === 'hashtags' ? 'ghost_note' : 'all';
  const { data: exploreData } = useGetExploreFeedQuery(
    { tab: exploreTabParam },
    { skip: !isAuthenticated }
  );
  const { data: globalPulseData } = useGetGlobalPulseFeedQuery(undefined, {
    skip: !isAuthenticated,
  });
  const { data: followingData } = useGetFollowingListQuery(authUserId, {
    skip: !isAuthenticated || !authUserId,
  });

  const [bookEventMutation] = useBookExploreEventMutation();
  const [sharePostMutation] = useShareExplorePostMutation();

  const mergedPulsePins = useMemo(() => {
    const raw = (globalPulseData?.posts ?? exploreData?.posts ?? []) as Array<
      Record<string, unknown>
    >;
    const apiPins: ExplorePin[] = raw.map((p, idx) => {
      const media = Array.isArray(p.media) ? (p.media as Array<Record<string, unknown>>) : [];
      const dt = p.createdAt ? new Date(String(p.createdAt)) : new Date();
      return {
        id: String(p.id || `gp-${idx}`),
        month: dt.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
        day: String(dt.getDate()),
        title: String(p.title || String(p.caption || '').slice(0, 40) || 'Global Pulse'),
        city: String(p.location || 'Global'),
        address: String(p.location || 'Global'),
        price: 'Free',
        x: `${20 + ((idx * 17) % 60)}%`,
        y: `${25 + ((idx * 23) % 50)}%`,
        rotate: '0deg',
        count: Number(p.likesCount ?? 0),
        avatars: [],
        image: resolveMediaUrl(
          String(
            media[0]?.cdn_url ||
              media[0]?.cdnUrl ||
              media[0]?.url ||
              media[0]?.thumbnail_url ||
              media[0]?.thumbnailUrl ||
              ''
          ),
          true
        ),
        description: String(p.caption || ''),
      };
    });
    const seen = new Set(apiPins.map((x) => x.id));
    return [...apiPins, ...globalPulsePins.filter((x) => !seen.has(x.id))];
  }, [exploreData, globalPulseData, globalPulsePins]);

  const mergedVerifiedPins = useMemo(() => {
    if (activeTab !== 'verified') return verifiedPins;
    const raw = (exploreData?.posts ?? []) as Array<Record<string, unknown>>;
    const apiVerified: VerifiedPin[] = raw.map((p, idx) => {
      const media = Array.isArray(p.media) ? (p.media as Array<Record<string, unknown>>) : [];
      const author = (p.author as Record<string, unknown> | undefined) ?? {};
      return {
        id: String(p.id || `vp-${idx}`),
        author: String(author.name || author.username || 'Verified Creator'),
        avatar: resolveMediaUrl(String(author.avatar || ''), true),
        image: resolveMediaUrl(
          String(
            media[0]?.cdn_url ||
              media[0]?.cdnUrl ||
              media[0]?.url ||
              media[0]?.thumbnail_url ||
              media[0]?.thumbnailUrl ||
              ''
          ),
          true
        ),
        caption: String(p.caption || ''),
        x: `${20 + ((idx * 19) % 60)}%`,
        y: `${20 + ((idx * 21) % 55)}%`,
      };
    });
    const seen = new Set(apiVerified.map((x) => x.id));
    return [...apiVerified, ...verifiedPins.filter((x) => !seen.has(x.id))];
  }, [activeTab, exploreData, verifiedPins]);

  const mergedHashtags = useMemo(() => {
    const raw = (exploreData?.posts ?? []) as Array<Record<string, unknown>>;
    const counts = new Map<string, number>();
    for (const p of raw) {
      const tags = String(p.caption || '').match(/#[a-zA-Z0-9_]+/g) || [];
      for (const t of tags) {
        counts.set(t, (counts.get(t) ?? 0) + 1);
      }
    }
    const apiTags: HashtagTrend[] = Array.from(counts.entries()).map(([tag, n], i) => ({
      rank: i + 1,
      tag,
      category: 'Trending',
      tagGroup: 'Trending',
      subtitle: 'Trending on INFLIQ',
      views: `${n} posts`,
      growth: '+12%',
      color: '#5f03ff',
    }));
    const seen = new Set(apiTags.map((x) => x.tag));
    return [...apiTags, ...hashtags.filter((x) => !seen.has(x.tag))];
  }, [exploreData, hashtags]);

  const mergedShareFriends = useMemo(() => {
    const raw = (followingData?.following ?? []) as Array<Record<string, unknown>>;
    const apiFriends: ShareFriend[] = raw.map((u) => ({
      id: String(u.id || ''),
      name: String(u.name || u.username || 'Friend'),
      location: String(u.location || 'INFLIQ'),
      avatar: resolveMediaUrl(String(u.avatar || ''), true),
    }));
    const seen = new Set(apiFriends.map((x) => x.id));
    return [...apiFriends, ...shareFriends.filter((x) => !seen.has(x.id))];
  }, [followingData, shareFriends]);

  const filteredHashtags = useMemo(() => {
    if (hashtagFilter === 'All') return mergedHashtags;
    return mergedHashtags.filter(
      (h) => (h.tagGroup ?? h.category ?? '').toLowerCase() === hashtagFilter.toLowerCase()
    );
  }, [hashtagFilter, mergedHashtags]);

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
        const friend = mergedShareFriends.find((f) => f.id === friendId);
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
  }, [
    chats,
    dispatch,
    mergedShareFriends,
    selectedFriends,
    selectedVerifiedPin,
    shareNote,
    sharePostMutation,
  ]);

  return {
    activeTab,
    setActiveTab: (tab: ExploreTabId) => dispatch(setActiveTab(tab)),
    hashtagFilter,
    setHashtagFilter: (filter: string) => dispatch(setHashtagFilter(filter)),
    globalPulsePins: mergedPulsePins,
    verifiedPins: mergedVerifiedPins,
    filteredHashtags,
    shareFriends: mergedShareFriends,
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

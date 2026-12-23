import { describe, expect, it } from 'vitest';
import feedReducer, {
  acceptRequest,
  addCommentToPost,
  toggleLikePost,
} from '../store/slices/feedSlice';
import communityReducer, {
  setCountryFilter,
  toggleBookmarkDirectory,
  toggleJoinFeatured,
} from '../store/slices/communitySlice';
import exploreReducer, {
  setActiveTab,
  setBookedEventId,
  toggleShareFriend,
} from '../store/slices/exploreSlice';

describe('Redux domain slices', () => {
  it('toggles likes, adds comments, and accepts friend requests in feedSlice', () => {
    const initial = feedReducer(undefined, { type: '@@INIT' });
    const firstPost = initial.posts[0]!;
    const likedState = feedReducer(initial, toggleLikePost(firstPost.id));
    expect(likedState.posts[0]!.liked).toBe(true);
    expect(likedState.posts[0]!.likes).toBe(firstPost.likes + 1);

    const commented = feedReducer(
      likedState,
      addCommentToPost({ postId: firstPost.id, text: 'Great shot!' })
    );
    expect(commented.posts[0]!.commentsCount).toBe(firstPost.commentsCount + 1);

    const reqId = initial.requests[0]!.id;
    const afterAccept = feedReducer(commented, acceptRequest(reqId));
    expect(afterAccept.requests.find((r) => r.id === reqId)?.accepted).toBe(true);
  });

  it('updates community join/bookmark/filter state', () => {
    const initial = communityReducer(undefined, { type: '@@INIT' });
    const joined = communityReducer(initial, toggleJoinFeatured(initial.featured[0]!.id));
    expect(joined.featured[0]!.joined).toBe(true);

    const bookmarked = communityReducer(joined, toggleBookmarkDirectory(initial.directory[0]!.id));
    expect(bookmarked.directory[0]!.bookmarked).toBe(true);

    const filtered = communityReducer(bookmarked, setCountryFilter('INDIA'));
    expect(filtered.countryFilter).toBe('INDIA');
  });

  it('switches tabs, books events, and toggles share recipients in exploreSlice', () => {
    const initial = exploreReducer(undefined, { type: '@@INIT' });
    const verified = exploreReducer(initial, setActiveTab('verified'));
    expect(verified.activeTab).toBe('verified');

    const booked = exploreReducer(verified, setBookedEventId('gp-1'));
    expect(booked.bookedEventId).toBe('gp-1');

    const shared = exploreReducer(booked, toggleShareFriend('sf-1'));
    expect(shared.selectedFriends).toContain('sf-1');
  });
});

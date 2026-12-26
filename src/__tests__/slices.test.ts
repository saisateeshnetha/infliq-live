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
    const base = feedReducer(undefined, { type: '@@INIT' });
    const initial = {
      ...base,
      posts: [
        {
          id: 'p-test-1',
          author: 'Creator',
          verified: true,
          avatar: '',
          timeAgo: '1m',
          images: ['/img.png'],
          caption: 'Hello',
          hashtags: ['#INFLIQ'],
          likes: 10,
          liked: false,
          commentsCount: 0,
          reposts: 0,
          shares: 0,
          comments: [],
        },
      ],
      requests: [{ id: 'req-1', name: 'Alex', avatar: '' }],
    };

    const likedState = feedReducer(initial, toggleLikePost('p-test-1'));
    expect(likedState.posts[0]!.liked).toBe(true);
    expect(likedState.posts[0]!.likes).toBe(11);

    const commented = feedReducer(
      likedState,
      addCommentToPost({ postId: 'p-test-1', text: 'Great shot!' })
    );
    expect(commented.posts[0]!.commentsCount).toBe(1);

    const afterAccept = feedReducer(commented, acceptRequest('req-1'));
    expect(afterAccept.requests.find((r) => r.id === 'req-1')?.accepted).toBe(true);
  });

  it('updates community join/bookmark/filter state', () => {
    const base = communityReducer(undefined, { type: '@@INIT' });
    const initial = {
      ...base,
      featured: [
        {
          id: 'comm-1',
          name: 'Tech',
          country: 'GLOBAL',
          members: [],
          extraCount: '+1k',
          image: '',
          joined: false,
          bookmarked: false,
        },
      ],
      directory: [
        {
          id: 'comm-2',
          name: 'Design',
          country: 'INDIA',
          members: [],
          extraCount: '+500',
          image: '',
          joined: false,
          bookmarked: false,
        },
      ],
    };

    const joined = communityReducer(initial, toggleJoinFeatured('comm-1'));
    expect(joined.featured[0]!.joined).toBe(true);

    const bookmarked = communityReducer(joined, toggleBookmarkDirectory('comm-2'));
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

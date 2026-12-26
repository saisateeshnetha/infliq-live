/**
 * @module store/slices/exploreSlice.ts
 * Redux Toolkit state slice and reducers for the explore module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type {
  ExplorePin,
  ExploreTabId,
  HashtagTrend,
  ShareFriend,
  VerifiedPin,
} from '../../types';

export interface ExploreSliceState {
  activeTab: ExploreTabId;
  hashtagFilter: string;
  globalPulsePins: ExplorePin[];
  verifiedPins: VerifiedPin[];
  hashtags: HashtagTrend[];
  shareFriends: ShareFriend[];
  selectedEvent: ExplorePin | null;
  selectedVerifiedPin: VerifiedPin | null;
  bookedEventId: string | null;
  selectedFriends: string[];
  shareNote: string;
  shareSent: boolean;
}

const initialState: ExploreSliceState = {
  activeTab: 'global-pulse',
  hashtagFilter: 'All',
  globalPulsePins: [],
  verifiedPins: [],
  hashtags: [],
  shareFriends: [],
  selectedEvent: null,
  selectedVerifiedPin: null,
  bookedEventId: null,
  selectedFriends: [],
  shareNote: '',
  shareSent: false,
};

const exploreSlice = createSlice({
  name: 'explore',
  initialState,
  reducers: {
    setActiveTab(state, action: PayloadAction<ExploreTabId>) {
      state.activeTab = action.payload;
    },
    setHashtagFilter(state, action: PayloadAction<string>) {
      state.hashtagFilter = action.payload;
    },
    setSelectedEvent(state, action: PayloadAction<ExplorePin | null>) {
      state.selectedEvent = action.payload;
    },
    setSelectedVerifiedPin(state, action: PayloadAction<VerifiedPin | null>) {
      state.selectedVerifiedPin = action.payload;
    },
    setBookedEventId(state, action: PayloadAction<string | null>) {
      state.bookedEventId = action.payload;
    },
    toggleShareFriend(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.selectedFriends = state.selectedFriends.includes(id)
        ? state.selectedFriends.filter((x) => x !== id)
        : [...state.selectedFriends, id];
    },
    setShareNote(state, action: PayloadAction<string>) {
      state.shareNote = action.payload;
    },
    markShareSent(state, action: PayloadAction<boolean>) {
      state.shareSent = action.payload;
      if (action.payload) {
        state.shareNote = '';
      }
    },
  },
});

export const {
  setActiveTab,
  setHashtagFilter,
  setSelectedEvent,
  setSelectedVerifiedPin,
  setBookedEventId,
  toggleShareFriend,
  setShareNote,
  markShareSent,
} = exploreSlice.actions;

export default exploreSlice.reducer;

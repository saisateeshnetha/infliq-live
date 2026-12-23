/**
 * @module store/slices/communitySlice.ts
 * Redux Toolkit state slice and reducers for the community module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { ALL_COMMUNITIES, FEATURED_COMMUNITIES } from '../../models/CommunityModel';
import type { CommunityItem } from '../../types';

export interface CommunitySliceState {
  viewMode: 'home' | 'directory';
  featured: CommunityItem[];
  directory: CommunityItem[];
  countryFilter: string;
  searchTerm: string;
}

const initialState: CommunitySliceState = {
  viewMode: 'home',
  featured: FEATURED_COMMUNITIES,
  directory: ALL_COMMUNITIES,
  countryFilter: 'All Regions',
  searchTerm: '',
};

const communitySlice = createSlice({
  name: 'community',
  initialState,
  reducers: {
    setCommunityViewMode(state, action: PayloadAction<'home' | 'directory'>) {
      state.viewMode = action.payload;
    },
    setCountryFilter(state, action: PayloadAction<string>) {
      state.countryFilter = action.payload;
    },
    setCommunitySearchTerm(state, action: PayloadAction<string>) {
      state.searchTerm = action.payload;
    },
    toggleJoinFeatured(state, action: PayloadAction<string>) {
      state.featured = state.featured.map((c) =>
        c.id === action.payload ? { ...c, joined: !c.joined } : c
      );
    },
    toggleJoinDirectory(state, action: PayloadAction<string>) {
      state.directory = state.directory.map((c) =>
        c.id === action.payload ? { ...c, joined: !c.joined } : c
      );
    },
    toggleBookmarkDirectory(state, action: PayloadAction<string>) {
      state.directory = state.directory.map((c) =>
        c.id === action.payload ? { ...c, bookmarked: !c.bookmarked } : c
      );
    },
  },
});

export const {
  setCommunityViewMode,
  setCountryFilter,
  setCommunitySearchTerm,
  toggleJoinFeatured,
  toggleJoinDirectory,
  toggleBookmarkDirectory,
} = communitySlice.actions;

export default communitySlice.reducer;

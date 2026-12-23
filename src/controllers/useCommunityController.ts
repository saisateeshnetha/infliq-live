/**
 * @module controllers/useCommunityController.ts
 * Controller hook managing Community state, side effects, and API actions.
 */
import { useCallback, useMemo } from 'react';
import {
  useSyncBookmarkCommunityMutation,
  useSyncJoinCommunityMutation,
} from '../services/infliqApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setCommunitySearchTerm,
  setCommunityViewMode,
  setCountryFilter,
  toggleBookmarkDirectory,
  toggleJoinDirectory,
  toggleJoinFeatured,
} from '../store/slices/communitySlice';

export function useCommunityController() {
  const dispatch = useAppDispatch();
  const { viewMode, featured, directory, countryFilter, searchTerm } = useAppSelector(
    (s) => s.community
  );

  const [syncJoin] = useSyncJoinCommunityMutation();
  const [syncBookmark] = useSyncBookmarkCommunityMutation();

  const filteredDirectory = useMemo(() => {
    return directory.filter((c) => {
      const matchCountry = countryFilter === 'All Regions' || c.country === countryFilter;
      const matchSearch =
        !searchTerm.trim() || c.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
      return matchCountry && matchSearch;
    });
  }, [countryFilter, directory, searchTerm]);

  const handleJoinFeatured = useCallback(
    (id: string) => {
      dispatch(toggleJoinFeatured(id));
      void syncJoin({ communityId: id });
    },
    [dispatch, syncJoin]
  );

  const handleJoinDirectory = useCallback(
    (id: string) => {
      dispatch(toggleJoinDirectory(id));
      void syncJoin({ communityId: id });
    },
    [dispatch, syncJoin]
  );

  const handleBookmarkDirectory = useCallback(
    (id: string) => {
      dispatch(toggleBookmarkDirectory(id));
      void syncBookmark({ communityId: id });
    },
    [dispatch, syncBookmark]
  );

  return {
    viewMode,
    setViewMode: (next: 'home' | 'directory') => dispatch(setCommunityViewMode(next)),
    featured,
    directory,
    filteredDirectory,
    countryFilter,
    setCountryFilter: (region: string) => dispatch(setCountryFilter(region)),
    searchTerm,
    setSearchTerm: (term: string) => dispatch(setCommunitySearchTerm(term)),
    toggleJoinFeatured: handleJoinFeatured,
    toggleJoinDirectory: handleJoinDirectory,
    toggleBookmarkDirectory: handleBookmarkDirectory,
  };
}

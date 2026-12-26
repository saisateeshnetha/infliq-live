/**
 * @module controllers/useCommunityController.ts
 * Controller hook managing Community state, live API hydration, and join/leave/bookmark actions.
 */
import { useCallback, useMemo } from 'react';
import { resolveMediaUrl } from '../lib/mediaUrl';
import {
  useGetCommunitiesQuery,
  useGetMyCommunitiesQuery,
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
import type { CommunityItem } from '../types';

function mapApiCommunity(raw: Record<string, unknown>, joinedIds: Set<string>): CommunityItem {
  const id = String(raw.id || '');
  const count = raw.members_count ?? raw.membersCount;
  return {
    id,
    name: String(raw.name || 'Community'),
    country: String(raw.country || raw.region || 'Global'),
    members: Array.isArray(raw.members) ? raw.members.map(String) : [],
    extraCount: String(count !== undefined ? `+${count}` : '0'),
    image: resolveMediaUrl(String(raw.cover_url || raw.coverImage || raw.image || ''), true),
    joined: Boolean(raw.isMember ?? raw.joined ?? joinedIds.has(id)),
    bookmarked: Boolean(raw.bookmarked ?? false),
    description: String(raw.description || ''),
  };
}

export function useCommunityController() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const { viewMode, featured, directory, countryFilter, searchTerm } = useAppSelector(
    (s) => s.community
  );

  const { data: communitiesData } = useGetCommunitiesQuery(undefined, { skip: !isAuthenticated });
  const { data: myCommunitiesData } = useGetMyCommunitiesQuery(undefined, { skip: !isAuthenticated });

  const [syncJoin] = useSyncJoinCommunityMutation();
  const [syncBookmark] = useSyncBookmarkCommunityMutation();

  const mergedDirectory = useMemo(() => {
    const myIds = new Set(
      (Array.isArray(myCommunitiesData?.communities) ? myCommunitiesData.communities : []).map(
        (c) => String((c as Record<string, unknown>).id || '')
      )
    );
    const apiList = Array.isArray(communitiesData?.communities)
      ? (communitiesData.communities as Array<Record<string, unknown>>).map((c) =>
          mapApiCommunity(c, myIds)
        )
      : [];
    const seen = new Set(apiList.map((c) => c.id));
    return [...apiList, ...directory.filter((c) => !seen.has(c.id))];
  }, [communitiesData, directory, myCommunitiesData]);

  const mergedFeatured = useMemo(() => {
    const seen = new Set(featured.map((c) => c.id));
    return [...featured, ...mergedDirectory.filter((c) => !seen.has(c.id)).slice(0, 6)];
  }, [featured, mergedDirectory]);

  const filteredDirectory = useMemo(() => {
    return mergedDirectory.filter((c) => {
      const matchCountry = countryFilter === 'All Regions' || c.country === countryFilter;
      const matchSearch =
        !searchTerm.trim() || c.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
      return matchCountry && matchSearch;
    });
  }, [countryFilter, mergedDirectory, searchTerm]);

  const handleJoinFeatured = useCallback(
    (id: string) => {
      const target = mergedFeatured.find((c) => c.id === id);
      dispatch(toggleJoinFeatured(id));
      void syncJoin({ communityId: id, leave: Boolean(target?.joined) });
    },
    [dispatch, mergedFeatured, syncJoin]
  );

  const handleJoinDirectory = useCallback(
    (id: string) => {
      const target = mergedDirectory.find((c) => c.id === id);
      dispatch(toggleJoinDirectory(id));
      void syncJoin({ communityId: id, leave: Boolean(target?.joined) });
    },
    [dispatch, mergedDirectory, syncJoin]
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
    featured: mergedFeatured,
    directory: mergedDirectory,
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

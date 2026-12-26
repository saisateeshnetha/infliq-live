/**
 * @module models/ExploreModel.ts
 * Explore tab configuration constants.
 */
import type { ExploreTabId } from '../types';

export const EXPLORE_TABS: Array<{ id: ExploreTabId; label: string }> = [
  { id: 'verified', label: 'Verified' },
  { id: 'global-pulse', label: 'Global Pulse' },
  { id: 'hashtags', label: 'Hashtags' },
];

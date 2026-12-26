/**
 * @module views/profile/PublicProfileModal.tsx
 * Public user profile modal showing bio, stats, posts, and follow/unfollow action.
 */
import { useState } from 'react';
import { X, MapPin } from 'lucide-react';
import logoBlack from '../../assets/logo-black.svg';
import { resolveMediaUrl } from '../../lib/mediaUrl';
import {
  useGetFeedPostsQuery,
  useGetPublicUserQuery,
  useGetSocialStatsQuery,
  useSyncFollowProfileMutation,
} from '../../services/infliqApi';
import { VerifiedBadge } from '../components/VerifiedBadge';
import { EmptyState } from '../components/common';

interface PublicProfileModalProps {
  userId: string | null;
  onClose: () => void;
}

export function PublicProfileModal({ userId, onClose }: PublicProfileModalProps) {
  const [followingOverride, setFollowingOverride] = useState<boolean | null>(null);
  const { data: userData, isLoading } = useGetPublicUserQuery(userId || '', { skip: !userId });
  const { data: statsData } = useGetSocialStatsQuery(userId || '', { skip: !userId });
  const { data: postsData } = useGetFeedPostsQuery(
    { authorId: userId || '' },
    { skip: !userId }
  );
  const [syncFollow] = useSyncFollowProfileMutation();

  if (!userId) return null;

  const user = userData?.user;
  const posts = Array.isArray(postsData?.posts)
    ? (postsData.posts as Array<Record<string, unknown>>)
    : [];
  const isFollowing = followingOverride ?? false;

  const handleToggleFollow = () => {
    const next = !isFollowing;
    setFollowingOverride(next);
    void syncFollow({ profileId: userId, unfollow: !next });
  };

  return (
    <div
      onClick={onClose}
      className="animate-[infliq-fade-in_0.16s_ease-out] fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-[infliq-pop-in_0.2s_ease-out] w-full max-w-[620px] max-h-[88vh] overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl dark:border dark:border-white/15 dark:bg-[#1e1d30]"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-black dark:text-white">
            {user?.username ? `@${user.username}` : 'Profile'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-black hover:bg-slate-200 dark:bg-white/10 dark:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {isLoading ? (
          <div className="py-12 text-center text-sm text-slate-500">Loading profile...</div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <img
                src={resolveMediaUrl(user?.avatar, true)}
                alt={user?.name || user?.username || 'User'}
                className="h-20 w-20 rounded-full object-cover bg-[#f2eefd] ring-2 ring-[#5f03ff]/30"
              />
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold text-black dark:text-white">
                    {user?.name || user?.username || 'INFLIQ Creator'}
                  </h3>
                  {(user?.isVerified || user?.verified) && <VerifiedBadge size={18} />}
                </div>
                {user?.bio && (
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {user.bio}
                  </p>
                )}
                {user?.location && (
                  <p className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5" /> {user.location}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handleToggleFollow}
                className={`h-10 shrink-0 rounded-full px-6 text-xs font-semibold transition cursor-pointer ${
                  isFollowing
                    ? 'border border-black/15 bg-black/5 text-black dark:border-white/20 dark:bg-white/10 dark:text-white'
                    : 'bg-[#5f03ff] text-white hover:bg-[#4900cc]'
                }`}
              >
                {isFollowing ? 'Following' : '+ Follow'}
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-[#f7f7f9] p-3.5 text-center dark:bg-[#141226]">
              <div>
                <p className="text-base font-bold text-black dark:text-white">
                  {statsData?.followersCount ?? 0}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Followers</p>
              </div>
              <div>
                <p className="text-base font-bold text-black dark:text-white">
                  {statsData?.followingCount ?? 0}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Following</p>
              </div>
              <div>
                <p className="text-base font-bold text-black dark:text-white">{posts.length}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Posts</p>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="mb-3 text-sm font-bold text-black dark:text-white">Posts</h4>
              {posts.length === 0 ? (
                <EmptyState
                  title="No posts yet"
                  description="This creator hasn't published any posts yet."
                />
              ) : (
                <div className="grid grid-cols-3 gap-2.5">
                  {posts.map((p) => {
                    const media = Array.isArray(p.media)
                      ? (p.media as Array<Record<string, unknown>>)
                      : [];
                    const img = resolveMediaUrl(
                      String(media[0]?.cdn_url || media[0]?.thumbnail_url || ''),
                      false
                    );
                    return (
                      <div
                        key={String(p.id)}
                        className="aspect-square overflow-hidden rounded-xl bg-[#f2eefd] dark:bg-[#141226]"
                      >
                        <img
                          src={img || logoBlack}
                          alt={String(p.caption || '')}
                          className={`h-full w-full ${img ? 'object-cover' : 'object-contain p-5'}`}
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

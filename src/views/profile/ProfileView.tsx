/**
 * @module views/profile/ProfileView.tsx
 * User profile and settings view component (ProfileView).
 */
import { useState } from 'react';
import { Grid3X3, Play, Bookmark, Heart, Tag, Menu, X } from 'lucide-react';
import logoSpark from '../../assets/logo-black.svg';
import { resolveMediaUrl } from '../../lib/mediaUrl';
import { FIGMA_ICONS } from '../../models/MediaModel';
import type { useProfileSettingsController } from '../../controllers/useProfileSettingsController';
import { useAppSelector } from '../../store/hooks';
import { EmptyState } from '../components/common';
import { FigmaIcon } from '../components/FigmaIcon';

interface ProfileViewProps {
  profileCtrl: ReturnType<typeof useProfileSettingsController>;
  onEditProfile: () => void;
  onOpenSettingsMenu: () => void;
  onOpenNotifications: () => void;
}

export function ProfileView({
  profileCtrl,
  onEditProfile,
  onOpenSettingsMenu,
  onOpenNotifications,
}: ProfileViewProps) {
  const { userProfile, profileTab, setProfileTab, myPosts, savedPosts, followingList, followersList, toggleFollowAccount } = profileCtrl;
  const [followModalTab, setFollowModalTab] = useState<'following' | 'followers' | null>(null);
  const feedPosts = useAppSelector((s) => s.feed.posts);
  const shorts = useAppSelector((s) => s.videos.shorts);
  const visionVideos = useAppSelector((s) => s.videos.visionVideos);
  const savedVideos = useAppSelector((s) => s.videos.savedVideos);

  const extractMediaUrl = (p: Record<string, unknown>) => {
    const media = Array.isArray(p.media) ? (p.media as Array<Record<string, unknown>>) : [];
    return resolveMediaUrl(
      String(media[0]?.cdn_url || media[0]?.thumbnail_url || media[0]?.url || ''),
      true
    );
  };

  const tabImages = (() => {
    if (profileTab === 'shorts') {
      const apiShorts = myPosts.filter((p) => p.type === 'short').map(extractMediaUrl);
      return apiShorts.length > 0 ? apiShorts : shorts.map((s) => s.image || logoSpark);
    }
    if (profileTab === 'saved') {
      const apiSaved = savedPosts.map(extractMediaUrl);
      const localSaved = visionVideos.filter((v) => savedVideos[v.id]).map((v) => v.thumbnail || logoSpark);
      return [...apiSaved, ...localSaved];
    }
    if (profileTab === 'liked') {
      return feedPosts.filter((p) => p.liked).flatMap((p) => (p.images.length ? p.images.slice(0, 1) : [logoSpark]));
    }
    if (profileTab === 'tagged') {
      return [...userProfile.gallery].reverse();
    }
    const apiOwn = myPosts.filter((p) => p.type !== 'short').map(extractMediaUrl);
    if (apiOwn.length > 0) return apiOwn;
    const ownPostImages = feedPosts
      .filter((p) => p.author === userProfile.name)
      .flatMap((p) => (p.images.length ? p.images.slice(0, 1) : [logoSpark]));
    return [...ownPostImages, ...userProfile.gallery];
  })();

  const tabs = [
    { id: 'posts', icon: Grid3X3, label: 'Posts' },
    { id: 'shorts', icon: Play, label: 'Shorts' },
    { id: 'saved', icon: Bookmark, label: 'Saved' },
    { id: 'liked', icon: Heart, label: 'Liked' },
    { id: 'tagged', icon: Tag, label: 'Tagged' },
  ];

  return (
    <div className="mx-auto w-full max-w-[920px] px-4 py-5 sm:px-6">
      {/* Top Profile Bar */}
      <div className="mb-5 flex items-center justify-between">
        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label="Notifications"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-black/10 text-black dark:border-white/15 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
        >
          <FigmaIcon src={FIGMA_ICONS.notifBell} mode="mask" className="h-[18px] w-[16px]" />
        </button>

        <h1 className="text-base font-bold text-black dark:text-white">{userProfile.name}</h1>

        <button
          type="button"
          onClick={onOpenSettingsMenu}
          aria-label="Open Settings"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-black/10 dark:border-white/15 dark:bg-[#1e1d30] cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>
      </div>

      {/* Header Card */}
      <section className="rounded-3xl border border-black/5 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#1e1d30]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <div
            className="mx-auto sm:mx-0 h-24 w-24 shrink-0 rounded-full p-[3px]"
            style={{
              backgroundImage: 'linear-gradient(135deg, #5f03ff, #3b82f6, #a3e635)',
            }}
          >
            {userProfile.avatar ? (
              <img
                src={userProfile.avatar}
                alt={userProfile.name || userProfile.username}
                className="h-full w-full rounded-full border-2 border-white object-cover dark:border-[#111827]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-white bg-[#f2eefd] p-4 dark:border-[#111827] dark:bg-[#1e1d30]">
                <img src={logoSpark} alt="INFLIQ" className="h-12 w-12 object-contain" />
              </div>
            )}
          </div>

          <div className="grid flex-1 grid-cols-4 gap-2 text-center">
            <button
              type="button"
              onClick={() => setFollowModalTab('following')}
              className="rounded-xl py-1 transition hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
            >
              <p className="text-lg sm:text-xl font-bold text-black dark:text-white">
                {userProfile.stats.following}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Following</p>
            </button>
            <button
              type="button"
              onClick={() => setFollowModalTab('followers')}
              className="rounded-xl py-1 transition hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
            >
              <p className="text-lg sm:text-xl font-bold text-black dark:text-white">
                {userProfile.stats.followers}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Followers</p>
            </button>
            <button
              type="button"
              onClick={() => setProfileTab('posts')}
              className="rounded-xl py-1 transition hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
            >
              <p className="text-lg sm:text-xl font-bold text-black dark:text-white">
                {userProfile.stats.posts}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Posts</p>
            </button>
            <button
              type="button"
              onClick={() => setProfileTab('shorts')}
              className="rounded-xl py-1 transition hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
            >
              <p className="text-lg sm:text-xl font-bold text-black dark:text-white">
                {userProfile.stats.shorts}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Shorts</p>
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-1.5">
          <h2 className="text-base font-bold text-black dark:text-white">
            {userProfile.headline}
          </h2>
          <p className="whitespace-pre-line text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {userProfile.bio}
          </p>
          <p className="text-xs font-medium text-[#5f03ff] dark:text-[#a78bfa]">
            {userProfile.email}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onEditProfile}
            className="h-11 rounded-full bg-slate-100 text-xs font-semibold text-black hover:bg-slate-200 dark:bg-[#1e293b] dark:text-white cursor-pointer"
          >
            Edit Profile
          </button>
          <button
            type="button"
            onClick={onOpenSettingsMenu}
            className="h-11 rounded-full bg-[#1f242f] text-xs font-semibold text-white hover:bg-black dark:bg-[#5f03ff] cursor-pointer"
          >
            Contact
          </button>
        </div>
      </section>

      {/* 5 Profile Content Tabs */}
      <div className="mt-6 flex items-center justify-around border-b border-black/10 dark:border-white/10">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = profileTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setProfileTab(t.id)}
              aria-label={t.label}
              className={`relative pb-3 px-4 transition cursor-pointer ${
                active
                  ? 'text-[#5f03ff] dark:text-[#a78bfa]'
                  : 'text-slate-500 hover:text-black dark:text-slate-400'
              }`}
            >
              <Icon className="h-5 w-5" />
              {active && (
                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-[#5f03ff] dark:bg-[#a78bfa]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Masonry / Grid Gallery */}
      {tabImages.length === 0 ? (
        <EmptyState
          className="mt-4"
          title={profileTab === 'saved' ? 'No saved videos yet' : 'No liked posts yet'}
          description={
            profileTab === 'saved'
              ? 'Save videos in Videos -> Vision to see them here.'
              : 'Like posts in your Feed to collect them here.'
          }
        />
      ) : (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
          {tabImages.map((img, i) => (
            <div
              key={`${profileTab}-${i}`}
              className={`overflow-hidden rounded-2xl bg-slate-200 dark:bg-[#111827] ${
                i === 1 ? 'row-span-2' : 'aspect-square'
              }`}
            >
              <img src={img} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      )}

      {/* Followers / Following List Modal */}
      {followModalTab && (
        <div
          onClick={() => setFollowModalTab(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] max-h-[80vh] overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl dark:border dark:border-white/15 dark:bg-[#1e1d30]"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setFollowModalTab('following')}
                  className={`text-sm font-bold pb-1 cursor-pointer ${
                    followModalTab === 'following'
                      ? 'border-b-2 border-[#5f03ff] text-[#5f03ff] dark:text-[#b794ff]'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Following ({followingList.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFollowModalTab('followers')}
                  className={`text-sm font-bold pb-1 cursor-pointer ${
                    followModalTab === 'followers'
                      ? 'border-b-2 border-[#5f03ff] text-[#5f03ff] dark:text-[#b794ff]'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Followers ({followersList.length})
                </button>
              </div>
              <button
                type="button"
                onClick={() => setFollowModalTab(null)}
                aria-label="Close"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-black dark:bg-white/10 dark:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {(() => {
              const list = followModalTab === 'following' ? followingList : followersList;
              if (list.length === 0) {
                return (
                  <EmptyState
                    title={followModalTab === 'following' ? 'Not following anyone yet' : 'No followers yet'}
                    description={
                      followModalTab === 'following'
                        ? 'Follow creators from Feed or Explore to see them here.'
                        : 'Share posts and communities so people can follow you.'
                    }
                  />
                );
              }
              return (
                <div className="divide-y divide-black/5 dark:divide-white/10">
                  {list.map((acc) => (
                    <div key={acc.id} className="flex items-center justify-between gap-3 py-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <img
                          src={acc.avatar || logoSpark}
                          alt={acc.name}
                          className="h-10 w-10 shrink-0 rounded-full object-cover bg-[#f2eefd]"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-black dark:text-white">
                            {acc.name}
                          </p>
                          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                            {acc.handle}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFollowAccount(acc.id)}
                        className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                          acc.following
                            ? 'border border-black/15 bg-black/5 text-black dark:border-white/15 dark:bg-white/10 dark:text-white'
                            : 'bg-[#5f03ff] text-white hover:bg-[#4900cc]'
                        }`}
                      >
                        {acc.following ? 'Following' : 'Follow'}
                      </button>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * @module views/community/CommunityDirectoryView.tsx
 * Community module view component (CommunityDirectoryView).
 */
import {
  ArrowLeft,
  MapPin,
  Search,
  Star,
  Calendar,
  Briefcase,
  Gem,
  Orbit,
  Factory,
  Landmark,
  Sprout,
  FlaskConical,
  Compass,
  Laptop,
} from 'lucide-react';
import logoSpark from '../../assets/logo-black.svg';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { useAppSelector } from '../../store/hooks';
import type { useCommunityController } from '../../controllers/useCommunityController';
import type { CommunityItem } from '../../types';
import { FigmaIcon } from '../components/FigmaIcon';
import { ThemeToggle } from '../components/ThemeToggle';

function CategoryBadge({ item }: { item: CommunityItem }) {
  if (item.iconSrc && item.fullIcon) {
    return (
      <div className="flex h-[68px] w-[68px] items-center justify-center rounded-full border-4 border-white bg-white shadow-md dark:border-[#1e1d30]">
        <img src={item.iconSrc} alt="" className="h-full w-full rounded-full object-contain" />
      </div>
    );
  }

  if (item.iconSrc) {
    return (
      <div
        className={`flex h-[68px] w-[68px] items-center justify-center rounded-full border-4 border-white shadow-md dark:border-[#1e1d30] ${
          item.badgeBg || 'bg-white'
        }`}
      >
        <img src={item.iconSrc} alt="" className="h-7 w-7 object-contain" />
      </div>
    );
  }

  const lucideCls = 'h-7 w-7';
  return (
    <div
      className={`flex h-[68px] w-[68px] items-center justify-center rounded-full border-4 border-white shadow-md dark:border-[#1e1d30] ${
        item.badgeBg || 'bg-[#f2eefd] text-[#5f03ff]'
      }`}
    >
      {item.lucideIcon === 'briefcase' && <Briefcase className={lucideCls} />}
      {item.lucideIcon === 'gem' && <Gem className={lucideCls} />}
      {item.lucideIcon === 'orbit' && <Orbit className={lucideCls} />}
      {item.lucideIcon === 'factory' && <Factory className={lucideCls} />}
      {item.lucideIcon === 'landmark' && <Landmark className={lucideCls} />}
      {item.lucideIcon === 'sprout' && <Sprout className={lucideCls} />}
      {item.lucideIcon === 'flask' && <FlaskConical className={lucideCls} />}
      {item.lucideIcon === 'compass' && <Compass className={lucideCls} />}
      {item.lucideIcon === 'laptop' && <Laptop className={lucideCls} />}
    </div>
  );
}

interface CommunityDirectoryViewProps {
  community: ReturnType<typeof useCommunityController>;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onOpenNotifications?: () => void;
}

export function CommunityDirectoryView({
  community,
  isDark = false,
  onToggleTheme,
  onOpenNotifications,
}: CommunityDirectoryViewProps) {
  const authUser = useAppSelector((s) => s.auth.user);
  const regions = ['San Francisco Bay Area', 'INDIA', 'USA', 'UK', 'AUS', 'CHINA', 'JAPAN'];

  return (
    <div className="min-h-screen bg-[#f9fafb] text-black transition-colors dark:bg-[#0c0a1d] dark:text-slate-100">
      {/* Standalone Directory Top Bar matching community_view_all.png */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 bg-[#f9fafb]/95 px-6 py-4 backdrop-blur dark:bg-[#0c0a1d]/95">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => community.setViewMode('home')}
            aria-label="Back to Community home"
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#e5e5ea] bg-white text-black shadow-xs transition hover:bg-neutral-50 dark:border-white/15 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h1 className="text-[20px] font-bold text-black dark:text-white">Communities</h1>
        </div>

        {/* Center Segmented Pill Filter */}
        <div className="flex flex-wrap items-center divide-x divide-[#e4e4ec] rounded-[12px] border border-[#d0d5dd] bg-white px-2 py-1.5 shadow-xs dark:divide-white/10 dark:border-white/15 dark:bg-[#1e1d30]">
          <div className="flex items-center gap-2 px-3 py-1">
            <select
              value={
                community.countryFilter === 'All Regions'
                  ? 'San Francisco Bay Area'
                  : community.countryFilter
              }
              onChange={(e) =>
                community.setCountryFilter(
                  e.target.value === 'San Francisco Bay Area' ? 'All Regions' : e.target.value
                )
              }
              className="bg-transparent text-[13px] font-medium text-black outline-none dark:bg-[#1e1d30] dark:text-white cursor-pointer"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <MapPin className="h-4 w-4 text-[#737373]" />
          </div>

          <div className="hidden sm:flex items-center gap-2 px-3 py-1 text-[13px] text-[#737373] dark:text-slate-300">
            <span>Default filter</span>
            <Star className="h-4 w-4" />
          </div>

          <div className="hidden md:flex items-center gap-2 px-3 py-1 text-[13px] text-[#737373] dark:text-slate-300">
            <Calendar className="h-4 w-4" />
            <input
              type="text"
              value={community.searchTerm}
              onChange={(e) => community.setSearchTerm(e.target.value)}
              placeholder="Search groups..."
              className="w-28 bg-transparent text-[13px] text-black outline-none placeholder:text-[#737373] dark:text-white"
            />
          </div>

          <div className="px-2.5 py-1 text-black dark:text-white">
            <Search className="h-4 w-4" />
          </div>
        </div>

        {/* Right Theme + Bell + Avatar */}
        <div className="flex items-center gap-3">
          {onToggleTheme && <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />}
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative inline-flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#efefef] text-black dark:bg-[#1e1d30] dark:text-white cursor-pointer"
          >
            <FigmaIcon src={FIGMA_ICONS.notifBell} mode="mask" className="h-[19px] w-[17px]" />
            <span className="absolute top-[8px] right-[9px] h-2 w-2 rounded-full bg-[#ff049f]" />
          </button>
          <img
            src={authUser?.avatar || logoSpark}
            alt={authUser?.name || authUser?.username || 'Profile'}
            className="h-[40px] w-[40px] rounded-full object-cover bg-[#f2eefd]"
          />
        </div>
      </header>

      {/* 5-Column Directory Grid matching community_view_all.png */}
      <div className="mx-auto w-full max-w-[1680px] px-6 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
          {community.filteredDirectory.map((c) => (
            <article
              key={c.id}
              className="overflow-hidden rounded-[22px] border border-[#e5e5ea] bg-white p-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-[#1e1d30]"
            >
              <div className="relative h-[132px] overflow-hidden rounded-[16px]">
                <img src={c.image || logoSpark} alt={c.name} className={`h-full w-full ${c.image ? 'object-cover' : 'object-contain p-10 bg-[#f2eefd] dark:bg-[#16132b]'}`} />
                <button
                  type="button"
                  onClick={() => community.toggleBookmarkDirectory(c.id)}
                  aria-label="Bookmark community"
                  className="absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm cursor-pointer"
                >
                  <FigmaIcon
                    src={c.bookmarked ? FIGMA_ICONS.heartFilledPink : FIGMA_ICONS.heartOutline}
                    mode={c.bookmarked ? 'mask' : 'img'}
                    className={`h-4 w-4 ${c.bookmarked ? 'text-[#ff0475]' : ''}`}
                  />
                </button>
              </div>

              {/* Centered Overlapping 68px Circular Category Icon */}
              <div className="-mt-9 relative z-10 flex justify-center">
                <CategoryBadge item={c} />
              </div>

              {/* Bottom 2-column footer: Title/Country Left | Avatars+18+ & Join Pill Right */}
              <div className="mt-3 flex items-end justify-between gap-2 pt-1">
                <div className="min-w-0">
                  <h2 className="truncate text-[14.5px] font-bold text-black dark:text-white">
                    {c.name}
                  </h2>
                  <p className="mt-1.5 text-[11px] font-semibold tracking-wide text-[#5f03ff] uppercase dark:text-[#b794ff]">
                    {c.country}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-2">
                  <div className="flex items-center -space-x-2">
                    {c.members.map((m, idx) => (
                      <img
                        key={idx}
                        src={m || logoSpark}
                        alt=""
                        className="h-6 w-6 rounded-full border border-white object-cover dark:border-[#1e1d30]"
                      />
                    ))}
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white bg-[#eef0ff] text-[9px] font-bold text-[#5f03ff] dark:border-[#1e1d30]">
                      {c.extraCount}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => community.toggleJoinDirectory(c.id)}
                    className={`rounded-full px-5 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                      c.joined
                        ? 'border border-black/15 bg-black/5 text-black dark:border-white/15 dark:bg-white/10 dark:text-white'
                        : 'bg-black text-white hover:bg-neutral-800 dark:bg-[#5f03ff] dark:hover:bg-[#4900cc]'
                    }`}
                  >
                    {c.joined ? 'Joined' : 'Join'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

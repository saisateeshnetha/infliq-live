/**
 * @module views/components/AppShellView.tsx
 * Shared application shell and layout component (AppShellView).
 */
import type { ReactNode } from 'react';
import { MessageCircle } from 'lucide-react';
import logoBlack from '../../assets/logo-black.svg';
import { useAppTranslation } from '../../lib/i18n';
import { PRIMARY_NAV_ITEMS, MOBILE_TAB_ITEMS, ROUTES } from '../../models/NavigationModel';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { useAppSelector } from '../../store/hooks';
import type { ChatThread, NotificationItem, RouteId } from '../../types';
import { BrandMark } from './BrandMark';
import { FigmaIcon } from './FigmaIcon';
import { ThemeToggle } from './ThemeToggle';
import { NotificationsPopover } from './NotificationsPopover';
import { UserDropdownMenu } from './UserDropdownMenu';

function NavIcon({ id, active }: { id: RouteId | 'create'; active: boolean }) {
  let src = FIGMA_ICONS.navExplore;
  if (id === ROUTES.EXPLORE) {
    src = active ? FIGMA_ICONS.navExploreActive : FIGMA_ICONS.navExplore;
  } else if (id === ROUTES.FEED) {
    src = active ? FIGMA_ICONS.navFeed : FIGMA_ICONS.navFeedInactive;
  } else if (id === ROUTES.VIDEOS) {
    src = active ? FIGMA_ICONS.navVideosActive : FIGMA_ICONS.navVideos;
  } else if (id === ROUTES.COMMUNITY) {
    src = FIGMA_ICONS.navCommunity;
  } else if (id === ROUTES.BUZZ) {
    src = active ? FIGMA_ICONS.navBuzzActive : FIGMA_ICONS.navBuzz;
  }

  return <FigmaIcon src={src} mode="mask" className="h-[20px] w-[20px]" />;
}

interface AppShellViewProps {
  route: RouteId;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (route: RouteId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenCreate: () => void;
  chats: ChatThread[];
  onOpenChatThread: (chatId: string) => void;
  showMessagesRail?: boolean;
  isVisionMode?: boolean;
  isVisionWatching?: boolean;
  onVisionBack?: () => void;
  hideLeftNav?: boolean;
  rightRail?: ReactNode;
  showNotifPopover: boolean;
  onToggleNotifPopover: () => void;
  showUserMenu: boolean;
  onToggleUserMenu: () => void;
  onCloseMenus: () => void;
  notifications: NotificationItem[];
  onAcceptNotification: (id: string) => void;
  onOpenSettings: (section?: string) => void;
  onSignOut: () => void;
  children: ReactNode;
}

export function AppShellView({
  route,
  isDark,
  onToggleTheme,
  onNavigate,
  searchQuery,
  onSearchChange,
  onOpenCreate,
  chats,
  onOpenChatThread,
  showMessagesRail = true,
  isVisionMode = false,
  isVisionWatching = false,
  onVisionBack,
  hideLeftNav = false,
  rightRail = null,
  showNotifPopover,
  onToggleNotifPopover,
  showUserMenu,
  onToggleUserMenu,
  onCloseMenus,
  notifications,
  onAcceptNotification,
  onOpenSettings,
  onSignOut,
  children,
}: AppShellViewProps) {
  const authUser = useAppSelector((s) => s.auth.user);
  const { t } = useAppTranslation();
  return (
    <div className="min-h-screen bg-white text-black transition-colors dark:bg-[#0c0a1d] dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#5f03ff] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      {/* Subtle Figma top ambient gradient wash */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[160px] bg-gradient-to-b from-[#f2f2f2]/85 via-white/30 to-transparent dark:from-[#0c0a1d] dark:via-transparent" />

      {/* ================= DESKTOP & TABLET TOP HEADER ================= */}
      <header className="sticky top-0 z-40 hidden md:flex h-[82px] items-center justify-between gap-4 bg-white/85 px-6 backdrop-blur-md dark:bg-[#0c0a1d]/90">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate(ROUTES.FEED)}
            className="cursor-pointer text-left"
          >
            <BrandMark variant="header" isDark={isDark} />
          </button>

          {isVisionWatching && (
            <button
              type="button"
              onClick={onVisionBack}
              aria-label="Back to Vision browse"
              className="ml-8 inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-[#f7f7f8] text-black transition hover:bg-black/5 dark:border-white/15 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
            >
              <FigmaIcon src={FIGMA_ICONS.visionChevronBack} mode="mask" className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Center Search + New Post / Upload Video */}
        <div
          className={`flex flex-1 items-center gap-4 ${
            isVisionMode ? 'max-w-[780px]' : 'max-w-[752px]'
          }`}
        >
          <label
            className={`flex flex-1 items-center gap-3 bg-white px-4 focus-within:border-[#5f03ff] dark:bg-[#1b192e] ${
              isVisionMode
                ? 'h-[50px] rounded-[15px] border border-[#d0d5dd] dark:border-white/15'
                : 'h-[43px] rounded-[10px] border border-[#c8c8c8] dark:border-[#33304a]'
            }`}
          >
            <FigmaIcon
              src={FIGMA_ICONS.searchBold}
              mode="mask"
              className="h-[18px] w-[18px] text-[#494949] dark:text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={isVisionMode ? 'Search videos, creators and more' : 'Search'}
              className="w-full bg-transparent text-[14px] font-light text-black outline-none placeholder:text-[#787878] dark:text-slate-100 dark:placeholder:text-slate-400"
            />
            {isVisionMode && (
              <FigmaIcon
                src={FIGMA_ICONS.filterLines}
                mode="mask"
                className="h-[18px] w-[18px] text-[#475467] dark:text-slate-300"
              />
            )}
          </label>

          <button
            type="button"
            onClick={onOpenCreate}
            className={`inline-flex shrink-0 items-center justify-center gap-2 bg-black font-medium text-white transition hover:bg-neutral-800 dark:bg-[#5f03ff] dark:hover:bg-[#4900cc] cursor-pointer ${
              isVisionMode
                ? 'h-[44px] w-[156px] rounded-[15px] text-[15px]'
                : 'h-[43px] w-[132px] rounded-[10px] text-[16px]'
            }`}
          >
            <FigmaIcon src={FIGMA_ICONS.plusSolid} mode="mask" className="h-[20px] w-[20px] text-white" />
            <span>{isVisionMode ? t('nav.uploadVideo', 'Upload video') : t('common.newPost', 'New post')}</span>
          </button>
        </div>

        {/* Right Controls: Theme Toggle + Notifications + Avatar */}
        <div className="relative flex items-center gap-3">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />

          <button
            type="button"
            onClick={onToggleNotifPopover}
            aria-label="Notifications"
            className="relative inline-flex h-[43px] w-[43px] items-center justify-center rounded-full bg-[#efefef] text-black transition hover:bg-[#e4e4e7] dark:bg-[#1e1d30] dark:text-slate-100 dark:hover:bg-[#292740] cursor-pointer"
          >
            <FigmaIcon src={FIGMA_ICONS.notifBell} mode="mask" className="h-[20px] w-[18px]" />
            <span className="absolute top-[9px] right-[10px] h-2 w-2 rounded-full bg-[#ff049f]" />
          </button>

          <button
            type="button"
            onClick={onToggleUserMenu}
            aria-label="Account menu"
            className="h-[43px] w-[43px] overflow-hidden rounded-full bg-[#f2eefd] ring-2 ring-transparent transition hover:ring-[#5f03ff] cursor-pointer"
          >
            <img
              src={authUser?.avatar || logoBlack}
              alt={authUser?.name || authUser?.username || 'Account'}
              className="h-full w-full object-cover"
            />
          </button>

          {showNotifPopover && (
            <NotificationsPopover
              notifications={notifications}
              onAccept={onAcceptNotification}
              onViewAll={() => onNavigate(ROUTES.NOTIFICATIONS)}
              onClose={onCloseMenus}
            />
          )}

          {showUserMenu && (
            <UserDropdownMenu onOpenSettings={onOpenSettings} onSignOut={onSignOut} />
          )}
        </div>
      </header>

      {/* ================= MOBILE TOP HEADER ================= */}
      <header className="sticky top-0 z-40 flex md:hidden h-14 items-center justify-between border-b border-black/5 bg-white/95 px-4 backdrop-blur dark:border-white/10 dark:bg-[#0c0a1d]/95">
        <button
          type="button"
          onClick={() => onNavigate(ROUTES.MESSAGES)}
          aria-label="Messages"
          className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#efefef] text-black dark:bg-[#1e1d30] dark:text-slate-100 cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#ff049f]" />
        </button>

        <button
          type="button"
          onClick={() => onNavigate(ROUTES.FEED)}
          className="text-lg font-extrabold tracking-tight text-black dark:text-white cursor-pointer"
        >
          INFLIQ
        </button>

        <div className="flex items-center gap-1.5">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />
          <button
            type="button"
            onClick={() => onNavigate(ROUTES.NOTIFICATIONS)}
            aria-label="Notifications"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#efefef] text-black dark:bg-[#1e1d30] dark:text-slate-100 cursor-pointer"
          >
            <FigmaIcon src={FIGMA_ICONS.notifBell} mode="mask" className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#ff049f]" />
          </button>
        </div>
      </header>

      {/* ================= MAIN WORKSPACE BODY ================= */}
      <div className="relative mx-auto flex max-w-[1728px] items-start">
        {/* Left Navigation & Messages Rail (Desktop & Tablet) */}
        {!hideLeftNav && (
          <aside className="sticky top-[82px] hidden md:flex h-[calc(100vh-82px)] w-[228px] lg:w-[276px] xl:w-[292px] shrink-0 flex-col justify-between px-6 py-4">
            <div className="flex min-h-0 flex-1 flex-col">
              <nav className="space-y-1.5" aria-label="Primary">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const active = route === item.id;
                  const visionActive = active && isVisionMode;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => item.id !== 'create' && onNavigate(item.id)}
                      className={`flex items-center gap-3.5 transition cursor-pointer ${
                        isVisionMode
                          ? 'h-[46px] w-[208px] rounded-[15px] px-4 text-[14px]'
                          : 'h-[43px] w-[172px] rounded-[9px] px-3.5 text-[15px]'
                      } ${
                        visionActive
                          ? 'bg-[#f2eefd] font-semibold text-[#5f03ff] dark:bg-[#5f03ff]/20 dark:text-[#b794ff]'
                          : active
                            ? 'bg-[#d9d9d9]/45 font-bold text-black dark:bg-[#1e1d30] dark:text-white'
                            : 'font-normal text-[#200e32] hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/5'
                      }`}
                    >
                      <NavIcon id={item.id} active={active} />
                      <span>{t(`nav.${item.id}`, item.label)}</span>
                    </button>
                  );
                })}
              </nav>

              {showMessagesRail && !isVisionMode && (
                <>
                  <div className="my-4 border-t border-dashed border-[#d0d5dd] dark:border-white/15" />
                  <h3 className="mb-2.5 px-1 text-[15px] font-bold text-black dark:text-white">
                    {t('nav.messages', 'Messages')}
                  </h3>

                  <div className="no-scrollbar min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1">
                    {chats.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          onOpenChatThread(c.id);
                          onNavigate(ROUTES.MESSAGES);
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-[10px] px-1.5 py-1.5 text-left transition hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <div className="relative shrink-0">
                            <img
                              src={c.avatar}
                              alt={c.name}
                              className="h-9 w-9 rounded-full object-cover"
                            />
                            {c.statusDot && (
                              <span
                                className={`absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#0c0a1d] ${
                                  c.statusDot === 'red' ? 'bg-[#f53f60]' : 'bg-[#12b76a]'
                                }`}
                              />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-semibold text-black dark:text-slate-100">
                              {c.name}
                            </p>
                            <p className="truncate text-[11px] text-[#737373] dark:text-slate-400">
                              {c.preview}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-[10px] italic text-[#8e8e93]">
                          {c.time}
                        </span>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(ROUTES.MESSAGES)}
                    className="mt-3 inline-flex h-[40px] w-full shrink-0 items-center justify-center gap-2 rounded-[8px] border border-[#d0d5dd] bg-[#f9fafb] text-[13px] font-semibold text-black transition hover:border-[#5f03ff] hover:text-[#5f03ff] dark:border-white/15 dark:bg-[#1e1d30] dark:text-slate-100 cursor-pointer"
                  >
                    <FigmaIcon src={FIGMA_ICONS.newChat} mode="mask" className="h-[18px] w-[18px]" />
                    <span>{t('nav.newChat', 'New Chat')}</span>
                  </button>
                </>
              )}
            </div>

            {isVisionMode && (
              <div className="pt-4 text-[11px] text-[#737373] dark:text-slate-400">
                <p>© 2026 INFLIQ</p>
                <p className="mt-1">Privacy · Terms · Help</p>
              </div>
            )}
          </aside>
        )}

        {/* Center Main Content */}
        <main
          id="main-content"
          className={`min-w-0 flex-1 ${
            route === ROUTES.MESSAGES ? 'pb-16 md:pb-0' : 'pb-24 md:pb-8'
          }`}
        >
          {children}
        </main>

        {/* Optional Desktop Right Rail */}
        {rightRail}
      </div>

      {/* ================= MOBILE BOTTOM GLASS TAB BAR ================= */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 flex md:hidden h-16 items-center justify-around border-t border-black/10 bg-white/85 px-2 backdrop-blur-lg dark:border-white/10 dark:bg-[#0c0a1d]/90"
      >
        {MOBILE_TAB_ITEMS.map((tab) => {
          const isCreate = tab.id === 'create';
          const active = route === tab.id;

          if (isCreate) {
            return (
              <button
                key={tab.id}
                type="button"
                onClick={onOpenCreate}
                aria-label="Create post"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#5f03ff] text-white shadow-md shadow-[#5f03ff]/30 cursor-pointer"
              >
                <FigmaIcon src={FIGMA_ICONS.plusSolid} mode="mask" className="h-5 w-5 text-white" />
              </button>
            );
          }

          if (tab.icon === 'avatar') {
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(ROUTES.PROFILE)}
                aria-label="Profile"
                className={`h-8 w-8 overflow-hidden rounded-full ring-2 cursor-pointer ${
                  active ? 'ring-[#5f03ff]' : 'ring-transparent'
                }`}
              >
                <img
                  src={authUser?.avatar || logoBlack}
                  alt={authUser?.name || authUser?.username || 'Profile'}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          }

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => tab.id !== 'create' && onNavigate(tab.id)}
              aria-label={tab.label}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl cursor-pointer ${
                active
                  ? 'bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#a78bfa]'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <NavIcon id={tab.id} active={active} />
            </button>
          );
        })}
      </nav>
    </div>
  );
}

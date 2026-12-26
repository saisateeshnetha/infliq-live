/**
 * @module App.tsx
 * Root application router, lazy module loading, global modal orchestration, and error boundary shell.
 */
import { Suspense, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useDebouncedValue } from './hooks/useDebouncedValue';
import { useRealtimeSync } from './hooks/useRealtimeSync';
import { ROUTES } from './models/NavigationModel';
import { ROUTE_PATHS } from './routes/routePaths';
import { PublicRoute } from './routes/PublicRoute';
import { PrivateRoute } from './routes/PrivateRoute';
import { PageLoader } from './routes/PageLoader';
import { lazyWithRetry } from './routes/lazyWithRetry';
import { AppErrorBoundary } from './views/components/common/ErrorBoundary';
import { NetworkStatusBanner } from './views/components/common/NetworkStatusBanner';

import { useThemeController } from './controllers/useThemeController';
import { useNavigationController } from './controllers/useNavigationController';
import { useAuthController } from './controllers/useAuthController';
import { useFeedController } from './controllers/useFeedController';
import { useExploreController } from './controllers/useExploreController';
import { useVideosController } from './controllers/useVideosController';
import { useCommunityController } from './controllers/useCommunityController';
import { useCreationController } from './controllers/useCreationController';
import { useMessagingController } from './controllers/useMessagingController';
import { useProfileSettingsController } from './controllers/useProfileSettingsController';

import { AppShellView } from './views/components/AppShellView';
import { RightRailView } from './views/components/RightRailView';

import { SplashView } from './views/auth/SplashView';
import { LoginView } from './views/auth/LoginView';
import { RegisterView } from './views/auth/RegisterView';
import { ForgotPasswordView } from './views/auth/ForgotPasswordView';

import { PrivacyConsentBanner } from './views/components/common/PrivacyConsentBanner';
import type { FooterLink } from './types';

// Lazy-loaded modules with retry for production code-splitting & CDN resilience
const FeedView = lazyWithRetry(() =>
  import('./views/feed/FeedView').then((m) => ({ default: m.FeedView }))
);
const PostDetailModal = lazyWithRetry(() =>
  import('./views/feed/PostDetailModal').then((m) => ({ default: m.PostDetailModal }))
);
const StoryViewerModal = lazyWithRetry(() =>
  import('./views/feed/StoryViewerModal').then((m) => ({ default: m.StoryViewerModal }))
);
const BuzzView = lazyWithRetry(() =>
  import('./views/feed/BuzzView').then((m) => ({ default: m.BuzzView }))
);
const ExploreView = lazyWithRetry(() =>
  import('./views/explore/ExploreView').then((m) => ({ default: m.ExploreView }))
);
const EventDetailModal = lazyWithRetry(() =>
  import('./views/explore/EventDetailModal').then((m) => ({ default: m.EventDetailModal }))
);
const SharePostModal = lazyWithRetry(() =>
  import('./views/explore/SharePostModal').then((m) => ({ default: m.SharePostModal }))
);
const CommunityHomeView = lazyWithRetry(() =>
  import('./views/community/CommunityHomeView').then((m) => ({ default: m.CommunityHomeView }))
);
const NotificationsAllView = lazyWithRetry(() =>
  import('./views/messaging/NotificationsAllView').then((m) => ({
    default: m.NotificationsAllView,
  }))
);
const ProfileView = lazyWithRetry(() =>
  import('./views/profile/ProfileView').then((m) => ({ default: m.ProfileView }))
);
const NewPostTypeModal = lazyWithRetry(() =>
  import('./views/creation/NewPostTypeModal').then((m) => ({ default: m.NewPostTypeModal }))
);
const VideosHubView = lazyWithRetry(() =>
  import('./views/videos/VideosHubView').then((m) => ({ default: m.VideosHubView }))
);
const CommunityDirectoryView = lazyWithRetry(() =>
  import('./views/community/CommunityDirectoryView').then((m) => ({
    default: m.CommunityDirectoryView,
  }))
);
const CreatePostStudioView = lazyWithRetry(() =>
  import('./views/creation/CreatePostStudioView').then((m) => ({
    default: m.CreatePostStudioView,
  }))
);
const GoLiveView = lazyWithRetry(() =>
  import('./views/creation/GoLiveView').then((m) => ({ default: m.GoLiveView }))
);
const MessagesInboxView = lazyWithRetry(() =>
  import('./views/messaging/MessagesInboxView').then((m) => ({ default: m.MessagesInboxView }))
);
const SettingsLayoutView = lazyWithRetry(() =>
  import('./views/profile/SettingsLayoutView').then((m) => ({ default: m.SettingsLayoutView }))
);
const PublicProfileModal = lazyWithRetry(() =>
  import('./views/profile/PublicProfileModal').then((m) => ({ default: m.PublicProfileModal }))
);

export default function App() {
  const { isDark, toggleTheme } = useThemeController();
  const nav = useNavigationController();
  const auth = useAuthController({
    onLoginSuccess: () => nav.navigate(ROUTES.FEED),
    onLogoutSuccess: () => nav.navigate(ROUTES.LOGIN),
  });
  const feed = useFeedController();
  const explore = useExploreController();
  const videos = useVideosController();
  const community = useCommunityController();
  const creation = useCreationController();
  const messaging = useMessagingController();
  const profile = useProfileSettingsController();
  const [viewingProfileId, setViewingProfileId] = useState<string | null>(null);
  useRealtimeSync(auth.isAuthenticated, auth.accessToken);
  const debouncedQuery = useDebouncedValue(nav.searchQuery.trim().toLowerCase(), 180);

  useEffect(() => {
    const ROUTE_TITLES: Record<string, string> = {
      [ROUTES.FEED]: 'Feed — INFLIQ',
      [ROUTES.EXPLORE]: 'Explore — INFLIQ',
      [ROUTES.VIDEOS]: 'Videos & Shorts — INFLIQ',
      [ROUTES.COMMUNITY]: 'Community — INFLIQ',
      [ROUTES.BUZZ]: 'Buzz — INFLIQ',
      [ROUTES.MESSAGES]: 'Messages — INFLIQ',
      [ROUTES.NOTIFICATIONS]: 'Notifications — INFLIQ',
      [ROUTES.PROFILE]: 'Profile — INFLIQ',
      [ROUTES.SETTINGS]: 'Settings — INFLIQ',
      [ROUTES.LOGIN]: 'Sign In — INFLIQ',
      [ROUTES.REGISTER]: 'Create Account — INFLIQ',
      [ROUTES.FORGOT]: 'Reset Password — INFLIQ',
    };
    document.title = ROUTE_TITLES[nav.route] || 'INFLIQ — Connects in an instant';
  }, [nav.route]);

  const filteredPosts = useMemo(() => {
    if (!debouncedQuery) return feed.posts;
    return feed.posts.filter(
      (p) =>
        p.author.toLowerCase().includes(debouncedQuery) ||
        p.caption.toLowerCase().includes(debouncedQuery) ||
        p.hashtags.some((h) => h.toLowerCase().includes(debouncedQuery))
    );
  }, [debouncedQuery, feed.posts]);

  const filteredPulsePins = useMemo(() => {
    if (!debouncedQuery) return explore.globalPulsePins;
    return explore.globalPulsePins.filter(
      (p) =>
        p.title.toLowerCase().includes(debouncedQuery) ||
        (p.description ?? '').toLowerCase().includes(debouncedQuery)
    );
  }, [debouncedQuery, explore.globalPulsePins]);

  const filteredVerifiedPins = useMemo(() => {
    if (!debouncedQuery) return explore.verifiedPins;
    return explore.verifiedPins.filter(
      (p) =>
        p.author.toLowerCase().includes(debouncedQuery) ||
        (p.caption ?? '').toLowerCase().includes(debouncedQuery)
    );
  }, [debouncedQuery, explore.verifiedPins]);

  const filteredHashtags = useMemo(() => {
    if (!debouncedQuery) return explore.filteredHashtags;
    return explore.filteredHashtags.filter(
      (h) =>
        h.tag.toLowerCase().includes(debouncedQuery) ||
        (h.category ?? '').toLowerCase().includes(debouncedQuery)
    );
  }, [debouncedQuery, explore.filteredHashtags]);

  const openSettings = (section = 'personal-info') => {
    profile.setSettingsSection(section);
    profile.setMobileSettingsDetailOpen(section !== 'menu');
    nav.navigate(ROUTES.SETTINGS);
  };

  const handleSelectPostType = (typeId: string) => {
    nav.setShowNewPostTypeModal(false);
    if (typeId === 'live') {
      nav.navigate(ROUTES.GO_LIVE);
      return;
    }
    creation.setPostKind(typeId);
    creation.setStep('dropzone');
    nav.navigate(ROUTES.CREATE_STUDIO);
  };

  const showRightRail =
    nav.route === ROUTES.FEED ||
    nav.route === ROUTES.EXPLORE ||
    nav.route === ROUTES.BUZZ ||
    (nav.route === ROUTES.COMMUNITY && community.viewMode === 'home') ||
    (nav.route === ROUTES.VIDEOS && videos.mode === 'shorts');

  const rightRailNode: ReactNode = showRightRail ? (
    <RightRailView
      requests={feed.requests}
      popularProfiles={feed.popularProfiles}
      onAcceptRequest={feed.acceptRequest}
      onDeclineRequest={feed.declineRequest}
      onToggleFollow={feed.toggleFollowProfile}
      onOpenProfile={(userId) => setViewingProfileId(userId)}
      onViewAllRequests={() => nav.navigate(ROUTES.NOTIFICATIONS)}
    />
  ) : null;

  const isCommunityDirectory =
    nav.route === ROUTES.COMMUNITY && community.viewMode === 'directory';

  const shellElement = isCommunityDirectory ? (
    <Outlet />
  ) : (
    <AppShellView
      route={nav.route}
      isDark={isDark}
      onToggleTheme={toggleTheme}
      onNavigate={nav.navigate}
      searchQuery={nav.searchQuery}
      onSearchChange={nav.setSearchQuery}
      onOpenCreate={() => nav.setShowNewPostTypeModal(true)}
      chats={messaging.chats}
      onOpenChatThread={(chatId) => {
        messaging.setActiveChatId(chatId);
        messaging.setMobileThreadOpen(true);
      }}
      showMessagesRail={
        nav.route !== ROUTES.MESSAGES &&
        nav.route !== ROUTES.CREATE_STUDIO &&
        !(nav.route === ROUTES.COMMUNITY && community.viewMode === 'directory')
      }
      isVisionMode={nav.route === ROUTES.VIDEOS && videos.mode === 'vision'}
      isVisionWatching={
        nav.route === ROUTES.VIDEOS && videos.mode === 'vision' && Boolean(videos.watchingVideo)
      }
      onVisionBack={() => videos.setWatchingVideo(null)}
      rightRail={rightRailNode}
      showNotifPopover={nav.showNotifPopover}
      onToggleNotifPopover={nav.toggleNotifPopover}
      showUserMenu={nav.showUserMenu}
      onToggleUserMenu={nav.toggleUserMenu}
      onCloseMenus={nav.closeMenus}
      notifications={messaging.notifications}
      onAcceptNotification={messaging.acceptNotification}
      onOpenSettings={openSettings}
      onSignOut={auth.handleLogout}
    >
      <Outlet />
    </AppShellView>
  );

  return (
    <AppErrorBoundary resetKeys={[nav.route]}>
      <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* ================= PUBLIC AUTH ROUTES ================= */}
        <Route element={<PublicRoute />}>
          <Route
            path={ROUTE_PATHS.splash}
            element={<SplashView onContinue={() => nav.navigate(ROUTES.LOGIN)} />}
          />
          <Route
            path={ROUTE_PATHS.login}
            element={
              <LoginView
                auth={auth}
                isDark={isDark}
                onToggleTheme={toggleTheme}
                onForgotPassword={() => nav.navigate(ROUTES.FORGOT_PASSWORD)}
                onSignUp={() => nav.navigate(ROUTES.REGISTER)}
                onFooterNavigate={(link: FooterLink) => {
                  if (link.section) {
                    openSettings(link.section);
                  } else {
                    nav.navigate(link.route);
                  }
                }}
              />
            }
          />
          <Route
            path={ROUTE_PATHS.register}
            element={
              <RegisterView
                auth={auth}
                isDark={isDark}
                onToggleTheme={toggleTheme}
                onBackToLogin={() => nav.navigate(ROUTES.LOGIN)}
              />
            }
          />
          <Route
            path={ROUTE_PATHS['forgot-password']}
            element={
              <ForgotPasswordView
                auth={auth}
                isDark={isDark}
                onToggleTheme={toggleTheme}
                onBackToLogin={() => nav.navigate(ROUTES.LOGIN)}
              />
            }
          />
        </Route>

        {/* ================= PRIVATE STANDALONE ROUTES ================= */}
        <Route element={<PrivateRoute />}>
          <Route
            path={ROUTE_PATHS['go-live']}
            element={<GoLiveView creation={creation} onClose={() => nav.navigate(ROUTES.FEED)} />}
          />
          <Route
            path={ROUTE_PATHS['create-studio']}
            element={
              <CreatePostStudioView
                creation={creation}
                isDark={isDark}
                onToggleTheme={toggleTheme}
                onOpenNotifications={() => nav.navigate(ROUTES.NOTIFICATIONS)}
                onClose={() => nav.navigate(ROUTES.FEED)}
              />
            }
          />
          <Route
            path={ROUTE_PATHS.settings}
            element={
              <SettingsLayoutView
                ctrl={profile}
                isDark={isDark}
                onToggleTheme={toggleTheme}
                onBackToApp={() => nav.navigate(auth.isAuthenticated ? ROUTES.PROFILE : ROUTES.LOGIN)}
              />
            }
          />

          {/* ================= PRIVATE APP SHELL ROUTES ================= */}
          <Route element={shellElement}>
            <Route
              path={ROUTE_PATHS.feed}
              element={
                <FeedView
                  stories={feed.stories}
                  posts={filteredPosts}
                  mobileFeedMode={feed.mobileFeedMode}
                  onChangeMobileFeedMode={feed.setMobileFeedMode}
                  onOpenStory={(idx) => feed.setActiveStoryIndex(idx)}
                  onOpenPostModal={(post) => feed.setActivePostModal(post)}
                  onToggleLike={feed.toggleLikePost}
                  onOpenCreateStory={() => handleSelectPostType('story')}
                  onOpenProfile={(userId) => setViewingProfileId(userId)}
                />
              }
            />
            <Route
              path={ROUTE_PATHS.explore}
              element={
                <ExploreView
                  activeTab={explore.activeTab}
                  onSelectTab={explore.setActiveTab}
                  hashtagFilter={explore.hashtagFilter}
                  onSelectHashtagFilter={explore.setHashtagFilter}
                  globalPulsePins={filteredPulsePins}
                  verifiedPins={filteredVerifiedPins}
                  filteredHashtags={filteredHashtags}
                  onSelectEvent={(ev) => explore.setSelectedEvent(ev)}
                  onSelectVerifiedPin={(pin) => explore.setSelectedVerifiedPin(pin)}
                />
              }
            />
            <Route path={ROUTE_PATHS.videos} element={<VideosHubView videos={videos} />} />
            <Route
              path={ROUTE_PATHS.community}
              element={
                community.viewMode === 'directory' ? (
                  <CommunityDirectoryView
                    community={community}
                    isDark={isDark}
                    onToggleTheme={toggleTheme}
                    onOpenNotifications={() => nav.navigate(ROUTES.NOTIFICATIONS)}
                  />
                ) : (
                  <CommunityHomeView community={community} />
                )
              }
            />
            <Route
              path={ROUTE_PATHS.buzz}
              element={
                <BuzzView
                  buzzItems={
                    debouncedQuery
                      ? feed.buzzItems.filter((b) =>
                          b.alt.toLowerCase().includes(debouncedQuery)
                        )
                      : feed.buzzItems
                  }
                />
              }
            />
            <Route
              path={ROUTE_PATHS.messages}
              element={
                <MessagesInboxView messaging={messaging} onBack={() => nav.navigate(ROUTES.FEED)} />
              }
            />
            <Route
              path={ROUTE_PATHS.notifications}
              element={
                <NotificationsAllView
                  notifications={messaging.notifications}
                  onAccept={messaging.acceptNotification}
                  onBack={() => nav.navigate(ROUTES.FEED)}
                />
              }
            />
            <Route
              path={ROUTE_PATHS.profile}
              element={
                <ProfileView
                  profileCtrl={profile}
                  onEditProfile={() => openSettings('personal-info')}
                  onOpenSettingsMenu={() => {
                    profile.setMobileSettingsDetailOpen(false);
                    nav.navigate(ROUTES.SETTINGS);
                  }}
                  onOpenNotifications={() => nav.navigate(ROUTES.NOTIFICATIONS)}
                />
              }
            />
          </Route>
        </Route>

        {/* ================= ROOT & FALLBACK REDIRECTS ================= */}
        <Route
          path="/"
          element={
            <Navigate to={auth.isAuthenticated ? ROUTE_PATHS.feed : ROUTE_PATHS.login} replace />
          }
        />
        <Route
          path="*"
          element={
            <Navigate to={auth.isAuthenticated ? ROUTE_PATHS.feed : ROUTE_PATHS.login} replace />
          }
        />
      </Routes>

      {/* Global Authenticated Modals */}
      <NewPostTypeModal
        open={nav.showNewPostTypeModal}
        postTypes={creation.postTypes}
        onSelectType={handleSelectPostType}
        onClose={() => nav.setShowNewPostTypeModal(false)}
      />

      <PostDetailModal
        post={feed.activePostModal}
        commentInput={feed.commentInput}
        onChangeComment={feed.setCommentInput}
        onAddComment={feed.addComment}
        onToggleLike={feed.toggleLikePost}
        onClose={() => feed.setActivePostModal(null)}
      />

      <StoryViewerModal
        stories={feed.stories}
        activeIndex={feed.activeStoryIndex}
        onSelectIndex={feed.setActiveStoryIndex}
        onClose={() => feed.setActiveStoryIndex(null)}
        onOpenCreateStory={() => {
          feed.setActiveStoryIndex(null);
          handleSelectPostType('story');
        }}
      />

      <EventDetailModal
        event={explore.selectedEvent}
        bookedEventId={explore.bookedEventId}
        onBookEvent={(id) => explore.setBookedEventId(id)}
        onClose={() => explore.setSelectedEvent(null)}
      />

      <SharePostModal
        pin={explore.selectedVerifiedPin}
        friends={explore.shareFriends}
        selectedFriends={explore.selectedFriends}
        onToggleFriend={explore.toggleShareFriend}
        shareNote={explore.shareNote}
        onChangeNote={explore.setShareNote}
        shareSent={explore.shareSent}
        onSend={explore.sendShare}
        onClose={() => explore.setSelectedVerifiedPin(null)}
      />

      <PrivacyConsentBanner />
      <NetworkStatusBanner />
      <PublicProfileModal
        userId={viewingProfileId}
        onClose={() => setViewingProfileId(null)}
      />
    </Suspense>
    </AppErrorBoundary>
  );
}

/**
 * @module controllers/useProfileSettingsController.ts
 * Controller hook managing Profile, Preferences, Security, Privacy, Verification, and Account Tools.
 */
import { useCallback, useEffect, useMemo } from 'react';
import toast from 'react-hot-toast';
import { i18n } from '../lib/i18n';
import { resolveMediaUrl } from '../lib/mediaUrl';
import {
  useChangePasswordMutation,
  useDeactivateAccountMutation,
  useDeleteProfileAccountMutation,
  useGetAuthSessionsQuery,
  useGetFeedPostsQuery,
  useGetFollowersListQuery,
  useGetFollowingListQuery,
  useGetMeQuery,
  useGetPreferencesQuery,
  useGetSavedPostsQuery,
  useGetSecuritySettingsQuery,
  useGetSocialPrivacyQuery,
  useGetSocialStatsQuery,
  useGetVerificationStatusQuery,
  useRequestDataExportMutation,
  useRevokeAllOtherSessionsMutation,
  useRevokeSessionMutation,
  useSubmitVerificationRequestMutation,
  useSyncFollowProfileMutation,
  useUpdateAccessibilityPreferencesMutation,
  useUpdateAccountTypeMutation,
  useUpdateLanguagePreferenceMutation,
  useUpdateNotificationPreferencesMutation,
  useUpdateProfileMeMutation,
  useUpdateSecuritySettingsMutation,
  useUpdateSocialPrivacyMutation,
} from '../services/infliqApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  hydrateProfileFromApi,
  hydrateTogglesFromApi,
  setMobileSettingsDetailOpen,
  setPersonalForm,
  setProfileTab,
  setSavedNotice,
  setSelectedLanguage,
  setSettingsSection,
  toggleFollowAccount,
  toggleSetting,
} from '../store/slices/profileSlice';
import type { AuthUser, PersonalFormState } from '../types';

export function useProfileSettingsController() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);
  const authUserId = useAppSelector((s) => s.auth.user?.id || '');
  const state = useAppSelector((s) => s.profile);

  const { data: meData } = useGetMeQuery(undefined, { skip: !isAuthenticated });
  const { data: prefData } = useGetPreferencesQuery(undefined, { skip: !isAuthenticated });
  const { data: secData } = useGetSecuritySettingsQuery(undefined, { skip: !isAuthenticated });
  const { data: privData } = useGetSocialPrivacyQuery(undefined, { skip: !isAuthenticated });
  const { data: sessionsData } = useGetAuthSessionsQuery(undefined, { skip: !isAuthenticated });
  const { data: verificationData } = useGetVerificationStatusQuery(undefined, { skip: !isAuthenticated });
  const { data: statsData } = useGetSocialStatsQuery(authUserId, {
    skip: !isAuthenticated || !authUserId,
  });
  const { data: followingData } = useGetFollowingListQuery(authUserId, {
    skip: !isAuthenticated || !authUserId,
  });
  const { data: followersData } = useGetFollowersListQuery(authUserId, {
    skip: !isAuthenticated || !authUserId,
  });
  const { data: myPostsData } = useGetFeedPostsQuery(
    { authorId: authUserId },
    { skip: !isAuthenticated || !authUserId }
  );
  const { data: savedPostsData } = useGetSavedPostsQuery(undefined, {
    skip: !isAuthenticated,
  });

  const [updateProfileMe] = useUpdateProfileMeMutation();
  const [updateNotifications] = useUpdateNotificationPreferencesMutation();
  const [updateLanguage] = useUpdateLanguagePreferenceMutation();
  const [updateAccessibility] = useUpdateAccessibilityPreferencesMutation();
  const [updateSecurity] = useUpdateSecuritySettingsMutation();
  const [changePassword] = useChangePasswordMutation();
  const [revokeSession] = useRevokeSessionMutation();
  const [revokeAllOtherSessions] = useRevokeAllOtherSessionsMutation();
  const [updatePrivacy] = useUpdateSocialPrivacyMutation();
  const [submitVerification] = useSubmitVerificationRequestMutation();
  const [updateAccountType] = useUpdateAccountTypeMutation();
  const [requestDataExport] = useRequestDataExportMutation();
  const [deactivateAccount] = useDeactivateAccountMutation();
  const [deleteAccount] = useDeleteProfileAccountMutation();
  const [syncFollowProfile] = useSyncFollowProfileMutation();

  useEffect(() => {
    if (!meData) return;
    const u = ('user' in meData && meData.user ? meData.user : meData) as AuthUser;
    if (u?.id) {
      dispatch(
        hydrateProfileFromApi({
          name: u.name,
          username: u.username,
          email: u.email,
          phone: u.phone,
          location: u.location,
          bio: u.bio,
          avatar: resolveMediaUrl(u.avatar, true),
        })
      );
    }
  }, [dispatch, meData]);

  useEffect(() => {
    const prefs = prefData?.preferences as
      | {
          notifications?: Record<string, boolean>;
          language?: { appLanguage?: string };
          accessibility?: Record<string, boolean>;
        }
      | undefined;
    if (!prefs) return;
    const next: Record<string, boolean> = {};
    if (prefs.notifications) {
      if (typeof prefs.notifications.pauseAll === 'boolean') {
        next.pushAll = !prefs.notifications.pauseAll;
        next.pauseAllNotifs = prefs.notifications.pauseAll;
      }
      if (typeof prefs.notifications.pushLikesComments === 'boolean') {
        next.likesNotif = prefs.notifications.pushLikesComments;
        next.commentsNotif = prefs.notifications.pushLikesComments;
        next.pushLikesComments = prefs.notifications.pushLikesComments;
      }
      if (typeof prefs.notifications.pushMessagesCalls === 'boolean') {
        next.pushMessagesCalls = prefs.notifications.pushMessagesCalls;
      }
      if (typeof prefs.notifications.pushFollowersRequests === 'boolean') {
        next.followReqNotif = prefs.notifications.pushFollowersRequests;
        next.pushFollowers = prefs.notifications.pushFollowersRequests;
      }
      if (typeof prefs.notifications.pushLiveVideo === 'boolean') {
        next.pushLiveVideo = prefs.notifications.pushLiveVideo;
      }
      if (typeof prefs.notifications.pushRecommendations === 'boolean') {
        next.pushRecommendations = prefs.notifications.pushRecommendations;
      }
      if (typeof prefs.notifications.emailNotifications === 'boolean') {
        next.emailDigest = prefs.notifications.emailNotifications;
        next.emailNotifications = prefs.notifications.emailNotifications;
      }
    }
    if (prefs.accessibility) {
      if (typeof prefs.accessibility.reduceMotion === 'boolean') {
        next.reduceMotion = prefs.accessibility.reduceMotion;
      }
      if (typeof prefs.accessibility.increaseContrast === 'boolean') {
        next.highContrast = prefs.accessibility.increaseContrast;
        next.increaseContrast = prefs.accessibility.increaseContrast;
      }
      if (typeof prefs.accessibility.showCaptions === 'boolean') {
        next.captions = prefs.accessibility.showCaptions;
        next.showCaptions = prefs.accessibility.showCaptions;
      }
      if (typeof prefs.accessibility.autoplayVideos === 'boolean') {
        next.autoplayVideos = prefs.accessibility.autoplayVideos;
      }
      if (typeof prefs.accessibility.imageDescriptions === 'boolean') {
        next.imageDescriptions = prefs.accessibility.imageDescriptions;
      }
    }
    if (Object.keys(next).length > 0) {
      dispatch(hydrateTogglesFromApi(next));
    }
    if (prefs.language?.appLanguage) {
      const normalized = prefs.language.appLanguage.toLowerCase();
      dispatch(setSelectedLanguage(normalized));
      void i18n.changeLanguage(normalized);
    }
  }, [dispatch, prefData]);

  useEffect(() => {
    const sec = secData?.security as
      | { twoFactorEnabled?: boolean; loginAlertsEnabled?: boolean }
      | undefined;
    if (!sec) return;
    dispatch(
      hydrateTogglesFromApi({
        ...(typeof sec.twoFactorEnabled === 'boolean' ? { twoFactor: sec.twoFactorEnabled } : {}),
        ...(typeof sec.loginAlertsEnabled === 'boolean' ? { loginAlerts: sec.loginAlertsEnabled } : {}),
      })
    );
  }, [dispatch, secData]);

  useEffect(() => {
    const priv = privData?.privacy as
      | { privateAccount?: boolean; showActivityStatus?: boolean }
      | undefined;
    if (!priv) return;
    dispatch(
      hydrateTogglesFromApi({
        ...(typeof priv.privateAccount === 'boolean' ? { privateAccount: priv.privateAccount } : {}),
        ...(typeof priv.showActivityStatus === 'boolean'
          ? { activityStatus: priv.showActivityStatus, showActivityStatus: priv.showActivityStatus }
          : {}),
      })
    );
  }, [dispatch, privData]);

  const showSaved = useCallback(
    (msg = 'Changes saved successfully') => {
      dispatch(setSavedNotice(msg));
      toast.success(msg);
      if (state.settingsSection === 'personal-info') {
        void updateProfileMe({
          name: state.personalForm.name,
          username: state.personalForm.username,
          email: state.personalForm.email,
          phone: state.personalForm.phone,
          location: state.personalForm.location,
          bio: state.personalForm.bio,
        });
      }
      setTimeout(() => dispatch(setSavedNotice('')), 2200);
    },
    [dispatch, state.personalForm, state.settingsSection, updateProfileMe]
  );

  const handleToggleSetting = useCallback(
    (key: string) => {
      const nextVal = !state.toggles[key];
      dispatch(toggleSetting(key));

      if (key === 'twoFactor' || key === 'loginAlerts') {
        void updateSecurity({
          twoFactorEnabled: key === 'twoFactor' ? nextVal : state.toggles.twoFactor,
          loginAlertsEnabled: key === 'loginAlerts' ? nextVal : state.toggles.loginAlerts,
        });
      } else if (
        key === 'pushAll' ||
        key === 'pauseAllNotifs' ||
        key === 'likesNotif' ||
        key === 'commentsNotif' ||
        key === 'pushLikesComments' ||
        key === 'pushMessagesCalls' ||
        key === 'mentionsNotif' ||
        key === 'followReqNotif' ||
        key === 'pushFollowers' ||
        key === 'pushLiveVideo' ||
        key === 'pushRecommendations' ||
        key === 'emailDigest' ||
        key === 'emailNotifications'
      ) {
        void updateNotifications({
          pauseAll: key === 'pauseAllNotifs' ? nextVal : key === 'pushAll' ? !nextVal : Boolean(state.toggles.pauseAllNotifs),
          pushLikesComments:
            key === 'pushLikesComments' || key === 'likesNotif' || key === 'commentsNotif'
              ? nextVal
              : Boolean(state.toggles.pushLikesComments ?? state.toggles.likesNotif),
          pushMessagesCalls:
            key === 'pushMessagesCalls' ? nextVal : Boolean(state.toggles.pushMessagesCalls),
          pushFollowersRequests:
            key === 'pushFollowers' || key === 'followReqNotif'
              ? nextVal
              : Boolean(state.toggles.pushFollowers ?? state.toggles.followReqNotif),
          pushLiveVideo: key === 'pushLiveVideo' ? nextVal : Boolean(state.toggles.pushLiveVideo),
          pushRecommendations:
            key === 'pushRecommendations' ? nextVal : Boolean(state.toggles.pushRecommendations),
          emailNotifications:
            key === 'emailNotifications' || key === 'emailDigest'
              ? nextVal
              : Boolean(state.toggles.emailNotifications ?? state.toggles.emailDigest),
        });
      } else if (
        key === 'privateAccount' ||
        key === 'activityStatus' ||
        key === 'showActivityStatus' ||
        key === 'connectContacts'
      ) {
        void updatePrivacy({
          privateAccount: key === 'privateAccount' ? nextVal : Boolean(state.toggles.privateAccount),
          showActivityStatus:
            key === 'showActivityStatus' || key === 'activityStatus'
              ? nextVal
              : Boolean(state.toggles.showActivityStatus ?? state.toggles.activityStatus),
        });
      } else if (
        key === 'reduceMotion' ||
        key === 'highContrast' ||
        key === 'increaseContrast' ||
        key === 'captions' ||
        key === 'showCaptions' ||
        key === 'autoplayVideos' ||
        key === 'imageDescriptions'
      ) {
        void updateAccessibility({
          reduceMotion: key === 'reduceMotion' ? nextVal : Boolean(state.toggles.reduceMotion),
          increaseContrast:
            key === 'increaseContrast' || key === 'highContrast'
              ? nextVal
              : Boolean(state.toggles.increaseContrast ?? state.toggles.highContrast),
          showCaptions:
            key === 'showCaptions' || key === 'captions'
              ? nextVal
              : Boolean(state.toggles.showCaptions ?? state.toggles.captions),
          autoplayVideos: key === 'autoplayVideos' ? nextVal : Boolean(state.toggles.autoplayVideos),
          imageDescriptions:
            key === 'imageDescriptions' ? nextVal : Boolean(state.toggles.imageDescriptions),
        });
      }
    },
    [dispatch, state.toggles, updateAccessibility, updateNotifications, updatePrivacy, updateSecurity]
  );

  const handleSelectLanguage = useCallback(
    (lang: string) => {
      dispatch(setSelectedLanguage(lang));
      void i18n.changeLanguage(lang);
      void updateLanguage({ appLanguage: lang });
    },
    [dispatch, updateLanguage]
  );

  const mergedFollowingList = useMemo(() => {
    const raw = (followingData?.following ?? []) as Array<Record<string, unknown>>;
    const apiFollowing = raw.map((u) => ({
      id: String(u.id || ''),
      name: String(u.name || u.username || 'User'),
      handle: `@${String(u.username || 'user')}`,
      bio: String(u.bio || ''),
      verified: Boolean(u.isVerified ?? false),
      avatar: resolveMediaUrl(String(u.avatar || ''), true),
      following: true,
    }));
    const seen = new Set(apiFollowing.map((x) => x.id));
    return [...apiFollowing, ...state.followingList.filter((x) => !seen.has(x.id))];
  }, [followingData, state.followingList]);

  const mergedFollowersList = useMemo(() => {
    const raw = (followersData?.followers ?? []) as Array<Record<string, unknown>>;
    return raw.map((u) => ({
      id: String(u.id || ''),
      name: String(u.name || u.username || 'User'),
      handle: `@${String(u.username || 'user')}`,
      bio: String(u.bio || ''),
      verified: Boolean(u.isVerified ?? false),
      avatar: resolveMediaUrl(String(u.avatar || ''), true),
      following: Boolean(u.isFollowing ?? false),
    }));
  }, [followersData]);

  const myPosts = useMemo(
    () => (Array.isArray(myPostsData?.posts) ? (myPostsData.posts as Array<Record<string, unknown>>) : []),
    [myPostsData]
  );

  const savedPosts = useMemo(
    () => (Array.isArray(savedPostsData?.posts) ? (savedPostsData.posts as Array<Record<string, unknown>>) : []),
    [savedPostsData]
  );

  const handleToggleFollowAccount = useCallback(
    (id: string) => {
      const target = mergedFollowingList.find((a) => a.id === id);
      dispatch(toggleFollowAccount(id));
      void syncFollowProfile({ profileId: id, unfollow: Boolean(target?.following) });
    },
    [dispatch, mergedFollowingList, syncFollowProfile]
  );

  return {
    userProfile: {
      ...state.userProfile,
      stats: {
        ...state.userProfile.stats,
        ...(statsData?.followersCount !== undefined ? { followers: String(statsData.followersCount) } : {}),
        ...(statsData?.followingCount !== undefined ? { following: String(statsData.followingCount) } : {}),
        ...(myPosts.length > 0
          ? {
              posts: String(myPosts.filter((p) => p.type !== 'short').length),
              shorts: String(myPosts.filter((p) => p.type === 'short').length),
            }
          : {}),
      },
    },
    myPosts,
    savedPosts,
    followersList: mergedFollowersList,
    settingsGroups: state.settingsGroups,
    languages: state.languages,
    settingsSection: state.settingsSection,
    setSettingsSection: (s: string) => dispatch(setSettingsSection(s)),
    mobileSettingsDetailOpen: state.mobileSettingsDetailOpen,
    setMobileSettingsDetailOpen: (open: boolean) => dispatch(setMobileSettingsDetailOpen(open)),
    profileTab: state.profileTab,
    setProfileTab: (tab: string) => dispatch(setProfileTab(tab)),
    personalForm: state.personalForm,
    setPersonalForm: (
      next: PersonalFormState | ((prev: PersonalFormState) => PersonalFormState)
    ) => dispatch(setPersonalForm(next)),
    savedNotice: state.savedNotice,
    showSaved,
    toggles: state.toggles,
    toggleSetting: handleToggleSetting,
    selectedLanguage: state.selectedLanguage,
    setSelectedLanguage: handleSelectLanguage,
    followingList: mergedFollowingList,
    toggleFollowAccount: handleToggleFollowAccount,
    sessions: sessionsData?.sessions ?? secData?.sessions ?? [],
    verificationStatus: verificationData,
    changePassword: (currentPassword: string, newPassword: string) =>
      changePassword({ currentPassword, newPassword }),
    revokeSession: (sessionId: string) => revokeSession(sessionId),
    revokeAllOtherSessions: () => revokeAllOtherSessions(),
    submitVerification: (body: Record<string, unknown>) => submitVerification(body),
    updateAccountType: (accountType: 'personal' | 'creator' | 'business') =>
      updateAccountType({ accountType }),
    requestDataExport: () => requestDataExport(),
    deactivateAccount: (reason?: string) => deactivateAccount({ reason }),
    deleteAccount: (reason?: string) => deleteAccount({ reason }),
    updateAvatar: async (avatarUrl: string) => {
      dispatch(hydrateProfileFromApi({ avatar: avatarUrl }));
      await updateProfileMe({ avatar: avatarUrl }).unwrap();
    },
  };
}

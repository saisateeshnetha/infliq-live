/**
 * @module store/slices/profileSlice.ts
 * Redux Toolkit state slice and reducers for the profile module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  LANGUAGES_LIST,
  SETTINGS_GROUPS,
} from '../../models/ProfileSettingsModel';
import type {
  FollowingAccount,
  LanguageOption,
  PersonalFormState,
  SettingGroup,
  SettingsToggles,
  UserProfile,
} from '../../types';

export interface ProfileSliceState {
  userProfile: UserProfile;
  settingsGroups: SettingGroup[];
  languages: LanguageOption[];
  settingsSection: string;
  mobileSettingsDetailOpen: boolean;
  profileTab: string;
  personalForm: PersonalFormState;
  savedNotice: string;
  toggles: SettingsToggles;
  selectedLanguage: string;
  followingList: FollowingAccount[];
}

const EMPTY_PROFILE: UserProfile = {
  name: '',
  headline: '',
  bio: '',
  email: '',
  username: '',
  phone: '',
  location: '',
  avatar: '',
  stats: {
    following: '0',
    followers: '0',
    posts: '0',
    shorts: '0',
  },
  gallery: [],
};

const initialState: ProfileSliceState = {
  userProfile: EMPTY_PROFILE,
  settingsGroups: SETTINGS_GROUPS,
  languages: LANGUAGES_LIST,
  settingsSection: 'personal-info',
  mobileSettingsDetailOpen: true,
  profileTab: 'posts',
  personalForm: {
    name: '',
    username: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
  },
  savedNotice: '',
  toggles: {
    twoFactor: false,
    loginAlerts: true,
    pushAll: true,
    likesNotif: true,
    commentsNotif: true,
    mentionsNotif: true,
    followReqNotif: true,
    emailDigest: true,
    privateAccount: false,
    activityStatus: true,
    allowTagging: true,
    autoDownload: true,
    reduceMotion: false,
    highContrast: false,
    captions: false,
    largeText: false,
  },
  selectedLanguage: (() => {
    try {
      return typeof window !== 'undefined'
        ? window.localStorage.getItem('infliq_language') || 'en-us'
        : 'en-us';
    } catch {
      return 'en-us';
    }
  })(),
  followingList: [],
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setSettingsSection(state, action: PayloadAction<string>) {
      state.settingsSection = action.payload;
    },
    setMobileSettingsDetailOpen(state, action: PayloadAction<boolean>) {
      state.mobileSettingsDetailOpen = action.payload;
    },
    setProfileTab(state, action: PayloadAction<string>) {
      state.profileTab = action.payload;
    },
    setPersonalForm(
      state,
      action: PayloadAction<PersonalFormState | ((prev: PersonalFormState) => PersonalFormState)>
    ) {
      if (typeof action.payload === 'function') {
        state.personalForm = action.payload(state.personalForm);
      } else {
        state.personalForm = action.payload;
      }
    },
    setSavedNotice(state, action: PayloadAction<string>) {
      state.savedNotice = action.payload;
    },
    toggleSetting(state, action: PayloadAction<string>) {
      const key = action.payload;
      state.toggles[key] = !state.toggles[key];
    },
    setSelectedLanguage(state, action: PayloadAction<string>) {
      state.selectedLanguage = action.payload;
    },
    toggleFollowAccount(state, action: PayloadAction<string>) {
      state.followingList = state.followingList.map((a) =>
        a.id === action.payload ? { ...a, following: !a.following } : a
      );
    },
    hydrateProfileFromApi(
      state,
      action: PayloadAction<{
        name?: string;
        username?: string;
        email?: string;
        phone?: string;
        location?: string;
        bio?: string;
        avatar?: string | null;
      }>
    ) {
      const u = action.payload;
      if (u.name !== undefined) {
        state.userProfile.name = u.name;
        state.personalForm.name = u.name;
      }
      if (u.username !== undefined) {
        state.userProfile.username = u.username;
        state.personalForm.username = u.username;
      }
      if (u.email !== undefined) {
        state.userProfile.email = u.email;
        state.personalForm.email = u.email;
      }
      if (u.phone !== undefined) {
        state.userProfile.phone = u.phone;
        state.personalForm.phone = u.phone;
      }
      if (u.location !== undefined) {
        state.userProfile.location = u.location;
        state.personalForm.location = u.location;
      }
      if (u.bio !== undefined) {
        state.userProfile.bio = u.bio;
        state.personalForm.bio = u.bio;
      }
      if (u.avatar) {
        state.userProfile.avatar = u.avatar;
      }
    },
    hydrateTogglesFromApi(state, action: PayloadAction<Partial<SettingsToggles>>) {
      Object.assign(state.toggles, action.payload);
    },
  },
});

export const {
  setSettingsSection,
  setMobileSettingsDetailOpen,
  setProfileTab,
  setPersonalForm,
  setSavedNotice,
  toggleSetting,
  setSelectedLanguage,
  toggleFollowAccount,
  hydrateProfileFromApi,
  hydrateTogglesFromApi,
} = profileSlice.actions;

export default profileSlice.reducer;

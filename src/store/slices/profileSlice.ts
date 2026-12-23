/**
 * @module store/slices/profileSlice.ts
 * Redux Toolkit state slice and reducers for the profile module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  FOLLOWING_ACCOUNTS,
  LANGUAGES_LIST,
  SETTINGS_GROUPS,
  USER_PROFILE,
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

const initialState: ProfileSliceState = {
  userProfile: USER_PROFILE,
  settingsGroups: SETTINGS_GROUPS,
  languages: LANGUAGES_LIST,
  settingsSection: 'personal-info',
  mobileSettingsDetailOpen: true,
  profileTab: 'posts',
  personalForm: {
    name: USER_PROFILE.name,
    username: USER_PROFILE.username,
    email: USER_PROFILE.email,
    phone: USER_PROFILE.phone,
    location: USER_PROFILE.location,
    bio: USER_PROFILE.bio,
  },
  savedNotice: '',
  toggles: {
    twoFactor: true,
    loginAlerts: true,
    pushAll: true,
    likesNotif: true,
    commentsNotif: true,
    mentionsNotif: true,
    followReqNotif: true,
    emailDigest: false,
    privateAccount: false,
    activityStatus: true,
    allowTagging: true,
    autoDownload: true,
    reduceMotion: false,
    highContrast: false,
    captions: true,
    largeText: false,
  },
  selectedLanguage: 'en-us',
  followingList: FOLLOWING_ACCOUNTS,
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
} = profileSlice.actions;

export default profileSlice.reducer;

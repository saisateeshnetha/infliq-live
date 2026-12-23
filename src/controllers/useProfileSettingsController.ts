/**
 * @module controllers/useProfileSettingsController.ts
 * Controller hook managing ProfileSettings state, side effects, and API actions.
 */
import { useCallback } from 'react';
import toast from 'react-hot-toast';
import { i18n } from '../lib/i18n';
import { useUpdateProfileSettingsMutation } from '../services/infliqApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  setMobileSettingsDetailOpen,
  setPersonalForm,
  setProfileTab,
  setSavedNotice,
  setSelectedLanguage,
  setSettingsSection,
  toggleFollowAccount,
  toggleSetting,
} from '../store/slices/profileSlice';
import type { PersonalFormState } from '../types';

export function useProfileSettingsController() {
  const dispatch = useAppDispatch();
  const state = useAppSelector((s) => s.profile);
  const [updateSettingsMutation] = useUpdateProfileSettingsMutation();

  const showSaved = useCallback(
    (msg = 'Changes saved successfully') => {
      dispatch(setSavedNotice(msg));
      toast.success(msg);
      void updateSettingsMutation({ message: msg, toggles: state.toggles });
      setTimeout(() => dispatch(setSavedNotice('')), 2200);
    },
    [dispatch, state.toggles, updateSettingsMutation]
  );

  const handleToggleSetting = useCallback(
    (key: string) => {
      dispatch(toggleSetting(key));
      void updateSettingsMutation({ key, value: !state.toggles[key] });
    },
    [dispatch, state.toggles, updateSettingsMutation]
  );

  return {
    userProfile: state.userProfile,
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
    setSelectedLanguage: (lang: string) => {
      dispatch(setSelectedLanguage(lang));
      void i18n.changeLanguage(lang);
    },
    followingList: state.followingList,
    toggleFollowAccount: (id: string) => dispatch(toggleFollowAccount(id)),
  };
}

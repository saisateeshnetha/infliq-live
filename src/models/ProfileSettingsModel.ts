/**
 * @module models/ProfileSettingsModel.ts
 * Domain configuration constants for Settings groups and supported App Languages.
 */
import type { LanguageOption, SettingGroup } from '../types';

export const SETTINGS_GROUPS: SettingGroup[] = [
  {
    id: 'account',
    title: 'Account Settings',
    hideDesktopTitle: true,
    items: [
      { id: 'personal-info', label: 'Personal Information', icon: 'user' },
      { id: 'password-security', label: 'Password & Security', icon: 'key' },
      { id: 'notifications-pref', label: 'Notification Preferences', icon: 'bell' },
    ],
  },
  {
    id: 'community',
    title: 'Community Settings',
    items: [
      { id: 'friends-social', label: 'Friends & Social', icon: 'users' },
      { id: 'following-list', label: 'Following List', icon: 'user-plus' },
    ],
  },
  {
    id: 'other',
    title: 'Other',
    items: [
      { id: 'faq', label: 'FAQ', icon: 'help-circle' },
      { id: 'help', label: 'Help', icon: 'life-buoy' },
    ],
  },
  {
    id: 'support',
    title: 'More info & Support',
    items: [
      { id: 'about', label: 'About', icon: 'info' },
      { id: 'verified', label: 'Verified', icon: 'badge-check' },
      { id: 'tools', label: 'Tools', icon: 'settings' },
      { id: 'language', label: 'Language', icon: 'languages' },
      { id: 'accessibility', label: 'Accessibility', icon: 'accessibility' },
    ],
  },
];

export const LANGUAGES_LIST: LanguageOption[] = [
  { id: 'en-us', primary: 'English (United States)', secondary: 'English (US)' },
  { id: 'en-uk', primary: 'English (United Kingdom)', secondary: 'English (UK)' },
  { id: 'es', primary: 'Español', secondary: 'Spanish' },
  { id: 'fr', primary: 'Français', secondary: 'French' },
  { id: 'de', primary: 'Deutsch', secondary: 'German' },
  { id: 'pt-br', primary: 'Português (Brasil)', secondary: 'Portuguese (Brazil)' },
  { id: 'id', primary: 'Bahasa Indonesia', secondary: 'Indonesian' },
  { id: 'it', primary: 'Italiano', secondary: 'Italian' },
];

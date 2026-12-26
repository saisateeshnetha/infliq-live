/**
 * @module views/profile/SettingsPanels.tsx
 * User profile and settings view component (SettingsPanels).
 */
import { useRef, useState } from 'react';
import {
  Mail,
  KeyRound,
  ChevronRight,
  Search,
} from 'lucide-react';
import logoBlack from '../../assets/logo-black.svg';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { uploadFileToS3 } from '../../services/s3UploadService';
import type { useProfileSettingsController } from '../../controllers/useProfileSettingsController';
import { refreshAccessToken } from '../../lib/httpClient';
import { useAppTranslation } from '../../lib/i18n';
import { isTokenValid } from '../../lib/tokenManager';
import { registerBrowserPushSubscription } from '../../services/notificationsService';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setRefreshedAccessToken } from '../../store/slices/authSlice';
import { BrandMark } from '../components/BrandMark';
import { FigmaIcon } from '../components/FigmaIcon';
import { VerifiedBadge } from '../components/VerifiedBadge';

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onChange}
      className={`h-[26px] w-[46px] shrink-0 rounded-full p-0.5 transition cursor-pointer ${
        checked ? 'bg-[#5f03ff]' : 'bg-[#d4d4d8] dark:bg-slate-700'
      }`}
    >
      <span
        className={`block h-[22px] w-[22px] rounded-full bg-white shadow transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

function ToggleRow({
  title,
  subtitle,
  checked,
  onChange,
}: {
  title: string;
  subtitle: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#ececf1] py-4 dark:border-white/10">
      <div>
        <p className="text-[14px] font-semibold text-black dark:text-white">{title}</p>
        <p className="mt-0.5 text-[12px] text-[#737373] dark:text-slate-400">{subtitle}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

function NavRow({
  title,
  subtitle,
  onClick,
  danger = false,
}: {
  title: string;
  subtitle: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-4 border-b border-[#ececf1] py-4 text-left transition hover:opacity-80 dark:border-white/10 cursor-pointer"
    >
      <div>
        <p
          className={`text-[14px] font-semibold ${
            danger ? 'text-[#e11d48]' : 'text-black dark:text-white'
          }`}
        >
          {title}
        </p>
        <p className="mt-0.5 text-[12px] text-[#737373] dark:text-slate-400">{subtitle}</p>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-[#8e8e93]" />
    </button>
  );
}

interface SettingsPanelsProps {
  ctrl: ReturnType<typeof useProfileSettingsController>;
  isDark: boolean;
  onToggleTheme?: () => void;
}

export function SettingsPanels({ ctrl, isDark }: SettingsPanelsProps) {
  const {
    settingsSection,
    setSettingsSection,
    personalForm,
    setPersonalForm,
    userProfile,
    savedNotice,
    showSaved,
    toggles,
    toggleSetting,
    languages,
    selectedLanguage,
    setSelectedLanguage,
    followingList,
    toggleFollowAccount,
  } = ctrl;

  const [followSearch, setFollowSearch] = useState('');
  const [followTab, setFollowTab] = useState('Following');
  const [faqSearch, setFaqSearch] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [helpSearch, setHelpSearch] = useState('');
  const [langSearch, setLangSearch] = useState('');
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const proofInputRef = useRef<HTMLInputElement>(null);
  const [verFullName, setVerFullName] = useState('');
  const [verCategory, setVerCategory] = useState('creator');
  const [verDocType, setVerDocType] = useState('national_id');
  const [verDocUrl, setVerDocUrl] = useState('');
  const [verDocName, setVerDocName] = useState('');
  const [uploadingProof, setUploadingProof] = useState(false);
  const [followSortMode, setFollowSortMode] = useState<'default' | 'least' | 'most'>('default');
  const [friendsSubModal, setFriendsSubModal] = useState<'tags' | 'close-friends' | 'blocked' | null>(null);
  const [tagSetting, setTagSetting] = useState<'everyone' | 'following' | 'none'>('following');
  const [closeFriendsIds, setCloseFriendsIds] = useState<Record<string, boolean>>({});
  const [helpTopicDetail, setHelpTopicDetail] = useState<{ title: string; desc: string } | null>(null);
  const [reportProblemOpen, setReportProblemOpen] = useState(false);
  const [reportProblemText, setReportProblemText] = useState('');
  const [aboutDocModal, setAboutDocModal] = useState<{ title: string; body: string } | null>(null);
  const [toolsSubPanel, setToolsSubPanel] = useState<'activity' | 'saved' | 'account-type' | null>(null);
  const [accountTypeChoice, setAccountTypeChoice] = useState<'personal' | 'creator' | 'business'>('creator');
  const [textSize, setTextSize] = useState<'Small' | 'Standard' | 'Large'>('Standard');
  const { t } = useAppTranslation();
  const dispatch = useAppDispatch();
  const authSession = useAppSelector((s) => s.auth);

  const activeFollowSource =
    followTab === 'Followers' ? ctrl.followersList : followingList;
  const filteredFollowing = activeFollowSource
    .filter(
      (a) =>
        a.name.toLowerCase().includes(followSearch.trim().toLowerCase()) ||
        a.handle.toLowerCase().includes(followSearch.trim().toLowerCase())
    )
    .sort((a, b) => {
      if (followSortMode === 'least') return a.name.localeCompare(b.name);
      if (followSortMode === 'most') return b.name.localeCompare(a.name);
      return 0;
    });

  const filteredLanguages = languages.filter(
    (l) =>
      l.primary.toLowerCase().includes(langSearch.trim().toLowerCase()) ||
      l.secondary.toLowerCase().includes(langSearch.trim().toLowerCase())
  );

  const faqItems = [
    {
      q: 'How do I make my account private?',
      cat: 'Privacy settings',
      a: "Go to Friends & Social and turn on Private account. Only followers you approve will be able to see your posts and stories. Your current followers won't be removed.",
    },
    {
      q: 'How do I reset my password?',
      cat: 'Account access and recovery',
      a: 'Visit Password & Security inside Settings, enter your current password, choose a strong 8+ character replacement, and tap Update password.',
    },
    {
      q: 'How do I manage who can tag or mention me?',
      cat: 'Privacy and social settings',
      a: 'Open Friends & Social -> Tags and mentions to choose everyone, people you follow, or manual approval before tags appear.',
    },
    {
      q: 'How can I report content or an account?',
      cat: 'Safety and community guidelines',
      a: 'Tap the three-dot menu on any post, profile, or community and select Report. Our trust team reviews reports promptly.',
    },
    {
      q: 'Where can I download my information?',
      cat: 'Your account data',
      a: 'Go to Tools -> Download your information to request a structured archive of your profile, posts, and messages.',
    },
  ].filter(
    (f) =>
      !faqSearch.trim() ||
      f.q.toLowerCase().includes(faqSearch.trim().toLowerCase()) ||
      f.cat.toLowerCase().includes(faqSearch.trim().toLowerCase())
  );

  return (
    <div className="max-w-[960px] space-y-6">
      {savedNotice && (
        <div className="rounded-[12px] bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
          {savedNotice}
        </div>
      )}

      {/* 1. Personal Information */}
      {settingsSection === 'personal-info' && (
        <div className="space-y-6">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Personal Information
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Manage your profile and keep your personal details up to date.
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 border-b border-[#ececf1] pb-5 dark:border-white/10">
            <div className="flex items-center gap-4">
              <img
                src={userProfile.avatar || logoBlack}
                alt={userProfile.name || userProfile.username || 'Profile'}
                className="h-16 w-16 rounded-full object-cover bg-[#f2eefd]"
              />
              <div>
                <p className="text-[14.5px] font-bold text-black dark:text-white">Profile photo</p>
                <p className="mt-0.5 text-[12px] text-[#737373] dark:text-slate-400">
                  JPG or PNG. Maximum size 5 MB.
                </p>
              </div>
            </div>
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setUploadingAvatar(true);
                try {
                  const uploaded = await uploadFileToS3(file);
                  await ctrl.updateAvatar(uploaded.publicUrl);
                  showSaved('Profile photo updated');
                } catch {
                  showSaved('Could not upload profile photo');
                } finally {
                  setUploadingAvatar(false);
                  e.target.value = '';
                }
              }}
            />
            <button
              type="button"
              disabled={uploadingAvatar}
              onClick={() => avatarInputRef.current?.click()}
              className="h-[42px] rounded-full border border-[#d0d5dd] px-6 text-[13px] font-semibold text-black transition hover:border-[#5f03ff] disabled:opacity-50 dark:border-white/20 dark:text-white cursor-pointer"
            >
              {uploadingAvatar ? 'Uploading...' : 'Change photo'}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-5 gap-y-4">
            {(
              [
                { label: 'Name', key: 'name', placeholder: 'Enter your full name' },
                { label: 'Username', key: 'username', placeholder: 'Choose a username' },
                { label: 'Email', key: 'email', placeholder: 'Enter your email address', icon: Mail },
                { label: 'Phone', key: 'phone', placeholder: 'Enter your phone number' },
                { label: 'Location', key: 'location', placeholder: 'Add your city and country' },
              ] as Array<{
                label: string;
                key: keyof typeof personalForm;
                placeholder: string;
                icon?: typeof Mail;
              }>
            ).map((field) => (
              <label key={field.key} className="block min-w-0">
                <span className="text-[13px] font-semibold text-black dark:text-white">
                  {field.label}
                </span>
                <div className="mt-1.5 flex h-[52px] items-center gap-2.5 rounded-[15px] border border-[#d0d5dd] px-4 dark:border-white/15 dark:bg-[#1e1d30]">
                  {field.icon && <field.icon className="h-4 w-4 shrink-0 text-[#475467] dark:text-slate-400" />}
                  <input
                    type="text"
                    value={personalForm[field.key]}
                    onChange={(e) =>
                      setPersonalForm((p) => ({ ...p, [field.key]: e.target.value }))
                    }
                    placeholder={field.placeholder}
                    className="min-w-0 w-full bg-transparent text-[13.5px] text-black outline-none placeholder:text-[#737373] dark:text-white"
                  />
                </div>
              </label>
            ))}
          </div>

          <label className="block">
            <div className="flex justify-between">
              <span className="text-[13px] font-semibold text-black dark:text-white">Bio</span>
              <span className="text-[11.5px] text-[#737373]">
                {personalForm.bio.length}/120
              </span>
            </div>
            <textarea
              rows={4}
              maxLength={120}
              value={personalForm.bio}
              onChange={(e) => setPersonalForm((p) => ({ ...p, bio: e.target.value }))}
              placeholder="Tell people a little about yourself..."
              className="mt-1.5 w-full rounded-[15px] border border-[#d0d5dd] bg-transparent p-4 text-[13.5px] text-black outline-none placeholder:text-[#737373] dark:border-white/15 dark:bg-[#1e1d30] dark:text-white"
            />
          </label>

          <div className="flex justify-end gap-3 border-t border-[#ececf1] pt-5 dark:border-white/10">
            <button
              type="button"
              onClick={() => {
                setPersonalForm({
                  name: userProfile.name || '',
                  username: (userProfile.username || '').replace(/^@/, ''),
                  email: personalForm.email,
                  phone: personalForm.phone,
                  location: userProfile.location || '',
                  bio: userProfile.bio || '',
                });
                showSaved('Changes reverted');
              }}
              className="h-[44px] rounded-full border border-[#d0d5dd] px-8 text-[13px] font-semibold text-black dark:border-white/20 dark:text-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => showSaved('Personal information updated')}
              className="h-[44px] rounded-[12px] bg-[#5f03ff] px-8 text-[13px] font-semibold text-white transition hover:bg-[#4900cc] cursor-pointer"
            >
              Save changes
            </button>
          </div>
        </div>
      )}

      {/* 2. Password & Security */}
      {settingsSection === 'password-security' && (
        <div className="space-y-6">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Password &amp; Security
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Keep your account safe and control where you’re logged in.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h2 className="text-[16px] font-bold text-black dark:text-white">Change password</h2>
              {[
                { label: 'Current password', ph: 'Enter current password', val: currentPwd, set: setCurrentPwd },
                { label: 'New password', ph: 'Create a new password', val: newPwd, set: setNewPwd },
                { label: 'Confirm new password', ph: 'Re-enter new password', val: confirmPwd, set: setConfirmPwd },
              ].map((item) => (
                <label key={item.label} className="block">
                  <span className="text-[13px] font-semibold text-black dark:text-white">
                    {item.label}
                  </span>
                  <div className="mt-1.5 flex h-[52px] items-center gap-3 rounded-[15px] border border-[#d0d5dd] px-4 dark:border-white/15 dark:bg-[#1e1d30]">
                    <KeyRound className="h-4 w-4 text-[#475467] dark:text-slate-400" />
                    <input
                      type="password"
                      value={item.val}
                      onChange={(e) => item.set(e.target.value)}
                      placeholder={item.ph}
                      className="w-full bg-transparent text-[13.5px] outline-none placeholder:text-[#737373]"
                    />
                  </div>
                </label>
              ))}
              <p className="text-[11.5px] text-[#737373]">
                Use at least 8 characters, including letters and numbers.
              </p>
              <div className="flex items-center gap-5 pt-1">
                <button
                  type="button"
                  onClick={async () => {
                    if (!currentPwd || !newPwd || newPwd !== confirmPwd) {
                      showSaved('Please enter matching passwords');
                      return;
                    }
                    try {
                      await ctrl.changePassword(currentPwd, newPwd).unwrap();
                      setCurrentPwd('');
                      setNewPwd('');
                      setConfirmPwd('');
                      showSaved('Password updated successfully');
                    } catch {
                      showSaved('Failed to update password');
                    }
                  }}
                  className="h-[44px] rounded-[12px] bg-[#5f03ff] px-7 text-[13px] font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
                >
                  Update password
                </button>
                <button
                  type="button"
                  onClick={() => showSaved('Reset instructions sent to your email')}
                  className="text-[13px] font-medium text-[#5f03ff] hover:underline dark:text-[#b794ff] cursor-pointer"
                >
                  Forgot your password?
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-[16px] font-bold text-black dark:text-white">Extra protection</h2>
              <ToggleRow
                title="Two-factor authentication"
                subtitle="Add a second step when you log in."
                checked={toggles.twoFactor}
                onChange={() => toggleSetting('twoFactor')}
              />
              <ToggleRow
                title="Login alerts"
                subtitle="Get notified about unfamiliar logins."
                checked={toggles.loginAlerts}
                onChange={() => toggleSetting('loginAlerts')}
              />
              <div className="pt-4">
                <p className="text-[14px] font-semibold text-black dark:text-white">
                  Recovery options
                </p>
                <p className="mt-0.5 text-[12px] text-[#737373] dark:text-slate-400">
                  Keep your email and phone number up to date.
                </p>
                <button
                  type="button"
                  onClick={() => setSettingsSection('personal-info')}
                  className="mt-4 h-[42px] rounded-full border border-[#d0d5dd] px-7 text-[13px] font-semibold text-black hover:border-[#5f03ff] dark:border-white/20 dark:text-white cursor-pointer"
                >
                  Review details
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-[#ececf1] pt-5 dark:border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[16px] font-bold text-black dark:text-white">
                  Where you’re logged in
                </h2>
                <p className="mt-0.5 text-[12px] text-[#737373] dark:text-slate-400">
                  Review active device sessions for your account.
                </p>
              </div>
              {ctrl.sessions.length > 1 && (
                <button
                  type="button"
                  onClick={async () => {
                    await ctrl.revokeAllOtherSessions();
                    showSaved('Signed out all other sessions');
                  }}
                  className="text-xs font-semibold text-[#e11d48] hover:underline cursor-pointer"
                >
                  Sign out other devices
                </button>
              )}
            </div>
            <NavRow
              title="This browser"
              subtitle={
                isTokenValid(authSession.accessToken)
                  ? 'Current JWT session · Valid & active'
                  : 'Session idle · Sign in or refresh token'
              }
              onClick={async () => {
                const next = await refreshAccessToken();
                if (next) {
                  dispatch(setRefreshedAccessToken({ accessToken: next }));
                  showSaved('JWT session token refreshed');
                } else {
                  showSaved('Session active & verified');
                }
              }}
            />
            {(ctrl.sessions as Array<{ id: string; device_name?: string; ip_address?: string; last_active_at?: string }>).map(
              (sess) => (
                <NavRow
                  key={sess.id}
                  title={sess.device_name || 'Device session'}
                  subtitle={`${sess.ip_address || 'IP'} · Last active ${
                    sess.last_active_at ? new Date(sess.last_active_at).toLocaleString() : 'recently'
                  } (click to revoke)`}
                  onClick={async () => {
                    await ctrl.revokeSession(sess.id);
                    showSaved('Session revoked');
                  }}
                />
              )
            )}
          </div>
        </div>
      )}

      {/* 3. Notification Preferences */}
      {settingsSection === 'notifications-pref' && (
        <div className="space-y-3">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Notification Preferences
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Choose what you hear about and how we reach you.
            </p>
          </div>
          <ToggleRow
            title="Pause all notifications"
            subtitle="Temporarily stop push notifications. Your other settings stay the same."
            checked={toggles.pauseAllNotifs}
            onChange={() => {
              toggleSetting('pauseAllNotifs');
              void registerBrowserPushSubscription();
            }}
          />
          <h2 className="pt-4 text-[16px] font-bold text-black dark:text-white">
            Push notifications
          </h2>
          <ToggleRow
            title="Likes and comments"
            subtitle="Activity on your posts, replies and mentions."
            checked={toggles.pushLikesComments}
            onChange={() => toggleSetting('pushLikesComments')}
          />
          <ToggleRow
            title="Messages and calls"
            subtitle="Direct messages, requests and incoming calls."
            checked={toggles.pushMessagesCalls}
            onChange={() => toggleSetting('pushMessagesCalls')}
          />
          <ToggleRow
            title="Followers and follow requests"
            subtitle="New followers and requests to connect."
            checked={toggles.pushFollowers}
            onChange={() => toggleSetting('pushFollowers')}
          />
          <ToggleRow
            title="Live and video"
            subtitle="Live broadcasts and new videos from people you follow."
            checked={toggles.pushLiveVideo}
            onChange={() => toggleSetting('pushLiveVideo')}
          />
          <ToggleRow
            title="Recommendations"
            subtitle="Suggested accounts, posts and community highlights."
            checked={toggles.pushRecommendations}
            onChange={() => toggleSetting('pushRecommendations')}
          />
          <ToggleRow
            title="Email notifications"
            subtitle="Account updates, security notices and product news."
            checked={toggles.emailNotifications}
            onChange={() => toggleSetting('emailNotifications')}
          />
          <p className="pt-2 text-[12px] text-[#737373] dark:text-slate-400">
            Your preferences save automatically. Security emails are always enabled.
          </p>
        </div>
      )}

      {/* 4. Friends & Social */}
      {settingsSection === 'friends-social' && (
        <div className="space-y-4">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Friends &amp; Social
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Decide who can see your activity and connect with you.
            </p>
          </div>
          <h2 className="pt-1 text-[16px] font-bold text-black dark:text-white">
            Privacy and visibility
          </h2>
          <ToggleRow
            title="Private account"
            subtitle="Only approved followers can see your posts and stories."
            checked={toggles.privateAccount}
            onChange={() => toggleSetting('privateAccount')}
          />
          <ToggleRow
            title="Show activity status"
            subtitle="People you follow can see when you’re active."
            checked={toggles.showActivityStatus}
            onChange={() => toggleSetting('showActivityStatus')}
          />
          <ToggleRow
            title="Connect contacts"
            subtitle="Find people you know by syncing your contacts."
            checked={toggles.connectContacts}
            onChange={() => toggleSetting('connectContacts')}
          />

          <h2 className="pt-4 text-[16px] font-bold text-black dark:text-white">
            How people interact with you
          </h2>
          <div>
            <NavRow
              title="Tags and mentions"
              subtitle={`Currently: ${tagSetting === 'everyone' ? 'Everyone' : tagSetting === 'following' ? 'People you follow' : 'No one'}`}
              onClick={() => setFriendsSubModal((m) => (m === 'tags' ? null : 'tags'))}
            />
            {friendsSubModal === 'tags' && (
              <div className="my-2 flex flex-wrap gap-2 rounded-[12px] bg-[#f7f7fa] p-3.5 dark:bg-[#1e1d30]">
                {(['everyone', 'following', 'none'] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setTagSetting(opt);
                      showSaved(`Tags & mentions set to ${opt}`);
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                      tagSetting === opt
                        ? 'bg-[#5f03ff] text-white'
                        : 'bg-white text-black border border-black/10 dark:bg-[#141226] dark:text-white dark:border-white/15'
                    }`}
                  >
                    {opt === 'everyone' ? 'Everyone' : opt === 'following' ? 'People you follow' : 'No one'}
                  </button>
                ))}
              </div>
            )}
            <NavRow
              title="Close friends"
              subtitle={`${Object.values(closeFriendsIds).filter(Boolean).length} selected`}
              onClick={() => setFriendsSubModal((m) => (m === 'close-friends' ? null : 'close-friends'))}
            />
            {friendsSubModal === 'close-friends' && (
              <div className="my-2 space-y-2 rounded-[12px] bg-[#f7f7fa] p-3.5 dark:bg-[#1e1d30]">
                {followingList.length === 0 ? (
                  <p className="text-xs text-[#737373]">Follow people first to add them to Close Friends.</p>
                ) : (
                  followingList.map((acc) => (
                    <label key={acc.id} className="flex items-center justify-between text-xs cursor-pointer">
                      <span className="font-semibold text-black dark:text-white">{acc.name} ({acc.handle})</span>
                      <input
                        type="checkbox"
                        checked={!!closeFriendsIds[acc.id]}
                        onChange={() =>
                          setCloseFriendsIds((prev) => ({ ...prev, [acc.id]: !prev[acc.id] }))
                        }
                      />
                    </label>
                  ))
                )}
              </div>
            )}
            <NavRow
              title="Blocked and restricted accounts"
              subtitle="Review the accounts you've blocked or restricted"
              onClick={() => setFriendsSubModal((m) => (m === 'blocked' ? null : 'blocked'))}
            />
            {friendsSubModal === 'blocked' && (
              <div className="my-2 rounded-[12px] bg-[#f7f7fa] p-3.5 text-xs text-[#737373] dark:bg-[#1e1d30] dark:text-slate-300">
                You have not blocked or restricted any accounts.
              </div>
            )}
          </div>
          <p className="text-[12px] text-[#737373] dark:text-slate-400">
            You&apos;re in control. These preferences can be changed at any time.
          </p>
        </div>
      )}

      {/* 5. Following List */}
      {settingsSection === 'following-list' && (
        <div className="space-y-5">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Following List
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Manage the people you follow and shape what appears in your feed.
            </p>
          </div>

          <label className="flex h-[50px] items-center gap-3 rounded-[15px] border border-[#d0d5dd] px-4 dark:border-white/15 dark:bg-[#1e1d30]">
            <Search className="h-4 w-4 text-[#475467] dark:text-slate-400" />
            <input
              type="text"
              value={followSearch}
              onChange={(e) => setFollowSearch(e.target.value)}
              placeholder="Search people you follow"
              className="w-full bg-transparent text-[13.5px] outline-none placeholder:text-[#737373]"
            />
            <FigmaIcon src={FIGMA_ICONS.filterList} mode="mask" className="h-4 w-4 text-[#475467]" />
          </label>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-8">
              {['Following', 'Followers', 'Requests'].map((tab) => {
                const active = followTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFollowTab(tab)}
                    className={`relative pb-2 text-[14px] font-semibold cursor-pointer ${
                      active
                        ? 'text-[#5f03ff] dark:text-[#b794ff]'
                        : 'text-[#737373] hover:text-black dark:text-slate-400'
                    }`}
                  >
                    {tab}
                    {active && (
                      <span className="absolute left-1/2 -translate-x-1/2 bottom-0 h-[2px] w-7 rounded-full bg-[#5f03ff]" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setFollowSortMode('default');
                showSaved('Sorted by default order');
              }}
              className="h-[40px] rounded-full border border-[#d0d5dd] px-6 text-[13px] font-semibold text-black dark:border-white/20 dark:text-white cursor-pointer"
            >
              {followSortMode === 'default'
                ? 'Default order'
                : followSortMode === 'least'
                  ? 'A → Z'
                  : 'Z → A'}
            </button>
          </div>

          <div>
            <NavRow
              title="Least interacted with"
              subtitle="Review accounts you haven't connected with recently"
              onClick={() => {
                setFollowSortMode('least');
                showSaved('Sorted least interacted accounts');
              }}
            />
            <NavRow
              title="Most shown in feed"
              subtitle="See which accounts appear most often in your feed"
              onClick={() => {
                setFollowSortMode('most');
                showSaved('Sorted top accounts in feed');
              }}
            />
          </div>

          <h2 className="pt-2 text-[15px] font-bold text-black dark:text-white">
            All {followTab.toLowerCase()} · {filteredFollowing.length}
          </h2>

          <div className="divide-y divide-[#ececf1] dark:divide-white/10">
            {filteredFollowing.map((acc) => (
              <div key={acc.id} className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={acc.avatar}
                    alt={acc.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="flex items-center gap-1.5 text-[14.5px] font-bold text-black dark:text-white">
                      <span>{acc.name}</span>
                      {acc.verified && <VerifiedBadge size={16} />}
                    </p>
                    <p className="text-[12px] text-[#737373] dark:text-slate-400">
                      {acc.handle} · {acc.bio}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFollowAccount(acc.id)}
                  className={`h-[40px] rounded-full px-8 text-[13px] font-semibold cursor-pointer ${
                    acc.following
                      ? 'border border-[#d0d5dd] text-black dark:border-white/20 dark:text-white'
                      : 'bg-[#5f03ff] text-white'
                  }`}
                >
                  {acc.following ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>

          <p className="pt-2 text-[12px] text-[#737373] dark:text-slate-400">
            You can unfollow an account at any time. They won&apos;t be notified.
          </p>
        </div>
      )}

      {/* 6. FAQ */}
      {settingsSection === 'faq' && (
        <div className="space-y-6">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Frequently asked questions
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Quick answers to common questions about your INFLIQ account.
            </p>
          </div>

          <label className="flex h-[50px] items-center gap-3 rounded-[15px] border border-[#d0d5dd] px-4 dark:border-white/15 dark:bg-[#1e1d30]">
            <Search className="h-4 w-4 text-[#475467] dark:text-slate-400" />
            <input
              type="text"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder="Search questions and topics"
              className="w-full bg-transparent text-[13.5px] outline-none placeholder:text-[#737373]"
            />
          </label>

          <h2 className="text-[16px] font-bold text-black dark:text-white">Popular questions</h2>

          <div className="space-y-1">
            {faqItems.map((item, idx) => {
              const expanded = openFaqIdx === idx;
              return expanded ? (
                <div
                  key={item.q}
                  onClick={() => setOpenFaqIdx(idx)}
                  className="rounded-[15px] bg-[#f2eefd] p-5 dark:bg-[#5f03ff]/15 cursor-pointer"
                >
                  <p className="text-[14.5px] font-semibold text-black dark:text-white">{item.q}</p>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#555555] dark:text-slate-300">
                    {item.a}
                  </p>
                </div>
              ) : (
                <NavRow
                  key={item.q}
                  title={item.q}
                  subtitle={item.cat}
                  onClick={() => setOpenFaqIdx(idx)}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4">
            <div>
              <p className="text-[14.5px] font-bold text-black dark:text-white">
                Still need a hand?
              </p>
              <p className="mt-0.5 text-[12px] text-[#737373] dark:text-slate-400">
                Visit Help to browse support topics or report a problem.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSettingsSection('help')}
              className="h-[42px] rounded-full border border-[#d0d5dd] px-7 text-[13px] font-semibold text-black hover:border-[#5f03ff] dark:border-white/20 dark:text-white cursor-pointer"
            >
              Visit Help
            </button>
          </div>
        </div>
      )}

      {/* 7. Help */}
      {settingsSection === 'help' && (
        <div className="space-y-6">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Help
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Find answers, get support and tell us when something isn’t working.
            </p>
          </div>

          <label className="flex h-[50px] items-center gap-3 rounded-[15px] border border-[#d0d5dd] px-4 dark:border-white/15 dark:bg-[#1e1d30]">
            <Search className="h-4 w-4 text-[#475467] dark:text-slate-400" />
            <input
              type="text"
              value={helpSearch}
              onChange={(e) => setHelpSearch(e.target.value)}
              placeholder="How can we help?"
              className="w-full bg-transparent text-[13.5px] outline-none placeholder:text-[#737373]"
            />
          </label>

          <h2 className="text-[16px] font-bold text-black dark:text-white">Browse support topics</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: 'Account access',
                desc: 'Login issues, password recovery and keeping your account secure.',
              },
              {
                title: 'Privacy and safety',
                desc: 'Control your audience, report content and manage interactions.',
              },
              {
                title: 'Using INFLIQ',
                desc: 'Learn about posts, messages, profiles and community features.',
              },
              {
                title: 'Your information',
                desc: 'Understand your data, permissions and account preferences.',
              },
            ]
              .filter(
                (t) =>
                  !helpSearch.trim() ||
                  t.title.toLowerCase().includes(helpSearch.trim().toLowerCase()) ||
                  t.desc.toLowerCase().includes(helpSearch.trim().toLowerCase())
              )
              .map((topic) => (
              <div
                key={topic.title}
                className="flex flex-col justify-between rounded-[16px] border border-[#e5e5ea] bg-white p-6 dark:border-white/10 dark:bg-[#1e1d30]"
              >
                <div>
                  <p className="text-[15.5px] font-bold text-black dark:text-white">
                    {topic.title}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-[#737373] dark:text-slate-400">
                    {topic.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setHelpTopicDetail(topic)}
                  className="mt-6 text-left text-[13px] font-medium text-[#5f03ff] hover:underline dark:text-[#b794ff] cursor-pointer"
                >
                  Explore topic
                </button>
              </div>
            ))}
          </div>

          {helpTopicDetail && (
            <div className="rounded-[16px] border border-[#5f03ff]/30 bg-[#f2eefd]/70 p-5 dark:bg-[#5f03ff]/15">
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-bold text-black dark:text-white">
                  {helpTopicDetail.title}
                </p>
                <button
                  type="button"
                  onClick={() => setHelpTopicDetail(null)}
                  className="text-xs font-semibold text-[#5f03ff] dark:text-[#b794ff] cursor-pointer"
                >
                  Close
                </button>
              </div>
              <p className="mt-2 text-[13px] text-[#444] dark:text-slate-300">
                {helpTopicDetail.desc} Use Settings &gt; Password &amp; Security or Friends &amp; Social to adjust these controls immediately.
              </p>
            </div>
          )}

          <div className="border-t border-[#ececf1] pt-5 dark:border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
              <div>
                <p className="text-[15px] font-bold text-black dark:text-white">
                  Something not working?
                </p>
                <p className="mt-0.5 text-[12px] text-[#737373] dark:text-slate-400">
                  Describe the issue and include details that can help us understand it.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReportProblemOpen((o) => !o)}
                className="h-[44px] rounded-[12px] bg-[#5f03ff] px-7 text-[13px] font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
              >
                {reportProblemOpen ? 'Cancel' : 'Report a problem'}
              </button>
            </div>
            {reportProblemOpen && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!reportProblemText.trim()) return;
                  setReportProblemText('');
                  setReportProblemOpen(false);
                  showSaved('Problem report submitted — thank you!');
                }}
                className="mb-4 space-y-3 rounded-[14px] border border-[#e5e5ea] bg-[#fafafa] p-4 dark:border-white/10 dark:bg-[#1e1d30]"
              >
                <textarea
                  rows={3}
                  value={reportProblemText}
                  onChange={(e) => setReportProblemText(e.target.value)}
                  placeholder="Describe what happened..."
                  className="w-full rounded-[12px] border border-[#d0d5dd] bg-white p-3 text-xs outline-none focus:border-[#5f03ff] dark:border-white/15 dark:bg-[#141226] dark:text-white"
                />
                <button
                  type="submit"
                  className="h-9 rounded-[10px] bg-[#5f03ff] px-5 text-xs font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
                >
                  Submit report
                </button>
              </form>
            )}
            <NavRow
              title="Your support requests"
              subtitle="View the status of reports and conversations with support"
              onClick={() => showSaved('All support requests are up to date')}
            />
          </div>
        </div>
      )}

      {/* 8. About INFLIQ */}
      {settingsSection === 'about' && (
        <div className="space-y-6">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              About INFLIQ
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Learn about our community and the policies that help keep it safe.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 rounded-[18px] bg-[#f2eefd] p-7 dark:bg-[#5f03ff]/15">
            <div className="shrink-0">
              <BrandMark variant="header" isDark={isDark} />
            </div>
            <div>
              <p className="text-[17px] font-bold text-black dark:text-white">
                A place to connect and create.
              </p>
              <p className="mt-1.5 text-[13px] text-[#666666] dark:text-slate-300">
                Share what inspires you, discover new perspectives and connect with the communities
                that matter to you.
              </p>
            </div>
          </div>

          <h2 className="text-[16px] font-bold text-black dark:text-white">
            Community and policies
          </h2>

          <div>
            {[
              ['Community Guidelines', 'How we build a respectful and welcoming community'],
              ['Terms of Use', 'The terms that apply when you use INFLIQ'],
              ['Privacy Policy', 'How your information is collected, used and protected'],
              ['Cookies and similar technologies', 'Learn about cookies and manage your preferences'],
              ['Open-source licenses', 'Acknowledgments and third-party software licenses'],
            ].map(([t, s]) => (
              <NavRow
                key={t}
                title={t}
                subtitle={s}
                onClick={() =>
                  setAboutDocModal({
                    title: t,
                    body: `${s}. INFLIQ is committed to transparent creator safety, encrypted account security, and user-controlled privacy settings.`,
                  })
                }
              />
            ))}
          </div>

          {aboutDocModal && (
            <div className="rounded-[16px] border border-black/10 bg-[#fafafa] p-5 dark:border-white/10 dark:bg-[#1e1d30]">
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-bold text-black dark:text-white">{aboutDocModal.title}</p>
                <button
                  type="button"
                  onClick={() => setAboutDocModal(null)}
                  className="text-xs font-semibold text-[#5f03ff] dark:text-[#b794ff] cursor-pointer"
                >
                  Close
                </button>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-[#555] dark:text-slate-300">
                {aboutDocModal.body}
              </p>
            </div>
          )}

          <p className="pt-2 text-[12px] text-[#737373] dark:text-slate-400">INFLIQ for web</p>
        </div>
      )}

      {/* 9. Verified */}
      {settingsSection === 'verified' && (
        <div className="space-y-6">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Verified
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Help your community recognise your authentic account.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-6 rounded-[18px] bg-[#f2eefd] p-7 dark:bg-[#5f03ff]/15">
            <img
              src={FIGMA_ICONS.verifiedBadgeBlue}
              alt="Verified badge"
              className="h-[64px] w-[64px] shrink-0 object-contain"
            />
            <div>
              <p className="text-[17px] font-bold text-black dark:text-white">
                Stand out as yourself.
              </p>
              <p className="mt-1.5 text-[13px] text-[#666666] dark:text-slate-300">
                A verified badge helps people identify the real account behind a creator, public
                figure or brand.
              </p>
            </div>
          </div>

          <h2 className="text-[16px] font-bold text-black dark:text-white">Before you apply</h2>

          <div className="divide-y divide-[#ececf1] dark:divide-white/10">
            {[
              [
                '01',
                'Complete your profile',
                ctrl.verificationStatus?.checklist?.profileCompleted
                  ? 'Completed — profile name, photo, and bio are set.'
                  : 'Use a clear profile photo, your name and an up-to-date bio.',
              ],
              [
                '02',
                'Keep your account secure',
                ctrl.verificationStatus?.checklist?.securityEnabled
                  ? 'Completed — security verification is active.'
                  : 'Turn on two-factor authentication and confirm your contact details.',
              ],
              ['03', 'Confirm your identity', 'Upload a government-issued ID or official business proof below.'],
            ].map(([num, title, desc]) => (
              <div key={num} className="flex items-start gap-6 py-4">
                <span className="text-[15px] font-bold text-[#5f03ff] dark:text-[#b794ff]">{num}</span>
                <div>
                  <p className="text-[14px] font-semibold text-black dark:text-white">{title}</p>
                  <p className="mt-0.5 text-[12px] text-[#737373] dark:text-slate-400">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Proof Upload Application Form */}
          <div className="space-y-4 rounded-[18px] border border-[#ececf1] bg-[#fafafa] p-5 dark:border-white/10 dark:bg-[#1e1d30]">
            <h3 className="text-[15px] font-bold text-black dark:text-white">
              Submit Identity Proof
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-[12.5px] font-semibold text-black dark:text-white">
                  Full legal name
                </span>
                <input
                  type="text"
                  value={verFullName || personalForm.name}
                  onChange={(e) => setVerFullName(e.target.value)}
                  placeholder="As shown on your ID"
                  className="mt-1.5 h-[46px] w-full rounded-[12px] border border-[#d0d5dd] bg-white px-3.5 text-[13px] outline-none focus:border-[#5f03ff] dark:border-white/15 dark:bg-[#141226] dark:text-white"
                />
              </label>

              <label className="block">
                <span className="text-[12.5px] font-semibold text-black dark:text-white">
                  Category
                </span>
                <select
                  value={verCategory}
                  onChange={(e) => setVerCategory(e.target.value)}
                  className="mt-1.5 h-[46px] w-full rounded-[12px] border border-[#d0d5dd] bg-white px-3.5 text-[13px] outline-none focus:border-[#5f03ff] dark:border-white/15 dark:bg-[#141226] dark:text-white"
                >
                  <option value="creator">Creator / Influencer</option>
                  <option value="public_figure">Public Figure</option>
                  <option value="brand">Brand / Business</option>
                  <option value="journalist">Journalist / Media</option>
                  <option value="organization">Organization</option>
                </select>
              </label>

              <label className="block">
                <span className="text-[12.5px] font-semibold text-black dark:text-white">
                  Document type
                </span>
                <select
                  value={verDocType}
                  onChange={(e) => setVerDocType(e.target.value)}
                  className="mt-1.5 h-[46px] w-full rounded-[12px] border border-[#d0d5dd] bg-white px-3.5 text-[13px] outline-none focus:border-[#5f03ff] dark:border-white/15 dark:bg-[#141226] dark:text-white"
                >
                  <option value="national_id">National ID</option>
                  <option value="passport">Passport</option>
                  <option value="drivers_license">Driver&apos;s License</option>
                  <option value="business_registration">Business Registration</option>
                </select>
              </label>

              <div>
                <span className="text-[12.5px] font-semibold text-black dark:text-white">
                  Upload ID / Proof document
                </span>
                <input
                  ref={proofInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp,application/pdf"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setUploadingProof(true);
                    try {
                      const uploaded = await uploadFileToS3(file);
                      setVerDocUrl(uploaded.publicUrl);
                      setVerDocName(file.name);
                      showSaved('Proof document uploaded');
                    } catch {
                      showSaved('Proof upload failed');
                    } finally {
                      setUploadingProof(false);
                      e.target.value = '';
                    }
                  }}
                />
                <button
                  type="button"
                  disabled={uploadingProof}
                  onClick={() => proofInputRef.current?.click()}
                  className="mt-1.5 flex h-[46px] w-full items-center justify-center rounded-[12px] border border-dashed border-[#5f03ff]/60 bg-[#f2eefd]/60 px-4 text-[13px] font-semibold text-[#5f03ff] transition hover:bg-[#f2eefd] disabled:opacity-50 dark:bg-[#5f03ff]/15 dark:text-[#b794ff] cursor-pointer"
                >
                  {uploadingProof
                    ? 'Uploading proof...'
                    : verDocName
                      ? `Uploaded: ${verDocName}`
                      : 'Choose ID / Proof file'}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div>
              <p className="text-[14px] font-bold text-black dark:text-white">
                Every request is reviewed
              </p>
              <p className="mt-0.5 text-[12px] text-[#737373] dark:text-slate-400">
                Submitting a request doesn’t guarantee verification. You’ll be notified when a
                decision is available.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setSettingsSection('faq')}
                className="h-[44px] rounded-full border border-[#d0d5dd] px-7 text-[13px] font-semibold text-black dark:border-white/20 dark:text-white cursor-pointer"
              >
                Learn more
              </button>
              <button
                type="button"
                disabled={Boolean(ctrl.verificationStatus?.isVerified) || uploadingProof}
                onClick={async () => {
                  const fullName = (verFullName || personalForm.name).trim();
                  if (!fullName) {
                    showSaved('Enter your full legal name first');
                    return;
                  }
                  if (!verDocUrl) {
                    showSaved('Please upload an ID or proof document first');
                    return;
                  }
                  try {
                    await ctrl
                      .submitVerification({
                        fullName,
                        category: verCategory,
                        documentType: verDocType,
                        documentUrl: verDocUrl,
                      })
                      .unwrap();
                    showSaved('Verification request submitted');
                  } catch {
                    showSaved('Verification request failed');
                  }
                }}
                className="h-[44px] rounded-[12px] bg-[#5f03ff] px-7 text-[13px] font-semibold text-white hover:bg-[#4900cc] disabled:opacity-60 cursor-pointer"
              >
                {ctrl.verificationStatus?.isVerified ? 'Verified' : 'Request verification'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 10. Tools */}
      {settingsSection === 'tools' && (
        <div className="space-y-5">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Tools
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Manage your activity, information and connected experiences.
            </p>
          </div>

          <h2 className="text-[16px] font-bold text-black dark:text-white">Your account tools</h2>

          <div>
            <NavRow
              title="Your activity"
              subtitle={`${ctrl.myPosts.length} published posts · ${ctrl.followingList.length} following`}
              onClick={() => setToolsSubPanel((p) => (p === 'activity' ? null : 'activity'))}
            />
            {toolsSubPanel === 'activity' && (
              <div className="my-2 rounded-[14px] bg-[#f7f7fa] p-4 text-xs text-[#444] dark:bg-[#1e1d30] dark:text-slate-300">
                Posts created: <span className="font-bold">{ctrl.myPosts.length}</span> · Saved items:{' '}
                <span className="font-bold">{ctrl.savedPosts.length}</span> · Followers:{' '}
                <span className="font-bold">{userProfile.stats.followers}</span>
              </div>
            )}
            <NavRow
              title="Saved and archived content"
              subtitle={`${ctrl.savedPosts.length} saved posts`}
              onClick={() => setToolsSubPanel((p) => (p === 'saved' ? null : 'saved'))}
            />
            {toolsSubPanel === 'saved' && (
              <div className="my-2 rounded-[14px] bg-[#f7f7fa] p-4 text-xs text-[#444] dark:bg-[#1e1d30] dark:text-slate-300">
                {ctrl.savedPosts.length === 0
                  ? 'No saved posts yet. Bookmark posts from the Feed to access them here.'
                  : `You have ${ctrl.savedPosts.length} saved post(s) synced with your account.`}
              </div>
            )}
            <NavRow
              title="Download your information"
              subtitle="Request a copy of the information linked to your account"
              onClick={async () => {
                try {
                  await ctrl.requestDataExport().unwrap();
                  showSaved('Data export requested');
                } catch {
                  showSaved('Data export request failed');
                }
              }}
            />
            <NavRow
              title="Account type and creator tools"
              subtitle={`Current: ${accountTypeChoice} account`}
              onClick={() => setToolsSubPanel((p) => (p === 'account-type' ? null : 'account-type'))}
            />
            {toolsSubPanel === 'account-type' && (
              <div className="my-2 flex flex-wrap gap-2 rounded-[14px] bg-[#f7f7fa] p-4 dark:bg-[#1e1d30]">
                {(['personal', 'creator', 'business'] as const).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={async () => {
                      setAccountTypeChoice(kind);
                      try {
                        await ctrl.updateAccountType(kind).unwrap();
                        showSaved(`Switched to ${kind} account`);
                      } catch {
                        showSaved('Could not update account type');
                      }
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize cursor-pointer ${
                      accountTypeChoice === kind
                        ? 'bg-[#5f03ff] text-white'
                        : 'bg-white text-black border border-black/10 dark:bg-[#141226] dark:text-white dark:border-white/15'
                    }`}
                  >
                    {kind}
                  </button>
                ))}
              </div>
            )}
          </div>

          <h2 className="pt-4 text-[16px] font-bold text-black dark:text-white">
            Account management
          </h2>
          <NavRow
            title="Deactivation or deletion"
            subtitle="Temporarily deactivate your account or permanently delete it"
            danger
            onClick={async () => {
              try {
                await ctrl.deactivateAccount('User requested deactivation').unwrap();
                showSaved('Account deactivation submitted');
              } catch {
                showSaved('Account deactivation failed');
              }
            }}
          />
        </div>
      )}

      {/* 11. Language */}
      {settingsSection === 'language' && (
        <div className="space-y-5">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              {t('settings.language', 'Language')}
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              {t('settings.language-sub', 'Choose the language used for menus, buttons and notifications.')}
            </p>
          </div>

          <label className="flex h-[50px] items-center gap-3 rounded-[15px] border border-[#d0d5dd] px-4 dark:border-white/15 dark:bg-[#1e1d30]">
            <Search className="h-4 w-4 text-[#475467] dark:text-slate-400" />
            <input
              type="text"
              value={langSearch}
              onChange={(e) => setLangSearch(e.target.value)}
              placeholder={t('settings.searchLanguages', 'Search languages')}
              className="w-full bg-transparent text-[13.5px] outline-none placeholder:text-[#737373]"
            />
          </label>

          <h2 className="text-[16px] font-bold text-black dark:text-white">
            {t('settings.appLanguage', 'App language')}
          </h2>

          <div className="divide-y divide-[#ececf1] dark:divide-white/10">
            {filteredLanguages.map((lang) => {
              const active = selectedLanguage === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  onClick={() => {
                    setSelectedLanguage(lang.id);
                    showSaved(`Language changed to ${lang.primary}`);
                  }}
                  className={`flex w-full items-center justify-between px-4 py-3.5 text-left transition cursor-pointer ${
                    active
                      ? 'rounded-[15px] bg-[#f2eefd] dark:bg-[#5f03ff]/20'
                      : 'hover:bg-black/[0.02] dark:hover:bg-white/5'
                  }`}
                >
                  <div>
                    <p
                      className={`text-[14px] font-medium ${
                        active
                          ? 'font-semibold text-[#5f03ff] dark:text-[#b794ff]'
                          : 'text-black dark:text-white'
                      }`}
                    >
                      {lang.primary}
                    </p>
                    <p className="text-[12px] text-[#737373] dark:text-slate-400">
                      {lang.secondary}
                    </p>
                  </div>
                  {active && (
                    <span className="text-[13px] font-semibold text-[#5f03ff] dark:text-[#b794ff]">
                      {t('common.selected', 'Selected')}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="pt-2 text-[12px] text-[#737373] dark:text-slate-400">
            {t('settings.languageNote', 'This changes the app language, not the language of posts in your feed.')}
          </p>
        </div>
      )}

      {/* 12. Accessibility */}
      {settingsSection === 'accessibility' && (
        <div className="space-y-4">
          <div className="border-b border-[#ececf1] pb-4 dark:border-white/10">
            <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-black dark:text-white">
              Accessibility
            </h1>
            <p className="mt-1 text-[13px] text-[#737373] dark:text-slate-400">
              Make INFLIQ more comfortable to see, hear and navigate.
            </p>
          </div>

          <h2 className="pt-1 text-[16px] font-bold text-black dark:text-white">
            Display and reading
          </h2>
          <ToggleRow
            title="Increase contrast"
            subtitle="Use stronger contrast for text, controls and interface elements."
            checked={toggles.increaseContrast}
            onChange={() => toggleSetting('increaseContrast')}
          />
          <NavRow
            title="Text size"
            subtitle={`${textSize} · Click to cycle text size`}
            onClick={() => {
              const order: Array<'Small' | 'Standard' | 'Large'> = ['Small', 'Standard', 'Large'];
              const next = order[(order.indexOf(textSize) + 1) % order.length];
              setTextSize(next);
              if (typeof document !== 'undefined') {
                document.documentElement.style.fontSize =
                  next === 'Small' ? '14px' : next === 'Large' ? '18px' : '16px';
              }
              showSaved(`Text size set to ${next}`);
            }}
          />

          <h2 className="pt-4 text-[16px] font-bold text-black dark:text-white">
            Motion and playback
          </h2>
          <ToggleRow
            title="Reduce motion"
            subtitle="Limit animations and transitions throughout the app."
            checked={toggles.reduceMotion}
            onChange={() => toggleSetting('reduceMotion')}
          />
          <ToggleRow
            title="Autoplay videos"
            subtitle="Automatically play videos as you scroll."
            checked={toggles.autoplayVideos}
            onChange={() => toggleSetting('autoplayVideos')}
          />

          <h2 className="pt-4 text-[16px] font-bold text-black dark:text-white">
            Captions and descriptions
          </h2>
          <ToggleRow
            title="Show captions"
            subtitle="Display available captions when watching videos."
            checked={toggles.showCaptions}
            onChange={() => toggleSetting('showCaptions')}
          />
          <ToggleRow
            title="Image descriptions"
            subtitle="Read available image descriptions with assistive technology."
            checked={toggles.imageDescriptions}
            onChange={() => toggleSetting('imageDescriptions')}
          />
        </div>
      )}
    </div>
  );
}

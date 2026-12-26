/**
 * @module views/profile/SettingsLayoutView.tsx
 * User profile and settings view component (SettingsLayoutView).
 */
import {
  ArrowLeft,
  User,
  KeyRound,
  TrendingUp,
  Users,
  UserPlus,
  FileText,
  HelpCircle,
  AlertCircle,
  BadgeCheck,
  Settings,
  Languages,
  Accessibility,
  ChevronRight,
} from 'lucide-react';
import { useAppTranslation } from '../../lib/i18n';
import { FIGMA_ICONS } from '../../models/MediaModel';
import type { useProfileSettingsController } from '../../controllers/useProfileSettingsController';
import { BrandMark } from '../components/BrandMark';
import { FigmaIcon } from '../components/FigmaIcon';
import { ThemeToggle } from '../components/ThemeToggle';
import { SettingsPanels } from './SettingsPanels';

function SettingIcon({ name, active }: { name: string; active: boolean }) {
  const cls = `h-4 w-4 shrink-0 ${active ? 'text-[#5f03ff] dark:text-[#b794ff]' : ''}`;
  switch (name) {
    case 'user':
      return <User className={cls} />;
    case 'key':
      return <KeyRound className={cls} />;
    case 'bell':
      return <TrendingUp className={cls} />;
    case 'users':
      return <Users className={cls} />;
    case 'user-plus':
      return <UserPlus className={cls} />;
    case 'help-circle':
      return <FileText className={cls} />;
    case 'life-buoy':
      return <HelpCircle className={cls} />;
    case 'info':
      return <AlertCircle className={cls} />;
    case 'badge-check':
      return <BadgeCheck className={cls} />;
    case 'settings':
      return <Settings className={cls} />;
    case 'languages':
      return <Languages className={cls} />;
    default:
      return <Accessibility className={cls} />;
  }
}

interface SettingsLayoutViewProps {
  ctrl: ReturnType<typeof useProfileSettingsController>;
  isDark: boolean;
  onToggleTheme: () => void;
  onBackToApp: () => void;
}

export function SettingsLayoutView({
  ctrl,
  isDark,
  onToggleTheme,
  onBackToApp,
}: SettingsLayoutViewProps) {
  const { t } = useAppTranslation();
  return (
    <div className="min-h-screen bg-white text-black transition-colors dark:bg-[#0c0a1d] dark:text-slate-100">
      {/* Top Bar matching Settings Figma screens */}
      <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between bg-white/95 px-6 backdrop-blur dark:bg-[#0c0a1d]/95">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (ctrl.mobileSettingsDetailOpen) {
                ctrl.setMobileSettingsDetailOpen(false);
              } else {
                onBackToApp();
              }
            }}
            aria-label="Back"
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-[#efefef] dark:bg-[#1e1d30] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <button type="button" onClick={onBackToApp} className="cursor-pointer">
            <BrandMark variant="header" isDark={isDark} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />
          <button
            type="button"
            onClick={onBackToApp}
            aria-label="Back to app notifications"
            className="relative inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#efefef] text-black dark:bg-[#1e1d30] dark:text-white cursor-pointer"
          >
            <FigmaIcon src={FIGMA_ICONS.notifBell} mode="mask" className="h-[20px] w-[18px]" />
            <span className="absolute top-[9px] right-[10px] h-2 w-2 rounded-full bg-[#ff049f]" />
          </button>
          <button type="button" onClick={onBackToApp} className="cursor-pointer">
            <img
              src={ctrl.userProfile.avatar}
              alt={ctrl.userProfile.name}
              className="h-[42px] w-[42px] rounded-full object-cover"
            />
          </button>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1728px]">
        {/* Left Settings Sidebar matching 238px Figma width & flush left purple indicator bar */}
        <aside
          className={`w-full md:w-[238px] shrink-0 border-r border-black/5 py-4 dark:border-white/10 ${
            ctrl.mobileSettingsDetailOpen ? 'hidden md:block' : 'block'
          }`}
        >
          <div className="space-y-4">
            {ctrl.settingsGroups.map((group, groupIdx) => (
              <div
                key={group.id}
                className={
                  groupIdx > 0
                    ? 'border-t border-dashed border-[#d9d9d9] pt-4 dark:border-white/15'
                    : ''
                }
              >
                <p
                  className={`mb-2 px-5 text-[11.5px] font-bold text-black dark:text-slate-300 ${
                    group.hideDesktopTitle ? 'md:hidden' : ''
                  }`}
                >
                  {group.title}
                </p>

                <div className="space-y-1">
                  {group.items.map((item) => {
                    const active = ctrl.settingsSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          ctrl.setSettingsSection(item.id);
                          ctrl.setMobileSettingsDetailOpen(true);
                        }}
                        className={`relative flex w-full items-center justify-between px-5 py-2.5 text-[13px] transition cursor-pointer ${
                          active
                            ? 'font-medium text-[#5f03ff] dark:text-[#b794ff]'
                            : 'text-[#6e6e73] hover:bg-black/[0.03] dark:text-slate-400 dark:hover:bg-white/5'
                        }`}
                      >
                        {active && (
                          <span className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 h-[30px] w-[5px] rounded-r-full bg-[#5f03ff]" />
                        )}
                        <span className="flex items-center gap-3.5">
                          <span
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
                              active
                                ? 'bg-[#f2eefd] dark:bg-[#5f03ff]/20'
                                : 'bg-[#f1f1f4] text-[#555555] dark:bg-[#1e1d30] dark:text-slate-300'
                            }`}
                          >
                            <SettingIcon name={item.icon} active={active} />
                          </span>
                          <span>{t(`settings.${item.id}`, item.label)}</span>
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 md:hidden text-slate-400" />
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 px-5 text-[11px] text-slate-400 md:hidden">Version V.01</p>
        </aside>

        {/* Right Detail Panel */}
        <main
          className={`flex-1 px-6 py-8 md:px-14 lg:px-20 ${
            ctrl.mobileSettingsDetailOpen ? 'block' : 'hidden md:block'
          }`}
        >
          <SettingsPanels ctrl={ctrl} isDark={isDark} onToggleTheme={onToggleTheme} />
        </main>
      </div>
    </div>
  );
}

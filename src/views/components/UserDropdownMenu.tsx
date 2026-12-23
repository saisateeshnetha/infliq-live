/**
 * @module views/components/UserDropdownMenu.tsx
 * Shared application shell and layout component (UserDropdownMenu).
 */
import { FIGMA_ICONS } from '../../models/MediaModel';
import { FigmaIcon } from './FigmaIcon';

interface UserDropdownMenuProps {
  onOpenSettings: (section?: string) => void;
  onSignOut: () => void;
}

export function UserDropdownMenu({ onOpenSettings, onSignOut }: UserDropdownMenuProps) {
  const items = [
    {
      label: 'Settings / Privacy',
      icon: FIGMA_ICONS.dropdownSettings,
      onClick: () => onOpenSettings('personal-info'),
    },
    {
      label: 'Help & Support',
      icon: FIGMA_ICONS.dropdownHelp,
      onClick: () => onOpenSettings('help'),
    },
    {
      label: 'Accessibility',
      icon: FIGMA_ICONS.dropdownAccessibility,
      onClick: () => onOpenSettings('accessibility'),
    },
    {
      label: 'Sign out',
      icon: FIGMA_ICONS.dropdownSignout,
      onClick: onSignOut,
    },
  ];

  return (
    <div
      role="menu"
      className="animate-[infliq-pop-in_0.16s_ease-out] absolute right-0 top-[54px] z-50 w-[min(239px,calc(100vw-24px))] rounded-[15px] bg-white p-3.5 shadow-[0px_4px_18px_rgba(0,0,0,0.22)] dark:border dark:border-white/10 dark:bg-[#1E1D30]"
    >
      <div className="space-y-1">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            role="menuitem"
            onClick={item.onClick}
            className="flex w-full items-center gap-3.5 rounded-[10px] px-3 py-3 text-left text-[15px] font-normal text-black transition hover:bg-black/5 dark:text-slate-100 dark:hover:bg-white/10 cursor-pointer"
          >
            <FigmaIcon src={item.icon} mode="mask" className="h-[22px] w-[22px] text-[#200e32] dark:text-slate-200" />
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

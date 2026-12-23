/**
 * @module views/components/NotificationsPopover.tsx
 * Shared application shell and layout component (NotificationsPopover).
 */
import { Check } from 'lucide-react';
import { FIGMA_ICONS } from '../../models/MediaModel';
import type { NotificationItem } from '../../types';
import { FigmaIcon } from './FigmaIcon';

interface NotificationsPopoverProps {
  notifications: NotificationItem[];
  onAccept: (id: string) => void;
  onViewAll: () => void;
  onClose: () => void;
}

export function NotificationsPopover({
  notifications,
  onAccept,
  onViewAll,
  onClose,
}: NotificationsPopoverProps) {
  const todayItems = notifications.filter((n) => n.group === 'Today');
  const yesterdayItems = notifications.filter((n) => n.group === 'Yesterday');

  return (
    <div className="animate-[infliq-pop-in_0.16s_ease-out] absolute right-0 top-[54px] z-50 w-[min(332px,calc(100vw-24px))] overflow-hidden rounded-[20px] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.22)] dark:border dark:border-white/10 dark:bg-[#1E1D30]">
      <div className="flex items-center justify-between border-b border-black/10 px-5 py-4 dark:border-white/10">
        <div className="flex items-center gap-2">
          <h3 className="text-[16px] font-bold text-black dark:text-white">Notifications</h3>
          <span className="inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#ff049f] px-1.5 text-[11px] font-bold text-white">
            08
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close notifications"
          className="rounded-lg p-1 text-slate-500 transition hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10 cursor-pointer"
        >
          <FigmaIcon src={FIGMA_ICONS.closeDuotone} mode="mask" className="h-[18px] w-[18px] text-[#344054] dark:text-slate-300" />
        </button>
      </div>

      <div className="max-h-[420px] space-y-4 overflow-y-auto px-5 py-3.5">
        <div>
          <div className="mb-3 flex justify-center">
            <span className="rounded-full bg-[#f2f2f4] px-3 py-0.5 text-[11px] font-medium text-[#666666] dark:bg-white/10 dark:text-slate-300">
              Today
            </span>
          </div>
          <div className="space-y-3.5">
            {todayItems.map((n) => (
              <div key={n.id} className="flex items-center justify-between gap-2.5">
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={n.avatar}
                    alt={n.name}
                    className="h-9 w-9 shrink-0 rounded-full object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-black dark:text-white">
                      {n.name}{' '}
                      <span className="font-normal text-[#8e8e93]">{n.time}</span>
                    </p>
                    <p className="truncate text-[12px] text-[#8e8e93] dark:text-slate-400">
                      {n.text}
                    </p>
                  </div>
                </div>
                {n.type === 'request' && (
                  <button
                    type="button"
                    onClick={() => onAccept(n.id)}
                    aria-label={n.accepted ? 'Accepted' : 'Accept request'}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border transition cursor-pointer ${
                      n.accepted
                        ? 'border-[#5f03ff] bg-[#5f03ff] text-white'
                        : 'border-[#d0d5dd] bg-white text-[#200e32] hover:border-[#5f03ff] dark:border-white/20 dark:bg-[#292740] dark:text-slate-100'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-dashed border-[#d9d9d9] pt-3.5 dark:border-white/15">
          <div className="mb-3 flex justify-center">
            <span className="rounded-full bg-[#f2f2f4] px-3 py-0.5 text-[11px] font-medium text-[#666666] dark:bg-white/10 dark:text-slate-300">
              Yesterday
            </span>
          </div>
          <div className="space-y-3.5">
            {yesterdayItems.map((n) => (
              <div key={n.id} className="flex items-center gap-3">
                <img
                  src={n.avatar}
                  alt={n.name}
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-semibold text-black dark:text-white">
                    {n.name}
                  </p>
                  <p className="truncate text-[12px] text-[#8e8e93] dark:text-slate-400">
                    {n.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onViewAll}
        className="w-full border-t border-black/10 py-3.5 text-center text-[13.5px] font-medium text-[#4a4a4a] transition hover:bg-black/5 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5 cursor-pointer"
      >
        View all
      </button>
    </div>
  );
}

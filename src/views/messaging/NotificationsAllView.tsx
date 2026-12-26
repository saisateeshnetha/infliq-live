/**
 * @module views/messaging/NotificationsAllView.tsx
 * Real-time messaging, notifications, and video call view component (NotificationsAllView).
 */
import { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { FIGMA_ICONS } from '../../models/MediaModel';
import type { NotificationItem } from '../../types';
import { FigmaIcon } from '../components/FigmaIcon';

interface NotificationsAllViewProps {
  notifications: NotificationItem[];
  onAccept: (id: string) => void;
  onBack: () => void;
}

export function NotificationsAllView({
  notifications,
  onAccept,
  onBack,
}: NotificationsAllViewProps) {
  const [requestsOnly, setRequestsOnly] = useState(false);
  const visible = requestsOnly
    ? notifications.filter((n) => n.type === 'request')
    : notifications;
  const today = visible.filter((n) => n.group === 'Today');
  const yesterday = visible.filter((n) => n.group === 'Yesterday');

  return (
    <div className="mx-auto w-full max-w-[780px] px-4 py-5 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white border border-black/10 dark:border-white/15 dark:bg-[#1e1d30] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h1 className="text-xl font-bold text-black dark:text-white">Notifications</h1>
          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#ff0379] px-2 text-xs font-bold text-white">
            {String(notifications.length).padStart(2, '0')}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setRequestsOnly((r) => !r)}
          aria-label="Filter notifications"
          title={requestsOnly ? 'Showing requests only' : 'Filter requests'}
          className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-3 transition cursor-pointer ${
            requestsOnly
              ? 'border-[#5f03ff] bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#b794ff]'
              : 'border-black/10 bg-white text-black dark:border-white/15 dark:bg-[#1e1d30] dark:text-white'
          }`}
        >
          <FigmaIcon src={FIGMA_ICONS.filterList} mode="mask" className="h-4 w-4" />
          {requestsOnly && <span className="text-xs font-semibold">Requests</span>}
        </button>
      </div>

      <div className="space-y-6 rounded-3xl border border-black/5 bg-white p-5 shadow-xs dark:border-white/10 dark:bg-[#1e1d30]">
        <div>
          <div className="mb-3 flex justify-center">
            <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
              Today
            </span>
          </div>
          <div className="divide-y divide-black/5 dark:divide-white/10">
            {today.map((n) => (
              <div key={n.id} className="flex items-center justify-between gap-3 py-3.5">
                <div className="flex items-center gap-3">
                  <img src={n.avatar} alt={n.name} className="h-11 w-11 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold text-black dark:text-white">
                      {n.name} <span className="font-normal text-slate-400">{n.time}</span>
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{n.text}</p>
                  </div>
                </div>
                {n.type === 'request' && (
                  <button
                    type="button"
                    onClick={() => onAccept(n.id)}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition cursor-pointer ${
                      n.accepted
                        ? 'border-[#5f03ff] bg-[#5f03ff] text-white'
                        : 'border-slate-300 text-slate-500 hover:border-[#5f03ff] dark:border-slate-600'
                    }`}
                  >
                    <Check className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 flex justify-center">
            <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
              Yesterday
            </span>
          </div>
          <div className="divide-y divide-black/5 dark:divide-white/10">
            {yesterday.map((n) => (
              <div key={n.id} className="flex items-center gap-3 py-3.5">
                <img src={n.avatar} alt={n.name} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-black dark:text-white">{n.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{n.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

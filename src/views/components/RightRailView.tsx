/**
 * @module views/components/RightRailView.tsx
 * Shared application shell and layout component (RightRailView).
 */
import { X } from 'lucide-react';
import logoBlack from '../../assets/logo-black.svg';
import { FIGMA_ICONS, MEDIA } from '../../models/MediaModel';
import type { FollowRequest, PopularProfile } from '../../types';
import { FigmaIcon } from './FigmaIcon';
import { VerifiedBadge } from './VerifiedBadge';

function ConfettiAcceptedBadge() {
  return (
    <span className="relative inline-flex h-[30px] shrink-0 items-center justify-center rounded-[7px] border border-[#d0d5dd] bg-white px-3.5 text-[12px] font-semibold text-black dark:border-white/20 dark:bg-[#1E1D30] dark:text-white">
      <span className="pointer-events-none absolute -top-1 left-2 h-1.5 w-1.5 rotate-45 rounded-[1px] bg-[#ff049f]" />
      <span className="pointer-events-none absolute top-1 -left-1 h-1 w-1 rounded-full bg-[#22c55e]" />
      <span className="pointer-events-none absolute -bottom-1 left-3 h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
      <span className="pointer-events-none absolute -top-1 right-2 h-1.5 w-1.5 rotate-12 rounded-[1px] bg-[#facc15]" />
      <span className="pointer-events-none absolute bottom-0 right-1 h-1 w-1 rounded-full bg-[#5f03ff]" />
      Accepted
    </span>
  );
}

interface RightRailViewProps {
  requests: FollowRequest[];
  popularProfiles: PopularProfile[];
  onAcceptRequest: (id: string) => void;
  onDeclineRequest: (id: string) => void;
  onToggleFollow: (id: string) => void;
  onOpenProfile?: (userId: string) => void;
  onViewAllRequests: () => void;
}

export function RightRailView({
  requests,
  popularProfiles,
  onAcceptRequest,
  onDeclineRequest,
  onToggleFollow,
  onOpenProfile,
  onViewAllRequests,
}: RightRailViewProps) {
  const pendingCount = requests.filter((r) => !r.accepted && r.status !== 'accepted').length;
  const visibleRequests = requests.slice(0, 3);

  return (
    <aside className="no-scrollbar sticky top-[82px] hidden xl:flex max-h-[calc(100vh-82px)] w-[320px] 2xl:w-[356px] shrink-0 flex-col gap-5 overflow-y-auto py-4 pr-6">
      {/* Friend Requests */}
      <section>
        <div className="mb-3.5 flex items-center gap-2">
          <h3 className="text-[15px] font-bold text-black dark:text-slate-100">Requests</h3>
          <span className="inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#ff049f] px-1.5 text-[11px] font-bold text-white">
            {String(pendingCount).padStart(2, '0')}
          </span>
        </div>

        <div className="space-y-3.5">
          {visibleRequests.map((req) => (
            <div key={req.id} className="flex items-center justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <img
                  src={req.avatar || logoBlack}
                  alt={req.name}
                  className="h-[38px] w-[38px] shrink-0 rounded-full object-cover bg-[#f2eefd]"
                />
                <p className="line-clamp-2 text-[12px] leading-snug text-[#666666] dark:text-slate-400">
                  <span className="font-semibold text-black dark:text-white">{req.name}</span>{' '}
                  {req.action}
                </p>
              </div>

              {req.status === 'accepted' || req.accepted ? (
                <ConfettiAcceptedBadge />
              ) : (
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onAcceptRequest(req.id)}
                    className="h-[30px] rounded-[7px] border border-[#d0d5dd] bg-white px-3 text-[12px] font-semibold text-black transition hover:border-[#5f03ff] hover:text-[#5f03ff] dark:border-white/20 dark:bg-transparent dark:text-slate-100 cursor-pointer"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeclineRequest(req.id)}
                    aria-label="Decline request"
                    className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-[7px] border border-[#d0d5dd] bg-white text-[#475467] transition hover:bg-black/5 dark:border-white/20 dark:bg-transparent dark:text-slate-300 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onViewAllRequests}
          className="mt-3.5 w-full text-center text-[12.5px] font-semibold text-[#1f1f1f] transition hover:text-[#5f03ff] dark:text-slate-200 dark:hover:text-[#a78bfa] cursor-pointer"
        >
          View all
        </button>
      </section>

      <div className="h-px bg-black/10 dark:bg-white/10" />

      {/* Popular Profiles */}
      <section>
        <h3 className="mb-3.5 text-[15px] font-bold text-black dark:text-slate-100">
          Popular Profiles
        </h3>
        <div className="space-y-3.5">
          {popularProfiles.map((prof) => (
            <div key={prof.id} className="flex items-center justify-between gap-2.5">
              <button
                type="button"
                onClick={() => onOpenProfile?.(prof.id)}
                className="flex min-w-0 items-center gap-2.5 text-left cursor-pointer hover:opacity-80"
              >
                <img
                  src={prof.avatar || logoBlack}
                  alt={prof.name}
                  className="h-[38px] w-[38px] shrink-0 rounded-full object-cover bg-[#f2eefd]"
                />
                <div className="min-w-0">
                  <p className="flex items-center gap-1 truncate text-[13.5px] font-semibold text-black dark:text-slate-100">
                    <span className="truncate">{prof.name}</span>
                    {prof.verified && <VerifiedBadge size={14} />}
                  </p>
                  <p className="truncate text-[11px] text-[#737373] dark:text-slate-400">
                    {prof.location}
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => onToggleFollow(prof.id)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition cursor-pointer ${
                  prof.following
                    ? 'border border-black/15 bg-black/5 text-slate-800 dark:border-white/15 dark:bg-[#1E1D30] dark:text-slate-200'
                    : 'bg-[#5f03ff] text-white hover:bg-[#4900cc]'
                }`}
              >
                {prof.following ? 'Following' : '+ Follow'}
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={onViewAllRequests}
          className="mt-3.5 w-full text-center text-[12.5px] font-semibold text-[#1f1f1f] transition hover:text-[#5f03ff] dark:text-slate-200 dark:hover:text-[#a78bfa] cursor-pointer"
        >
          View all
        </button>
      </section>

      <div className="h-px bg-black/10 dark:bg-white/10" />

      {/* Active Followers Summary Card */}
      <section className="rounded-[20px] bg-[#efeff2] p-4 dark:bg-[#1E1D30]">
        <div className="mb-3 flex -space-x-2.5 overflow-hidden">
          {MEDIA.avatars.slice(0, 8).map((av, idx) => (
            <img
              key={idx}
              src={av}
              alt=""
              className="h-10 w-10 rounded-full border-2 border-[#efeff2] object-cover dark:border-[#1E1D30]"
            />
          ))}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[28px] leading-tight font-extrabold tracking-tight text-black dark:text-white">
            184.5K
          </span>
          <span className="text-[15px] font-medium text-[#737373] dark:text-slate-400">
            Followers
          </span>
        </div>
        <p className="mt-0.5 text-[12.5px] font-semibold text-black dark:text-slate-200">
          Active now on your profile
        </p>
      </section>

      {/* Charity Promo Banner */}
      <section className="relative h-[176px] overflow-hidden rounded-[20px] bg-[#767678] text-white">
        <img
          src={MEDIA.charityBg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-55 grayscale"
        />
        {/* Vertical magenta + olive-gold split ribbons matching Figma charity card */}
        <div className="absolute inset-y-0 right-[18%] w-[24%] bg-[#ff0069]" />
        <div className="absolute inset-y-0 right-0 w-[18%] bg-[#bab000]" />
        <img
          src={MEDIA.charityChild}
          alt=""
          className="pointer-events-none absolute right-0 bottom-0 h-[156px] w-[142px] object-contain object-bottom grayscale contrast-110"
        />
        <div className="relative z-10 flex h-full w-[62%] flex-col justify-between p-4">
          <p className="text-[19px] leading-[1.2] font-semibold tracking-tight drop-shadow-xs">
            You have the power to <span className="font-black text-[#ffe600]">CHANGE</span>{' '}
            someone’s life today.
          </p>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white bg-[#ff0475] shadow-xs text-white">
            <FigmaIcon src={FIGMA_ICONS.heartFilledPink} mode="mask" className="h-4 w-4" />
          </span>
        </div>
      </section>
    </aside>
  );
}

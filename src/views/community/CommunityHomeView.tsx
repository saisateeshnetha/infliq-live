/**
 * @module views/community/CommunityHomeView.tsx
 * Community module view component (CommunityHomeView).
 */
import { useState } from 'react';
import { MoreVertical, Orbit } from 'lucide-react';
import logoSpark from '../../assets/logo-black.svg';
import type { useCommunityController } from '../../controllers/useCommunityController';
import { EmptyState } from '../components/common';

interface CommunityHomeViewProps {
  community: ReturnType<typeof useCommunityController>;
}

export function CommunityHomeView({ community }: CommunityHomeViewProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  return (
    <div className="mx-auto w-full max-w-[776px] space-y-6 px-3 py-4 sm:px-5">
      {community.featured.length === 0 && (
        <EmptyState
          title="No communities yet"
          description="Discover and join communities to see updates here."
        />
      )}
      {community.featured.map((group) => (
        <article
          key={group.id}
          className="overflow-hidden rounded-[25px] border border-[#e8e8ee] bg-white p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/10 dark:bg-[#1e1d30]"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {group.iconSrc ? (
                <img src={group.iconSrc} alt="" className="h-[42px] w-[42px] rounded-full object-contain" />
              ) : (
                <span className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#dbeafe] text-[#1d4ed8]">
                  <Orbit className="h-5 w-5" />
                </span>
              )}
              <h2 className="text-[16px] font-bold text-black dark:text-white">{group.name}</h2>
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenuId((cur) => (cur === group.id ? null : group.id))}
                aria-label="Community options"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f4f6] text-black hover:bg-black/10 dark:bg-white/10 dark:text-slate-200 cursor-pointer"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
              {openMenuId === group.id && (
                <div className="animate-[infliq-pop-in_0.16s_ease-out] absolute right-0 top-10 z-20 w-40 rounded-[14px] border border-black/10 bg-white p-1.5 text-xs shadow-lg dark:border-white/15 dark:bg-[#1e1d30]">
                  <button
                    type="button"
                    onClick={() => {
                      community.toggleJoinFeatured(group.id);
                      setOpenMenuId(null);
                    }}
                    className="w-full rounded-lg px-3 py-2 text-left hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  >
                    {group.joined ? 'Leave group' : 'Join group'}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="h-[220px] sm:h-[260px] overflow-hidden rounded-[20px]">
            <img
              src={group.image || logoSpark}
              alt={group.name}
              className={`h-full w-full ${group.image ? 'object-cover' : 'object-contain p-12 bg-[#f2eefd] dark:bg-[#16132b]'}`}
            />
          </div>

          <p className="mt-4 text-[14px] leading-relaxed text-[#222222] dark:text-slate-300">
            {group.description}
          </p>

          <div className="mt-5 flex items-center justify-between">
            <div className="flex items-center -space-x-2">
              {group.members.map((m, i) => (
                <img
                  key={i}
                  src={m}
                  alt=""
                  className="h-9 w-9 rounded-full border-2 border-white object-cover dark:border-[#1e1d30]"
                />
              ))}
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#eef0ff] text-[11px] font-bold text-[#5f03ff] dark:border-[#1e1d30] dark:bg-[#5f03ff]/30 dark:text-[#b794ff]">
                {group.extraCount}
              </span>
            </div>

            <button
              type="button"
              onClick={() => community.toggleJoinFeatured(group.id)}
              className={`h-[38px] rounded-full px-8 text-[13px] font-semibold transition cursor-pointer ${
                group.joined
                  ? 'border border-black/15 bg-black/5 text-black dark:border-white/15 dark:bg-white/10 dark:text-white'
                  : 'bg-black text-white hover:bg-neutral-800 dark:bg-[#5f03ff] dark:hover:bg-[#4900cc]'
              }`}
            >
              {group.joined ? 'Joined' : 'Join'}
            </button>
          </div>
        </article>
      ))}

      <div className="pt-2 text-center">
        <button
          type="button"
          onClick={() => community.setViewMode('directory')}
          className="text-[14.5px] font-bold text-black transition hover:text-[#5f03ff] dark:text-white dark:hover:text-[#b794ff] cursor-pointer"
        >
          View All Groups
        </button>
      </div>
    </div>
  );
}

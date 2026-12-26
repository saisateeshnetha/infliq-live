/**
 * @module views/videos/VisionBrowseView.tsx
 * Shorts and Vision video hub view component (VisionBrowseView).
 */
import { useEffect, useMemo, useState } from 'react';
import { Check, MoreVertical } from 'lucide-react';
import toast from 'react-hot-toast';
import logoSpark from '../../assets/logo-black.svg';
import type { useVideosController } from '../../controllers/useVideosController';
import { scoreInterestCategories } from '../../services/aiRecommendationService';
import { useAuxSessionStore } from '../../store/zustandSessionStore';
import { EmptyState } from '../components/common';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface VisionBrowseViewProps {
  videos: ReturnType<typeof useVideosController>;
}

export function VisionBrowseView({ videos }: VisionBrowseViewProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const setAiRecommendation = useAuxSessionStore((s) => s.setAiRecommendation);

  const topRecommendation = useMemo(() => {
    const scored = scoreInterestCategories(
      [0.9, 0.7, 0.4],
      [
        { category: 'Travel', vector: [0.95, 0.5, 0.2] },
        { category: 'Design', vector: [0.5, 0.9, 0.3] },
        { category: 'Technology', vector: [0.4, 0.6, 0.8] },
      ]
    );
    return scored[0];
  }, []);

  useEffect(() => {
    if (topRecommendation) {
      setAiRecommendation(true, topRecommendation.category);
    }
  }, [setAiRecommendation, topRecommendation]);
  return (
    <div className="space-y-6">
      {/* Category Chips */}
      <div className="no-scrollbar flex items-center gap-2.5 overflow-x-auto pb-1">
        {videos.visionCategories.map((cat) => {
          const active = videos.visionCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => videos.setVisionCategory(cat)}
              className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition cursor-pointer ${
                active
                  ? 'bg-[#f2eefd] font-semibold text-[#5f03ff] dark:bg-white dark:text-[#5f03ff]'
                  : 'bg-[#f2f2f4] text-[#333333] hover:bg-black/10 dark:bg-[#1e1d30] dark:text-slate-200 dark:hover:bg-white/10'
              }`}
            >
              {active && <Check className="h-3.5 w-3.5" />}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-[20px] font-bold text-black dark:text-white">Recommended for you</h2>
          <p className="mt-0.5 text-[13px] text-[#737373] dark:text-slate-400">
            Fresh videos from creators you’ll love
          </p>
        </div>
        {topRecommendation && (
          <span className="sr-only">
            AI Pick: {topRecommendation.category} ({topRecommendation.confidence}%)
          </span>
        )}
      </div>

      {videos.filteredVisionVideos.length === 0 ? (
        <EmptyState
          title="No Vision videos yet"
          description="Long-form videos in this category will appear here."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7">
          {videos.filteredVisionVideos.map((v) => (
          <article
            key={v.id}
            onClick={() => videos.setWatchingVideo(v)}
            className="group cursor-pointer"
          >
            <div className="relative aspect-video overflow-hidden rounded-[15px] bg-slate-200 dark:bg-[#1e1d30]">
              <img
                src={v.thumbnail || logoSpark}
                alt={v.title}
                className={`h-full w-full transition duration-300 group-hover:scale-105 ${
                  v.thumbnail ? 'object-cover' : 'object-contain p-12 bg-[#f2eefd] dark:bg-[#16132b]'
                }`}
              />
              <span className="absolute right-2.5 bottom-2.5 rounded-[6px] bg-black/80 px-2 py-0.5 text-[11px] font-semibold text-white">
                {v.duration}
              </span>
            </div>

            <div className="mt-3 flex items-start justify-between gap-2.5">
              <div className="flex items-start gap-3">
                <img
                  src={v.avatar || logoSpark}
                  alt={v.creator}
                  className="mt-0.5 h-9 w-9 shrink-0 rounded-full object-cover bg-[#f2eefd] p-0.5 dark:bg-[#16132b]"
                />
                <div>
                  <h3 className="line-clamp-2 text-[14.5px] font-bold leading-snug text-black transition group-hover:text-[#5f03ff] dark:text-white dark:group-hover:text-[#b794ff]">
                    {v.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-[12px] text-[#737373] dark:text-slate-400">
                    <span>{v.creator}</span>
                    {v.verified && <VerifiedBadge size={13} />}
                  </p>
                  <p className="text-[12px] text-[#8e8e93]">
                    {v.views} · {v.age}
                  </p>
                </div>
              </div>
              <div className="relative shrink-0" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  onClick={() => setOpenMenuId((cur) => (cur === v.id ? null : v.id))}
                  aria-label="Video options"
                  className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full text-[#737373] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                >
                  <MoreVertical className="h-4 w-4" />
                </button>
                {openMenuId === v.id && (
                  <div className="animate-[infliq-pop-in_0.16s_ease-out] absolute right-0 top-8 z-20 w-44 rounded-[12px] border border-black/10 bg-white p-1.5 text-xs shadow-lg dark:border-white/15 dark:bg-[#1e1d30]">
                    <button
                      type="button"
                      onClick={() => {
                        videos.toggleSaveVideo(v.id);
                        toast.success(videos.savedVideos[v.id] ? 'Removed from Watch Later' : 'Saved to Watch Later');
                        setOpenMenuId(null);
                      }}
                      className="w-full rounded-lg px-3 py-2 text-left text-black hover:bg-black/5 dark:text-white dark:hover:bg-white/10 cursor-pointer"
                    >
                      {videos.savedVideos[v.id] ? 'Remove from Watch Later' : 'Save to Watch Later'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard?.writeText(`${window.location.origin}/videos?watch=${encodeURIComponent(v.id)}`);
                        toast.success('Video link copied');
                        setOpenMenuId(null);
                      }}
                      className="w-full rounded-lg px-3 py-2 text-left text-black hover:bg-black/5 dark:text-white dark:hover:bg-white/10 cursor-pointer"
                    >
                      Copy link
                    </button>
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
        </div>
      )}
    </div>
  );
}

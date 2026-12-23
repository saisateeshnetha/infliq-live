/**
 * @module views/videos/VisionBrowseView.tsx
 * Shorts and Vision video hub view component (VisionBrowseView).
 */
import { useEffect, useMemo } from 'react';
import { Check, MoreVertical } from 'lucide-react';
import type { useVideosController } from '../../controllers/useVideosController';
import { scoreInterestCategories } from '../../services/aiRecommendationService';
import { useAuxSessionStore } from '../../store/zustandSessionStore';

interface VisionBrowseViewProps {
  videos: ReturnType<typeof useVideosController>;
}

export function VisionBrowseView({ videos }: VisionBrowseViewProps) {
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-7">
        {videos.filteredVisionVideos.map((v) => (
          <article
            key={v.id}
            onClick={() => videos.setWatchingVideo(v)}
            className="group cursor-pointer"
          >
            <div className="relative aspect-video overflow-hidden rounded-[15px] bg-slate-200 dark:bg-[#1e1d30]">
              <img
                src={v.thumbnail}
                alt={v.title}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute right-2.5 bottom-2.5 rounded-[6px] bg-black/80 px-2 py-0.5 text-[11px] font-semibold text-white">
                {v.duration}
              </span>
            </div>

            <div className="mt-3 flex items-start justify-between gap-2.5">
              <div className="flex items-start gap-3">
                <img
                  src={v.avatar}
                  alt={v.creator}
                  className="mt-0.5 h-9 w-9 shrink-0 rounded-full object-cover"
                />
                <div>
                  <h3 className="line-clamp-2 text-[14.5px] font-bold leading-snug text-black transition group-hover:text-[#5f03ff] dark:text-white dark:group-hover:text-[#b794ff]">
                    {v.title}
                  </h3>
                  <p className="mt-1 text-[12px] text-[#737373] dark:text-slate-400">
                    {v.creator}
                  </p>
                  <p className="text-[12px] text-[#8e8e93]">
                    {v.views} · {v.age}
                  </p>
                </div>
              </div>
              <MoreVertical className="mt-1 h-4 w-4 shrink-0 text-[#737373]" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

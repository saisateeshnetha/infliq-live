/**
 * @module views/videos/VideosHubView.tsx
 * Shorts and Vision video hub view component (VideosHubView).
 */
import type { useVideosController } from '../../controllers/useVideosController';
import { ShortsView } from './ShortsView';
import { VisionBrowseView } from './VisionBrowseView';
import { VisionWatchView } from './VisionWatchView';

function ShortsTabIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-[19px] w-[19px]" aria-hidden="true">
      <path d="M6.5 2.75H13.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="10" cy="11.5" r="6.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.6 9.1L12.7 11.5L8.6 13.9V9.1Z" fill="currentColor" />
    </svg>
  );
}

function VisionTabIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-[19px] w-[19px]" aria-hidden="true">
      <rect x="2.25" y="3.25" width="15.5" height="13.5" rx="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.3 7.5L13 10L8.3 12.5V7.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

interface VideosHubViewProps {
  videos: ReturnType<typeof useVideosController>;
}

export function VideosHubView({ videos }: VideosHubViewProps) {
  const isShorts = videos.mode === 'shorts';

  return (
    <div className="w-full px-3 py-2 sm:px-6">
      {/* Sub-header tabs: Shorts | Vision */}
      <div className="mb-4 flex items-center justify-between border-b border-black/10 dark:border-white/10">
        <div className="flex w-full max-w-[540px] items-center justify-around sm:justify-start sm:gap-24 mx-auto md:mx-0 md:pl-14">
          <button
            type="button"
            onClick={() => {
              videos.setWatchingVideo(null);
              videos.setMode('shorts');
            }}
            className={`relative inline-flex items-center gap-2 pb-3 text-[14.5px] font-semibold transition cursor-pointer ${
              isShorts
                ? 'text-[#5f03ff] dark:text-[#b794ff]'
                : 'text-[#8c8c8c] hover:text-black dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <ShortsTabIcon />
            <span>Shorts</span>
            {isShorts && (
              <span className="absolute inset-x-[-14px] -bottom-px h-[2.5px] rounded-full bg-[#5f03ff] dark:bg-[#b794ff]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => videos.setMode('vision')}
            className={`relative inline-flex items-center gap-2 pb-3 text-[14.5px] font-semibold transition cursor-pointer ${
              !isShorts
                ? 'text-[#5f03ff] dark:text-[#b794ff]'
                : 'text-[#8c8c8c] hover:text-black dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            <VisionTabIcon />
            <span>Vision</span>
            {!isShorts && (
              <span className="absolute inset-x-[-14px] -bottom-px h-[2.5px] rounded-full bg-[#5f03ff] dark:bg-[#b794ff]" />
            )}
          </button>
        </div>

        {!isShorts && (
          <p className="hidden lg:block shrink-0 pb-3 text-[12.5px] text-[#737373] dark:text-slate-400">
            Longer stories. More to discover.
          </p>
        )}
      </div>

      {isShorts ? (
        <ShortsView videos={videos} />
      ) : videos.watchingVideo ? (
        <VisionWatchView key={videos.watchingVideo.id} videos={videos} />
      ) : (
        <VisionBrowseView videos={videos} />
      )}
    </div>
  );
}

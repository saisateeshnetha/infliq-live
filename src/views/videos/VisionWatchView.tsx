/**
 * @module views/videos/VisionWatchView.tsx
 * Shorts and Vision video hub view component (VisionWatchView).
 */
import { useEffect, useState } from 'react';
import ReactPlayer from 'react-player';
import {
  ChevronLeft,
  Play,
  Pause,
  SkipForward,
  Volume2,
  VolumeX,
  Captions,
  Settings,
  Maximize2,
  ThumbsUp,
  MoreVertical,
  Mail,
  ListFilter,
} from 'lucide-react';
import { FIGMA_ICONS, MEDIA } from '../../models/MediaModel';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';
import type { useVideosController } from '../../controllers/useVideosController';
import { FigmaIcon } from '../components/FigmaIcon';

interface VisionWatchViewProps {
  videos: ReturnType<typeof useVideosController>;
}

export function VisionWatchView({ videos }: VisionWatchViewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progressPct, setProgressPct] = useState(20);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [upNextFilter, setUpNextFilter] = useState('all');
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [likedVideo, setLikedVideo] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [sortNewest, setSortNewest] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [watchComments, setWatchComments] = useState([
    {
      id: 'vw-1',
      author: 'Maria Lopez',
      time: '2d',
      avatar: MEDIA.avatars[0],
      text: 'This is the kind of escape I needed today. Beautifully captured!',
      likes: 124,
    },
  ]);

  const v = videos.watchingVideo;

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setProgressPct((p) => (p >= 100 ? 0 : Math.min(100, p + 0.5)));
    }, 500);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  if (!v) return null;

  const isSubscribed = !!videos.subscribedCreators[v.creator];
  const isSaved = !!videos.savedVideos[v.id];
  const upNextAll = videos.allVisionVideos.filter((item) => item.id !== v.id);
  const upNext =
    upNextFilter === 'creator'
      ? upNextAll.filter((i) => i.creator === v.creator || i.category === v.category)
      : upNextFilter === 'category'
        ? upNextAll.filter((i) => i.category === v.category)
        : upNextAll;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 pt-1">
      {/* Main Video Player & Meta */}
      <div className="space-y-4">
        {/* Mobile Back trigger */}
        <button
          type="button"
          onClick={() => videos.setWatchingVideo(null)}
          className="inline-flex md:hidden items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#5f03ff] dark:text-slate-300 cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" /> Back to Vision
        </button>

        {/* Player Surface */}
        <div className="relative aspect-video overflow-hidden rounded-[18px] bg-black shadow-lg">
          {v.streamUrl ? (
            <ReactPlayer
              src={v.streamUrl}
              playing={isPlaying}
              muted={isMuted}
              light={v.thumbnail}
              width="100%"
              height="100%"
            />
          ) : (
            <img
              src={v.thumbnail}
              alt={v.title}
              onClick={() => setIsPlaying((p) => !p)}
              className="h-full w-full cursor-pointer object-cover"
            />
          )}
          {captionsOn && (
            <div className="pointer-events-none absolute inset-x-0 bottom-16 flex justify-center px-4">
              <span className="rounded-md bg-black/75 px-3 py-1 text-xs font-medium text-white">
                {v.title} — {v.creator}
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent p-4 text-white">
            <div
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
                setProgressPct(pct);
              }}
              className="mb-3 h-[4px] w-full cursor-pointer rounded-full bg-white/30"
            >
              <div
                className="relative h-full rounded-full bg-[#5f03ff] transition-[width] duration-150"
                style={{ width: `${progressPct}%` }}
              >
                <span className="absolute -right-1.5 -top-1 h-2.5 w-2.5 rounded-full bg-[#5f03ff] ring-2 ring-white" />
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="cursor-pointer"
                >
                  {isPlaying ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (upNext[0]) videos.setWatchingVideo(upNext[0]);
                  }}
                  aria-label="Next video"
                  className="cursor-pointer"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                  className="cursor-pointer"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <span className="font-medium">03:24 / {v.duration}</span>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setCaptionsOn((c) => !c)}
                  aria-label="Toggle captions"
                  className={`cursor-pointer ${captionsOn ? 'text-[#b794ff]' : ''}`}
                >
                  <Captions className="h-4 w-4" />
                </button>
                <Settings className="h-4 w-4" />
                <span className="h-3.5 w-4 rounded-[2px] border border-white" />
                <Maximize2 className="h-4 w-4" />
              </div>
            </div>
          </div>
        </div>

        <h1 className="text-[19px] font-bold text-black dark:text-white">{v.title}</h1>

        {/* Creator & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <img src={v.avatar} alt={v.creator} className="h-10 w-10 rounded-full object-cover" />
            <div>
              <p className="text-[14.5px] font-bold text-black dark:text-white">{v.creator}</p>
              <p className="text-[12px] text-[#737373] dark:text-slate-400">{v.subscribers}</p>
            </div>
            <button
              type="button"
              onClick={() => videos.toggleSubscribe(v.creator)}
              className={`ml-3 h-[38px] rounded-full px-7 text-[13px] font-semibold transition cursor-pointer ${
                isSubscribed
                  ? 'bg-[#efefef] text-black dark:bg-[#1e1d30] dark:text-white'
                  : 'bg-[#5f03ff] text-white hover:bg-[#4900cc]'
              }`}
            >
              {isSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLikedVideo((l) => !l)}
              className={`inline-flex h-[38px] items-center gap-2 rounded-full px-4 text-[13px] font-semibold transition cursor-pointer ${
                likedVideo
                  ? 'bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#b794ff]'
                  : 'bg-[#f4f4f6] text-black hover:bg-black/10 dark:bg-[#1e1d30] dark:text-white'
              }`}
            >
              <ThumbsUp className={`h-4 w-4 ${likedVideo ? 'fill-[#5f03ff]' : 'fill-black dark:fill-white'}`} />{' '}
              {likedVideo ? '2.6K' : v.likes}
            </button>
            <button
              type="button"
              onClick={() => setShareCopied((s) => !s)}
              className="inline-flex h-[38px] items-center gap-2 rounded-full bg-[#f4f4f6] px-4 text-[13px] font-semibold text-black hover:bg-black/10 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
            >
              <FigmaIcon src={FIGMA_ICONS.visionShare} mode="mask" className="h-4 w-4" />{' '}
              {shareCopied ? 'Copied' : 'Share'}
            </button>
            <button
              type="button"
              onClick={() => videos.toggleSaveVideo(v.id)}
              className={`inline-flex h-[38px] items-center gap-2 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${
                isSaved
                  ? 'bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#b794ff]'
                  : 'bg-[#f4f4f6] text-black hover:bg-black/10 dark:bg-[#1e1d30] dark:text-white'
              }`}
            >
              <FigmaIcon src={FIGMA_ICONS.visionSave} mode="mask" className="h-4 w-4" />{' '}
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreMenuOpen((o) => !o)}
                aria-label="More options"
                className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#f4f4f6] text-black hover:bg-black/10 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
              {moreMenuOpen && (
                <div className="animate-[infliq-pop-in_0.16s_ease-out] absolute right-0 top-[44px] z-20 w-40 rounded-[14px] border border-black/10 bg-white p-1.5 text-xs shadow-lg dark:border-white/15 dark:bg-[#1e1d30]">
                  <button
                    type="button"
                    onClick={() => {
                      videos.toggleSaveVideo(v.id);
                      setMoreMenuOpen(false);
                    }}
                    className="w-full rounded-lg px-3 py-2 text-left hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
                  >
                    {isSaved ? 'Remove from Watch Later' : 'Save to Watch Later'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Description Card */}
        <div className="rounded-[16px] bg-[#f4f4f6] p-4 text-[13px] dark:bg-[#1e1d30]">
          <p className="font-bold text-black dark:text-white">
            {v.views} · {v.age}
          </p>
          <p className="mt-1.5 text-[#333333] dark:text-slate-300">
            {v.description}
            {showFullDesc &&
              ' Filmed across sunrise passes and quiet reflection pools with minimal gear to stay present in every scene.'}
          </p>
          <div className="mt-2.5 flex items-center justify-between">
            <div className="flex flex-wrap gap-2 text-[#5f03ff] dark:text-[#b794ff]">
              {v.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowFullDesc((s) => !s)}
              className="font-bold text-black hover:text-[#5f03ff] dark:text-white cursor-pointer"
            >
              {showFullDesc ? 'Show less' : 'Show more'}
            </button>
          </div>
        </div>

        {/* Comments Preview */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-[16px] font-bold text-black dark:text-white">
              {255 + watchComments.length} Comments
            </h3>
            <button
              type="button"
              onClick={() => setSortNewest((s) => !s)}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#737373] hover:text-[#5f03ff] dark:text-slate-400 cursor-pointer"
            >
              <ListFilter className="h-4 w-4" /> {sortNewest ? 'Newest first' : 'Sort by'}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const val = commentText.trim();
              if (!val) return;
              setWatchComments((prev) => [
                {
                  id: `vw-${Date.now()}`,
                  author: USER_PROFILE.name,
                  time: 'Just now',
                  avatar: USER_PROFILE.avatar,
                  text: val,
                  likes: 0,
                },
                ...prev,
              ]);
              setCommentText('');
            }}
            className="flex items-center gap-3"
          >
            <img
              src={USER_PROFILE.avatar}
              alt={USER_PROFILE.name}
              className="h-9 w-9 shrink-0 rounded-full object-cover"
            />
            <div className="flex flex-1 items-center gap-2.5 rounded-[12px] border border-[#e5e5ea] bg-white px-4 py-3 focus-within:border-[#5f03ff] dark:border-white/15 dark:bg-[#1e1d30]">
              <Mail className="h-4 w-4 shrink-0 text-[#475467] dark:text-slate-400" />
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="w-full bg-transparent text-[13.5px] text-black outline-none placeholder:text-[#737373] dark:text-white"
              />
            </div>
          </form>

          {(sortNewest ? [...watchComments].reverse() : watchComments).map((c) => (
            <div key={c.id} className="flex items-start justify-between gap-3 pt-1">
              <div className="flex items-start gap-3">
                <img
                  src={c.avatar}
                  alt={c.author}
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
                <div>
                  <p className="text-[13px] font-bold text-black dark:text-white">
                    {c.author} <span className="ml-1 font-normal text-[#8e8e93]">{c.time}</span>
                  </p>
                  <p className="mt-0.5 text-[13px] text-[#333333] dark:text-slate-300">{c.text}</p>
                </div>
              </div>
              <div className="flex flex-col items-center text-[#475467] dark:text-slate-400">
                <FigmaIcon src={FIGMA_ICONS.reply} mode="mask" className="h-4 w-4" />
                <span className="text-[10px]">{c.likes}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Up Next Sidebar */}
      <aside className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-[17px] font-bold text-black dark:text-white">Up next</h3>
          <div className="flex items-center gap-2.5 text-[12.5px] text-[#737373] dark:text-slate-400">
            <span>Autoplay</span>
            <button
              type="button"
              role="switch"
              aria-checked={videos.autoplay}
              onClick={videos.toggleAutoplay}
              className={`h-6 w-11 rounded-full p-0.5 transition cursor-pointer ${
                videos.autoplay ? 'bg-[#5f03ff]' : 'bg-slate-300 dark:bg-slate-700'
              }`}
            >
              <span
                className={`block h-5 w-5 rounded-full bg-white transition ${
                  videos.autoplay ? 'translate-x-5' : ''
                }`}
              />
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setUpNextFilter('all')}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer ${
              upNextFilter === 'all'
                ? 'bg-[#efeff2] font-semibold text-black dark:bg-[#5f03ff] dark:text-white'
                : 'bg-[#f4f4f6] text-[#4a4a4a] dark:bg-[#1e1d30] dark:text-slate-300'
            }`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setUpNextFilter('creator')}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer ${
              upNextFilter === 'creator'
                ? 'bg-[#efeff2] font-semibold text-black dark:bg-[#5f03ff] dark:text-white'
                : 'bg-[#f4f4f6] text-[#4a4a4a] dark:bg-[#1e1d30] dark:text-slate-300'
            }`}
          >
            From {v.creator}
          </button>
          <button
            type="button"
            onClick={() => setUpNextFilter('category')}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-medium cursor-pointer ${
              upNextFilter === 'category'
                ? 'bg-[#efeff2] font-semibold text-black dark:bg-[#5f03ff] dark:text-white'
                : 'bg-[#f4f4f6] text-[#4a4a4a] dark:bg-[#1e1d30] dark:text-slate-300'
            }`}
          >
            {v.category}
          </button>
        </div>

        <div className="space-y-3.5">
          {upNext.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => videos.setWatchingVideo(item)}
              className="flex w-full gap-3 text-left transition hover:opacity-85 cursor-pointer"
            >
              <div className="relative h-[86px] w-[152px] sm:h-[106px] sm:w-[188px] shrink-0 overflow-hidden rounded-[12px] bg-black">
                <img src={item.thumbnail} alt={item.title} className="h-full w-full object-cover" />
                <span className="absolute right-1.5 bottom-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                  {item.duration}
                </span>
              </div>
              <div className="min-w-0 flex-1 py-0.5">
                <p className="line-clamp-2 text-[13.5px] font-bold leading-snug text-black dark:text-white">
                  {item.title}
                </p>
                <p className="mt-1.5 text-[12px] text-[#737373] dark:text-slate-400">
                  {item.creator}
                </p>
                <p className="text-[11.5px] text-[#8e8e93]">
                  {item.views} · {item.age}
                </p>
              </div>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}

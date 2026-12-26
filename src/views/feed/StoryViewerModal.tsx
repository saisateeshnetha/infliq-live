/**
 * @module views/feed/StoryViewerModal.tsx
 * Feed, stories, and buzz view component (StoryViewerModal).
 */
import { useEffect, useState } from 'react';
import Stories from 'react-insta-stories';
import { motion } from 'framer-motion';
import { useSwipeable } from 'react-swipeable';
import { formatDistanceToNow } from 'date-fns';
import { X, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import logoBlack from '../../assets/logo-black.svg';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { useAppSelector } from '../../store/hooks';
import type { StoryItem } from '../../types';
import { FigmaIcon } from '../components/FigmaIcon';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface StoryViewerModalProps {
  stories: StoryItem[];
  activeIndex: number | null;
  onSelectIndex: (idx: number) => void;
  onClose: () => void;
  onOpenCreateStory: () => void;
}

export function StoryViewerModal({
  stories,
  activeIndex,
  onSelectIndex,
  onClose,
  onOpenCreateStory,
}: StoryViewerModalProps) {
  const authUser = useAppSelector((s) => s.auth.user);
  const [openedAt] = useState(() => Date.now());
  const [autoPlayStories, setAutoPlayStories] = useState(false);
  const safeIndex = activeIndex ?? 0;

  const prev = () => onSelectIndex((safeIndex - 1 + stories.length) % stories.length);
  const next = () => onSelectIndex((safeIndex + 1) % stories.length);
  const swipeHandlers = useSwipeable({
    onSwipedLeft: next,
    onSwipedRight: prev,
    trackMouse: true,
  });

  useEffect(() => {
    if (activeIndex === null || activeIndex === undefined) return;
    const goPrev = () => onSelectIndex((activeIndex - 1 + stories.length) % stories.length);
    const goNext = () => onSelectIndex((activeIndex + 1) % stories.length);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, stories.length, onSelectIndex, onClose]);

  if (activeIndex === null || activeIndex === undefined) return null;
  const current = stories[activeIndex] || stories[0];
  const syncedAgo = formatDistanceToNow(openedAt, { addSuffix: true });

  return (
    <div className="animate-[infliq-fade-in_0.18s_ease-out] fixed inset-0 z-50 flex flex-col md:flex-row bg-[#f7f7f7] dark:bg-[#0c0a1d]">
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close story viewer"
        className="absolute top-6 left-6 z-20 inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-black shadow-md transition hover:scale-105 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Top Right Bell + Avatar Chrome matching Figma */}
      <div className="hidden md:flex absolute top-6 right-8 z-20 items-center gap-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="Notifications"
          className="relative inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#efefef] text-black dark:bg-[#1e1d30] dark:text-white cursor-pointer"
        >
          <FigmaIcon src={FIGMA_ICONS.notifBell} mode="mask" className="h-[20px] w-[18px]" />
          <span className="absolute top-[9px] right-[10px] h-2 w-2 rounded-full bg-[#ff049f]" />
        </button>
        <img
          src={authUser?.avatar || logoBlack}
          alt={authUser?.name || authUser?.username || 'Profile'}
          className="h-[42px] w-[42px] rounded-full object-cover bg-[#f2eefd]"
        />
      </div>

      {/* Left Story Player */}
      <div className="relative flex flex-1 items-center justify-center p-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous story"
          className="absolute left-6 z-10 inline-flex h-[42px] w-[42px] items-center justify-center rounded-[10px] bg-white text-black shadow-sm transition hover:bg-neutral-50 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <motion.div
          key={current.id}
          {...swipeHandlers}
          initial={{ opacity: 0.7, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.18 }}
          className="relative h-[66vh] md:h-[78vh] w-full max-w-[440px]"
        >
          <div className="absolute -top-7 left-1/2 z-10 -translate-x-1/2">
            <div className="relative">
              <img
                src={current.avatar}
                alt={current.name}
                className="h-[68px] w-[68px] rounded-full border-[4px] border-white object-cover shadow-md dark:border-[#1e1d30]"
              />
              {current.verified && (
                <span className="absolute right-0 bottom-0">
                  <VerifiedBadge size={20} />
                </span>
              )}
            </div>
          </div>

          {autoPlayStories ? (
            <div className="h-full w-full overflow-hidden rounded-[28px] border-[4px] border-white shadow-xl dark:border-[#1e1d30]">
              <Stories
                stories={stories.slice(safeIndex).map((s) => ({
                  url: s.image,
                  header: {
                    heading: s.name,
                    subheading: s.location,
                    profileImage: s.avatar,
                  },
                }))}
                defaultInterval={4500}
                width="100%"
                height="100%"
                onAllStoriesEnd={next}
              />
            </div>
          ) : (
            <img
              src={current.image}
              alt={current.name}
              onClick={() => setAutoPlayStories(true)}
              title="Click to play story sequence"
              className="h-full w-full cursor-pointer rounded-[28px] border-[4px] border-white object-cover shadow-xl dark:border-[#1e1d30]"
            />
          )}
          <span className="sr-only">{syncedAgo}</span>
        </motion.div>

        <button
          type="button"
          onClick={next}
          aria-label="Next story"
          className="absolute right-6 z-10 inline-flex h-[42px] w-[42px] items-center justify-center rounded-[10px] bg-white text-black shadow-sm transition hover:bg-neutral-50 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Right Stories Drawer directly on dashed separator */}
      <aside className="hidden md:flex w-[420px] lg:w-[460px] shrink-0 flex-col border-l border-dashed border-[#d9d9d9] px-10 pt-24 pb-8 dark:border-white/15">
        <h2 className="text-[18px] font-bold text-black dark:text-white">Stories</h2>

        <button
          type="button"
          onClick={onOpenCreateStory}
          className="mt-6 flex items-center gap-4 text-left cursor-pointer group"
        >
          <span className="inline-flex h-[54px] w-[54px] items-center justify-center rounded-full border-2 border-dashed border-[#5f03ff] text-[#5f03ff] transition group-hover:bg-[#f2eefd] dark:group-hover:bg-[#5f03ff]/15">
            <Plus className="h-6 w-6" />
          </span>
          <span className="text-[14.5px] font-medium text-black dark:text-white">
            Add your story
          </span>
        </button>

        <div className="mt-7 space-y-4 overflow-y-auto pr-2">
          {stories.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              className="flex w-full items-center justify-between py-1 text-left transition hover:opacity-80 cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="relative">
                  <img
                    src={s.avatar}
                    alt={s.name}
                    className={`h-[48px] w-[48px] rounded-full border-2 object-cover ${
                      idx === activeIndex
                        ? 'border-[#5f03ff]'
                        : 'border-[#5f03ff]/75'
                    }`}
                  />
                  {s.verified && (
                    <span className="absolute -right-0.5 -bottom-0.5">
                      <VerifiedBadge size={14} />
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-black dark:text-white">
                    {s.name}
                  </p>
                  <p className="text-[12px] text-[#737373] dark:text-slate-400">
                    {s.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 border-l border-[#e4e4ec] pl-3 dark:border-white/15">
                <span className="text-[12px] font-medium text-[#5f03ff] dark:text-[#a78bfa]">
                  {s.count}{' '}
                  <span className="font-normal text-[#8e8e93]">{s.time}</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}

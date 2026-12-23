/**
 * @module views/videos/ShortsView.tsx
 * Shorts and Vision video hub view component (ShortsView).
 */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useSwipeable } from 'react-swipeable';
import { ArrowUp, ArrowDown, X } from 'lucide-react';
import { SHORTS_COMMENTS_INITIAL } from '../../models/VideosModel';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';
import type { useVideosController } from '../../controllers/useVideosController';
import { EngagementBar } from '../components/EngagementBar';
import { FigmaIcon } from '../components/FigmaIcon';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface ShortsViewProps {
  videos: ReturnType<typeof useVideosController>;
}

export function ShortsView({ videos }: ShortsViewProps) {
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [shortComments, setShortComments] = useState(SHORTS_COMMENTS_INITIAL);
  const [commentText, setCommentText] = useState('');
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});
  const commentInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!commentsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCommentsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [commentsOpen]);

  const s = videos.currentShort;
  const isFollowing = !!videos.followedCreators[s.creator];
  const reelSwipeHandlers = useSwipeable({
    onSwipedUp: videos.nextShort,
    onSwipedDown: videos.prevShort,
    trackMouse: true,
  });

  const handleSendComment = (e: FormEvent) => {
    e.preventDefault();
    const val = commentText.trim();
    if (!val) return;
    setShortComments((prev) => [
      {
        id: `sc-${Date.now()}`,
        author: USER_PROFILE.name,
        time: 'Just now',
        avatar: USER_PROFILE.avatar,
        text: val,
        likes: 0,
        replies: 0,
      },
      ...prev,
    ]);
    setCommentText('');
  };

  return (
    <div className="relative mx-auto flex max-w-[776px] items-center justify-center gap-6 py-1">
      {/* Tall Vertical Reel Card matching shorts.png */}
      <motion.div
        key={s.id}
        {...reelSwipeHandlers}
        initial={{ opacity: 0.75, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="relative h-[calc(100dvh-176px)] min-h-[480px] max-h-[840px] w-full sm:w-auto sm:aspect-[9/14.5] max-w-[520px] overflow-hidden rounded-[36px] bg-black shadow-xl"
      >
        <img src={s.image} alt={s.caption} className="h-full w-full object-cover" />

        {/* Mobile bottom creator info & overlay controls */}
        <div className="sm:hidden absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="sm:hidden absolute right-3 bottom-20 text-white">
          <EngagementBar
            layout="vertical"
            likes={s.likes}
            liked={s.liked}
            commentsCount={s.comments}
            reposts={s.reposts}
            shares={s.shares}
            onLike={() => videos.toggleLikeShort(s.id)}
            onComment={() => setCommentsOpen(true)}
          />
        </div>
        <div className="sm:hidden absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="flex items-center gap-2">
            <img src={s.avatar} alt={s.creator} className="h-9 w-9 rounded-full border border-white object-cover" />
            <span className="text-sm font-semibold">{s.creator}</span>
            {s.verified && <VerifiedBadge size={16} />}
            <button
              type="button"
              onClick={() => videos.toggleFollowCreator(s.creator)}
              className="ml-1 rounded-full bg-[#5f03ff] px-3 py-1 text-xs font-semibold text-white cursor-pointer"
            >
              {isFollowing ? 'Following' : '+ Follow'}
            </button>
          </div>
          <p className="mt-1.5 text-xs text-white/90">
            {s.caption} <span className="font-semibold">{s.hashtag}</span>
          </p>
        </div>
      </motion.div>

      {/* Desktop Right Column matching shorts.png */}
      <div className="hidden sm:flex h-[calc(100dvh-176px)] min-h-[480px] max-h-[840px] flex-col items-center justify-between py-2">
        <div className="flex flex-col items-center gap-2">
          <img
            src={s.avatar}
            alt={s.creator}
            className="h-[52px] w-[52px] rounded-full object-cover"
          />
          <div className="flex items-center gap-1">
            <span className="text-[13px] font-bold text-black dark:text-white">{s.creator}</span>
            {s.verified && <VerifiedBadge size={15} />}
          </div>
          <button
            type="button"
            onClick={() => videos.toggleFollowCreator(s.creator)}
            className={`rounded-full px-4 py-1 text-[12px] font-semibold transition cursor-pointer ${
              isFollowing
                ? 'border border-black/15 bg-black/5 text-black dark:border-white/15 dark:bg-[#1e1d30] dark:text-white'
                : 'bg-[#5f03ff] text-white hover:bg-[#4900cc]'
            }`}
          >
            {isFollowing ? 'Following' : '+ Follow'}
          </button>
        </div>

        <EngagementBar
          layout="vertical"
          likes={s.likes}
          liked={s.liked}
          commentsCount={s.comments}
          reposts={s.reposts}
          shares={s.shares}
          onLike={() => videos.toggleLikeShort(s.id)}
          onComment={() => setCommentsOpen((o) => !o)}
        />

        {/* Audio vinyl disc matching bottom-right circle on shorts.png */}
        <div
          className="relative h-[40px] w-[40px] overflow-hidden rounded-full border-2 border-[#5f03ff]/40 bg-black shadow-md"
          style={{ animation: 'infliq-spin-slow 10s linear infinite' }}
        >
          <img src={s.discImage} alt="Original audio" className="h-full w-full object-cover" />
          <span className="absolute inset-0 m-auto h-2.5 w-2.5 rounded-full bg-white ring-2 ring-black/40" />
        </div>
      </div>

      {/* Reel Up / Down Switcher Dock */}
      <div className="hidden sm:flex flex-col gap-2.5">
        <button
          type="button"
          onClick={videos.prevShort}
          aria-label="Previous short"
          className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-[12px] border border-[#e5e5ea] bg-white text-black shadow-sm transition hover:border-[#5f03ff] dark:border-white/15 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={videos.nextShort}
          aria-label="Next short"
          className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-[12px] border border-[#e5e5ea] bg-white text-black shadow-sm transition hover:border-[#5f03ff] dark:border-white/15 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
        >
          <ArrowDown className="h-4 w-4" />
        </button>
      </div>

      {/* Slide-over Comments_1 Drawer matching comments_1.png */}
      {commentsOpen && (
        <div
          onClick={() => setCommentsOpen(false)}
          className="animate-[infliq-fade-in_0.16s_ease-out] fixed inset-0 z-50 flex justify-end bg-black/25 backdrop-blur-[1px]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-[infliq-slide-left_0.22s_ease-out] flex h-full w-full sm:w-[453px] flex-col bg-white shadow-[-10px_0_32px_rgba(0,0,0,0.18)] dark:border-l dark:border-white/10 dark:bg-[#161428]"
          >
          <div className="flex items-center justify-between px-6 py-5 border-b border-black/5 dark:border-white/10">
            <h3 className="text-[18px] font-bold text-black dark:text-white">Comments</h3>
            <button
              type="button"
              onClick={() => setCommentsOpen(false)}
              aria-label="Close comments"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-sm border border-black/5 hover:bg-black/5 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            {shortComments.map((c) => {
              const cLiked = !!likedComments[c.id];
              return (
                <div key={c.id} className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={c.avatar}
                      alt={c.author}
                      className="h-10 w-10 shrink-0 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-[13.5px] font-bold text-black dark:text-white">
                        {c.author}{' '}
                        <span className="ml-1 font-normal italic text-[#8e8e93]">{c.time}</span>
                      </p>
                      <p className="mt-0.5 text-[13px] text-[#222222] dark:text-slate-300">
                        {c.text}
                      </p>
                      <p className="mt-1.5 text-[12px] text-[#8e8e93]">
                        {c.likes + (cLiked ? 1 : 0)} Likes &nbsp;&nbsp;&nbsp; {c.replies}{' '}
                        {c.replies === 1 ? 'Reply' : 'Replies'}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 pt-1 text-black dark:text-slate-300">
                    <button
                      type="button"
                      onClick={() => {
                        setCommentText(`@${c.author} `);
                        commentInputRef.current?.focus();
                      }}
                      aria-label={`Reply to ${c.author}`}
                      className="cursor-pointer transition hover:text-[#5f03ff]"
                    >
                      <FigmaIcon src={FIGMA_ICONS.reply} mode="mask" className="h-[18px] w-[18px]" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLikedComments((prev) => ({ ...prev, [c.id]: !prev[c.id] }))
                      }
                      aria-label="Like comment"
                      className={`cursor-pointer transition hover:text-[#ff049f] ${
                        cLiked ? 'text-[#ff049f]' : ''
                      }`}
                    >
                      <FigmaIcon
                        src={cLiked ? FIGMA_ICONS.fingerLoveActive : FIGMA_ICONS.fingerLove}
                        mode="mask"
                        className="h-[22px] w-[16px]"
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleSendComment}
            className="flex items-center gap-3 border-t border-black/10 px-6 py-4 dark:border-white/10"
          >
            <img
              src={USER_PROFILE.avatar}
              alt={USER_PROFILE.name}
              className="h-10 w-10 rounded-full object-cover"
            />
            <input
              ref={commentInputRef}
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Type Comment"
              className="flex-1 bg-transparent text-[14px] text-black outline-none placeholder:text-[#737373] dark:text-white"
            />
            <button
              type="submit"
              className="inline-flex h-[40px] items-center gap-2 rounded-[10px] bg-black px-5 text-[13.5px] font-semibold text-white transition hover:bg-neutral-800 dark:bg-[#5f03ff] cursor-pointer"
            >
              <FigmaIcon src={FIGMA_ICONS.sendOutline} mode="mask" className="h-4 w-4 text-white" />
              <span>Send</span>
            </button>
          </form>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * @module views/videos/ShortsView.tsx
 * Shorts and Vision video hub view component (ShortsView).
 */
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useSwipeable } from 'react-swipeable';
import toast from 'react-hot-toast';
import { ArrowUp, ArrowDown, X, Volume2, VolumeX, Play } from 'lucide-react';
import logoSpark from '../../assets/logo-black.svg';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { useGetPostCommentsQuery, useSyncFeedCommentMutation } from '../../services/infliqApi';
import { attachHlsStream } from '../../services/mediaService';
import { useAppSelector } from '../../store/hooks';
import type { useVideosController } from '../../controllers/useVideosController';
import type { FeedComment } from '../../types';
import { EmptyState } from '../components/common';
import { EngagementBar } from '../components/EngagementBar';
import { FigmaIcon } from '../components/FigmaIcon';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface ShortsViewProps {
  videos: ReturnType<typeof useVideosController>;
}

export function ShortsView({ videos }: ShortsViewProps) {
  const authUser = useAppSelector((s) => s.auth.user);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [localComments, setLocalComments] = useState<FeedComment[]>([]);
  const [commentText, setCommentText] = useState('');
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});
  const [repostedShorts, setRepostedShorts] = useState<Record<string, boolean>>({});
  const [sharedShorts, setSharedShorts] = useState<Record<string, number>>({});
  const [isMuted, setIsMuted] = useState(true);
  const [pausedShortId, setPausedShortId] = useState<string | null>(null);
  const commentInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const s = videos.currentShort;
  const isPaused = pausedShortId === s?.id;
  const { data: commentsData } = useGetPostCommentsQuery(
    { postId: s?.id || '' },
    { skip: !s?.id || !commentsOpen }
  );
  const [syncComment] = useSyncFeedCommentMutation();

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !s?.streamUrl) return;
    if (s.streamUrl.endsWith('.m3u8')) {
      return attachHlsStream(el, s.streamUrl);
    }
    el.src = s.streamUrl;
    void el.play().catch(() => undefined);
    return undefined;
  }, [s?.id, s?.streamUrl]);

  const shortComments: FeedComment[] = [
    ...localComments,
    ...(Array.isArray(commentsData?.comments)
      ? (commentsData.comments as Array<Record<string, unknown>>).map((c) => {
          const author = (c.author as Record<string, unknown> | undefined) ?? {};
          return {
            id: String(c.id || ''),
            author: String(author.name || author.username || 'User'),
            avatar: String(author.avatar || ''),
            time: c.createdAt ? new Date(String(c.createdAt)).toLocaleDateString() : 'Just now',
            text: String(c.text || ''),
            likes: Number(c.likesCount ?? 0),
            replies: Number(c.repliesCount ?? 0),
          };
        })
      : []),
  ];

  useEffect(() => {
    if (!commentsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCommentsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [commentsOpen]);

  const reelSwipeHandlers = useSwipeable({
    onSwipedUp: videos.nextShort,
    onSwipedDown: videos.prevShort,
    trackMouse: true,
  });

  if (!s) {
    return (
      <div className="mx-auto max-w-[776px] py-10">
        <EmptyState
          title="No Shorts yet"
          description="Short vertical videos from creators will appear here."
        />
      </div>
    );
  }

  const isFollowing = !!videos.followedCreators[s.creator];
  const isReposted = !!repostedShorts[s.id];

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play().catch(() => undefined);
      setPausedShortId(null);
    } else {
      el.pause();
      setPausedShortId(s.id);
    }
  };

  const handleRepostShort = () => {
    setRepostedShorts((prev) => {
      const next = !prev[s.id];
      toast.success(next ? 'Short reposted' : 'Repost removed');
      return { ...prev, [s.id]: next };
    });
  };

  const handleShareShort = () => {
    const url = `${window.location.origin}/videos?short=${encodeURIComponent(s.id)}`;
    void navigator.clipboard?.writeText(url);
    setSharedShorts((prev) => ({ ...prev, [s.id]: (prev[s.id] ?? 0) + 1 }));
    toast.success('Short link copied');
  };

  const handleSendComment = (e: FormEvent) => {
    e.preventDefault();
    const val = commentText.trim();
    if (!val) return;
    setLocalComments((prev) => [
      {
        id: `sc-${Date.now()}`,
        author: authUser?.name || authUser?.username || 'You',
        time: 'Just now',
        avatar: authUser?.avatar || '',
        text: val,
        likes: 0,
        replies: 0,
      },
      ...prev,
    ]);
    void syncComment({ postId: s.id, text: val });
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
        {s.streamUrl ? (
          <>
            <video
              ref={videoRef}
              poster={s.image || logoSpark}
              muted={isMuted}
              loop
              playsInline
              autoPlay
              onClick={handleTogglePlay}
              className="h-full w-full cursor-pointer object-cover"
            />
            {isPaused && (
              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label="Play short"
                className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm cursor-pointer"
              >
                <Play className="h-6 w-6 fill-white" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute short' : 'Mute short'}
              className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm cursor-pointer"
            >
              {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          </>
        ) : (
          <img
            src={s.image || logoSpark}
            alt={s.caption}
            className={`h-full w-full ${s.image ? 'object-cover' : 'object-contain p-20 bg-[#16132b]'}`}
          />
        )}

        {/* Mobile bottom creator info & overlay controls */}
        <div className="sm:hidden absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
        <div className="sm:hidden absolute right-3 bottom-20 text-white">
          <EngagementBar
            layout="vertical"
            likes={s.likes}
            liked={s.liked}
            commentsCount={s.comments}
            reposts={s.reposts + (isReposted ? 1 : 0)}
            shares={s.shares + (sharedShorts[s.id] ?? 0)}
            onLike={() => videos.toggleLikeShort(s.id)}
            onComment={() => setCommentsOpen(true)}
            onRepost={handleRepostShort}
            onShare={handleShareShort}
          />
        </div>
        <div className="sm:hidden absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="flex items-center gap-2">
            <img src={s.avatar || logoSpark} alt={s.creator} className="h-9 w-9 rounded-full border border-white object-cover bg-white" />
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
            src={s.avatar || logoSpark}
            alt={s.creator}
            className="h-[52px] w-[52px] rounded-full object-cover bg-white"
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
          reposts={s.reposts + (isReposted ? 1 : 0)}
          shares={s.shares + (sharedShorts[s.id] ?? 0)}
          onLike={() => videos.toggleLikeShort(s.id)}
          onComment={() => setCommentsOpen((o) => !o)}
          onRepost={handleRepostShort}
          onShare={handleShareShort}
        />

        {/* Audio vinyl disc matching bottom-right circle on shorts.png */}
        <div
          className="relative h-[40px] w-[40px] overflow-hidden rounded-full border-2 border-[#5f03ff]/40 bg-black shadow-md"
          style={{ animation: 'infliq-spin-slow 10s linear infinite' }}
        >
          <img src={s.discImage || logoSpark} alt="Original audio" className="h-full w-full object-cover bg-white" />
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
                      src={c.avatar || logoSpark}
                      alt={c.author}
                      className="h-10 w-10 shrink-0 rounded-full object-cover bg-[#f2eefd]"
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
              src={authUser?.avatar || logoSpark}
              alt={authUser?.name || authUser?.username || 'You'}
              className="h-10 w-10 rounded-full object-cover bg-[#f2eefd]"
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

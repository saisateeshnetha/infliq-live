/**
 * @module views/feed/PostDetailModal.tsx
 * Feed, stories, and buzz view component (PostDetailModal).
 */
import { useEffect, useRef, useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { X, ChevronLeft, ChevronRight, MoreHorizontal, Maximize2 } from 'lucide-react';
import logoBlack from '../../assets/logo-black.svg';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { useAppSelector } from '../../store/hooks';
import type { FeedPost } from '../../types';
import { EngagementBar } from '../components/EngagementBar';
import { FigmaIcon } from '../components/FigmaIcon';
import { VerifiedBadge } from '../components/VerifiedBadge';

interface PostDetailModalProps {
  post: FeedPost | null;
  commentInput: string;
  onChangeComment: (val: string) => void;
  onAddComment: (postId: string) => void;
  onToggleLike: (postId: string) => void;
  onClose: () => void;
}

export function PostDetailModal({
  post,
  commentInput,
  onChangeComment,
  onAddComment,
  onToggleLike,
  onClose,
}: PostDetailModalProps) {
  const authUser = useAppSelector((s) => s.auth.user);
  const [imageIndex, setImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [post, onClose]);

  if (!post) return null;

  const images = post.images || [];
  const nextImg = () => setImageIndex((i) => (i + 1) % images.length);
  const prevImg = () => setImageIndex((i) => (i - 1 + images.length) % images.length);

  const toggleCommentLike = (cid: string) =>
    setLikedComments((prev) => ({ ...prev, [cid]: !prev[cid] }));

  return (
    <div className="animate-[infliq-fade-in_0.18s_ease-out] fixed inset-0 z-50 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden bg-[#f7f7f7] dark:bg-[#0c0a1d]">
      {/* Close Button Top Left */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close post view"
        className="absolute top-6 left-6 z-20 inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-black shadow-md transition hover:scale-105 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Left Photo Stage */}
      <div className="relative flex flex-1 items-center justify-center p-6 md:p-14">
        {images.length > 1 && (
          <button
            type="button"
            onClick={prevImg}
            aria-label="Previous image"
            className="absolute left-6 z-10 inline-flex h-[42px] w-[42px] items-center justify-center rounded-[10px] bg-white text-black shadow-sm transition hover:bg-neutral-50 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div className="relative">
          <img
            src={images[imageIndex]}
            alt=""
            onClick={() => setLightboxOpen(true)}
            className="max-h-[45vh] md:max-h-[80vh] w-full max-w-[780px] rounded-[24px] border-4 border-white object-cover shadow-[0_8px_36px_rgba(0,0,0,0.08)] dark:border-[#1e1d30] cursor-zoom-in"
          />
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open fullscreen gallery"
            className="absolute right-4 bottom-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition hover:bg-black/75 cursor-pointer"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>

        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          index={imageIndex}
          slides={images.map((src) => ({ src }))}
        />

        {images.length > 1 && (
          <button
            type="button"
            onClick={nextImg}
            aria-label="Next image"
            className="absolute right-6 z-10 inline-flex h-[42px] w-[42px] items-center justify-center rounded-[10px] bg-white text-black shadow-sm transition hover:bg-neutral-50 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Right Comments Drawer */}
      <aside className="flex w-full md:w-[440px] lg:w-[545px] shrink-0 flex-col bg-white shadow-[-4px_0_24px_rgba(0,0,0,0.04)] dark:border-l dark:border-white/10 dark:bg-[#141226]">
        <div className="px-6 sm:px-7 pt-7 pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={post.avatar}
                alt={post.author}
                className="h-11 w-11 rounded-full object-cover"
              />
              <span className="text-[16px] font-semibold text-black dark:text-white">
                {post.author}
              </span>
              {post.verified && <VerifiedBadge size={18} />}
            </div>
            <div className="relative flex items-center gap-2">
              {copiedNotice && (
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                  Link copied
                </span>
              )}
              <button
                type="button"
                onClick={() => setCopiedNotice((v) => !v)}
                aria-label="Post actions"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
              >
                <MoreHorizontal className="h-5 w-5 text-black dark:text-slate-300" />
              </button>
            </div>
          </div>

          <p className="mt-4 text-[14px] leading-relaxed text-[#222222] dark:text-slate-200">
            {post.caption}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-3">
            {post.hashtags.map((tag) => (
              <span
                key={tag}
                className="text-[13.5px] font-medium text-[#5f03ff] dark:text-[#a78bfa]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-4">
            <EngagementBar
              layout="icons-only"
              likes={post.likes}
              liked={post.liked}
              onLike={() => onToggleLike(post.id)}
              onComment={() => inputRef.current?.focus()}
            />
          </div>
        </div>

        <div className="mx-6 sm:mx-7 border-t border-dashed border-[#d9d9d9] dark:border-white/15" />

        <div className="flex-1 space-y-5 overflow-y-auto px-6 sm:px-7 py-6">
          {(post.comments || []).map((c) => {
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
                      <span className="ml-1 font-normal text-[#8e8e93]">{c.time}</span>
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#222222] dark:text-slate-300">
                      {c.text}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#8e8e93]">
                      {c.likes + (cLiked ? 1 : 0)} Likes &nbsp;&nbsp;&nbsp; {c.replies} Replies
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3 pt-1 text-black dark:text-slate-300">
                  <button
                    type="button"
                    onClick={() => {
                      onChangeComment(`@${c.author} `);
                      inputRef.current?.focus();
                    }}
                    aria-label={`Reply to ${c.author}`}
                    className="cursor-pointer transition hover:text-[#5f03ff]"
                  >
                    <FigmaIcon src={FIGMA_ICONS.reply} mode="mask" className="h-[18px] w-[18px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleCommentLike(c.id)}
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
          onSubmit={(e) => {
            e.preventDefault();
            onAddComment(post.id);
          }}
          className="flex items-center gap-3 border-t border-black/10 px-6 py-4 dark:border-white/10"
        >
          <img
            src={authUser?.avatar || logoBlack}
            alt=""
            className="h-10 w-10 rounded-full object-cover bg-[#f2eefd]"
          />
          <input
            ref={inputRef}
            type="text"
            value={commentInput}
            onChange={(e) => onChangeComment(e.target.value)}
            placeholder="Type Comment"
            className="flex-1 bg-transparent text-[14px] text-black outline-none placeholder:text-[#737373] dark:text-white"
          />
          <button
            type="submit"
            className="inline-flex h-[40px] items-center gap-2 rounded-[10px] bg-[#5f03ff] px-4 text-[13.5px] font-semibold text-white transition hover:bg-[#4900cc] cursor-pointer"
          >
            <FigmaIcon src={FIGMA_ICONS.sendFilled} mode="mask" className="h-4 w-4 text-white" />
            <span>Send</span>
          </button>
        </form>
      </aside>
    </div>
  );
}

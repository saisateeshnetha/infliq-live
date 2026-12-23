/**
 * @module views/components/EngagementBar.tsx
 * Shared application shell and layout component (EngagementBar).
 */
import { useState } from 'react';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { FigmaIcon } from './FigmaIcon';

/**
 * Shared Figma engagement action bar reused across Feed cards, Shorts, and Post Detail modal.
 * @param {'horizontal' | 'vertical' | 'icons-only'} layout
 */
interface EngagementBarProps {
  likes?: number | string;
  liked?: boolean;
  commentsCount?: number;
  reposts?: number;
  shares?: number;
  onLike?: () => void;
  onComment?: () => void;
  onRepost?: () => void;
  onShare?: () => void;
  onMore?: () => void;
  layout?: 'horizontal' | 'vertical' | 'icons-only';
}

export function EngagementBar({
  likes,
  liked = false,
  commentsCount = 0,
  reposts,
  shares,
  onLike,
  onComment,
  onRepost,
  onShare,
  onMore,
  layout = 'horizontal',
}: EngagementBarProps) {
  const [reposted, setReposted] = useState(false);
  const [shared, setShared] = useState(false);

  const handleRepost = () => {
    setReposted((r) => !r);
    onRepost?.();
  };

  const handleShare = () => {
    setShared((s) => !s);
    onShare?.();
  };

  const displayReposts =
    typeof reposts === 'number' ? reposts + (reposted ? 1 : 0) : reposts ?? (reposted ? 33 : 32);
  const displayShares =
    typeof shares === 'number' ? shares + (shared ? 1 : 0) : shares ?? (shared ? 45 : 44);

  const formattedLikes =
    typeof likes === 'number' && likes >= 1000
      ? `${(likes / 1000).toFixed(1)} K`
      : String(likes ?? '2.5 K');

  if (layout === 'icons-only') {
    return (
      <div className="flex items-center justify-around py-2">
        <button
          type="button"
          onClick={onLike}
          aria-label="Like"
          className={`inline-flex items-center justify-center p-1 transition active:scale-95 cursor-pointer ${
            liked ? 'text-[#ff049f]' : 'text-black dark:text-slate-100 hover:text-[#5f03ff]'
          }`}
        >
          <FigmaIcon
            src={liked ? FIGMA_ICONS.fingerLoveActive : FIGMA_ICONS.fingerLove}
            mode="mask"
            className="h-[26px] w-[20px]"
          />
        </button>
        <button
          type="button"
          onClick={onComment}
          aria-label="Comments"
          className="inline-flex items-center justify-center p-1 text-black transition active:scale-95 hover:text-[#5f03ff] dark:text-slate-100 cursor-pointer"
        >
          <FigmaIcon src={FIGMA_ICONS.commentsOutline} mode="mask" className="h-[23px] w-[23px]" />
        </button>
        <button
          type="button"
          onClick={handleRepost}
          aria-label="Repost"
          className={`inline-flex items-center justify-center p-1 transition active:scale-95 cursor-pointer ${
            reposted
              ? 'text-[#5f03ff] dark:text-[#b794ff]'
              : 'text-black hover:text-[#5f03ff] dark:text-slate-100'
          }`}
        >
          <FigmaIcon src={FIGMA_ICONS.splitRepost} mode="mask" className="h-[22px] w-[22px]" />
        </button>
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share"
          className={`inline-flex items-center justify-center p-1 transition active:scale-95 cursor-pointer ${
            shared
              ? 'text-[#5f03ff] dark:text-[#b794ff]'
              : 'text-black hover:text-[#5f03ff] dark:text-slate-100'
          }`}
        >
          <FigmaIcon src={FIGMA_ICONS.reshare} mode="mask" className="h-[22px] w-[22px]" />
        </button>
      </div>
    );
  }

  if (layout === 'vertical') {
    return (
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={onLike}
          className="flex flex-col items-center gap-1 text-black transition active:scale-95 hover:text-[#5f03ff] dark:text-slate-100 cursor-pointer"
        >
          <span className={liked ? 'text-[#ff049f]' : ''}>
            <FigmaIcon
              src={liked ? FIGMA_ICONS.fingerLoveActive : FIGMA_ICONS.fingerLove}
              mode="mask"
              className="h-[30px] w-[22px]"
            />
          </span>
          <span className="text-[12.5px] font-semibold">{formattedLikes}</span>
        </button>
        <div className="h-px w-8 border-t border-dashed border-[#d9d9d9] dark:border-white/15" />
        <button
          type="button"
          onClick={onComment}
          className="flex flex-col items-center gap-1 text-black transition active:scale-95 hover:text-[#5f03ff] dark:text-slate-100 cursor-pointer"
        >
          <FigmaIcon src={FIGMA_ICONS.commentsOutline} mode="mask" className="h-[25px] w-[25px]" />
          <span className="text-[12.5px] font-semibold">{commentsCount}</span>
        </button>
        <div className="h-px w-8 border-t border-dashed border-[#d9d9d9] dark:border-white/15" />
        <button
          type="button"
          onClick={handleRepost}
          className={`flex flex-col items-center gap-1 transition active:scale-95 cursor-pointer ${
            reposted
              ? 'text-[#5f03ff] dark:text-[#b794ff]'
              : 'text-black hover:text-[#5f03ff] dark:text-slate-100'
          }`}
        >
          <FigmaIcon src={FIGMA_ICONS.splitRepost} mode="mask" className="h-[23px] w-[23px]" />
          <span className="text-[12.5px] font-semibold">{displayReposts}</span>
        </button>
        <div className="h-px w-8 border-t border-dashed border-[#d9d9d9] dark:border-white/15" />
        <button
          type="button"
          onClick={handleShare}
          className={`flex flex-col items-center gap-1 transition active:scale-95 cursor-pointer ${
            shared
              ? 'text-[#5f03ff] dark:text-[#b794ff]'
              : 'text-black hover:text-[#5f03ff] dark:text-slate-100'
          }`}
        >
          <FigmaIcon src={FIGMA_ICONS.reshare} mode="mask" className="h-[23px] w-[23px]" />
          <span className="text-[12.5px] font-semibold">{displayShares}</span>
        </button>
        <button
          type="button"
          onClick={onMore || onComment}
          aria-label="More options"
          className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full text-black transition hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/10 cursor-pointer"
        >
          <span className="text-lg font-bold tracking-widest">...</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center divide-x divide-[#e4e4ec] dark:divide-white/10 pt-1">
      <button
        type="button"
        onClick={onLike}
        className={`flex flex-1 items-center justify-center gap-2 py-1.5 text-[14px] font-semibold transition active:scale-95 cursor-pointer ${
          liked
            ? 'text-[#ff049f]'
            : 'text-black hover:text-[#5f03ff] dark:text-slate-100 dark:hover:text-[#a78bfa]'
        }`}
      >
        <FigmaIcon
          src={liked ? FIGMA_ICONS.fingerLoveActive : FIGMA_ICONS.fingerLove}
          mode="mask"
          className="h-[28px] w-[20px]"
        />
        <span>{formattedLikes}</span>
      </button>

      <button
        type="button"
        onClick={onComment}
        className="flex flex-1 items-center justify-center gap-2 py-1.5 text-[14px] font-semibold text-black transition active:scale-95 hover:text-[#5f03ff] dark:text-slate-100 dark:hover:text-[#a78bfa] cursor-pointer"
      >
        <FigmaIcon src={FIGMA_ICONS.commentsOutline} mode="mask" className="h-[24px] w-[24px]" />
        <span>{commentsCount}</span>
      </button>

      <button
        type="button"
        onClick={handleRepost}
        className={`flex flex-1 items-center justify-center gap-2 py-1.5 text-[14px] font-semibold transition active:scale-95 cursor-pointer ${
          reposted
            ? 'text-[#5f03ff] dark:text-[#a78bfa]'
            : 'text-black hover:text-[#5f03ff] dark:text-slate-100 dark:hover:text-[#a78bfa]'
        }`}
      >
        <FigmaIcon src={FIGMA_ICONS.splitRepost} mode="mask" className="h-[21px] w-[21px]" />
        <span>{displayReposts}</span>
      </button>

      <button
        type="button"
        onClick={handleShare}
        className={`flex flex-1 items-center justify-center gap-2 py-1.5 text-[14px] font-semibold transition active:scale-95 cursor-pointer ${
          shared
            ? 'text-[#5f03ff] dark:text-[#a78bfa]'
            : 'text-black hover:text-[#5f03ff] dark:text-slate-100 dark:hover:text-[#a78bfa]'
        }`}
      >
        <FigmaIcon src={FIGMA_ICONS.reshare} mode="mask" className="h-[21px] w-[21px]" />
        <span>{displayShares}</span>
      </button>
    </div>
  );
}

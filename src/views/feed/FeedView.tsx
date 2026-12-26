/**
 * @module views/feed/FeedView.tsx
 * Feed, stories, and buzz view component (FeedView).
 */
import { useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { formatDistanceToNow } from 'date-fns';
import { MoreVertical, Plus, LayoutGrid, Smartphone } from 'lucide-react';
import logoSpark from '../../assets/logo-black.svg';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { useSyncToggleSaveVideoMutation } from '../../services/infliqApi';
import { useAppSelector } from '../../store/hooks';
import type { FeedPost, StoryItem } from '../../types';
import { EngagementBar } from '../components/EngagementBar';
import { EmptyState } from '../components/common';
import { FigmaIcon } from '../components/FigmaIcon';
import { VerifiedBadge } from '../components/VerifiedBadge';

function PostMediaGrid({
  post,
  onOpenPostModal,
}: {
  post: FeedPost;
  onOpenPostModal: (post: FeedPost) => void;
}) {
  const imgs = (post.images || []).filter(Boolean);

  if (imgs.length === 0) {
    return (
      <div
        onClick={() => onOpenPostModal(post)}
        className="mb-4 flex h-[220px] sm:h-[300px] w-full items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-br from-[#5f03ff]/10 via-[#3b82f6]/10 to-[#a3e635]/10 cursor-pointer"
      >
        <img src={logoSpark} alt="INFLIQ" className="h-16 w-16 object-contain opacity-85" />
      </div>
    );
  }

  if (imgs.length === 1) {
    return (
      <div
        onClick={() => onOpenPostModal(post)}
        className="mb-4 h-[260px] sm:h-[420px] w-full overflow-hidden rounded-[20px] cursor-pointer"
      >
        <img
          src={imgs[0]}
          alt=""
          onError={(e) => {
            e.currentTarget.src = logoSpark;
            e.currentTarget.className = 'h-full w-full object-contain p-16 bg-[#f2eefd] dark:bg-[#1e1d30]';
          }}
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />
      </div>
    );
  }

  if (imgs.length === 2) {
    return (
      <div
        onClick={() => onOpenPostModal(post)}
        className="mb-4 grid grid-cols-2 gap-2 cursor-pointer"
      >
        {imgs.map((img, i) => (
          <div key={i} className="h-[220px] sm:h-[320px] overflow-hidden rounded-[20px]">
            <img
              src={img}
              alt=""
              className="h-full w-full object-cover transition duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    );
  }

  if (imgs.length === 4 && (post.layout === 'four-hero' || post.id === 'p2')) {
    return (
      <div
        onClick={() => onOpenPostModal(post)}
        className="mb-4 grid grid-cols-12 gap-2 cursor-pointer"
      >
        <div className="col-span-5 h-[220px] sm:h-[340px] overflow-hidden rounded-[20px]">
          <img src={imgs[0]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
        </div>
        <div className="col-span-7 grid grid-cols-2 gap-2">
          <div className="h-[106px] sm:h-[166px] overflow-hidden rounded-[20px]">
            <img src={imgs[1]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
          </div>
          <div className="h-[106px] sm:h-[166px] overflow-hidden rounded-[20px]">
            <img src={imgs[2]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
          </div>
          <div className="col-span-2 h-[106px] sm:h-[166px] overflow-hidden rounded-[20px]">
            <img src={imgs[3]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
          </div>
        </div>
      </div>
    );
  }

  if (imgs.length === 3 || post.layout === 'three-split') {
    return (
      <div
        onClick={() => onOpenPostModal(post)}
        className="mb-4 grid grid-cols-12 gap-2 cursor-pointer"
      >
        <div className="col-span-6 h-[220px] sm:h-[336px] overflow-hidden rounded-[20px]">
          <img src={imgs[0]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
        </div>
        <div className="col-span-6 grid grid-rows-2 gap-2">
          <div className="h-[106px] sm:h-[164px] overflow-hidden rounded-[20px]">
            <img src={imgs[1]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
          </div>
          <div className="h-[106px] sm:h-[164px] overflow-hidden rounded-[20px]">
            <img src={imgs[2]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
          </div>
        </div>
      </div>
    );
  }

  if (imgs.length === 4 && post.layout === 'four-wide-bottom') {
    return (
      <div
        onClick={() => onOpenPostModal(post)}
        className="mb-4 grid grid-cols-12 gap-2 cursor-pointer"
      >
        <div className="col-span-4 h-[140px] sm:h-[180px] overflow-hidden rounded-[20px]">
          <img src={imgs[0]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
        </div>
        <div className="col-span-4 h-[140px] sm:h-[180px] overflow-hidden rounded-[20px]">
          <img src={imgs[1]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
        </div>
        <div className="col-span-4 h-[140px] sm:h-[180px] overflow-hidden rounded-[20px]">
          <img src={imgs[2]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
        </div>
        <div className="col-span-12 h-[170px] sm:h-[220px] overflow-hidden rounded-[20px]">
          <img src={imgs[3]} alt="" className="h-full w-full object-cover transition duration-300 hover:scale-105" />
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => onOpenPostModal(post)}
      className="mb-4 grid grid-cols-12 gap-2 overflow-hidden rounded-[20px] cursor-pointer"
    >
      <div className="col-span-5 h-[220px] sm:h-[336px] overflow-hidden rounded-[18px]">
        <img
          src={imgs[0]}
          alt=""
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />
      </div>
      <div className="col-span-7 grid grid-cols-2 gap-2">
        {imgs.slice(1, 5).map((img, i) => (
          <div key={i} className="h-[106px] sm:h-[164px] overflow-hidden rounded-[18px]">
            <img
              src={img}
              alt=""
              className="h-full w-full object-cover transition duration-300 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function PostCard({
  post,
  onOpenPostModal,
  onToggleLike,
  onOpenProfile,
}: {
  post: FeedPost;
  onOpenPostModal: (post: FeedPost) => void;
  onToggleLike: (postId: string) => void;
  onOpenProfile?: (userId: string) => void;
}) {
  const [savedPost, setSavedPost] = useState(false);
  const [toggleSavePost] = useSyncToggleSaveVideoMutation();

  return (
    <article className="overflow-hidden rounded-[25px] border border-[#e8e8ee] bg-white p-4 sm:p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/10 dark:bg-[#1e1d30]">
      {/* Author Row */}
      <div className="mb-3.5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => post.authorId && onOpenProfile?.(post.authorId)}
          className="flex items-center gap-3 text-left cursor-pointer hover:opacity-80"
        >
          <img
            src={post.avatar || logoSpark}
            alt={post.author}
            onError={(e) => {
              e.currentTarget.src = logoSpark;
            }}
            className="h-11 w-11 rounded-full object-cover bg-[#f2eefd] p-0.5 dark:bg-[#16132b]"
          />
          <div className="flex items-center gap-1.5">
            <span className="text-[15px] font-semibold text-black dark:text-white">
              {post.author}
            </span>
            {post.verified && <VerifiedBadge size={17} />}
          </div>
        </button>
        <button
          type="button"
          onClick={() => {
            const next = !savedPost;
            setSavedPost(next);
            void toggleSavePost({ videoId: post.id, unsave: !next });
          }}
          aria-label="Post options"
          title={savedPost ? 'Saved to bookmarks' : 'Bookmark post'}
          className={`inline-flex h-9 items-center justify-center gap-1 rounded-full px-2.5 text-xs font-semibold transition cursor-pointer ${
            savedPost
              ? 'bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#b794ff]'
              : 'w-9 bg-[#f4f4f6] text-black hover:bg-black/10 dark:bg-white/10 dark:text-slate-200'
          }`}
        >
          <MoreVertical className="h-4 w-4" />
          {savedPost && <span>Saved</span>}
        </button>
      </div>

      <PostMediaGrid post={post} onOpenPostModal={onOpenPostModal} />

      <p className="text-[14px] leading-relaxed text-[#1f1f1f] dark:text-slate-200">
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

      <div className="mt-3.5">
        <EngagementBar
          likes={post.likes}
          liked={post.liked}
          commentsCount={post.commentsCount}
          reposts={post.reposts}
          shares={post.shares}
          onLike={() => onToggleLike(post.id)}
          onComment={() => onOpenPostModal(post)}
        />
      </div>
    </article>
  );
}

interface FeedViewProps {
  stories: StoryItem[];
  posts: FeedPost[];
  mobileFeedMode: 'cards' | 'carousel';
  onChangeMobileFeedMode: (mode: 'cards' | 'carousel') => void;
  onOpenStory: (idx: number) => void;
  onOpenPostModal: (post: FeedPost) => void;
  onToggleLike: (postId: string) => void;
  onOpenCreateStory: () => void;
  onOpenProfile?: (userId: string) => void;
}

export function FeedView({
  stories,
  posts,
  mobileFeedMode,
  onChangeMobileFeedMode,
  onOpenStory,
  onOpenPostModal,
  onToggleLike,
  onOpenCreateStory,
  onOpenProfile,
}: FeedViewProps) {
  const authUser = useAppSelector((s) => s.auth.user);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [carouselFollowed, setCarouselFollowed] = useState(false);
  const [syncedAt] = useState(() => Date.now());
  const storiesScrollRef = useRef<HTMLDivElement>(null);
  const { ref: feedSentinelRef, inView: feedBottomReached } = useInView({ threshold: 0.2 });
  const relativeUpdatedLabel = formatDistanceToNow(syncedAt, { addSuffix: false });

  const scrollStoriesNext = () => {
    storiesScrollRef.current?.scrollBy({ left: 260, behavior: 'smooth' });
  };

  const post1 = posts[0];

  return (
    <div className="mx-auto w-full max-w-[776px] px-3 py-4 sm:px-5">
      {/* Mobile Feed Mode Switcher */}
      <div className="mb-3 flex md:hidden items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          Feed layout
        </span>
        <div className="inline-flex rounded-full border border-black/10 bg-white p-0.5 dark:border-white/10 dark:bg-[#1e1d30]">
          <button
            type="button"
            onClick={() => onChangeMobileFeedMode('cards')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
              mobileFeedMode === 'cards'
                ? 'bg-[#5f03ff] text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <LayoutGrid className="h-3 w-3" /> Cards
          </button>
          <button
            type="button"
            onClick={() => onChangeMobileFeedMode('carousel')}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
              mobileFeedMode === 'carousel'
                ? 'bg-[#5f03ff] text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Smartphone className="h-3 w-3" /> Full-bleed
          </button>
        </div>
      </div>

      {/* Stories Strip */}
      <section className="relative mb-6">
        <div
          ref={storiesScrollRef}
          className="no-scrollbar flex items-center gap-3 overflow-x-auto pb-1.5 pr-6"
        >
          {/* Add your's Story Tile */}
          <button
            type="button"
            onClick={onOpenCreateStory}
            className="flex h-[128px] w-[99px] shrink-0 flex-col items-center justify-center gap-2 rounded-[25px] bg-white p-2 shadow-[0px_4px_10px_rgba(0,0,0,0.12)] transition hover:ring-2 hover:ring-[#5f03ff]/40 dark:bg-[#1e1d30] cursor-pointer"
          >
            <div className="relative">
              {authUser?.avatar ? (
                <img
                  src={authUser.avatar}
                  alt={authUser.name || authUser.username}
                  className="h-[52px] w-[52px] rounded-full object-cover"
                />
              ) : (
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#5f03ff]/15 text-base font-bold text-[#5f03ff]">
                  {(authUser?.name || authUser?.username || 'U').slice(0, 1).toUpperCase()}
                </div>
              )}
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 inline-flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-white bg-[#5f03ff] text-white dark:border-[#1e1d30]">
                <Plus className="h-3.5 w-3.5" />
              </span>
            </div>
            <span className="mt-1 text-[11.5px] font-medium text-black dark:text-slate-200">
              Add your&apos;s
            </span>
          </button>

          {stories.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              onClick={() => onOpenStory(idx)}
              className="group relative h-[128px] w-[99px] shrink-0 overflow-hidden rounded-[25px] p-[2.5px] cursor-pointer"
              style={{
                backgroundImage:
                  'linear-gradient(155deg, #5f03ff 0%, #3b82f6 52%, #a3e635 100%)',
              }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[22px] bg-black">
                <img
                  src={story.image || logoSpark}
                  alt={story.name}
                  className={`h-full w-full transition duration-300 group-hover:scale-105 ${
                    story.image ? 'object-cover' : 'object-contain p-5 bg-[#1e1d30]'
                  }`}
                />
                <img
                  src={story.avatar || logoSpark}
                  alt=""
                  className="absolute top-2 left-2 h-[32px] w-[32px] rounded-full border-2 border-white object-cover bg-white"
                />
              </div>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={scrollStoriesNext}
          aria-label="Scroll stories"
          className="hidden md:flex absolute top-1/2 -right-2 -translate-y-1/2 h-[34px] w-[34px] items-center justify-center rounded-full border border-black/10 bg-white shadow-md transition hover:scale-105 dark:border-white/15 dark:bg-[#1e1d30] cursor-pointer"
        >
          <FigmaIcon src={FIGMA_ICONS.storyNextArrow} mode="mask" className="h-3 w-3 text-black/70 dark:text-white" />
        </button>
      </section>

      {/* Mobile Full-Bleed Option 2 Variant */}
      {mobileFeedMode === 'carousel' && post1 && (
        <div className="mb-6 block md:hidden overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm dark:border-white/10 dark:bg-[#1e1d30]">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2.5">
              <img
                src={post1.avatar}
                alt={post1.author}
                className="h-9 w-9 rounded-full object-cover"
              />
              <span className="text-sm font-semibold text-black dark:text-white">
                {post1.author}
              </span>
              {post1.verified && <VerifiedBadge size={16} />}
            </div>
            <button
              type="button"
              onClick={() => setCarouselFollowed((f) => !f)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition cursor-pointer ${
                carouselFollowed
                  ? 'border border-black/15 bg-black/5 text-black dark:border-white/15 dark:bg-white/10 dark:text-white'
                  : 'bg-[#5f03ff] text-white'
              }`}
            >
              {carouselFollowed ? 'Following' : '+ Follow'}
            </button>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={post1.images[carouselIdx % post1.images.length]}
              alt=""
              onClick={() => setCarouselIdx((c) => (c + 1) % post1.images.length)}
              className="h-full w-full object-cover cursor-pointer"
            />
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {post1.images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCarouselIdx(i)}
                  className={`h-1.5 rounded-full transition cursor-pointer ${
                    i === carouselIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="px-4 py-2">
            <EngagementBar
              likes={post1.likes}
              liked={post1.liked}
              commentsCount={post1.commentsCount}
              reposts={post1.reposts}
              shares={post1.shares}
              onLike={() => onToggleLike(post1.id)}
              onComment={() => onOpenPostModal(post1)}
            />
          </div>
        </div>
      )}

      {/* Main Feed Stream */}
      <div className={`space-y-6 ${mobileFeedMode === 'carousel' ? 'hidden md:block' : ''}`}>
        {posts.length === 0 ? (
          <EmptyState
            title="No posts yet"
            description="Follow creators or create your first post to see updates in your feed."
          />
        ) : (
          posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onOpenPostModal={onOpenPostModal}
              onToggleLike={onToggleLike}
              onOpenProfile={onOpenProfile}
            />
          ))
        )}

        <div
          ref={feedSentinelRef}
          className="py-2 text-center text-[11.5px] text-[#8e8e93] dark:text-slate-500"
        >
          {feedBottomReached ? `Feed synced · ${relativeUpdatedLabel}` : 'Scroll for more updates'}
        </div>
      </div>
    </div>
  );
}

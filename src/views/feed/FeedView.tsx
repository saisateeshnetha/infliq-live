/**
 * @module views/feed/FeedView.tsx
 * Feed, stories, and buzz view component (FeedView).
 */
import { useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { formatDistanceToNow } from 'date-fns';
import { MoreVertical, Plus, LayoutGrid, Smartphone, Volume2, VolumeX } from 'lucide-react';
import {
  FEED_LARGE_VIDEO_POST,
  FEED_POPULAR_PROFILES,
  FEED_POPULAR_VIDEOS,
} from '../../models/FeedModel';
import { FIGMA_ICONS } from '../../models/MediaModel';
import { USER_PROFILE } from '../../models/ProfileSettingsModel';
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
  const imgs = post.images || [];

  if (post.layout === 'four-hero' || imgs.length === 4 && post.id === 'p2') {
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

  if (post.layout === 'three-split' || imgs.length === 3) {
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

  if (post.layout === 'four-wide-bottom') {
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
}: {
  post: FeedPost;
  onOpenPostModal: (post: FeedPost) => void;
  onToggleLike: (postId: string) => void;
}) {
  const [savedPost, setSavedPost] = useState(false);

  return (
    <article className="overflow-hidden rounded-[25px] border border-[#e8e8ee] bg-white p-4 sm:p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/10 dark:bg-[#1e1d30]">
      {/* Author Row */}
      <div className="mb-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={post.avatar}
            alt={post.author}
            className="h-11 w-11 rounded-full object-cover"
          />
          <div className="flex items-center gap-1.5">
            <span className="text-[15px] font-semibold text-black dark:text-white">
              {post.author}
            </span>
            {post.verified && <VerifiedBadge size={17} />}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSavedPost((s) => !s)}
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
}: FeedViewProps) {
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [carouselFollowed, setCarouselFollowed] = useState(false);
  const [popProfiles, setPopProfiles] = useState(FEED_POPULAR_PROFILES);
  const [largeVidLiked, setLargeVidLiked] = useState(false);
  const [largeVidSaved, setLargeVidSaved] = useState(false);
  const [largeVidMuted, setLargeVidMuted] = useState(true);
  const [syncedAt] = useState(() => Date.now());
  const storiesScrollRef = useRef<HTMLDivElement>(null);
  const { ref: feedSentinelRef, inView: feedBottomReached } = useInView({ threshold: 0.2 });
  const relativeUpdatedLabel = formatDistanceToNow(syncedAt, { addSuffix: false });

  const scrollStoriesNext = () => {
    storiesScrollRef.current?.scrollBy({ left: 260, behavior: 'smooth' });
  };

  const toggleFollowCarousel = (id: string) => {
    setPopProfiles((prev) =>
      prev.map((p) => (p.id === id ? { ...p, following: !p.following } : p))
    );
  };

  const post1 = posts[0];
  const post2 = posts[1];
  const post3 = posts[2];
  const post4 = posts[3];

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
              <img
                src={USER_PROFILE.avatar}
                alt={USER_PROFILE.name}
                className="h-[52px] w-[52px] rounded-full object-cover"
              />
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
                  src={story.image}
                  alt={story.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <img
                  src={story.avatar}
                  alt=""
                  className="absolute top-2 left-2 h-[32px] w-[32px] rounded-full border-2 border-white object-cover"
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

      {/* Main Feed Stream matching exact Figma vertical sequence */}
      <div className={`space-y-6 ${mobileFeedMode === 'carousel' ? 'hidden md:block' : ''}`}>
        {posts.length === 0 && (
          <EmptyState
            title="No matching posts"
            description="Try a different keyword or clear the search bar to see all posts."
          />
        )}
        {post1 && (
          <PostCard post={post1} onOpenPostModal={onOpenPostModal} onToggleLike={onToggleLike} />
        )}
        {post2 && (
          <PostCard post={post2} onOpenPostModal={onOpenPostModal} onToggleLike={onToggleLike} />
        )}
        {post3 && (
          <PostCard post={post3} onOpenPostModal={onOpenPostModal} onToggleLike={onToggleLike} />
        )}

        {/* Popular Profiles Carousel Row */}
        <section className="py-1">
          <h2 className="mb-3.5 text-[18px] font-bold text-black dark:text-white">
            Popular profiles
          </h2>
          <div className="no-scrollbar flex gap-3.5 overflow-x-auto pb-2">
            {popProfiles.map((prof) => (
              <div
                key={prof.id}
                className="relative flex h-[214px] w-[165px] shrink-0 flex-col justify-between overflow-hidden rounded-[25px] border border-black/5 bg-white shadow-xs dark:border-white/10 dark:bg-[#1e1d30]"
              >
                <div className="relative h-[88px] w-full overflow-hidden">
                  <img src={prof.bg} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent dark:from-[#1e1d30]" />
                </div>

                <div className="-mt-11 flex flex-col items-center px-3 pb-3.5 text-center">
                  <img
                    src={prof.avatar}
                    alt={prof.name}
                    className="relative z-10 h-[76px] w-[76px] rounded-full border-4 border-white object-cover shadow-sm dark:border-[#1e1d30]"
                  />
                  <p className="mt-1.5 text-[14px] font-semibold text-black dark:text-white">
                    {prof.name}
                  </p>
                  <p className="text-[11px] text-[#737373] dark:text-slate-400">{prof.followers}</p>
                  <button
                    type="button"
                    onClick={() => toggleFollowCarousel(prof.id)}
                    className={`mt-2 h-[34px] w-[108px] rounded-full text-[12.5px] font-semibold transition cursor-pointer ${
                      prof.following
                        ? 'border border-black/15 bg-black/5 text-black dark:border-white/15 dark:bg-white/10 dark:text-white'
                        : 'bg-[#5f03ff] text-white hover:bg-[#4900cc]'
                    }`}
                  >
                    {prof.following ? 'Following' : '+ Follow'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {post4 && (
          <PostCard post={post4} onOpenPostModal={onOpenPostModal} onToggleLike={onToggleLike} />
        )}

        {/* Popular Videos Carousel Row */}
        <section className="py-1">
          <h2 className="mb-3.5 text-[18px] font-bold text-black dark:text-white">
            Popular Videos
          </h2>
          <div className="no-scrollbar flex gap-3.5 overflow-x-auto pb-2">
            {FEED_POPULAR_VIDEOS.map((vid) => (
              <div
                key={vid.id}
                className="group relative h-[380px] sm:h-[490px] w-[240px] sm:w-[291px] shrink-0 overflow-hidden rounded-[25px] bg-black"
              >
                <img
                  src={vid.image}
                  alt={vid.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-[15px] font-semibold">{vid.title}</p>
                  <p className="text-[12px] text-white/80">{vid.creator}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Large Single Video Post */}
        <article className="overflow-hidden rounded-[25px] border border-[#e8e8ee] bg-white p-4 sm:p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] dark:border-white/10 dark:bg-[#1e1d30]">
          <div className="mb-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={FEED_LARGE_VIDEO_POST.avatar}
                alt={FEED_LARGE_VIDEO_POST.author}
                className="h-11 w-11 rounded-full object-cover"
              />
              <div className="flex items-center gap-1.5">
                <span className="text-[15px] font-semibold text-black dark:text-white">
                  {FEED_LARGE_VIDEO_POST.author}
                </span>
                <VerifiedBadge size={17} />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLargeVidSaved((s) => !s)}
              aria-label="Post options"
              className={`inline-flex h-9 items-center justify-center gap-1 rounded-full px-2.5 text-xs font-semibold transition cursor-pointer ${
                largeVidSaved
                  ? 'bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/25 dark:text-[#b794ff]'
                  : 'w-9 bg-[#f4f4f6] text-black dark:bg-white/10 dark:text-slate-200'
              }`}
            >
              <MoreVertical className="h-4 w-4" />
              {largeVidSaved && <span>Saved</span>}
            </button>
          </div>

          <div className="relative mb-4 h-[460px] sm:h-[640px] overflow-hidden rounded-[21px] bg-black">
            <img
              src={FEED_LARGE_VIDEO_POST.still}
              alt=""
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => setLargeVidMuted((m) => !m)}
              aria-label={largeVidMuted ? 'Unmute video' : 'Mute video'}
              className="absolute right-4 bottom-4 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition hover:bg-black/75 cursor-pointer"
            >
              {largeVidMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          </div>

          <p className="text-[14px] leading-relaxed text-[#1f1f1f] dark:text-slate-200">
            {FEED_LARGE_VIDEO_POST.caption}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-3">
            {FEED_LARGE_VIDEO_POST.hashtags.map((tag) => (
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
              likes={FEED_LARGE_VIDEO_POST.likes + (largeVidLiked ? 1 : 0)}
              liked={largeVidLiked}
              commentsCount={FEED_LARGE_VIDEO_POST.commentsCount}
              reposts={FEED_LARGE_VIDEO_POST.reposts}
              shares={FEED_LARGE_VIDEO_POST.shares}
              onLike={() => setLargeVidLiked((v) => !v)}
              onComment={() =>
                onOpenPostModal({
                  ...FEED_LARGE_VIDEO_POST,
                  timeAgo: 'Just now',
                  images: [FEED_LARGE_VIDEO_POST.still],
                  comments: post1?.comments || [],
                })
              }
            />
          </div>
        </article>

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

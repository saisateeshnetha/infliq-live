/**
 * @module views/explore/ExploreView.tsx
 * Explore, global pulse map, and events view component (ExploreView).
 */
import { useState } from 'react';
import { Calendar, Plus, Minus, Crosshair } from 'lucide-react';
import { EXPLORE_TABS } from '../../models/ExploreModel';
import { FIGMA_ICONS } from '../../models/MediaModel';
import type { ExplorePin, ExploreTabId, HashtagTrend, VerifiedPin } from '../../types';
import { FigmaIcon } from '../components/FigmaIcon';
import { VerifiedBadge } from '../components/VerifiedBadge';
import { ExploreGoogleMap } from './ExploreGoogleMap';

function TabIcon({ id, active }: { id: ExploreTabId; active: boolean }) {
  if (id === 'verified') {
    return active ? (
      <VerifiedBadge size={17} />
    ) : (
      <img src={FIGMA_ICONS.exploreVerifiedTab} alt="" className="h-[17px] w-[17px] opacity-70" />
    );
  }
  if (id === 'global-pulse') {
    return (
      <span
        className={`inline-flex h-[16px] w-[16px] items-center justify-center rounded-full border ${
          active ? 'border-[#5f03ff] bg-[#f2eefd]' : 'border-[#a6a6a6]/60 bg-white dark:bg-[#1e1d30]'
        }`}
      >
        <span
          className={`h-[7px] w-[7px] rounded-full ${
            active ? 'bg-[#5f03ff]' : 'bg-[#a6a6a6]'
          }`}
        />
      </span>
    );
  }
  return (
    <FigmaIcon
      src={FIGMA_ICONS.exploreHashtagTab}
      mode="mask"
      className={`h-[15px] w-[15px] ${active ? 'text-[#5f03ff] dark:text-[#b794ff]' : 'text-[#a6a6a6]'}`}
    />
  );
}

interface ExploreViewProps {
  activeTab: ExploreTabId;
  onSelectTab: (tab: ExploreTabId) => void;
  hashtagFilter: string;
  onSelectHashtagFilter: (filter: string) => void;
  globalPulsePins: ExplorePin[];
  verifiedPins: VerifiedPin[];
  filteredHashtags: HashtagTrend[];
  onSelectEvent: (ev: ExplorePin) => void;
  onSelectVerifiedPin: (pin: VerifiedPin) => void;
}

export function ExploreView({
  activeTab,
  onSelectTab,
  hashtagFilter,
  onSelectHashtagFilter,
  globalPulsePins,
  verifiedPins,
  filteredHashtags,
  onSelectEvent,
  onSelectVerifiedPin,
}: ExploreViewProps) {
  const [zoom, setZoom] = useState(1);
  const hashtagFilters = ['All', 'Technology', 'Design', 'Culture', 'Business'];

  return (
    <div className="mx-auto w-full max-w-[776px] px-3 py-2 sm:px-5">
      {/* Explore Sub-Tabs: Verified | Global Pulse | Hashtags */}
      <div className="mb-4 flex items-center justify-around border-b border-black/10 dark:border-white/10">
        {EXPLORE_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex items-center gap-2 pb-3 text-[14.5px] font-semibold transition cursor-pointer ${
                active
                  ? 'text-[#5f03ff] dark:text-[#b794ff]'
                  : 'text-[#8c8c8c] hover:text-black dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              <TabIcon id={tab.id} active={active} />
              <span>{tab.label}</span>
              {active && (
                <span className="absolute inset-x-[-10px] -bottom-px h-[2px] rounded-full bg-[#5f03ff] dark:bg-[#b794ff]" />
              )}
            </button>
          );
        })}
      </div>

      {/* ================= TAB 1 & 2: MAP VIEWS (Global Pulse / Verified) ================= */}
      {(activeTab === 'global-pulse' || activeTab === 'verified') && (
        <div className="relative h-[72vh] min-h-[580px] w-full overflow-hidden rounded-[26px] border border-black/10 bg-[#e6eef3] shadow-sm dark:border-white/10 dark:bg-[#141c2f]">
          <ExploreGoogleMap
            zoomLevel={zoom}
            markers={globalPulsePins.map((pin, idx) => ({
              id: pin.id,
              title: pin.title,
              lat: 1.43 + idx * 0.004,
              lng: 103.77 + idx * 0.006,
              onClick: () => onSelectEvent(pin),
            }))}
          />

          {/* Top-right Date Chip */}
          <div className="absolute top-4 right-4 z-10 inline-flex items-center gap-2 rounded-[10px] border border-black/15 bg-white/95 px-3.5 py-2 text-[13px] font-semibold text-black shadow-sm dark:border-white/15 dark:bg-[#1e1d30]/95 dark:text-white">
            <span>Today</span>
            <Calendar className="h-4 w-4 text-black dark:text-slate-200" />
          </div>

          {/* Global Pulse Pins */}
          {activeTab === 'global-pulse' &&
            globalPulsePins.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => onSelectEvent(pin)}
                style={{ left: pin.x, top: pin.y }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 text-left transition hover:z-30 hover:scale-105 cursor-pointer"
              >
                <div className="relative">
                  {pin.stacked && (
                    <>
                      <span
                        className="pointer-events-none absolute inset-0 -rotate-[18deg] -translate-x-3 rounded-[16px] border-[3px] border-white bg-[#2c2f3f] shadow-md"
                        style={{ opacity: 0.92 }}
                      />
                      <span
                        className="pointer-events-none absolute inset-0 -rotate-[9deg] -translate-x-1.5 rounded-[16px] border-[3px] border-white bg-[#4b5563] shadow-md"
                        style={{ opacity: 0.96 }}
                      />
                    </>
                  )}
                  <div
                    className={`relative overflow-hidden rounded-[16px] border-[3px] border-white bg-white shadow-xl dark:border-[#1e1d30] ${
                      pin.id === 'gp-6' ? 'h-[92px] w-[132px]' : 'h-[112px] w-[90px] sm:h-[124px] sm:w-[98px]'
                    }`}
                    style={{ transform: `rotate(${pin.rotate || '0deg'})` }}
                  >
                    <img src={pin.image} alt={pin.title} className="h-full w-full object-cover" />
                    <div
                      className={`absolute top-1.5 ${
                        pin.badgeRight ? 'right-1.5 rotate-12' : 'left-1.5'
                      } overflow-hidden rounded-[6px] bg-white text-center shadow`}
                    >
                      <div className="bg-[#f45b5b] px-1.5 py-[1px] text-[8px] font-bold text-white uppercase">
                        {pin.month}
                      </div>
                      <div className="px-1.5 py-[1px] text-[10px] font-extrabold text-black leading-tight">
                        {pin.day}
                      </div>
                    </div>
                    {pin.count && (
                      <span className="absolute right-1.5 bottom-3.5 inline-flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-white px-1.5 text-[10px] font-bold text-black shadow">
                        {pin.count}
                      </span>
                    )}
                  </div>
                </div>

                {pin.avatars.length > 0 && (
                  <div className="-mt-2 relative z-10 flex -space-x-1.5 pl-0.5">
                    {pin.avatars.map((av, i) => (
                      <img
                        key={i}
                        src={av}
                        alt=""
                        className="h-6 w-6 rounded-full border-2 border-white object-cover shadow-xs"
                      />
                    ))}
                  </div>
                )}
              </button>
            ))}

          {/* Verified Creator Pins */}
          {activeTab === 'verified' &&
            verifiedPins.map((pin) => (
              <button
                key={pin.id}
                type="button"
                onClick={() => onSelectVerifiedPin(pin)}
                style={{ left: pin.x, top: pin.y }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 transition hover:z-30 hover:scale-105 cursor-pointer"
              >
                <div className="relative h-[126px] w-[90px] sm:h-[144px] sm:w-[102px] overflow-hidden rounded-[22px] border-[3px] border-white shadow-xl dark:border-[#1e1d30]">
                  <img src={pin.image} alt={pin.author} className="h-full w-full object-cover" />
                  <span className="absolute top-2 right-2">
                    <VerifiedBadge size={18} />
                  </span>
                </div>
                <img
                  src={pin.avatar}
                  alt={pin.author}
                  className="relative z-10 mx-auto -mt-5 h-10 w-10 rounded-full border-2 border-white object-cover shadow-md"
                />
              </button>
            ))}

          {/* Bottom-right Zoom Controls */}
          <div className="absolute right-4 bottom-4 z-10 flex flex-col overflow-hidden rounded-[12px] border border-black/10 bg-white shadow-md dark:border-white/15 dark:bg-[#1e1d30]">
            <button
              type="button"
              onClick={() => setZoom(1)}
              aria-label="Reset map focus"
              className="p-2.5 text-black transition hover:bg-black/5 dark:text-white dark:hover:bg-white/10 cursor-pointer"
            >
              <Crosshair className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))}
              aria-label="Zoom in"
              className="border-t border-black/10 p-2.5 text-black transition hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/10 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.1).toFixed(2))))}
              aria-label="Zoom out"
              className="border-t border-black/10 p-2.5 text-black transition hover:bg-black/5 dark:border-white/10 dark:text-white dark:hover:bg-white/10 cursor-pointer"
            >
              <Minus className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* ================= TAB 3: HASHTAGS (LIVE PULSE) ================= */}
      {activeTab === 'hashtags' && (
        <div className="space-y-6 py-2">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-[0.12em] text-[#5f03ff] uppercase dark:text-[#b794ff]">
                LIVE PULSE
              </span>
              <span className="text-[12px] text-[#8e8e93]">Updated 2 min ago</span>
            </div>
            <h2 className="mt-1 text-[26px] font-bold tracking-tight text-black dark:text-white">
              Hot right now
            </h2>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Hero Card 1 */}
              <div
                className="relative overflow-hidden rounded-[22px] p-6 text-white shadow-lg shadow-[#5f03ff]/20"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, #5500e6 0%, #6d26f3 55%, #9b62ff 100%)',
                }}
              >
                <span className="pointer-events-none absolute -top-5 right-4 select-none text-[116px] leading-none font-black text-white/10">
                  #
                </span>
                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[10.5px] font-bold tracking-wide">
                    TRENDING #1
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[11.5px] font-semibold">
                    <span>↗</span> +18%
                  </span>
                </div>
                <p className="relative z-10 mt-9 text-[22px] font-bold tracking-tight">
                  #DesignThinking
                </p>
                <div className="relative z-10 mt-2 flex items-center justify-between text-[12px] text-white/85">
                  <span>Design</span>
                  <span>24.8M views</span>
                </div>
              </div>

              {/* Hero Card 2 */}
              <div
                className="relative overflow-hidden rounded-[22px] p-6 text-white shadow-lg shadow-rose-500/15"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, #ff5d5b 0%, #ff7c64 55%, #ffa280 100%)',
                }}
              >
                <span className="pointer-events-none absolute -top-5 right-4 select-none text-[116px] leading-none font-black text-white/10">
                  #
                </span>
                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[10.5px] font-bold tracking-wide">
                    FASTEST RISING
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1 text-[11.5px] font-semibold">
                    <span>↗</span> +12%
                  </span>
                </div>
                <p className="relative z-10 mt-9 text-[22px] font-bold tracking-tight">
                  #FutureOfAI
                </p>
                <div className="relative z-10 mt-2 flex items-center justify-between text-[12px] text-white/85">
                  <span>Technology</span>
                  <span>18.2M views</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trending Hashtags Leaderboard */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[18px] font-bold text-black dark:text-white">
                Trending hashtags
              </h3>
              <button
                type="button"
                onClick={() => onSelectHashtagFilter('All')}
                className="text-[12.5px] font-semibold text-[#5f03ff] hover:underline dark:text-[#b794ff] cursor-pointer"
              >
                View all
              </button>
            </div>

            <div className="no-scrollbar mb-4 flex gap-2.5 overflow-x-auto">
              {hashtagFilters.map((chip) => {
                const active = hashtagFilter === chip;
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => onSelectHashtagFilter(chip)}
                    className={`shrink-0 rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-black text-white dark:bg-[#5f03ff]'
                        : 'bg-[#f2f2f4] text-[#4a4a4a] hover:bg-black/10 dark:bg-[#1e1d30] dark:text-slate-300'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            <div className="divide-y divide-black/5 rounded-[20px] border border-[#e8e8ee] bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#1e1d30]">
              {filteredHashtags.map((item) => (
                <div
                  key={item.rank}
                  className="flex items-center justify-between px-5 py-3.5"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-4 text-[13px] font-semibold text-[#8e8e93]">
                      {item.rank}
                    </span>
                    <span
                      className={`inline-flex h-[42px] w-[42px] items-center justify-center rounded-[12px] text-[18px] font-bold text-white ${item.color}`}
                    >
                      #
                    </span>
                    <div>
                      <p className="text-[14.5px] font-bold text-black dark:text-white">
                        {item.tag}
                      </p>
                      <p className="text-[12px] text-[#8e8e93] dark:text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3.5 text-right">
                    <div>
                      <p className="text-[14px] font-bold text-black dark:text-white">
                        {item.views}
                      </p>
                      <p className="inline-flex items-center justify-end gap-1 text-[12px] font-semibold text-[#17a673]">
                        <span>↗</span> {item.growth}
                      </p>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-black/10 dark:bg-white/20" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

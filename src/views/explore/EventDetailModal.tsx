/**
 * @module views/explore/EventDetailModal.tsx
 * Explore, global pulse map, and events view component (EventDetailModal).
 */
import { useEffect, useState, type WheelEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useSwipeable } from 'react-swipeable';
import {
  X,
  Clock,
  Globe,
  Ticket,
  Info,
  MapPin,
  Users,
  Smile,
  Shield,
  DoorOpen,
  CheckCircle2,
  Star,
  Calendar,
  Search,
  ChevronUp,
  ChevronDown,
  Crosshair,
  Plus,
  Minus,
} from 'lucide-react';
import logoBlack from '../../assets/logo-black.svg';
import { MEDIA } from '../../models/MediaModel';
import { useAppSelector } from '../../store/hooks';
import type { ExplorePin } from '../../types';

interface EventDetailModalProps {
  event: ExplorePin | null;
  bookedEventId: string | null;
  onBookEvent: (id: string | null) => void;
  onClose: () => void;
}

export function EventDetailModal({
  event,
  bookedEventId,
  onBookEvent,
  onClose,
}: EventDetailModalProps) {
  const authUser = useAppSelector((s) => s.auth.user);
  const [deckIndex, setDeckIndex] = useState(0);
  const [deckDirection, setDeckDirection] = useState<1 | -1>(1);
  const [expandedAbout, setExpandedAbout] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const [eventQuery, setEventQuery] = useState('');
  const shouldReduceMotion = useReducedMotion();

  const stack = event?.stackImages?.length ? event.stackImages : event ? [event.image] : [];

  const cycleUp = () => {
    if (stack.length <= 1) return;
    setDeckDirection(-1);
    setDeckIndex((i) => (i - 1 + stack.length) % stack.length);
  };
  const cycleDown = () => {
    if (stack.length <= 1) return;
    setDeckDirection(1);
    setDeckIndex((i) => (i + 1) % stack.length);
  };

  const swipeHandlers = useSwipeable({
    onSwipedUp: cycleDown,
    onSwipedDown: cycleUp,
    trackMouse: true,
  });

  const handleWheelDeck = (e: WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 12) return;
    if (e.deltaY > 0) cycleDown();
    else cycleUp();
  };

  useEffect(() => {
    if (!event) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowUp') {
        setDeckDirection(-1);
        setDeckIndex((i) => (i - 1 + stack.length) % stack.length);
      }
      if (e.key === 'ArrowDown') {
        setDeckDirection(1);
        setDeckIndex((i) => (i + 1) % stack.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [event, onClose, stack.length]);

  if (!event) return null;
  const isBooked = bookedEventId === event.id;
  const currentImg = stack[deckIndex % stack.length];

  return (
    <div className="animate-[infliq-fade-in_0.18s_ease-out] fixed inset-0 z-50 flex flex-col bg-white dark:bg-[#0c0a1d]">
      {/* Top Bar: Close X | Segmented Pill Filter | Avatar */}
      <div className="relative z-20 flex items-center justify-between px-4 sm:px-6 pt-4 sm:pt-5 pb-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close event details"
          className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-black shadow-md transition hover:scale-105 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="hidden sm:flex items-center divide-x divide-[#e4e4ec] rounded-[12px] border border-[#d0d5dd] bg-white px-2 py-1.5 shadow-sm dark:divide-white/10 dark:border-white/15 dark:bg-[#1e1d30]">
          <div className="flex items-center gap-2 px-3 py-1 text-[13px] font-medium text-black dark:text-white">
            <span>San Francisco Bay Area</span>
            <MapPin className="h-4 w-4 text-[#737373]" />
          </div>
          <div className="flex items-center gap-2 px-3 py-1 text-[13px] font-medium text-[#737373] dark:text-slate-300">
            <span>Event type</span>
            <Star className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-2 px-3 py-1 text-[13px] font-medium text-[#737373] dark:text-slate-300">
            {filterOpen ? (
              <input
                type="text"
                value={eventQuery}
                onChange={(e) => setEventQuery(e.target.value)}
                placeholder="Search venue..."
                className="w-28 bg-transparent text-[13px] text-black outline-none dark:text-white"
              />
            ) : (
              <span>Today</span>
            )}
            <Calendar className="h-4 w-4" />
          </div>
          <button
            type="button"
            onClick={() => setFilterOpen((o) => !o)}
            aria-label="Search event"
            className="px-2.5 py-1 text-black hover:text-[#5f03ff] dark:text-white cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>
        </div>

        <img
          src={authUser?.avatar || logoBlack}
          alt={authUser?.name || authUser?.username || 'You'}
          className="h-[42px] w-[42px] rounded-full object-cover"
        />
      </div>

      {/* Main Split Area */}
      <div className="relative flex flex-1 min-h-0 flex-col md:flex-row overflow-y-auto md:overflow-hidden">
        {/* Left: Faded Map Background + Stacked Card Deck */}
        <div className="relative flex flex-1 flex-col items-center justify-center p-6 sm:p-8 border-b md:border-b-0 md:border-r border-dashed border-[#d9d9d9] dark:border-white/15">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={MEDIA.explore.map}
              alt=""
              style={{ transform: `scale(${mapZoom})` }}
              className="h-full w-full object-cover opacity-20 grayscale transition-transform duration-300"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <div
              {...swipeHandlers}
              onWheel={handleWheelDeck}
              className="relative w-[min(290px,calc(100vw-64px))] sm:w-[340px] select-none"
            >
              {/* Two deck layers peeking behind front card */}
              <div className="pointer-events-none absolute -top-6 inset-x-0 h-16 rounded-t-[26px] border-t-[3px] border-x-[3px] border-white bg-[#a3b1c6] shadow transition-transform duration-300" />
              <div className="pointer-events-none absolute -top-3 inset-x-0 h-16 rounded-t-[26px] border-t-[3px] border-x-[3px] border-white bg-[#50a8e8] shadow transition-transform duration-300" />

              <div className="relative overflow-hidden rounded-[26px] border-[4px] border-white bg-white shadow-2xl dark:border-[#1e1d30]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={deckIndex}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0.65, y: deckDirection * 32, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0.5, y: deckDirection * -28, scale: 0.96 }
                    }
                    transition={{ duration: shouldReduceMotion ? 0.01 : 0.22, ease: 'easeOut' }}
                    className="relative"
                  >
                    <img
                      src={currentImg}
                      alt={event.title}
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute top-4 left-4 -rotate-12 overflow-hidden rounded-[8px] bg-white text-center shadow-md">
                  <div className="bg-[#f45b5b] px-2.5 py-0.5 text-[10px] font-bold text-white uppercase">
                    {event.month}
                  </div>
                  <div className="px-2.5 py-0.5 text-[15px] font-extrabold text-black">
                    {event.day}
                  </div>
                </div>
              </div>
            </div>

            {/* 4 overlapping attendee avatars */}
            <div className="-mt-5 relative z-20 flex -space-x-2">
              {event.avatars.slice(0, 4).map((av, i) => (
                <img
                  key={i}
                  src={av}
                  alt=""
                  className="h-11 w-11 rounded-full border-2 border-white object-cover shadow-sm"
                />
              ))}
            </div>
          </div>

          {/* Edge Deck Up/Down Buttons */}
          <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-30 flex-col gap-2">
            <button
              type="button"
              onClick={cycleUp}
              aria-label="Previous card in deck"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#e5e5ea] bg-white text-black shadow-sm hover:bg-neutral-50 dark:border-white/15 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={cycleDown}
              aria-label="Next card in deck"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#e5e5ea] bg-white text-black shadow-sm hover:bg-neutral-50 dark:border-white/15 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Map Zoom Dock bottom-right of left column */}
          <div className="hidden md:flex absolute right-4 bottom-4 z-20 flex-col overflow-hidden rounded-[10px] border border-[#e5e5ea] bg-white shadow-sm dark:border-white/15 dark:bg-[#1e1d30]">
            <button
              type="button"
              onClick={() => setMapZoom(1)}
              aria-label="Center map"
              className="p-2 transition hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            >
              <Crosshair className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMapZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="border-t border-[#e5e5ea] p-2 transition hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="border-t border-[#e5e5ea] p-2 transition hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10 cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Event Metadata + Venue Card + Booking */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-6 md:px-12 md:py-8">
          <div className="mx-auto w-full max-w-[600px] space-y-6">
            <div>
              <img
                src={currentImg}
                alt=""
                className="mb-3 h-[42px] w-[42px] rounded-full object-cover shadow-xs"
              />
              <h2 className="text-[16px] font-bold text-black dark:text-white">About Event</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-[#737373] dark:text-slate-300">
                {event.description}
                {expandedAbout &&
                  ' Doors open with live creator sets, curated food stalls, and community photo walks throughout the venue.'}
              </p>
              <button
                type="button"
                onClick={() => setExpandedAbout((v) => !v)}
                className="mt-2 text-[13px] font-semibold text-black hover:text-[#5f03ff] dark:text-white cursor-pointer"
              >
                {expandedAbout ? 'Show Less' : 'Read More'}
              </button>
            </div>

            <div>
              <h3 className="mb-3.5 text-[15px] font-bold text-black dark:text-white">
                Things to Know
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-[13px] text-[#333333] dark:text-slate-300">
                {(event.facts || [
                  { label: 'Duration 5 Hours', icon: 'clock' },
                  { label: 'Event will be in Hindi, English', icon: 'globe' },
                  { label: 'Ticket needed for ages 8 above', icon: 'ticket' },
                  { label: 'Entry allowed for ages 8 and above', icon: 'info' },
                  { label: 'Layout Outdoor', icon: 'map' },
                  { label: 'Seating arrangement standing', icon: 'users' },
                  { label: 'Kid Friendly', icon: 'smile' },
                  { label: 'Pets not allowed', icon: 'shield' },
                ]).map((f, idx) => (
                  <div key={idx} className="flex items-center gap-2.5">
                    {f.icon === 'clock' && <Clock className="h-4 w-4 shrink-0 text-[#8e8e93]" />}
                    {f.icon === 'globe' && <Globe className="h-4 w-4 shrink-0 text-[#8e8e93]" />}
                    {f.icon === 'ticket' && <Ticket className="h-4 w-4 shrink-0 text-[#8e8e93]" />}
                    {f.icon === 'info' && <Info className="h-4 w-4 shrink-0 text-[#8e8e93]" />}
                    {f.icon === 'map' && <MapPin className="h-4 w-4 shrink-0 text-[#8e8e93]" />}
                    {f.icon === 'users' && <Users className="h-4 w-4 shrink-0 text-[#8e8e93]" />}
                    {f.icon === 'smile' && <Smile className="h-4 w-4 shrink-0 text-[#8e8e93]" />}
                    {f.icon === 'shield' && <Shield className="h-4 w-4 shrink-0 text-[#8e8e93]" />}
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2.5 text-[15px] font-bold text-black dark:text-white">More</h3>
              <div className="max-w-[300px] rounded-[12px] border border-[#e5e5ea] bg-white px-4 py-3 text-[13px] font-medium text-black dark:border-white/15 dark:bg-[#1e1d30] dark:text-white">
                Terms and conditions
              </div>
            </div>

            {/* Bordered Venue & Booking Card */}
            <div className="rounded-[20px] border border-[#e5e5ea] bg-white p-5 dark:border-white/15 dark:bg-[#1e1d30]">
              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#e5e5ea] dark:border-white/15">
                    <MapPin className="h-4 w-4 text-black dark:text-white" />
                  </span>
                  <p className="text-[13px] leading-snug font-semibold text-black dark:text-white">
                    {event.address}
                  </p>
                </div>
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[#e5e5ea] dark:border-white/15">
                    <DoorOpen className="h-4 w-4 text-black dark:text-white" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-black dark:text-white">
                      {event.gatesOpen || 'Gates open at 4 AM'}
                    </p>
                    <p className="text-[11.5px] text-[#8e8e93]">View full schedule &amp; timeline</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#e5e5ea] pt-4 dark:border-white/10">
                <div>
                  <span className="text-[26px] font-extrabold text-black dark:text-white">
                    {event.price}
                  </span>{' '}
                  <span className="text-[12px] text-[#8e8e93]">onwards</span>
                </div>

                <button
                  type="button"
                  onClick={() => onBookEvent(event.id)}
                  className={`inline-flex h-[44px] items-center gap-2 rounded-[10px] px-7 text-[14px] font-semibold text-white transition cursor-pointer ${
                    isBooked ? 'bg-emerald-600' : 'bg-[#5f03ff] hover:bg-[#4900cc]'
                  }`}
                >
                  {isBooked ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> Booked
                    </>
                  ) : (
                    'Book Event'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

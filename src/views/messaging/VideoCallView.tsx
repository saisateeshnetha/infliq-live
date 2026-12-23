/**
 * @module views/messaging/VideoCallView.tsx
 * Real-time messaging, notifications, and video call view component (VideoCallView).
 */
import { useEffect, useState } from 'react';
import { ChevronLeft, Mic, MicOff, PhoneOff, RefreshCw } from 'lucide-react';
import { MEDIA } from '../../models/MediaModel';
import { createLiveKitRoom } from '../../services/livekitService';
import type { ChatThread } from '../../types';

interface VideoCallViewProps {
  chat: ChatThread;
  muted: boolean;
  onToggleMute: () => void;
  onEndCall: () => void;
}

export function VideoCallView({ chat, muted, onToggleMute, onEndCall }: VideoCallViewProps) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const room = createLiveKitRoom();
    return () => {
      void room.disconnect();
    };
  }, []);

  return (
    <main className="relative flex min-h-[85vh] w-full flex-col items-center justify-end overflow-hidden rounded-none md:rounded-3xl bg-black text-white">
      <img
        src={MEDIA.liveHost}
        alt={chat.name}
        className={`absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-300 ${
          flipped ? '-scale-x-100' : ''
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35" />

      <button
        type="button"
        onClick={onEndCall}
        className="absolute top-6 left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Self PiP Preview */}
      <div className="absolute top-6 right-6 z-10 h-36 w-28 overflow-hidden rounded-2xl border-2 border-white/40 shadow-xl">
        <img src={chat.avatar} alt="You" className="h-full w-full object-cover" />
      </div>

      <div className="relative z-10 mb-10 flex flex-col items-center gap-4 text-center">
        <div>
          <h2 className="text-3xl font-light tracking-wide">{chat.name.split(' ')[0]}</h2>
          <p className="mt-1 flex items-center justify-center gap-2 text-xs text-white/80">
            <span className="h-2 w-2 rounded-full bg-white" /> 20:45
          </p>
        </div>

        <div className="flex items-center gap-5">
          <button
            type="button"
            onClick={onToggleMute}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-lg cursor-pointer"
          >
            {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={onEndCall}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#ff0379] px-7 text-sm font-semibold text-white shadow-lg cursor-pointer"
          >
            <PhoneOff className="h-4 w-4" /> End Call
          </button>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            aria-label="Flip camera"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-lg transition hover:scale-105 cursor-pointer"
          >
            <RefreshCw className={`h-5 w-5 transition-transform duration-300 ${flipped ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>
    </main>
  );
}

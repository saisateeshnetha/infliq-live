/**
 * @module views/messaging/VideoCallView.tsx
 * Real-time messaging, notifications, and video call view component (VideoCallView).
 */
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { ChevronLeft, Mic, MicOff, PhoneOff, RefreshCw, Video, VideoOff, Users } from 'lucide-react';
import logoBlack from '../../assets/logo-black.svg';
import {
  ConnectionState,
  connectToLiveKitRoom,
  createLiveKitRoom,
  getLiveKitEndpoint,
} from '../../services/livekitService';
import type { ChatThread } from '../../types';

interface VideoCallViewProps {
  chat: ChatThread;
  initialMode?: 'audio' | 'video';
  muted: boolean;
  onToggleMute: () => void;
  onEndCall: () => void;
}

export function VideoCallView({
  chat,
  initialMode = 'video',
  muted,
  onToggleMute,
  onEndCall,
}: VideoCallViewProps) {
  const [flipped, setFlipped] = useState(false);
  const [videoEnabled, setVideoEnabled] = useState(initialMode === 'video');
  const [groupMode, setGroupMode] = useState(false);
  const [hasCamera, setHasCamera] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [lkState, setLkState] = useState<ConnectionState>(ConnectionState.Disconnected);
  const [participantCount, setParticipantCount] = useState(1);
  const pipVideoRef = useRef<HTMLVideoElement>(null);
  const roomRef = useRef<ReturnType<typeof createLiveKitRoom> | null>(null);

  useEffect(() => {
    const room = createLiveKitRoom();
    roomRef.current = room;
    void connectToLiveKitRoom(room, {
      audio: !muted,
      video: videoEnabled,
      onStateChange: setLkState,
      onParticipantsChange: setParticipantCount,
    });
    let stream: MediaStream | null = null;
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      navigator.mediaDevices
        .getUserMedia({
          video: videoEnabled ? { facingMode: flipped ? 'environment' : 'user' } : false,
          audio: !muted,
        })
        .then((mediaStream) => {
          stream = mediaStream;
          setHasCamera(videoEnabled);
          if (pipVideoRef.current) {
            pipVideoRef.current.srcObject = mediaStream;
          }
        })
        .catch(() => setHasCamera(false));
    }
    return () => {
      stream?.getTracks().forEach((t) => t.stop());
      roomRef.current = null;
      void room.disconnect();
    };
  }, [flipped, muted, videoEnabled]);

  useEffect(() => {
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const callTimer = `${String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:${String(elapsedSec % 60).padStart(2, '0')}`;

  return (
    <main className="relative flex min-h-[85vh] w-full flex-col items-center justify-end overflow-hidden rounded-none md:rounded-3xl bg-[#0e0b22] text-white">
      <img
        src={chat.avatar || logoBlack}
        alt={chat.name}
        className={`absolute inset-0 h-full w-full object-cover opacity-35 blur-xs transition-transform duration-300 ${
          flipped ? '-scale-x-100' : ''
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/50" />

      <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[11.5px] font-semibold backdrop-blur-md">
        <span
          className={`h-2 w-2 rounded-full ${
            lkState === ConnectionState.Connected ? 'bg-emerald-400' : 'bg-[#b794ff]'
          }`}
        />
        <span>
          {groupMode ? 'Group Call' : videoEnabled ? 'Video Call' : 'Audio Call'} · LiveKit ({participantCount})
        </span>
        <span className="hidden sm:inline text-white/60">· {getLiveKitEndpoint()}</span>
      </div>

      <button
        type="button"
        onClick={onEndCall}
        className="absolute top-6 left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Self PiP Preview */}
      <div className="absolute top-6 right-6 z-10 h-36 w-28 overflow-hidden rounded-2xl border-2 border-white/40 shadow-xl bg-black">
        {hasCamera ? (
          <video
            ref={pipVideoRef}
            autoPlay
            playsInline
            muted
            className={`h-full w-full object-cover ${flipped ? '-scale-x-100' : ''}`}
          />
        ) : (
          <img src={chat.avatar} alt="You" className="h-full w-full object-cover" />
        )}
      </div>

      <div className="relative z-10 mb-10 flex flex-col items-center gap-4 text-center">
        <div>
          <h2 className="text-3xl font-light tracking-wide">{chat.name.split(' ')[0]}</h2>
          <p className="mt-1 flex items-center justify-center gap-2 text-xs text-white/80">
            <span className="h-2 w-2 rounded-full bg-white" /> {callTimer}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-lg cursor-pointer"
          >
            {muted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => setVideoEnabled((v) => !v)}
            aria-label={videoEnabled ? 'Switch to audio call' : 'Enable video call'}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-black shadow-lg cursor-pointer"
          >
            {videoEnabled ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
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
            onClick={() => {
              setGroupMode((g) => !g);
              toast.success(groupMode ? '1:1 WebRTC call' : 'Group LiveKit room ready');
            }}
            aria-label="Toggle group video call"
            className={`inline-flex h-12 w-12 items-center justify-center rounded-full shadow-lg cursor-pointer ${
              groupMode ? 'bg-[#5f03ff] text-white' : 'bg-white text-black'
            }`}
          >
            <Users className="h-5 w-5" />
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

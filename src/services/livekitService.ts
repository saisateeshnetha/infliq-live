/**
 * @module services/livekitService.ts
 * LiveKit Server WebRTC room connection, audio/video/group call tracks, and participant lifecycle.
 */
import { ConnectionState, Room, RoomEvent } from 'livekit-client';
import { LiveKitRoom, RoomAudioRenderer } from '@livekit/components-react';
import { ENV } from '../config/env';

export { ConnectionState, LiveKitRoom, RoomAudioRenderer };

export function createLiveKitRoom(): Room {
  return new Room({
    adaptiveStream: true,
    dynacast: true,
  });
}

export function getLiveKitEndpoint(): string {
  return ENV.livekitUrl;
}

export interface LiveKitConnectOptions {
  token?: string;
  audio: boolean;
  video: boolean;
  onStateChange?: (state: ConnectionState) => void;
  onParticipantsChange?: (count: number) => void;
}

/**
 * Connects a LiveKit Room to the configured LiveKit Server when a room token is available,
 * synchronizes local mic/camera tracks, and reports connection & participant count changes.
 */
export async function connectToLiveKitRoom(
  room: Room,
  options: LiveKitConnectOptions
): Promise<boolean> {
  const handleState = (state: ConnectionState) => options.onStateChange?.(state);
  const handleParticipants = () =>
    options.onParticipantsChange?.(room.remoteParticipants.size + 1);

  room.on(RoomEvent.ConnectionStateChanged, handleState);
  room.on(RoomEvent.ParticipantConnected, handleParticipants);
  room.on(RoomEvent.ParticipantDisconnected, handleParticipants);

  const token = options.token || (import.meta.env.VITE_LIVEKIT_TOKEN as string | undefined) || '';
  if (!ENV.livekitUrl || !token) {
    options.onStateChange?.(ConnectionState.Disconnected);
    options.onParticipantsChange?.(1);
    return false;
  }

  try {
    await room.connect(ENV.livekitUrl, token);
    await room.localParticipant.setMicrophoneEnabled(options.audio);
    await room.localParticipant.setCameraEnabled(options.video);
    handleParticipants();
    return true;
  } catch {
    options.onStateChange?.(ConnectionState.Disconnected);
    return false;
  }
}

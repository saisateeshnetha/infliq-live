/**
 * @module services/livekitService.ts
 * LiveKit WebRTC room connection and media track management service.
 */
import { Room } from 'livekit-client';
import { LiveKitRoom, RoomAudioRenderer } from '@livekit/components-react';
import { ENV } from '../config/env';

export { LiveKitRoom, RoomAudioRenderer };

export function createLiveKitRoom(): Room {
  return new Room({
    adaptiveStream: true,
    dynacast: true,
  });
}

export function getLiveKitEndpoint(): string {
  return ENV.livekitUrl;
}

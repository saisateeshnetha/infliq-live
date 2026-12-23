import { describe, expect, it, vi } from 'vitest';
import {
  emitChatMessage,
  emitLiveMessage,
  getRealtimeSocket,
  subscribeToRealtimeEvents,
} from '../services/realtimeChatService';
import { registerBrowserPushSubscription } from '../services/notificationsService';

describe('Real-time WebSocket & Push Notifications', () => {
  it('registers Socket.IO listeners and unsubscribes cleanly', () => {
    const socket = getRealtimeSocket('test-token');
    const onSpy = vi.spyOn(socket, 'on');
    const offSpy = vi.spyOn(socket, 'off');

    const unsub = subscribeToRealtimeEvents({
      onMessage: vi.fn(),
      onLiveMessage: vi.fn(),
      onNotification: vi.fn(),
      onTyping: vi.fn(),
    });

    expect(onSpy).toHaveBeenCalledTimes(4);
    emitChatMessage('chat-1', 'Hello');
    emitLiveMessage('Live ping');

    unsub();
    expect(offSpy).toHaveBeenCalledTimes(4);
  });

  it('handles browser push registration safely in non-granted environments', async () => {
    const status = await registerBrowserPushSubscription('test-vapid-key');
    expect(['unsupported', 'ready', 'granted']).toContain(status);
  });
});

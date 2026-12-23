/**
 * @module services/realtimeChatService.ts
 * Socket.IO and Stream Chat real-time messaging transport service.
 */
import { io, type Socket } from 'socket.io-client';
import { StreamChat } from 'stream-chat';
import { Chat as StreamChatProvider } from 'stream-chat-react';
import { ENV } from '../config/env';

export { StreamChatProvider };

let socketInstance: Socket | null = null;

export function getRealtimeSocket(token?: string | null): Socket {
  if (!socketInstance) {
    socketInstance = io(ENV.wsUrl, {
      autoConnect: false,
      transports: ['websocket'],
      auth: token ? { token } : undefined,
    });
  }
  return socketInstance;
}

export function emitChatMessage(chatId: string, text: string): void {
  if (socketInstance?.connected) {
    socketInstance.emit('chat:message', { chatId, text, timestamp: Date.now() });
  }
}

export function emitLiveMessage(text: string): void {
  if (socketInstance?.connected) {
    socketInstance.emit('live:message', { text, timestamp: Date.now() });
  }
}

export function subscribeToRealtimeEvents(handlers: {
  onMessage?: (payload: { chatId: string; text: string }) => void;
  onLiveMessage?: (payload: { text: string }) => void;
  onNotification?: (payload: { message: string }) => void;
  onTyping?: (payload: { chatId: string; userId: string }) => void;
}): () => void {
  const socket = getRealtimeSocket();
  if (handlers.onMessage) socket.on('chat:message', handlers.onMessage);
  if (handlers.onLiveMessage) socket.on('live:message', handlers.onLiveMessage);
  if (handlers.onNotification) socket.on('notification:new', handlers.onNotification);
  if (handlers.onTyping) socket.on('chat:typing', handlers.onTyping);
  return () => {
    if (handlers.onMessage) socket.off('chat:message', handlers.onMessage);
    if (handlers.onLiveMessage) socket.off('live:message', handlers.onLiveMessage);
    if (handlers.onNotification) socket.off('notification:new', handlers.onNotification);
    if (handlers.onTyping) socket.off('chat:typing', handlers.onTyping);
  };
}

export function createStreamChatClient(apiKey = 'infliq-demo-key'): StreamChat {
  return StreamChat.getInstance(apiKey);
}

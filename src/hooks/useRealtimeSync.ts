/**
 * @module hooks/useRealtimeSync.ts
 * Synchronizes Socket.IO real-time messaging, notification, and feed events with Redux state.
 */
import { useEffect } from 'react';
import { ENV } from '../config/env';
import { notifyUser } from '../services/notificationsService';
import {
  getRealtimeSocket,
  subscribeToRealtimeEvents,
} from '../services/realtimeChatService';
import { useAppDispatch } from '../store/hooks';
import { addLiveMessage } from '../store/slices/creationSlice';
import { appendChatMessage } from '../store/slices/messagingSlice';

/**
 * Connects the global Socket.IO client when authenticated in live backend mode
 * and routes incoming real-time chat, live-stream, and notification events into Redux.
 */
export function useRealtimeSync(isAuthenticated: boolean, accessToken: string | null) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!isAuthenticated || !accessToken) return;

    const socket = getRealtimeSocket(accessToken);
    if (!ENV.useMockApi && !socket.connected) {
      socket.connect();
    }

    const unsubscribe = subscribeToRealtimeEvents({
      onMessage: ({ chatId, text }) => {
        dispatch(appendChatMessage({ chatId, text }));
      },
      onLiveMessage: ({ text }) => {
        dispatch(addLiveMessage(text));
      },
      onNotification: ({ message }) => {
        notifyUser(message);
      },
    });

    return () => {
      unsubscribe();
      if (socket.connected) {
        socket.disconnect();
      }
    };
  }, [accessToken, dispatch, isAuthenticated]);
}

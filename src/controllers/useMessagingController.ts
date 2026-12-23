/**
 * @module controllers/useMessagingController.ts
 * Controller hook managing Messaging state, side effects, and API actions.
 */
import { useCallback, useMemo } from 'react';
import {
  useRespondNotificationMutation,
  useSendChatMessageMutation,
} from '../services/infliqApi';
import { emitChatMessage } from '../services/realtimeChatService';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  acceptNotification,
  appendChatMessage,
  setActiveChatId,
  setChatSearch,
  setInVideoCall,
  setMessageDraft,
  setMobileThreadOpen,
  toggleCallMuted,
} from '../store/slices/messagingSlice';

export function useMessagingController() {
  const dispatch = useAppDispatch();
  const {
    chats,
    activeChatId,
    chatSearch,
    messageDraft,
    mobileThreadOpen,
    inVideoCall,
    callMuted,
    notifications,
  } = useAppSelector((s) => s.messaging);

  const [sendMessageMutation] = useSendChatMessageMutation();
  const [respondNotifMutation] = useRespondNotificationMutation();

  const filteredChats = useMemo(() => {
    if (!chatSearch.trim()) return chats;
    return chats.filter((c) => c.name.toLowerCase().includes(chatSearch.trim().toLowerCase()));
  }, [chatSearch, chats]);

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];

  const sendMessage = useCallback(() => {
    const text = messageDraft.trim();
    if (!text) return;
    dispatch(appendChatMessage({ chatId: activeChatId, text }));
    emitChatMessage(activeChatId, text);
    void sendMessageMutation({ chatId: activeChatId, text });
  }, [activeChatId, dispatch, messageDraft, sendMessageMutation]);

  const handleAcceptNotification = useCallback(
    (id: string) => {
      dispatch(acceptNotification(id));
      void respondNotifMutation({ notificationId: id, accept: true });
    },
    [dispatch, respondNotifMutation]
  );

  return {
    chats: filteredChats,
    allChats: chats,
    activeChat,
    activeChatId,
    setActiveChatId: (id: string) => dispatch(setActiveChatId(id)),
    chatSearch,
    setChatSearch: (val: string) => dispatch(setChatSearch(val)),
    messageDraft,
    setMessageDraft: (val: string | ((prev: string) => string)) => {
      if (typeof val === 'function') {
        dispatch(setMessageDraft(val(messageDraft)));
      } else {
        dispatch(setMessageDraft(val));
      }
    },
    sendMessage,
    mobileThreadOpen,
    setMobileThreadOpen: (open: boolean) => dispatch(setMobileThreadOpen(open)),
    inVideoCall,
    setInVideoCall: (open: boolean) => dispatch(setInVideoCall(open)),
    callMuted,
    toggleCallMuted: () => dispatch(toggleCallMuted()),
    notifications,
    acceptNotification: handleAcceptNotification,
  };
}

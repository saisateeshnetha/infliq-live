/**
 * @module store/slices/messagingSlice.ts
 * Redux Toolkit state slice and reducers for the messaging module.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ChatThread, NotificationItem } from '../../types';

export interface MessagingSliceState {
  chats: ChatThread[];
  activeChatId: string;
  chatSearch: string;
  messageDraft: string;
  mobileThreadOpen: boolean;
  inVideoCall: boolean;
  callMuted: boolean;
  notifications: NotificationItem[];
}

const initialState: MessagingSliceState = {
  chats: [],
  activeChatId: '',
  chatSearch: '',
  messageDraft: '',
  mobileThreadOpen: false,
  inVideoCall: false,
  callMuted: false,
  notifications: [],
};

const messagingSlice = createSlice({
  name: 'messaging',
  initialState,
  reducers: {
    setActiveChatId(state, action: PayloadAction<string>) {
      state.activeChatId = action.payload;
    },
    setChatSearch(state, action: PayloadAction<string>) {
      state.chatSearch = action.payload;
    },
    setMessageDraft(state, action: PayloadAction<string>) {
      state.messageDraft = action.payload;
    },
    setMobileThreadOpen(state, action: PayloadAction<boolean>) {
      state.mobileThreadOpen = action.payload;
    },
    setInVideoCall(state, action: PayloadAction<boolean>) {
      state.inVideoCall = action.payload;
    },
    toggleCallMuted(state) {
      state.callMuted = !state.callMuted;
    },
    appendChatMessage(state, action: PayloadAction<{ chatId?: string; text?: string } | undefined>) {
      const targetId = action.payload?.chatId ?? state.activeChatId;
      const text = (action.payload?.text ?? state.messageDraft).trim();
      if (!text) return;
      state.chats = state.chats.map((c) =>
        c.id === targetId
          ? {
              ...c,
              preview: text,
              time: 'Just now',
              messages: [
                ...c.messages,
                { id: `msg-${Date.now()}`, from: 'me', text, time: 'Now' },
              ],
            }
          : c
      );
      state.messageDraft = '';
    },
    acceptNotification(state, action: PayloadAction<string>) {
      state.notifications = state.notifications.map((n) =>
        n.id === action.payload ? { ...n, accepted: true } : n
      );
    },
  },
});

export const {
  setActiveChatId,
  setChatSearch,
  setMessageDraft,
  setMobileThreadOpen,
  setInVideoCall,
  toggleCallMuted,
  appendChatMessage,
  acceptNotification,
} = messagingSlice.actions;

export default messagingSlice.reducer;

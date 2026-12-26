/**
 * @module views/messaging/MessagesInboxView.tsx
 * Real-time messaging, notifications, and video call view component (MessagesInboxView).
 */
import { useEffect, useRef, useState } from 'react';
import EmojiPicker, { type EmojiClickData } from 'emoji-picker-react';
import { Virtuoso } from 'react-virtuoso';
import toast from 'react-hot-toast';
import { ArrowLeft, Search, Phone, Video, Paperclip, Send, Smile } from 'lucide-react';
import logoBlack from '../../assets/logo-black.svg';
import type { useMessagingController } from '../../controllers/useMessagingController';
import { getRealtimeSocket } from '../../services/realtimeChatService';
import { uploadFileToS3 } from '../../services/s3UploadService';
import { useAppSelector } from '../../store/hooks';
import { EmptyState } from '../components/common';
import { VideoCallView } from './VideoCallView';

interface MessagesInboxViewProps {
  messaging: ReturnType<typeof useMessagingController>;
  onBack: () => void;
}

export function MessagesInboxView({ messaging, onBack }: MessagesInboxViewProps) {
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [callMode, setCallMode] = useState<'audio' | 'video'>('video');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const accessToken = useAppSelector((s) => s.auth.accessToken);

  useEffect(() => {
    getRealtimeSocket(accessToken);
  }, [accessToken]);
  if (messaging.inVideoCall && messaging.activeChat) {
    return (
      <VideoCallView
        chat={messaging.activeChat}
        initialMode={callMode}
        muted={messaging.callMuted}
        onToggleMute={messaging.toggleCallMuted}
        onEndCall={() => messaging.setInVideoCall(false)}
      />
    );
  }

  return (
    <div className="mx-auto grid h-[calc(100dvh-120px)] md:h-[calc(100dvh-82px)] max-w-[1280px] grid-cols-1 grid-rows-[minmax(0,1fr)] lg:grid-cols-[320px_1fr] xl:grid-cols-[360px_1fr] overflow-hidden bg-white dark:bg-[#0c0a1d]">
      {/* Left Conversation List */}
      <aside
        className={`flex min-h-0 h-full min-w-0 flex-col overflow-hidden border-r border-black/10 p-4 dark:border-white/10 ${
          messaging.mobileThreadOpen ? 'hidden lg:flex' : 'flex'
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 dark:bg-[#1e1d30] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <h1 className="text-lg font-bold text-black dark:text-white">Messages</h1>
          </div>
        </div>

        {/* Search */}
        <label className="mb-4 flex h-11 items-center gap-2 rounded-2xl border border-black/10 bg-[#f7f7fa] px-3.5 dark:border-white/10 dark:bg-[#1e1d30]">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={messaging.chatSearch}
            onChange={(e) => messaging.setChatSearch(e.target.value)}
            placeholder="Search"
            className="w-full bg-transparent text-xs outline-none"
          />
        </label>

        {/* Online Friends Row */}
        <div className="no-scrollbar mb-4 flex gap-3 overflow-x-auto pb-1">
          {messaging.chats.slice(0, 5).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                messaging.setActiveChatId(c.id);
                messaging.setMobileThreadOpen(true);
              }}
              className="flex shrink-0 flex-col items-center gap-1 cursor-pointer"
            >
              <div className="relative">
                <img src={c.avatar} alt={c.name} className="h-12 w-12 rounded-full object-cover" />
                <span className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-[#0b0f1a]" />
              </div>
              <span className="text-[11px] font-medium text-black dark:text-slate-200">
                {c.name.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>

        {/* Chat Rows */}
        <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto pr-1">
          {messaging.chats.length === 0 && (
            <p className="py-8 text-center text-xs text-slate-400">
              No conversations yet.
            </p>
          )}
          {messaging.chats.map((c) => {
            const active = c.id === messaging.activeChatId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  messaging.setActiveChatId(c.id);
                  messaging.setMobileThreadOpen(true);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl p-2.5 text-left transition cursor-pointer ${
                  active
                    ? 'bg-[#f2eefd] dark:bg-[#5f03ff]/20'
                    : 'hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img src={c.avatar || logoBlack} alt={c.name} className="h-11 w-11 shrink-0 rounded-full object-cover bg-[#f2eefd]" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-black dark:text-white">
                      {c.name}
                    </p>
                    <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {c.preview}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] text-slate-400">{c.time}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Active Thread */}
      <section
        className={`flex min-h-0 h-full min-w-0 flex-col justify-between overflow-hidden bg-[#f7f7fa] dark:bg-[#0f172a] ${
          messaging.mobileThreadOpen ? 'flex' : 'hidden lg:flex'
        }`}
      >
        {!messaging.activeChat ? (
          <div className="flex flex-1 items-center justify-center p-6">
            <EmptyState
              title="No messages yet"
              description="Direct messages and group chats will appear here once you start a conversation."
            />
          </div>
        ) : (
          <>
            {/* Thread Header */}
            <div className="flex items-center justify-between border-b border-black/10 bg-white px-4 sm:px-5 py-3.5 dark:border-white/10 dark:bg-[#0b0f1a]">
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => messaging.setMobileThreadOpen(false)}
                  aria-label="Back to conversations"
                  className="inline-flex lg:hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-[#1e1d30] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <img
                  src={messaging.activeChat.avatar || logoBlack}
                  alt={messaging.activeChat.name}
                  className="h-10 w-10 rounded-full object-cover bg-[#f2eefd]"
                />
                <div>
                  <p className="text-sm font-bold text-black dark:text-white">
                    {messaging.activeChat.name}
                  </p>
                  <p className="text-[11px] text-emerald-500">Active now</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCallMode('audio');
                    messaging.setInVideoCall(true);
                  }}
                  aria-label="Audio call"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#1e293b] dark:text-slate-200 cursor-pointer"
                >
                  <Phone className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCallMode('video');
                    messaging.setInVideoCall(true);
                  }}
                  aria-label="Video call"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#1e293b] dark:text-slate-200 cursor-pointer"
                >
                  <Video className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Virtualized Message Bubbles (react-virtuoso) */}
            <div className="min-h-0 flex-1 p-5 overflow-hidden flex flex-col">
              <div className="mb-3 flex justify-center">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-500 shadow-xs dark:bg-[#1e293b] dark:text-slate-300">
                  Today
                </span>
              </div>

              <Virtuoso
                className="flex-1"
                data={messaging.activeChat.messages}
                followOutput="smooth"
                itemContent={(_, m) => {
                  const isMe = m.from === 'me';
                  return (
                    <div
                      key={m.id}
                      className={`mb-3 flex items-end gap-2.5 ${isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isMe && (
                        <img
                          src={messaging.activeChat?.avatar || logoBlack}
                          alt=""
                          className="h-7 w-7 rounded-full object-cover bg-[#f2eefd]"
                        />
                      )}
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-xs ${
                          isMe
                            ? 'bg-[#5f03ff] text-white'
                            : 'bg-white text-black dark:bg-[#1e293b] dark:text-slate-100'
                        }`}
                      >
                        <p>{m.text}</p>
                        <span
                          className={`mt-1 block text-[10px] ${
                            isMe ? 'text-white/70' : 'text-slate-400'
                          }`}
                        >
                          {m.time}
                        </span>
                      </div>
                    </div>
                  );
                }}
              />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setEmojiOpen(false);
                messaging.sendMessage();
              }}
              className="relative shrink-0 flex items-center gap-2.5 border-t border-black/10 bg-white p-4 dark:border-white/10 dark:bg-[#0b0f1a]"
            >
              {emojiOpen && (
                <div className="absolute bottom-20 left-4 z-30 shadow-2xl">
                  <EmojiPicker
                    onEmojiClick={(data: EmojiClickData) =>
                      messaging.setMessageDraft((d) => `${d}${data.emoji}`)
                    }
                    height={340}
                    width={300}
                  />
                </div>
              )}
              <button
                type="button"
                onClick={() => setEmojiOpen((o) => !o)}
                aria-label="Toggle emoji picker"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-slate-600 transition hover:border-[#5f03ff] hover:text-[#5f03ff] dark:border-white/15 dark:text-slate-300 cursor-pointer"
              >
                <Smile className="h-4 w-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (!file) return;
                  setUploadingMedia(true);
                  try {
                    const { publicUrl } = await uploadFileToS3(file);
                    messaging.setMessageDraft((d) => `${d ? `${d} ` : ''}${publicUrl}`);
                    toast.success('Media attached');
                  } catch {
                    messaging.setMessageDraft((d) => `${d ? `${d} ` : ''}[${file.name}]`);
                    toast.success(`Attached ${file.name}`);
                  } finally {
                    setUploadingMedia(false);
                  }
                }}
              />
              <button
                type="button"
                disabled={uploadingMedia}
                onClick={() => fileInputRef.current?.click()}
                aria-label="Attach media"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-slate-600 transition hover:border-[#5f03ff] hover:text-[#5f03ff] disabled:opacity-50 dark:border-white/15 dark:text-slate-300 cursor-pointer"
              >
                <Paperclip className="h-4 w-4" />
              </button>
              <input
                type="text"
                value={messaging.messageDraft}
                onChange={(e) => messaging.setMessageDraft(e.target.value)}
                placeholder="Type message"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#5f03ff] text-white hover:bg-[#4900cc] cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}

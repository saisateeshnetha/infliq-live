/**
 * @module views/creation/NewPostTypeModal.tsx
 * Content creation and live streaming view component (NewPostTypeModal).
 */
import { useEffect } from 'react';
import { X } from 'lucide-react';
import { FIGMA_ICONS } from '../../models/MediaModel';
import type { PostTypeOption } from '../../types';

const TYPE_ICON_MAP: Record<string, string> = {
  post: FIGMA_ICONS.typePost,
  short: FIGMA_ICONS.typeShort,
  story: FIGMA_ICONS.typeStory,
  live: FIGMA_ICONS.typeLive,
  hashtag: FIGMA_ICONS.typeGhost,
  'verified-voice': FIGMA_ICONS.typeVerified,
};

interface NewPostTypeModalProps {
  open: boolean;
  postTypes: PostTypeOption[];
  onSelectType: (typeId: string) => void;
  onClose: () => void;
}

export function NewPostTypeModal({
  open,
  postTypes,
  onSelectType,
  onClose,
}: NewPostTypeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="animate-[infliq-fade-in_0.16s_ease-out] fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/55 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-[infliq-pop-in_0.2s_ease-out] w-full md:max-w-[420px] rounded-t-[36px] md:rounded-[42px] bg-white px-8 pt-6 pb-8 shadow-2xl dark:border dark:border-white/15 dark:bg-[#1e1d30]"
      >
        <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-slate-300 md:hidden dark:bg-slate-700" />
        <div className="mb-1 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-[#555555] transition hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-1">
          {postTypes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectType(item.id)}
              className="flex w-full items-center gap-5 rounded-[16px] px-3 py-3.5 text-left transition hover:bg-black/[0.04] dark:hover:bg-white/5 cursor-pointer"
            >
              <img
                src={TYPE_ICON_MAP[item.id] || FIGMA_ICONS.typePost}
                alt=""
                className="h-[26px] w-[26px] shrink-0 object-contain"
              />
              <span className="text-[16px] font-medium text-black dark:text-slate-100">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

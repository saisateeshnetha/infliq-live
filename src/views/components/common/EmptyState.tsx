/**
 * @module views/components/common/EmptyState.tsx
 * Reusable global UI component (EmptyState).
 */
import type { ReactNode } from 'react';
import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

/**
 * Reusable empty or no-results state card for feeds, search, and lists.
 */
export function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  onAction,
  className = '',
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-[24px] border border-dashed border-black/10 bg-white px-6 py-12 text-center dark:border-white/10 dark:bg-[#1e1d30] ${className}`}
    >
      <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#f2eefd] text-[#5f03ff] dark:bg-[#5f03ff]/20 dark:text-[#b794ff]">
        {icon ?? <SearchX className="h-5 w-5" />}
      </div>
      <h3 className="text-[15px] font-bold text-black dark:text-white">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-[13px] text-[#737373] dark:text-slate-400">
          {description}
        </p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 rounded-full bg-[#5f03ff] px-5 py-2 text-[12.5px] font-semibold text-white transition hover:bg-[#4900cc] cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

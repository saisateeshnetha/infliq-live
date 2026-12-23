/**
 * @module views/components/common/PageHeader.tsx
 * Reusable global UI component (PageHeader).
 */
import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  onBack?: () => void;
  backLabel?: string;
  rightSlot?: ReactNode;
  className?: string;
}

/**
 * Reusable page subheader with back button, centered/leading title, and right actions.
 */
export function PageHeader({
  title,
  onBack,
  backLabel = 'Back',
  rightSlot,
  className = '',
}: PageHeaderProps) {
  return (
    <div className={`flex items-center justify-between gap-3 ${className}`}>
      <div className="flex items-center gap-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label={backLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e5e5ea] bg-white text-black shadow-xs transition hover:bg-neutral-50 dark:border-white/15 dark:bg-[#1e1d30] dark:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
        )}
        <h1 className="text-[18px] font-bold text-black dark:text-white">{title}</h1>
      </div>
      {rightSlot && <div className="flex items-center gap-2">{rightSlot}</div>}
    </div>
  );
}

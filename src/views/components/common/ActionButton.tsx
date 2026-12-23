/**
 * @module views/components/common/ActionButton.tsx
 * Reusable global UI component (ActionButton).
 */
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  loading?: boolean;
  children: ReactNode;
}

export function ActionButton({
  variant = 'primary',
  loading = false,
  className = '',
  disabled,
  children,
  ...props
}: ActionButtonProps) {
  const styles =
    variant === 'primary'
      ? 'bg-[#5f03ff] text-white hover:bg-[#4900cc] shadow-sm'
      : variant === 'secondary'
        ? 'border border-[#d0d5dd] bg-white text-black hover:border-[#5f03ff] dark:border-white/20 dark:bg-[#1e1d30] dark:text-white'
        : 'text-[#5f03ff] hover:bg-[#f2eefd] dark:text-[#b794ff]';

  return (
    <button
      {...props}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-[12px] px-5 py-2.5 text-[13.5px] font-semibold transition active:scale-95 disabled:opacity-60 cursor-pointer ${styles} ${className}`}
    >
      {loading && (
        <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}

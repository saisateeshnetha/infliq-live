/**
 * @module views/components/common/SurfaceCard.tsx
 * Reusable global UI component (SurfaceCard).
 */
import type { HTMLAttributes, ReactNode } from 'react';

interface SurfaceCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'subtle';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  interactive?: boolean;
  children: ReactNode;
}

const PADDING_MAP = {
  none: '',
  sm: 'p-3',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-6',
} as const;

export function SurfaceCard({
  variant = 'default',
  padding = 'md',
  interactive = false,
  className = '',
  children,
  ...props
}: SurfaceCardProps) {
  const baseClass =
    variant === 'glass'
      ? 'infliq-glass rounded-[18px]'
      : variant === 'subtle'
        ? 'rounded-[18px] bg-[#f2f2f2] dark:bg-[#1e1d30] border border-transparent'
        : 'infliq-surface';

  const interactiveClass = interactive
    ? 'transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-md'
    : '';

  return (
    <div
      {...props}
      className={`${baseClass} ${PADDING_MAP[padding]} ${interactiveClass} ${className}`}
    >
      {children}
    </div>
  );
}

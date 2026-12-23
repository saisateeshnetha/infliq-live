/**
 * @module views/components/common/UserAvatar.tsx
 * Reusable global UI component (UserAvatar).
 */
import type { ReactNode } from 'react';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: 'h-6 w-6',
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
  xl: 'h-24 w-24',
};

interface UserAvatarProps {
  src: string;
  alt: string;
  size?: AvatarSize;
  online?: boolean;
  storyRing?: boolean;
  className?: string;
  badge?: ReactNode;
}

/**
 * Reusable circular user avatar with optional online status dot and story gradient ring.
 */
export function UserAvatar({
  src,
  alt,
  size = 'md',
  online = false,
  storyRing = false,
  className = '',
  badge,
}: UserAvatarProps) {
  const sizeCls = SIZE_CLASSES[size];

  const imgEl = (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`${storyRing ? 'h-full w-full border-2 border-white dark:border-[#111827]' : sizeCls} rounded-full object-cover ${
        storyRing ? '' : className
      }`}
    />
  );

  return (
    <span className={`relative inline-flex shrink-0 ${storyRing ? `${sizeCls} rounded-full p-[2.5px] ${className}` : ''}`}
      style={
        storyRing
          ? { backgroundImage: 'linear-gradient(135deg, #5f03ff, #3b82f6, #a3e635)' }
          : undefined
      }
    >
      {imgEl}
      {online && (
        <span
          aria-label="Online"
          className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#22c55e] dark:border-[#0c0a1d]"
        />
      )}
      {badge}
    </span>
  );
}

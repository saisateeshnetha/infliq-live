/**
 * @module views/components/ThemeToggle.tsx
 * Shared application shell and layout component (ThemeToggle).
 */
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
  compact?: boolean;
}

export function ThemeToggle({ isDark, onToggle, compact = false }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
      title={isDark ? 'Switch to Light theme' : 'Switch to Dark theme'}
      className={`inline-flex items-center gap-1.5 rounded-full border transition cursor-pointer ${
        compact ? 'h-9 px-2.5 text-xs' : 'h-10 px-3 text-xs font-medium'
      } border-black/10 bg-white/90 text-slate-800 hover:bg-slate-100 dark:border-white/15 dark:bg-[#1e293b] dark:text-slate-100 dark:hover:bg-slate-700`}
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-amber-400" />
          {!compact && <span>Light</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-[#5f03ff]" />
          {!compact && <span>Dark</span>}
        </>
      )}
    </button>
  );
}

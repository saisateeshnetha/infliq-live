/**
 * @module views/components/common/SearchInput.tsx
 * Reusable global UI component (SearchInput).
 */
import type { ReactNode } from 'react';
import { Search, X } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  rightSlot?: ReactNode;
  className?: string;
}

/**
 * Reusable accessible search input with clear button and optional right slot.
 */
export function SearchInput({
  value,
  onChange,
  placeholder = 'Search',
  ariaLabel = 'Search',
  rightSlot,
  className = '',
}: SearchInputProps) {
  return (
    <label
      className={`flex items-center gap-3 rounded-[10px] border border-[#c8c8c8] bg-white px-4 focus-within:border-[#5f03ff] dark:border-[#33304a] dark:bg-[#1b192e] ${className}`}
    >
      <Search className="h-[17px] w-[17px] shrink-0 text-[#494949] dark:text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="w-full bg-transparent text-[14px] font-light text-black outline-none placeholder:text-[#787878] dark:text-slate-100 dark:placeholder:text-slate-400"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="rounded-full p-0.5 text-[#787878] transition hover:bg-black/5 hover:text-black dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      {rightSlot}
    </label>
  );
}

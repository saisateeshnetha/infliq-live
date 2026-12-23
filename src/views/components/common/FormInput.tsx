/**
 * @module views/components/common/FormInput.tsx
 * Reusable global UI component (FormInput).
 */
import type { InputHTMLAttributes, ReactNode } from 'react';

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
  error?: string;
}

export function FormInput({ label, icon, error, className = '', ...props }: FormInputProps) {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-[13px] font-semibold text-black dark:text-white">
          {label}
        </span>
      )}
      <div
        className={`flex h-[50px] items-center gap-2.5 rounded-[14px] border bg-white px-4 transition focus-within:border-[#5f03ff] focus-within:ring-2 focus-within:ring-[#5f03ff]/20 dark:bg-[#1e1d30] ${
          error ? 'border-rose-500' : 'border-[#d0d5dd] dark:border-white/15'
        }`}
      >
        {icon && <span className="shrink-0 text-[#475467] dark:text-slate-400">{icon}</span>}
        <input
          {...props}
          className={`min-w-0 w-full bg-transparent text-[14px] text-black outline-none placeholder:text-[#737373] dark:text-white ${className}`}
        />
      </div>
      {error && <span className="mt-1 block text-xs font-medium text-rose-600">{error}</span>}
    </label>
  );
}

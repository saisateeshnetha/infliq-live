/**
 * @module routes/PageLoader.tsx
 * Centered suspense fallback spinner displayed while lazy route chunks load.
 */
export function PageLoader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-3 border-[#5f03ff]/20 border-t-[#5f03ff]" />
        <p className="text-xs font-medium text-[#737373] dark:text-slate-400">Loading INFLIQ...</p>
      </div>
    </div>
  );
}

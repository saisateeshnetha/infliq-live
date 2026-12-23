/**
 * @module views/components/common/NetworkStatusBanner.tsx
 * Reusable global UI component (NetworkStatusBanner).
 */
import { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

/**
 * Displays a non-intrusive connectivity pill when the browser goes offline
 * and briefly confirms when connectivity is restored.
 */
export function NetworkStatusBanner() {
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [justRestored, setJustRestored] = useState(false);

  useEffect(() => {
    let restoreTimer: ReturnType<typeof setTimeout> | undefined;

    const handleOffline = () => {
      if (restoreTimer) clearTimeout(restoreTimer);
      setJustRestored(false);
      setIsOnline(false);
    };

    const handleOnline = () => {
      setIsOnline(true);
      setJustRestored(true);
      restoreTimer = setTimeout(() => setJustRestored(false), 3000);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      if (restoreTimer) clearTimeout(restoreTimer);
    };
  }, []);

  if (isOnline && !justRestored) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`animate-[infliq-pop-in_0.2s_ease-out] fixed top-3 left-1/2 -translate-x-1/2 z-[70] flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold shadow-lg backdrop-blur-md ${
        isOnline
          ? 'bg-emerald-600/95 text-white'
          : 'bg-neutral-900/95 text-white dark:bg-white/95 dark:text-black'
      }`}
    >
      {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
      <span>{isOnline ? 'Back online' : 'You are offline — changes will sync when reconnected'}</span>
    </div>
  );
}

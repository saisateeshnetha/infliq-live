/**
 * @module controllers/useViewportController.ts
 * Controller hook managing Viewport state, side effects, and API actions.
 */
import { useState, useEffect } from 'react';

const MOBILE_QUERY = '(max-width: 767px)';

export function useViewportController() {
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(MOBILE_QUERY).matches;
  });

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return { isMobile };
}

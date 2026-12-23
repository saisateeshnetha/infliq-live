/**
 * @module views/components/common/PrivacyConsentBanner.tsx
 * Reusable global UI component (PrivacyConsentBanner).
 */
import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const CONSENT_KEY = 'infliq_privacy_consent';

export function PrivacyConsentBanner() {
  const [choice, setChoice] = useState<string | null>(() => {
    try {
      return window.localStorage.getItem(CONSENT_KEY);
    } catch {
      return 'essential';
    }
  });

  if (choice) return null;

  const saveChoice = (value: 'all' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Ignore storage errors
    }
    setChoice(value);
  };

  return (
    <aside
      role="dialog"
      aria-label="Privacy and cookie preferences"
      className="animate-[infliq-pop-in_0.2s_ease-out] fixed bottom-20 md:bottom-5 left-4 right-4 md:right-auto md:max-w-[420px] z-50 rounded-[18px] border border-black/10 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#1e1d30]/95"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#5f03ff] dark:text-[#b794ff]" />
        <div className="space-y-2.5 text-[12px]">
          <p className="font-semibold text-black dark:text-white">
            Regional Privacy &amp; Cookie Settings
          </p>
          <p className="leading-relaxed text-[#595959] dark:text-slate-300">
            We use essential session tokens for security and optional localization preferences in
            accordance with GDPR &amp; CCPA.
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => saveChoice('all')}
              className="rounded-lg bg-[#5f03ff] px-3.5 py-1.5 text-[11.5px] font-semibold text-white transition hover:bg-[#4900cc] cursor-pointer"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => saveChoice('essential')}
              className="rounded-lg border border-black/15 px-3.5 py-1.5 text-[11.5px] font-semibold text-black transition hover:bg-black/5 dark:border-white/20 dark:text-white cursor-pointer"
            >
              Essential only
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

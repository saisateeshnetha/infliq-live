/**
 * @module views/feed/BuzzView.tsx
 * Feed, stories, and buzz view component (BuzzView).
 */
import { useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import logoSpark from '../../assets/logo-black.svg';
import type { BuzzItem } from '../../types';
import { EmptyState } from '../components/common';

interface BuzzViewProps {
  buzzItems: BuzzItem[];
}

export function BuzzView({ buzzItems }: BuzzViewProps) {
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  if (buzzItems.length === 0) {
    return (
      <div className="mx-auto w-full max-w-[776px] px-3 py-8 sm:px-5">
        <EmptyState
          title="No Buzz posts yet"
          description="Global Pulse visual highlights from creators will appear here."
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[776px] px-3 py-4 sm:px-5">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {buzzItems.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxIdx(idx)}
            className={`group relative overflow-hidden rounded-[21px] text-left transition hover:opacity-95 cursor-pointer ${
              idx === 0 ? 'col-span-2 sm:col-span-2 h-[260px] sm:h-[340px]' : 'h-[160px] sm:h-[200px]'
            }`}
          >
            <img
              src={item.image || logoSpark}
              alt={item.alt}
              className={`h-full w-full transition duration-300 group-hover:scale-105 ${item.image ? 'object-cover' : 'object-contain p-10 bg-[#f2eefd] dark:bg-[#16132b]'}`}
            />
            {item.alt && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="line-clamp-2 text-xs font-medium text-white">{item.alt}</p>
              </div>
            )}
          </button>
        ))}
      </div>
      <Lightbox
        open={lightboxIdx >= 0}
        index={lightboxIdx}
        close={() => setLightboxIdx(-1)}
        slides={buzzItems.map((item) => ({ src: item.image || logoSpark, alt: item.alt }))}
      />
    </div>
  );
}

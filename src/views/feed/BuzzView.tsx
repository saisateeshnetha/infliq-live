/**
 * @module views/feed/BuzzView.tsx
 * Feed, stories, and buzz view component (BuzzView).
 */
import type { BuzzItem } from '../../types';

interface BuzzViewProps {
  buzzItems: BuzzItem[];
}

export function BuzzView({ buzzItems }: BuzzViewProps) {
  const b = buzzItems;

  return (
    <div className="mx-auto w-full max-w-[776px] px-3 py-4 sm:px-5">
      <div className="space-y-3">
        {/* Row 1: 5-tile asymmetric bento matching buzz.png top */}
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-5 h-[260px] sm:h-[360px] overflow-hidden rounded-[21px]">
            <img src={b[0]?.image} alt={b[0]?.alt} className="h-full w-full object-cover" />
          </div>
          <div className="col-span-7 grid grid-cols-2 gap-2.5">
            {b.slice(1, 5).map((item) => (
              <div key={item.id} className="h-[125px] sm:h-[175px] overflow-hidden rounded-[21px]">
                <img src={item.image} alt={item.alt} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: 4-tile canyon + warm horizon + stacked purple waves matching buzz.png middle */}
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-4 h-[250px] sm:h-[348px] overflow-hidden rounded-[21px]">
            <img src={b[5]?.image} alt={b[5]?.alt} className="h-full w-full object-cover" />
          </div>
          <div className="col-span-4 h-[250px] sm:h-[348px] overflow-hidden rounded-[21px]">
            <img src={b[6]?.image} alt={b[6]?.alt} className="h-full w-full object-cover" />
          </div>
          <div className="col-span-4 grid grid-rows-2 gap-2.5">
            <div className="h-[120px] sm:h-[169px] overflow-hidden rounded-[21px]">
              <img src={b[7]?.image} alt={b[7]?.alt} className="h-full w-full object-cover" />
            </div>
            <div className="h-[120px] sm:h-[169px] overflow-hidden rounded-[21px]">
              <img src={b[8]?.image} alt={b[8]?.alt} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>

        {/* Row 3: Color Bricks + Umbrellas + Macaw matching buzz.png bottom */}
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-6 h-[210px] sm:h-[296px] overflow-hidden rounded-[21px]">
            <img src={b[9]?.image} alt={b[9]?.alt} className="h-full w-full object-cover" />
          </div>
          <div className="col-span-6 grid grid-rows-2 gap-2.5">
            <div className="h-[100px] sm:h-[143px] overflow-hidden rounded-[21px]">
              <img src={b[10]?.image} alt={b[10]?.alt} className="h-full w-full object-cover" />
            </div>
            <div className="h-[100px] sm:h-[143px] overflow-hidden rounded-[21px]">
              <img src={b[11]?.image} alt={b[11]?.alt} className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

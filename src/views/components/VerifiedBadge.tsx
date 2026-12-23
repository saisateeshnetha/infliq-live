/**
 * @module views/components/VerifiedBadge.tsx
 * Shared application shell and layout component (VerifiedBadge).
 */
import { useId } from 'react';

/**
 * Scalloped starburst verified badge matching the exact Figma Star 1 + Check geometry.
 */
interface VerifiedBadgeProps {
  size?: number;
  className?: string;
  tone?: 'purple' | 'blue';
}

export function VerifiedBadge({ size = 18, className = '', tone = 'purple' }: VerifiedBadgeProps) {
  const uid = useId().replace(/:/g, '');
  const gradId = `vstar-grad-${uid}`;
  const starD =
    'M9.38299 1.56086C9.96029 0.813047 11.0887 0.813047 11.666 1.56086L12.4054 2.51861C12.7683 2.98878 13.3824 3.18831 13.9524 3.02128L15.1135 2.68102C16.0201 2.41535 16.933 3.07863 16.9605 4.02295L16.9957 5.23237C17.013 5.82608 17.3925 6.34846 17.9518 6.54836L19.0912 6.95558C19.9808 7.27353 20.3295 8.34673 19.7967 9.12685L19.1143 10.126C18.7793 10.6165 18.7793 11.2622 19.1143 11.7526L19.7967 12.7518C20.3295 13.5319 19.9808 14.6051 19.0912 14.9231L17.9518 15.3303C17.3925 15.5302 17.013 16.0526 16.9957 16.6463L16.9605 17.8557C16.933 18.8 16.0201 19.4633 15.1135 19.1976L13.9524 18.8574C13.3824 18.6903 12.7683 18.8899 12.4054 19.36L11.666 20.3178C11.0887 21.0656 9.96029 21.0656 9.38299 20.3178L8.64363 19.36C8.28068 18.8899 7.66658 18.6903 7.09659 18.8574L5.93548 19.1976C5.02889 19.4633 4.11597 18.8 4.08848 17.8557L4.05328 16.6463C4.036 16.0526 3.65647 15.5302 3.09716 15.3303L1.9578 14.9231C1.0682 14.6051 0.719495 13.5319 1.25231 12.7518L1.93472 11.7526C2.26971 11.2622 2.26971 10.6165 1.93472 10.126L1.25231 9.12685C0.719495 8.34673 1.0682 7.27353 1.9578 6.95558L3.09716 6.54836C3.65647 6.34846 4.036 5.82608 4.05328 5.23237L4.08848 4.02295C4.11597 3.07863 5.02889 2.41535 5.93548 2.68102L7.09659 3.02128C7.66658 3.18831 8.28068 2.98878 8.64363 2.51861L9.38299 1.56086Z';

  const [startColor, endColor] =
    tone === 'blue' ? ['#2D8DFF', '#0057FF'] : ['#5F03FF', '#9B62FF'];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      aria-label="Verified"
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="10.5245"
          y1="0.082"
          x2="10.5245"
          y2="21.796"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={startColor} />
          <stop offset="1" stopColor={endColor} />
        </linearGradient>
      </defs>
      <g transform="translate(0.5, 0.06)">
        <path
          d={starD}
          fill={`url(#${gradId})`}
          stroke="white"
          strokeWidth="1.6"
          paintOrder="stroke"
        />
        <path
          d="M7.0245 10.94L9.19117 13.1066L14.0245 8.44"
          stroke="white"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

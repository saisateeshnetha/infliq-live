/**
 * @module views/components/BrandMark.tsx
 * Shared application shell and layout component (BrandMark).
 */
import logoQ from '../../assets/logo-q.svg';
import logoSpark from '../../assets/logo-spark.svg';
import wordmarkDark from '../../assets/logo-wordmark-dark.svg';
import wordmarkLight from '../../assets/logo-wordmark-light.svg';

interface BrandMarkProps {
  variant?: 'header' | 'mobile-hero' | 'login-badge';
  isDark?: boolean;
}

export function BrandMark({ variant = 'header', isDark = false }: BrandMarkProps) {
  if (variant === 'mobile-hero') {
    return (
      <div className="inline-flex items-center gap-2.5" aria-label="INFLIQ">
        <span className="relative inline-flex h-10 w-9 items-center justify-center">
          <img src={logoQ} alt="" className="h-[31px] w-[31px] -translate-x-0.5 translate-y-0.5" />
          <img src={logoSpark} alt="" className="absolute top-0 right-0 h-[18px] w-[17px]" />
        </span>
        <img src={wordmarkLight} alt="INFLIQ" className="h-[21px] w-auto" />
      </div>
    );
  }

  if (variant === 'login-badge') {
    return (
      <div className="flex items-center justify-center gap-4" aria-label="INFLIQ">
        <span className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-[17px] bg-[#5f03ff] shadow-lg shadow-[#5f03ff]/25">
          <img src={logoQ} alt="" className="h-[25px] w-[25px] -translate-x-0.5 translate-y-[3px]" />
          <img src={logoSpark} alt="" className="absolute top-[9px] right-[9px] h-4 w-[15px]" />
        </span>
        <img
          src={isDark ? wordmarkLight : wordmarkDark}
          alt="INFLIQ"
          className="h-[26px] w-auto"
        />
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-[10px]" aria-label="INFLIQ">
      <span className="relative inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[13px] bg-[#5f03ff]">
        <img src={logoQ} alt="" className="h-[20px] w-[20px] -translate-x-[1px] translate-y-[2.5px]" />
        <img src={logoSpark} alt="" className="absolute top-[7px] right-[7px] h-[12.5px] w-[12px]" />
      </span>
      <img
        src={isDark ? wordmarkLight : wordmarkDark}
        alt="INFLIQ"
        className="h-[21px] w-[81.38px]"
      />
    </div>
  );
}

/**
 * @module views/components/FigmaIcon.tsx
 * Shared application shell and layout component (FigmaIcon).
 */
import { useId, useMemo } from 'react';

const URL_MODULES = import.meta.glob<string>('../../assets/figma/icons/*.svg', {
  import: 'default',
  eager: true,
});
const RAW_MODULES = import.meta.glob<string>('../../assets/figma/icons/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const RAW_BY_URL = new Map<string, string>();
for (const path of Object.keys(URL_MODULES)) {
  RAW_BY_URL.set(URL_MODULES[path], RAW_MODULES[path]);
}

function prepareInlineSvg(raw: string, uid: string): string {
  if (!raw) return '';
  const defsIdx = raw.indexOf('<defs');
  let body = defsIdx >= 0 ? raw.slice(0, defsIdx) : raw;
  let defs = defsIdx >= 0 ? raw.slice(defsIdx) : '';

  // Remove outer white halo masks produced by Figma vector outline exports
  body = body
    .replace(/<mask\b[^>]*>[\s\S]*?<\/mask>/g, '')
    .replace(/<path\b[^>]*\bmask="url\([^)]+\)"[^>]*\/>/g, '');

  // Rewrite monochrome foreground fills/strokes in body to inherit CSS currentColor
  const colorRe =
    /(fill|stroke)="(?:black|#000000|#000|#200E32|#494949|#344054|#181818|#A6A6A6|white|#FFFFFF|#ffffff)"/gi;
  body = body.replace(colorRe, '$1="currentColor"');

  // Normalize root <svg> sizing so wrapper classes control dimensions cleanly
  body = body.replace(/<svg\b([^>]*)>/i, (_, attrs) => {
    const cleaned = attrs
      .replace(/\s(?:width|height)="[^"]*"/gi, '')
      .replace(/\spreserveAspectRatio="[^"]*"/gi, '')
      .replace(/\sstyle="[^"]*"/gi, '');
    return `<svg${cleaned} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" style="display:block;">`;
  });

  // Scope internal IDs so multiple SVGs on one page never collide
  const full = `${body}${defs}`;
  return full
    .replace(/\bid="([^"]+)"/g, `id="$1_${uid}"`)
    .replace(/\burl\(#([^)]+)\)/g, `url(#$1_${uid})`)
    .replace(/\b(?:xlink:)?href="#([^"]+)"/g, `href="#$1_${uid}"`);
}

/**
 * Renders a Figma-exported vector icon cleanly without CSS mask-image data-URI quirks.
 * - `mode="mask"` renders inline `<svg>` inheriting `currentColor` (`text-black dark:text-white`, `text-[#5f03ff]`, `text-white`, etc.).
 * - `mode="img"` (default) renders native multi-color `<img>` SVGs.
 */
interface FigmaIconProps {
  src: string;
  alt?: string;
  className?: string;
  mode?: 'img' | 'mask';
  mono?: boolean;
}

export function FigmaIcon({
  src,
  alt = '',
  className = 'w-5 h-5',
  mode = 'img',
  mono = false,
}: FigmaIconProps) {
  const uid = useId().replace(/:/g, '');
  const raw = mode === 'mask' ? RAW_BY_URL.get(src) : undefined;
  const markup = useMemo(() => (raw ? prepareInlineSvg(raw, uid) : ''), [raw, uid]);

  if (mode === 'mask' && markup) {
    return (
      <span
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={`inline-flex shrink-0 items-center justify-center ${className}`}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      draggable={false}
      className={`shrink-0 object-contain select-none ${mono ? 'dark:invert' : ''} ${className}`}
    />
  );
}

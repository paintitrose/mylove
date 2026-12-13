interface StickerProps {
  variant: 'sparkle' | 'moon' | 'blossom' | 'heart' | 'cloud' | 'stamp';
  className?: string;
  label?: string;
}

/**
 * Die-cut pastel scrapbook SVG stickers with soft crisp white borders.
 */
export function Sticker({ variant, className = '', label }: StickerProps) {
  if (variant === 'stamp') {
    return (
      <div
        aria-hidden="true"
        className={`inline-flex flex-col items-center justify-center rounded-xl border-[3px] border-dashed border-[#ff9ec7] bg-[#fff9fc] px-3.5 py-2 text-center shadow-[0_10px_24px_-12px_rgba(216,75,134,0.45)] ${className}`}
      >
        <span className="font-hand text-xs tracking-wider text-[#d84b86] uppercase">
          correo del corazón
        </span>
        <span className="font-display text-sm font-bold text-[#3a223d]">
          {label ?? '100% TÚ'}
        </span>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none drop-shadow-[0_8px_14px_rgba(167,104,164,0.26)] ${className}`}
    >
      {variant === 'sparkle' && (
        <svg viewBox="0 0 80 80" className="h-full w-full">
          <path
            d="M40 6 C43 28 52 37 74 40 C52 43 43 52 40 74 C37 52 28 43 6 40 C28 37 37 28 40 6 Z"
            fill="#fff3b0"
            stroke="#ffffff"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M40 16 C42 30 50 38 64 40 C50 42 42 50 40 64 C38 50 30 42 16 40 C30 38 38 30 40 16 Z"
            fill="#ffd670"
          />
        </svg>
      )}

      {variant === 'moon' && (
        <svg viewBox="0 0 90 90" className="h-full w-full">
          <path
            d="M55 14 C34 15 18 32 19 52 C20 71 37 83 57 79 C65 77 72 72 76 66 C60 69 44 58 42 42 C41 30 46 20 55 14 Z"
            fill="#ffe9a8"
            stroke="#ffffff"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <circle cx="62" cy="28" r="4" fill="#ffb7d5" />
          <circle cx="72" cy="40" r="2.8" fill="#cbb2ff" />
        </svg>
      )}

      {variant === 'blossom' && (
        <svg viewBox="0 0 90 90" className="h-full w-full">
          <g stroke="#ffffff" strokeWidth="5" strokeLinejoin="round">
            <ellipse cx="45" cy="24" rx="13" ry="18" fill="#ffc2df" />
            <ellipse cx="66" cy="39" rx="13" ry="18" transform="rotate(72 66 39)" fill="#ffd6e8" />
            <ellipse cx="58" cy="63" rx="13" ry="18" transform="rotate(144 58 63)" fill="#ffc2df" />
            <ellipse cx="32" cy="63" rx="13" ry="18" transform="rotate(216 32 63)" fill="#ffd6e8" />
            <ellipse cx="24" cy="39" rx="13" ry="18" transform="rotate(288 24 39)" fill="#ffc2df" />
          </g>
          <circle cx="45" cy="45" r="9" fill="#ffe68c" />
        </svg>
      )}

      {variant === 'heart' && (
        <svg viewBox="0 0 90 90" className="h-full w-full">
          <path
            d="M45 76 C45 76 13 55 13 33 C13 21 22 13 33 13 C39.5 13 43.2 16.5 45 20.5 C46.8 16.5 50.5 13 57 13 C68 13 77 21 77 33 C77 55 45 76 45 76 Z"
            fill="#ffa4cd"
            stroke="#ffffff"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M27 29 C28 24 32 22 36 22"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      )}

      {variant === 'cloud' && (
        <svg viewBox="0 0 120 76" className="h-full w-full">
          <path
            d="M28 60 H92 C103 60 111 52 111 42 C111 33 104 26 95 25 C92 14 81 8 69 10 C62 11 56 15 52 21 C48 18 43 17 38 19 C29 21 24 29 24 37 C15 38 9 44 10 51 C11 56 18 60 28 60 Z"
            fill="#ffffff"
            stroke="#ffd6e8"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <circle cx="46" cy="41" r="2.4" fill="#5c3b63" />
          <circle cx="72" cy="41" r="2.4" fill="#5c3b63" />
          <path
            d="M55 44 Q59 48 63 44"
            stroke="#5c3b63"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <ellipse cx="40" cy="45" rx="4" ry="2.2" fill="#ffb3d3" opacity="0.85" />
          <ellipse cx="78" cy="45" rx="4" ry="2.2" fill="#ffb3d3" opacity="0.85" />
        </svg>
      )}
    </div>
  );
}

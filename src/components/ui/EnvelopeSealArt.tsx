import type { EnvelopeSealVariant } from '../../data/loveConfig';

interface EnvelopeSealArtProps {
  variant: EnvelopeSealVariant;
  className?: string;
}

/**
 * Handcrafted bespoke embossed wax-seal SVG emblems — one unique motif per envelope.
 */
export function EnvelopeSealArt({
  variant,
  className = 'h-6 w-6',
}: EnvelopeSealArtProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {/* 1. Paper airplane with tiny trailing heart spark */}
      {variant === 'paper-plane' && (
        <>
          <path d="M27 5L4 14.5l8.8 3.2L27 5z" />
          <path d="M12.8 17.7V25l4.4-4.2" />
          <path d="M27 5l-5.5 20.5-8.7-7.8" />
          <circle cx="7" cy="24" r="1.2" fill="currentColor" stroke="none" />
        </>
      )}

      {/* 2. Celestial 8-point romantic star compass */}
      {variant === 'celestial-compass' && (
        <>
          <circle cx="16" cy="16" r="11" strokeDasharray="2.5 2.5" opacity="0.7" />
          <path
            d="M16 4.5L18.4 13.6L27.5 16L18.4 18.4L16 27.5L13.6 18.4L4.5 16L13.6 13.6Z"
            fill="currentColor"
            fillOpacity="0.22"
          />
          <circle cx="16" cy="16" r="2.1" fill="currentColor" stroke="none" />
        </>
      )}

      {/* 3. Cozy warm teacup with rising steam & little petal */}
      {variant === 'cozy-tea' && (
        <>
          <path d="M6 15h14v5.5a6.5 6.5 0 0 1-6.5 6.5h-1A6.5 6.5 0 0 1 6 20.5V15z" />
          <path d="M20 16.5h2.2a3 3 0 0 1 0 6H20" />
          <path d="M9.5 11.2c0-1.8 1.8-2.2 1.8-4" />
          <path d="M14.5 11.2c0-1.8 1.8-2.2 1.8-4" />
          <path d="M5 27h16" opacity="0.7" />
        </>
      )}

      {/* 4. Dreamy crescent moon cradling a hanging star */}
      {variant === 'dream-moon' && (
        <>
          <path
            d="M21.5 21.8A9.5 9.5 0 0 1 11.2 8.2a9.8 9.8 0 1 0 13.3 13.1 9.5 9.5 0 0 1-3 .5z"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <path d="M21 7v5" />
          <path
            d="M21 12.2l1 2.2 2.2.9-2.2.9-1 2.2-1-2.2-2.2-.9 2.2-.9z"
            fill="currentColor"
            stroke="none"
          />
        </>
      )}

      {/* 5. Vintage headphones with floating musical note */}
      {variant === 'melody-headphones' && (
        <>
          <path d="M6 18v-2a10 10 0 0 1 20 0v2" />
          <rect x="4.5" y="17.5" width="4.2" height="8" rx="2" fill="currentColor" fillOpacity="0.25" />
          <rect x="23.3" y="17.5" width="4.2" height="8" rx="2" fill="currentColor" fillOpacity="0.25" />
          <path d="M15.5 19.5V13l4.5-1.2v5.8" />
          <circle cx="14" cy="19.8" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="18.5" cy="18.2" r="1.5" fill="currentColor" stroke="none" />
        </>
      )}

      {/* 6. Delicate pastel butterfly with sparkle antennae */}
      {variant === 'sakura-butterfly' && (
        <>
          <path
            d="M16 15.5C13.5 9.5 6.5 8 5.5 13c-.8 3.8 2.8 6 6.2 5.4-2.8 1.5-4 5.2-1.2 7 2.8 1.8 5.5-1.8 5.5-6.2"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <path
            d="M16 15.5c2.5-6 9.5-7.5 10.5-2.5.8 3.8-2.8 6-6.2 5.4 2.8 1.5 4 5.2 1.2 7-2.8 1.8-5.5-1.8-5.5-6.2"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <path d="M16 12v13" />
          <path d="M14.5 9.5l-1.5-3" />
          <path d="M17.5 9.5l1.5-3" />
        </>
      )}
    </svg>
  );
}

interface WashiTapeProps {
  color?: 'pink' | 'lavender' | 'peach' | 'sky' | 'mint';
  className?: string;
}

const TAPE_STYLES: Record<NonNullable<WashiTapeProps['color']>, string> = {
  pink: 'bg-[#ffb8d8]/75 border-[#ff92c4]/40',
  lavender: 'bg-[#d5c0ff]/75 border-[#b89aff]/40',
  peach: 'bg-[#ffd3b0]/80 border-[#ffba85]/40',
  sky: 'bg-[#bde4ff]/75 border-[#92cfff]/40',
  mint: 'bg-[#bff2dc]/80 border-[#92e2bf]/40',
};

export function WashiTape({ color = 'pink', className = '' }: WashiTapeProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-7 w-28 select-none border-y backdrop-blur-[2px] shadow-xs ${TAPE_STYLES[color]} ${className}`}
      style={{
        clipPath:
          'polygon(2% 0%, 98% 0%, 100% 18%, 97% 36%, 100% 56%, 98% 78%, 100% 100%, 2% 100%, 0% 80%, 3% 58%, 0% 35%, 3% 16%)',
        backgroundImage:
          'radial-gradient(rgba(255,255,255,0.6) 1.5px, transparent 1.5px)',
        backgroundSize: '10px 10px',
      }}
    />
  );
}

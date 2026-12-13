import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Volume2 } from 'lucide-react';
import { loveConfig } from '../../data/loveConfig';
import { Sticker } from '../ui/Sticker';

interface EnvelopeGateProps {
  recipientName: string;
  onOpen: () => Promise<void> | void;
}

/**
 * Act 0: Interactive wax-sealed envelope portal.
 * Two-stage choreography:
 * 1) Wax seal pops & top flap swings fully open
 * 2) Letter rises smoothly from INSIDE the clipped envelope pocket (zero protruding corners)
 */
export function EnvelopeGate({ recipientName, onOpen }: EnvelopeGateProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = async () => {
    if (opening) return;
    setOpening(true);
    await onOpen();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.06,
        filter: 'blur(12px)',
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#ffe2ef] via-[#efe3ff] to-[#dff2ff] px-5 py-8"
    >
      {/* Decorative dreamy blobs & stickers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#ffafd2]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#c9b2ff]/45 blur-3xl"
      />

      <Sticker
        variant="cloud"
        className="animate-float-slow absolute top-10 left-[8%] hidden h-16 w-24 sm:block"
      />
      <Sticker
        variant="moon"
        className="animate-float-reverse absolute top-12 right-[8%] h-14 w-14 sm:h-20 sm:w-20"
      />
      <Sticker
        variant="blossom"
        className="animate-float-slow absolute bottom-12 left-[10%] h-12 w-12 sm:h-16 sm:w-16"
      />
      <Sticker
        variant="sparkle"
        className="animate-shimmer absolute right-[12%] bottom-16 h-11 w-11"
      />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        {/* Editorial handwritten eyebrow (no generic AI pill) */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-hand mb-2 text-2xl font-bold text-[#d84b86] sm:text-3xl"
        >
          ✦ {loveConfig.gate.eyebrow} ✦
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-3xl leading-tight font-bold tracking-tight text-[#3a223d] sm:text-5xl"
        >
          {loveConfig.gate.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 max-w-md text-sm leading-relaxed text-[#5c3b63] sm:text-base"
        >
          {loveConfig.gate.subtitle}
        </motion.p>

        {/* Interactive 3D Pastel Envelope with strict inner clipping */}
        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.03, y: -4 }}
          whileTap={{ scale: 0.97 }}
          className="group perspective-1200 relative mt-10 mb-8 flex h-52 w-[300px] cursor-pointer items-center justify-center focus:outline-none sm:h-64 sm:w-[390px]"
          aria-label={loveConfig.gate.cta}
        >
          {/* Ambient glow halo */}
          <div className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-tr from-[#ff9ec7]/50 via-[#d8bfff]/50 to-[#ffe2a8]/50 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

          {/* Envelope Outer Body */}
          <div className="relative h-full w-full rounded-3xl border-2 border-white/95 bg-gradient-to-br from-[#ffe8f3] via-[#f9e5fa] to-[#ede0ff] shadow-[0_28px_60px_-20px_rgba(167,92,155,0.45)]">
            {/*
              Clipped Letter Slot:
              - Strictly clips bottom & sides to the rounded envelope silhouette
              - While closed, letter starts at y=132 (100% tucked behind z-20 front pocket)
              - Only rises upward AFTER top flap swings open (zero protruding corners)
            */}
            <div className="pointer-events-none absolute inset-x-0 -top-24 bottom-0 z-10 flex items-start justify-center overflow-hidden rounded-b-3xl">
              <motion.div
                initial={false}
                animate={
                  opening
                    ? { y: 18, opacity: 1, scale: 1 }
                    : { y: 132, opacity: 0, scale: 0.96 }
                }
                transition={{
                  delay: opening ? 0.28 : 0,
                  duration: 0.56,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="notebook-paper flex h-[175px] w-[82%] flex-col items-center justify-start rounded-2xl border border-[#f6cde0] px-5 pt-7 shadow-md sm:h-[210px] sm:pt-9"
              >
                <span className="font-hand text-2xl font-bold text-[#d84b86] sm:text-3xl">
                  Para {recipientName} 💌
                </span>
                <span className="mt-1 text-xs font-medium text-[#64456c]">
                  con todo mi cariño…
                </span>
              </motion.div>
            </div>

            {/* Front Folded Pocket (z-20 sits ABOVE the tucked lower half of the letter) */}
            <div
              className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl"
              aria-hidden="true"
            >
              <div
                className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#ffe2f0] to-[#f8d7ec]"
                style={{
                  clipPath: 'polygon(0 0, 100% 53%, 0 100%)',
                }}
              />
              <div
                className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#f2e2ff] to-[#ebd4ff]"
                style={{
                  clipPath: 'polygon(100% 0, 0 53%, 100% 100%)',
                }}
              />
              <div
                className="absolute inset-x-0 bottom-0 h-[64%] bg-gradient-to-t from-[#ffd0e5] via-[#ffe2f0] to-[#fff0f7]"
                style={{
                  clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)',
                }}
              />
              {/* Delicate crease highlight */}
              <div
                className="absolute inset-x-0 bottom-0 h-[64%] opacity-55"
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.8)',
                  clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)',
                }}
              />
            </div>

            {/* Animated Top Flap (starts z-30 over closed pocket, drops to z-5 once swung open) */}
            <motion.div
              initial={false}
              animate={
                opening
                  ? { rotateX: -178, zIndex: 5 }
                  : { rotateX: 0, zIndex: 30 }
              }
              transition={{
                rotateX: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
                zIndex: { delay: opening ? 0.24 : 0 },
              }}
              style={{ transformOrigin: 'top center' }}
              className="pointer-events-none absolute inset-x-0 top-0 h-[57%] overflow-hidden rounded-t-3xl"
            >
              <div
                className="h-full w-full bg-gradient-to-b from-[#ffc0dd] via-[#ffd7ea] to-[#ffeaf4] shadow-sm"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                }}
              />
            </motion.div>

            {/* Pulsing Wax Seal */}
            <motion.div
              animate={
                opening
                  ? { scale: 0, opacity: 0, rotate: 45 }
                  : { scale: [1, 1.07, 1] }
              }
              transition={
                opening
                  ? { duration: 0.28 }
                  : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute top-[50%] left-1/2 z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#ffd6e8] bg-gradient-to-br from-[#f26ba4] to-[#d84b86] shadow-[0_10px_25px_rgba(216,75,134,0.5)] sm:h-16 sm:w-16"
            >
              <Heart className="h-6 w-6 fill-white text-white sm:h-7 sm:w-7" />
            </motion.div>
          </div>
        </motion.button>

        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#3a223d] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(58,34,61,0.55)] transition hover:bg-[#523057]"
        >
          <span>{opening ? 'Abriendo tu sorpresa…' : loveConfig.gate.cta}</span>
          <Sparkles className="h-4 w-4 text-[#ffd6e8]" />
        </motion.button>

        <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#64456c]">
          <Volume2 className="h-3.5 w-3.5 text-[#d84b86]" />
          {loveConfig.gate.soundHint}
        </p>
      </div>
    </motion.div>
  );
}

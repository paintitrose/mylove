import { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Volume2 } from 'lucide-react';
import { loveConfig } from '../../data/loveConfig';
import { Sticker } from '../ui/Sticker';

interface EnvelopeGateProps {
  recipientName: string;
  onUnlockAudio: () => Promise<void> | void;
  onComplete: () => void;
}

type GatePhase = 'idle' | 'opening' | 'zooming';

/**
 * Act 0: Pure Envelope-Click Portal with Cinematic Zoom-Into-Letter Parallax.
 * - Click directly on the wax-sealed envelope (no redundant button underneath)
 * - Stage 1: Wax seal pops -> flap opens -> letter slides cleanly out of the clipped pocket
 * - Stage 2: Envelope & stickers recede with parallax depth while the stationery letter
 *            zooms smoothly to fill the viewport, revealing the landing page inside it.
 */
export function EnvelopeGate({
  recipientName,
  onUnlockAudio,
  onComplete,
}: EnvelopeGateProps) {
  const [phase, setPhase] = useState<GatePhase>('idle');

  const handleOpen = async () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    await onUnlockAudio();

    window.setTimeout(() => {
      setPhase('zooming');
    }, 760);

    window.setTimeout(() => {
      onComplete();
    }, 1480);
  };

  const isOpeningOrZooming = phase !== 'idle';
  const isZooming = phase === 'zooming';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#ffe2ef] via-[#efe3ff] to-[#dff2ff] px-5 py-8"
    >
      {/* Ambient pastel clouds receding in parallax during zoom */}
      <motion.div
        aria-hidden="true"
        animate={isZooming ? { scale: 1.4, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#ffafd2]/45 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#c9b2ff]/45 blur-3xl" />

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
      </motion.div>

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        {/* Intro Heading — drifts upward in parallax as the letter dives forward */}
        <motion.div
          animate={
            isZooming
              ? { y: -85, opacity: 0, scale: 0.94 }
              : { y: 0, opacity: 1, scale: 1 }
          }
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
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
        </motion.div>

        {/* Interactive 3D Pastel Envelope (the sole tactile trigger) */}
        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={phase === 'idle' ? { scale: 1.035, y: -5 } : undefined}
          whileTap={phase === 'idle' ? { scale: 0.97 } : undefined}
          className="group perspective-1200 relative mt-10 mb-7 flex h-52 w-[300px] cursor-pointer items-center justify-center focus:outline-none sm:h-64 sm:w-[392px]"
          aria-label={loveConfig.gate.envelopeHint}
        >
          {/* Glow halo */}
          <motion.div
            animate={isZooming ? { opacity: 0 } : { opacity: 0.85 }}
            className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-tr from-[#ff9ec7]/50 via-[#d8bfff]/50 to-[#ffe2a8]/50 blur-2xl"
          />

          {/* Envelope Outer Shell — drops down in parallax as the letter zooms in */}
          <motion.div
            animate={
              isZooming
                ? { y: 130, opacity: 0, scale: 0.88 }
                : { y: 0, opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full rounded-3xl border-2 border-white/95 bg-gradient-to-br from-[#ffe8f3] via-[#f9e5fa] to-[#ede0ff] shadow-[0_28px_60px_-20px_rgba(167,92,155,0.45)]"
          >
            {/* Clipped Letter Slot (keeps letter 100% tucked behind pocket before opening) */}
            {!isZooming && (
              <div className="pointer-events-none absolute inset-x-0 -top-28 bottom-0 z-10 flex items-start justify-center overflow-hidden rounded-b-3xl">
                <motion.div
                  initial={false}
                  animate={
                    isOpeningOrZooming
                      ? { y: 16, opacity: 1, scale: 1 }
                      : { y: 145, opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    delay: isOpeningOrZooming ? 0.24 : 0,
                    duration: 0.52,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="notebook-paper flex h-[180px] w-[82%] flex-col items-center justify-start rounded-2xl border border-[#f6cde0] px-5 pt-7 shadow-md sm:h-[214px] sm:pt-9"
                >
                  <span className="font-hand text-2xl font-bold text-[#d84b86] sm:text-3xl">
                    Para {recipientName} 💌
                  </span>
                  <span className="mt-1 text-xs font-medium text-[#64456c]">
                    con todo mi cariño…
                  </span>
                </motion.div>
              </div>
            )}

            {/* Front Folded Pocket (z-20 hides lower half of tucked letter) */}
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
            </div>

            {/* Animated Top Flap */}
            <motion.div
              initial={false}
              animate={
                isOpeningOrZooming
                  ? { rotateX: -178, zIndex: 5 }
                  : { rotateX: 0, zIndex: 30 }
              }
              transition={{
                rotateX: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
                zIndex: { delay: isOpeningOrZooming ? 0.2 : 0 },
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
                isOpeningOrZooming
                  ? { scale: 0, opacity: 0, rotate: 45 }
                  : { scale: [1, 1.08, 1] }
              }
              transition={
                isOpeningOrZooming
                  ? { duration: 0.24 }
                  : { duration: 2.1, repeat: Infinity, ease: 'easeInOut' }
              }
              className="absolute top-[50%] left-1/2 z-40 flex h-15 w-15 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#ffd6e8] bg-gradient-to-br from-[#f26ba4] to-[#d84b86] shadow-[0_10px_25px_rgba(216,75,134,0.52)] sm:h-17 sm:w-17"
            >
              <Heart className="h-6 w-6 fill-white text-white sm:h-7 sm:w-7" />
            </motion.div>
          </motion.div>
        </motion.button>

        {/* Subtle tactile hint below envelope (replaces redundant button) */}
        <motion.div
          animate={
            isOpeningOrZooming
              ? { opacity: 0, y: 20 }
              : { opacity: 1, y: 0 }
          }
          transition={{ duration: 0.35 }}
          className="flex flex-col items-center gap-2"
        >
          <p className="font-hand animate-pulse text-2xl font-bold text-[#d84b86]">
            ↑ {loveConfig.gate.envelopeHint} ↑
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64456c]">
            <Volume2 className="h-3.5 w-3.5 text-[#d84b86]" />
            {loveConfig.gate.soundHint}
          </p>
        </motion.div>
      </div>

      {/* Stage 2: Full-Viewport Stationery Zoom-In Overlay (diving into the letter itself) */}
      {isZooming && (
        <motion.div
          initial={{
            scale: 0.42,
            y: -28,
            borderRadius: '24px',
            opacity: 0.98,
          }}
          animate={{
            scale: 1.12,
            y: 0,
            borderRadius: '0px',
            opacity: 1,
          }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="notebook-paper pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center border-4 border-white shadow-2xl"
        >
          <motion.div
            initial={{ opacity: 1, y: 0, scale: 1 }}
            animate={{ opacity: 0, y: -55, scale: 1.25 }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <p className="font-hand text-4xl font-bold text-[#d84b86] sm:text-5xl">
              Para {recipientName} 💌
            </p>
            <p className="mt-2 font-display text-sm italic text-[#64456c]">
              abriendo cada página para ti…
            </p>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}

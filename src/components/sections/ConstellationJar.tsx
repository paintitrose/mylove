import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Music2, Sparkles } from 'lucide-react';
import { loveConfig, type LoveReason } from '../../data/loveConfig';
import { useSound } from '../../hooks/useSound';

interface ConstellationJarProps {
  recipientName: string;
}

const SHOOTING_STARS = [
  { id: 's1', top: '14%', left: '12%', delay: 0.1 },
  { id: 's2', top: '28%', left: '58%', delay: 0.7 },
  { id: 's3', top: '52%', left: '22%', delay: 1.35 },
  { id: 's4', top: '20%', left: '78%', delay: 2.0 },
];

export function ConstellationJar({ recipientName }: ConstellationJarProps) {
  const [selected, setSelected] = useState<LoveReason>(loveConfig.reasons[0]);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([
    loveConfig.reasons[0].id,
  ]);
  const [showCelestialFinale, setShowCelestialFinale] = useState(false);
  const [meteorKey, setMeteorKey] = useState(0);
  const { playSparkleChime, playFinaleHarp, playSoftPop } = useSound();

  const allDiscovered = discoveredIds.length === loveConfig.reasons.length;

  const handleSelectReason = (reason: LoveReason, idx: number) => {
    setSelected(reason);
    const isNew = !discoveredIds.includes(reason.id);
    if (isNew) {
      const next = [...discoveredIds, reason.id];
      setDiscoveredIds(next);
      if (next.length === loveConfig.reasons.length) {
        playFinaleHarp();
        setShowCelestialFinale(true);
        setMeteorKey((k) => k + 1);
        return;
      }
    }
    playSparkleChime(idx);
  };

  const replayCelestialShow = () => {
    playFinaleHarp();
    setShowCelestialFinale(true);
    setMeteorKey((k) => k + 1);
  };

  return (
    <section id="constelacion" className="relative px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 text-[#8d5cd6]">
            <span className="font-display text-2xl italic opacity-75">V.</span>
            <span className="h-px w-10 bg-[#cbb2ff]" aria-hidden="true" />
            <span className="font-hand text-2xl font-bold sm:text-3xl">
              cielo musical para ti
            </span>
            <span className="h-px w-10 bg-[#cbb2ff]" aria-hidden="true" />
          </div>

          <h2 className="font-display mt-3 text-4xl font-bold text-[#3a223d] sm:text-5xl">
            Cositas que{' '}
            <span className="font-normal italic text-[#8d5cd6]">
              amo muchísimo de ti
            </span>
          </h2>

          <p className="mt-3 text-sm font-medium text-[#5c3b63] sm:text-base">
            Toca cada estrellita del cielo: cada una toca una nota distinta y guarda una razón por la que me encantas.
          </p>

          <p className="font-hand mt-3 text-2xl font-bold text-[#d84b86]">
            ✦ {discoveredIds.length} de {loveConfig.reasons.length} estrellitas encendidas
          </p>
        </div>

        {/* Interactive Pastel Twilight Constellation Dome + Message Card */}
        <div className="mt-9 grid grid-cols-1 items-center gap-7 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          <div
            className={`relative h-[455px] overflow-hidden rounded-[2rem] border-4 border-white/95 transition-all duration-1000 sm:h-[475px] sm:rounded-[2.5rem] lg:col-span-7 ${
              allDiscovered
                ? 'bg-gradient-to-br from-[#23153f] via-[#4a296f] to-[#9b4f8c] shadow-[0_34px_80px_-20px_rgba(147,68,143,0.68)]'
                : 'bg-gradient-to-br from-[#2d2147] via-[#4a3269] to-[#7c4d84] shadow-[0_30px_70px_-24px_rgba(74,50,105,0.58)]'
            }`}
          >
            {/* Ambient Nebula Glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -left-12 h-56 w-56 rounded-full bg-[#ff9ec7]/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-64 w-64 rounded-full bg-[#98d5ff]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffe3a8]/20 blur-3xl"
            />

            {/* Connecting Constellation SVG Lines */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {loveConfig.reasons.map((reason, idx) => {
                const next = loveConfig.reasons[idx + 1];
                if (!next) return null;
                const lit =
                  discoveredIds.includes(reason.id) &&
                  discoveredIds.includes(next.id);
                return (
                  <line
                    key={`${reason.id}-${next.id}`}
                    x1={reason.xPercent}
                    y1={reason.yPercent}
                    x2={next.xPercent}
                    y2={next.yPercent}
                    stroke={lit ? '#ffe6b8' : 'rgba(255,255,255,0.18)'}
                    strokeWidth={lit ? 0.6 : 0.35}
                    strokeDasharray={lit ? undefined : '1.4 1.4'}
                  />
                );
              })}
            </svg>

            {/* Clickable Star Nodes */}
            {loveConfig.reasons.map((reason, idx) => {
              const isSelected = selected.id === reason.id;
              const isDiscovered = discoveredIds.includes(reason.id);
              const sizeClass =
                reason.size === 'lg'
                  ? 'h-12 w-12 text-lg sm:h-14 sm:w-14 sm:text-xl'
                  : 'h-11 w-11 text-base sm:h-12 sm:w-12 sm:text-lg';

              return (
                <motion.button
                  key={reason.id}
                  type="button"
                  onClick={() => handleSelectReason(reason, idx)}
                  whileHover={{ scale: 1.18 }}
                  whileTap={{ scale: 0.9 }}
                  animate={
                    isSelected
                      ? { scale: [1.08, 1.16, 1.08] }
                      : { y: [0, idx % 2 === 0 ? -4 : 4, 0] }
                  }
                  transition={{
                    duration: isSelected ? 1.8 : 3.2 + (idx % 3),
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    left: `${reason.xPercent}%`,
                    top: `${reason.yPercent}%`,
                    backgroundColor: isSelected
                      ? '#ffffff'
                      : isDiscovered
                      ? `${reason.color}ee`
                      : 'rgba(255,255,255,0.22)',
                  }}
                  aria-label={`Descubrir razón: ${reason.title}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex cursor-pointer items-center justify-center rounded-full border-2 shadow-lg transition-colors focus:outline-none ${sizeClass} ${
                    isSelected
                      ? 'z-20 border-[#ffb7d5] ring-4 ring-[#ffb7d5]/45'
                      : isDiscovered
                      ? 'z-10 border-white/90'
                      : 'z-10 border-white/45 backdrop-blur-xs hover:border-white'
                  }`}
                >
                  <span role="img" aria-hidden="true">
                    {reason.emoji}
                  </span>
                </motion.button>
              );
            })}

            {/* FULL-DOME CELESTIAL TRANSFORMATION WHEN ALL 9 STARS ARE LIT */}
            <AnimatePresence>
              {allDiscovered && showCelestialFinale && (
                <motion.div
                  key={meteorKey}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0 z-30 flex flex-col items-center justify-center overflow-hidden bg-[#22133c]/82 px-5 py-6 text-center backdrop-blur-[5px] sm:p-7"
                >
                  {/* Shooting stars streaking diagonally across the sky */}
                  {SHOOTING_STARS.map((star) => (
                    <motion.span
                      key={star.id}
                      initial={{ x: -60, y: -40, opacity: 0 }}
                      animate={{ x: 240, y: 150, opacity: [0, 1, 0] }}
                      transition={{
                        delay: star.delay,
                        duration: 1.25,
                        repeat: Infinity,
                        repeatDelay: 2.8,
                        ease: 'easeOut',
                      }}
                      style={{ top: star.top, left: star.left }}
                      className="pointer-events-none absolute h-[2px] w-20 rotate-[32deg] rounded-full bg-gradient-to-r from-transparent via-[#ffe9b3] to-white shadow-[0_0_12px_#ffd6e8]"
                    />
                  ))}

                  {/* Animated Rotating Celestial Astrolabe & Glowing Heart Constellation */}
                  <div className="relative flex h-22 w-22 shrink-0 items-center justify-center sm:h-34 sm:w-34">
                    <motion.svg
                      viewBox="0 0 180 180"
                      className="absolute inset-0 h-full w-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                      fill="none"
                    >
                      <circle
                        cx="90"
                        cy="90"
                        r="82"
                        stroke="#ffe3b0"
                        strokeWidth="1"
                        strokeDasharray="3 5"
                        opacity="0.55"
                      />
                      <circle
                        cx="90"
                        cy="90"
                        r="66"
                        stroke="#ffb8da"
                        strokeWidth="1"
                        opacity="0.4"
                      />
                      <circle cx="90" cy="8" r="2.6" fill="#ffe8b8" />
                      <circle cx="172" cy="90" r="2.2" fill="#ffd6e8" />
                      <circle cx="90" cy="172" r="2.6" fill="#ffe8b8" />
                      <circle cx="8" cy="90" r="2.2" fill="#c7e6ff" />
                    </motion.svg>

                    {/* Self-drawing golden constellation heart */}
                    <svg viewBox="0 0 100 100" className="relative z-10 h-14 w-14 sm:h-21 sm:w-21" fill="none">
                      <motion.path
                        d="M50 82 C50 82 14 58 14 35 C14 22 24 14 35 14 C42 14 47 18 50 23 C53 18 58 14 65 14 C76 14 86 22 86 35 C86 58 50 82 50 82 Z"
                        stroke="#ffe8b3"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="rgba(255, 198, 227, 0.16)"
                        initial={{ pathLength: 0, opacity: 0.2 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.6, ease: 'easeInOut' }}
                      />
                      <circle cx="50" cy="82" r="2.8" fill="#ffffff" />
                      <circle cx="14" cy="35" r="2.5" fill="#ffd6e8" />
                      <circle cx="86" cy="35" r="2.5" fill="#ffd6e8" />
                      <circle cx="50" cy="23" r="2.5" fill="#ffe8b3" />
                    </svg>
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="font-hand mt-2 text-xl font-bold text-[#ffd6e8] sm:text-3xl"
                  >
                    ✦ constelación completa ✦
                  </motion.p>

                  <motion.h3
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    className="font-display mt-1 max-w-md text-xl leading-snug font-bold text-white sm:text-3xl"
                  >
                    El cielo entero lleva tu nombre, {recipientName}
                  </motion.h3>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                    className="mt-2 max-w-sm text-xs leading-relaxed text-[#f5e7ff]/90 sm:text-sm"
                  >
                    Encendiste cada una de mis razones favoritas para amarte. Cada vez que mires la noche, recuerda que alguien aquí brilla por ti.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5 sm:gap-3"
                  >
                    <button
                      type="button"
                      onClick={replayCelestialShow}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#ffe2a8]/60 bg-white/15 px-3.5 py-2 text-xs font-bold text-[#ffe8ba] backdrop-blur-xs transition hover:bg-white/25 sm:px-4"
                    >
                      <Music2 className="h-3.5 w-3.5" />
                      <span>Repetir lluvia estelar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playSoftPop();
                        setShowCelestialFinale(false);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-xs font-bold text-[#3a223d] transition hover:bg-[#ffd6e8] sm:px-4"
                    >
                      <span>Seguir tocando estrellas</span>
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 z-20 flex items-center justify-between text-[11px] font-semibold text-white/80">
              <span>✦ toca cada estrella</span>
              {allDiscovered && !showCelestialFinale ? (
                <button
                  type="button"
                  onClick={replayCelestialShow}
                  className="pointer-events-auto inline-flex cursor-pointer items-center gap-1 text-[#ffe8ba] underline underline-offset-2"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Ver cielo completo</span>
                </button>
              ) : (
                <span>♪ pentatónica mágica</span>
              )}
            </div>
          </div>

          {/* Active Reason Reveal Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="glass-pastel relative overflow-hidden rounded-[2rem] p-6 text-left sm:p-8"
              >
                <div
                  className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white text-2xl shadow-sm sm:h-16 sm:w-16 sm:text-3xl"
                  style={{ backgroundColor: selected.color }}
                >
                  {selected.emoji}
                </div>

                <h3 className="font-display text-2xl font-bold text-[#3a223d] sm:text-3xl">
                  {selected.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed font-medium text-[#5a3b61] sm:text-base">
                  {selected.text}
                </p>

                <div className="mt-6 flex items-center gap-2 border-t border-[#eedbf6] pt-4 font-hand text-xl font-bold text-[#d84b86]">
                  <Heart className="h-4 w-4 fill-[#ff8ec0] text-[#d84b86]" />
                  <span>una de mil razones más</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

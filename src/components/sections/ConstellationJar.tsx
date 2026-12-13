import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { loveConfig, type LoveReason } from '../../data/loveConfig';
import { useSound } from '../../hooks/useSound';

export function ConstellationJar() {
  const [selected, setSelected] = useState<LoveReason>(loveConfig.reasons[0]);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>([
    loveConfig.reasons[0].id,
  ]);
  const { playSparkleChime, playFinaleHarp } = useSound();

  const allDiscovered = discoveredIds.length === loveConfig.reasons.length;

  const handleSelectReason = (reason: LoveReason, idx: number) => {
    setSelected(reason);
    const isNew = !discoveredIds.includes(reason.id);
    if (isNew) {
      const next = [...discoveredIds, reason.id];
      setDiscoveredIds(next);
      if (next.length === loveConfig.reasons.length) {
        playFinaleHarp();
        return;
      }
    }
    playSparkleChime(idx);
  };

  return (
    <section id="constelacion" className="relative px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Editorial Header (NO pill badges) */}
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
          <div className="relative h-[360px] overflow-hidden rounded-[2rem] border-4 border-white/95 bg-gradient-to-br from-[#2d2147] via-[#4a3269] to-[#7c4d84] shadow-[0_30px_70px_-24px_rgba(74,50,105,0.58)] sm:h-[440px] sm:rounded-[2.5rem] lg:col-span-7">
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
              className="pointer-events-none absolute top-1/2 left-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d5b8ff]/25 blur-3xl"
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
                    stroke={lit ? '#ffd6e8' : 'rgba(255,255,255,0.18)'}
                    strokeWidth={lit ? 0.55 : 0.35}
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

            <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 flex items-center justify-between text-[11px] font-semibold text-white/80">
              <span>✦ toca cada estrella</span>
              <span>♪ pentatónica mágica</span>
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

            <AnimatePresence>
              {allDiscovered && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="mt-4 rounded-3xl border-2 border-[#ffe29e] bg-gradient-to-r from-[#fff5cf] via-[#ffe2ef] to-[#eadbff] p-4 text-center shadow-md"
                >
                  <p className="font-hand text-2xl font-bold text-[#3a223d]">
                    ✨ ¡Encendiste toda nuestra constelación! ✨
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#5c3b63]">
                    Premio desbloqueado: me debes un abrazo extra largo en cuanto nos veamos 💗
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Disc3, Pause, Play, Volume2, VolumeX, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { loveConfig } from '../../data/loveConfig';
import { useSound } from '../../hooks/useSound';

/**
 * Responsive Vinyl/Cassette Player:
 * - On desktop: sleek mini-player dock with expandable volume
 * - On mobile (<640px): starts as a compact spinning vinyl orb so it NEVER covers reading content,
 *   and opens neatly on tap.
 */
export function FloatingCassettePlayer() {
  const {
    isPlaying,
    isMuted,
    volume,
    mode,
    activeTrackTitle,
    activeTrackArtist,
    togglePlay,
    toggleMute,
    setVolume,
    playSoftPop,
  } = useSound();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [volumeOpen, setVolumeOpen] = useState(false);

  const trackTitle =
    activeTrackTitle ??
    (mode === 'custom'
      ? loveConfig.audio.customTrackTitle
      : loveConfig.audio.synthTrackTitle);
  const trackArtist =
    activeTrackArtist ??
    (mode === 'custom'
      ? loveConfig.audio.customTrackArtist
      : loveConfig.audio.synthTrackArtist);

  return (
    <motion.aside
      initial={{ opacity: 0, y: 36, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.35, type: 'spring', stiffness: 220, damping: 22 }}
      aria-label="Reproductor musical"
      className="fixed right-3.5 bottom-3.5 z-40 sm:right-6 sm:bottom-6"
    >
      {/* Mobile Compact Orb Trigger (hidden on sm+) */}
      {!mobileOpen && (
        <button
          type="button"
          onClick={() => {
            playSoftPop();
            setMobileOpen(true);
          }}
          aria-label="Abrir reproductor musical"
          className="glass-pastel flex h-13 w-13 cursor-pointer items-center justify-center rounded-full shadow-[0_14px_30px_-8px_rgba(164,95,161,0.5)] sm:hidden"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ffb7d5] via-[#d7bfff] to-[#bfe2ff]">
            <Disc3
              className={`h-6 w-6 text-white drop-shadow ${
                isPlaying && !isMuted ? 'animate-spin-slow' : ''
              }`}
            />
          </span>
        </button>
      )}

      {/* Full Dock (Always visible sm+, toggled on mobile) */}
      <div className={`${mobileOpen ? 'block' : 'hidden'} sm:block`}>
        <div className="glass-pastel flex flex-col gap-2.5 rounded-3xl p-2.5 pr-3.5 shadow-[0_18px_40px_-14px_rgba(164,95,161,0.42)]">
          <div className="flex items-center gap-3">
            {/* Spinning pastel vinyl disc */}
            <button
              type="button"
              onClick={() => {
                playSoftPop();
                togglePlay();
              }}
              aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
              className="group relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-gradient-to-br from-[#ffb7d5] via-[#d7bfff] to-[#bfe2ff] text-[#3a223d] shadow-inner transition-transform active:scale-95 sm:h-12 sm:w-12"
            >
              <Disc3
                className={`h-7 w-7 text-white drop-shadow ${
                  isPlaying && !isMuted ? 'animate-spin-slow' : ''
                }`}
              />
              <span className="absolute inset-0 flex items-center justify-center rounded-2xl bg-[#3a223d]/0 transition-colors group-hover:bg-[#3a223d]/18">
                {isPlaying ? (
                  <Pause className="h-4 w-4 fill-white text-white opacity-0 transition-opacity group-hover:opacity-100" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4 fill-white text-white opacity-90" />
                )}
              </span>
            </button>

            {/* Track Info & Equalizer */}
            <div className="min-w-0 max-w-[132px] sm:max-w-[175px]">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-xs font-bold text-[#3a223d]">
                  {trackTitle}
                </span>
                <div className="flex h-3 items-end gap-0.5" aria-hidden="true">
                  {[0, 1, 2].map((bar) => (
                    <motion.span
                      key={bar}
                      animate={
                        isPlaying && !isMuted
                          ? { height: ['35%', '100%', '45%', '90%', '35%'] }
                          : { height: '25%' }
                      }
                      transition={{
                        duration: 0.9 + bar * 0.2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      className="w-0.5 rounded-full bg-[#d84b86]"
                    />
                  ))}
                </div>
              </div>
              <p className="truncate font-hand text-sm leading-tight text-[#64456c]">
                {trackArtist}
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  playSoftPop();
                  toggleMute();
                }}
                aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/80 text-[#5c3b63] transition hover:bg-[#ffd6e8]/70 active:scale-90"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  playSoftPop();
                  setVolumeOpen((prev) => !prev);
                }}
                aria-label="Ajustar volumen"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/80 text-[#5c3b63] transition hover:bg-[#e4d5ff]/70 active:scale-90"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playSoftPop();
                  setMobileOpen(false);
                }}
                aria-label="Minimizar reproductor"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/80 text-[#5c3b63] sm:hidden"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {volumeOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex items-center gap-2.5 border-t border-[#e4d5ff]/60 px-1 pt-2 pb-0.5">
                  <span className="text-[11px] font-semibold text-[#64456c]">
                    Vol
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    aria-label="Volumen de la música"
                    className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[#ffd6e8] accent-[#d84b86]"
                  />
                  <span className="w-7 text-right text-[11px] font-bold text-[#3a223d]">
                    {Math.round((isMuted ? 0 : volume) * 100)}%
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}

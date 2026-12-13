import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { loveConfig, type VinylTrack } from '../../data/loveConfig';
import { WashiTape } from '../ui/WashiTape';
import { useSound } from '../../hooks/useSound';

/**
 * ============================================================================
 *  MÓDULO OPCIONAL PARA PAREJAS MELÓMANAS (Tocadiscos de Vinilo Interactivo)
 *  - Al llegar a esta sección, inicia automáticamente la Pista 01 con crossfade
 *    desde la canción principal (Apocalypse).
 *  - Al acercarse el final de cada fragmento (~1.5s antes), hace crossfade
 *    continuo a la siguiente pista de la lista (01 → 02 → 03 → 04 → 05 → 01).
 *  - Al salir de esta sección, devuelve automáticamente la canción principal
 *    justo en el segundo donde se quedó.
 *  - Para desactivarlo en otras parejas, solo comenta `<VinylMixtapeDedication />`
 *    en `src/App.tsx`.
 * ============================================================================
 */
export function VinylMixtapeDedication() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inViewRef = useRef(false);
  const userStoppedRef = useRef(false);
  const prefetchedUrlsRef = useRef(new Set<string>());

  const {
    isUnlocked,
    isPlaying,
    isMuted,
    hasCustomTrack,
    activeVinylTrackId,
    playVinylTrack,
    returnToMainBackground,
    togglePlay,
  } = useSound();

  const tracks = loveConfig.melomanoVinyl.tracks;
  const [selectedTrack, setSelectedTrack] = useState<VinylTrack>(tracks[0]);

  const isVinylActive = activeVinylTrackId !== null;
  const isSpinning =
    isPlaying && !isMuted && activeVinylTrackId === selectedTrack.id;

  // Quietly warm up the next track's audio buffer so crossfade has zero buffering stutter
  const prefetchTrack = useCallback((track: VinylTrack) => {
    if (!track.audioUrl || prefetchedUrlsRef.current.has(track.audioUrl)) return;
    prefetchedUrlsRef.current.add(track.audioUrl);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'audio';
    link.href = track.audioUrl;
    document.head.appendChild(link);
  }, []);

  const playTrackByIndex = useCallback(
    (index: number) => {
      const normalized = ((index % tracks.length) + tracks.length) % tracks.length;
      const track = tracks[normalized];
      const nextIndex = (normalized + 1) % tracks.length;

      setSelectedTrack(track);
      prefetchTrack(tracks[nextIndex]);

      void playVinylTrack({
        id: track.id,
        audioUrl: track.audioUrl,
        fallbackMood: track.moodId,
        title: track.title,
        artist: track.artist,
        crossfadeMs: 1300,
        onTrackAboutToEnd: () => {
          // Only chain into the next vinyl track while the user is still enjoying this section
          if (inViewRef.current && !userStoppedRef.current) {
            playTrackByIndex(nextIndex);
          } else {
            void returnToMainBackground(1150);
          }
        },
      });
    },
    [playVinylTrack, prefetchTrack, returnToMainBackground, tracks]
  );

  // Auto-start Track 01 when scrolling INTO the Vinyl section, and crossfade back to Apocalypse when leaving
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const ratio = entry.intersectionRatio;

        if (entry.isIntersecting && ratio >= 0.28) {
          inViewRef.current = true;
          if (
            isUnlocked &&
            isPlaying &&
            !isMuted &&
            !userStoppedRef.current &&
            activeVinylTrackId === null
          ) {
            playTrackByIndex(0);
          }
        } else if (!entry.isIntersecting) {
          inViewRef.current = false;
          userStoppedRef.current = false;
          if (activeVinylTrackId !== null) {
            void returnToMainBackground(1150);
          }
        }
      },
      { threshold: [0, 0.28] }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [
    activeVinylTrackId,
    isMuted,
    isPlaying,
    isUnlocked,
    playTrackByIndex,
    returnToMainBackground,
  ]);

  const handleTrackClick = (index: number) => {
    userStoppedRef.current = false;
    playTrackByIndex(index);
  };

  const handleTurntableToggle = () => {
    const idx = tracks.findIndex((t) => t.id === selectedTrack.id);
    if (activeVinylTrackId !== selectedTrack.id) {
      userStoppedRef.current = false;
      playTrackByIndex(idx >= 0 ? idx : 0);
    } else if (isPlaying) {
      userStoppedRef.current = true;
      if (hasCustomTrack) {
        void returnToMainBackground(950);
      } else {
        togglePlay();
      }
    } else {
      userStoppedRef.current = false;
      togglePlay();
    }
  };

  const { melomanoVinyl } = loveConfig;

  return (
    <section
      ref={sectionRef}
      id="vinilo-melomano"
      className="relative overflow-x-clip px-4 py-22 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 text-[#d84b86]">
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
            <span className="font-hand text-2xl font-bold sm:text-3xl">
              {melomanoVinyl.eyebrow}
            </span>
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
          </div>

          <h2 className="font-display mt-3 text-4xl leading-tight font-bold text-[#3a223d] sm:text-5xl">
            {melomanoVinyl.title}{' '}
            <span className="font-normal italic text-[#a36bf5]">
              {melomanoVinyl.titleItalic}
            </span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed font-medium text-[#5c3b63] sm:text-base">
            {melomanoVinyl.intro}
          </p>
        </div>

        {/* Main Turntable + 5-Track Selector & Translated Lyrics Booklet */}
        <div className="glass-pastel relative mt-12 rounded-[2.5rem] p-5 shadow-[0_32px_70px_-24px_rgba(147,82,148,0.4)] sm:p-9 lg:p-11">
          <WashiTape
            color="lavender"
            className="absolute -top-3.5 left-12 -rotate-4"
          />
          <WashiTape
            color="pink"
            className="absolute -top-3.5 right-12 rotate-4"
          />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT: Interactive Pastel Vinyl Turntable */}
            <div className="flex flex-col items-center lg:col-span-5">
              <div className="relative flex h-[280px] w-[280px] items-center justify-center rounded-[2rem] border-2 border-white bg-gradient-to-br from-[#fff5fa] via-[#f6ecff] to-[#eaf6ff] p-5 shadow-inner sm:h-[332px] sm:w-[332px]">
                <span className="absolute top-3.5 left-3.5 h-2 w-2 rounded-full bg-[#e3c7ec]" />
                <span className="absolute top-3.5 right-3.5 h-2 w-2 rounded-full bg-[#e3c7ec]" />
                <span className="absolute bottom-3.5 left-3.5 h-2 w-2 rounded-full bg-[#e3c7ec]" />
                <span className="absolute right-3.5 bottom-3.5 h-2 w-2 rounded-full bg-[#e3c7ec]" />

                {/* Spinning Iridescent Pastel-Plum Vinyl Disc */}
                <button
                  type="button"
                  onClick={handleTurntableToggle}
                  aria-label={isSpinning ? 'Pausar vinilo' : 'Reproducir pista'}
                  className="group relative h-[228px] w-[228px] cursor-pointer rounded-full focus:outline-none sm:h-[270px] sm:w-[270px]"
                >
                  <div
                    className={`relative h-full w-full rounded-full shadow-[0_18px_38px_-12px_rgba(58,34,61,0.5)] ${
                      isSpinning ? 'animate-spin-slow' : ''
                    }`}
                    style={{
                      background:
                        'radial-gradient(circle at 50% 50%, #3a223d 0%, #2a1830 22%, #3d2445 23%, #28162e 38%, #41274a 39%, #26142b 56%, #3f2648 57%, #221227 78%, #36203d 92%, #1d0e22 100%)',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full opacity-35"
                      style={{
                        background: `conic-gradient(from 40deg, transparent 0deg, ${selectedTrack.vinylAccent} 45deg, transparent 105deg, transparent 180deg, #d7bfff 230deg, transparent 295deg)`,
                      }}
                    />

                    {/* Custom Center Record Label featuring actual album art */}
                    <div
                      className="absolute top-1/2 left-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-hidden rounded-full border-2 border-white/90 shadow-inner sm:h-28 sm:w-28"
                      style={{ backgroundColor: selectedTrack.vinylAccent }}
                    >
                      <img
                        src={selectedTrack.coverImage}
                        alt={selectedTrack.title}
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute h-4 w-4 rounded-full border-2 border-white bg-[#2c1931] shadow-sm" />
                    </div>
                  </div>

                  {/* Hover play/pause indicator */}
                  <span className="pointer-events-none absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#3a223d]/75 text-white opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
                    {isSpinning ? (
                      <Pause className="h-4 w-4 fill-white" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-white" />
                    )}
                  </span>
                </button>

                {/* Animated Turntable Tonearm pivoted on its brass base */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: isSpinning ? 24 : 2 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  style={{ transformOrigin: '52px 18px' }}
                  className="pointer-events-none absolute top-5 right-5 z-20"
                >
                  <svg width="70" height="170" viewBox="0 0 70 170" fill="none">
                    <circle cx="52" cy="18" r="13" fill="#ffffff" stroke="#d8b8e8" strokeWidth="3" />
                    <circle cx="52" cy="18" r="5" fill="#d84b86" />
                    <path
                      d="M52 24 L48 118 L24 148"
                      stroke="#7a5887"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="11"
                      y="141"
                      width="17"
                      height="24"
                      rx="4"
                      transform="rotate(34 11 141)"
                      fill="#f072a8"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                  </svg>
                </motion.div>

                <span className="absolute bottom-3 left-5 font-mono text-[10px] font-bold tracking-widest text-[#8e6a99]">
                  {isSpinning ? '● SONANDO' : '○ TOCA UNA PISTA'}
                </span>
              </div>

              <p className="font-hand mt-3 text-center text-xl font-bold text-[#7c5587]">
                las 5 canciones se enlazan solitas con crossfade ♪
              </p>

              {hasCustomTrack && isVinylActive && (
                <button
                  type="button"
                  onClick={() => {
                    userStoppedRef.current = true;
                    void returnToMainBackground(1050);
                  }}
                  className="mt-2.5 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/85 px-4 py-1.5 text-xs font-bold text-[#d84b86] shadow-xs transition hover:bg-[#ffd6e8]/80"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Volver a “{loveConfig.audio.customTrackTitle}”</span>
                </button>
              )}
            </div>

            {/* RIGHT: 5-Song Tracklist + Translated Spanish Lyrics & Liner Notes */}
            <div className="flex flex-col gap-5 lg:col-span-7">
              <div className="space-y-2">
                {tracks.map((track, idx) => {
                  const active = selectedTrack.id === track.id;
                  const playingThis =
                    activeVinylTrackId === track.id && isPlaying && !isMuted;

                  return (
                    <motion.button
                      key={track.id}
                      type="button"
                      onClick={() => handleTrackClick(idx)}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.99 }}
                      className={`flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3 text-left transition ${
                        active
                          ? 'border-white bg-white shadow-[0_14px_32px_-16px_rgba(173,96,162,0.5)]'
                          : 'border-white/70 bg-white/55 hover:bg-white/85'
                      }`}
                    >
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/90 shadow-sm">
                        <img
                          src={track.coverImage}
                          alt={`Portada de ${track.title}`}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        {playingThis && (
                          <span className="absolute inset-0 flex items-center justify-center bg-[#2c1733]/45">
                            <span className="flex h-4 items-end gap-0.5">
                              {[0, 1, 2].map((b) => (
                                <motion.span
                                  key={b}
                                  animate={{ height: ['30%', '100%', '40%'] }}
                                  transition={{
                                    duration: 0.75 + b * 0.16,
                                    repeat: Infinity,
                                  }}
                                  className="w-1 rounded-full bg-white"
                                />
                              ))}
                            </span>
                          </span>
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <p className="truncate font-display text-base font-bold text-[#3a223d]">
                            {track.title}
                          </p>
                          <span className="text-xs font-semibold text-[#9b5de5]">
                            — {track.artist}
                          </span>
                        </div>
                        <p className="truncate text-xs font-medium text-[#64456c]">
                          {track.subtitle}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Lyrics & Liner Notes Booklet Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedTrack.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                  className="notebook-paper rounded-3xl border-2 border-white p-5 text-left shadow-sm sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ecd8f5] pb-2">
                    <span className="font-hand text-xl font-bold text-[#d84b86]">
                      {selectedTrack.title} · {selectedTrack.artist}
                    </span>
                    <span className="font-mono text-[10px] font-bold tracking-wider text-[#8a6596] uppercase">
                      pista {selectedTrack.number}
                    </span>
                  </div>

                  <blockquote className="font-display mt-3.5 text-base leading-relaxed font-medium italic text-[#3a223d] sm:text-lg">
                    “{selectedTrack.lyricsQuote}”
                  </blockquote>

                  <p className="mt-3 font-hand text-2xl leading-snug font-semibold text-[#7b4c8c]">
                    — {selectedTrack.linerNote}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

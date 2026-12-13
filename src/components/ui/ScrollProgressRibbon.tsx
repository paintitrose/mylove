import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Heart, Sparkles, X } from 'lucide-react';
import { useSound } from '../../hooks/useSound';

interface SectionDescriptor {
  id: string;
  label: string;
}

const SECTION_REGISTRY: SectionDescriptor[] = [
  { id: 'inicio', label: 'Inicio ✦' },
  { id: 'misma-luna', label: 'Tú & Yo' },
  { id: 'nuestra-historia', label: 'Scrapbook' },
  { id: 'vinilo-melomano', label: 'Vinilo Lado A' },
  { id: 'el-reencuentro', label: 'Nuestros Planes' },
  { id: 'polaroids', label: 'Polaroids' },
  { id: 'constelacion', label: 'Constelación' },
  { id: 'sobrecitos', label: 'Sobrecitos' },
  { id: 'para-siempre', label: 'Para Siempre' },
];

interface ScrollProgressRibbonProps {
  recipientName: string;
}

/**
 * Top Scroll Progress Ribbon synced directly to actual DOM section positions
 * (not hardcoded percentages), so chapter titles stay 100% accurate on mobile,
 * tablet, desktop, and even if optional sections are commented out.
 */
export function ScrollProgressRibbon({ recipientName }: ScrollProgressRibbonProps) {
  const [progress, setProgress] = useState(0);
  const [activeLabel, setActiveLabel] = useState(SECTION_REGISTRY[0].label);
  const [completedOnce, setCompletedOnce] = useState(false);
  const [showSecretModal, setShowSecretModal] = useState(false);
  const chimeFiredRef = useRef(false);
  const rafPendingRef = useRef(false);
  const { playFinaleHarp, playSoftPop } = useSound();

  useEffect(() => {
    const updateFromDom = () => {
      rafPendingRef.current = false;

      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const nextProgress = Math.min(1, Math.max(0, window.scrollY / max));
      setProgress(nextProgress);

      // Determine the real visible section using a reading line at 38% of the viewport
      const readingLine = window.innerHeight * 0.38;
      let resolvedLabel = SECTION_REGISTRY[0].label;

      for (const sec of SECTION_REGISTRY) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= readingLine) {
          resolvedLabel = sec.label;
        }
      }

      if (nextProgress >= 0.985) {
        resolvedLabel = SECTION_REGISTRY[SECTION_REGISTRY.length - 1].label;
        if (!chimeFiredRef.current) {
          chimeFiredRef.current = true;
          setCompletedOnce(true);
          playFinaleHarp();
        }
      }

      setActiveLabel(resolvedLabel);
    };

    const onScrollOrResize = () => {
      if (rafPendingRef.current) return;
      rafPendingRef.current = true;
      requestAnimationFrame(updateFromDom);
    };

    updateFromDom();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [playFinaleHarp]);

  const percent = Math.round(progress * 100);
  const isComplete = percent >= 99 || completedOnce;

  return (
    <>
      <div className="pointer-events-none fixed top-3 right-0 left-0 z-40 flex justify-center px-3 sm:top-3.5">
        <motion.div
          layout
          className={`pointer-events-auto flex items-center gap-2.5 rounded-full px-3.5 py-1.5 shadow-sm transition-colors sm:gap-3 sm:px-4 sm:py-2 ${
            isComplete
              ? 'border-2 border-[#ffe29e] bg-gradient-to-r from-[#fff5cf]/95 via-[#ffe3f0]/95 to-[#eadbff]/95 shadow-[0_12px_30px_-10px_rgba(216,75,134,0.48)] backdrop-blur-md'
              : 'glass-pastel'
          }`}
        >
          <span className="font-hand text-base font-bold text-[#d84b86] sm:text-lg">
            {isComplete ? '¡Llegaste al final!' : activeLabel}
          </span>

          <div className="relative h-2 w-20 overflow-visible rounded-full bg-[#ffd6e8]/70 sm:w-40">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#ff9ec7] via-[#c7a6ff] to-[#98d5ff] transition-[width] duration-150"
              style={{ width: `${progress * 100}%` }}
            />
            <div
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-150"
              style={{ left: `${progress * 100}%` }}
            >
              <Heart
                className={`h-3.5 w-3.5 fill-[#d84b86] text-white drop-shadow ${
                  isComplete ? 'animate-heartbeat' : ''
                }`}
              />
            </div>
          </div>

          {isComplete ? (
            <motion.button
              type="button"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                playFinaleHarp();
                setShowSecretModal(true);
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#d84b86] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs transition hover:bg-[#c13c75]"
            >
              <Gift className="h-3 w-3" />
              <span>100% ✦ Regalo</span>
            </motion.button>
          ) : (
            <span className="text-[11px] font-bold tabular-nums text-[#64456c]">
              {percent}%
            </span>
          )}
        </motion.div>
      </div>

      {/* 100% Secret Reward Modal with Bespoke Vector Crest */}
      <AnimatePresence>
        {showSecretModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playSoftPop();
              setShowSecretModal(false);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2f1a36]/50 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ type: 'spring', stiffness: 250, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="hundred-secret-title"
              className="golden-ticket relative w-full max-w-md rounded-[2rem] p-7 text-center sm:p-9"
            >
              <button
                type="button"
                onClick={() => {
                  playSoftPop();
                  setShowSecretModal(false);
                }}
                aria-label="Cerrar regalo secreto"
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#5c3b63] shadow-xs transition hover:bg-[#ffd6e8]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto flex h-24 w-24 items-center justify-center">
                <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-sm">
                  <defs>
                    <linearGradient id="crestRing" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff9ec7" />
                      <stop offset="50%" stopColor="#d1b3ff" />
                      <stop offset="100%" stopColor="#ffd98a" />
                    </linearGradient>
                    <linearGradient id="crestCenter" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ff82b8" />
                      <stop offset="100%" stopColor="#d84b86" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M36 68 L28 94 L42 86 L48 95 L50 70 Z"
                    fill="#ffc0de"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <path
                    d="M64 68 L72 94 L58 86 L52 95 L50 70 Z"
                    fill="#dfd0ff"
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <circle
                    cx="50"
                    cy="44"
                    r="34"
                    fill="#ffffff"
                    stroke="url(#crestRing)"
                    strokeWidth="4"
                  />
                  <circle
                    cx="50"
                    cy="44"
                    r="27"
                    fill="#fff7fb"
                    stroke="#f6c7df"
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                  <circle cx="50" cy="44" r="19" fill="url(#crestCenter)" />
                  <path
                    d="M50 53.5 C50 53.5 39.5 46.8 39.5 40.5 C39.5 36.8 42.4 34.4 45.6 34.4 C47.7 34.4 49.2 35.6 50 37.1 C50.8 35.6 52.3 34.4 54.4 34.4 C57.6 34.4 60.5 36.8 60.5 40.5 C60.5 46.8 50 53.5 50 53.5 Z"
                    fill="#ffffff"
                  />
                  <path
                    d="M21 20 L23 25 L28 27 L23 29 L21 34 L19 29 L14 27 L19 25 Z"
                    fill="#ffd36e"
                  />
                  <path
                    d="M80 18 L81.6 22 L85.5 23.5 L81.6 25 L80 29 L78.4 25 L74.5 23.5 L78.4 22 Z"
                    fill="#ffd36e"
                  />
                </svg>
              </div>

              <p className="font-hand mt-2 text-2xl font-bold text-[#d84b86]">
                ✦ 100% recorrido de principio a fin ✦
              </p>

              <h3
                id="hundred-secret-title"
                className="font-display mt-1.5 text-2xl font-bold text-[#3a223d] sm:text-3xl"
              >
                Posdata secreta para {recipientName}
              </h3>

              <p className="mt-4 text-sm leading-relaxed font-medium text-[#523359] sm:text-base">
                Si llegaste hasta el 100% leyendo cada rinconcito, significa que te tomaste el tiempo de sentir cada detalle que preparé para ti. Solo quería agregar una cosita más:
              </p>

              <p className="font-hand mt-4 rounded-2xl bg-white/80 px-4 py-3 text-2xl font-bold text-[#3a223d]">
                “Te elegiría a ti en esta vida, en la siguiente y en cada cielo que nos toque mirar.”
              </p>

              <div className="mt-6 flex items-center justify-center gap-1.5 text-xs font-bold text-[#a45ac7]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Gracias por existir, mi amor</span>
                <Sparkles className="h-3.5 w-3.5" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

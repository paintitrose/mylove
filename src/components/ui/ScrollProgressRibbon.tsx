import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Heart, Sparkles, X } from 'lucide-react';
import { useSound } from '../../hooks/useSound';

const CHAPTER_LABELS = [
  { threshold: 0, label: 'Inicio ✦' },
  { threshold: 0.13, label: 'Misma Luna' },
  { threshold: 0.3, label: 'Scrapbook' },
  { threshold: 0.49, label: 'El Reencuentro' },
  { threshold: 0.64, label: 'Planes Juntos' },
  { threshold: 0.77, label: 'Constelación' },
  { threshold: 0.87, label: 'Sobrecitos' },
  { threshold: 0.95, label: 'Para Siempre' },
];

interface ScrollProgressRibbonProps {
  recipientName: string;
}

export function ScrollProgressRibbon({ recipientName }: ScrollProgressRibbonProps) {
  const [progress, setProgress] = useState(0);
  const [completedOnce, setCompletedOnce] = useState(false);
  const [showSecretModal, setShowSecretModal] = useState(false);
  const chimeFiredRef = useRef(false);
  const { playFinaleHarp, playSoftPop } = useSound();

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const next = Math.min(1, Math.max(0, window.scrollY / max));
      setProgress(next);

      if (next >= 0.985 && !chimeFiredRef.current) {
        chimeFiredRef.current = true;
        setCompletedOnce(true);
        playFinaleHarp();
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [playFinaleHarp]);

  const percent = Math.round(progress * 100);
  const isComplete = percent >= 99 || completedOnce;

  const currentChapter =
    [...CHAPTER_LABELS].reverse().find((c) => progress >= c.threshold)?.label ??
    CHAPTER_LABELS[0].label;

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
            {isComplete ? '¡Llegaste al final!' : currentChapter}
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

      {/* 100% Secret Reward Modal */}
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

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/90 text-3xl shadow-sm">
                🌙💌
              </div>

              <p className="font-hand mt-4 text-2xl font-bold text-[#d84b86]">
                ✦ 100% recorrido de principio a fin ✦
              </p>

              <h3
                id="hundred-secret-title"
                className="font-display mt-2 text-2xl font-bold text-[#3a223d] sm:text-3xl"
              >
                Posdata secreta para {recipientName}
              </h3>

              <p className="mt-4 text-sm leading-relaxed font-medium text-[#523359] sm:text-base">
                Si llegaste hasta el 100% leyendo cada rinconcito, significa que te tomaste el tiempo de sentir cada detalle que preparé para ti. Solo quería agregar una cosita más:
              </p>

              <p className="font-hand mt-4 rounded-2xl bg-white/75 px-4 py-3 text-2xl font-bold text-[#3a223d]">
                “Te elegiría a ti en esta vida, en la siguiente y con cualquier distancia de por medio.”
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

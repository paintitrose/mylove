import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { loveConfig, type OpenWhenLetter } from '../../data/loveConfig';
import { WashiTape } from '../ui/WashiTape';
import { EnvelopeSealArt } from '../ui/EnvelopeSealArt';
import { useSound } from '../../hooks/useSound';

interface OpenWhenEnvelopesProps {
  senderSignature: string;
}

export function OpenWhenEnvelopes({ senderSignature }: OpenWhenEnvelopesProps) {
  const [activeLetter, setActiveLetter] = useState<OpenWhenLetter | null>(null);
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const { playWaxSealPop, playSoftPop } = useSound();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveLetter(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openLetter = (letter: OpenWhenLetter) => {
    playWaxSealPop();
    setActiveLetter(letter);
    if (!openedIds.includes(letter.id)) {
      setOpenedIds((prev) => [...prev, letter.id]);
    }
  };

  return (
    <section id="sobrecitos" className="relative px-4 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 text-[#d84b86]">
            <span className="font-display text-2xl italic opacity-75">VI.</span>
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
            <span className="font-hand text-2xl font-bold sm:text-3xl">
              cartitas para guardar contigo
            </span>
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
          </div>

          <h2 className="font-display mt-3 text-4xl font-bold text-[#3a223d] sm:text-5xl">
            Sobrecitos{' '}
            <span className="font-normal italic text-[#d84b86]">
              “Ábreme cuando…”
            </span>
          </h2>

          <p className="mt-3 text-sm font-medium text-[#5c3b63] sm:text-base">
            Vuelve aquí cada vez que quieras un apapacho rápido sin importar la hora. Cada sello guarda una cartita distinta.
          </p>
        </div>

        {/* 6 Envelopes Grid with unique bespoke wax-seal emblems */}
        <div className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loveConfig.openWhenLetters.map((letter, idx) => {
            const wasOpened = openedIds.includes(letter.id);
            return (
              <motion.button
                key={letter.id}
                type="button"
                onClick={() => openLetter(letter)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06, duration: 0.55 }}
                whileHover={{ y: -6, scale: 1.015 }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-white/95 bg-white/88 p-6 text-left shadow-[0_22px_50px_-20px_rgba(155,89,153,0.34)] backdrop-blur-md transition-shadow hover:shadow-[0_30px_60px_-20px_rgba(155,89,153,0.48)] focus:outline-none"
              >
                {/* Pastel Envelope Flap Accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-18 origin-top opacity-88 transition-transform duration-500 group-hover:scale-y-110"
                  style={{
                    backgroundColor: letter.envelopeTint,
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                />

                {/* Artisan Embossed Wax Seal Medallion + Handwritten mood note */}
                <div className="relative z-10 mt-5 flex items-center justify-between gap-2">
                  <span className="font-hand text-lg font-bold text-[#7c5587]">
                    ✦ {letter.moodNote}
                  </span>

                  <div
                    className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-full border-[3px] border-white text-white shadow-[0_8px_20px_-6px_rgba(58,34,61,0.4)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-10"
                    style={{
                      backgroundColor: letter.sealColor,
                      boxShadow: `inset 0 0 0 3px rgba(255,255,255,0.28), 0 8px 18px -6px ${letter.sealColor}99`,
                    }}
                  >
                    <EnvelopeSealArt
                      variant={letter.sealVariant}
                      className="h-6 w-6 text-white"
                    />
                  </div>
                </div>

                {/* Envelope Title */}
                <div className="relative z-10 mt-4">
                  <h3 className="font-display text-xl leading-snug font-bold text-[#3a223d] sm:text-2xl">
                    {letter.label}
                  </h3>
                  <div className="mt-4 flex items-center justify-between border-t border-[#f2e2f8] pt-3">
                    <span className="font-hand text-lg font-bold text-[#d84b86]">
                      {wasOpened ? 'Releer sobrecito ✦' : 'Toca el sello para abrir'}
                    </span>
                    <EnvelopeSealArt
                      variant={letter.sealVariant}
                      className="h-4 w-4 text-[#b387c2]"
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Stationery Letter Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playSoftPop();
              setActiveLetter(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2f1a36]/45 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.92, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 24, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="letter-modal-title"
              className="notebook-paper relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-[2rem] border-4 border-white p-6 text-left shadow-[0_36px_80px_-18px_rgba(47,26,54,0.55)] sm:p-10"
            >
              <WashiTape
                color="pink"
                className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-1"
              />

              <button
                type="button"
                onClick={() => {
                  playSoftPop();
                  setActiveLetter(null);
                }}
                aria-label="Cerrar carta"
                className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#5c3b63] shadow-sm transition hover:bg-[#ffd6e8] active:scale-90"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2.5 pr-10">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white shadow-xs"
                  style={{ backgroundColor: activeLetter.sealColor }}
                >
                  <EnvelopeSealArt
                    variant={activeLetter.sealVariant}
                    className="h-4 w-4"
                  />
                </span>
                <p className="font-hand text-xl font-bold text-[#8d5cd6]">
                  {activeLetter.label}
                </p>
              </div>

              <h3
                id="letter-modal-title"
                className="font-hand mt-2 text-4xl font-bold text-[#d84b86]"
              >
                {activeLetter.salutation}
              </h3>

              <div className="mt-5 space-y-4 text-[15px] leading-[2rem] font-medium text-[#3a223d] sm:text-base">
                {activeLetter.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 rounded-2xl border border-white/90 bg-white/75 p-4">
                <p className="font-hand text-2xl font-bold text-[#8d5cd6]">
                  {activeLetter.postscript}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="font-hand text-xl font-semibold text-[#64456c]">
                  — {senderSignature}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playSoftPop();
                    setActiveLetter(null);
                  }}
                  className="cursor-pointer rounded-full bg-[#3a223d] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#57345c]"
                >
                  Guardar en el corazón
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

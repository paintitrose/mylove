import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { FlipHorizontal2 } from 'lucide-react';
import { loveConfig, type PolaroidMemory } from '../../data/loveConfig';
import { WashiTape } from '../ui/WashiTape';
import { useSound } from '../../hooks/useSound';

interface PolaroidCardProps {
  memory: PolaroidMemory;
  isFlipped: boolean;
  onToggleFlip: () => void;
  canDrag: boolean;
  reducedMotion: boolean;
}

function PolaroidCard({
  memory,
  isFlipped,
  onToggleFlip,
  canDrag,
  reducedMotion,
}: PolaroidCardProps) {
  const draggedRef = useRef(false);

  return (
    <motion.div
      drag={canDrag && !reducedMotion}
      dragElastic={0.22}
      dragConstraints={{ left: -40, right: 40, top: -30, bottom: 30 }}
      onDragStart={() => {
        draggedRef.current = true;
      }}
      onDragEnd={() => {
        window.setTimeout(() => {
          draggedRef.current = false;
        }, 120);
      }}
      whileHover={reducedMotion ? undefined : { y: -8, scale: 1.03, zIndex: 20 }}
      whileDrag={{ scale: 1.05, zIndex: 30, cursor: 'grabbing' }}
      initial={{ rotate: memory.rotation, opacity: 0, y: 28 }}
      whileInView={{ rotate: memory.rotation, opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className={`perspective-1200 relative mx-auto w-full max-w-[300px] select-none ${
        canDrag ? 'cursor-grab' : 'cursor-pointer'
      }`}
    >
      <WashiTape
        color={memory.id.endsWith('2') || memory.id.endsWith('5') ? 'lavender' : 'pink'}
        className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 rotate-1"
      />

      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        onClick={() => {
          if (draggedRef.current) return;
          onToggleFlip();
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleFlip();
          }
        }}
        aria-pressed={isFlipped}
        aria-label={`Voltear plan: ${memory.title}`}
        className="preserve-3d relative h-[375px] w-full cursor-pointer rounded-2xl focus:outline-none sm:h-[385px]"
      >
        {/* FRONT OF POLAROID */}
        <div className="backface-hidden absolute inset-0 flex flex-col rounded-2xl border border-[#f5e3f0] bg-white p-3.5 pb-5 shadow-[0_24px_45px_-20px_rgba(147,82,148,0.4)]">
          <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#fff4f9]">
            <img
              src={memory.image}
              alt={memory.title}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover"
            />
            <span className="absolute top-2.5 right-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-sm shadow-xs">
              {memory.sticker}
            </span>
          </div>

          <div className="mt-3.5 flex flex-1 flex-col justify-between px-1 text-left">
            <div>
              <p className="font-hand text-2xl leading-none font-bold text-[#3a223d]">
                {memory.title}
              </p>
              <span className="mt-1 inline-block font-hand text-base font-bold text-[#b36ea8]">
                {memory.planCode}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs font-semibold text-[#d84b86]">
              <span>Toca para leer atrás</span>
              <FlipHorizontal2 className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>

        {/* BACK OF POLAROID (SECRET FUTURE PLAN NOTE) */}
        <div
          className="backface-hidden rotate-y-180 notebook-paper absolute inset-0 flex flex-col justify-between rounded-2xl border-2 border-white p-6 text-left shadow-[0_24px_45px_-20px_rgba(147,82,148,0.45)]"
          style={{
            boxShadow: `inset 0 0 0 8px ${memory.accent}66, 0 24px 45px -20px rgba(147,82,148,0.45)`,
          }}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#ebd9f5] pb-2">
              <span className="font-hand text-xl font-bold text-[#d84b86]">
                promesa guardada atrás
              </span>
              <span className="text-lg">{memory.sticker}</span>
            </div>

            <h3 className="font-display mt-3.5 text-lg font-bold text-[#3a223d]">
              {memory.title}
            </h3>

            <p className="mt-3 font-hand text-2xl leading-snug font-semibold text-[#4e3154]">
              “{memory.backMessage}”
            </p>
          </div>

          <div className="border-t border-[#ebd9f5] pt-3">
            <p className="font-hand text-xl font-bold text-[#d84b86]">
              {memory.backSignature}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-[#7e5e87]">
              Toca de nuevo para girar ↺
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

interface PolaroidDeskProps {
  reducedMotion: boolean;
}

export function PolaroidDesk({ reducedMotion }: PolaroidDeskProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [canDrag, setCanDrag] = useState(false);
  const { playPaperRustle } = useSound();

  // Disable drag on touch devices so vertical scrolling is always effortless
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setCanDrag(mq.matches);
    const handler = (e: MediaQueryListEvent) => setCanDrag(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const toggleFlip = (id: string) => {
    playPaperRustle();
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="polaroids" className="relative px-4 py-20 sm:px-8 sm:py-24">
      <div className="pastel-gingham relative mx-auto max-w-6xl overflow-hidden rounded-[2.25rem] border-4 border-white/95 px-4 py-12 shadow-[0_30px_70px_-28px_rgba(155,89,153,0.38)] sm:rounded-[2.75rem] sm:px-10 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#ffd6e8]/55 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#e4d5ff]/55 blur-3xl"
        />

        {/* Pure Editorial Header (NO pill badges, NO artificial toolbar buttons) */}
        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="flex items-center justify-center gap-3 text-[#d84b86]">
            <span className="font-display text-2xl italic opacity-75">IV.</span>
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
            <span className="font-hand text-2xl font-bold sm:text-3xl">
              galería de citas soñadas
            </span>
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
          </div>

          <h2 className="font-display mt-3 text-4xl font-bold text-[#3a223d] sm:text-5xl">
            Planes que nos debemos{' '}
            <span className="font-normal italic text-[#d84b86]">
              en persona
            </span>
          </h2>

          <p className="mt-3 max-w-xl font-hand text-2xl font-semibold text-[#64456c]">
            toca cada fotito para descubrir la notita que te escribí atrás ↷
          </p>
        </div>

        {/* Polaroid Grid */}
        <div className="relative z-10 mt-11 grid grid-cols-1 gap-x-7 gap-y-11 sm:mt-13 sm:grid-cols-2 lg:grid-cols-3">
          {loveConfig.polaroids.map((memory) => (
            <PolaroidCard
              key={memory.id}
              memory={memory}
              isFlipped={Boolean(flippedIds[memory.id])}
              onToggleFlip={() => toggleFlip(memory.id)}
              canDrag={canDrag}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

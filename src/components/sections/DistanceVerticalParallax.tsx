import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { loveConfig } from '../../data/loveConfig';
import { WashiTape } from '../ui/WashiTape';
import { Sticker } from '../ui/Sticker';
import { useSound } from '../../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

interface DistanceVerticalParallaxProps {
  reducedMotion: boolean;
}

/**
 * Act 2 (Redesigned Meaningful Vertical Parallax):
 * Part A: Universal Dual Portraits ("Tú, mi persona favorita" ↔ "Yo, pensando en ti")
 *         that converge gently in counter-parallax — works with ANY couple photos (mirror, reflection, illustration).
 * Part B: Awwwards 3-Verse Sticky Vertical Narrative ("Cómo se siente quererte") where
 *         scrolling vertically unfolds 3 poetic emotional chapters in depth, culminating in
 *         the reunion embrace illustration ONLY when the 3rd verse delivers its emotional payoff.
 */
export function DistanceVerticalParallax({
  reducedMotion,
}: DistanceVerticalParallaxProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const { playSoftPop } = useSound();
  const totalBeats = loveConfig.portraitsAndStory.verticalBeats.length;

  const goPrevBeat = () => {
    playSoftPop();
    setActiveBeat((prev) => (prev - 1 + totalBeats) % totalBeats);
  };

  const goNextBeat = () => {
    playSoftPop();
    setActiveBeat((prev) => (prev + 1) % totalBeats);
  };

  const handleStageDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -42 || info.velocity.x < -280) {
      goNextBeat();
    } else if (info.offset.x > 42 || info.velocity.x > 280) {
      goPrevBeat();
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: Dual converging portraits + pinned 3-verse vertical narrative choreography
      mm.add('(min-width: 768px)', () => {
        gsap.fromTo(
          '.portrait-card-left',
          { xPercent: -9, yPercent: 11, rotate: -4.5 },
          {
            xPercent: 4,
            yPercent: -7,
            rotate: -1.2,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portraits-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '.portrait-card-right',
          { xPercent: 9, yPercent: -9, rotate: 4.5 },
          {
            xPercent: -4,
            yPercent: 9,
            rotate: 1.2,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portraits-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '.portraits-heart-bridge',
          { yPercent: 22, scale: 0.9 },
          {
            yPercent: -22,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portraits-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );

        // Meaningful 3-Verse Vertical Scrubbing Narrative
        const beatTriggers = section.querySelectorAll<HTMLElement>('.story-beat-trigger');
        beatTriggers.forEach((el, index) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 56%',
            end: 'bottom 44%',
            onEnter: () => setActiveBeat(index),
            onEnterBack: () => setActiveBeat(index),
          });
        });

        // Subtle vertical depth drift on the sticky visual frame
        gsap.fromTo(
          '.narrative-float-decor',
          { yPercent: 18 },
          {
            yPercent: -22,
            ease: 'none',
            scrollTrigger: {
              trigger: '.narrative-vertical-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });

      // Mobile: buttery unpinned vertical parallax
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo(
          '.portrait-card-left',
          { y: 20, rotate: -2.5 },
          {
            y: -12,
            rotate: -0.8,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portraits-stage',
              start: 'top 90%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          '.portrait-card-right',
          { y: -10, rotate: 2.5 },
          {
            y: 16,
            rotate: 0.8,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portraits-stage',
              start: 'top 90%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );

        const beatCards = section.querySelectorAll<HTMLElement>('.story-beat-trigger');
        beatCards.forEach((card, index) => {
          gsap.from(card, {
            y: 34,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
              onEnter: () => setActiveBeat(index),
            },
          });
        });
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { portraitsAndStory } = loveConfig;

  return (
    <section
      ref={sectionRef}
      id="misma-luna"
      className="relative py-20 sm:py-28"
    >
      {/* Part A: Editorial Header + Universal Dual Portraits */}
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 text-[#d84b86]">
            <span className="font-display text-2xl italic opacity-75">
              {portraitsAndStory.roman}
            </span>
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
            <span className="font-hand text-2xl font-bold sm:text-3xl">
              {portraitsAndStory.eyebrow}
            </span>
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
          </div>

          <h2 className="font-display mt-3 text-4xl leading-tight font-bold text-[#3a223d] sm:text-6xl">
            {portraitsAndStory.headlineTop}{' '}
            <span className="block font-normal italic text-[#9b5de5]">
              {portraitsAndStory.headlineAccent}
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed font-medium text-[#5c3b63] sm:text-base">
            {portraitsAndStory.subcopy}
          </p>
        </div>

        {/* Universal Dual Portraits (works for mirror photo, reflection photo, or illustration) */}
        <div className="portraits-stage relative mx-auto mt-14 grid max-w-5xl grid-cols-2 items-center gap-4 sm:gap-10 md:mt-16 lg:gap-16">
          <div
            aria-hidden="true"
            className="portraits-heart-bridge pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="glass-pastel flex h-14 w-14 flex-col items-center justify-center rounded-full shadow-[0_14px_34px_-8px_rgba(216,75,134,0.5)] sm:h-20 sm:w-20">
              <Heart className="animate-heartbeat h-6 w-6 fill-[#ff7eb6] text-[#d84b86] sm:h-8 sm:w-8" />
              <span className="hidden font-hand text-xs font-bold text-[#64456c] sm:block">
                tú & yo
              </span>
            </div>
          </div>

          {/* Left Portrait */}
          <figure className="portrait-card-left relative mx-auto w-full max-w-[360px] rounded-[1.5rem] border-[4px] border-white bg-white p-2.5 pb-4 shadow-[0_26px_55px_-22px_rgba(147,82,148,0.42)] sm:rounded-[2rem] sm:border-[6px] sm:p-4 sm:pb-6">
            <WashiTape
              color="pink"
              className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 -rotate-3"
            />
            <div className="aspect-[3/4] w-full overflow-hidden rounded-[1.1rem] bg-[#fff2f8] sm:rounded-[1.4rem]">
              <img
                src={portraitsAndStory.herPortrait.image}
                alt={portraitsAndStory.herPortrait.caption}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 px-1 text-left">
              <p className="font-display text-sm font-bold text-[#3a223d] sm:text-xl">
                {portraitsAndStory.herPortrait.caption}
              </p>
              <p className="font-hand text-base font-bold text-[#d84b86] sm:text-xl">
                {portraitsAndStory.herPortrait.note}
              </p>
            </figcaption>
          </figure>

          {/* Right Portrait */}
          <figure className="portrait-card-right relative mx-auto w-full max-w-[360px] rounded-[1.5rem] border-[4px] border-white bg-white p-2.5 pb-4 shadow-[0_26px_55px_-22px_rgba(147,82,148,0.42)] sm:rounded-[2rem] sm:border-[6px] sm:p-4 sm:pb-6">
            <WashiTape
              color="lavender"
              className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 rotate-3"
            />
            <div className="aspect-[3/4] w-full overflow-hidden rounded-[1.1rem] bg-[#f3ecff] sm:rounded-[1.4rem]">
              <img
                src={portraitsAndStory.hisPortrait.image}
                alt={portraitsAndStory.hisPortrait.caption}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 px-1 text-right">
              <p className="font-display text-sm font-bold text-[#3a223d] sm:text-xl">
                {portraitsAndStory.hisPortrait.caption}
              </p>
              <p className="font-hand text-base font-bold text-[#8d5cd6] sm:text-xl">
                {portraitsAndStory.hisPortrait.note}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Part B: Awwwards Sticky 3-Verse Vertical Narrative Parallax */}
      <div className="narrative-vertical-grid mx-auto mt-24 max-w-6xl px-4 sm:mt-32 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12 md:gap-12">
          {/* Left Sticky Storytelling Stage (transforms meaningfully with each verse) */}
          <div className="md:sticky md:top-24 md:col-span-6">
            <div className="relative overflow-hidden rounded-[2.25rem] border-[5px] border-white/95 bg-gradient-to-br from-[#fff5fa] via-[#f4e8ff] to-[#e4f3ff] p-6 shadow-[0_32px_70px_-24px_rgba(147,82,148,0.42)] sm:p-8">
              <div className="narrative-float-decor pointer-events-none absolute -top-6 -right-6 opacity-70">
                <Sticker variant="moon" className="h-24 w-24" />
              </div>

              {/* Dynamic Visual Mood Stage — supports swipe/drag, arrows, and scroll */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleStageDragEnd}
                className="relative aspect-[4/3] w-full cursor-grab overflow-hidden rounded-[1.5rem] border-2 border-white bg-[#2f1f48] select-none active:cursor-grabbing"
              >
                <AnimatePresence mode="wait">
                  {activeBeat === 0 && (
                    <motion.div
                      key="visual-0"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#ffd6e8] via-[#ffe8d4] to-[#e8dcff] p-6 text-center"
                    >
                      <img
                        src={loveConfig.hero.heroImage}
                        alt="Cielo pastel"
                        className="absolute inset-0 h-full w-full object-cover opacity-55 mix-blend-multiply"
                      />
                      <div className="relative z-10 glass-pastel rounded-3xl px-6 py-5">
                        <p className="font-hand text-3xl font-bold text-[#d84b86]">
                          “un cielo bonito = acordarme de ti”
                        </p>
                        <p className="mt-1.5 text-xs font-semibold tracking-wider text-[#5c3b63] uppercase">
                          verso 01 · los detalles chiquitos
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {activeBeat === 1 && (
                    <motion.div
                      key="visual-1"
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#342352] via-[#533575] to-[#87538e] p-6 text-center text-white"
                    >
                      <img
                        src="illustrations/chapter-late-night.jpg"
                        alt="Noche tranquila en llamada"
                        className="absolute inset-0 h-full w-full object-cover opacity-55"
                      />
                      <div className="relative z-10 flex flex-col items-center">
                        {/* Animated gentle voice-wave bars */}
                        <div className="mb-4 flex h-10 items-center gap-1.5" aria-hidden="true">
                          {[0.5, 1, 0.7, 1.2, 0.8, 1.1, 0.6, 0.9, 0.5].map((h, i) => (
                            <motion.span
                              key={i}
                              animate={{ scaleY: [0.35, h, 0.4] }}
                              transition={{
                                duration: 1.1 + i * 0.12,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }}
                              className="h-8 w-1.5 rounded-full bg-[#ffd6e8]"
                            />
                          ))}
                        </div>
                        <p className="font-hand text-3xl font-bold text-[#fff4fa] drop-shadow">
                          “tu voz baja el volumen del mundo”
                        </p>
                        <p className="mt-1 text-xs font-semibold tracking-wider text-[#ffd6e8] uppercase">
                          verso 02 · nuestras llamadas
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {activeBeat === 2 && (
                    <motion.div
                      key="visual-2"
                      initial={{ opacity: 0, scale: 1.08 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-full w-full"
                    >
                      <img
                        src={portraitsAndStory.crescendoImage}
                        alt={portraitsAndStory.crescendoCaption}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2c1733]/75 via-transparent to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-5 text-left text-white">
                        <p className="font-hand text-2xl font-bold text-[#ffd6e8]">
                          verso 03 · el destino favorito
                        </p>
                        <p className="font-display text-xl font-bold">
                          {portraitsAndStory.crescendoCaption}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Subtle floating prev/next arrows for effortless navigation */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrevBeat();
                  }}
                  aria-label="Verso anterior"
                  className="absolute top-1/2 left-2.5 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/80 text-[#3a223d] shadow-md backdrop-blur-sm transition hover:bg-white active:scale-90"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNextBeat();
                  }}
                  aria-label="Siguiente verso"
                  className="absolute top-1/2 right-2.5 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/80 text-[#3a223d] shadow-md backdrop-blur-sm transition hover:bg-white active:scale-90"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </motion.div>

              {/* Progress indicator + swipe hint */}
              <div className="mt-5 flex items-center justify-between px-1">
                <span className="font-hand text-xl font-bold text-[#64456c]">
                  desliza o baja para leer ✦
                </span>
                <div className="flex items-center gap-2">
                  {portraitsAndStory.verticalBeats.map((b, i) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        playSoftPop();
                        setActiveBeat(i);
                      }}
                      aria-label={`Ver verso ${b.numeral}`}
                      className={`h-2.5 cursor-pointer rounded-full transition-all ${
                        activeBeat === i
                          ? 'w-9 bg-[#d84b86]'
                          : 'w-3 bg-[#dec4ea] hover:bg-[#c59be0]'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Vertical Scrolling Verses */}
          <div className="space-y-8 md:col-span-6 md:space-y-24 md:py-10">
            {portraitsAndStory.verticalBeats.map((beat, idx) => {
              const isCurrent = activeBeat === idx;
              return (
                <article
                  key={beat.id}
                  onClick={() => setActiveBeat(idx)}
                  className={`story-beat-trigger cursor-pointer rounded-[2rem] border-2 p-6 transition-all duration-500 sm:p-8 ${
                    isCurrent
                      ? 'border-white bg-white/90 shadow-[0_24px_55px_-20px_rgba(167,92,155,0.4)] md:scale-[1.02]'
                      : 'border-white/60 bg-white/55 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-baseline justify-between border-b border-[#f0dff7] pb-2">
                    <span className="font-hand text-2xl font-bold text-[#d84b86]">
                      ✦ {beat.marginNote}
                    </span>
                    <span className="font-display text-2xl font-bold italic text-[#d8b4e8]">
                      {beat.numeral}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-2xl leading-snug font-bold text-[#3a223d] sm:text-3xl">
                    {beat.lead}{' '}
                    <span className="font-normal italic text-[#9b5de5]">
                      {beat.accent}
                    </span>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed font-medium text-[#5c3b63] sm:text-base">
                    {beat.body}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { Check, Heart } from 'lucide-react';
import { loveConfig } from '../../data/loveConfig';
import { WashiTape } from '../ui/WashiTape';
import { Sticker } from '../ui/Sticker';
import { useSound } from '../../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

interface ReunionEditorialParallaxProps {
  reducedMotion: boolean;
}

/**
 * Act 4 (NEW Vertical Counter-Parallax Editorial Spread + Interactive Promise Checklist):
 * Asymmetric Awwwards-style editorial layout where columns travel at opposing vertical
 * parallax velocities while artworks reveal through curtain masks, paired with a tactile
 * "Primeras cosas que haré cuando te tenga enfrente" checklist.
 */
export function ReunionEditorialParallax({
  reducedMotion,
}: ReunionEditorialParallaxProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const { playSparkleChime, playFinaleHarp } = useSound();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Curtain reveal on main picnic artwork
      gsap.fromTo(
        '.editorial-curtain',
        { clipPath: 'inset(14% 0% 14% 0% round 28px)', scale: 0.96 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.editorial-curtain',
            start: 'top 90%',
            end: 'center center',
            scrub: 0.8,
          },
        }
      );

      // Opposing vertical parallax columns on desktop
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          '.editorial-col-slow',
          { yPercent: 8 },
          {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '.editorial-col-counter',
          { yPercent: -6 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const togglePromise = (id: string, idx: number) => {
    setCheckedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      if (!exists && next.length === loveConfig.reunionAct.promises.length) {
        playFinaleHarp();
      } else {
        playSparkleChime(idx);
      }
      return next;
    });
  };

  const { reunionAct } = loveConfig;
  const allChecked = checkedIds.length === reunionAct.promises.length;

  return (
    <section
      ref={sectionRef}
      id="el-reencuentro"
      className="relative overflow-x-clip px-4 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Editorial Asymmetric Header (NO pill badges) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 text-[#d84b86]">
              <span className="font-display text-2xl italic opacity-75">
                {reunionAct.roman}
              </span>
              <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
              <span className="font-hand text-2xl font-bold sm:text-3xl">
                {reunionAct.eyebrow}
              </span>
            </div>

            <h2 className="font-display mt-3 text-4xl leading-tight font-bold text-[#3a223d] sm:text-6xl">
              {reunionAct.title}{' '}
              <span className="font-normal italic text-[#d84b86]">
                {reunionAct.titleItalic}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <p className="font-hand text-2xl leading-snug font-bold text-[#64456c]">
              {reunionAct.lead}
            </p>
          </div>
        </div>

        {/* Counter-Parallax Asymmetric Grid */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (Drifts Upward) — Large Picnic Artwork + Secondary Inset */}
          <div className="editorial-col-slow relative space-y-8 lg:col-span-6">
            <figure className="relative">
              <WashiTape
                color="peach"
                className="absolute -top-3.5 left-10 z-20 -rotate-6"
              />
              <div className="editorial-curtain overflow-hidden rounded-[2rem] border-[5px] border-white bg-white shadow-[0_30px_65px_-22px_rgba(147,82,148,0.42)]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={reunionAct.picnicImage}
                    alt={reunionAct.picnicCaption}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between px-2">
                <span className="font-hand text-xl font-bold text-[#5c3b63] sm:text-2xl">
                  ✦ {reunionAct.picnicCaption}
                </span>
                <Sticker variant="blossom" className="h-9 w-9" />
              </figcaption>
            </figure>

            {/* Secondary floating memory preview */}
            <div className="glass-pastel relative ml-auto flex max-w-md items-center gap-4 rounded-3xl p-4 sm:p-5">
              <img
                src={reunionAct.reunionImage}
                alt={reunionAct.reunionCaption}
                loading="lazy"
                className="h-20 w-24 shrink-0 rounded-2xl border-2 border-white object-cover shadow-xs sm:h-24 sm:w-28"
              />
              <div className="text-left">
                <p className="font-hand text-xl font-bold text-[#d84b86]">
                  escena soñada
                </p>
                <p className="mt-0.5 text-sm leading-snug font-semibold text-[#3a223d]">
                  {reunionAct.reunionCaption}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (Counter-Scrolls Gently) — Tactile Promise Checklist */}
          <div className="editorial-col-counter lg:col-span-6">
            <div className="notebook-paper relative rounded-[2.25rem] border-[5px] border-white p-6 shadow-[0_30px_65px_-24px_rgba(147,82,148,0.42)] sm:p-9">
              <WashiTape
                color="lavender"
                className="absolute -top-3.5 right-10 rotate-4"
              />

              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl font-bold text-[#3a223d] sm:text-3xl">
                    Lista oficial de reencuentro
                  </h3>
                  <p className="font-hand mt-1 text-xl font-bold text-[#a052c4]">
                    {reunionAct.checklistTitle}
                  </p>
                </div>
                <span className="font-hand shrink-0 text-2xl font-bold text-[#d84b86]">
                  {checkedIds.length}/{reunionAct.promises.length}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {reunionAct.promises.map((item, idx) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <li key={item.id}>
                      <motion.button
                        type="button"
                        onClick={() => togglePromise(item.id, idx)}
                        whileTap={{ scale: 0.98 }}
                        className={`flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition ${
                          checked
                            ? 'border-[#ffb5d6] bg-[#fff0f7]/95 shadow-xs'
                            : 'border-[#efe1f7] bg-white/80 hover:border-[#dfb8f5] hover:bg-white'
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition ${
                            checked
                              ? 'border-[#d84b86] bg-[#d84b86] text-white'
                              : 'border-[#d6b6e8] bg-white text-transparent'
                          }`}
                        >
                          <Check className="h-4 w-4" />
                        </span>

                        <span
                          className={`flex-1 text-sm font-semibold transition sm:text-base ${
                            checked
                              ? 'text-[#7c5587] line-through decoration-[#f08bb8] decoration-2'
                              : 'text-[#3a223d]'
                          }`}
                        >
                          {item.text}
                        </span>

                        <span className="text-xl" aria-hidden="true">
                          {item.emoji}
                        </span>
                      </motion.button>
                    </li>
                  );
                })}
              </ul>

              {allChecked ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#ffe0ef] via-[#efe1ff] to-[#fff1cc] p-4 text-center"
                >
                  <Heart className="h-5 w-5 fill-[#d84b86] text-[#d84b86]" />
                  <p className="font-hand text-2xl font-bold text-[#3a223d]">
                    ¡Trato cerrado! Las cumplimos todas sin falta 💘
                  </p>
                </motion.div>
              ) : (
                <p className="mt-5 text-right font-hand text-xl font-semibold text-[#7d5a87]">
                  (prometo cumplir hasta la última ✦)
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

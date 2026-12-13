import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { loveConfig } from '../../data/loveConfig';
import { WashiTape } from '../ui/WashiTape';
import { Sticker } from '../ui/Sticker';
import { useSound } from '../../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

interface ScrapbookHorizontalProps {
  reducedMotion: boolean;
}

/**
 * Act 3: Pinned GSAP Horizontal Scroll Scrapbook on Desktop (>=1024px)
 * and smooth vertical staggered cards on Mobile/Tablet so touch UX is never trapped.
 */
export function ScrapbookHorizontal({ reducedMotion }: ScrapbookHorizontalProps) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { playSparkleChime } = useSound();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track || reducedMotion) return;

    const mm = gsap.matchMedia();

    // Desktop: Pinned horizontal scroll + inner image parallax
    mm.add('(min-width: 1024px)', () => {
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      const horizontalTween = gsap.to(track, {
        x: getScrollAmount,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${Math.max(900, track.scrollWidth - window.innerWidth + 240)}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      const images = track.querySelectorAll<HTMLElement>('.chapter-parallax-img');
      images.forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -7, scale: 1.14 },
          {
            xPercent: 7,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.chapter-card'),
              containerAnimation: horizontalTween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });
    });

    // Mobile & Tablet: Crisp vertical reveal animations
    mm.add('(max-width: 1023px)', () => {
      const cards = wrapper.querySelectorAll<HTMLElement>('.chapter-card');
      cards.forEach((card) => {
        gsap.from(card, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={wrapperRef}
      id="nuestra-historia"
      className="relative overflow-x-clip py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-12"
    >
      {/* Editorial Header (NO pill badges) */}
      <div className="mx-auto mb-10 w-full max-w-6xl px-4 sm:px-8 lg:mb-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3 text-[#d84b86]">
              <span className="font-display text-2xl italic opacity-75">II.</span>
              <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
              <span className="font-hand text-2xl font-bold sm:text-3xl">
                nuestro diario de momentos
              </span>
            </div>

            <h2 className="font-display mt-2 text-4xl font-bold text-[#3a223d] sm:text-5xl">
              Nuestra historia{' '}
              <span className="font-normal italic text-[#b15ce0]">
                en pedacitos
              </span>
            </h2>
          </div>

          <p className="max-w-sm font-hand text-xl font-semibold text-[#64456c] sm:text-2xl">
            Cada llamada y cada mensajito contigo se siente como mi escena favorita ✦
          </p>
        </div>
      </div>

      {/* Horizontal Track on Desktop (aligned with centered max-w-6xl grid) / Vertical Stack on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col gap-9 px-4 sm:px-8 lg:w-max lg:flex-row lg:items-center lg:gap-12 lg:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] lg:pr-[max(4rem,calc((100vw-72rem)/2+4rem))]"
      >
        {loveConfig.chapters.map((chapter, index) => (
          <article
            key={chapter.id}
            onMouseEnter={() => playSparkleChime(index + 1)}
            className="chapter-card glass-pastel relative flex w-full flex-col gap-5 rounded-[2rem] p-5 transition-shadow duration-300 hover:shadow-[0_28px_60px_-20px_rgba(167,92,155,0.42)] sm:gap-6 sm:p-7 lg:w-[760px] lg:shrink-0 lg:flex-row lg:items-center lg:gap-8"
            style={{
              transform: `rotate(${chapter.rotation * 0.35}deg)`,
            }}
          >
            <WashiTape
              color={chapter.tapeColor}
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-2"
            />

            {/* Chapter Image Frame */}
            <div className="relative w-full shrink-0 lg:w-[340px]">
              <div
                className="overflow-hidden rounded-[1.5rem] border-4 border-white shadow-md"
                style={{ backgroundColor: chapter.accentColor }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={chapter.image}
                    alt={chapter.title}
                    loading="lazy"
                    className="chapter-parallax-img h-full w-full object-cover will-change-transform"
                  />
                </div>
              </div>

              <div
                className="relative -mt-4 ml-3 inline-block -rotate-2 rounded-xl border border-white/90 px-3.5 py-1 font-hand text-lg font-bold text-[#3a223d] shadow-sm"
                style={{ backgroundColor: chapter.accentColor }}
              >
                {chapter.doodleQuote}
              </div>
            </div>

            {/* Chapter Copy */}
            <div className="flex flex-1 flex-col justify-between text-left">
              <div>
                <div className="flex items-baseline justify-between gap-2 border-b border-[#f0dff7] pb-2">
                  <span className="font-hand text-xl font-bold text-[#d84b86]">
                    capítulo {chapter.chapterNum} — {chapter.label}
                  </span>
                  <span className="font-display text-2xl font-bold italic text-[#dec0ea]">
                    {chapter.chapterNum}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-2xl leading-snug font-bold text-[#3a223d] sm:text-3xl">
                  {chapter.title}
                </h3>

                <p className="mt-2 font-hand text-xl font-bold text-[#a052c4]">
                  {chapter.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#5c3b63] sm:text-base">
                  {chapter.note}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#f0dff7] pt-3">
                <span className="font-hand text-base text-[#7c5885]">
                  guardado en mi memoria ✦
                </span>
                <Sticker
                  variant={index % 2 === 0 ? 'blossom' : 'sparkle'}
                  className="h-9 w-9"
                />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

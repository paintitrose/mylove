import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';
import { loveConfig } from '../../data/loveConfig';
import { WashiTape } from '../ui/WashiTape';
import { Sticker } from '../ui/Sticker';

gsap.registerPlugin(ScrollTrigger);

interface DistanceVerticalParallaxProps {
  reducedMotion: boolean;
}

/**
 * Act 2 (NEW Awwwards-Style Vertical Parallax):
 * Part A: Dual long-distance portraits ("Tú en tu ventanita" ↔ "Yo desde la mía")
 *         that smoothly converge inward in vertical counter-parallax as you scroll.
 * Part B: Scrubbed Arch-Portal Window that organically expands from a delicate
 *         dreamy arch into a cinematic full-width reunion scene while captions drift
 *         at layered vertical velocities.
 */
export function DistanceVerticalParallax({
  reducedMotion,
}: DistanceVerticalParallaxProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: dramatic converging portraits + pinned arch portal expansion
      mm.add('(min-width: 768px)', () => {
        gsap.fromTo(
          '.distance-card-left',
          { xPercent: -10, yPercent: 12, rotate: -5 },
          {
            xPercent: 4,
            yPercent: -8,
            rotate: -1.5,
            ease: 'none',
            scrollTrigger: {
              trigger: '.distance-portraits-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '.distance-card-right',
          { xPercent: 10, yPercent: -10, rotate: 5 },
          {
            xPercent: -4,
            yPercent: 10,
            rotate: 1.5,
            ease: 'none',
            scrollTrigger: {
              trigger: '.distance-portraits-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          '.distance-moon-bridge',
          { yPercent: 25, scale: 0.9 },
          {
            yPercent: -25,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: '.distance-portraits-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );

        // Expanding Arch-Portal Vertical Parallax
        const portalTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.portal-parallax-stage',
            start: 'top top',
            end: '+=135%',
            pin: true,
            scrub: 0.85,
            anticipatePin: 1,
          },
        });

        portalTl
          .fromTo(
            '.portal-mask-frame',
            {
              clipPath: 'inset(12% 22% 12% 22% round 220px 220px 36px 36px)',
            },
            {
              clipPath: 'inset(0% 0% 0% 0% round 32px 32px 32px 32px)',
              ease: 'power1.inOut',
              duration: 1,
            },
            0
          )
          .fromTo(
            '.portal-bg-img',
            { scale: 1.26, yPercent: -6 },
            { scale: 1.03, yPercent: 6, ease: 'none', duration: 1 },
            0
          )
          .fromTo(
            '.portal-whisper-1',
            { yPercent: 90, opacity: 0 },
            { yPercent: -30, opacity: 1, ease: 'power1.out', duration: 0.6 },
            0.05
          )
          .fromTo(
            '.portal-whisper-2',
            { yPercent: 110, opacity: 0 },
            { yPercent: -20, opacity: 1, ease: 'power1.out', duration: 0.65 },
            0.2
          )
          .fromTo(
            '.portal-overlay-copy',
            { y: 42, opacity: 0 },
            { y: 0, opacity: 1, ease: 'power2.out', duration: 0.5 },
            0.48
          );
      });

      // Mobile: buttery unpinned vertical scrub (zero scroll trapping on phones)
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo(
          '.distance-card-left',
          { y: 24, rotate: -3 },
          {
            y: -14,
            rotate: -1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.distance-portraits-stage',
              start: 'top 90%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          '.distance-card-right',
          { y: -12, rotate: 3 },
          {
            y: 18,
            rotate: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.distance-portraits-stage',
              start: 'top 90%',
              end: 'bottom 20%',
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          '.portal-mask-frame',
          { clipPath: 'inset(6% 9% 6% 9% round 120px 120px 28px 28px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 24px 24px 24px 24px)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.portal-parallax-stage',
              start: 'top 82%',
              end: 'center center',
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          '.portal-bg-img',
          { scale: 1.2, yPercent: -5 },
          {
            scale: 1.03,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portal-parallax-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const { distanceAct } = loveConfig;

  return (
    <section
      ref={sectionRef}
      id="misma-luna"
      className="relative py-20 sm:py-28"
    >
      {/* Part A: Editorial Header + Dual Long-Distance Portraits */}
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 text-[#d84b86]">
            <span className="font-display text-2xl italic opacity-75">
              {distanceAct.roman}
            </span>
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
            <span className="font-hand text-2xl font-bold sm:text-3xl">
              {distanceAct.eyebrow}
            </span>
            <span className="h-px w-10 bg-[#e5a8c9]" aria-hidden="true" />
          </div>

          <h2 className="font-display mt-3 text-4xl leading-tight font-bold text-[#3a223d] sm:text-6xl">
            {distanceAct.headlineTop}{' '}
            <span className="block font-normal italic text-[#9b5de5]">
              {distanceAct.headlineAccent}
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed font-medium text-[#5c3b63] sm:text-base">
            {distanceAct.subcopy}
          </p>
        </div>

        {/* Dual Portraits Stage (You in your city <-> Me in mine) */}
        <div className="distance-portraits-stage relative mx-auto mt-14 grid max-w-5xl grid-cols-2 items-center gap-4 sm:gap-10 md:mt-16 lg:gap-16">
          {/* Glowing Heart & Moon Connector Arc across both portraits */}
          <div
            aria-hidden="true"
            className="distance-moon-bridge pointer-events-none absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          >
            <div className="glass-pastel flex h-14 w-14 flex-col items-center justify-center rounded-full shadow-[0_14px_34px_-8px_rgba(216,75,134,0.5)] sm:h-20 sm:w-20">
              <Heart className="animate-heartbeat h-6 w-6 fill-[#ff7eb6] text-[#d84b86] sm:h-8 sm:w-8" />
              <span className="hidden font-hand text-xs font-bold text-[#64456c] sm:block">
                misma luna
              </span>
            </div>
          </div>

          {/* Left Portrait: Her Window */}
          <figure className="distance-card-left relative mx-auto w-full max-w-[360px] rounded-[1.5rem] border-[4px] border-white bg-white p-2.5 pb-4 shadow-[0_26px_55px_-22px_rgba(147,82,148,0.42)] sm:rounded-[2rem] sm:border-[6px] sm:p-4 sm:pb-6">
            <WashiTape
              color="pink"
              className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 -rotate-3"
            />
            <div className="aspect-[3/4] w-full overflow-hidden rounded-[1.1rem] bg-[#fff2f8] sm:rounded-[1.4rem]">
              <img
                src={distanceAct.herPortrait.image}
                alt={distanceAct.herPortrait.caption}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 px-1 text-left">
              <p className="font-display text-sm font-bold text-[#3a223d] sm:text-xl">
                {distanceAct.herPortrait.caption}
              </p>
              <p className="font-hand text-base font-bold text-[#d84b86] sm:text-xl">
                {distanceAct.herPortrait.note}
              </p>
            </figcaption>
          </figure>

          {/* Right Portrait: His Window */}
          <figure className="distance-card-right relative mx-auto w-full max-w-[360px] rounded-[1.5rem] border-[4px] border-white bg-white p-2.5 pb-4 shadow-[0_26px_55px_-22px_rgba(147,82,148,0.42)] sm:rounded-[2rem] sm:border-[6px] sm:p-4 sm:pb-6">
            <WashiTape
              color="lavender"
              className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 rotate-3"
            />
            <div className="aspect-[3/4] w-full overflow-hidden rounded-[1.1rem] bg-[#f3ecff] sm:rounded-[1.4rem]">
              <img
                src={distanceAct.hisPortrait.image}
                alt={distanceAct.hisPortrait.caption}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 px-1 text-right">
              <p className="font-display text-sm font-bold text-[#3a223d] sm:text-xl">
                {distanceAct.hisPortrait.caption}
              </p>
              <p className="font-hand text-base font-bold text-[#8d5cd6] sm:text-xl">
                {distanceAct.hisPortrait.note}
              </p>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Part B: Awwwards Expanding Arch-Portal Vertical Parallax */}
      <div className="portal-parallax-stage relative mt-20 flex min-h-[75vh] items-center justify-center px-4 sm:mt-24 md:min-h-screen md:px-10">
        {/* Floating vertical parallax whispers outside the portal */}
        <div className="portal-whisper-1 pointer-events-none absolute top-14 left-6 z-20 hidden lg:block">
          <p className="font-hand -rotate-6 text-3xl font-bold text-[#d84b86] drop-shadow-xs">
            ✦ {distanceAct.whispers[0]}
          </p>
        </div>
        <div className="portal-whisper-2 pointer-events-none absolute right-8 bottom-16 z-20 hidden lg:block">
          <p className="font-hand rotate-4 text-3xl font-bold text-[#8d5cd6] drop-shadow-xs">
            {distanceAct.whispers[2]} ✦
          </p>
        </div>

        <Sticker
          variant="sparkle"
          className="animate-shimmer pointer-events-none absolute top-10 right-[10%] z-20 hidden h-12 w-12 md:block"
        />

        {/* Expanding Masked Portal Frame */}
        <div className="portal-mask-frame relative mx-auto h-[62vh] w-full max-w-6xl overflow-hidden rounded-[2rem] border-4 border-white/90 shadow-[0_36px_80px_-24px_rgba(128,67,138,0.52)] sm:h-[74vh] md:h-[82vh]">
          <img
            src={distanceAct.portalImage}
            alt={distanceAct.portalTitle}
            loading="lazy"
            className="portal-bg-img h-full w-full object-cover will-change-transform"
          />

          {/* Soft readable pastel-plum gradient bottom veil */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2c1733]/75 via-[#2c1733]/15 to-transparent" />

          <div className="portal-overlay-copy absolute inset-x-0 bottom-0 flex flex-col items-center p-6 text-center text-white sm:p-10 md:p-14">
            <span className="font-hand text-2xl font-bold text-[#ffd6e8] sm:text-3xl">
              ✦ {distanceAct.whispers[1]} ✦
            </span>
            <h3 className="font-display mt-2 max-w-3xl text-3xl leading-tight font-bold drop-shadow-sm sm:text-5xl">
              {distanceAct.portalTitle}
            </h3>
            <p className="mt-2.5 max-w-xl text-sm font-medium text-[#fff2f8]/92 sm:text-base">
              {distanceAct.portalSubtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

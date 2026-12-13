import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ArrowDown, Heart } from 'lucide-react';
import { loveConfig } from '../../data/loveConfig';
import { Sticker } from '../ui/Sticker';
import { WashiTape } from '../ui/WashiTape';
import { useSound } from '../../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

interface HeroParallaxProps {
  recipientName: string;
  isPersonalized: boolean;
  reducedMotion: boolean;
}

export function HeroParallax({
  recipientName,
  isPersonalized,
  reducedMotion,
}: HeroParallaxProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { playSoftPop, playSparkleChime } = useSound();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 38,
        opacity: 0,
        duration: 1.0,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.to('.parallax-slow', {
        yPercent: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.to('.parallax-mid', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.to('.parallax-fast', {
        yPercent: -42,
        rotate: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.parallax-hero-img', {
        scale: 1.12,
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollNext = () => {
    playSoftPop();
    const target = document.getElementById('misma-luna');
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const greetingText = isPersonalized
    ? `para ${recipientName}, mi niña bonita`
    : loveConfig.hero.handwrittenGreeting;

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-x-clip px-4 pt-22 pb-16 sm:px-8 lg:pt-26"
    >
      {/* Floating multi-depth parallax stickers */}
      <div className="parallax-fast pointer-events-none absolute top-24 left-[5%] hidden lg:block">
        <Sticker variant="cloud" className="animate-float-slow h-20 w-32" />
      </div>
      <div className="parallax-slow pointer-events-none absolute top-28 right-[6%] hidden lg:block">
        <Sticker variant="moon" className="animate-float-reverse h-24 w-24" />
      </div>
      <div className="parallax-fast pointer-events-none absolute bottom-28 left-[7%] hidden md:block">
        <Sticker variant="blossom" className="animate-float-reverse h-16 w-16" />
      </div>
      <div className="parallax-slow pointer-events-none absolute right-[8%] bottom-24 hidden md:block">
        <Sticker variant="heart" className="animate-float-slow h-16 w-16" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        {/* Organic Handwritten Greeting (NO generic AI pill badge) */}
        <div className="hero-reveal parallax-mid mb-4 flex flex-col items-center">
          <span className="font-hand text-3xl font-bold tracking-wide text-[#d84b86] sm:text-4xl">
            {greetingText}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 220 14"
            className="mt-0.5 h-3.5 w-44 text-[#ff9ec7] sm:w-52"
            fill="none"
          >
            <path
              d="M4 9 C 56 2, 162 2, 216 9"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Hero Expressive Typography */}
        <h1 className="hero-reveal parallax-mid font-display max-w-4xl text-[2.6rem] leading-[1.04] font-bold tracking-tight text-[#3a223d] sm:text-7xl lg:text-[5.25rem]">
          {loveConfig.hero.headlineTop}
          <span className="mt-1 block bg-gradient-to-r from-[#d84b86] via-[#a36bf5] to-[#f27ca7] bg-clip-text font-normal italic text-transparent">
            {loveConfig.hero.headlineAccent}
          </span>
        </h1>

        <p className="hero-reveal parallax-mid mt-5 max-w-2xl px-1 text-[15px] leading-relaxed font-medium text-[#5a3b61] sm:mt-6 sm:text-lg">
          {loveConfig.hero.subcopy}
        </p>

        {/* Interactive handwritten margin whispers (clean scrapbook paper slips, not pills) */}
        <div className="hero-reveal parallax-mid mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:mt-7 sm:gap-x-6">
          {loveConfig.hero.floatingNotes.map((note, idx) => (
            <motion.button
              key={note}
              type="button"
              whileHover={{ scale: 1.09, rotate: idx % 2 === 0 ? -3 : 3 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => playSparkleChime(idx)}
              className="cursor-pointer border-b-2 border-dashed border-[#ffb2d4] pb-0.5 font-hand text-xl font-bold text-[#5c3b63] transition hover:border-[#d84b86] hover:text-[#d84b86] sm:text-2xl"
            >
              ✦ {note}
            </motion.button>
          ))}
        </div>

        {/* Showcase Framed Hero Illustration with Scrapbook Details & Parallax */}
        <div className="hero-reveal relative mt-9 w-full max-w-4xl sm:mt-11">
          <WashiTape
            color="pink"
            className="absolute -top-3.5 left-5 z-20 -rotate-12 sm:left-12"
          />
          <WashiTape
            color="lavender"
            className="absolute -top-3.5 right-5 z-20 rotate-12 sm:right-12"
          />

          <div className="parallax-fast absolute -right-1 -bottom-5 z-20 rotate-6 hidden sm:block sm:-right-6">
            <Sticker variant="stamp" label="PARA SIEMPRE" />
          </div>

          <div className="parallax-fast absolute -bottom-4 left-3 z-20 -rotate-3 sm:-bottom-5 sm:-left-5">
            <div className="glass-pastel flex items-center gap-2 rounded-2xl px-3.5 py-2 shadow-md sm:px-4 sm:py-2.5">
              <Heart className="h-4 w-4 fill-[#ff7eb6] text-[#ff7eb6]" />
              <span className="font-hand text-base font-bold text-[#3a223d] sm:text-lg">
                tú & yo bajo el mismo cielo
              </span>
            </div>
          </div>

          {/* Storybook Frame */}
          <motion.div
            whileHover={reducedMotion ? undefined : { scale: 1.01 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="relative overflow-hidden rounded-[1.75rem] border-[5px] border-white/95 bg-white shadow-[0_32px_70px_-24px_rgba(147,82,148,0.45)] sm:rounded-[2rem] sm:border-[6px]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9]">
              <img
                src={loveConfig.hero.heroImage}
                alt="Ilustración pastel de dos enamorados mirando un cielo color algodón de azúcar"
                className="parallax-hero-img h-full w-full object-cover will-change-transform"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#3a223d]/25 to-transparent" />
          </motion.div>
        </div>

        {/* Primary CTA */}
        <motion.button
          type="button"
          onClick={scrollNext}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          className="hero-reveal mt-11 inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-white/80 bg-gradient-to-r from-[#f168a3] via-[#c782f7] to-[#f48cb8] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_36px_-12px_rgba(216,75,134,0.6)] transition hover:brightness-105 sm:mt-12 sm:px-8 sm:py-4 sm:text-base"
        >
          <span>{loveConfig.hero.primaryCta}</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}

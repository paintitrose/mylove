import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { loveConfig } from '../../data/loveConfig';
import { WashiTape } from '../ui/WashiTape';
import { Sticker } from '../ui/Sticker';
import { useSound } from '../../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

function getCurrentMoonPhase(): { label: string; waxing: boolean } {
  const synodicMonth = 29.53058867;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
  const daysSince = (Date.now() - knownNewMoon) / 86400000;
  const phase = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const ratio = phase / synodicMonth;

  if (ratio < 0.06 || ratio >= 0.94) return { label: 'Luna Nueva', waxing: true };
  if (ratio < 0.22) return { label: 'Creciente Iluminada', waxing: true };
  if (ratio < 0.28) return { label: 'Cuarto Creciente', waxing: true };
  if (ratio < 0.46) return { label: 'Gibosa Creciente', waxing: true };
  if (ratio < 0.54) return { label: 'Luna Llena', waxing: true };
  if (ratio < 0.72) return { label: 'Gibosa Menguante', waxing: false };
  if (ratio < 0.78) return { label: 'Cuarto Menguante', waxing: false };
  return { label: 'Luna Menguante', waxing: false };
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  alpha: number;
  kind: 'heart' | 'petal' | 'star';
}

interface FloatingWhisper {
  id: number;
  text: string;
  offsetX: number;
}

const BURST_COLORS = ['#ff8ec0', '#ffd6e8', '#c6a7ff', '#ffe29e', '#98d5ff', '#ffb899'];

interface FinaleLoveLetterProps {
  recipientName: string;
  senderSignature: string;
  reducedMotion: boolean;
}

export function FinaleLoveLetter({
  recipientName,
  senderSignature,
  reducedMotion,
}: FinaleLoveLetterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const burstCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<BurstParticle[]>([]);
  const startBurstLoopRef = useRef<(() => void) | null>(null);

  const [heartbeats, setHeartbeats] = useState(1);
  const [moon] = useState(() => getCurrentMoonPhase());
  const [hugCount, setHugCount] = useState(0);
  const [pulseWaveId, setPulseWaveId] = useState(0);
  const [whispers, setWhispers] = useState<FloatingWhisper[]>([]);

  const { playFinaleHarp, playSparkleChime } = useSound();

  useEffect(() => {
    const id = window.setInterval(() => {
      setHeartbeats((b) => b + 1);
    }, 830);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.finale-paragraph', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.finale-letter-card',
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Pixel-exact HiDPI Celebration Overlay Canvas
  useEffect(() => {
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    const draw = () => {
      const list = particlesRef.current;
      if (list.length === 0) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.992;
        p.rotation += p.vr;
        p.alpha -= 0.008;

        if (p.alpha <= 0.02 || p.y > window.innerHeight + 60) {
          list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        if (p.kind === 'heart') {
          const s = p.size * 0.5;
          ctx.beginPath();
          ctx.moveTo(0, s * 0.7);
          ctx.bezierCurveTo(-s * 1.4, -s * 0.6, -s * 0.9, -s * 1.8, 0, -s * 0.7);
          ctx.bezierCurveTo(s * 0.9, -s * 1.8, s * 1.4, -s * 0.6, 0, s * 0.7);
          ctx.fill();
        } else if (p.kind === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.6, p.size * 0.32, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (list.length > 0) {
        rafId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        rafId = 0;
      }
    };

    startBurstLoopRef.current = () => {
      if (rafId === 0) {
        rafId = requestAnimationFrame(draw);
      }
    };

    return () => {
      startBurstLoopRef.current = null;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const currentMilestone = [...loveConfig.finale.hugMilestones]
    .reverse()
    .find((m) => hugCount >= m.threshold);

  const nextMilestone = loveConfig.finale.hugMilestones.find(
    (m) => hugCount < m.threshold
  );

  const promiseUnlocked = hugCount >= 10;

  const triggerCelebration = () => {
    const nextCount = hugCount + 1;
    setHugCount(nextCount);
    setPulseWaveId((id) => id + 1);

    // Spawn a floating whisper rising gently from the hug button
    const pool = loveConfig.finale.hugWhispers;
    const whisperText = pool[(nextCount - 1) % pool.length];
    const whisperId = Date.now() + nextCount;
    const offsetX = Math.round((Math.random() - 0.5) * 140);
    setWhispers((prev) => [...prev.slice(-4), { id: whisperId, text: whisperText, offsetX }]);
    window.setTimeout(() => {
      setWhispers((prev) => prev.filter((w) => w.id !== whisperId));
    }, 1700);

    const hitMilestone = loveConfig.finale.hugMilestones.find(
      (m) => m.threshold === nextCount
    );

    if (hitMilestone) {
      playFinaleHarp();
    } else {
      playSparkleChime(nextCount);
    }

    if (reducedMotion) return;

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.68;
    const baseCount = hitMilestone
      ? hitMilestone.extraBurst
      : window.innerWidth < 768
      ? 45
      : 72;
    const count = window.innerWidth < 768 ? Math.round(baseCount * 0.65) : baseCount;

    for (let i = 0; i < count; i += 1) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.1;
      const speed = 5.5 + Math.random() * 11;
      const roll = Math.random();
      particlesRef.current.push({
        x: cx + (Math.random() - 0.5) * 180,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 10 + Math.random() * 13,
        color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.14,
        alpha: 1,
        kind: roll > 0.45 ? 'heart' : roll > 0.16 ? 'petal' : 'star',
      });
    }
    startBurstLoopRef.current?.();
  };

  return (
    <section
      ref={sectionRef}
      id="para-siempre"
      className="relative overflow-x-clip px-4 pt-18 pb-28 sm:px-8 sm:pt-20"
    >
      {/* Celebration Overlay Canvas */}
      <canvas
        ref={burstCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />

      <div className="mx-auto max-w-4xl">
        {/* Sculpted Panoramic Astronomical & Heartbeat Keepsake Medallion */}
        <div className="relative mb-14 overflow-hidden rounded-[2.5rem] border-[3px] border-white/95 bg-gradient-to-br from-[#2d1e47] via-[#472b66] to-[#74447e] px-6 py-8 text-white shadow-[0_32px_70px_-24px_rgba(68,42,102,0.58)] sm:px-10 sm:py-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[1.85rem] border border-[#ffd8ec]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-10 h-44 w-44 rounded-full bg-[#ff9ec7]/28 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-12 h-48 w-48 rounded-full bg-[#a8dcff]/22 blur-3xl"
          />

          <div className="relative z-10 flex flex-col items-center gap-7 md:flex-row md:justify-between md:gap-6">
            {/* Left: Starry Moon Porthole */}
            <div className="flex items-center gap-4">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[#ffe6ba]/45 bg-[#201334]/75 shadow-[inset_0_0_20px_rgba(255,214,232,0.22)]">
                <svg viewBox="0 0 56 56" className="h-12 w-12" fill="none">
                  <circle cx="14" cy="14" r="1.2" fill="#ffffff" opacity="0.85" />
                  <circle cx="43" cy="18" r="1" fill="#ffd6e8" opacity="0.9" />
                  <circle cx="40" cy="41" r="1.2" fill="#ffe7a8" opacity="0.85" />
                  <path
                    d={
                      moon.waxing
                        ? 'M31 12 C20 13 13 21 14 31 C15 41 24 46 34 43 C38 42 41 39 43 36 C35 38 27 33 26 24 C25 19 27 14 31 12 Z'
                        : 'M25 12 C36 13 43 21 42 31 C41 41 32 46 22 43 C18 42 15 39 13 36 C21 38 29 33 30 24 C31 19 29 14 25 12 Z'
                    }
                    fill="#ffebb8"
                  />
                </svg>
              </div>
              <div className="text-left">
                <span className="font-hand text-xl font-bold text-[#ffd6e8]">
                  bajo el mismo cielo
                </span>
                <p className="font-display text-xl font-bold text-white">
                  {moon.label}
                </p>
                <p className="text-xs text-[#e9d7f5]/80">
                  la misma luna que nos mira hoy
                </p>
              </div>
            </div>

            {/* Center: Animated Live Heartbeat ECG Wave */}
            <div className="flex flex-1 flex-col items-center px-2">
              <svg
                viewBox="0 0 220 44"
                className="h-10 w-48 sm:w-56"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 24 H66 L76 24 L84 8 L94 38 L104 14 L112 29 L119 24 H218"
                  stroke="#ffb2d6"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.45"
                />
                <motion.path
                  d="M2 24 H66 L76 24 L84 8 L94 38 L104 14 L112 29 L119 24 H218"
                  stroke="#ffe6f2"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.4 }}
                  animate={{ pathLength: [0, 1, 1], opacity: [0.2, 1, 0.25] }}
                  transition={{
                    duration: 1.66,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </svg>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold tabular-nums text-[#ffe5b4]">
                  {heartbeats}
                </span>
                <span className="font-hand text-xl font-bold text-[#ffd6e8]">
                  latidos pensando en ti
                </span>
              </div>
            </div>

            {/* Right: Vintage Celestial Compass Seal */}
            <div className="flex items-center gap-3 md:flex-col md:items-end md:gap-1">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#ffd8ec]/40 bg-white/10">
                <svg viewBox="0 0 32 32" className="h-6 w-6 text-[#ffe3b0]" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="16" cy="16" r="11" strokeDasharray="2 2.5" opacity="0.7" />
                  <path d="M16 5L18.5 13.5L27 16L18.5 18.5L16 27L13.5 18.5L5 16L13.5 13.5Z" fill="currentColor" fillOpacity="0.25" />
                </svg>
              </div>
              <div className="text-left md:text-right">
                <p className="font-display text-lg font-bold text-white">
                  siempre cerca
                </p>
                <p className="font-hand text-lg font-semibold text-[#e6cfff]">
                  de corazón a corazón
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Heartfelt Love Letter Stationery Card */}
        <div
          className={`finale-letter-card notebook-paper relative rounded-[2.25rem] border-[5px] border-white px-5 py-11 transition-shadow duration-700 sm:rounded-[2.5rem] sm:border-[6px] sm:px-14 sm:py-16 ${
            hugCount >= 5
              ? 'shadow-[0_38px_90px_-18px_rgba(216,75,134,0.52)]'
              : 'shadow-[0_36px_80px_-24px_rgba(147,82,148,0.45)]'
          }`}
        >
          <WashiTape
            color="pink"
            className="absolute -top-3.5 left-8 -rotate-6 sm:left-12"
          />
          <WashiTape
            color="peach"
            className="absolute -top-3.5 right-8 rotate-6 sm:right-12"
          />

          <Sticker
            variant="blossom"
            className="animate-float-slow absolute -top-7 -right-5 hidden h-16 w-16 sm:block"
          />
          <Sticker
            variant="heart"
            className="animate-float-reverse absolute -bottom-7 -left-5 hidden h-16 w-16 sm:block"
          />

          <div className="text-center">
            <div className="flex items-center justify-center gap-3 text-[#d84b86]">
              <span className="font-display text-xl italic opacity-75">
                {loveConfig.finale.roman}
              </span>
              <span className="h-px w-8 bg-[#e5a8c9]" aria-hidden="true" />
              <span className="font-hand text-2xl font-bold">
                {loveConfig.finale.eyebrow}
              </span>
              <span className="h-px w-8 bg-[#e5a8c9]" aria-hidden="true" />
            </div>

            <h2 className="font-display mt-3 text-3xl font-bold text-[#3a223d] sm:text-5xl">
              {loveConfig.finale.title}
            </h2>
          </div>

          <div className="mt-8 space-y-6 text-[15px] leading-[2rem] font-medium text-[#472c4d] sm:mt-9 sm:text-lg">
            {loveConfig.finale.paragraphs.map((paragraph, i) => (
              <p key={i} className="finale-paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="finale-paragraph mt-10 border-t border-[#ebd9f5] pt-7 text-right">
            <p className="font-hand text-2xl font-semibold text-[#64456c]">
              {loveConfig.finale.closingLine}
            </p>
            <p className="font-hand mt-1 text-3xl font-bold text-[#d84b86] sm:text-4xl">
              {senderSignature} 💌
            </p>
          </div>

          {/* Interactive Virtual Hug Ritual (with floating whispers & glowing heartbeat aura — zero coupons) */}
          <div className="relative mt-11 flex flex-col items-center text-center">
            {/* Floating heart-whispers rising softly on every tap */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 inset-x-0 flex justify-center overflow-visible"
            >
              <AnimatePresence>
                {whispers.map((w) => (
                  <motion.span
                    key={w.id}
                    initial={{ opacity: 0, y: 18, x: w.offsetX, scale: 0.85 }}
                    animate={{ opacity: [0, 1, 0], y: -56, x: w.offsetX, scale: 1.04 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.65, ease: 'easeOut' }}
                    className="absolute font-hand text-2xl font-bold whitespace-nowrap text-[#d84b86] drop-shadow-xs"
                  >
                    ✦ {w.text}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            {/* Radiating heartbeat aura ring + Main Hug Button */}
            <div className="relative inline-flex items-center justify-center">
              {pulseWaveId > 0 && (
                <motion.span
                  key={pulseWaveId}
                  initial={{ scale: 0.9, opacity: 0.7 }}
                  animate={{ scale: 1.55, opacity: 0 }}
                  transition={{ duration: 0.95, ease: 'easeOut' }}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#ff9ec7]"
                />
              )}

              <motion.button
                type="button"
                onClick={triggerCelebration}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.93 }}
                className="relative z-10 inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-white bg-gradient-to-r from-[#ff7eb6] via-[#c782f7] to-[#ff9c87] px-7 py-4 text-sm font-bold text-white shadow-[0_20px_42px_-12px_rgba(216,75,134,0.65)] transition hover:brightness-105 sm:px-8 sm:text-base"
              >
                <Heart className="h-5 w-5 shrink-0 fill-white" />
                <span>
                  {hugCount > 0
                    ? loveConfig.finale.buttonTriggered
                    : loveConfig.finale.buttonIdle}
                </span>
              </motion.button>
            </div>

            {hugCount > 0 && (
              <motion.div
                key={currentMilestone?.badge ?? hugCount}
                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="mt-5 w-full max-w-md rounded-3xl border border-[#f2d6ea] bg-white/85 p-4 text-center shadow-xs"
              >
                <p className="font-hand text-2xl font-bold text-[#d84b86]">
                  Abrazos virtuales guardados: {hugCount}
                </p>

                {currentMilestone && (
                  <>
                    <p className="mt-1 text-xs font-extrabold tracking-wide text-[#8d5cd6] uppercase">
                      ✦ {currentMilestone.badge} ✦
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#5c3b63]">
                      {currentMilestone.message}
                    </p>
                  </>
                )}

                {nextMilestone && (
                  <p className="mt-2.5 text-[11px] font-semibold text-[#916d9c]">
                    Siguiente susurro en {nextMilestone.threshold - hugCount}{' '}
                    {nextMilestone.threshold - hugCount === 1
                      ? 'abrazo más'
                      : 'abrazos más'}{' '}
                    ({hugCount}/{nextMilestone.threshold})
                  </p>
                )}
              </motion.div>
            )}

            {/* 10-HUG POETIC REVEAL (deeply tender, non-materialistic) */}
            <AnimatePresence>
              {promiseUnlocked && (
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 210, damping: 20 }}
                  className="mt-7 w-full max-w-lg rounded-[2rem] border-2 border-[#f4cde3] bg-gradient-to-br from-[#fff5fa] via-[#f7ecff] to-[#fff9eb] p-6 text-center shadow-[0_22px_50px_-20px_rgba(216,75,134,0.38)]"
                >
                  <p className="font-hand text-xl font-bold text-[#d84b86]">
                    {loveConfig.finale.eternalPromise.eyebrow}
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-bold text-[#3a223d]">
                    {loveConfig.finale.eternalPromise.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#5a3b61]">
                    {loveConfig.finale.eternalPromise.message}
                  </p>
                  <p className="font-hand mt-3 text-xl font-bold text-[#8d5cd6]">
                    — solo para {recipientName}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Pure Intimate Closing Footer (zero commercial/link-generator clutter) */}
        <footer className="mt-14 text-center">
          <p className="font-hand text-2xl font-bold text-[#5c3b63]">
            {loveConfig.finale.footerNote}
          </p>
          <p className="mt-2 text-xs font-semibold text-[#8a6a94]">
            Hecho solo para {recipientName} ✦
          </p>
        </footer>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Copy, Heart, Link2, Sparkles, Ticket, X } from 'lucide-react';
import { loveConfig } from '../../data/loveConfig';
import { buildDedicationUrl } from '../../core/personalize';
import { WashiTape } from '../ui/WashiTape';
import { Sticker } from '../ui/Sticker';
import { useSound } from '../../hooks/useSound';

gsap.registerPlugin(ScrollTrigger);

/** Computes today's real lunar phase so ANY couple anywhere on Earth shares the exact same sky */
function getCurrentMoonPhase(): { emoji: string; label: string } {
  const synodicMonth = 29.53058867;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
  const daysSince = (Date.now() - knownNewMoon) / 86400000;
  const phase = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
  const ratio = phase / synodicMonth;

  if (ratio < 0.06 || ratio >= 0.94) return { emoji: '🌑', label: 'Luna Nueva' };
  if (ratio < 0.22) return { emoji: '🌒', label: 'Creciente Iluminada' };
  if (ratio < 0.28) return { emoji: '🌓', label: 'Cuarto Creciente' };
  if (ratio < 0.46) return { emoji: '🌔', label: 'Gibosa Creciente' };
  if (ratio < 0.54) return { emoji: '🌕', label: 'Luna Llena' };
  if (ratio < 0.72) return { emoji: '🌖', label: 'Gibosa Menguante' };
  if (ratio < 0.78) return { emoji: '🌗', label: 'Cuarto Menguante' };
  return { emoji: '🌘', label: 'Luna Menguante' };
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

  // Universal live long-distance heartbeats since she opened this page (~72 bpm)
  const [heartbeats, setHeartbeats] = useState(1);
  const [moon] = useState(() => getCurrentMoonPhase());
  const [hugCount, setHugCount] = useState(0);

  // Subtle GitHub Pages link personalizer modal
  const [showShareModal, setShowShareModal] = useState(false);
  const [customPara, setCustomPara] = useState('');
  const [customDe, setCustomDe] = useState('');
  const [copied, setCopied] = useState(false);

  const { playFinaleHarp, playSparkleChime, playSoftPop } = useSound();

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

  // Celebration overlay canvas loop
  useEffect(() => {
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    const draw = () => {
      rafId = requestAnimationFrame(draw);
      const list = particlesRef.current;
      if (list.length === 0) return;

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

      if (list.length === 0) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    draw();

    return () => {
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

  const goldenCouponUnlocked = hugCount >= 10;

  const triggerCelebration = () => {
    const nextCount = hugCount + 1;
    setHugCount(nextCount);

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
  };

  const generatedUrl =
    typeof window !== 'undefined'
      ? buildDedicationUrl(customPara, customDe)
      : '';

  const copyShareUrl = async () => {
    playSoftPop();
    try {
      await navigator.clipboard.writeText(generatedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback selection handled via readOnly input
    }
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
        className="pointer-events-none fixed inset-0 z-50"
      />

      <div className="mx-auto max-w-4xl">
        {/* Universal Long-Distance Live Sync Strip (Works for ANY couple on GitHub Pages!) */}
        <div className="mb-12 flex flex-col items-center text-center">
          <p className="font-hand text-2xl font-bold text-[#d84b86] sm:text-3xl">
            ✦ conectados bajo el mismo cielo ahora mismo ✦
          </p>

          <div className="mt-5 grid w-full max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-4">
            <div className="glass-pastel flex flex-col items-center justify-center rounded-3xl px-4 py-4">
              <span className="text-2xl">{moon.emoji}</span>
              <span className="font-display mt-1 text-lg font-bold text-[#3a223d]">
                {moon.label}
              </span>
              <span className="font-hand text-lg font-semibold text-[#8d5cd6]">
                la misma que ves hoy
              </span>
            </div>

            <div className="glass-pastel flex flex-col items-center justify-center rounded-3xl px-4 py-4">
              <Heart className="animate-heartbeat h-6 w-6 fill-[#ff7eb6] text-[#d84b86]" />
              <span className="font-display mt-1 text-2xl font-bold tabular-nums text-[#3a223d]">
                {heartbeats}
              </span>
              <span className="font-hand text-lg font-semibold text-[#d84b86]">
                latidos pensando en ti
              </span>
            </div>

            <div className="glass-pastel flex flex-col items-center justify-center rounded-3xl px-4 py-4">
              <span className="text-2xl">💌</span>
              <span className="font-display mt-1 text-2xl font-bold text-[#3a223d]">
                0 km
              </span>
              <span className="font-hand text-lg font-semibold text-[#64456c]">
                de corazón a corazón
              </span>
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

          {/* Interactive Virtual Hug Button + Tiered Secret Milestones */}
          <div className="mt-10 flex flex-col items-center text-center">
            <motion.button
              type="button"
              onClick={triggerCelebration}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.93 }}
              className="inline-flex cursor-pointer items-center gap-3 rounded-full border-2 border-white bg-gradient-to-r from-[#ff7eb6] via-[#c782f7] to-[#ff9c87] px-7 py-4 text-sm font-bold text-white shadow-[0_20px_42px_-12px_rgba(216,75,134,0.65)] transition hover:brightness-105 sm:px-8 sm:text-base"
            >
              <Heart className="h-5 w-5 shrink-0 fill-white" />
              <span>
                {hugCount > 0
                  ? loveConfig.finale.buttonTriggered
                  : loveConfig.finale.buttonIdle}
              </span>
            </motion.button>

            {/* Live Hug Counter & Milestone Progress */}
            {hugCount > 0 && (
              <motion.div
                key={currentMilestone?.badge ?? hugCount}
                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="mt-5 w-full max-w-md rounded-3xl border border-[#f2d6ea] bg-white/85 p-4 text-center shadow-xs"
              >
                <p className="font-hand text-2xl font-bold text-[#d84b86]">
                  Abrazos enviados: {hugCount} 🫂
                </p>

                {currentMilestone && (
                  <>
                    <p className="mt-1 text-xs font-extrabold tracking-wide text-[#8d5cd6] uppercase">
                      {currentMilestone.badge}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#5c3b63]">
                      {currentMilestone.message}
                    </p>
                  </>
                )}

                {nextMilestone && (
                  <p className="mt-2.5 text-[11px] font-semibold text-[#916d9c]">
                    ✨ Siguiente sorpresa en {nextMilestone.threshold - hugCount}{' '}
                    {nextMilestone.threshold - hugCount === 1
                      ? 'abrazo más'
                      : 'abrazos más'}{' '}
                    ({hugCount}/{nextMilestone.threshold})
                  </p>
                )}
              </motion.div>
            )}

            {/* 10-HUG EASTER EGG: Unlockable Golden Reunion Coupon */}
            <AnimatePresence>
              {goldenCouponUnlocked && (
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.9, rotate: -2 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: -0.8 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                  className="golden-ticket mt-7 w-full max-w-lg rounded-3xl p-6 text-center"
                >
                  <div className="flex items-center justify-center gap-2 text-[#d84b86]">
                    <Ticket className="h-4 w-4" />
                    <span className="font-hand text-xl font-bold">
                      {loveConfig.finale.goldenCoupon.eyebrow}
                    </span>
                    <Ticket className="h-4 w-4" />
                  </div>

                  <h3 className="font-display mt-2 text-2xl font-bold text-[#3a223d]">
                    {loveConfig.finale.goldenCoupon.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed font-medium text-[#5a3b61]">
                    {loveConfig.finale.goldenCoupon.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-dashed border-[#e29bc0] pt-3">
                    <span className="font-hand text-xl font-bold text-[#8d5cd6]">
                      A nombre de: {recipientName}
                    </span>
                    <span className="rounded-lg bg-white/85 px-3 py-1 font-mono text-xs font-bold tracking-widest text-[#d84b86]">
                      {loveConfig.finale.goldenCoupon.code}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sweet Closing Footer + Discreet Public Link Personalizer */}
        <footer className="mt-14 text-center">
          <p className="font-hand text-2xl font-bold text-[#5c3b63]">
            {loveConfig.finale.footerNote}
          </p>
          <p className="mt-2 text-xs font-semibold text-[#8a6a94]">
            Hecho solo para {recipientName} ✦
          </p>

          <button
            type="button"
            onClick={() => {
              playSoftPop();
              setShowShareModal(true);
            }}
            className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#9977a3] underline decoration-dotted underline-offset-4 transition hover:text-[#d84b86]"
          >
            <Link2 className="h-3.5 w-3.5" />
            <span>¿Quieres dedicar esta página con su nombre? Crea tu enlace</span>
          </button>
        </footer>
      </div>

      {/* Shareable Personalized Link Modal (100% static GitHub Pages compatible) */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowShareModal(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2f1a36]/50 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="personalize-modal-title"
              className="glass-pastel relative w-full max-w-md rounded-[2rem] bg-white/95 p-6 text-left shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                aria-label="Cerrar"
                className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#fff3f8] text-[#5c3b63] hover:bg-[#ffd6e8]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2 text-[#d84b86]">
                <Sparkles className="h-4 w-4" />
                <span className="font-hand text-xl font-bold">
                  personaliza tu dedicatoria
                </span>
              </div>

              <h3
                id="personalize-modal-title"
                className="font-display mt-1 text-2xl font-bold text-[#3a223d]"
              >
                Crea un enlace con sus nombres
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#64456c]">
                No guardamos ningún dato en servidores: todo viaja en tu enlace para que se lo envíes por WhatsApp.
              </p>

              <div className="mt-5 space-y-3.5">
                <label className="block">
                  <span className="text-xs font-bold text-[#5c3b63]">
                    ¿Cómo le dices de cariño? (Ej: Sofi, mi vida)
                  </span>
                  <input
                    type="text"
                    maxLength={32}
                    value={customPara}
                    onChange={(e) => setCustomPara(e.target.value)}
                    placeholder="mi amor"
                    className="mt-1 w-full rounded-2xl border border-[#ebd7f4] bg-white px-4 py-2.5 text-sm font-medium text-[#3a223d] outline-none focus:border-[#d84b86]"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold text-[#5c3b63]">
                    Tu firma al final de las cartas
                  </span>
                  <input
                    type="text"
                    maxLength={36}
                    value={customDe}
                    onChange={(e) => setCustomDe(e.target.value)}
                    placeholder="Tu novio que te adora"
                    className="mt-1 w-full rounded-2xl border border-[#ebd7f4] bg-white px-4 py-2.5 text-sm font-medium text-[#3a223d] outline-none focus:border-[#d84b86]"
                  />
                </label>
              </div>

              <div className="mt-5">
                <span className="text-[11px] font-bold text-[#7d5a87]">
                  Tu enlace listo para compartir:
                </span>
                <div className="mt-1.5 flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={generatedUrl}
                    onFocus={(e) => e.target.select()}
                    className="min-w-0 flex-1 rounded-xl border border-[#ebd7f4] bg-[#fff7fb] px-3 py-2 text-xs text-[#5c3b63]"
                  />
                  <button
                    type="button"
                    onClick={copyShareUrl}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-[#d84b86] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#c13c75]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

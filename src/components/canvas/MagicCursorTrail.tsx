import { useEffect, useRef } from 'react';

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
  shape: 'star' | 'heart' | 'dot';
  rotation: number;
  vr: number;
}

const COLORS = ['#ff8ec0', '#b898ff', '#ffb88c', '#8fd3ff', '#ffe07d'];

interface MagicCursorTrailProps {
  reducedMotion: boolean;
}

/**
 * Pixel-exact 2D Canvas sparkle & pastel heart trail following pointer motion and click bursts.
 * Explicitly locks CSS display dimensions to viewport pixels so HiDPI scaling never offsets coordinates.
 */
export function MagicCursorTrail({ reducedMotion }: MagicCursorTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sparkles: Sparkle[] = [];
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastEmit = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;

    const ensureLoop = () => {
      if (rafId !== 0) return;
      rafId = requestAnimationFrame(tick);
    };

    const spawn = (x: number, y: number, count: number, burst = false) => {
      for (let i = 0; i < count; i += 1) {
        if (sparkles.length > 120) sparkles.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = burst ? 1.2 + Math.random() * 3.2 : 0.25 + Math.random() * 0.75;
        const roll = Math.random();
        sparkles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 0.9 : 0.3),
          size: burst ? 4.8 + Math.random() * 5.5 : 3.2 + Math.random() * 4,
          alpha: 0.95,
          decay: burst ? 0.019 + Math.random() * 0.015 : 0.025 + Math.random() * 0.018,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          shape: roll > 0.65 ? 'heart' : roll > 0.28 ? 'star' : 'dot',
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.09,
        });
      }
      ensureLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastEmit < 32) return;
      lastEmit = now;
      spawn(e.clientX, e.clientY, 1, false);
    };

    const onPointerDown = (e: PointerEvent) => {
      spawn(e.clientX, e.clientY, 10, true);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    const drawStar = (s: Sparkle) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rotation);
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      const spikes = 4;
      const outer = s.size;
      const inner = s.size * 0.35;
      for (let i = 0; i < spikes * 2; i += 1) {
        const r = i % 2 === 0 ? outer : inner;
        const a = (i * Math.PI) / spikes;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawHeart = (s: Sparkle) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.rotation * 0.35);
      ctx.globalAlpha = s.alpha;
      ctx.fillStyle = s.color;
      const sz = s.size * 0.55;
      ctx.beginPath();
      ctx.moveTo(0, sz * 0.6);
      ctx.bezierCurveTo(-sz * 1.4, -sz * 0.6, -sz * 0.9, -sz * 1.8, 0, -sz * 0.7);
      ctx.bezierCurveTo(sz * 0.9, -sz * 1.8, sz * 1.4, -sz * 0.6, 0, sz * 0.6);
      ctx.fill();
      ctx.restore();
    };

    function tick() {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      ctx!.clearRect(0, 0, width, height);
      for (let i = sparkles.length - 1; i >= 0; i -= 1) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.032;
        s.alpha -= s.decay;
        s.rotation += s.vr;

        if (s.alpha <= 0.02) {
          sparkles.splice(i, 1);
          continue;
        }

        if (s.shape === 'star') drawStar(s);
        else if (s.shape === 'heart') drawHeart(s);
        else {
          ctx!.save();
          ctx!.globalAlpha = s.alpha;
          ctx!.fillStyle = s.color;
          ctx!.beginPath();
          ctx!.arc(s.x, s.y, s.size * 0.36, 0, Math.PI * 2);
          ctx!.fill();
          ctx!.restore();
        }
      }

      if (sparkles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}

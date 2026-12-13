import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes Lenis silky smooth scroll synced directly with GSAP ScrollTrigger's ticker.
 * Returns a cleanup teardown function.
 */
export function initSmoothScroll(reducedMotion: boolean): () => void {
  if (reducedMotion || typeof window === 'undefined') {
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.25,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.5,
  });

  lenis.on('scroll', ScrollTrigger.update);

  const rafTick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(rafTick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(rafTick);
    lenis.destroy();
  };
}

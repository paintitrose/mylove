import { useEffect, useState } from 'react';

export type PerformanceTier = 'high' | 'lite';

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

function detectInitialTier(reducedMotion: boolean): PerformanceTier {
  if (reducedMotion || typeof window === 'undefined') return 'lite';

  const nav = navigator as NavigatorWithHints;
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
  const lowRam = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const lowCpu =
    typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
  const saveData = Boolean(nav.connection?.saveData);
  const slowNet =
    nav.connection?.effectiveType === '2g' ||
    nav.connection?.effectiveType === 'slow-2g';

  // On budget mobile hardware or data-saver, start directly in lightweight 60fps mode
  if (saveData || slowNet || (isTouchDevice && (lowRam || lowCpu))) {
    return 'lite';
  }

  return 'high';
}

/**
 * Automatic adaptive performance tier for low-end mobile devices:
 * 1) Inspects hardware hints (deviceMemory, hardwareConcurrency, saveData, reducedMotion)
 * 2) Runs a brief non-intrusive FPS check right after mount; if sustained FPS < 30 on touch
 *    devices (e.g. older iPhones that hide deviceMemory), gracefully downshifts to 'lite'.
 */
export function usePerformanceTier(reducedMotion: boolean): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>(() =>
    detectInitialTier(reducedMotion)
  );

  useEffect(() => {
    if (reducedMotion) {
      setTier('lite');
      return;
    }

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouch || tier === 'lite') return;

    // 1.8s passive frame-rate probe on touch devices to catch older iOS / unthrottled budget GPUs
    let frames = 0;
    let rafId = 0;
    const start = performance.now();

    const probe = (now: number) => {
      frames += 1;
      const elapsed = now - start;
      if (elapsed < 1800) {
        rafId = requestAnimationFrame(probe);
      } else {
        const fps = (frames * 1000) / elapsed;
        if (fps < 30) {
          setTier('lite');
        }
      }
    };

    const delayId = window.setTimeout(() => {
      rafId = requestAnimationFrame(probe);
    }, 1200);

    return () => {
      window.clearTimeout(delayId);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, tier]);

  // Toggle .perf-lite on <html> so CSS disables expensive backdrop-filter blur automatically
  useEffect(() => {
    const root = document.documentElement;
    if (tier === 'lite') {
      root.classList.add('perf-lite');
    } else {
      root.classList.remove('perf-lite');
    }
    return () => root.classList.remove('perf-lite');
  }, [tier]);

  return tier;
}

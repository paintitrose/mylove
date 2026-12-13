import { useEffect, useRef } from 'react';

interface DreamyBackdropCanvasProps {
  reducedMotion: boolean;
  liteMode?: boolean;
}

/**
 * Lazily imports tree-shaken Three.js WebGL backdrop ONLY on capable ('high') devices.
 * On low-end mobile phones ('liteMode'), Three.js is NEVER fetched or parsed at all,
 * keeping initial paint instant and runtime at a steady 60fps via CSS aurora.
 */
export function DreamyBackdropCanvas({
  reducedMotion,
  liteMode = false,
}: DreamyBackdropCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (liteMode) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    void import('./startDreamyWebGL').then(({ startDreamyWebGL }) => {
      if (cancelled || !container) return;
      teardown = startDreamyWebGL(container, reducedMotion);
    });

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [reducedMotion, liteMode]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pastel-aurora-lite pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    />
  );
}

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { loveConfig } from './data/loveConfig';
import { getDedicationFromUrl } from './core/personalize';
import { soundEngine } from './core/audio/soundEngine';
import { initSmoothScroll } from './core/motion/smoothScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { usePerformanceTier } from './hooks/usePerformanceTier';
import { DreamyBackdropCanvas } from './components/canvas/DreamyBackdropCanvas';
import { MagicCursorTrail } from './components/canvas/MagicCursorTrail';
import { ScrollProgressRibbon } from './components/ui/ScrollProgressRibbon';
import { FloatingCassettePlayer } from './components/ui/FloatingCassettePlayer';
import { EnvelopeGate } from './components/sections/EnvelopeGate';
import { HeroParallax } from './components/sections/HeroParallax';
import { DistanceVerticalParallax } from './components/sections/DistanceVerticalParallax';
import { ScrapbookHorizontal } from './components/sections/ScrapbookHorizontal';
import { VinylMixtapeDedication } from './components/sections/VinylMixtapeDedication';
import { ReunionEditorialParallax } from './components/sections/ReunionEditorialParallax';
import { PolaroidDesk } from './components/sections/PolaroidDesk';
import { ConstellationJar } from './components/sections/ConstellationJar';
import { OpenWhenEnvelopes } from './components/sections/OpenWhenEnvelopes';
import { FinaleLoveLetter } from './components/sections/FinaleLoveLetter';

export default function App() {
  const [entered, setEntered] = useState(false);
  const reducedMotion = useReducedMotion();
  const perfTier = usePerformanceTier(reducedMotion);
  const isLiteMode = perfTier === 'lite';
  const dedication = useMemo(() => getDedicationFromUrl(), []);

  useEffect(() => {
    soundEngine.configureCustomTrack(loveConfig.audio.customTrackUrl);
    if (dedication.isPersonalized) {
      document.title = `Para ${dedication.recipient} 💌`;
    }
  }, [dedication]);

  useEffect(() => {
    if (!entered) return;
    // On low-end mobile devices (isLiteMode), rely on native OS 60fps touch scrolling instead of JS Lenis
    const cleanup = initSmoothScroll(reducedMotion || isLiteMode);
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 380);
    void document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });
    return () => {
      window.clearTimeout(refreshTimer);
      cleanup();
    };
  }, [entered, reducedMotion, isLiteMode]);

  return (
    <div className="paper-grain relative min-h-screen text-[#3a223d]">
      {/* Persistent Three.js WebGL Pastel Aurora (auto-switches to lightweight CSS aurora on low-end phones) */}
      <DreamyBackdropCanvas reducedMotion={reducedMotion} liteMode={isLiteMode} />

      {/* Pixel-exact Sparkle & Pastel Heart Cursor Trail (auto-disabled in lite mode) */}
      <MagicCursorTrail reducedMotion={reducedMotion || isLiteMode} />

      {/* Act 0: Pure Wax-Sealed Envelope Gate with Dive-Into-Letter Zoom Transition */}
      <AnimatePresence>
        {!entered && (
          <EnvelopeGate
            recipientName={dedication.recipient}
            onUnlockAudio={() => soundEngine.unlockAndStart()}
            onComplete={() => setEntered(true)}
          />
        )}
      </AnimatePresence>

      {/* Main Experience emerging seamlessly from inside the opened letter */}
      {entered && (
        <>
          <ScrollProgressRibbon recipientName={dedication.recipient} />
          <FloatingCassettePlayer />

          <motion.main
            initial={reducedMotion ? false : { opacity: 0, scale: 0.965 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            <HeroParallax
              recipientName={dedication.recipient}
              isPersonalized={dedication.isPersonalized}
              reducedMotion={reducedMotion}
            />
            <DistanceVerticalParallax reducedMotion={reducedMotion} />
            <ScrapbookHorizontal reducedMotion={reducedMotion} />

            {/* ==============================================================
                MÓDULO OPCIONAL PARA NOVIO MELÓMANO (Tocadiscos de Vinilo)
                Para otras parejas, simplemente comenta la siguiente línea:
                ============================================================== */}
            <VinylMixtapeDedication />

            <ReunionEditorialParallax reducedMotion={reducedMotion} />
            <PolaroidDesk reducedMotion={reducedMotion} />
            <ConstellationJar recipientName={dedication.recipient} />
            <OpenWhenEnvelopes senderSignature={dedication.sender} />
            <FinaleLoveLetter
              recipientName={dedication.recipient}
              senderSignature={dedication.sender}
              reducedMotion={reducedMotion}
            />
          </motion.main>
        </>
      )}
    </div>
  );
}

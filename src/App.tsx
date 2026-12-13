import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { loveConfig } from './data/loveConfig';
import { getDedicationFromUrl } from './core/personalize';
import { soundEngine } from './core/audio/soundEngine';
import { initSmoothScroll } from './core/motion/smoothScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { DreamyBackdropCanvas } from './components/canvas/DreamyBackdropCanvas';
import { MagicCursorTrail } from './components/canvas/MagicCursorTrail';
import { ScrollProgressRibbon } from './components/ui/ScrollProgressRibbon';
import { FloatingCassettePlayer } from './components/ui/FloatingCassettePlayer';
import { EnvelopeGate } from './components/sections/EnvelopeGate';
import { HeroParallax } from './components/sections/HeroParallax';
import { DistanceVerticalParallax } from './components/sections/DistanceVerticalParallax';
import { ScrapbookHorizontal } from './components/sections/ScrapbookHorizontal';
import { ReunionEditorialParallax } from './components/sections/ReunionEditorialParallax';
import { PolaroidDesk } from './components/sections/PolaroidDesk';
import { ConstellationJar } from './components/sections/ConstellationJar';
import { OpenWhenEnvelopes } from './components/sections/OpenWhenEnvelopes';
import { FinaleLoveLetter } from './components/sections/FinaleLoveLetter';

export default function App() {
  const [entered, setEntered] = useState(false);
  const reducedMotion = useReducedMotion();
  const dedication = useMemo(() => getDedicationFromUrl(), []);

  useEffect(() => {
    soundEngine.configureCustomTrack(loveConfig.audio.customTrackUrl);
    if (dedication.isPersonalized) {
      document.title = `Para ${dedication.recipient} 💌`;
    }
  }, [dedication]);

  useEffect(() => {
    if (!entered) return;
    const cleanup = initSmoothScroll(reducedMotion);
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
  }, [entered, reducedMotion]);

  const handleOpenPortal = async () => {
    await soundEngine.unlockAndStart();
    // Allow full 2-stage wax seal pop -> flap swing -> letter rise before dissolving
    window.setTimeout(() => {
      setEntered(true);
    }, 920);
  };

  return (
    <div className="paper-grain relative min-h-screen text-[#3a223d]">
      {/* Persistent Three.js WebGL Pastel Aurora & Floating 3D Petals */}
      <DreamyBackdropCanvas reducedMotion={reducedMotion} />

      {/* Sparkle & Pastel Heart Cursor Trail */}
      <MagicCursorTrail reducedMotion={reducedMotion} />

      {/* Act 0: Wax-Sealed Envelope Gate */}
      <AnimatePresence>
        {!entered && (
          <EnvelopeGate
            recipientName={dedication.recipient}
            onOpen={handleOpenPortal}
          />
        )}
      </AnimatePresence>

      {/* Main 8-Act Romantic Experience */}
      {entered && (
        <>
          <ScrollProgressRibbon recipientName={dedication.recipient} />
          <FloatingCassettePlayer />

          <main className="relative z-10">
            <HeroParallax
              recipientName={dedication.recipient}
              isPersonalized={dedication.isPersonalized}
              reducedMotion={reducedMotion}
            />
            <DistanceVerticalParallax reducedMotion={reducedMotion} />
            <ScrapbookHorizontal reducedMotion={reducedMotion} />
            <ReunionEditorialParallax reducedMotion={reducedMotion} />
            <PolaroidDesk reducedMotion={reducedMotion} />
            <ConstellationJar />
            <OpenWhenEnvelopes senderSignature={dedication.sender} />
            <FinaleLoveLetter
              recipientName={dedication.recipient}
              senderSignature={dedication.sender}
              reducedMotion={reducedMotion}
            />
          </main>
        </>
      )}
    </div>
  );
}

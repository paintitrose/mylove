import { useEffect, useState } from 'react';
import { soundEngine, type SoundState } from '../core/audio/soundEngine';

export function useSound() {
  const [state, setState] = useState<SoundState>(() => soundEngine.getState());

  useEffect(() => {
    return soundEngine.subscribe(setState);
  }, []);

  return {
    ...state,
    unlockAndStart: () => soundEngine.unlockAndStart(),
    togglePlay: () => soundEngine.togglePlay(),
    toggleMute: () => soundEngine.toggleMute(),
    setVolume: (v: number) => soundEngine.setVolume(v),
    playSoftPop: () => soundEngine.playSoftPop(),
    playWaxSealPop: () => soundEngine.playWaxSealPop(),
    playPaperRustle: () => soundEngine.playPaperRustle(),
    playSparkleChime: (i?: number) => soundEngine.playSparkleChime(i),
    playFinaleHarp: () => soundEngine.playFinaleHarp(),
  };
}

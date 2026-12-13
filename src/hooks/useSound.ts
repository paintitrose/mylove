import { useEffect, useState } from 'react';
import {
  soundEngine,
  type SoundState,
  type SynthMoodId,
} from '../core/audio/soundEngine';

export function useSound() {
  const [state, setState] = useState<SoundState>(() => soundEngine.getState());

  useEffect(() => {
    return soundEngine.subscribe(setState);
  }, []);

  return {
    ...state,
    unlockAndStart: () => soundEngine.unlockAndStart(),
    playVinylTrack: (opts: {
      id: string;
      audioUrl?: string | null;
      fallbackMood: SynthMoodId;
      title: string;
      artist: string;
      crossfadeMs?: number;
      onTrackAboutToEnd?: () => void;
    }) => soundEngine.playVinylTrack(opts),
    returnToMainBackground: (ms?: number) =>
      soundEngine.returnToMainBackground(ms),
    togglePlay: () => soundEngine.togglePlay(),
    toggleMute: () => soundEngine.toggleMute(),
    setVolume: (v: number) => soundEngine.setVolume(v),
    playSoftPop: () => soundEngine.playSoftPop(),
    playVinylNeedleDrop: () => soundEngine.playVinylNeedleDrop(),
    playWaxSealPop: () => soundEngine.playWaxSealPop(),
    playPaperRustle: () => soundEngine.playPaperRustle(),
    playSparkleChime: (i?: number) => soundEngine.playSparkleChime(i),
    playFinaleHarp: () => soundEngine.playFinaleHarp(),
  };
}

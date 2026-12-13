/**
 * Studio-Grade Audio Engine with Smooth Crossfading:
 * - Main background song (custom MP3 like Apocalypse, or procedural lo-fi synth)
 * - Dedicated Vinyl Preview Track channel with real MP3 snippet support + smooth 1s crossfade
 * - Automatically ducks/pauses the main song when a vinyl track plays (remembering exact timestamp)
 *   and smoothly crossfades the main song BACK IN when the vinyl track finishes or pauses.
 * - Full tactile Web Audio API SFX suite (wax seal, paper rustle, needle drop, chimes, harp).
 */

export type AudioSourceMode = 'synth' | 'custom' | 'vinyl';
export type SynthMoodId = 'clouds' | 'sunset' | 'midnight' | 'rain';

export interface SoundState {
  isUnlocked: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  mode: AudioSourceMode;
  hasCustomTrack: boolean;
  activeMood: SynthMoodId;
  activeVinylTrackId: string | null;
  activeTrackTitle: string | null;
  activeTrackArtist: string | null;
}

type Listener = (state: SoundState) => void;

interface MoodPreset {
  tempoMs: number;
  chords: number[][];
  scale: number[];
  padFilterHz: number;
  waveform: OscillatorType;
}

const MOOD_PRESETS: Record<SynthMoodId, MoodPreset> = {
  clouds: {
    tempoMs: 1050,
    padFilterHz: 920,
    waveform: 'triangle',
    chords: [
      [174.61, 220.0, 261.63, 329.63, 392.0],
      [164.81, 196.0, 246.94, 293.66, 392.0],
      [146.83, 174.61, 220.0, 261.63, 329.63],
      [130.81, 164.81, 196.0, 246.94, 293.66],
    ],
    scale: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5],
  },
  sunset: {
    tempoMs: 880,
    padFilterHz: 1120,
    waveform: 'sine',
    chords: [
      [196.0, 246.94, 293.66, 369.99, 440.0],
      [164.81, 196.0, 246.94, 293.66, 369.99],
      [130.81, 164.81, 196.0, 246.94, 293.66],
      [146.83, 185.0, 220.0, 261.63, 329.63],
    ],
    scale: [587.33, 659.25, 739.99, 783.99, 880.0, 1174.66],
  },
  midnight: {
    tempoMs: 1180,
    padFilterHz: 780,
    waveform: 'sine',
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [146.83, 174.61, 220.0, 261.63],
      [116.54, 146.83, 174.61, 220.0],
      [130.81, 164.81, 196.0, 261.63],
    ],
    scale: [523.25, 587.33, 698.46, 783.99, 880.0, 1046.5],
  },
  rain: {
    tempoMs: 980,
    padFilterHz: 840,
    waveform: 'triangle',
    chords: [
      [155.56, 196.0, 233.08, 293.66, 349.23],
      [130.81, 155.56, 196.0, 233.08, 293.66],
      [174.61, 207.65, 261.63, 311.13, 392.0],
      [116.54, 155.56, 196.0, 233.08, 261.63],
    ],
    scale: [466.16, 523.25, 587.33, 622.25, 698.46, 783.99],
  },
};

const PENTATONIC_NOTES = [
  523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98,
];

function fadeAudioElement(
  el: HTMLAudioElement,
  toVolume: number,
  durationMs: number,
  onDone?: () => void
): () => void {
  const fromVolume = el.volume;
  const start = performance.now();
  let rafId = 0;
  let cancelled = false;

  const step = (now: number) => {
    if (cancelled) return;
    const t = Math.min(1, (now - start) / Math.max(1, durationMs));
    // Smooth equal-power ease
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    el.volume = Math.max(0, Math.min(1, fromVolume + (toVolume - fromVolume) * eased));

    if (t < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      onDone?.();
    }
  };

  rafId = requestAnimationFrame(step);
  return () => {
    cancelled = true;
    cancelAnimationFrame(rafId);
  };
}

class PastelSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;

  private loopTimer: number | null = null;
  private chordStep = 0;
  private arpStep = 0;

  // Main background audio channel (e.g. Apocalypse)
  private mainAudioEl: HTMLAudioElement | null = null;
  private mainTrackUrl: string | null = null;
  private cancelMainFade: (() => void) | null = null;

  // Vinyl preview audio channel (crossfades smoothly between snippets)
  private vinylAudioEl: HTMLAudioElement | null = null;
  private cancelVinylFade: (() => void) | null = null;
  private vinylRequestToken = 0;

  private state: SoundState = {
    isUnlocked: false,
    isPlaying: false,
    isMuted: false,
    volume: 0.65,
    mode: 'synth',
    hasCustomTrack: false,
    activeMood: 'clouds',
    activeVinylTrackId: null,
    activeTrackTitle: null,
    activeTrackArtist: null,
  };

  private listeners = new Set<Listener>();

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx) return;
        if (document.hidden && this.state.isPlaying) {
          this.ctx.suspend().catch(() => {});
          this.mainAudioEl?.pause();
          this.vinylAudioEl?.pause();
        } else if (!document.hidden && this.state.isPlaying && !this.state.isMuted) {
          this.ctx.resume().catch(() => {});
          if (this.state.mode === 'custom') {
            this.mainAudioEl?.play().catch(() => {});
          } else if (this.state.mode === 'vinyl' && this.vinylAudioEl) {
            this.vinylAudioEl.play().catch(() => {});
          }
        }
      });
    }
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener({ ...this.state });
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getState(): SoundState {
    return { ...this.state };
  }

  private emit(): void {
    const snapshot = { ...this.state };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  private getTargetMusicVol(): number {
    return this.state.isMuted ? 0 : this.state.volume * 0.72;
  }

  public configureCustomTrack(url: string | null): void {
    this.mainTrackUrl = url;
    this.state.hasCustomTrack = Boolean(url);
    if (url && this.state.mode !== 'vinyl') {
      this.state.mode = 'custom';
    }
    this.emit();
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = this.state.isMuted ? 0 : this.state.volume;
    masterGain.connect(ctx.destination);

    const musicGain = ctx.createGain();
    musicGain.gain.value = 0.55;
    musicGain.connect(masterGain);

    const sfxGain = ctx.createGain();
    sfxGain.gain.value = 0.85;
    sfxGain.connect(masterGain);

    const delayNode = ctx.createDelay(1.2);
    delayNode.delayTime.value = 0.38;

    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 1850;

    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.34;

    delayNode.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayFilter.connect(musicGain);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.musicGain = musicGain;
    this.sfxGain = sfxGain;
    this.delayNode = delayNode;

    return ctx;
  }

  public async unlockAndStart(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.state.isUnlocked = true;
    this.playWaxSealPop();

    if (this.mainTrackUrl) {
      const loaded = await this.fadeInMainTrack(1100);
      if (!loaded) {
        this.state.mode = 'synth';
        this.state.hasCustomTrack = false;
        this.startAmbientLoop();
      }
    } else {
      this.startAmbientLoop();
    }

    this.state.isPlaying = true;
    this.emit();
  }

  private async fadeInMainTrack(durationMs = 1000): Promise<boolean> {
    if (!this.mainTrackUrl) return false;
    try {
      if (!this.mainAudioEl) {
        this.mainAudioEl = new Audio(this.mainTrackUrl);
        this.mainAudioEl.loop = true;
        this.mainAudioEl.preload = 'metadata';
        this.mainAudioEl.volume = 0;
      }
      this.cancelMainFade?.();
      await this.mainAudioEl.play();
      this.state.mode = 'custom';
      this.cancelMainFade = fadeAudioElement(
        this.mainAudioEl,
        this.getTargetMusicVol(),
        durationMs
      );
      return true;
    } catch {
      return false;
    }
  }

  private fadeOutMainTrack(durationMs = 850): void {
    if (!this.mainAudioEl || this.mainAudioEl.paused) return;
    this.cancelMainFade?.();
    const el = this.mainAudioEl;
    this.cancelMainFade = fadeAudioElement(el, 0, durationMs, () => {
      el.pause();
    });
  }

  private fadeOutVinylTrack(durationMs = 800): void {
    if (!this.vinylAudioEl) return;
    this.cancelVinylFade?.();
    const oldEl = this.vinylAudioEl;
    this.vinylAudioEl = null;
    fadeAudioElement(oldEl, 0, durationMs, () => {
      oldEl.pause();
      oldEl.src = '';
    });
  }

  /**
   * Plays a dedicated Vinyl Turntable track with true overlapping crossfade:
   * 1) Smoothly fades out main background song (preserving its timestamp!)
   * 2) Crossfades out any previous vinyl track while the new one fades IN
   * 3) ~1.5s BEFORE the snippet ends, fires `onTrackAboutToEnd()` so the turntable
   *    can crossfade seamlessly into the NEXT track in the queue (zero dead silence!)
   */
  public async playVinylTrack(options: {
    id: string;
    audioUrl?: string | null;
    fallbackMood: SynthMoodId;
    title: string;
    artist: string;
    crossfadeMs?: number;
    onTrackAboutToEnd?: () => void;
  }): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const fadeMs = options.crossfadeMs ?? 1250;
    const token = ++this.vinylRequestToken;
    this.state.isUnlocked = true;
    this.state.activeVinylTrackId = options.id;
    this.state.activeMood = options.fallbackMood;
    this.state.activeTrackTitle = options.title;
    this.state.activeTrackArtist = options.artist;

    this.playVinylNeedleDrop();

    // Smoothly duck & pause main background track (keeping its exact playback position)
    this.fadeOutMainTrack(fadeMs);
    // Smoothly fade out any previous vinyl audio element simultaneously
    this.fadeOutVinylTrack(fadeMs);
    this.stopAmbientLoop();

    if (options.audioUrl) {
      try {
        const nextEl = new Audio(options.audioUrl);
        nextEl.preload = 'auto';
        nextEl.volume = 0;

        let handoffTriggered = false;
        const triggerNext = () => {
          if (handoffTriggered || this.vinylAudioEl !== nextEl) return;
          handoffTriggered = true;
          if (options.onTrackAboutToEnd) {
            options.onTrackAboutToEnd();
          } else {
            void this.returnToMainBackground(1100);
          }
        };

        // Start crossfading into the next track ~1.5s before this clip ends
        nextEl.addEventListener('timeupdate', () => {
          if (
            !handoffTriggered &&
            Number.isFinite(nextEl.duration) &&
            nextEl.duration > 2.5 &&
            nextEl.duration - nextEl.currentTime <= 1.5
          ) {
            triggerNext();
          }
        });

        // Safety fallback if the clip is shorter than 2.5s or timeupdate skips the window
        nextEl.addEventListener('ended', triggerNext);

        await nextEl.play();

        if (token !== this.vinylRequestToken) {
          nextEl.pause();
          return;
        }

        this.vinylAudioEl = nextEl;
        this.state.mode = 'vinyl';
        this.state.isPlaying = true;
        this.cancelVinylFade = fadeAudioElement(
          nextEl,
          this.getTargetMusicVol(),
          fadeMs
        );
        this.emit();
        return;
      } catch {
        if (token !== this.vinylRequestToken) return;
      }
    }

    this.chordStep = 0;
    this.arpStep = 0;
    this.state.mode = 'synth';
    this.state.isPlaying = true;
    this.startAmbientLoop();
    this.emit();
  }

  /**
   * Smoothly crossfades out the vinyl preview and resumes the main background song
   * (e.g. Apocalypse) right from where it paused!
   */
  public async returnToMainBackground(crossfadeMs = 1050): Promise<void> {
    this.vinylRequestToken += 1;
    this.fadeOutVinylTrack(crossfadeMs);
    this.stopAmbientLoop();

    this.state.activeVinylTrackId = null;
    this.state.activeTrackTitle = null;
    this.state.activeTrackArtist = null;

    if (this.mainTrackUrl) {
      const ok = await this.fadeInMainTrack(crossfadeMs);
      if (ok) {
        this.state.isPlaying = true;
        this.emit();
        return;
      }
    }

    this.state.mode = 'synth';
    this.state.activeMood = 'clouds';
    this.state.isPlaying = true;
    this.startAmbientLoop();
    this.emit();
  }

  public togglePlay(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (!this.state.isUnlocked) {
      void this.unlockAndStart();
      return;
    }

    if (this.state.isPlaying) {
      this.stopAmbientLoop();
      this.mainAudioEl?.pause();
      this.vinylAudioEl?.pause();
      this.state.isPlaying = false;
    } else {
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      if (this.state.mode === 'vinyl' && this.vinylAudioEl) {
        void this.vinylAudioEl.play().catch(() => {});
      } else if (this.state.mode === 'custom' && this.mainAudioEl) {
        void this.mainAudioEl.play().catch(() => {
          this.state.mode = 'synth';
          this.startAmbientLoop();
        });
      } else {
        this.startAmbientLoop();
      }
      this.state.isPlaying = true;
    }

    this.emit();
  }

  public toggleMute(): void {
    this.state.isMuted = !this.state.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.state.isMuted ? 0 : this.state.volume,
        this.ctx.currentTime,
        0.08
      );
    }
    const vol = this.getTargetMusicVol();
    if (this.mainAudioEl && !this.mainAudioEl.paused) {
      this.mainAudioEl.volume = vol;
    }
    if (this.vinylAudioEl && !this.vinylAudioEl.paused) {
      this.vinylAudioEl.volume = vol;
    }
    this.emit();
  }

  public setVolume(value: number): void {
    const clamped = Math.max(0, Math.min(1, value));
    this.state.volume = clamped;
    if (clamped > 0 && this.state.isMuted) {
      this.state.isMuted = false;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.state.isMuted ? 0 : clamped,
        this.ctx.currentTime,
        0.05
      );
    }
    const vol = this.getTargetMusicVol();
    if (this.mainAudioEl && !this.mainAudioEl.paused) {
      this.mainAudioEl.volume = vol;
    }
    if (this.vinylAudioEl && !this.vinylAudioEl.paused) {
      this.vinylAudioEl.volume = vol;
    }
    this.emit();
  }

  private startAmbientLoop(): void {
    if (this.loopTimer !== null) return;
    const preset = MOOD_PRESETS[this.state.activeMood];
    this.scheduleChord();
    this.loopTimer = window.setInterval(() => {
      if (!this.state.isPlaying || this.state.isMuted || document.hidden) return;
      if (this.arpStep % 4 === 0) {
        this.scheduleChord();
      }
      this.scheduleKalimbaDrop();
      this.arpStep += 1;
    }, preset.tempoMs);
  }

  private stopAmbientLoop(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private scheduleChord(): void {
    if (!this.ctx || !this.musicGain) return;
    const preset = MOOD_PRESETS[this.state.activeMood];
    const now = this.ctx.currentTime;
    const chord = preset.chords[this.chordStep % preset.chords.length];
    this.chordStep += 1;

    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.musicGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : preset.waveform;
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 4.5, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(preset.padFilterHz, now);
      filter.frequency.exponentialRampToValueAtTime(480, now + 4.0);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(idx === 0 ? 0.08 : 0.042, now + 0.8);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 4.3);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.musicGain);

      osc.start(now + idx * 0.045);
      osc.stop(now + 4.5);
    });
  }

  private scheduleKalimbaDrop(): void {
    if (!this.ctx || !this.musicGain || !this.delayNode) return;
    if (Math.random() < 0.24) return;

    const preset = MOOD_PRESETS[this.state.activeMood];
    const now = this.ctx.currentTime;
    const note = preset.scale[Math.floor(Math.random() * preset.scale.length)];

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.052, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(env);
    env.connect(this.musicGain);
    env.connect(this.delayNode);

    osc.start(now);
    osc.stop(now + 1.45);
  }

  // ===========================================================================
  // INTERACTIVE TACTILE SFX SUITE
  // ===========================================================================

  public playSoftPop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.state.isMuted) return;
    if (ctx.state === 'suspended') void ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.085);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.11, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public playVinylNeedleDrop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.state.isMuted) return;
    if (ctx.state === 'suspended') void ctx.resume();

    const now = ctx.currentTime;
    const dur = 0.16;
    const size = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < size; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (size * 0.35)) * 0.55;
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    filter.Q.value = 1.2;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.14, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    src.start(now);
  }

  public playWaxSealPop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.state.isMuted) return;
    if (ctx.state === 'suspended') void ctx.resume();

    const now = ctx.currentTime;
    const popOsc = ctx.createOscillator();
    const popEnv = ctx.createGain();
    popOsc.type = 'triangle';
    popOsc.frequency.setValueAtTime(220, now);
    popOsc.frequency.exponentialRampToValueAtTime(520, now + 0.07);
    popEnv.gain.setValueAtTime(0.001, now);
    popEnv.gain.linearRampToValueAtTime(0.16, now + 0.015);
    popEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    popOsc.connect(popEnv);
    popEnv.connect(this.sfxGain);
    popOsc.start(now);
    popOsc.stop(now + 0.13);

    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      const t = now + 0.06 + i * 0.065;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.09, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      osc.connect(env);
      env.connect(this.sfxGain!);
      if (this.delayNode) env.connect(this.delayNode);
      osc.start(t);
      osc.stop(t + 0.95);
    });
  }

  public playPaperRustle(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.state.isMuted) return;
    if (ctx.state === 'suspended') void ctx.resume();

    const now = ctx.currentTime;
    const duration = 0.19;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1650, now);
    filter.frequency.exponentialRampToValueAtTime(2900, now + duration);
    filter.Q.value = 1.4;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.09, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);

    noise.start(now);
    noise.stop(now + duration);
  }

  public playSparkleChime(index = 0): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.state.isMuted) return;
    if (ctx.state === 'suspended') void ctx.resume();

    const now = ctx.currentTime;
    const freq = PENTATONIC_NOTES[Math.abs(index) % PENTATONIC_NOTES.length];

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.2;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);

    env.connect(this.sfxGain);
    if (this.delayNode) env.connect(this.delayNode);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 1.45);
    overtone.stop(now + 1.45);
  }

  public playFinaleHarp(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.state.isMuted) return;
    if (ctx.state === 'suspended') void ctx.resume();

    const now = ctx.currentTime;
    const notes = [
      261.63, 329.63, 392.0, 493.88, 523.25, 659.25, 783.99, 987.77, 1046.5,
      1318.51,
    ];

    notes.forEach((freq, i) => {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.11, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);

      osc.connect(env);
      env.connect(this.sfxGain!);
      if (this.delayNode) env.connect(this.delayNode);
      osc.start(t);
      osc.stop(t + 2.0);
    });
  }
}

export const soundEngine = new PastelSoundEngine();

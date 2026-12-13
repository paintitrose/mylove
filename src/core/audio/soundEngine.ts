/**
 * Procedural Pastel Lo-Fi / Kalimba Sound Engine + Optional Custom MP3 Loader
 * Zero external audio dependency — works offline & unlocks cleanly on first user gesture.
 */

export type AudioSourceMode = 'synth' | 'custom';

export interface SoundState {
  isUnlocked: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  mode: AudioSourceMode;
  hasCustomTrack: boolean;
}

type Listener = (state: SoundState) => void;

// Dreamy Maj9 / Add9 progression in C major (frequencies in Hz)
const CHORD_PROGRESSION: number[][] = [
  [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj9
  [164.81, 196.0, 246.94, 293.66, 392.0], // Em7
  [146.83, 174.61, 220.0, 261.63, 329.63], // Dm9
  [130.81, 164.81, 196.0, 246.94, 293.66], // Cmaj9
];

// Kalimba / Music-box pentatonic scale for interactive chimes & ambient melody
const PENTATONIC_NOTES = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0, // A5
  1046.5, // C6
  1174.66, // D6
  1318.51, // E6
  1567.98, // G6
];

class PastelSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;

  private loopTimer: number | null = null;
  private chordStep = 0;
  private arpStep = 0;

  private customAudioEl: HTMLAudioElement | null = null;
  private customTrackUrl: string | null = null;

  private state: SoundState = {
    isUnlocked: false,
    isPlaying: false,
    isMuted: false,
    volume: 0.65,
    mode: 'synth',
    hasCustomTrack: false,
  };

  private listeners = new Set<Listener>();

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (!this.ctx) return;
        if (document.hidden && this.state.isPlaying) {
          this.ctx.suspend().catch(() => {});
          this.customAudioEl?.pause();
        } else if (!document.hidden && this.state.isPlaying && !this.state.isMuted) {
          this.ctx.resume().catch(() => {});
          if (this.state.mode === 'custom') {
            this.customAudioEl?.play().catch(() => {});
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

  public configureCustomTrack(url: string | null): void {
    this.customTrackUrl = url;
    this.state.hasCustomTrack = Boolean(url);
    if (url) {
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

    // Lush pastel echo bus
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

  /**
   * Must be called inside a user interaction handler (click/touch) to satisfy browser autoplay policies.
   */
  public async unlockAndStart(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.state.isUnlocked = true;
    this.playWaxSealPop();

    if (this.customTrackUrl) {
      const loaded = await this.tryStartCustomTrack();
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

  private async tryStartCustomTrack(): Promise<boolean> {
    if (!this.customTrackUrl) return false;
    try {
      if (!this.customAudioEl) {
        this.customAudioEl = new Audio(this.customTrackUrl);
        this.customAudioEl.loop = true;
        this.customAudioEl.preload = 'auto';
      }
      this.customAudioEl.volume = this.state.isMuted ? 0 : this.state.volume * 0.7;
      await this.customAudioEl.play();
      this.state.mode = 'custom';
      return true;
    } catch {
      return false;
    }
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
      this.customAudioEl?.pause();
      this.state.isPlaying = false;
    } else {
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      if (this.state.mode === 'custom' && this.customAudioEl) {
        void this.customAudioEl.play().catch(() => {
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
    if (this.customAudioEl) {
      this.customAudioEl.volume = this.state.isMuted ? 0 : this.state.volume * 0.7;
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
    if (this.customAudioEl) {
      this.customAudioEl.volume = this.state.isMuted ? 0 : clamped * 0.7;
    }
    this.emit();
  }

  private startAmbientLoop(): void {
    if (this.loopTimer !== null) return;
    this.scheduleChord();
    this.loopTimer = window.setInterval(() => {
      if (!this.state.isPlaying || this.state.isMuted || document.hidden) return;
      if (this.arpStep % 4 === 0) {
        this.scheduleChord();
      }
      this.scheduleKalimbaDrop();
      this.arpStep += 1;
    }, 1050);
  }

  private stopAmbientLoop(): void {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  private scheduleChord(): void {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const chord = CHORD_PROGRESSION[this.chordStep % CHORD_PROGRESSION.length];
    this.chordStep += 1;

    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.musicGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const env = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      // Warm gentle detune for dreamy lo-fi chorus
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 4.5, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 4.1);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(idx === 0 ? 0.08 : 0.042, now + 0.85);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

      osc.connect(filter);
      filter.connect(env);
      env.connect(this.musicGain);

      osc.start(now + idx * 0.045);
      osc.stop(now + 4.6);
    });
  }

  private scheduleKalimbaDrop(): void {
    if (!this.ctx || !this.musicGain || !this.delayNode) return;
    // Leave gentle breathing room on some beats
    if (Math.random() < 0.25) return;

    const now = this.ctx.currentTime;
    const note =
      PENTATONIC_NOTES[Math.floor(Math.random() * (PENTATONIC_NOTES.length - 2))];

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(note, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.055, now + 0.025);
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

  /** Soft bubbly pop for UI buttons & stickers */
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

  /** Crisp wax seal pop + dreamy sparkle sweep when opening envelopes */
  public playWaxSealPop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.state.isMuted) return;
    if (ctx.state === 'suspended') void ctx.resume();

    const now = ctx.currentTime;
    // Soft seal pop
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

    // Ascending magical celesta shimmer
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

  /** Subtle paper swoosh for flipping Polaroids or sliding letters */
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

  /** Plays a harmonic pentatonic chime note based on star index */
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

  /** Romantic cascading harp glissando for the finale surprise */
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

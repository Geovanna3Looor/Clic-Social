// Dreamy, non-repetitive aesthetic Neo-Soul / Dream-Pop Web Audio engine
// Lush 8-bar evolving progression with filtered warm pads and subtle organic variation

class ClicSoundEngine {
  private ctx: AudioContext | null = null;
  private masterFilter: BiquadFilterNode | null = null;
  private masterGain: GainNode | null = null;
  private musicTimer: number | null = null;
  private step = 0;
  private isMusicPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(980, this.ctx.currentTime);
      filter.Q.setValueAtTime(0.55, this.ctx.currentTime);

      const master = this.ctx.createGain();
      master.gain.setValueAtTime(0.85, this.ctx.currentTime);

      filter.connect(master);
      master.connect(this.ctx.destination);
      this.masterFilter = filter;
      this.masterGain = master;
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playPadVoice(
    freq: number,
    durationSec: number,
    volume: number,
    delaySec = 0,
    detuneCents = 0,
  ): void {
    const ctx = this.ctx;
    const dest = this.masterFilter ?? ctx?.destination;
    if (!ctx || !dest) {
      return;
    }

    const start = ctx.currentTime + delaySec;
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const gain = ctx.createGain();

    oscA.type = 'sine';
    oscA.frequency.setValueAtTime(freq, start);

    // Slight chorus detune for warm aesthetic pad richness
    oscB.type = 'triangle';
    oscB.frequency.setValueAtTime(freq, start);
    oscB.detune.setValueAtTime(detuneCents || 5, start);

    const mixB = ctx.createGain();
    mixB.gain.setValueAtTime(0.18, start);

    // Smooth slow attack so nothing ever sounds sharp or percussive-cheesy
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    oscA.connect(gain);
    oscB.connect(mixB);
    mixB.connect(gain);
    gain.connect(dest);

    oscA.start(start);
    oscB.start(start);
    oscA.stop(start + durationSec + 0.08);
    oscB.stop(start + durationSec + 0.08);
  }

  private playAiryBell(freq: number, durationSec: number, volume: number, delaySec = 0): void {
    const ctx = this.ctx;
    const dest = this.masterFilter ?? ctx?.destination;
    if (!ctx || !dest) {
      return;
    }
    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(start);
    osc.stop(start + durationSec + 0.06);
  }

  public playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(540, now + 0.045);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.038, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc.connect(gain);
    gain.connect(this.masterFilter ?? ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  public playSuccessChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }
    // Lush Ebmaj9 ascending shimmer
    const notes = [311.13, 392.0, 466.16, 587.33, 698.46];
    notes.forEach((freq, idx) => {
      this.playAiryBell(freq, 0.9, 0.032, idx * 0.075);
    });
  }

  public startMusic(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) {
      return false;
    }
    if (this.isMusicPlaying) {
      return true;
    }
    this.isMusicPlaying = true;
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(0.85, ctx.currentTime);
    }

    // 8-bar evolving Dream-Pop / Aesthetic Neo-Soul chord cycle (in Eb major)
    // Ebmaj9 -> Cm11 -> Abmaj9 -> Bb6sus4 -> Fm9 -> Gm7 -> Abmaj9 -> Bb13sus4
    const bars = [
      { bass: 77.78, pad: [155.56, 233.08, 293.66, 349.23, 392.0], motif: [587.33, 0, 698.46, 523.25] },
      { bass: 65.41, pad: [130.81, 196.0, 233.08, 293.66, 349.23], motif: [466.16, 587.33, 0, 392.0] },
      { bass: 103.83, pad: [207.65, 261.63, 311.13, 392.0, 466.16], motif: [698.46, 0, 587.33, 466.16] },
      { bass: 116.54, pad: [174.61, 233.08, 293.66, 349.23, 392.0], motif: [523.25, 0, 466.16, 392.0] },
      { bass: 87.31, pad: [174.61, 207.65, 261.63, 311.13, 392.0], motif: [587.33, 622.25, 0, 466.16] },
      { bass: 98.0, pad: [196.0, 233.08, 293.66, 349.23, 466.16], motif: [698.46, 0, 587.33, 523.25] },
      { bass: 103.83, pad: [207.65, 246.94, 311.13, 392.0, 466.16], motif: [783.99, 0, 698.46, 587.33] },
      { bass: 116.54, pad: [174.61, 233.08, 261.63, 349.23, 466.16], motif: [587.33, 523.25, 466.16, 0] },
    ];

    const triggerStep = () => {
      if (!this.ctx || !this.isMusicPlaying) {
        return;
      }

      const barIdx = Math.floor(this.step / 4) % bars.length;
      const beat = this.step % 4;
      const phraseCycle = Math.floor(this.step / 32) % 3;
      const current = bars[barIdx];

      // Subtle filter breathing over time so timbre never feels static
      if (this.masterFilter) {
        const sweepFreq = 860 + Math.sin(this.step * 0.14) * 260;
        this.masterFilter.frequency.setTargetAtTime(sweepFreq, this.ctx.currentTime, 0.25);
      }

      // Warm sustained chord swell on beat 0
      if (beat === 0) {
        this.playPadVoice(current.bass, 2.75, 0.055, 0, 2);
        current.pad.forEach((freq, idx) => {
          this.playPadVoice(freq, 2.6, 0.017, idx * 0.055, idx % 2 === 0 ? 5 : -5);
        });
      }

      // Evolving gentle upper bell motif (varies on cycle 1, 2, 3 so it doesn't repeat)
      const motifFreq = current.motif[beat];
      if (motifFreq > 0) {
        const octaveShift = phraseCycle === 1 && beat === 2 ? 1.5 : 1;
        if (!(phraseCycle === 2 && beat === 1)) {
          this.playAiryBell(motifFreq * octaveShift, 1.35, 0.02, 0.04);
        }
      }

      // Soft warm mid-bar re-voicing on beat 2 every even bar
      if (beat === 2 && barIdx % 2 === 1) {
        this.playPadVoice(current.pad[2], 1.5, 0.014, 0.02, -4);
        this.playPadVoice(current.pad[4], 1.5, 0.012, 0.08, 4);
      }

      this.step += 1;
    };

    triggerStep();
    // Smooth calm pulse (~620ms per quarter-ish beat -> 2.48s per bar, ~20s full 8-bar journey)
    this.musicTimer = window.setInterval(triggerStep, 620);
    return true;
  }

  public stopMusic(): void {
    this.isMusicPlaying = false;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}

export const soundEngine = new ClicSoundEngine();

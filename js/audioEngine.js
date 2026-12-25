// Procedural Minecraft-inspired sound synthesizer built purely with Web Audio API
// Zero external MP3/WAV dependencies

export class SoundEngine {
  constructor(initialMuted = false) {
    this.ctx = null;
    this.muted = Boolean(initialMuted);
    this.lastHoverAt = 0;
    this.noiseBuffer = null;
  }

  isMuted() {
    return this.muted;
  }

  setMuted(value) {
    this.muted = Boolean(value);
  }

  ensureContext() {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.noiseBuffer && this.ctx) {
      const length = Math.floor(this.ctx.sampleRate * 0.6);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }

    return this.ctx;
  }

  unlock() {
    this.ensureContext();
  }

  tone(freq, startOffset, duration, options = {}) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const {
      type = 'triangle',
      gain = 0.16,
      endFreq = null,
      attack = 0.006,
      detune = 0,
    } = options;

    const t0 = ctx.currentTime + startOffset;
    const t1 = t0 + duration;

    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t1);
    }
    if (detune) {
      osc.detune.setValueAtTime(detune, t0);
    }

    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.linearRampToValueAtTime(gain, t0 + attack);
    amp.gain.exponentialRampToValueAtTime(0.0001, t1);

    osc.connect(amp);
    amp.connect(ctx.destination);

    osc.start(t0);
    osc.stop(t1 + 0.02);
  }

  noiseBurst(startOffset, duration, options = {}) {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const {
      gain = 0.18,
      filterType = 'bandpass',
      frequency = 900,
      q = 1.4,
      endFrequency = null,
    } = options;

    const t0 = ctx.currentTime + startOffset;
    const t1 = t0 + duration;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(frequency, t0);
    if (endFrequency !== null) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(60, endFrequency), t1);
    }
    filter.Q.setValueAtTime(q, t0);

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.linearRampToValueAtTime(gain, t0 + 0.005);
    amp.gain.exponentialRampToValueAtTime(0.0001, t1);

    src.connect(filter);
    filter.connect(amp);
    amp.connect(ctx.destination);

    src.start(t0);
    src.stop(t1 + 0.02);
  }

  // Authentic Minecraft menu button click
  playClick() {
    this.tone(460, 0, 0.042, { type: 'square', gain: 0.08, endFreq: 210, attack: 0.002 });
    this.noiseBurst(0, 0.028, { gain: 0.1, filterType: 'bandpass', frequency: 1900, q: 2.2 });
  }

  // Subtle hover tick (throttled)
  playHover() {
    const now = performance.now();
    if (now - this.lastHoverAt < 75) return;
    this.lastHoverAt = now;
    this.tone(760, 0, 0.024, { type: 'triangle', gain: 0.028, endFreq: 640, attack: 0.002 });
  }

  // 3-hit block mining crunch + shatter pop over ~460ms
  playBlockBreak() {
    const hitTimes = [0, 0.13, 0.26];
    hitTimes.forEach((offset, idx) => {
      const pitch = 175 + idx * 24;
      this.tone(pitch, offset, 0.08, {
        type: 'triangle',
        gain: 0.18,
        endFreq: 70,
        attack: 0.003,
      });
      this.noiseBurst(offset, 0.075, {
        gain: 0.2,
        filterType: 'bandpass',
        frequency: 650 + idx * 180,
        q: 1.6,
      });
    });

    // Final crisp block shatter crunch
    this.tone(240, 0.39, 0.11, { type: 'sawtooth', gain: 0.14, endFreq: 68, attack: 0.004 });
    this.noiseBurst(0.38, 0.15, {
      gain: 0.28,
      filterType: 'bandpass',
      frequency: 1150,
      endFrequency: 320,
      q: 0.9,
    });
  }

  // Classic Minecraft XP Orbs + Level Up chime (Epic & Rare prizes)
  playXpLevelUp(isEpic = false) {
    // Shimmering XP orb pings
    const orbNotes = isEpic ? [1174.66, 1396.91, 1567.98] : [987.77, 1174.66, 1318.51];
    orbNotes.forEach((freq, idx) => {
      const t = idx * 0.075;
      this.tone(freq, t, 0.16, { type: 'sine', gain: 0.13, attack: 0.004 });
      this.tone(freq * 1.5, t + 0.015, 0.11, { type: 'triangle', gain: 0.05, attack: 0.004 });
    });

    // Iconic Level-Up chord rise
    const chordStart = 0.24;
    const notes = isEpic
      ? [523.25, 659.25, 783.99, 1046.5, 1318.51]
      : [493.88, 622.25, 739.99, 987.77];

    notes.forEach((freq, idx) => {
      const t = chordStart + idx * 0.075;
      this.tone(freq, t, 0.42, { type: 'triangle', gain: 0.15, attack: 0.006 });
      this.tone(freq * 2, t, 0.28, { type: 'sine', gain: 0.06, attack: 0.008 });
    });
  }

  // Grand Fanfare + Fireworks crackle bursts (Legendary Kru Bew Special!)
  playLegendaryFanfare() {
    // Heroic New Year Fanfare melody (brass-like layered square + triangle)
    const melody = [
      { f: 523.25, t: 0.0, d: 0.16 }, // C5
      { f: 523.25, t: 0.17, d: 0.12 }, // C5
      { f: 523.25, t: 0.3, d: 0.12 }, // C5
      { f: 659.25, t: 0.44, d: 0.22 }, // E5
      { f: 783.99, t: 0.68, d: 0.22 }, // G5
      { f: 1046.5, t: 0.92, d: 0.72 }, // C6 triumphant hold!
    ];

    const harmony = [
      { f: 261.63, t: 0.0, d: 0.4 },
      { f: 329.63, t: 0.44, d: 0.22 },
      { f: 392.0, t: 0.68, d: 0.22 },
      { f: 523.25, t: 0.92, d: 0.72 },
      { f: 659.25, t: 0.92, d: 0.72 },
      { f: 783.99, t: 0.92, d: 0.72 },
    ];

    melody.forEach((n) => {
      this.tone(n.f, n.t, n.d, { type: 'square', gain: 0.09, attack: 0.008 });
      this.tone(n.f, n.t, n.d, { type: 'triangle', gain: 0.14, attack: 0.008, detune: 5 });
    });

    harmony.forEach((n) => {
      this.tone(n.f, n.t, n.d, { type: 'triangle', gain: 0.1, attack: 0.01 });
    });

    // Shimmering Enchanted sparkle glissando
    const sparkles = [1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0];
    sparkles.forEach((freq, idx) => {
      this.tone(freq, 0.98 + idx * 0.065, 0.35, { type: 'sine', gain: 0.08, attack: 0.005 });
    });

    // Synthesized Fireworks launches & crackling bursts
    const fireworkTimes = [0.35, 1.05, 1.65, 2.25, 2.85];
    fireworkTimes.forEach((t, idx) => {
      // Quick upward launch whoosh
      this.noiseBurst(t - 0.18, 0.18, {
        gain: 0.07,
        filterType: 'bandpass',
        frequency: 600,
        endFrequency: 2400,
        q: 3.0,
      });
      // Main firework boom
      this.tone(135 - idx * 8, t, 0.24, { type: 'sine', gain: 0.18, endFreq: 38, attack: 0.004 });
      this.noiseBurst(t, 0.28, {
        gain: 0.22,
        filterType: 'lowpass',
        frequency: 950,
        endFrequency: 220,
        q: 0.7,
      });
      // High pixel-sparkle crackle pops
      for (let c = 0; c < 4; c += 1) {
        this.noiseBurst(t + 0.08 + c * 0.06, 0.055, {
          gain: 0.09,
          filterType: 'highpass',
          frequency: 2600 + c * 350,
          q: 1.2,
        });
      }
    });
  }

  // Playful cute Minecraft Noteblock bounce for consolation blessings
  playConsolation() {
    const notes = [
      { f: 587.33, t: 0.0, d: 0.11 }, // D5
      { f: 493.88, t: 0.11, d: 0.11 }, // B4
      { f: 523.25, t: 0.22, d: 0.12 }, // C5
      { f: 659.25, t: 0.34, d: 0.22 }, // E5 cheeky happy resolve
    ];
    notes.forEach((n) => {
      this.tone(n.f, n.t, n.d, { type: 'triangle', gain: 0.15, attack: 0.004 });
      this.tone(n.f * 2, n.t, n.d * 0.55, { type: 'sine', gain: 0.045, attack: 0.004 });
    });
  }

  // Shuffle / Reset cascade sound
  playReset() {
    for (let i = 0; i < 6; i += 1) {
      this.tone(280 + i * 70, i * 0.045, 0.07, {
        type: 'square',
        gain: 0.06,
        endFreq: 220 + i * 65,
        attack: 0.003,
      });
    }
    this.tone(660, 0.29, 0.18, { type: 'triangle', gain: 0.12, attack: 0.005 });
  }
}

// Synthesized Web Audio sound effects for the birthday experience
// Completely self-contained, no external audio files required!

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.musicTimer = null;
    this.isPlayingMusic = false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Light switch "click-clack" sound
  playLightSwitch() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.05);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);

    setTimeout(() => {
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(1200, t);
      osc2.frequency.exponentialRampToValueAtTime(300, t + 0.04);
      gain2.gain.setValueAtTime(0.2, t);
      gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);
      osc2.start(t);
      osc2.stop(t + 0.05);
    }, 40);
  }

  // Friction strike sound for matchbox
  playMatchStrike() {
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.15);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.04));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1500, now);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.3, now);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch (e) {
      console.log('Audio error:', e);
    }
  }

  // Puff of breath / blow out candle sound
  playBlowCandle() {
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.4);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450, now);
      filter.frequency.linearRampToValueAtTime(120, now + 0.35);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch (e) {
      console.log('Audio error:', e);
    }
  }

  // Magic chime when decorations appear
  playChime() {
    this.init();
    if (!this.ctx) return;
    const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    freqs.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.07;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.55);
    });
  }

  // Cute pop sound for guests
  playPop() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(350, now);
    osc.frequency.exponentialRampToValueAtTime(900, now + 0.12);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  // Cartoon fanfare for Oggy & Cockroaches entrance
  playCartoonFanfare() {
    this.init();
    if (!this.ctx) return;
    const notes = [
      { f: 392.00, d: 0.12 },
      { f: 523.25, d: 0.12 },
      { f: 659.25, d: 0.12 },
      { f: 783.99, d: 0.35 },
    ];
    let offset = 0;
    notes.forEach((n) => {
      const now = this.ctx.currentTime + offset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.d);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + n.d);
      offset += n.d;
    });
  }

  // Fire whoosh / candle ignition sound
  playIgnite() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const bufferSize = Math.floor(this.ctx.sampleRate * 0.3);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(600, now);
    filter.frequency.exponentialRampToValueAtTime(1400, now + 0.25);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
    noise.stop(now + 0.3);

    const osc = this.ctx.createOscillator();
    const chimeGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, now + 0.05);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.35);
    chimeGain.gain.setValueAtTime(0.18, now + 0.05);
    chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.connect(chimeGain);
    chimeGain.connect(this.ctx.destination);
    osc.start(now + 0.05);
    osc.stop(now + 0.36);
  }

  // Cake slice swoosh
  playKnifeSlice() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1500, now);
    osc.frequency.exponentialRampToValueAtTime(200, now + 0.18);
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  // Party papers pop and triumphant horn
  playCelebration() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const bufferSize = Math.floor(this.ctx.sampleRate * 0.25);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.04));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.5, now);
    noise.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);
    noise.start(now);

    const chordNotes = [
      [523.25, 659.25, 783.99],
      [587.33, 739.99, 880.00],
      [659.25, 783.99, 1046.50, 1318.51]
    ];
    let offset = 0.12;
    chordNotes.forEach((chord, step) => {
      const dur = step === 2 ? 0.8 : 0.22;
      chord.forEach(freq => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + offset);
        gain.gain.setValueAtTime(0.12, now + offset);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + dur);
      });
      offset += dur + 0.04;
    });
  }

  // Play "Happy Birthday To You"
  playHappyBirthday() {
    this.init();
    if (!this.ctx) return;
    this.stopHappyBirthday();
    this.isPlayingMusic = true;

    const BEAT = 0.42;
    const melody = [
      { f: 261.63, b: 0.75 },
      { f: 261.63, b: 0.25 },
      { f: 293.66, b: 1.0 },
      { f: 261.63, b: 1.0 },
      { f: 349.23, b: 1.0 },
      { f: 329.63, b: 2.0 },

      { f: 261.63, b: 0.75 },
      { f: 261.63, b: 0.25 },
      { f: 293.66, b: 1.0 },
      { f: 261.63, b: 1.0 },
      { f: 392.00, b: 1.0 },
      { f: 349.23, b: 2.0 },

      { f: 261.63, b: 0.75 },
      { f: 261.63, b: 0.25 },
      { f: 523.25, b: 1.0 },
      { f: 440.00, b: 1.0 },
      { f: 349.23, b: 1.0 },
      { f: 329.63, b: 1.0 },
      { f: 293.66, b: 1.5 },

      { f: 466.16, b: 0.75 },
      { f: 466.16, b: 0.25 },
      { f: 440.00, b: 1.0 },
      { f: 349.23, b: 1.0 },
      { f: 392.00, b: 1.0 },
      { f: 349.23, b: 2.5 },
    ];

    let currentStart = this.ctx.currentTime + 0.1;

    // Master compressor to maximize loudness on mobile without distortion
    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-18, currentStart);
    compressor.knee.setValueAtTime(30, currentStart);
    compressor.ratio.setValueAtTime(10, currentStart);
    compressor.attack.setValueAtTime(0.003, currentStart);
    compressor.release.setValueAtTime(0.25, currentStart);
    compressor.connect(this.ctx.destination);

    melody.forEach((note) => {
      const dur = note.b * BEAT;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Main melodic lead (sine + triangle harmonic)
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.f, currentStart);

      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(note.f * 2, currentStart);

      const osc3 = this.ctx.createOscillator();
      const gain3 = this.ctx.createGain();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(note.f, currentStart);

      // Louder volume envelopes tailored for phone speakers
      gain.gain.setValueAtTime(0.75, currentStart);
      gain.gain.exponentialRampToValueAtTime(0.005, currentStart + dur * 0.95);

      gain2.gain.setValueAtTime(0.35, currentStart);
      gain2.gain.exponentialRampToValueAtTime(0.005, currentStart + dur * 0.85);

      gain3.gain.setValueAtTime(0.45, currentStart);
      gain3.gain.exponentialRampToValueAtTime(0.005, currentStart + dur * 0.9);

      osc.connect(gain);
      gain.connect(compressor);
      osc2.connect(gain2);
      gain2.connect(compressor);
      osc3.connect(gain3);
      gain3.connect(compressor);

      osc.start(currentStart);
      osc.stop(currentStart + dur);
      osc2.start(currentStart);
      osc2.stop(currentStart + dur);
      osc3.start(currentStart);
      osc3.stop(currentStart + dur);

      currentStart += dur;
    });

    const totalDuration = (currentStart - this.ctx.currentTime) * 1000;
    this.musicTimer = setTimeout(() => {
      if (this.isPlayingMusic) {
        this.playHappyBirthday();
      }
    }, totalDuration);
  }

  stopHappyBirthday() {
    this.isPlayingMusic = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  }

  // DJ Vinyl Record Scratch Effect
  playDJScratch() {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.Q.setValueAtTime(4, now);

    // Pitch sweep simulating quick scratch
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.linearRampToValueAtTime(1300, now + 0.07);
    osc.frequency.linearRampToValueAtTime(380, now + 0.14);
    osc.frequency.linearRampToValueAtTime(1450, now + 0.21);
    osc.frequency.linearRampToValueAtTime(260, now + 0.28);

    gain.gain.setValueAtTime(0.55, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.32);
  }

  // High Energy Club / Festival DJ Dance Beat (134 BPM, Heavy Kick, Snare Claps, Rolling Bass, Rave Lead)
  playDJBeat() {
    this.init();
    if (!this.ctx) return;
    this.stopDJBeat();
    this.isPlayingDJBeat = true;

    const BPM = 134;
    const beatSec = 60 / BPM;
    const barSec = beatSec * 4;

    // Master Compressor for maximum punch and loudness
    const comp = this.ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-14, this.ctx.currentTime);
    comp.knee.setValueAtTime(20, this.ctx.currentTime);
    comp.ratio.setValueAtTime(12, this.ctx.currentTime);
    comp.attack.setValueAtTime(0.002, this.ctx.currentTime);
    comp.release.setValueAtTime(0.2, this.ctx.currentTime);
    comp.connect(this.ctx.destination);

    // High energy catchy dance melody notes (A minor dance anthem)
    const leadNotes = [
      440, 440, 523.25, 659.25, 587.33, 523.25, 440, 392,
      440, 440, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25,
    ];

    const bassPattern = [110, 110, 130.81, 130.81, 146.83, 146.83, 98, 98];

    const scheduleBar = (startTime) => {
      if (!this.isPlayingDJBeat || !this.ctx) return;

      // 4 Main Beats in a bar
      for (let b = 0; b < 4; b++) {
        const beatTime = startTime + b * beatSec;

        // 1. HARD THUMPING CLUB KICK DRUM
        const kickOsc = this.ctx.createOscillator();
        const kickGain = this.ctx.createGain();
        kickOsc.frequency.setValueAtTime(210, beatTime);
        kickOsc.frequency.exponentialRampToValueAtTime(42, beatTime + 0.13);
        kickGain.gain.setValueAtTime(0.95, beatTime);
        kickGain.gain.exponentialRampToValueAtTime(0.001, beatTime + 0.22);
        kickOsc.connect(kickGain);
        kickGain.connect(comp);
        kickOsc.start(beatTime);
        kickOsc.stop(beatTime + 0.23);

        // 2. SNAPPY EDM SNARE / CLAP on beats 2 and 4 (beats 1 & 3 in 0-index)
        if (b === 1 || b === 3) {
          const clapBuf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * 0.12), this.ctx.sampleRate);
          const cData = clapBuf.getChannelData(0);
          for (let i = 0; i < cData.length; i++) cData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.025));
          const clapSrc = this.ctx.createBufferSource();
          clapSrc.buffer = clapBuf;
          const clapFilter = this.ctx.createBiquadFilter();
          clapFilter.type = 'bandpass';
          clapFilter.frequency.setValueAtTime(1400, beatTime);
          clapFilter.Q.setValueAtTime(2, beatTime);
          const clapGain = this.ctx.createGain();
          clapGain.gain.setValueAtTime(0.65, beatTime);
          clapGain.gain.exponentialRampToValueAtTime(0.001, beatTime + 0.12);
          clapSrc.connect(clapFilter);
          clapFilter.connect(clapGain);
          clapGain.connect(comp);
          clapSrc.start(beatTime);
          clapSrc.stop(beatTime + 0.13);
        }

        // 3. 16th-note & Off-beat DRIVING HI-HATS
        for (let sub = 0; sub < 4; sub++) {
          const hatTime = beatTime + sub * (beatSec / 4);
          const isOffBeat = sub === 2;
          const hLen = isOffBeat ? 0.08 : 0.025;
          const hBuf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * hLen), this.ctx.sampleRate);
          const hData = hBuf.getChannelData(0);
          for (let i = 0; i < hData.length; i++) hData[i] = Math.random() * 2 - 1;
          const hSrc = this.ctx.createBufferSource();
          hSrc.buffer = hBuf;
          const hFilter = this.ctx.createBiquadFilter();
          hFilter.type = 'highpass';
          hFilter.frequency.setValueAtTime(isOffBeat ? 6000 : 9000, hatTime);
          const hGain = this.ctx.createGain();
          hGain.gain.setValueAtTime(isOffBeat ? 0.42 : 0.18, hatTime);
          hGain.gain.exponentialRampToValueAtTime(0.001, hatTime + hLen);
          hSrc.connect(hFilter);
          hFilter.connect(hGain);
          hGain.connect(comp);
          hSrc.start(hatTime);
          hSrc.stop(hatTime + hLen + 0.01);
        }

        // 4. ROLLING 16th-note EDM BASSLINE (Punchy & Pumping)
        for (let sub = 0; sub < 2; sub++) {
          const bassTime = beatTime + sub * (beatSec / 2);
          const bassFreq = bassPattern[(b * 2 + sub) % bassPattern.length];
          const bassOsc = this.ctx.createOscillator();
          const bassGain = this.ctx.createGain();
          bassOsc.type = 'sawtooth';
          bassOsc.frequency.setValueAtTime(bassFreq, bassTime);

          const bassFilter = this.ctx.createBiquadFilter();
          bassFilter.type = 'lowpass';
          bassFilter.frequency.setValueAtTime(600, bassTime);
          bassFilter.frequency.exponentialRampToValueAtTime(120, bassTime + beatSec * 0.4);

          bassGain.gain.setValueAtTime(0.55, bassTime);
          bassGain.gain.exponentialRampToValueAtTime(0.01, bassTime + beatSec * 0.42);

          bassOsc.connect(bassFilter);
          bassFilter.connect(bassGain);
          bassGain.connect(comp);
          bassOsc.start(bassTime);
          bassOsc.stop(bassTime + beatSec * 0.45);
        }

        // 5. ENERGETIC RAVE FESTIVAL LEAD SYNTH HOOK
        for (let sub = 0; sub < 4; sub++) {
          const leadTime = beatTime + sub * (beatSec / 4);
          const noteIndex = (b * 4 + sub) % leadNotes.length;
          const freq = leadNotes[noteIndex];

          const leadOsc1 = this.ctx.createOscillator();
          const leadOsc2 = this.ctx.createOscillator();
          const leadGain = this.ctx.createGain();

          leadOsc1.type = 'sawtooth';
          leadOsc2.type = 'triangle';
          leadOsc1.frequency.setValueAtTime(freq, leadTime);
          leadOsc2.frequency.setValueAtTime(freq * 1.006, leadTime); // Detuned for fat rave sound

          leadGain.gain.setValueAtTime(0.48, leadTime);
          leadGain.gain.exponentialRampToValueAtTime(0.005, leadTime + (beatSec / 4) * 0.9);

          leadOsc1.connect(leadGain);
          leadOsc2.connect(leadGain);
          leadGain.connect(comp);

          leadOsc1.start(leadTime);
          leadOsc1.stop(leadTime + beatSec / 4);
          leadOsc2.start(leadTime);
          leadOsc2.stop(leadTime + beatSec / 4);
        }
      }

      this.djTimer = setTimeout(() => {
        if (this.isPlayingDJBeat && this.ctx) {
          scheduleBar(this.ctx.currentTime);
        }
      }, (barSec - 0.04) * 1000);
    };

    scheduleBar(this.ctx.currentTime + 0.05);
  }

  stopDJBeat() {
    this.isPlayingDJBeat = false;
    if (this.djTimer) {
      clearTimeout(this.djTimer);
      this.djTimer = null;
    }
  }
}

export const sounds = new SoundEngine();

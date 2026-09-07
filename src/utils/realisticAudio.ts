// High-Fidelity Realistic Procedural Audio Engine for GTA: San Andreas
// Uses Web Audio API physical modeling for ballistic detonations, mechanical actions, and radio acoustics

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Generate realistic metallic spent casing bounce
function playCasingBounce(ctx: AudioContext, delaySec: number) {
  setTimeout(() => {
    try {
      const now = ctx.currentTime;
      // Dual resonant frequencies simulating brass cartridge hitting asphalt/concrete
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(2600 + Math.random() * 400, now);
      osc1.frequency.exponentialRampToValueAtTime(1800, now + 0.08);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(3400 + Math.random() * 300, now);
      osc2.frequency.exponentialRampToValueAtTime(2200, now + 0.06);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.1);
      osc2.stop(now + 0.1);
    } catch {
      // Ignore audio glitches gracefully
    }
  }, delaySec * 1000);
}

// Play realistic mechanical slide rack / pump cocking sound
export function playMechanicalCycle(type: 'pistol-slide' | 'shotgun-pump' | 'bolt-action' | 'ar-charging') {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (type === 'shotgun-pump') {
    // Stage 1: Pull back (metal slide scrape)
    const noise = ctx.createBufferSource();
    const bufferSize = ctx.sampleRate * 0.12;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.value = 4.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    // Stage 2: Push forward (heavy lock snap) at +140ms
    setTimeout(() => {
      try {
        const snapNow = ctx.currentTime;
        const osc = ctx.createOscillator();
        const snapGain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, snapNow);
        osc.frequency.exponentialRampToValueAtTime(90, snapNow + 0.08);

        snapGain.gain.setValueAtTime(0.22, snapNow);
        snapGain.gain.exponentialRampToValueAtTime(0.005, snapNow + 0.08);

        osc.connect(snapGain);
        snapGain.connect(ctx.destination);
        osc.start(snapNow);
        osc.stop(snapNow + 0.09);
      } catch {
        // Ignored
      }
    }, 140);
  } else {
    // Quick metallic click
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1800, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.005, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }
}

// Master Gunshot Synthesizer: Physically modeled combustion and acoustic reflection
export function playWeaponSound(modelType: string, isSilenced: boolean = false) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (modelType === 'katana' || modelType === 'knife') {
    // Blade slash swish
    const noise = ctx.createBufferSource();
    const bufferSize = ctx.sampleRate * 0.18;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(600, now + 0.18);
    filter.Q.value = 5.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    return;
  }

  if (modelType === 'rpg') {
    // RPG Launch Whoosh followed by distant boom
    const noise = ctx.createBufferSource();
    const bufferSize = ctx.sampleRate * 0.55;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, now);
    filter.frequency.exponentialRampToValueAtTime(200, now + 0.55);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.55);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    return;
  }

  if (isSilenced) {
    // Silenced 'thwip'
    const noise = ctx.createBufferSource();
    const bufferSize = ctx.sampleRate * 0.08;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, now);
    filter.Q.value = 3.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.005, now + 0.08);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);

    playCasingBounce(ctx, 0.12);
    return;
  }

  // 1. SUB-BASS TRANSIENT (Punchy low kick)
  const kickOsc = ctx.createOscillator();
  const kickGain = ctx.createGain();
  kickOsc.type = 'sine';

  let startPitch = 160;
  let endPitch = 35;
  let duration = 0.22;
  let masterGain = 0.35;

  if (modelType === 'deagle') {
    startPitch = 190;
    endPitch = 30;
    duration = 0.28;
    masterGain = 0.45;
  } else if (modelType === 'shotgun' || modelType === 'spas12') {
    startPitch = 130;
    endPitch = 25;
    duration = 0.35;
    masterGain = 0.5;
  } else if (modelType === 'ak47') {
    startPitch = 180;
    endPitch = 45;
    duration = 0.22;
    masterGain = 0.42;
  } else if (modelType === 'sniper') {
    startPitch = 220;
    endPitch = 30;
    duration = 0.4;
    masterGain = 0.48;
  }

  kickOsc.frequency.setValueAtTime(startPitch, now);
  kickOsc.frequency.exponentialRampToValueAtTime(endPitch, now + duration);

  kickGain.gain.setValueAtTime(masterGain, now);
  kickGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  kickOsc.connect(kickGain);
  kickGain.connect(ctx.destination);
  kickOsc.start(now);
  kickOsc.stop(now + duration);

  // 2. EXPLOSIVE NOISE BURST (Muzzle flash powder combustion)
  const noiseSource = ctx.createBufferSource();
  const noiseDuration = modelType === 'shotgun' ? 0.32 : 0.16;
  const bufferSize = ctx.sampleRate * noiseDuration;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
  }
  noiseSource.buffer = buffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(modelType === 'ak47' ? 1600 : modelType === 'sniper' ? 3200 : 1200, now);
  noiseFilter.Q.value = 1.8;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(masterGain * 0.85, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.005, now + noiseDuration);

  noiseSource.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noiseSource.start(now);

  // 3. MECHANICAL ACTION + CASING BOUNCE
  if (modelType === 'shotgun') {
    setTimeout(() => playMechanicalCycle('shotgun-pump'), 240);
  } else if (modelType === 'sniper') {
    setTimeout(() => playMechanicalCycle('bolt-action'), 320);
    playCasingBounce(ctx, 0.42);
  } else {
    playCasingBounce(ctx, 0.15);
  }
}

// Target hit feedback sound: gong ping or paper thud
export function playTargetHitSound(isBullseye: boolean) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (isBullseye) {
    // Steel gong resonant ring
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(1480, now);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(2960, now);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.5);
    osc2.stop(now + 0.5);
  } else {
    // Paper penetration thud
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(60, now + 0.08);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.005, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }
}

// Reload animation audio: Magazine eject, slap in, slide release
export function playReloadSound() {
  const ctx = getAudioContext();
  if (!ctx) return;

  // Step 1: Magazine unlatch click
  playMechanicalCycle('pistol-slide');

  // Step 2: Magazine slap into receiver at +320ms
  setTimeout(() => {
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(280, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.07);

      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);
    } catch {
      // Ignored
    }
  }, 320);

  // Step 3: Bolt carrier / slide release rack at +600ms
  setTimeout(() => {
    playMechanicalCycle('shotgun-pump');
  }, 600);
}

// Motorola Bravo Pager triple-chirp beeper (1992 authentic)
export function playPagerChirp() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const beeps = [2400, 2400, 2800];
  beeps.forEach((freq, idx) => {
    setTimeout(() => {
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.12, now);
        gain.gain.setValueAtTime(0.0, now + 0.06);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.07);
      } catch {
        // Ignored
      }
    }, idx * 110);
  });
}

// Police Scanner Radio Squelch & Static Chirp
export function playPoliceSquelch() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Dual tone preamble (850Hz & 1100Hz)
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const toneGain = ctx.createGain();

  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(850, now);
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(1100, now);

  toneGain.gain.setValueAtTime(0.08, now);
  toneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  osc1.connect(toneGain);
  osc2.connect(toneGain);
  toneGain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + 0.09);
  osc2.stop(now + 0.09);

  // Radio static burst
  const noiseSource = ctx.createBufferSource();
  const bufferSize = ctx.sampleRate * 0.14;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
  noiseSource.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(2200, now + 0.04);
  filter.Q.value = 3.0;

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.06, now + 0.04);
  noiseGain.gain.exponentialRampToValueAtTime(0.002, now + 0.16);

  noiseSource.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  noiseSource.start(now + 0.04);
}

// GTA San Andreas Authentic UI Chimes
export function playGtaUiSound(type: 'select' | 'back' | 'mission-passed' | 'wanted-star') {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (type === 'select') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(1800, now + 0.04);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  } else if (type === 'wanted-star') {
    // Low horn alert
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(110, now + 0.25);

    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.005, now + 0.26);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  } else if (type === 'mission-passed') {
    // Iconic victory harmonic arpeggio
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        try {
          const noteNow = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, noteNow);

          gain.gain.setValueAtTime(0.15, noteNow);
          gain.gain.exponentialRampToValueAtTime(0.005, noteNow + 0.35);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(noteNow);
          osc.stop(noteNow + 0.38);
        } catch {
          // Ignored
        }
      }, idx * 100);
    });
  }
}

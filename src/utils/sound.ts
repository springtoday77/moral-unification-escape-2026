// Web Audio API synthesizer for soft classroom-friendly feedback chimes

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', delay = 0, volume = 0.08) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export function playTapSound(enabled: boolean) {
  if (!enabled) return;
  playTone(540, 0.06, 'sine', 0, 0.05);
}

export function playErrorSound(enabled: boolean) {
  if (!enabled) return;
  playTone(260, 0.12, 'triangle', 0, 0.07);
  playTone(210, 0.16, 'triangle', 0.09, 0.07);
}

export function playUnlockSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.14, 'sine', 0, 0.08); // C5
  playTone(659.25, 0.14, 'sine', 0.09, 0.08); // E5
  playTone(783.99, 0.24, 'sine', 0.18, 0.09); // G5
}

export function playVictorySound(enabled: boolean) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  notes.forEach((n, idx) => {
    playTone(n, idx === 3 ? 0.45 : 0.16, 'sine', idx * 0.1, 0.09);
  });
}

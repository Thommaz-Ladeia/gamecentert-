let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  if (!sharedAudioContext) {
    sharedAudioContext = new AudioCtx();
  }
  if (sharedAudioContext.state === 'suspended') {
    void sharedAudioContext.resume();
  }
  return sharedAudioContext;
}

function playTone(
  frequency: number,
  durationMs: number,
  type: OscillatorType = 'sine',
  gainValue = 0.08,
  delaySeconds = 0,
): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delaySeconds;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startTime);

    gain.gain.setValueAtTime(gainValue, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + durationMs / 1000);

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.start(startTime);
    oscillator.stop(startTime + durationMs / 1000);
  } catch {
    // ignore Web Audio failures on restricted browsers
  }
}

export function playCountdownTick(): void {
  playTone(880, 75, 'sine', 0.05);
}

export function playTimeUpBuzzer(): void {
  playTone(320, 220, 'triangle', 0.11, 0);
  playTone(240, 320, 'triangle', 0.11, 0.22);
}

export function playScoreChime(): void {
  playTone(523.25, 110, 'sine', 0.08, 0);
  playTone(659.25, 110, 'sine', 0.08, 0.09);
  playTone(783.99, 180, 'sine', 0.09, 0.18);
}

export function playVictoryFanfare(): void {
  playTone(523.25, 130, 'triangle', 0.09, 0);
  playTone(659.25, 130, 'triangle', 0.09, 0.12);
  playTone(783.99, 130, 'triangle', 0.09, 0.24);
  playTone(1046.5, 340, 'triangle', 0.1, 0.36);
}

export function playFuseTick(): void {
  playTone(1320, 40, 'square', 0.03);
}

export function playExplosion(): void {
  playTone(180, 380, 'sawtooth', 0.14, 0);
  playTone(120, 520, 'sawtooth', 0.14, 0.06);
  playTone(70, 700, 'triangle', 0.16, 0.12);
}

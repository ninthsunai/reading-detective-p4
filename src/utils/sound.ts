type SoundEffect = 'clue' | 'correct' | 'tryAgain' | 'fanfare' | 'click';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  type: OscillatorType = 'sine',
  peakGain = 0.08,
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(effect: SoundEffect, muted: boolean): void {
  if (muted) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    switch (effect) {
      case 'click':
        playTone(ctx, 520, 0, 0.07, 'sine', 0.04);
        break;
      case 'clue':
        playTone(ctx, 587.33, 0, 0.14, 'triangle', 0.07);
        playTone(ctx, 880, 0.08, 0.22, 'triangle', 0.07);
        break;
      case 'correct':
        playTone(ctx, 523.25, 0, 0.14, 'sine', 0.08);
        playTone(ctx, 659.25, 0.08, 0.15, 'sine', 0.08);
        playTone(ctx, 783.99, 0.16, 0.24, 'sine', 0.09);
        break;
      case 'tryAgain':
        playTone(ctx, 340, 0, 0.14, 'sine', 0.05);
        playTone(ctx, 290, 0.1, 0.18, 'sine', 0.05);
        break;
      case 'fanfare':
        playTone(ctx, 523.25, 0, 0.14, 'triangle', 0.08);
        playTone(ctx, 659.25, 0.11, 0.14, 'triangle', 0.08);
        playTone(ctx, 783.99, 0.22, 0.16, 'triangle', 0.09);
        playTone(ctx, 1046.5, 0.34, 0.36, 'triangle', 0.1);
        break;
    }
  } catch {
    // Ignore audio context restrictions cleanly
  }
}

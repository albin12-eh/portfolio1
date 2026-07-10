import { useCallback, useEffect, useRef } from 'react';

/**
 * Synthesizes a subtle two-part CRT "blip" via the Web Audio API,
 * so there are no audio files to ship. Returns a `play()` you can call
 * on transition, gated by a `muted` flag.
 *
 * Sound design: a short filtered square "click" plus a quick descending
 * sine sweep, both under a fast exponential decay. Quiet on purpose.
 */
export function useTransitionSound(muted: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);

  // Lazily create (and resume) the context. Must run off a user gesture
  // the first time due to browser autoplay policies.
  const ensureCtx = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!ctxRef.current) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctxRef.current = new AC();
    }
    if (ctxRef.current.state === 'suspended') void ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const play = useCallback(() => {
    if (muted) return;
    const ctx = ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Master gain keeps the whole thing quiet and gives one clean fade.
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.12, now + 0.008);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
    master.connect(ctx.destination);

    // 1) Filtered square "tick" for the transient.
    const tick = ctx.createOscillator();
    tick.type = 'square';
    tick.frequency.setValueAtTime(880, now);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2600, now);
    const tickGain = ctx.createGain();
    tickGain.gain.setValueAtTime(0.5, now);
    tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    tick.connect(lp).connect(tickGain).connect(master);
    tick.start(now);
    tick.stop(now + 0.1);

    // 2) Descending sine sweep for the "whoosh" tail.
    const sweep = ctx.createOscillator();
    sweep.type = 'sine';
    sweep.frequency.setValueAtTime(620, now);
    sweep.frequency.exponentialRampToValueAtTime(180, now + 0.3);
    const sweepGain = ctx.createGain();
    sweepGain.gain.setValueAtTime(0.35, now + 0.02);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.33);
    sweep.connect(sweepGain).connect(master);
    sweep.start(now + 0.01);
    sweep.stop(now + 0.34);
  }, [muted, ensureCtx]);

  // Tidy up the context on unmount.
  useEffect(() => {
    return () => {
      void ctxRef.current?.close();
      ctxRef.current = null;
    };
  }, []);

  return play;
}

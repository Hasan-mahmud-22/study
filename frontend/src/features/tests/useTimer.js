import { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Countdown timer for the quiz.
 * Returns remaining seconds, elapsed seconds and control helpers.
 * Calls `onExpire` exactly once when it reaches zero.
 */
export function useTimer(durationSec, { autoStart = false, onExpire } = {}) {
  const [remaining, setRemaining] = useState(durationSec);
  const [running, setRunning] = useState(autoStart);
  const expiredRef = useRef(false);
  const onExpireRef = useRef(onExpire);
  onExpireRef.current = onExpire;

  useEffect(() => {
    setRemaining(durationSec);
    expiredRef.current = false;
  }, [durationSec]);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          if (!expiredRef.current) {
            expiredRef.current = true;
            onExpireRef.current?.();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const start = useCallback(() => setRunning(true), []);
  const pause = useCallback(() => setRunning(false), []);
  const reset = useCallback((next = durationSec) => {
    expiredRef.current = false;
    setRemaining(next);
    setRunning(false);
  }, [durationSec]);

  return { remaining, elapsed: durationSec - remaining, running, start, pause, reset };
}

export function formatDuration(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

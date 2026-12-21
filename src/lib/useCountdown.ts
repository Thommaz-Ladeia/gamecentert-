'use client';

import { useEffect, useRef } from 'react';
import { playCountdownTick, playTimeUpBuzzer } from '@/lib/sound';

interface CountdownOptions {
  active: boolean;
  timeLeft: number;
  soundEnabled: boolean;
  onChange: (secondsLeft: number) => void;
  onExpire: () => void;
}

/** Conta pelo relógio, para não atrasar quando o celular suspende a página. */
export function useCountdown(options: CountdownOptions): void {
  const { active } = options;
  const latest = useRef(options);

  useEffect(() => {
    latest.current = options;
  });

  useEffect(() => {
    if (!active) return;

    let shown = latest.current.timeLeft;
    const endsAt = Date.now() + shown * 1000;

    const interval = setInterval(() => {
      const next = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      if (next === shown) return;
      shown = next;

      const { soundEnabled, onChange, onExpire } = latest.current;
      onChange(next);
      if (next === 0) {
        clearInterval(interval);
        if (soundEnabled) playTimeUpBuzzer();
        onExpire();
      } else if (next <= 5 && soundEnabled) {
        playCountdownTick();
      }
    }, 200);

    return () => clearInterval(interval);
  }, [active]);
}

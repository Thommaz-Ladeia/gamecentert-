'use client';

import { useEffect } from 'react';

/** Mantém a tela acesa durante a partida, onde o navegador permite. */
export function useWakeLock(active: boolean): void {
  useEffect(() => {
    if (!active || !('wakeLock' in navigator)) return;

    let released = false;
    let sentinel: WakeLockSentinel | null = null;

    async function acquire() {
      if (document.visibilityState !== 'visible') return;
      try {
        const lock = await navigator.wakeLock.request('screen');
        if (released) {
          void lock.release();
        } else {
          sentinel = lock;
        }
      } catch {
        // Economia de bateria ou falta de permissão: a tela segue o padrão do aparelho.
      }
    }

    void acquire();
    document.addEventListener('visibilitychange', acquire);
    return () => {
      released = true;
      document.removeEventListener('visibilitychange', acquire);
      void sentinel?.release();
    };
  }, [active]);
}

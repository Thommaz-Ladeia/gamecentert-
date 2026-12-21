'use client';

import { useEffect, useRef } from 'react';

/** Volta ao topo quando a tela do jogo muda de etapa. */
export function useScrollTopOn(step: string): void {
  const previous = useRef(step);
  useEffect(() => {
    if (previous.current === step) return;
    previous.current = step;
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [step]);
}

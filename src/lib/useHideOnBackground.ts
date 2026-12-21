'use client';

import { useEffect } from 'react';

/** Esconde a carta secreta quando o app sai da frente ou a tela é bloqueada. */
export function useHideOnBackground(hide: () => void): void {
  useEffect(() => {
    function onChange() {
      if (document.visibilityState === 'hidden') hide();
    }
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  });
}

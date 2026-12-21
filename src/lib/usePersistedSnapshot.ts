'use client';

import { useEffect, useState } from 'react';

/**
 * Salva o estado da sala no aparelho e o restaura ao abrir.
 * Retorna false até a leitura inicial terminar.
 */
export function usePersistedSnapshot<T>(
  key: string,
  snapshot: T,
  isValid: (saved: T) => boolean,
  restore: (saved: T) => void,
): boolean {
  const storageKey = `gamecenter:v1:${key}`;
  const [ready, setReady] = useState(false);
  const serialized = JSON.stringify(snapshot);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      const saved = raw ? (JSON.parse(raw) as T | null) : null;
      if (saved && isValid(saved)) {
        restore(saved);
      }
    } catch {
      // Dados corrompidos ou armazenamento bloqueado: segue com o padrão.
    }
    setReady(true);
    // A restauração acontece uma única vez, ao abrir a sala.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storageKey, serialized);
    } catch {
      // Armazenamento cheio ou bloqueado: a partida continua sem salvar.
    }
  }, [ready, storageKey, serialized]);

  return ready;
}

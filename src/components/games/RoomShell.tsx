'use client';

import type { ReactNode } from 'react';

interface RoomShellProps {
  status: string;
  /** Pergunta feita antes de sair; null sai direto. */
  confirmMessage: string | null;
  onOpenSetup: () => void;
  children: ReactNode;
}

export function RoomShell({ status, confirmMessage, onOpenSetup, children }: RoomShellProps) {
  function handleExit() {
    if (confirmMessage && !window.confirm(confirmMessage)) return;
    onOpenSetup();
  }

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted">{status}</p>
        <button
          type="button"
          onClick={handleExit}
          className="min-h-11 shrink-0 px-1 text-sm font-medium text-muted underline underline-offset-4"
        >
          Sair da partida
        </button>
      </div>
      <div className="mt-1 space-y-5">{children}</div>
    </>
  );
}

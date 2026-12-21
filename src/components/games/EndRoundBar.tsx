'use client';

import { useState } from 'react';
import { ActionBar, Button } from '@/components/ui';

interface EndRoundBarProps {
  options: Array<{ label: string; onSelect: () => void }>;
}

/** Dois toques para encerrar, para ninguém revelar os papéis sem querer. */
export function EndRoundBar({ options }: EndRoundBarProps) {
  const [open, setOpen] = useState(false);

  return (
    <ActionBar>
      {open ? (
        <div className="space-y-2">
          <p className="pb-1 text-base font-semibold">Como a rodada terminou?</p>
          {options.map(({ label, onSelect }) => (
            <Button key={label} onClick={onSelect} className="w-full">
              {label}
            </Button>
          ))}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="min-h-11 w-full text-base font-medium text-muted"
          >
            Continuar jogando
          </button>
        </div>
      ) : (
        <Button onClick={() => setOpen(true)}>Encerrar rodada</Button>
      )}
    </ActionBar>
  );
}

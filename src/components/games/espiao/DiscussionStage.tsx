'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EndRoundBar } from '@/components/games/EndRoundBar';
import { RoundTimer, type RoundTimerProps } from '@/components/games/RoundTimer';
import { TextButton } from '@/components/ui';
import type { EspiaoOutcome } from './types';

interface DiscussionStageProps {
  firstAskerName: string;
  possibleLocations: string[];
  crossedLocations: string[];
  onToggleCrossedLocation: (locationName: string) => void;
  onClearCrossedLocations: () => void;
  timer: RoundTimerProps;
  onFinishRound: (outcome: EspiaoOutcome) => void;
}

export function DiscussionStage({
  firstAskerName,
  possibleLocations,
  crossedLocations,
  onToggleCrossedLocation,
  onClearCrossedLocations,
  timer,
  onFinishRound,
}: DiscussionStageProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <RoundTimer {...timer} />

      <div className="rounded-3xl bg-accent p-6 text-ink">
        <p className="text-base font-medium">Quem faz a primeira pergunta</p>
        <p className="font-display mt-1 text-3xl font-bold leading-tight tracking-tight">{firstAskerName}</p>
      </div>

      <section>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex min-h-12 w-full items-center justify-between text-left text-base font-semibold"
        >
          Locais possíveis ({possibleLocations.length})
          <ChevronDown className={`size-5 text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <>
            <div className="flex min-h-11 items-center justify-between gap-3">
              <p className="text-sm text-muted">Toque para riscar.</p>
              {crossedLocations.length > 0 && (
                <TextButton onClick={onClearCrossedLocations}>Limpar riscados</TextButton>
              )}
            </div>
            <ul className="grid grid-cols-2 gap-2">
              {possibleLocations.map((name) => {
                const crossed = crossedLocations.includes(name);
                return (
                  <li key={name}>
                    <button
                      type="button"
                      aria-pressed={crossed}
                      onClick={() => onToggleCrossedLocation(name)}
                      className={`h-full min-h-12 w-full rounded-xl px-3 py-2 text-left text-sm leading-snug ${
                        crossed ? 'text-muted line-through' : 'bg-surface'
                      }`}
                    >
                      {name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>

      <EndRoundBar
        options={[
          { label: 'O grupo encontrou o espião', onSelect: () => onFinishRound('group_won') },
          { label: 'O espião venceu', onSelect: () => onFinishRound('spy_won') },
          { label: 'Só revelar as cartas', onSelect: () => onFinishRound('revealed') },
        ]}
      />
    </>
  );
}

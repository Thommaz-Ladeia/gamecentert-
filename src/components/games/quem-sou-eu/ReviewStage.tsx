'use client';

import { Check, SkipForward } from 'lucide-react';
import { ActionBar, Button } from '@/components/ui';
import type { Team, TurnResult } from './types';

interface ReviewStageProps {
  team: Team;
  results: TurnResult[];
  isLastTurn: boolean;
  onToggle: (index: number) => void;
  onConfirm: () => void;
}

export function ReviewStage({ team, results, isLastTurn, onToggle, onConfirm }: ReviewStageProps) {
  const hits = results.filter((result) => result.correct).length;

  return (
    <div>
      <div className="rounded-3xl bg-accent p-6 text-ink">
        <p className="text-base">Equipe {team.name}</p>
        <p className="font-display mt-1 text-4xl font-bold leading-tight">
          {hits} {hits === 1 ? 'acerto' : 'acertos'}
        </p>
        <p className="mt-2 text-base">Toque numa palavra para corrigir se ela foi acertada.</p>
      </div>

      {results.length === 0 ? (
        <p className="mt-5 text-base text-muted">Nenhuma palavra nesta vez.</p>
      ) : (
        <ul className="mt-3 divide-y divide-surface">
          {results.map((result, index) => (
            <li key={`${result.card.id}-${index}`}>
              <button
                type="button"
                aria-pressed={result.correct}
                onClick={() => onToggle(index)}
                className="flex min-h-12 w-full items-center justify-between gap-4 py-2 text-left"
              >
                <span className={`text-base ${result.correct ? 'font-semibold' : 'text-muted line-through'}`}>
                  {result.card.word}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-sm ${result.correct ? 'text-accent' : 'text-muted'}`}
                >
                  {result.correct ? (
                    <Check aria-hidden className="size-4" strokeWidth={3} />
                  ) : (
                    <SkipForward aria-hidden className="size-4" />
                  )}
                  {result.correct ? 'Acertou' : 'Pulou'}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <ActionBar>
        <Button variant="primary" onClick={onConfirm}>
          {isLastTurn ? 'Ver resultado' : 'Passar a vez'}
        </Button>
      </ActionBar>
    </div>
  );
}

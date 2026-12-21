'use client';

import { ActionBar, Button } from '@/components/ui';

interface ResultStageProps {
  title: string;
  facts: Array<{ label: string; value: string }>;
  players: Array<{ name: string; role: string; note?: string; highlight: boolean }>;
  onPlayAgain: () => void;
  onOpenSetup: () => void;
  playAgainLabel?: string;
}

export function ResultStage({
  title,
  facts,
  players,
  onPlayAgain,
  onOpenSetup,
  playAgainLabel = 'Nova rodada',
}: ResultStageProps) {
  return (
    <div>
      <div className="rounded-3xl bg-accent p-6 text-ink">
        <h2 className="font-display text-3xl font-bold leading-tight tracking-tight">{title}</h2>
        <dl className="mt-6 space-y-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-base">{fact.label}</dt>
              <dd className="text-xl font-semibold leading-snug">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="mt-5 divide-y divide-surface">
        {players.map((player, index) => (
          <li key={`${index}-${player.name}`} className="flex items-baseline justify-between gap-4 py-3">
            <span className="text-base font-medium">
              {player.name}
              {player.note && <span className="block text-sm font-normal text-muted">{player.note}</span>}
            </span>
            <span className={`text-right text-base ${player.highlight ? 'font-semibold text-accent' : 'text-muted'}`}>
              {player.role}
            </span>
          </li>
        ))}
      </ul>

      <ActionBar>
        <Button onClick={onOpenSetup}>Configurar</Button>
        <Button variant="primary" onClick={onPlayAgain}>
          {playAgainLabel}
        </Button>
      </ActionBar>
    </div>
  );
}

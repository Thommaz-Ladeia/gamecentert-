'use client';

import { ActionBar, Button } from '@/components/ui';
import type { Team } from './types';

interface VictoryBannerProps {
  winner: Team;
  teams: Team[];
  totalRounds: number;
  onPlayAgain: () => void;
  onOpenSetup: () => void;
}

export function VictoryBanner({ winner, teams, totalRounds, onPlayAgain, onOpenSetup }: VictoryBannerProps) {
  const ranking = [...teams].sort((a, b) => b.score - a.score);

  return (
    <div>
      <div className="rounded-3xl bg-accent p-6 text-ink">
        <h2 className="font-display text-4xl font-bold leading-tight tracking-tight">Equipe {winner.name} venceu!</h2>
        <p className="mt-3 text-base">
          Partida de {totalRounds} {totalRounds === 1 ? 'rodada' : 'rodadas'}.
        </p>
      </div>
      <ol className="mt-5 divide-y divide-surface">
        {ranking.map((team) => (
          <li key={team.id} className="flex items-center gap-3 py-3 text-lg">
            <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ backgroundColor: team.color }} />
            <span className="flex-1">{team.name}</span>
            <span className="font-display text-2xl font-bold tabular-nums">{team.score}</span>
          </li>
        ))}
      </ol>
      <ActionBar>
        <Button onClick={onOpenSetup}>Configurar</Button>
        <Button variant="primary" onClick={onPlayAgain}>
          Jogar de novo
        </Button>
      </ActionBar>
    </div>
  );
}

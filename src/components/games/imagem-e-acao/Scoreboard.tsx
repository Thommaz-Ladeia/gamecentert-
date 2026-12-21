'use client';

import { Minus, Plus } from 'lucide-react';
import type { Team } from './types';

interface ScoreboardProps {
  teams: Team[];
  currentTeamIndex: number;
  targetScore: number;
  onAdjustScore: (teamId: string, delta: number) => void;
}

const STEP_BUTTON = 'flex size-11 items-center justify-center rounded-xl text-muted disabled:opacity-30';

export function Scoreboard({ teams, currentTeamIndex, targetScore, onAdjustScore }: ScoreboardProps) {
  return (
    <section>
      <h2 className="text-base font-semibold">Placar até {targetScore}</h2>
      <ul className="mt-1 divide-y divide-surface">
        {teams.map((team, index) => (
          <li key={team.id} className="flex items-center gap-3 py-1.5">
            <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ backgroundColor: team.color }} />
            <span className={`flex-1 text-base ${index === currentTeamIndex ? 'font-semibold' : 'text-muted'}`}>
              {team.name}
              {index === currentTeamIndex && <span className="sr-only"> (jogando agora)</span>}
            </span>
            <button
              type="button"
              onClick={() => onAdjustScore(team.id, -1)}
              disabled={team.score === 0}
              aria-label={`Tirar 1 ponto da equipe ${team.name}`}
              className={STEP_BUTTON}
            >
              <Minus className="size-4" />
            </button>
            <span className="w-8 text-center text-2xl font-bold tabular-nums">{team.score}</span>
            <button
              type="button"
              onClick={() => onAdjustScore(team.id, 1)}
              aria-label={`Dar 1 ponto à equipe ${team.name}`}
              className={STEP_BUTTON}
            >
              <Plus className="size-4" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

'use client';

import type { VdlPlayerAssignment } from '@/game';
import { EndRoundBar } from '@/components/games/EndRoundBar';
import { RoundTimer, type RoundTimerProps } from '@/components/games/RoundTimer';
import { Button } from '@/components/ui';
import type { VdlOutcome } from './types';

interface PlayingStageProps {
  assignments: VdlPlayerAssignment[];
  eliminatedIndices: number[];
  caughtIndices: number[];
  wrongAccusations: number;
  /** Última pessoa acusada por engano. */
  falseAlarmIndex: number | null;
  /** Ausente quando a rodada não tem limite de tempo. */
  timer: RoundTimerProps | null;
  onToggleEliminated: (playerIndex: number) => void;
  onAccusePlayer: (playerIndex: number) => void;
  onFinishRound: (outcome: VdlOutcome) => void;
}

export function PlayingStage({
  assignments,
  eliminatedIndices,
  caughtIndices,
  wrongAccusations,
  falseAlarmIndex,
  timer,
  onToggleEliminated,
  onAccusePlayer,
  onFinishRound,
}: PlayingStageProps) {
  return (
    <>
      {timer && <RoundTimer {...timer} />}

      <ul className="divide-y divide-surface">
        {assignments.map(({ playerIndex, playerName }) => {
          const caught = caughtIndices.includes(playerIndex);
          const eliminated = eliminatedIndices.includes(playerIndex);

          return (
            <li key={playerIndex} className="py-3">
              <p className={`text-lg font-semibold ${eliminated ? 'text-muted line-through' : ''}`}>
                {playerName}
              </p>
              <div role="status">
                {falseAlarmIndex === playerIndex && (
                  <p className="my-2 rounded-xl bg-accent px-4 py-3 text-base font-semibold text-ink">
                    Alarme falso! Não é ladrão.
                    <span className="block text-sm font-normal">Erros até agora: {wrongAccusations}</span>
                  </p>
                )}
              </div>
              {caught ? (
                <p className="text-base text-accent">Era ladrão e foi preso</p>
              ) : (
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <Button onClick={() => onToggleEliminated(playerIndex)}>
                    {eliminated ? 'Voltar ao jogo' : 'Caiu'}
                  </Button>
                  {!eliminated && (
                    <Button onClick={() => onAccusePlayer(playerIndex)}>Voz de prisão</Button>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <EndRoundBar
        options={[
          { label: 'O detetive venceu', onSelect: () => onFinishRound('detective_won') },
          { label: 'O ladrão venceu', onSelect: () => onFinishRound('thief_won') },
          { label: 'Só revelar os papéis', onSelect: () => onFinishRound('revealed') },
        ]}
      />
    </>
  );
}

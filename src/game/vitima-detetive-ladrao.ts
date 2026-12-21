import type {
  VdlPlayerAssignment,
  VdlRole,
  VdlStartRoundRequest,
  VdlStartRoundResponse,
} from './types.ts';
import { createRoundId, shuffle } from './random.ts';

const ROLE_META: Record<VdlRole, { roleLabel: string; objective: string }> = {
  detetive: {
    roleLabel: 'Detetive',
    objective:
      'Observe os olhares na roda, descubra quem é o ladrão e dê voz de prisão antes que todas as vítimas caiam.',
  },
  ladrao: {
    roleLabel: 'Ladrão',
    objective:
      'Pisque discretamente para uma pessoa de cada vez, sem deixar o detetive perceber.',
  },
  vitima: {
    roleLabel: 'Vítima',
    objective:
      'Se piscarem para você, espere alguns segundos e diga “caí”, sem contar quem foi.',
  },
};

export function startVdlRound(input: VdlStartRoundRequest): VdlStartRoundResponse {
  const victimCount =
    input.playerNames.length - input.detectiveCount - input.thiefCount;

  const pool: VdlRole[] = [
    ...Array.from({ length: input.detectiveCount }, () => 'detetive' as const),
    ...Array.from({ length: input.thiefCount }, () => 'ladrao' as const),
    ...Array.from({ length: victimCount }, () => 'vitima' as const),
  ];

  const shuffled = shuffle(pool);

  const assignments: VdlPlayerAssignment[] = input.playerNames.map(
    (playerName, playerIndex) => {
      const role = shuffled[playerIndex];
      const meta = ROLE_META[role];
      return {
        playerIndex,
        playerName,
        role,
        roleLabel: meta.roleLabel,
        objective: meta.objective,
      };
    },
  );

  return {
    roundId: createRoundId(),
    detectiveCount: input.detectiveCount,
    thiefCount: input.thiefCount,
    victimCount,
    assignments,
  };
}

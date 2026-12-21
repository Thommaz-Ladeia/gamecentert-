import type { EspiaoThemeId } from '@/game';

export type EspiaoPhase = 'setup' | 'reveal' | 'discussion' | 'result';

export type EspiaoOutcome = 'group_won' | 'spy_won' | 'revealed';

export const DEFAULT_PLAYERS = [
  'Jogador 1',
  'Jogador 2',
  'Jogador 3',
  'Jogador 4',
];

export const ALL_THEME_IDS: EspiaoThemeId[] = [
  'cotidiano',
  'viagem_aventura',
  'entretenimento',
  'fantasia_scifi',
];

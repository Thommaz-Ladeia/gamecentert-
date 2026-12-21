import type { QuemSouEuCard, QuemSouEuCategoryId } from '@/game';

export type { Team } from '../imagem-e-acao/types';
export { DEFAULT_TEAMS, TEAM_PRESETS } from '../imagem-e-acao/types';

export type GamePhase = 'setup' | 'playing' | 'finished';

/** ready: esperando quem vai adivinhar; countdown: 3, 2, 1; guessing: valendo; review: conferindo. */
export type TurnStage = 'ready' | 'countdown' | 'guessing' | 'review';

export interface TurnResult {
  card: QuemSouEuCard;
  correct: boolean;
}

export const ALL_CATEGORY_IDS: QuemSouEuCategoryId[] = [
  'personagens',
  'animais',
  'profissoes',
  'objetos',
  'comidas',
  'lugares',
];

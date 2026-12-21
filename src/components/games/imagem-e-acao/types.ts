import type { ImagemAcaoCategoryId } from '@/game';

export interface Team {
  id: string;
  name: string;
  color: string;
  score: number;
}

export interface RoundHistoryItem {
  id: string;
  roundNumber: number;
  teamName: string;
  word: string;
  scored: boolean;
}

export type GamePhase = 'setup' | 'playing' | 'finished';

export type TurnStage = 'ready' | 'card_drawn' | 'time_up';

export const TEAM_PRESETS = [
  { name: 'Azul', color: '#6cb8ff' },
  { name: 'Vermelha', color: '#ff7a70' },
  { name: 'Verde', color: '#6fd89a' },
  { name: 'Roxa', color: '#c59bff' },
];

export const DEFAULT_TEAMS: Team[] = TEAM_PRESETS.slice(0, 2).map((preset, index) => ({
  ...preset,
  id: `team-${index + 1}`,
  score: 0,
}));

export const ALL_CATEGORY_IDS: ImagemAcaoCategoryId[] = [
  'pessoa_lugar_animal',
  'objeto',
  'acao',
  'entretenimento',
  'dificil',
];

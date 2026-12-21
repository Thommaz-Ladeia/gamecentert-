export interface Game {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  playersLabel: string;
  color: string;
}

export type ImagemAcaoCategoryId =
  | 'pessoa_lugar_animal'
  | 'objeto'
  | 'acao'
  | 'entretenimento'
  | 'dificil';

export type ImagemAcaoDifficulty = 'facil' | 'medio' | 'dificil';

export type ImagemAcaoMode = 'desenho' | 'mimica' | 'livre';

export interface ImagemAcaoCategoryInfo {
  id: ImagemAcaoCategoryId;
  label: string;
  shortLabel: string;
  totalCards: number;
}

export interface ImagemAcaoCard {
  id: string;
  word: string;
  category: ImagemAcaoCategoryId;
  difficulty: ImagemAcaoDifficulty;
  suggestedMode: ImagemAcaoMode;
}

export interface ImagemAcaoDeckMetaResponse {
  categories: ImagemAcaoCategoryInfo[];
  totalCards: number;
}

export interface ImagemAcaoDrawRequest {
  categories?: ImagemAcaoCategoryId[];
  excludeIds?: string[];
}

export interface ImagemAcaoDrawResponse {
  card: ImagemAcaoCard;
  remainingInPool: number;
  totalInPool: number;
  deckReshuffled: boolean;
}

export type EspiaoThemeId =
  | 'cotidiano'
  | 'viagem_aventura'
  | 'entretenimento'
  | 'fantasia_scifi';

export interface EspiaoThemeInfo {
  id: EspiaoThemeId;
  label: string;
  totalLocations: number;
}

export interface EspiaoLocation {
  id: string;
  name: string;
  theme: EspiaoThemeId;
  roles: string[];
}

export interface EspiaoMetaResponse {
  themes: EspiaoThemeInfo[];
  totalLocations: number;
}

export interface EspiaoStartRoundRequest {
  playerNames: string[];
  spyCount: number;
  themes?: EspiaoThemeId[];
  excludeLocationIds?: string[];
  assignRoles?: boolean;
}

export interface EspiaoPlayerAssignment {
  playerIndex: number;
  playerName: string;
  isSpy: boolean;
  locationName: string | null;
  role: string | null;
}

export interface EspiaoStartRoundResponse {
  roundId: string;
  location: {
    id: string;
    name: string;
    theme: EspiaoThemeId;
  };
  spyCount: number;
  firstAskerName: string;
  assignments: EspiaoPlayerAssignment[];
  possibleLocations: string[];
  remainingLocations: number;
  deckReshuffled: boolean;
}

export type VdlRole = 'vitima' | 'detetive' | 'ladrao';

export interface VdlPlayerAssignment {
  playerIndex: number;
  playerName: string;
  role: VdlRole;
  roleLabel: string;
  objective: string;
}

export interface VdlStartRoundRequest {
  playerNames: string[];
  detectiveCount: number;
  thiefCount: number;
}

export interface VdlStartRoundResponse {
  roundId: string;
  detectiveCount: number;
  thiefCount: number;
  victimCount: number;
  assignments: VdlPlayerAssignment[];
}

export type QuemSouEuCategoryId =
  | 'personagens'
  | 'animais'
  | 'profissoes'
  | 'objetos'
  | 'comidas'
  | 'lugares';

export interface QuemSouEuCategoryInfo {
  id: QuemSouEuCategoryId;
  label: string;
  totalCards: number;
}

export interface QuemSouEuCard {
  id: string;
  word: string;
  category: QuemSouEuCategoryId;
}

export interface QuemSouEuDrawRequest {
  categories: QuemSouEuCategoryId[];
  excludeIds?: string[];
}

export interface QuemSouEuDrawResponse {
  card: QuemSouEuCard;
  deckReshuffled: boolean;
}

export type BatataThemeId = 'comida' | 'natureza' | 'cultura' | 'cotidiano' | 'desafios';

export interface BatataThemeInfo {
  id: BatataThemeId;
  label: string;
  totalPrompts: number;
}

export interface BatataPrompt {
  id: string;
  text: string;
  theme: BatataThemeId;
}

export type BatataFuse = 'curta' | 'media' | 'longa';

export interface BatataDrawRequest {
  themes: BatataThemeId[];
  excludeIds?: string[];
  withLetter: boolean;
}

export interface BatataDrawResponse {
  prompt: BatataPrompt;
  /** Letra inicial das respostas, quando o tema permite e a opção está ligada. */
  letter: string | null;
  deckReshuffled: boolean;
}

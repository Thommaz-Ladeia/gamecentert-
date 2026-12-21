import type {
  BatataDrawRequest,
  BatataDrawResponse,
  BatataFuse,
  BatataThemeInfo,
} from './types.ts';
import { BATATA_LETTERS, BATATA_PROMPTS, BATATA_THEMES } from './data/batata-quente.ts';
import { pickRandom } from './random.ts';

/** Faixa do pavio em segundos. Ninguém sabe quando a batata explode. */
export const BATATA_FUSES: Record<BatataFuse, { label: string; min: number; max: number }> = {
  curta: { label: 'Curto', min: 12, max: 25 },
  media: { label: 'Médio', min: 20, max: 45 },
  longa: { label: 'Longo', min: 35, max: 70 },
};

export function getBatataThemes(): BatataThemeInfo[] {
  return BATATA_THEMES.map(({ id, label }) => ({
    id,
    label,
    totalPrompts: BATATA_PROMPTS.filter((prompt) => prompt.theme === id).length,
  }));
}

export function drawBatataPrompt({ themes, excludeIds = [], withLetter }: BatataDrawRequest): BatataDrawResponse {
  const pool = BATATA_PROMPTS.filter((prompt) => themes.includes(prompt.theme));
  const deck = pool.length > 0 ? pool : BATATA_PROMPTS;
  const excluded = new Set(excludeIds);
  const available = deck.filter((prompt) => !excluded.has(prompt.id));
  const deckReshuffled = available.length === 0;
  const prompt = pickRandom(deckReshuffled ? deck : available);
  const allowsLetter = BATATA_THEMES.find((theme) => theme.id === prompt.theme)?.allowsLetter;
  return {
    prompt,
    letter: withLetter && allowsLetter ? pickRandom(BATATA_LETTERS) : null,
    deckReshuffled,
  };
}

export function pickFuseSeconds(fuse: BatataFuse): number {
  const { min, max } = BATATA_FUSES[fuse];
  return min + Math.random() * (max - min);
}

import type {
  QuemSouEuCategoryInfo,
  QuemSouEuDrawRequest,
  QuemSouEuDrawResponse,
} from './types.ts';
import { QUEM_SOU_EU_CARDS, QUEM_SOU_EU_CATEGORIES } from './data/quem-sou-eu.ts';
import { pickRandom } from './random.ts';

export function getQuemSouEuCategories(): QuemSouEuCategoryInfo[] {
  return QUEM_SOU_EU_CATEGORIES.map((category) => ({
    ...category,
    totalCards: QUEM_SOU_EU_CARDS.filter((card) => card.category === category.id).length,
  }));
}

/** Sorteia sem repetir até o baralho escolhido acabar; então começa de novo. */
export function drawQuemSouEuCard({ categories, excludeIds = [] }: QuemSouEuDrawRequest): QuemSouEuDrawResponse {
  const pool = QUEM_SOU_EU_CARDS.filter((card) => categories.includes(card.category));
  const deck = pool.length > 0 ? pool : QUEM_SOU_EU_CARDS;
  const excluded = new Set(excludeIds);
  const available = deck.filter((card) => !excluded.has(card.id));
  const deckReshuffled = available.length === 0;
  return { card: pickRandom(deckReshuffled ? deck : available), deckReshuffled };
}

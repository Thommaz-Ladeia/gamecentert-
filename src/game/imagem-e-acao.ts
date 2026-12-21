import type {
  ImagemAcaoCategoryInfo,
  ImagemAcaoDeckMetaResponse,
  ImagemAcaoDrawRequest,
  ImagemAcaoDrawResponse,
} from './types.ts';
import {
  IMAGEM_ACAO_CARDS,
  IMAGEM_ACAO_CATEGORIES,
} from './data/imagem-e-acao.ts';
import { pickRandom } from './random.ts';

export function getImagemAcaoMeta(): ImagemAcaoDeckMetaResponse {
  const categories: ImagemAcaoCategoryInfo[] = IMAGEM_ACAO_CATEGORIES.map((cat) => ({
    ...cat,
    totalCards: IMAGEM_ACAO_CARDS.filter((card) => card.category === cat.id).length,
  }));

  return {
    categories,
    totalCards: IMAGEM_ACAO_CARDS.length,
  };
}

export function drawImagemAcaoCard(input: ImagemAcaoDrawRequest): ImagemAcaoDrawResponse {
  const selectedCategories =
    input.categories && input.categories.length > 0 ? input.categories : null;

  const pool = selectedCategories
    ? IMAGEM_ACAO_CARDS.filter((card) => selectedCategories.includes(card.category))
    : IMAGEM_ACAO_CARDS;

  const excludedSet = new Set(input.excludeIds ?? []);
  const available = pool.filter((card) => !excludedSet.has(card.id));

  const deckReshuffled = available.length === 0;
  const drawFrom = deckReshuffled ? pool : available;

  const card = pickRandom(drawFrom);

  return {
    card,
    remainingInPool: Math.max(drawFrom.length - 1, 0),
    totalInPool: pool.length,
    deckReshuffled,
  };
}

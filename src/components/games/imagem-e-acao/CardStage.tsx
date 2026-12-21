'use client';

import type {
  ImagemAcaoCard, ImagemAcaoCategoryId, ImagemAcaoCategoryInfo, ImagemAcaoMode,
} from '@/game';
import { ActionBar, Button } from '@/components/ui';
import type { Team } from './types';

const MODE_LABELS: Record<ImagemAcaoMode, string> = {
  desenho: 'Melhor com desenho',
  mimica: 'Melhor com mímica',
  livre: 'Desenho ou mímica',
};

interface CardStageProps {
  team: Team;
  card: ImagemAcaoCard | null;
  wordVisible: boolean;
  categories: ImagemAcaoCategoryInfo[];
  turnCategory: 'random' | ImagemAcaoCategoryId;
  onTurnCategoryChange: (value: 'random' | ImagemAcaoCategoryId) => void;
  canStartTimer: boolean;
  onStartTimer: () => void;
  onDrawCard: () => void;
  onToggleWord: () => void;
  onScored: () => void;
  onMissed: () => void;
}

export function CardStage({
  team,
  card,
  wordVisible,
  categories,
  turnCategory,
  onTurnCategoryChange,
  canStartTimer,
  onStartTimer,
  onDrawCard,
  onToggleWord,
  onScored,
  onMissed,
}: CardStageProps) {
  if (!card) {
    return (
      <div className="rounded-3xl bg-surface p-6">
        <p className="text-base text-muted">Vez da equipe</p>
        <p className="font-display mt-1 flex items-center gap-3 text-4xl font-bold leading-tight tracking-tight">
          <span aria-hidden className="size-5 shrink-0 rounded-full" style={{ backgroundColor: team.color }} />
          {team.name}
        </p>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Entregue o celular a quem vai desenhar ou fazer a mímica.
        </p>
        <label className="mt-5 block text-sm text-muted">
          Categoria
          <select
            value={turnCategory}
            onChange={(event) => onTurnCategoryChange(event.target.value as typeof turnCategory)}
            className="mt-1 block min-h-12 w-full rounded-xl bg-raised px-3 text-base text-text"
          >
            <option value="random">Qualquer uma</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>
        <Button variant="primary" onClick={onDrawCard} className="mt-4 w-full">
          Sortear carta
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex min-h-64 flex-col justify-between gap-5 rounded-3xl bg-accent p-6 text-ink">
        <div className="text-base">
          <p className="font-semibold">Equipe {team.name}</p>
          <p>{categories.find((cat) => cat.id === card.category)?.label}</p>
        </div>
        {wordVisible ? (
          <div>
            <p data-testid="word" className="font-display text-4xl font-bold leading-[1.1] tracking-tight">
              {card.word}
            </p>
            <p className="mt-2 text-base">{MODE_LABELS[card.suggestedMode]}</p>
          </div>
        ) : (
          <p className="text-xl font-semibold leading-snug">
            Só quem vai desenhar ou fazer a mímica pode ver a palavra.
          </p>
        )}
        <button
          type="button"
          onClick={onToggleWord}
          className="min-h-12 rounded-xl bg-ink px-4 text-base font-semibold text-text"
        >
          {wordVisible ? 'Ocultar palavra' : 'Revelar palavra'}
        </button>
      </div>

      <div className="mt-3 flex gap-3 *:flex-1">
        <Button onClick={onDrawCard}>Trocar carta</Button>
        {canStartTimer && <Button onClick={onStartTimer}>Iniciar tempo</Button>}
      </div>

      <ActionBar>
        <Button onClick={onMissed}>Não acertaram</Button>
        <Button variant="primary" onClick={onScored}>
          Acertaram
        </Button>
      </ActionBar>
    </div>
  );
}

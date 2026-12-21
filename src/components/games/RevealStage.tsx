'use client';

import { ActionBar, Button } from '@/components/ui';

export interface SecretCard {
  playerName: string;
  label: string;
  title: string;
  detail: string | null;
  hint: string;
}

interface RevealStageProps {
  cards: SecretCard[];
  currentIndex: number;
  cardVisible: boolean;
  startLabel: string;
  onRevealCard: () => void;
  onNextPlayer: () => void;
}

/**
 * Passa o celular pela roda. A carta tem a mesma cor para todos os papéis,
 * para que ninguém descubra nada olhando de longe.
 */
export function RevealStage({
  cards,
  currentIndex,
  cardVisible,
  startLabel,
  onRevealCard,
  onNextPlayer,
}: RevealStageProps) {
  const card = cards[currentIndex];
  const next = cards[currentIndex + 1];

  if (!card) return null;

  return (
    <div>
      <div className="flex gap-1" role="img" aria-label={`Pessoa ${currentIndex + 1} de ${cards.length}`}>
        {cards.map((item, index) => (
          <span
            key={`${index}-${item.playerName}`}
            className={`h-1.5 flex-1 rounded-full ${index <= currentIndex ? 'bg-accent' : 'bg-surface'}`}
          />
        ))}
      </div>

      {cardVisible ? (
        <>
          <div className="mt-5 flex min-h-[52dvh] flex-col justify-between gap-6 rounded-3xl bg-accent p-6 text-ink">
            <p className="text-base font-medium">{card.playerName}</p>
            <div>
              <p className="text-base font-medium">{card.label}</p>
              <p className="font-display mt-1 text-4xl font-bold leading-[1.1] tracking-tight">{card.title}</p>
              {card.detail && <p className="mt-3 text-xl font-semibold">{card.detail}</p>}
            </div>
            <p className="text-base leading-relaxed">{card.hint}</p>
          </div>
          <ActionBar>
            <Button onClick={onNextPlayer}>
              {next ? `Ocultar e passar para ${next.playerName}` : startLabel}
            </Button>
          </ActionBar>
        </>
      ) : (
        <div className="mt-5 flex min-h-[52dvh] flex-col justify-between gap-6 rounded-3xl bg-surface p-6">
          <p className="text-base text-muted">
            Pessoa {currentIndex + 1} de {cards.length}
          </p>
          <div>
            <p className="text-base text-muted">Passe o celular para</p>
            <p className="font-display mt-1 text-4xl font-bold leading-[1.1] tracking-tight">{card.playerName}</p>
          </div>
          <Button variant="primary" onClick={onRevealCard}>
            Ver minha carta
          </Button>
        </div>
      )}
    </div>
  );
}

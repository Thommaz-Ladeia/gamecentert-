'use client';

import { Check, SkipForward, X } from 'lucide-react';
import { TopEdge } from '@/components/TopEdge';

export type Flash = 'correct' | 'skip' | null;

interface GuessStageProps {
  countdown: number | null;
  word: string | null;
  timeLeft: number;
  hits: number;
  flash: Flash;
  tiltEnabled: boolean;
  onCorrect: () => void;
  onSkip: () => void;
  onStop: () => void;
}

const FLASH_STYLES: Record<Exclude<Flash, null>, { label: string; background: string }> = {
  correct: { label: 'Acertou!', background: '#6fd89a' },
  skip: { label: 'Pulou', background: '#ffcb47' },
};

/** Tela cheia virada para a equipe enquanto o celular está na testa. */
export function GuessStage({
  countdown,
  word,
  timeLeft,
  hits,
  flash,
  tiltEnabled,
  onCorrect,
  onSkip,
  onStop,
}: GuessStageProps) {
  const flashStyle = flash ? FLASH_STYLES[flash] : null;
  const busy = countdown !== null || flash !== null;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = String(timeLeft % 60).padStart(2, '0');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rodada em andamento"
      className="fixed inset-0 z-[60] flex flex-col bg-accent pb-[max(1rem,env(safe-area-inset-bottom))] pt-[calc(env(safe-area-inset-top)+0.75rem)] text-ink transition-colors duration-150"
      style={flashStyle ? { backgroundColor: flashStyle.background } : undefined}
    >
      <TopEdge color={flashStyle?.background ?? 'var(--game)'} />
      <div className="flex items-center justify-between gap-3 px-3">
        <button
          type="button"
          onClick={onStop}
          className="flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-sm font-semibold"
        >
          <X aria-hidden className="size-4" />
          Encerrar vez
        </button>
        <span role="timer" aria-label="Tempo restante" className="text-3xl font-bold tabular-nums">
          {minutes}:{seconds}
        </span>
        <span className="min-w-24 px-2 text-right text-sm font-semibold">
          {hits} {hits === 1 ? 'acerto' : 'acertos'}
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center" aria-live="assertive">
        {countdown !== null ? (
          <>
            <p className="font-display text-[8rem] font-extrabold leading-none tabular-nums">{countdown}</p>
            <p className="mt-6 max-w-xs text-lg leading-snug">
              Coloque o celular de pé na testa, com a tela virada para a equipe.
            </p>
          </>
        ) : flashStyle ? (
          <p className="font-display text-6xl font-extrabold">{flashStyle.label}</p>
        ) : (
          <p className="font-display text-[clamp(2.75rem,14vw,5.5rem)] font-extrabold leading-[0.95]">
            {word}
          </p>
        )}
      </div>

      {tiltEnabled && countdown === null && (
        <p className="px-6 pb-3 text-center text-base">
          Incline para baixo quando acertar e para cima para pular.
        </p>
      )}
      <div className="flex gap-3 px-3 *:flex-1">
        <button
          type="button"
          onClick={onSkip}
          disabled={busy}
          className="flex min-h-20 items-center justify-center gap-2 rounded-3xl bg-ink/10 text-xl font-bold disabled:opacity-40"
        >
          <SkipForward aria-hidden className="size-6" />
          Pular
        </button>
        <button
          type="button"
          onClick={onCorrect}
          disabled={busy}
          className="flex min-h-20 items-center justify-center gap-2 rounded-3xl bg-ink text-xl font-bold text-text disabled:opacity-40"
        >
          <Check aria-hidden className="size-6" strokeWidth={3} />
          Acertou
        </button>
      </div>
    </div>
  );
}

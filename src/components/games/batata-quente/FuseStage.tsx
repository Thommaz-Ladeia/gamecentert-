'use client';

import { Bomb } from 'lucide-react';
import { TopEdge } from '@/components/TopEdge';

interface FuseStageProps {
  prompt: string;
  letter: string | null;
  exploded: boolean;
  tick: number;
  onCancel: () => void;
  onContinue: () => void;
}

/** Tela cheia que passa de mão em mão enquanto a batata esquenta. */
export function FuseStage({ prompt, letter, exploded, tick, onCancel, onContinue }: FuseStageProps) {
  if (exploded) {
    return (
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="batata-bum"
        className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#ff5a4f] px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)] text-center text-ink"
      >
        <TopEdge color="#ff5a4f" />
        <p id="batata-bum" className="font-display text-[7rem] font-extrabold leading-none">
          BUM!
        </p>
        <p className="mt-4 text-xl font-semibold">Quem está com o celular se queimou.</p>
        <button
          type="button"
          onClick={onContinue}
          className="mt-10 min-h-14 w-full max-w-xs rounded-2xl bg-ink text-lg font-bold text-text"
        >
          Marcar quem se queimou
        </button>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Batata acesa"
      className="fixed inset-0 z-[60] flex flex-col bg-accent px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[calc(env(safe-area-inset-top)+0.75rem)] text-ink"
    >
      <TopEdge color="var(--game)" />
      <div className="flex justify-end">
        <button type="button" onClick={onCancel} className="min-h-11 px-2 text-sm font-semibold">
          Cancelar rodada
        </button>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <Bomb
          aria-hidden
          strokeWidth={1.75}
          className="size-24 transition-transform duration-100"
          style={{ transform: tick % 2 ? 'scale(1.12) rotate(-6deg)' : 'scale(1) rotate(4deg)' }}
        />
        <p className="font-display mt-8 text-[clamp(2.25rem,11vw,4rem)] font-extrabold leading-[1.02]">
          {prompt}
        </p>
        {letter && (
          <p className="mt-5 text-2xl font-semibold">
            com a letra{' '}
            <span className="font-display ml-1 inline-flex size-14 items-center justify-center rounded-2xl bg-ink text-4xl font-extrabold text-accent">
              {letter}
            </span>
          </p>
        )}
      </div>
      <p className="pb-2 text-center text-lg font-semibold">Diga uma resposta e passe o celular!</p>
    </div>
  );
}

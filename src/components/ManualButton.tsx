'use client';

import { useRef } from 'react';
import { BookOpen, X } from 'lucide-react';
import type { Manual } from '@/game';

function List({ title, items, ordered = false }: { title: string; items: string[]; ordered?: boolean }) {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <section className="mt-7">
      <h3 className="text-lg font-semibold text-accent">{title}</h3>
      <Tag className={`mt-2 space-y-3 pl-5 marker:text-accent ${ordered ? 'list-decimal' : 'list-disc'}`}>
        {items.map((item) => (
          <li key={item} className="pl-1.5 text-base leading-relaxed">
            {item}
          </li>
        ))}
      </Tag>
    </section>
  );
}

export function ManualButton({ title, manual }: { title: string; manual: Manual }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-accent"
      >
        <BookOpen className="size-4" />
        Como jogar
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="manual-title"
        onClick={(event) => event.target === event.currentTarget && close()}
        className="mx-auto mb-0 mt-auto h-[90dvh] max-h-none w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-surface text-text open:flex"
      >
        <div className="flex shrink-0 items-center justify-between gap-3 pb-1 pl-5 pr-3 pt-3">
          <h2 id="manual-title" className="font-display text-xl font-bold leading-tight">
            Como jogar {title}
          </h2>
          <button
            type="button"
            onClick={close}
            aria-label="Fechar manual"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl text-muted"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 pb-4">
          <p className="mt-2 text-base leading-relaxed text-muted">{manual.goal}</p>
          <List title="Preparação" items={manual.setup} />
          <List title="Durante a rodada" items={manual.steps} ordered />
          <List title="Regras" items={manual.rules} />
          <List title="Quem vence" items={manual.ending} />
        </div>
        <div className="shrink-0 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
          <button
            type="button"
            onClick={close}
            className="min-h-12 w-full rounded-xl bg-accent text-base font-semibold text-ink"
          >
            Voltar ao jogo
          </button>
        </div>
      </dialog>
    </>
  );
}

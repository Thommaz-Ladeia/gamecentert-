'use client';

import { Button } from '@/components/ui';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-lg flex-col justify-center gap-3 px-6">
      <h1 className="font-display text-2xl font-bold">O jogo travou</h1>
      <p className="text-base text-muted">Sua partida está salva. Abra de novo para continuar.</p>
      <Button variant="primary" onClick={reset} className="mt-3">
        Abrir de novo
      </Button>
    </main>
  );
}

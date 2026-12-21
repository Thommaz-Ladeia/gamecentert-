import type { CSSProperties } from 'react';
import Link from 'next/link';
import { Users } from 'lucide-react';
import { GAMES } from '@/game';
import { GameIcon } from '@/components/GameIcon';
import { InstallPrompt } from '@/components/pwa/InstallPrompt';

const TILTS = ['-1.5deg', '1deg', '-0.5deg', '1.5deg', '-1deg'];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-lg flex-col gap-3 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[calc(env(safe-area-inset-top)+2rem)]">
      <header className="px-1 pb-3">
        <div aria-hidden className="mb-3 flex gap-1.5">
          {GAMES.map((game) => (
            <span
              key={game.slug}
              className="size-3.5 rounded-full"
              style={{ backgroundColor: game.color }}
            />
          ))}
        </div>
        <h1 className="text-4xl font-bold leading-tight tracking-tight">Game Center</h1>
      </header>

      {GAMES.map((game, index) => (
        <Link
          key={game.slug}
          href={`/jogos/${game.slug}`}
          className="deal-in group flex min-h-36 flex-1 flex-col justify-between gap-4 rounded-[1.75rem] p-5 text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_10px_24px_-12px_rgb(0_0_0/0.6)] transition-transform active:scale-[0.98]"
          style={
            { backgroundColor: game.color, '--i': index, '--tilt': TILTS[index] } as CSSProperties
          }
        >
          <div className="flex items-start justify-between gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-ink" style={{ color: game.color }}>
              <GameIcon slug={game.slug} className="size-6" strokeWidth={2} />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/10 px-3 py-1.5 text-sm font-semibold">
              <Users aria-hidden className="size-4" />
              {game.playersLabel.replace(' jogadores', '')}
              <span className="sr-only"> jogadores</span>
            </span>
          </div>
          <div>
            <h2 className="font-display text-[1.875rem] font-extrabold leading-[1.02]">
              {game.title}
            </h2>
            <p className="mt-1.5 text-base leading-snug text-ink/80">{game.subtitle}</p>
          </div>
        </Link>
      ))}

      <InstallPrompt />
    </main>
  );
}

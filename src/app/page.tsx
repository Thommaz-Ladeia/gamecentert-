import Link from 'next/link';
import { GAMES } from '@/game';
import { GameIcon } from '@/components/GameIcon';
import { InstallPrompt } from '@/components/pwa/InstallPrompt';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-lg flex-col gap-3 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,calc(env(safe-area-inset-top)+0.5rem))]">
      <header className="pb-1">
        <h1 className="text-2xl font-bold tracking-tight">Game Center</h1>
        <p className="text-base text-muted">Um celular para a roda toda.</p>
      </header>

      {GAMES.map((game) => (
        <Link
          key={game.slug}
          href={`/jogos/${game.slug}`}
          className="relative flex min-h-36 flex-1 flex-col justify-between gap-3 overflow-hidden rounded-3xl p-5 text-ink transition-transform active:scale-[0.98]"
          style={{ backgroundColor: game.color }}
        >
          <GameIcon
            slug={game.slug}
            strokeWidth={1.5}
            className="absolute -bottom-5 -right-4 size-32 opacity-15"
          />
          <h2 className="text-2xl font-bold leading-tight tracking-tight">{game.title}</h2>
          <div className="pr-20">
            <p className="text-base leading-snug">{game.subtitle}</p>
            <p className="mt-1 text-sm font-semibold">{game.playersLabel}</p>
          </div>
        </Link>
      ))}

      <InstallPrompt />
    </main>
  );
}

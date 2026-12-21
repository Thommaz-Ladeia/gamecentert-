import type { ComponentType, CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { GAMES, MANUALS, getGameBySlug } from '@/game';
import { EspiaoRoom } from '@/components/games/espiao/EspiaoRoom';
import { ImagemAcaoRoom } from '@/components/games/imagem-e-acao/ImagemAcaoRoom';
import { VitimaDetetiveLadraoRoom } from '@/components/games/vitima-detetive-ladrao/VitimaDetetiveLadraoRoom';
import { QuemSouEuRoom } from '@/components/games/quem-sou-eu/QuemSouEuRoom';
import { BatataQuenteRoom } from '@/components/games/batata-quente/BatataQuenteRoom';
import { ManualButton } from '@/components/ManualButton';
import { GameIcon } from '@/components/GameIcon';

const ROOMS: Record<string, ComponentType> = {
  'imagem-e-acao': ImagemAcaoRoom,
  espiao: EspiaoRoom,
  'vitima-detetive-ladrao': VitimaDetetiveLadraoRoom,
  'quem-sou-eu': QuemSouEuRoom,
  'batata-quente': BatataQuenteRoom,
};

interface GamePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return GAMES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const game = getGameBySlug((await params).slug);
  return game ? { title: game.title, description: game.description } : {};
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  const Room = ROOMS[slug];

  if (!game || !Room) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-lg" style={{ '--game': game.color } as CSSProperties}>
      <header className="sticky top-0 z-30 border-b border-white/5 bg-ground pt-[calc(env(safe-area-inset-top)+0.75rem)]">
        <div className="flex h-16 items-center gap-2 pl-1.5 pr-1">
          <Link
            href="/"
            aria-label="Voltar aos jogos"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl"
          >
            <ArrowLeft className="size-5" />
          </Link>
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-accent text-ink"
          >
            <GameIcon slug={slug} className="size-[1.125rem]" strokeWidth={2.25} />
          </span>
          <h1 className="font-display min-w-0 flex-1 text-xl font-bold leading-[1.05]">
            {game.title}
          </h1>
          <ManualButton title={game.title} manual={MANUALS[slug]} />
        </div>
      </header>
      <main className="px-4 pb-6 pt-3">
        <Room />
      </main>
    </div>
  );
}

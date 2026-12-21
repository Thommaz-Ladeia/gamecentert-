import type { ComponentType, CSSProperties } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { GAMES, MANUALS, getGameBySlug } from '@/game';
import { EspiaoRoom } from '@/components/games/espiao/EspiaoRoom';
import { ImagemAcaoRoom } from '@/components/games/imagem-e-acao/ImagemAcaoRoom';
import { VitimaDetetiveLadraoRoom } from '@/components/games/vitima-detetive-ladrao/VitimaDetetiveLadraoRoom';
import { ManualButton } from '@/components/ManualButton';

const ROOMS: Record<string, ComponentType> = {
  'imagem-e-acao': ImagemAcaoRoom,
  espiao: EspiaoRoom,
  'vitima-detetive-ladrao': VitimaDetetiveLadraoRoom,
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
      <header className="sticky top-0 z-30 bg-ground pt-[env(safe-area-inset-top)]">
        <div className="flex h-14 items-center gap-1 pl-1.5 pr-1">
          <Link
            href="/"
            aria-label="Voltar aos jogos"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl"
          >
            <ArrowLeft className="size-5" />
          </Link>
          <h1 className="min-w-0 flex-1 text-base font-semibold leading-tight">{game.title}</h1>
          <ManualButton title={game.title} manual={MANUALS[slug]} />
        </div>
      </header>
      <main className="px-4 pb-6 pt-1">
        <Room />
      </main>
    </div>
  );
}

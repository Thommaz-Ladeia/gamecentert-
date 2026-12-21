import { Drama, Pencil, VenetianMask, type LucideProps } from 'lucide-react';

const ICONS: Record<string, typeof Pencil> = {
  'imagem-e-acao': Pencil,
  espiao: VenetianMask,
  'vitima-detetive-ladrao': Drama,
};

export function GameIcon({ slug, ...props }: { slug: string } & LucideProps) {
  const Icon = ICONS[slug] ?? Pencil;
  return <Icon aria-hidden {...props} />;
}

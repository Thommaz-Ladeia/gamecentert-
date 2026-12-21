import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-lg flex-col justify-center gap-3 px-6">
      <h1 className="font-display text-2xl font-bold">Esta página não existe</h1>
      <Link
        href="/"
        className="mt-3 flex min-h-12 items-center justify-center rounded-xl bg-accent font-semibold text-ink"
      >
        Ver os jogos
      </Link>
    </main>
  );
}

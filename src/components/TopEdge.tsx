'use client';

import { useEffect, useRef } from 'react';

/**
 * Faixa fixa no topo, na cor da tela cheia que está aberta.
 * O Safari do iOS 26 pinta a área da barra de status com a cor do elemento fixo no topo
 * e com o fundo da página; sem isso, a tela colorida fica com o topo roxo e desfocado.
 */
export function TopEdge({ color }: { color: string }) {
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = strip.current;
    if (!element) return;
    // Lê a cor já resolvida, para aceitar a cor do jogo em var(--game).
    const resolved = getComputedStyle(element).backgroundColor;
    const root = document.documentElement;
    const body = document.body;
    const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const previous = {
      root: root.style.backgroundColor,
      body: body.style.backgroundColor,
      theme: themeMeta?.content,
    };
    root.style.backgroundColor = resolved;
    body.style.backgroundColor = resolved;
    if (themeMeta) themeMeta.content = resolved;
    return () => {
      root.style.backgroundColor = previous.root;
      body.style.backgroundColor = previous.body;
      if (themeMeta && previous.theme) themeMeta.content = previous.theme;
    };
  }, [color]);

  return (
    <div
      ref={strip}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[calc(env(safe-area-inset-top)+0.75rem)]"
      style={{ backgroundColor: color }}
    />
  );
}

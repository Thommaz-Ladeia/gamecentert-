import type { Game } from './types.ts';

export const GAMES: Game[] = [
  {
    slug: 'imagem-e-acao',
    title: 'Imagem e Ação',
    subtitle: 'Desenhe ou faça mímica para sua equipe adivinhar.',
    description:
      'Sorteie a carta e faça sua equipe adivinhar a palavra por desenho ou mímica antes do tempo acabar.',
    playersLabel: '4 ou mais jogadores',
    color: '#ffcb47',
  },
  {
    slug: 'espiao',
    title: 'Espião',
    subtitle: 'Todos sabem o local secreto, menos um.',
    description:
      'Todos recebem o mesmo local secreto, menos o espião. Façam perguntas para descobrir quem está blefando.',
    playersLabel: '3 a 12 jogadores',
    color: '#7fe0b5',
  },
  {
    slug: 'vitima-detetive-ladrao',
    title: 'Vítima, Detetive ou Ladrão',
    subtitle: 'O ladrão pisca, as vítimas caem, o detetive observa.',
    description:
      'Cada jogador recebe um papel secreto. O ladrão elimina com piscadas e o detetive tenta prendê-lo a tempo.',
    playersLabel: '3 a 16 jogadores',
    color: '#ff8c73',
  },
  {
    slug: 'quem-sou-eu',
    title: 'Quem Sou Eu?',
    subtitle: 'Celular na testa: sua equipe dá as dicas.',
    description:
      'Coloque o celular na testa e adivinhe a palavra com as dicas da sua equipe. Incline para baixo quando acertar.',
    playersLabel: '4 ou mais jogadores',
    color: '#7cc4ff',
  },
  {
    slug: 'batata-quente',
    title: 'Batata Quente',
    subtitle: 'Responda o tema e passe o celular antes que exploda.',
    description:
      'Cada um diz uma resposta para o tema e passa o celular. Quem estiver com a batata quando ela explodir se queima.',
    playersLabel: '3 a 16 jogadores',
    color: '#ff86c0',
  },
];

export function getGameBySlug(slug: string): Game | undefined {
  return GAMES.find((game) => game.slug === slug);
}

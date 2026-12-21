import type { BatataPrompt, BatataThemeId } from '../types.ts';

export const BATATA_THEMES: Array<{ id: BatataThemeId; label: string; allowsLetter: boolean }> = [
  { id: 'comida', label: 'Comidas & Bebidas', allowsLetter: true },
  { id: 'natureza', label: 'Natureza & Animais', allowsLetter: true },
  { id: 'cultura', label: 'Cultura Pop & Lazer', allowsLetter: true },
  { id: 'cotidiano', label: 'Cotidiano', allowsLetter: true },
  { id: 'desafios', label: 'Desafios', allowsLetter: false },
];

/** Letras com bastante palavra em português, para a rodada não travar. */
export const BATATA_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'L', 'M', 'P', 'R', 'S', 'T', 'V'];

const PROMPTS: Record<BatataThemeId, string[]> = {
  comida: [
    'Frutas', 'Legumes e verduras', 'Sabores de pizza', 'Sabores de sorvete', 'Doces de festa',
    'Bebidas', 'Comidas de festa junina', 'Pratos brasileiros', 'Coisas que vão no sanduíche',
    'Comidas de café da manhã', 'Temperos', 'Coisas feitas com chocolate', 'Comidas fritas',
    'Sobremesas', 'Coisas que se comem de colher', 'Comidas de lanchonete', 'Sabores de suco',
    'Comidas de praia', 'Comidas que levam queijo', 'Coisas que vão no churrasco',
  ],
  natureza: [
    'Animais da fazenda', 'Animais que voam', 'Animais do mar', 'Bichos que dão medo', 'Insetos',
    'Animais da selva', 'Raças de cachorro', 'Árvores e plantas', 'Flores', 'Animais que pulam',
    'Animais com listras ou manchas', 'Coisas que existem no céu', 'Coisas verdes',
    'Animais com quatro patas', 'Coisas que se encontram na praia', 'Fenômenos do tempo',
    'Coisas que ficam na floresta', 'Animais de estimação', 'Coisas azuis', 'Animais que vivem no gelo',
  ],
  cultura: [
    'Super-heróis', 'Personagens de desenho animado', 'Filmes de animação', 'Esportes',
    'Instrumentos musicais', 'Jogos de tabuleiro ou de cartas', 'Brincadeiras de criança',
    'Vilões', 'Times de futebol', 'Estilos de música', 'Personagens de contos de fadas',
    'Esportes com bola', 'Videogames', 'Coisas de circo', 'Danças',
    'Coisas de parque de diversões', 'Monstros e criaturas', 'Séries de TV',
    'Coisas de filme de terror', 'Cantores e bandas',
  ],
  cotidiano: [
    'Coisas da cozinha', 'Coisas do banheiro', 'Peças de roupa', 'Profissões', 'Coisas da escola',
    'Partes do corpo', 'Coisas que têm botão', 'Meios de transporte', 'Cores',
    'Coisas que você leva numa viagem', 'Coisas que fazem barulho', 'Lugares da cidade',
    'Coisas de festa', 'Coisas que se ligam na tomada', 'Móveis', 'Coisas redondas',
    'Coisas que se usam na chuva', 'Coisas que cabem no bolso', 'Ferramentas', 'Coisas de hospital',
  ],
  desafios: [
    'Palavras que rimam com “ão”', 'Palavras que terminam em “inho”', 'Nomes de pessoas',
    'Países', 'Cidades do Brasil', 'Palavras em inglês', 'Coisas que você diria a um bebê',
    'Desculpas para chegar atrasado', 'Palavras com quatro sílabas ou mais',
    'Coisas que você faz de manhã', 'Coisas que dão medo', 'Palavras que começam com “Ca”',
    'Palavras que terminam em “ção”', 'Apelidos carinhosos', 'Coisas para fazer no fim de semana',
    'Coisas que custam caro', 'Elogios', 'Coisas para fazer num dia de calor',
    'Coisas que se fazem com as mãos', 'Coisas que deixam alguém feliz',
  ],
};

export const BATATA_PROMPTS: BatataPrompt[] = BATATA_THEMES.flatMap(({ id }) =>
  PROMPTS[id].map((text, index) => ({
    id: `bq-${id}-${String(index + 1).padStart(2, '0')}`,
    text,
    theme: id,
  })),
);

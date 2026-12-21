import type { QuemSouEuCard, QuemSouEuCategoryId } from '../types.ts';

export const QUEM_SOU_EU_CATEGORIES: Array<{ id: QuemSouEuCategoryId; label: string }> = [
  { id: 'personagens', label: 'Personagens' },
  { id: 'animais', label: 'Animais' },
  { id: 'profissoes', label: 'Profissões' },
  { id: 'objetos', label: 'Objetos' },
  { id: 'comidas', label: 'Comidas' },
  { id: 'lugares', label: 'Lugares' },
];

const WORDS: Record<QuemSouEuCategoryId, string[]> = {
  personagens: [
    'Harry Potter', 'Homem-Aranha', 'Bob Esponja', 'Mickey Mouse', 'Branca de Neve', 'Shrek',
    'Pikachu', 'Mario', 'Batman', 'Cinderela', 'Peter Pan', 'Pinóquio', 'Super-Homem',
    'Mulher-Maravilha', 'Saci-Pererê', 'Mônica', 'Cebolinha', 'Chaves', 'Papai Noel',
    'Coelhinho da Páscoa', 'Fada do Dente', 'Darth Vader', 'Hulk', 'Elsa', 'Simba', 'Scooby-Doo',
    'Sherlock Holmes', 'Drácula', 'Frankenstein', 'Emília',
  ],
  animais: [
    'Cachorro', 'Gato', 'Elefante', 'Girafa', 'Leão', 'Macaco', 'Pinguim', 'Tubarão', 'Baleia',
    'Cobra', 'Jacaré', 'Coruja', 'Papagaio', 'Tartaruga', 'Coelho', 'Cavalo', 'Vaca', 'Porco',
    'Galinha', 'Abelha', 'Formiga', 'Borboleta', 'Polvo', 'Canguru', 'Urso-polar', 'Zebra',
    'Camelo', 'Tucano', 'Capivara', 'Bicho-preguiça',
  ],
  profissoes: [
    'Bombeiro', 'Policial', 'Professor', 'Dentista', 'Cozinheiro', 'Astronauta', 'Piloto de avião',
    'Jogador de futebol', 'Cabeleireiro', 'Mecânico', 'Carteiro', 'Palhaço', 'Mágico', 'Detetive',
    'Juiz', 'Fotógrafo', 'Pintor', 'Padeiro', 'Garçom', 'Motorista de ônibus', 'Veterinário',
    'Enfermeiro', 'Pedreiro', 'Jardineiro', 'Cantor', 'Ator', 'Youtuber', 'Salva-vidas',
    'Cientista', 'Agricultor',
  ],
  objetos: [
    'Guarda-chuva', 'Celular', 'Geladeira', 'Televisão', 'Escova de dentes', 'Óculos', 'Relógio',
    'Mochila', 'Bicicleta', 'Tesoura', 'Martelo', 'Vassoura', 'Travesseiro', 'Espelho', 'Chave',
    'Lâmpada', 'Panela', 'Garfo', 'Cadeira', 'Violão', 'Bola de futebol', 'Computador',
    'Controle remoto', 'Secador de cabelo', 'Câmera fotográfica', 'Patins', 'Skate',
    'Mala de viagem', 'Ventilador', 'Microfone',
  ],
  comidas: [
    'Pizza', 'Brigadeiro', 'Pão de queijo', 'Feijoada', 'Coxinha', 'Hambúrguer', 'Sorvete',
    'Pipoca', 'Chocolate', 'Banana', 'Melancia', 'Abacaxi', 'Morango', 'Ovo frito', 'Macarrão',
    'Sushi', 'Pastel', 'Açaí', 'Churrasco', 'Bolo de aniversário', 'Cachorro-quente',
    'Batata frita', 'Café', 'Tapioca', 'Pamonha', 'Arroz e feijão', 'Salada', 'Cenoura', 'Limão',
    'Milho',
  ],
  lugares: [
    'Praia', 'Escola', 'Hospital', 'Aeroporto', 'Cinema', 'Supermercado', 'Igreja', 'Zoológico',
    'Farmácia', 'Biblioteca', 'Estádio de futebol', 'Parque de diversões', 'Padaria', 'Academia',
    'Shopping', 'Museu', 'Circo', 'Fazenda', 'Floresta', 'Deserto', 'Montanha', 'Castelo',
    'Torre Eiffel', 'Cristo Redentor', 'Pirâmides do Egito', 'Lua', 'Polo Norte', 'Ilha deserta',
    'Banheiro', 'Cozinha',
  ],
};

export const QUEM_SOU_EU_CARDS: QuemSouEuCard[] = QUEM_SOU_EU_CATEGORIES.flatMap(({ id }) =>
  WORDS[id].map((word, index) => ({
    id: `qse-${id}-${String(index + 1).padStart(2, '0')}`,
    word,
    category: id,
  })),
);

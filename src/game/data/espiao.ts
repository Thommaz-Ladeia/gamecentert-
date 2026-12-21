import type { EspiaoLocation, EspiaoThemeId } from '../types.ts';

export interface EspiaoThemeMeta {
  id: EspiaoThemeId;
  label: string;
}

export const ESPIAO_THEMES: EspiaoThemeMeta[] = [
  {
    id: 'cotidiano',
    label: 'Cotidiano & Cidade',
  },
  {
    id: 'viagem_aventura',
    label: 'Viagem & Aventura',
  },
  {
    id: 'entretenimento',
    label: 'Cultura & Lazer',
  },
  {
    id: 'fantasia_scifi',
    label: 'Fantasia & Sci-Fi',
  },
];

export const ESPIAO_LOCATIONS: EspiaoLocation[] = [
  // Cotidiano & Cidade (15)
  {
    id: 'cot-01',
    name: 'Hospital',
    theme: 'cotidiano',
    roles: ['Médico(a)', 'Enfermeiro(a)', 'Paciente', 'Cirurgião', 'Recepcionista', 'Paramédico', 'Visitante'],
  },
  {
    id: 'cot-02',
    name: 'Supermercado',
    theme: 'cotidiano',
    roles: ['Caixa', 'Repositor', 'Cliente', 'Açougueiro', 'Segurança', 'Gerente', 'Entregador'],
  },
  {
    id: 'cot-03',
    name: 'Escola',
    theme: 'cotidiano',
    roles: ['Professor(a)', 'Aluno(a)', 'Diretor(a)', 'Bibliotecário(a)', 'Inspetor(a)', 'Merendeiro(a)', 'Pai/Mãe'],
  },
  {
    id: 'cot-04',
    name: 'Restaurante',
    theme: 'cotidiano',
    roles: ['Chef de cozinha', 'Garçom', 'Cliente', 'Sommelier', 'Recepcionista', 'Crítico gastronômico', 'Lavador de pratos'],
  },
  {
    id: 'cot-05',
    name: 'Banco',
    theme: 'cotidiano',
    roles: ['Gerente', 'Caixa', 'Cliente', 'Segurança', 'Auditor', 'Consultor financeiro', 'Assaltante disfarçado'],
  },
  {
    id: 'cot-06',
    name: 'Delegacia de Polícia',
    theme: 'cotidiano',
    roles: ['Delegado(a)', 'Detetive', 'Policial', 'Advogado(a)', 'Testemunha', 'Suspeito(a)', 'Perito(a)'],
  },
  {
    id: 'cot-07',
    name: 'Academia',
    theme: 'cotidiano',
    roles: ['Personal trainer', 'Recepcionista', 'Marombeiro', 'Iniciante', 'Nutricionista', 'Fisioterapeuta', 'Zelador'],
  },
  {
    id: 'cot-08',
    name: 'Salão de Beleza',
    theme: 'cotidiano',
    roles: ['Cabeleireiro(a)', 'Manicure', 'Cliente', 'Maquiador(a)', 'Barbeiro', 'Recepcionista', 'Estagiário(a)'],
  },
  {
    id: 'cot-09',
    name: 'Oficina Mecânica',
    theme: 'cotidiano',
    roles: ['Mecânico-chefe', 'Cliente', 'Eletricista automotivo', 'Funileiro', 'Aprendiz', 'Atendente', 'Fornecedor de peças'],
  },
  {
    id: 'cot-10',
    name: 'Padaria',
    theme: 'cotidiano',
    roles: ['Padeiro', 'Confeiteiro(a)', 'Atendente', 'Cliente apressado', 'Barista', 'Caixa', 'Entregador de farinha'],
  },
  {
    id: 'cot-11',
    name: 'Farmácia',
    theme: 'cotidiano',
    roles: ['Farmacêutico(a)', 'Balconista', 'Cliente gripado', 'Entregador', 'Gerente', 'Representante de laboratório', 'Segurança'],
  },
  {
    id: 'cot-12',
    name: 'Correios',
    theme: 'cotidiano',
    roles: ['Carteiro', 'Atendente', 'Cliente na fila', 'Motorista', 'Gerente', 'Separador de encomendas', 'Colecionador de selos'],
  },
  {
    id: 'cot-13',
    name: 'Pet Shop',
    theme: 'cotidiano',
    roles: ['Veterinário(a)', 'Tosador(a)', 'Dono de cachorro', 'Dona de gato', 'Vendedor(a) de ração', 'Caixa', 'Adestrador(a)'],
  },
  {
    id: 'cot-14',
    name: 'Igreja',
    theme: 'cotidiano',
    roles: ['Padre', 'Noiva', 'Noivo', 'Fiel', 'Coroinha', 'Organista', 'Sacristão'],
  },
  {
    id: 'cot-15',
    name: 'Posto de Gasolina',
    theme: 'cotidiano',
    roles: ['Frentista', 'Motorista com pressa', 'Caminhoneiro', 'Atendente da conveniência', 'Motoqueiro', 'Gerente', 'Lavador de carros'],
  },

  // Viagem & Aventura (15)
  {
    id: 'via-01',
    name: 'Aeroporto',
    theme: 'viagem_aventura',
    roles: ['Piloto', 'Comissário(a) de bordo', 'Passageiro', 'Agente de alfândega', 'Controlador de voo', 'Despachante de bagagem', 'Segurança'],
  },
  {
    id: 'via-02',
    name: 'Navio de Cruzeiro',
    theme: 'viagem_aventura',
    roles: ['Capitão', 'Marinheiro', 'Turista', 'Animador de festa', 'Bartender', 'Chef do buffet', 'Músico'],
  },
  {
    id: 'via-03',
    name: 'Hotel Resort',
    theme: 'viagem_aventura',
    roles: ['Hóspede', 'Recepcionista', 'Mensageiro', 'Salva-vidas', 'Camareira', 'Gerente', 'Guia turístico'],
  },
  {
    id: 'via-04',
    name: 'Praia',
    theme: 'viagem_aventura',
    roles: ['Salva-vidas', 'Surfista', 'Vendedor de picolé', 'Turista', 'Pescador', 'Jogador de vôlei', 'Fotógrafo'],
  },
  {
    id: 'via-05',
    name: 'Acampamento na Floresta',
    theme: 'viagem_aventura',
    roles: ['Guia de trilha', 'Escoteiro', 'Biólogo', 'Fotógrafo de natureza', 'Guarda-florestal', 'Campista novato', 'Observador de aves'],
  },
  {
    id: 'via-06',
    name: 'Estação de Trem',
    theme: 'viagem_aventura',
    roles: ['Maquinista', 'Cobrador', 'Passageiro', 'Vendedor de jornal', 'Fiscal de plataforma', 'Turista perdido', 'Engenheiro ferroviário'],
  },
  {
    id: 'via-07',
    name: 'Submarino',
    theme: 'viagem_aventura',
    roles: ['Comandante', 'Operador de sonar', 'Engenheiro nuclear', 'Cozinheiro de bordo', 'Navegador', 'Médico naval', 'Oficial de comunicações'],
  },
  {
    id: 'via-08',
    name: 'Estação de Esqui',
    theme: 'viagem_aventura',
    roles: ['Instrutor de esqui', 'Praticante de snowboard', 'Turista', 'Socorrista da neve', 'Operador do teleférico', 'Barista do chalé', 'Fotógrafo'],
  },
  {
    id: 'via-09',
    name: 'Safari Africano',
    theme: 'viagem_aventura',
    roles: ['Guia de safari', 'Motorista do jipe', 'Turista', 'Fotógrafo da National Geographic', 'Veterinário', 'Pesquisador', 'Guarda-parque'],
  },
  {
    id: 'via-10',
    name: 'Embaixada',
    theme: 'viagem_aventura',
    roles: ['Embaixador(a)', 'Diplomata', 'Solicitante de visto', 'Segurança', 'Tradutor(a)', 'Secretário(a)', 'Adido cultural'],
  },
  {
    id: 'via-11',
    name: 'Ilha Deserta',
    theme: 'viagem_aventura',
    roles: ['Náufrago', 'Capitão sem navio', 'Caçador de tesouros', 'Biólogo', 'Pescador perdido', 'Piloto acidentado', 'Cozinheiro improvisado'],
  },
  {
    id: 'via-12',
    name: 'Fazenda',
    theme: 'viagem_aventura',
    roles: ['Fazendeiro(a)', 'Vaqueiro', 'Tratorista', 'Veterinário(a) rural', 'Turista da cidade', 'Agrônomo(a)', 'Queijeiro(a)'],
  },
  {
    id: 'via-13',
    name: 'Avião',
    theme: 'viagem_aventura',
    roles: ['Piloto', 'Copiloto', 'Comissário(a) de bordo', 'Passageiro da janela', 'Bebê chorando', 'Passageiro com medo de voar', 'Empresário(a)'],
  },
  {
    id: 'via-14',
    name: 'Caverna',
    theme: 'viagem_aventura',
    roles: ['Espeleólogo(a)', 'Guia', 'Arqueólogo(a)', 'Turista claustrofóbico', 'Fotógrafo', 'Geólogo(a)', 'Socorrista'],
  },
  {
    id: 'via-15',
    name: 'Balão de Ar Quente',
    theme: 'viagem_aventura',
    roles: ['Piloto do balão', 'Casal apaixonado', 'Turista com vertigem', 'Fotógrafo', 'Meteorologista', 'Influenciador(a)', 'Aniversariante'],
  },

  // Cultura & Lazer (15)
  {
    id: 'ent-01',
    name: 'Cinema',
    theme: 'entretenimento',
    roles: ['Pipoqueiro', 'Projecionista', 'Espectador', 'Bilheteiro', 'Crítico de cinema', 'Gerente', 'Faxineiro'],
  },
  {
    id: 'ent-02',
    name: 'Estádio de Futebol',
    theme: 'entretenimento',
    roles: ['Jogador', 'Árbitro', 'Técnico', 'Torcedor', 'Narrador', 'Vendedor ambulante', 'Gandula'],
  },
  {
    id: 'ent-03',
    name: 'Festival de Música',
    theme: 'entretenimento',
    roles: ['Vocalista', 'DJ', 'Fã na grade', 'Técnico de som', 'Segurança', 'Fotógrafo de palco', 'Produtor'],
  },
  {
    id: 'ent-04',
    name: 'Museu',
    theme: 'entretenimento',
    roles: ['Curador', 'Guia de turismo', 'Visitante', 'Restaurador de arte', 'Segurança', 'Estudante de história', 'Crítico de arte'],
  },
  {
    id: 'ent-05',
    name: 'Teatro',
    theme: 'entretenimento',
    roles: ['Ator/Atriz', 'Diretor', 'Figurinista', 'Iluminador', 'Plateia', 'Maquiador', 'Roteirista'],
  },
  {
    id: 'ent-06',
    name: 'Estúdio de Cinema',
    theme: 'entretenimento',
    roles: ['Diretor(a)', 'Protagonista', 'Dublê', 'Cinegrafista', 'Maquiador de efeitos', 'Roteirista', 'Produtor executivo'],
  },
  {
    id: 'ent-07',
    name: 'Circo',
    theme: 'entretenimento',
    roles: ['Palhaço', 'Trapezista', 'Mágico', 'Apresentador', 'Domador', 'Malabarista', 'Espectador'],
  },
  {
    id: 'ent-08',
    name: 'Cassino',
    theme: 'entretenimento',
    roles: ['Crupiê', 'Apostador VIP', 'Segurança', 'Gerente de salão', 'Garçom', 'Jogador novato', 'Cantor do lounge'],
  },
  {
    id: 'ent-09',
    name: 'Parque de Diversões',
    theme: 'entretenimento',
    roles: ['Operador da montanha-russa', 'Visitante', 'Vendedor de algodão-doce', 'Mascote fantasiado', 'Mecânico do parque', 'Fotógrafo', 'Pai/Mãe com criança'],
  },
  {
    id: 'ent-10',
    name: 'Zoológico',
    theme: 'entretenimento',
    roles: ['Tratador de animais', 'Veterinário', 'Biólogo', 'Visitante', 'Guia escolar', 'Fotógrafo', 'Vendedor de lembranças'],
  },
  {
    id: 'ent-11',
    name: 'Festa de Casamento',
    theme: 'entretenimento',
    roles: ['Noiva', 'Noivo', 'Padrinho', 'Fotógrafo', 'DJ', 'Garçom', 'Penetra'],
  },
  {
    id: 'ent-12',
    name: 'Churrasco',
    theme: 'entretenimento',
    roles: ['Churrasqueiro', 'Dono da casa', 'Vizinho convidado', 'Vegetariano', 'Tio do pavê', 'Criança na piscina', 'Responsável pela música'],
  },
  {
    id: 'ent-13',
    name: 'Escola de Samba',
    theme: 'entretenimento',
    roles: ['Rainha de bateria', 'Mestre-sala', 'Porta-bandeira', 'Ritmista', 'Carnavalesco', 'Puxador de samba', 'Jurado'],
  },
  {
    id: 'ent-14',
    name: 'Parque Aquático',
    theme: 'entretenimento',
    roles: ['Salva-vidas', 'Operador do toboágua', 'Visitante', 'Vendedor de sorvete', 'Responsável protetor(a)', 'Instrutor de natação', 'Fotógrafo'],
  },
  {
    id: 'ent-15',
    name: 'Programa de TV',
    theme: 'entretenimento',
    roles: ['Apresentador(a)', 'Convidado famoso', 'Plateia', 'Diretor(a)', 'Operador de câmera', 'Maquiador(a)', 'Produtor(a)'],
  },

  // Fantasia & Sci-Fi (15)
  {
    id: 'sci-01',
    name: 'Estação Espacial',
    theme: 'fantasia_scifi',
    roles: ['Comandante', 'Astronauta', 'Engenheiro de propulsão', 'Astrobiólogo', 'Médico espacial', 'Piloto de módulo', 'Técnico de comunicações'],
  },
  {
    id: 'sci-02',
    name: 'Navio Pirata',
    theme: 'fantasia_scifi',
    roles: ['Capitão pirata', 'Imediato', 'Canhoneiro', 'Vigia do mastro', 'Cozinheiro', 'Cartógrafo', 'Prisioneiro'],
  },
  {
    id: 'sci-03',
    name: 'Castelo Medieval',
    theme: 'fantasia_scifi',
    roles: ['Rei/Rainha', 'Cavaleiro', 'Bobo da corte', 'Ferreiro', 'Conselheiro real', 'Guarda do portão', 'Cozinheiro real'],
  },
  {
    id: 'sci-04',
    name: 'Escola de Magia',
    theme: 'fantasia_scifi',
    roles: ['Diretor(a) arcano', 'Professor de poções', 'Aprendiz de feiticeiro', 'Guardião da biblioteca', 'Treinador de criaturas', 'Enfermeiro mágico', 'Fantasminha residente'],
  },
  {
    id: 'sci-05',
    name: 'Laboratório Secreto',
    theme: 'fantasia_scifi',
    roles: ['Cientista-chefe', 'Pesquisador assistente', 'Segurança armado', 'Agente governamental', 'Engenheiro de IA', 'Cobaia voluntária', 'Técnico de contenção'],
  },
  {
    id: 'sci-06',
    name: 'Base Lunar',
    theme: 'fantasia_scifi',
    roles: ['Geólogo lunar', 'Piloto de rover', 'Comandante da colônia', 'Botânico de estufa', 'Engenheiro de oxigênio', 'Turista espacial', 'Médico'],
  },
  {
    id: 'sci-07',
    name: 'Nave Alienígena',
    theme: 'fantasia_scifi',
    roles: ['Comandante extraterrestre', 'Humano abduzido', 'Pesquisador galáctico', 'Piloto de hiperespaço', 'Tradutor universal', 'Técnico de teletransporte', 'Guarda estelar'],
  },
  {
    id: 'sci-08',
    name: 'Taverna Medieval',
    theme: 'fantasia_scifi',
    roles: ['Taverneiro', 'Bardo', 'Mago viajante', 'Guerreiro mercenário', 'Ladino', 'Ferreiro local', 'Mensageiro real'],
  },
  {
    id: 'sci-09',
    name: 'Bunker Pós-Apocalíptico',
    theme: 'fantasia_scifi',
    roles: ['Líder do abrigo', 'Engenheiro de água', 'Explorador da superfície', 'Médico', 'Guarda do portão', 'Racionador de suprimentos', 'Operador de rádio'],
  },
  {
    id: 'sci-10',
    name: 'Cidade Submarina',
    theme: 'fantasia_scifi',
    roles: ['Prefeito abissal', 'Engenheiro de cúpula', 'Piloto de batiscafo', 'Oceanógrafo', 'Mergulhador de manutenção', 'Morador', 'Guia turístico'],
  },
  {
    id: 'sci-11',
    name: 'Casa Mal-Assombrada',
    theme: 'fantasia_scifi',
    roles: ['Fantasma', 'Caça-fantasmas', 'Novo morador', 'Mordomo sinistro', 'Médium', 'Repórter', 'Corretor de imóveis'],
  },
  {
    id: 'sci-12',
    name: 'Olimpo',
    theme: 'fantasia_scifi',
    roles: ['Zeus', 'Atena', 'Hermes', 'Herói mortal', 'Oráculo', 'Musa', 'Ferreiro dos deuses'],
  },
  {
    id: 'sci-13',
    name: 'Oficina do Papai Noel',
    theme: 'fantasia_scifi',
    roles: ['Papai Noel', 'Mamãe Noel', 'Duende fabricante', 'Rena', 'Leitor de cartinhas', 'Embalador de presentes', 'Piloto de trenó'],
  },
  {
    id: 'sci-14',
    name: 'Parque de Dinossauros',
    theme: 'fantasia_scifi',
    roles: ['Paleontólogo(a)', 'Geneticista', 'Tratador de dinossauros', 'Visitante apavorado', 'Segurança', 'Dono do parque', 'Motorista do jipe'],
  },
  {
    id: 'sci-15',
    name: 'Quartel de Super-Heróis',
    theme: 'fantasia_scifi',
    roles: ['Líder da equipe', 'Herói novato', 'Vilão infiltrado', 'Mordomo', 'Inventor de armaduras', 'Ajudante mascarado', 'Jornalista'],
  },
];

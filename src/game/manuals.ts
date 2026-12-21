export interface Manual {
  goal: string;
  setup: string[];
  steps: string[];
  rules: string[];
  ending: string[];
}

export const MANUALS: Record<string, Manual> = {
  'imagem-e-acao': {
    goal: 'Fazer sua equipe adivinhar palavras por desenho ou mímica e chegar primeiro à meta de pontos.',
    setup: [
      'Dividam-se em 2 a 4 equipes, com pelo menos 2 pessoas em cada.',
      'Separem papel e caneta para os desenhos.',
      'Escolham a meta de pontos, o tempo da rodada e as categorias.',
    ],
    steps: [
      'A equipe da vez escolhe quem vai desenhar ou fazer mímica. Só essa pessoa pega o celular.',
      'Ela toca em Sortear carta e depois em Revelar palavra. Lê sem mostrar a ninguém e toca em Ocultar.',
      'Ela toca em Iniciar tempo e começa. Só a própria equipe tenta adivinhar.',
      'Se a equipe acertar antes do fim do tempo, toquem em Acertaram para ganhar 1 ponto. Se não, toquem em Não acertaram.',
      'A vez passa para a próxima equipe, e outra pessoa assume o desenho ou a mímica.',
    ],
    rules: [
      'Quem desenha ou faz mímica não pode falar nem fazer sons.',
      'No desenho, não vale escrever letras ou números.',
      'A carta sugere desenho, mímica ou os dois.',
      'Se ninguém conhecer a palavra, usem Trocar carta. Combinem antes quantas trocas valem.',
    ],
    ending: ['Vence a primeira equipe que chegar à meta de pontos.'],
  },
  espiao: {
    goal: 'O grupo tenta descobrir quem é o espião. O espião tenta descobrir o local sem ser notado.',
    setup: [
      'Sentem-se em roda e escrevam o nome de quem vai jogar.',
      'Escolham quantos espiões haverá. Com até 6 pessoas, 1 é o ideal.',
      'Passem o celular. Cada pessoa vê a própria carta, oculta e passa para a próxima.',
    ],
    steps: [
      'O app mostra quem começa. Essa pessoa faz uma pergunta sobre o local a qualquer outra, como “Você viria aqui com crianças?”.',
      'Quem respondeu faz a próxima pergunta. Não vale devolver para quem acabou de perguntar.',
      'Responda de um jeito que mostre que você conhece o local, mas sem entregar o nome dele.',
      'Quando alguém desconfiar, pode pedir uma votação. Se o tempo acabar, a votação é obrigatória.',
      'A maioria decide quem acusar, e a pessoa acusada diz se era o espião.',
    ],
    rules: [
      'O espião pode se revelar a qualquer momento e dar um único palpite sobre o local.',
      'A lista de locais possíveis fica na tela. Toque em um local para riscá-lo.',
      'Se as cartas tiverem papéis, responda como se fosse aquela pessoa.',
      'Com mais de um espião, eles não sabem quem são os outros.',
    ],
    ending: [
      'O grupo vence se acusar o espião ou se ele errar o palpite. Com mais de um, é preciso encontrar todos.',
      'O espião vence se acertar o local ou se o grupo acusar a pessoa errada.',
    ],
  },
  'vitima-detetive-ladrao': {
    goal: 'O ladrão elimina as vítimas com piscadas. O detetive tenta prendê-lo antes que todas caiam.',
    setup: [
      'Sentem-se em roda, de modo que todos vejam o rosto de todos.',
      'Escrevam os nomes e escolham quantos detetives e ladrões haverá.',
      'Passem o celular. Cada pessoa vê o próprio papel, oculta e passa. Ninguém conta o que é.',
    ],
    steps: [
      'Deixem o celular no meio da roda e fiquem se olhando em silêncio.',
      'O ladrão pisca discretamente para uma pessoa de cada vez.',
      'A vítima que recebeu a piscada espera alguns segundos e diz “caí”, sem contar quem foi. Marquem Caiu ao lado do nome dela.',
      'Quando o detetive tiver um suspeito, ele se revela e toca em Voz de prisão ao lado do nome.',
      'O app diz se acertou. Se for alarme falso, o jogo continua.',
    ],
    rules: [
      'Quem caiu não fala, não pisca e não dá pistas.',
      'Se o ladrão piscar para o detetive, ele já sabe quem prender.',
      'Combinem antes quantos alarmes falsos o detetive pode dar. Dois é um bom número.',
    ],
    ending: [
      'O detetive vence quando todos os ladrões são presos.',
      'O ladrão vence quando todas as vítimas caem ou o tempo acaba. Toquem em Encerrar rodada para registrar.',
    ],
  },
  'quem-sou-eu': {
    goal: 'Adivinhar o maior número de palavras com as dicas da sua equipe antes do tempo acabar.',
    setup: [
      'Dividam-se em 2 a 4 equipes, com pelo menos 2 pessoas em cada.',
      'Escolham o tempo de cada vez, quantas rodadas cada equipe joga e as categorias.',
    ],
    steps: [
      'A equipe da vez escolhe quem vai adivinhar. Essa pessoa toca em Começar e põe o celular de pé na testa, com a tela virada para a equipe.',
      'A equipe dá dicas sem dizer a palavra. Quem está com o celular tenta adivinhar.',
      'Acertou? Incline o celular para baixo, com a tela olhando o chão. Quer pular? Incline para cima. Depois volte o celular para a testa.',
      'Se o sensor não funcionar, a equipe toca em Acertou ou Pular na tela.',
      'Quando o tempo acaba, a equipe confere a lista, corrige o que precisar e passa a vez.',
    ],
    rules: [
      'Não vale dizer a palavra, parte dela nem traduzir para outra língua.',
      'Vale mímica, sons e dicas do tipo “começa com…”, se o grupo combinar antes.',
      'Cada palavra acertada vale 1 ponto. Pular não tira ponto.',
    ],
    ending: [
      'Depois que todas as equipes jogarem o número de rodadas combinado, vence quem tiver mais pontos.',
    ],
  },
  'batata-quente': {
    goal: 'Não estar com o celular na mão quando a batata explodir.',
    setup: [
      'Sentem-se em roda e escrevam o nome de quem vai jogar.',
      'Escolham o tamanho do pavio, os temas e quantas queimaduras eliminam alguém.',
    ],
    steps: [
      'Quem começa toca em Acender. O app mostra um tema, como “Frutas”, e às vezes uma letra.',
      'Quem está com o celular diz uma resposta que ainda não foi dita e passa para a pessoa ao lado.',
      'O tique-taque acelera, mas ninguém sabe quando a batata vai explodir.',
      'Quando explodir, toquem no nome de quem estava com o celular. Essa pessoa leva uma queimadura.',
      'Quem se queimou começa a próxima rodada com um tema novo.',
    ],
    rules: [
      'Não vale repetir uma resposta já dita na rodada.',
      'Só passa o celular depois de dizer uma resposta válida. Na dúvida, a roda decide.',
      'Se a letra estiver ligada, as respostas precisam começar com ela.',
    ],
    ending: ['Perde quem chegar primeiro ao número de queimaduras combinado.'],
  },
};

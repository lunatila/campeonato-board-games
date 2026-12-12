// Dados compartilhados por todas as páginas do campeonato.
// Para editar o evento, os jogos removidos ou a lista de jogos, mexa só neste arquivo.
(() => {

// ============================================================
// EVENTO: troque "A definir" pelas informações reais.
const EVENTO = {
  data: 'Sábado, 12 de dezembro',
  horario: 'A partir das 10h',
  local: 'Casa do Átila',
  jogadores: 12,
  organizacao: 'Victor, Átila, Gabi e Lyon',
};

// CONFIRMADOS: quem já garantiu vaga, na ordem de confirmação. Aparece no convite
// e vira o nome padrão dos jogadores no placar.
const CONFIRMADOS = [
  'Átila',
  'Jessica',
  'Victor',
  'Juliana',
  'Lyon',
  'Gabi',
  'Fotra',
  'Alan',
  'Augusto',
  'Larissa',
  'Maria Carolina',
];

// FOTOS dos confirmados (em img/pessoas/; a foto aparece inteira, sem corte). Quem não tem foto aparece com a inicial.
const FOTOS = {
  'Átila': 'img/pessoas/atila.webp?v=4',
  'Jessica': 'img/pessoas/jessica.webp?v=5',
  'Gabi': 'img/pessoas/gabi.webp',
  'Fotra': 'img/pessoas/fotra.webp',
  'Victor': 'img/pessoas/victor.webp',
  'Lyon': 'img/pessoas/lyon.webp',
  'Alan': 'img/pessoas/alan.webp',
  'Augusto': 'img/pessoas/augusto.webp',
  'Larissa': 'img/pessoas/larissa.webp',
  'Maria Carolina': 'img/pessoas/maria-carolina.webp',
  'Juliana': 'img/pessoas/juliana.webp',
};

// JOGOS REMOVIDOS: nome exato do jogo. Ele continua no site, mas fica fora
// marcado como removido e não entra no sorteio.
const REMOVIDOS = [
  'Family Game',
  'Dominó Colorido',
  'Amigos de Merda',
  'FDP: Foi de Propósito',
  'What Do You Meme?',
  'Jogo da Vida',
  'Banco Imobiliário',
  'Baralho Pixar (Trunfo)',
];

// QUEM NÃO VEM: nome exato (como em OWN). Os jogos que só essa pessoa traria
// continuam no site, mas saem do sorteio. Jogo com duas cópias de donos
// diferentes passa a ter uma só.
const AUSENTES = ['Victor'];

// JOGOS DE GANHAR OU PERDER (times, duelos e quem chega primeiro).
// Quem vence leva o número de jogadores da mesa; os demais, 0.
const GANHAR_OU_PERDER = [
  'UNO No Mercy', 'Skull', 'Bang!', 'Sintonia', 'Codenames',
  'Rick and Morty: Total Rickall', 'Scotland Yard', 'Combate',
  'Family Game', 'War', 'War II',
];

// JOGOS COOPERATIVOS: a mesa inteira vence ou perde junto.
// Vitória: cada um leva os pontos do meio da tabela (mesa de 4 = 3 pontos). Derrota: 0.
const COOPERATIVOS = ['The Mind', 'ITO', 'Pandemic', 'Entre Linhas'];

// Todos os outros jogos são de colocação: 1º leva o número de jogadores da mesa,
// 2º um a menos, até o último com 1 ponto.

// DESCRIÇÕES curtas que aparecem ao clicar no jogo.
const DESC = {
  'Fantasma Blitz': 'Jogo de velocidade, atenção e reflexos. Cinco objetos ficam no centro da mesa e, a cada carta revelada, todos tentam pegar o objeto certo antes dos outros. Quem conquistar mais cartas vence.',
  'Entre Linhas': 'Cooperativo de associação de palavras. Cada jogador dá uma única dica que ligue duas palavras da grade, e os demais tentam descobrir quais são. Para ligar "neve" e "cenoura", a dica poderia ser "boneco".',
  'Imagine': 'Adivinhação e criatividade, sem falar nada. Os jogadores combinam e sobrepõem cartas transparentes com desenhos e símbolos para representar filmes, personagens, objetos e situações, e os demais tentam adivinhar.',
  'Duelo: Kung-Fu': 'Mestres de kung fu disputam um torneio com cartas escondidas. Na sua vez, desafie alguém para um duelo ou junte informações sobre as cartas dos outros. Quem perde o duelo descarta; vence o último com cartas na mão.',
  'Tavern Tussle': 'Você é o dono da taverna e coleciona as histórias dos heróis que passam por lá. A cada rodada, escolha uma carta para usar, descarte outra e passe o resto para o lado. Vence quem tiver mais pontos no fim.',
  'Port Royal: A Caminho!': 'A versão de bolso de Port Royal. Vire cartas do baralho arriscando a sorte: navios dão moedas e pessoas podem ser contratadas. Mas se aparecerem dois navios da mesma cor, você perde tudo da vez. Vence quem fizer mais pontos.',
  'Exploding Kittens': 'Compre cartas e torça para não puxar um gatinho explosivo. Quem explode está fora; o último vivo vence. Com Imploding Kittens entram cartas que mudam a ordem do baralho e um gatinho que implode aos poucos.',
  'Coup': 'Cada jogador tem dois personagens escondidos e pode usar a ação de qualquer personagem, tendo ele ou não. Blefe, desafie quem parece mentir e derrube as influências dos outros. Vence o último com personagem.',
  'Quem Foi?': 'Jogo de cartas de memória e blefe em que cada um tenta descobrir e esconder quem fez o quê.',
  'Pool Party Stars': 'Jogo de cartas com dedução e muita interação, ambientado numa festa na piscina.',
  'The Mind': 'Cooperativo e sem conversa: todos jogam suas cartas na mesa em ordem crescente, só no feeling do tempo. A mesa vence se passar por todos os níveis.',
  'UNO No Mercy': 'O UNO mais cruel: cartas de +6 e +10, compras que se acumulam, troca de mãos e cartas que eliminam. Quem juntar 25 cartas na mão está fora. Vence quem esvaziar a mão primeiro ou sobrar por último.',
  'Zombie Dice: Horde Edition': 'Você é um zumbi: role os dados, guarde cérebros e pare antes de levar três tiros. Quem chegar a 13 cérebros vence.',
  'Set': 'Doze cartas na mesa e todos procurando ao mesmo tempo trincas em que cada característica é toda igual ou toda diferente. Quem juntar mais trincas vence.',
  'Baralho Pixar (Trunfo)': 'Super Trunfo com personagens da Pixar: escolha um atributo da sua carta e quem tiver o maior valor leva as cartas da rodada. Vence quem ficar com o baralho todo.',
  'Dominó Colorido': 'Dominó com cores no lugar dos números, para encaixar peças iguais.',
  'Amigos de Merda': 'Uma pessoa lê uma situação e os outros jogam a carta que acham mais engraçada para ela. Quem lê escolhe a vencedora da rodada.',
  'FDP: Foi de Propósito': 'Party game de humor adulto: cada rodada tem uma situação e os jogadores respondem com as cartas mais absurdas. O juiz escolhe a melhor.',
  'What Do You Meme?': 'Um juiz mostra uma foto e todos jogam a legenda mais engraçada. O juiz escolhe a vencedora e o papel passa adiante.',
  'Dixit': 'Cartas ilustradas e uma dica por rodada. O narrador quer que alguns acertem a carta dele, mas não todos. Pontua quem é intuitivo e quem engana os outros.',
  'Skull': 'Cada um esconde flores e talvez uma caveira em pilhas de discos. Aposte quantas flores consegue revelar sem achar uma caveira. Duas apostas certas vencem o jogo.',
  'ITO': 'Cooperativo: cada um recebe um número secreto e o descreve com uma palavra dentro de um tema. A mesa tenta colocar as cartas em ordem sem dizer os números.',
  'Perfil Express': 'Uma carta, um segredo e uma série de dicas. Quem adivinhar com menos dicas leva mais pontos. Versão rápida do clássico Perfil.',
  'Bang!': 'Faroeste com papéis secretos: o xerife e seus ajudantes contra os foras da lei, com um renegado no meio. Cada lado vence de um jeito diferente.',
  'Sintonia': 'Em dois times, um jogador dá uma dica para indicar um ponto numa escala entre dois opostos, como quente e frio. O time gira o ponteiro e pontua pela proximidade.',
  'Codenames': 'Dois times, dois mestres espiões. Com uma palavra e um número, o mestre tenta fazer o time achar seus agentes na grade sem tocar no assassino.',
  'Ticket to Ride: New York': 'Versão rápida de Ticket to Ride em Nova York: junte cartas de táxi, ligue destinos e pontue por rotas e pontos turísticos.',
  'Rick and Morty: Total Rickall': 'Os parasitas tomaram a casa dos Smith. Os jogadores precisam descobrir quais cartas são memórias falsas e eliminá-las sem atirar em quem é de verdade.',
  '7 Wonders': 'Três eras de draft: escolha uma carta, passe o resto. Construa sua civilização com ciência, guerra, comércio e maravilhas. Todos jogam ao mesmo tempo.',
  'Azul': 'Pegue azulejos de uma cor nas fábricas e monte a parede do seu palácio. Pontua quem completa linhas, colunas e cores sem desperdiçar peças.',
  'Pandemic': 'Cooperativo: quatro doenças se espalham pelo mundo e a equipe precisa descobrir as curas antes que os surtos saiam do controle.',
  'Scotland Yard': 'Um jogador é o Senhor X, escondido em Londres, e os outros são detetives que o caçam por táxi, ônibus e metrô.',
  'Combate': 'Duelo de exércitos com peças escondidas: mova suas patentes, ataque e descubra onde o adversário escondeu a bandeira.',
  'Heat: Pedal to the Metal': 'Corrida de carros em que você controla o câmbio e o calor do motor. Acelere nas retas, freie nas curvas e cruze a linha de chegada primeiro.',
  'Academia': 'Um jogador lê uma palavra difícil e os outros inventam definições falsas. Pontua quem acerta a definição verdadeira e quem engana os outros com a sua.',
  'Jogo da Vida': 'Percorra a vida no tabuleiro: carreira, casamento, filhos e investimentos. Quem chegar à aposentadoria com mais dinheiro vence.',
  'Munchkin': 'Derrube monstros, pegue tesouros e passe a perna nos amigos. Vence quem chegar ao nível 10 primeiro.',
  'Poker': "Texas Hold'em: duas cartas na mão, cinco na mesa, apostas e blefe. Vence quem ficar com todas as fichas ou tiver mais ao fim do tempo.",
  'Agricola': 'Você é um fazendeiro do século XVII: aumente a família, plante, crie animais e reforme a casa. Vence quem tiver a fazenda mais completa.',
  'War': 'Conquiste territórios no mapa-múndi, receba exércitos e cumpra seu objetivo secreto antes dos outros.',
  'War II': 'War com novas tropas e regras de combate, no mesmo mapa-múndi e com objetivos secretos.',
  'Banco Imobiliário': 'Compre propriedades, construa casas e hotéis e cobre aluguel de quem cair nelas. Vence quem ficar com mais patrimônio.',
  'Family Game': 'Coletânea de jogos clássicos de tabuleiro, como xadrez, damas e gamão.',
};

// MANUAIS: link do manual de regras de cada jogo.
// PDFs diretos vêm da ludoteca das bibliotecas de SP ou da editora; os links da
// Ludopedia pedem uma conta gratuita para baixar o arquivo.
const MANUAL = {
  'Fantasma Blitz': 'https://ludopedia.com.br/jogo/ghost-blitz/anexos/242218',
  'Entre Linhas': 'https://ludopedia.com.br/jogo/entre-linhas-cross-clues/anexos/172626',
  'Imagine': 'https://ludopedia.com.br/jogo/imagine/anexos/88797',
  'Duelo: Kung-Fu': 'https://ludopedia.com.br/jogo/duelo-kung-fu/anexos/55764',
  'Tavern Tussle': 'https://ludopedia.com.br/jogo/tavern-tussle/anexos/235944',
  'Port Royal: A Caminho!': 'https://ludopedia.com.br/jogo/port-royal-unterwegs/anexos/241223',
  'Exploding Kittens': 'https://ludoteca.spleituras.org.br/arquivos/jogos-249-regras-exploding-kittens.pdf',
  'Coup': 'https://ludoteca.spleituras.org.br/arquivos/jogos-91-regras-coup.pdf',
  'Quem Foi?': 'https://ludoteca.spleituras.org.br/arquivos/jogos-18-regras-quem-foi.pdf',
  'Pool Party Stars': 'https://ludopedia.com.br/jogo/pool-party-stars/anexos/306500',
  'The Mind': 'https://ludoteca.spleituras.org.br/arquivos/jogos-32-regras-the-mind.pdf',
  'UNO No Mercy': 'https://ludopedia.com.br/jogo/uno-show-em-no-mercy/anexos/309682',
  'Zombie Dice: Horde Edition': 'https://www.sjgames.com/dice/zombiedice/img/ZDRules_English.pdf',
  'Set': 'https://ludoteca.spleituras.org.br/arquivos/jogos-181-regras-set.pdf',
  'Baralho Pixar (Trunfo)': 'https://ludopedia.com.br/jogo/super-trunfo-disney-pixar/anexos/12676',
  'Amigos de Merda': 'https://ludopedia.com.br/jogo/amigos-de-mierda-shitty-friends/anexos/158778',
  'FDP: Foi de Propósito': 'https://ludopedia.com.br/jogo/h-d-p-hasta-donde-puedas/anexos/156224',
  'What Do You Meme?': 'https://ludopedia.com.br/jogo/what-do-you-meme/anexos/277675',
  'Dixit': 'https://ludopedia.com.br/jogo/dixit/anexos/3422',
  'Skull': 'https://ludoteca.spleituras.org.br/arquivos/jogos-20-regras-skull.pdf',
  'ITO': 'https://ludopedia.com.br/jogo/ito/anexos/273086',
  'Perfil Express': 'https://ludoteca.spleituras.org.br/arquivos/jogos-36-express.pdf',
  'Bang!': 'https://ludopedia.com.br/jogo/bang/anexos/329166',
  'Sintonia': 'https://ludopedia.com.br/jogo/wavelength/anexos/181607',
  'Codenames': 'https://ludopedia.com.br/jogo/codenames-codinames/anexos/176468',
  'Ticket to Ride: New York': 'https://ludopedia.com.br/jogo/ticket-to-ride-new-york/anexos/112841',
  'Rick and Morty: Total Rickall': 'https://ludopedia.com.br/jogo/rick-and-morty-total-rickall-card-game/anexos/153932',
  '7 Wonders': 'https://ludopedia.com.br/jogo/7-wonders-second-edition/anexos/179331',
  'Azul': 'https://ludoteca.spleituras.org.br/arquivos/jogos-59-regras-azul.pdf',
  'Pandemic': 'https://ludopedia.com.br/jogo/pandemic/arquivos',
  'Scotland Yard': 'https://ludopedia.com.br/jogo/scotland-yard-i/anexos/173517',
  'Combate': 'https://ludopedia.com.br/jogo/stratego/anexos/19500',
  'Heat: Pedal to the Metal': 'https://ludopedia.com.br/jogo/heat-pedal-to-the-metal/anexos/274207',
  'Academia': 'https://ludopedia.com.br/jogo/academia/anexos/4850',
  'Jogo da Vida': 'https://ludopedia.com.br/jogo/the-game-of-life/anexos/7941',
  'Munchkin': 'https://ludoteca.spleituras.org.br/arquivos/jogos-180-regras-munchkin.pdf',
  'Poker': 'https://pt.wikipedia.org/wiki/Texas_hold_%27em',
  'Agricola': 'https://ludopedia.com.br/jogo/agricola-15th-anniversary-edition/anexos/241918',
  'War': 'https://ludoteca.spleituras.org.br/arquivos/jogos-166-regras-war.pdf',
  'War II': 'https://ludopedia.com.br/jogo/war-ii/anexos/204616',
  'Banco Imobiliário': 'https://ludopedia.com.br/jogo/banco-imobiliario/anexos/160772',
};
// ============================================================

const OWN = { V: ['Victor', '--o-a'], A: ['Átila', '--o-b'], G: ['Gabi', '--o-c'], U: ['Augusto', '--o-d'] };
const BGG = 'https://cf.geekdo-images.com/';
// Capas: caminhos "img/..." ficam neste repositório; os demais vêm do BoardGameGeek.
const IMG = {
  'Family Game': 'img/family-game.webp',
  'Quem Foi?': 'img/quem-foi.webp',
  'Pool Party Stars': 'img/pool-party-stars.webp',
  'Baralho Pixar (Trunfo)': 'img/trunfo-pixar.webp',
  'Dominó Colorido': 'img/domino-colorido.svg',
  'Amigos de Merda': 'img/amigos-de-merda.webp',
  'FDP: Foi de Propósito': 'img/fdp.webp',
  'Academia': 'img/academia.webp',
  'Coup': 'img/coup.webp',
  'Codenames': 'img/codigo-secreto.webp',
  'Banco Imobiliário': 'img/banco-imobiliario.webp',
  'Agricola': 'img/agricola-15.webp',
  'UNO No Mercy': 'img/uno-no-mercy.webp',
  'War II': 'img/war-ii.webp',
  'Duelo: Kung-Fu': 'img/duelo-kung-fu.webp',
  'Tavern Tussle': 'img/tavern-tussle.webp',
  'Port Royal: A Caminho!': 'img/port-royal-a-caminho.webp',
  'Fantasma Blitz': 'img/fantasma-blitz.webp',
  'Entre Linhas': 'img/entre-linhas.webp',
  'Imagine': 'img/imagine.webp',
  'Exploding Kittens': 'N8bL53-pRU7zaXDTrEaYrw__itemrep/img/ON0bQporMQQ9KJlVC2UP8LAa_WI=/fit-in/246x300/filters:strip_icc()/pic2691976.png',
  'The Mind': 'q_JGK291hrhnhiRB0667oA__itemrep/img/w6x_ahGLQVe2u6trDx0kO91OprM=/fit-in/246x300/filters:strip_icc()/pic3979766.png',
  'Zombie Dice: Horde Edition': 'iPy584JMAJYrupqRdQp8gA__itemrep/img/-eoNaJ0RxYQ0vxngXn-HnMU_PY4=/fit-in/246x300/filters:strip_icc()/pic4991962.jpg',
  'Set': 'uEtWO_Ag8OxbG6NkSZbH6A__itemrep/img/Q-d3FEGSmReugCuzy-IzK_KSgNI=/fit-in/246x300/filters:strip_icc()/pic7627182.png',
  'Dixit': 'J0PlHArkZDJ57H-brXW2Fw__itemrep/img/tsmN3sAHJ6trDaWNbq08BZXtq7g=/fit-in/246x300/filters:strip_icc()/pic6738336.jpg',
  'Skull': 'GVbKORueiHezUaLfVZKlfQ__itemrep/img/IIjNSyysVdQZVUN6FEICYee8bcA=/fit-in/246x300/filters:strip_icc()/pic9315848.jpg',
  'ITO': 'CaGsrg17dVTXSP_7sjbm9w__itemrep/img/lYqGuoaZcOhet0Pl3VWWgVI63wA=/fit-in/246x300/filters:strip_icc()/pic8381709.png',
  'Bang!': '_04xA-d-rfygm0c49HE4vA__itemrep/img/odOgplfH-u2pzHgbhhDQF0aIsmA=/fit-in/246x300/filters:strip_icc()/pic1170986.jpg',
  'Sintonia': 'z4fbPdmJg_5yphJEvql4ZA__itemrep/img/Dnjsh4DWMkiZBsPszNWs8bqtvGY=/fit-in/246x300/filters:strip_icc()/pic4552862.png',
  'Ticket to Ride: New York': 'v0YHI6x4g8dJdtSqaxMdiA__itemrep/img/7CVBQJiB_ir4w8Ek8-T7XsTYGI8=/fit-in/246x300/filters:strip_icc()/pic4132194.jpg',
  '7 Wonders': '35h9Za_JvMMMtx_92kT0Jg__itemrep/img/EUlr4of74-i75S-jIrgNfaQ3M6Q=/fit-in/246x300/filters:strip_icc()/pic7149798.jpg',
  'Azul': 'aPSHJO0d0XOpQR5X-wJonw__itemrep/img/6oRLPDvy4zz3gOZM6e6NzIk8Seg=/fit-in/246x300/filters:strip_icc()/pic6973671.png',
  'Pandemic': 'S3ybV1LAp-8SnHIXLLjVqA__itemrep/img/wAMLbgihOl7dJDHnvqt7OXKEV-4=/fit-in/246x300/filters:strip_icc()/pic1534148.jpg',
  'Scotland Yard': 'yEhaXszPTy5N4hiY469DPA__itemrep/img/V9qe3zL7yZFljRg6A4EWWRH0g4s=/fit-in/246x300/filters:strip_icc()/pic8377405.jpg',
  'Combate': 'FCOo5cVkf6Le5brx_B7zDg__itemrep/img/ooWsVjNb98pnMB6Y0JJoN4FMUNs=/fit-in/246x300/filters:strip_icc()/pic9063233.jpg',
  'Heat: Pedal to the Metal': '-vOrd4bOspibyohYExLqWg__itemrep/img/mSj0nZUY3ofhIXFZJLGzF-6MQTg=/fit-in/246x300/filters:strip_icc()/pic6940449.png',
  'Jogo da Vida': 'c4S2XDRb_DCYCAV-ZAzDpg__itemrep/img/3NPhqG3Emz0QukNRqVFBb_hsYQk=/fit-in/246x300/filters:strip_icc()/pic288405.jpg',
  'Munchkin': 'J-ts3MW0UhDzs621TR6cog__itemrep/img/2MRtjy32fdzTBDCvUk73dA-ZtJk=/fit-in/246x300/filters:strip_icc()/pic1871016.jpg',
  'Poker': 'QhsvR9GY0LbTpj27fairWA__itemrep/img/IIsS7i2vl6oxHijl8GrGzIc7SHM=/fit-in/246x300/filters:strip_icc()/pic186610.jpg',
  'What Do You Meme?': '5Pmk8PrpMHPMg0hG8fJz9w__itemrep/img/WJkMfOO1Wp7vfmHgkrz7Te6j_78=/fit-in/246x300/filters:strip_icc()/pic3749720.png',
  'Perfil Express': '2yNE2FeoyrNPqvz3qvTQvQ__itemrep/img/fSJXzlGPq3SLD3yulkvbbWXWgJw=/fit-in/246x300/filters:strip_icc()/pic7529924.png',
  'Rick and Morty: Total Rickall': 'Gtprfq3orl77NS5FotVbkA__itemrep/img/La0Hlnv6u1IB9JYUyzMMvUeEXSY=/fit-in/246x300/filters:strip_icc()/pic3979905.jpg',
  'War': '9X_R9Hbzp2LoXNdeXa2zJQ__itemrep/img/nVVar5SwCsWlQ_pXOR95g7PIlEU=/fit-in/246x300/filters:strip_icc()/pic279059.jpg',
};

// BÔNUS DE DURAÇÃO: os pontos de cada mesa são multiplicados pelo peso da categoria do jogo.
const CATS = [
  { id: 'relampago', k: 'k1', name: 'Relâmpago', time: 'até 20 min', peso: 1,
    desc: 'Partidas curtas de cartas e dados. Boas para abrir o dia, encher intervalos e fazer várias rodadas eliminatórias.',
    games: [
      ['Exploding Kittens', '+ Imploding Kittens (expansão)', 'VA', 2, 6, '~15 min', 'Dá para rodar duas mesas ao mesmo tempo', 1],
      ['Coup', '', 'VA', 2, 6, '~15 min', 'Blefe, dá para rodar duas mesas', 1],
      ['Quem Foi?', '', 'A', 3, 6, '~15 min', 'Cartas, memória e blefe'],
      ['Pool Party Stars', '', 'A', 3, 6, '~15–20 min', 'Cartas, dedução e interação'],
      ['The Mind', '', 'V', 2, 4, '~20 min', 'Cooperativo: pontuar pelo nível alcançado'],
      ['UNO No Mercy', "Show 'Em No Mercy", 'V', 2, 6, '~15–20 min', 'Uma mão por partida'],
      ['Zombie Dice: Horde Edition', '', 'V', 2, 99, '~15 min', 'Dados, regras em 1 minuto'],
      ['Set', '', 'A', 1, 99, '~20 min', 'Velocidade e percepção'],
      ['Baralho Pixar (Trunfo)', '', 'V', 2, 8, '~15 min', 'Bom para mata-mata rápido'],
      ['Dominó Colorido', '', 'V', 2, 4, '~15 min', ''],
      ['Duelo: Kung-Fu', '', 'U', 2, 4, '~5–15 min', 'Blefe e dedução, partidas bem curtas'],
      ['Tavern Tussle', '', 'U', 2, 4, '~15 min', 'Draft de cartas'],
      ['Port Royal: A Caminho!', 'Versão de bolso', 'U', 2, 4, '~20 min', 'Sorte e risco: parar ou virar mais uma'],
      ['Fantasma Blitz', '', 'G', 2, 8, '~20 min', 'Velocidade e reflexo'],
      ['Entre Linhas', '', 'G', 2, 6, '~15 min', 'Cooperativo de palavras'],
    ] },
  { id: 'mesa-principal', k: 'k2', name: 'Mesa Principal', time: 'até 45 min', peso: 2,
    desc: 'O miolo do campeonato: party games mais longos e jogos de estratégia que cabem em menos de uma hora.',
    games: [
      ['Amigos de Merda', '+ Amigos de Merda 2', 'VG', 3, 10, '~30 min', 'Dá para rodar duas mesas', 1],
      ['FDP: Foi de Propósito', '', 'G', 4, 12, '~30 min', 'Humor adulto, no estilo de Amigos de Merda'],
      ['What Do You Meme?', '', 'V', 3, 99, '~30 min', 'Party de julgamento, igual ao anterior'],
      ['Dixit', '', 'V', 3, 6, '~30 min', 'Narrativa e intuição'],
      ['Skull', '', 'A', 3, 6, '~20–30 min', 'Blefe'],
      ['ITO', '', 'G', 2, 10, '~30 min', 'Cooperativo, aguenta grupo grande'],
      ['Perfil Express', 'Música / Ciência', 'V', 2, 6, '~30 min', 'Perguntas e dicas'],
      ['Bang!', '', 'G', 4, 7, '~30–40 min', 'Papéis secretos, melhor com 5+'],
      ['Codenames', 'Código Secreto (edição brasileira)', 'A', 4, 8, '~15–30 min', 'Em times, ótimo para formato de duplas'],
      ['Ticket to Ride: New York', '', 'A', 2, 4, '~15–30 min', 'Estratégia leve'],
      ['Rick and Morty: Total Rickall', '', 'G', 2, 5, '~20–30 min', 'Cartas, cooperativo com traição: achar as memórias falsas'],
      ['7 Wonders', '', 'A', 3, 7, '~30–45 min', 'Aguenta mesa grande no mesmo tempo'],
      ['Azul', '', 'A', 2, 4, '~30–45 min', 'Pontuação clara, fácil de arbitrar'],
      ['Pandemic', '', 'G', 2, 4, '~45 min', 'Cooperativo: pontuar por vitória ou tempo'],
      ['Imagine', '', 'G', 3, 8, '~30 min', 'Adivinhação com cartas transparentes'],
      ['Family Game', 'Xadrez, damas, gamão e outros', 'V', 2, 2, '~20–45 min', 'Duelos. Usar relógio no xadrez para caber no tempo'],
    ] },
  { id: 'maratona', k: 'k3', name: 'Maratona', time: '1 h ou mais', peso: 3,
    desc: 'Uma partida por mesa, de preferência começando cedo. Vale combinar antes um limite de tempo e um critério de desempate.',
    games: [
      ['Sintonia', '', 'G', 2, 12, '~30–45 min', 'Em dois times, ideal com 6+. Jogar até 10 pontos'],
      ['Scotland Yard', '', 'V', 2, 6, '~45 min', 'Um contra todos: pensar em como pontuar'],
      ['Combate', '', 'VG', 2, 2, '~30–45 min', 'Dois duelos ao mesmo tempo', 1],
      ['Heat: Pedal to the Metal', '', 'G', 1, 6, '~1–1h30', 'Corrida. Com mesa cheia passa de 1 h. Ranking pela chegada'],
      ['Academia', '', 'G', 2, 12, '~1 h', 'Blefe com definições'],
      ['Jogo da Vida', '', 'V', 2, 6, '~60 min', 'Bastante sorte'],
      ['Munchkin', '+ 2 expansões', 'AG', 3, 6, '~1–2 h', 'Pode passar de 2 h com mesa cheia', 1],
      ['Poker', 'Baralho + Fichas de Poker', 'AV', 2, 10, '~1–2 h', 'Duração depende dos blinds'],
      ['Agricola', 'Edição de 15 anos', 'A', 1, 4, '~2–3 h', 'O mais estratégico da lista. Explicar regras antes'],
      ['War', '', 'V', 3, 6, '~2–4 h', 'Definir limite de rodadas ou de tempo'],
      ['War II', '', 'G', 3, 6, '~2–4 h', 'Pode rodar junto com o War, em outra mesa'],
      ['Banco Imobiliário', '', 'VG', 2, 6, '~2–3 h', 'Com limite de tempo, vence quem tiver mais patrimônio', 1],
    ] },
];

const removed = new Set(REMOVIDOS);
const awayOwn = new Set(Object.keys(OWN).filter(k => AUSENTES.includes(OWN[k][0])));
const winLose = new Set(GANHAR_OU_PERDER);
const coop = new Set(COOPERATIVOS);

// Lista plana de jogos, com a categoria de cada um.
const GAMES = CATS.flatMap(c => c.games.map(([name, sub, own, pmin, pmax, dur, note, two]) => ({
  name, sub, own, pmin, pmax, dur, note,
  // donos que vêm; jogo de dois donos com ×2 tem uma cópia de cada
  ...(() => { const here = [...own].filter(l => !awayOwn.has(l)).length;
    return { away: here === 0, copies: two ? (own.length > 1 ? Math.max(1, here) : 2) : 1 }; })(),
  cat: c.id, k: c.k, catName: c.name, peso: c.peso || 1,
  removed: removed.has(name),
  type: coop.has(name) ? 'coop' : winLose.has(name) ? 'win' : 'rank',
  desc: DESC[name] || '', manual: MANUAL[name] || '',
  img: IMG[name] ? (IMG[name].startsWith('img/') ? IMG[name] : BGG + IMG[name]) : '',
})));

const initials = n => n.replace(/[^\p{L}\p{N} ]/gu, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const players = (a, b) => b === 99 ? `${a}+` : a === b ? `${a}` : `${a}–${b}`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const cover = (g, cls = '') => g.img
  ? `<img src="${g.img}" alt="" loading="lazy" decoding="async" class="${cls}" onload="this.classList.add('ok')" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'ini',textContent:'${initials(g.name)}'}))">`
  : `<span class="ini">${initials(g.name)}</span>`;

// Nome do tipo de pontuação e pontos de cada um numa vitória cooperativa.
const TYPE_LABEL = { rank: 'Colocação', win: 'Ganhar ou perder', coop: 'Cooperativo' };
const coopPts = n => Math.ceil((n + 1) / 2);

const game = name => GAMES.find(g => g.name === name);
// Multiplicador de pontos do jogo (1 se o jogo não estiver na lista).
const peso = name => (game(name) || {}).peso || 1;

window.CBG = { EVENTO, CONFIRMADOS, AUSENTES, FOTOS, REMOVIDOS, OWN, CATS, GAMES, removed, initials, players, esc, cover, TYPE_LABEL, coopPts, game, peso };
})();

// Dados compartilhados por todas as páginas do campeonato.
// Para editar o evento, os jogos removidos ou a lista de jogos, mexa só neste arquivo.
(() => {

// ============================================================
// EVENTO: troque "A definir" pelas informações reais.
const EVENTO = {
  data: 'A definir',
  horario: 'A definir',
  local: 'A definir',
  jogadores: 12,
  organizacao: 'Victor, Átila, Gabi e Lyon',
};

// JOGOS REMOVIDOS: nome exato do jogo. Ele continua no site, mas fica fora
// do filtro "Em jogo" e não entra no sorteio.
const REMOVIDOS = [
  'Family Game',
  'Dominó Colorido',
];

// JOGOS DE GANHAR OU PERDER (times, cooperativos, duelos e quem chega primeiro).
// Quem vence leva o número de jogadores da mesa; os demais, 0.
// Todos os outros jogos são de colocação: 1º leva o número de jogadores da mesa,
// 2º um a menos, até o último com 1 ponto.
const GANHAR_OU_PERDER = [
  'The Mind', 'UNO', 'Skull', 'ITO', 'Bang!', 'Sintonia', 'Codenames',
  'Rick and Morty: Total Rickall', 'Pandemic', 'Scotland Yard', 'Combate',
  'Family Game', 'War', 'War II',
];
// ============================================================

const OWN = { V: ['Victor', '--o-a'], A: ['Átila', '--o-b'], G: ['Gabi', '--o-c'] };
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
  'War II': 'img/war-ii.webp',
  'Exploding Kittens': 'N8bL53-pRU7zaXDTrEaYrw__itemrep/img/ON0bQporMQQ9KJlVC2UP8LAa_WI=/fit-in/246x300/filters:strip_icc()/pic2691976.png',
  'Coup': 'MWhSY_GOe2-bmlQ2rntSVg__itemrep/img/QRw3T5XGsrRs-QKCSpzwE7nFqOg=/fit-in/246x300/filters:strip_icc()/pic2016054.jpg',
  'The Mind': 'q_JGK291hrhnhiRB0667oA__itemrep/img/w6x_ahGLQVe2u6trDx0kO91OprM=/fit-in/246x300/filters:strip_icc()/pic3979766.png',
  'UNO': '-DHiHBBSnvaLu0Do8CIykQ__itemrep/img/m4GOPbjQ_C6lclrlQQqvLkVtyo8=/fit-in/246x300/filters:strip_icc()/pic8204165.jpg',
  'Zombie Dice: Horde Edition': 'iPy584JMAJYrupqRdQp8gA__itemrep/img/-eoNaJ0RxYQ0vxngXn-HnMU_PY4=/fit-in/246x300/filters:strip_icc()/pic4991962.jpg',
  'Set': 'uEtWO_Ag8OxbG6NkSZbH6A__itemrep/img/Q-d3FEGSmReugCuzy-IzK_KSgNI=/fit-in/246x300/filters:strip_icc()/pic7627182.png',
  'Dixit': 'J0PlHArkZDJ57H-brXW2Fw__itemrep/img/tsmN3sAHJ6trDaWNbq08BZXtq7g=/fit-in/246x300/filters:strip_icc()/pic6738336.jpg',
  'Skull': 'GVbKORueiHezUaLfVZKlfQ__itemrep/img/IIjNSyysVdQZVUN6FEICYee8bcA=/fit-in/246x300/filters:strip_icc()/pic9315848.jpg',
  'ITO': 'CaGsrg17dVTXSP_7sjbm9w__itemrep/img/lYqGuoaZcOhet0Pl3VWWgVI63wA=/fit-in/246x300/filters:strip_icc()/pic8381709.png',
  'Bang!': '_04xA-d-rfygm0c49HE4vA__itemrep/img/odOgplfH-u2pzHgbhhDQF0aIsmA=/fit-in/246x300/filters:strip_icc()/pic1170986.jpg',
  'Sintonia': 'z4fbPdmJg_5yphJEvql4ZA__itemrep/img/Dnjsh4DWMkiZBsPszNWs8bqtvGY=/fit-in/246x300/filters:strip_icc()/pic4552862.png',
  'Codenames': 'nC6ifPCDnAItwoKSKXVrnw__itemrep/img/iM9m6bb1zTCzDzkXhiKE5V1gomc=/fit-in/246x300/filters:strip_icc()/pic8907965.jpg',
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
  'Agricola': '3L6ZtOll9W5O6-3-EwSMyw__itemrep/img/8VVXhLllK6HGLr406rykMMFimUQ=/fit-in/246x300/filters:strip_icc()/pic1899157.jpg',
  'What Do You Meme?': '5Pmk8PrpMHPMg0hG8fJz9w__itemrep/img/WJkMfOO1Wp7vfmHgkrz7Te6j_78=/fit-in/246x300/filters:strip_icc()/pic3749720.png',
  'Perfil Express': '2yNE2FeoyrNPqvz3qvTQvQ__itemrep/img/fSJXzlGPq3SLD3yulkvbbWXWgJw=/fit-in/246x300/filters:strip_icc()/pic7529924.png',
  'Rick and Morty: Total Rickall': 'Gtprfq3orl77NS5FotVbkA__itemrep/img/La0Hlnv6u1IB9JYUyzMMvUeEXSY=/fit-in/246x300/filters:strip_icc()/pic3979905.jpg',
  'War': '9X_R9Hbzp2LoXNdeXa2zJQ__itemrep/img/nVVar5SwCsWlQ_pXOR95g7PIlEU=/fit-in/246x300/filters:strip_icc()/pic279059.jpg',
  'Banco Imobiliário': '9nGoBZ0MRbi6rdH47sj2Qg__itemrep/img/8EP4ErNA709diOt6fUyJH30FtbU=/fit-in/246x300/filters:strip_icc()/pic5786795.jpg',
};

const CATS = [
  { id: 'relampago', k: 'k1', name: 'Relâmpago', time: 'até 20 min',
    desc: 'Partidas curtas de cartas e dados. Boas para abrir o dia, encher intervalos e fazer várias rodadas eliminatórias.',
    games: [
      ['Exploding Kittens', '+ Imploding Kittens (expansão)', 'VA', 2, 6, '~15 min', 'Dá para rodar duas mesas ao mesmo tempo', 1],
      ['Coup', '', 'VA', 2, 6, '~15 min', 'Blefe, dá para rodar duas mesas', 1],
      ['Quem Foi?', '', 'A', 3, 6, '~15 min', 'Cartas, memória e blefe'],
      ['Pool Party Stars', '', 'A', 3, 6, '~15–20 min', 'Cartas, dedução e interação'],
      ['The Mind', '', 'V', 2, 4, '~20 min', 'Cooperativo: pontuar pelo nível alcançado'],
      ['UNO', "+ Show 'em No Mercy, Liar's UNO, Flip!, Teams e DOS", 'V', 2, 10, '~15–20 min', 'Uma mão por partida. Escolher a versão oficial'],
      ['Zombie Dice: Horde Edition', '', 'V', 2, 99, '~15 min', 'Dados, regras em 1 minuto'],
      ['Set', '', 'A', 1, 99, '~20 min', 'Velocidade e percepção'],
      ['Baralho Pixar (Trunfo)', '', 'V', 2, 8, '~15 min', 'Bom para mata-mata rápido'],
      ['Dominó Colorido', '', 'V', 2, 4, '~15 min', ''],
    ] },
  { id: 'mesa-principal', k: 'k2', name: 'Mesa Principal', time: 'até 45 min',
    desc: 'O miolo do campeonato: party games mais longos e jogos de estratégia que cabem em menos de uma hora.',
    games: [
      ['Amigos de Merda', '+ Amigos de Merda 2 (Victor)', 'VG', 3, 10, '~30 min', 'Dá para rodar duas mesas', 1],
      ['FDP: Foi de Propósito', '', 'G', 4, 12, '~30 min', 'Humor adulto, no estilo de Amigos de Merda'],
      ['What Do You Meme?', '', 'V', 3, 99, '~30 min', 'Party de julgamento, igual ao anterior'],
      ['Dixit', '', 'V', 3, 6, '~30 min', 'Narrativa e intuição'],
      ['Skull', '', 'A', 3, 6, '~20–30 min', 'Blefe'],
      ['ITO', '', 'G', 2, 10, '~30 min', 'Cooperativo, aguenta grupo grande'],
      ['Perfil Express', 'Música / Ciência', 'V', 2, 6, '~30 min', 'Perguntas e dicas'],
      ['Bang!', '', 'G', 4, 7, '~30–40 min', 'Papéis secretos, melhor com 5+'],
      ['Sintonia', '', 'G', 2, 12, '~30–45 min', 'Em dois times, ideal com 6+. Jogar até 10 pontos'],
      ['Codenames', '', 'A', 4, 8, '~15–30 min', 'Em times, ótimo para formato de duplas'],
      ['Ticket to Ride: New York', '', 'A', 2, 4, '~15–30 min', 'Estratégia leve'],
      ['Rick and Morty: Total Rickall', '', 'G', 2, 5, '~20–30 min', 'Cartas, cooperativo com traição: achar as memórias falsas'],
      ['7 Wonders', '', 'A', 3, 7, '~30–45 min', 'Aguenta mesa grande no mesmo tempo'],
      ['Azul', '', 'A', 2, 4, '~30–45 min', 'Pontuação clara, fácil de arbitrar'],
      ['Pandemic', '', 'G', 2, 4, '~45 min', 'Cooperativo: pontuar por vitória ou tempo'],
      ['Scotland Yard', '', 'V', 2, 6, '~45 min', 'Um contra todos: pensar em como pontuar'],
      ['Combate', '', 'VG', 2, 2, '~30–45 min', 'Dois duelos ao mesmo tempo', 1],
      ['Family Game', 'Xadrez, damas, gamão e outros', 'V', 2, 2, '~20–45 min', 'Duelos. Usar relógio no xadrez para caber no tempo'],
    ] },
  { id: 'maratona', k: 'k3', name: 'Maratona', time: '1 h ou mais',
    desc: 'Uma partida por mesa, de preferência começando cedo. Vale combinar antes um limite de tempo e um critério de desempate.',
    games: [
      ['Heat: Pedal to the Metal', '', 'G', 1, 6, '~1–1h30', 'Corrida. Com mesa cheia passa de 1 h. Ranking pela chegada'],
      ['Academia', '', 'G', 3, 99, '~1 h', 'Blefe com definições. <span class="flag">Confirmar</span> jogadores e duração'],
      ['Jogo da Vida', '', 'V', 2, 6, '~60 min', 'Bastante sorte'],
      ['Munchkin', 'Cópia da Gabi com 2 expansões', 'AG', 3, 6, '~1–2 h', 'Pode passar de 2 h com mesa cheia', 1],
      ['Poker', 'Baralho + Fichas de Poker', 'AV', 2, 10, '~1–2 h', 'Duração depende dos blinds'],
      ['Agricola', '', 'A', 1, 4, '~2–3 h', 'O mais estratégico da lista. Explicar regras antes'],
      ['War', '', 'V', 3, 6, '~2–4 h', 'Definir limite de rodadas ou de tempo'],
      ['War II', '', 'G', 3, 6, '~2–4 h', 'Pode rodar junto com o War, em outra mesa'],
      ['Banco Imobiliário', '', 'VG', 2, 6, '~2–3 h', 'Com limite de tempo, vence quem tiver mais patrimônio', 1],
    ] },
];

const removed = new Set(REMOVIDOS);
const winLose = new Set(GANHAR_OU_PERDER);

// Lista plana de jogos, com a categoria de cada um.
const GAMES = CATS.flatMap(c => c.games.map(([name, sub, own, pmin, pmax, dur, note, two]) => ({
  name, sub, own, pmin, pmax, dur, note,
  copies: two ? 2 : 1,
  cat: c.id, k: c.k, catName: c.name,
  removed: removed.has(name),
  type: winLose.has(name) ? 'win' : 'rank',
  img: IMG[name] ? (IMG[name].startsWith('img/') ? IMG[name] : BGG + IMG[name]) : '',
})));

const initials = n => n.replace(/[^\p{L}\p{N} ]/gu, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const players = (a, b) => b === 99 ? `${a}+` : a === b ? `${a}` : `${a}–${b}`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const cover = (g, cls = '') => g.img
  ? `<img src="${g.img}" alt="" loading="lazy" decoding="async" class="${cls}" onload="this.classList.add('ok')" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'ini',textContent:'${initials(g.name)}'}))">`
  : `<span class="ini">${initials(g.name)}</span>`;

window.CBG = { EVENTO, REMOVIDOS, OWN, CATS, GAMES, removed, initials, players, esc, cover,
  game: name => GAMES.find(g => g.name === name) };
})();

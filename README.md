# Campeonato de Board Games

Site da primeira edição do campeonato, publicado pelo GitHub Pages a partir da branch `main`.

| Página | Para que serve |
|---|---|
| `index.html` | Convite do evento |
| `jogos.html` | Catálogo de jogos por categoria (Relâmpago, Mesa Principal e Maratona) |
| `sorteio.html` | Sorteio de jogadores e jogos para todas as mesas da rodada |
| `placar.html` | Lançamento dos resultados e classificação por pontos corridos |

## Onde editar

Tudo que muda com frequência está em `data.js`:

- `EVENTO`: data, horário e local do convite.
- `REMOVIDOS`: jogos que continuam no site, mas saem do sorteio.
- `GANHAR_OU_PERDER`: jogos pontuados como vitória ou derrota (os demais são por colocação).
- `COOPERATIVOS`: jogos em que a mesa vence ou perde junta.
- `DESC` e `MANUAL`: resumo e link do manual que aparecem ao clicar num jogo.
- `CATS`: a lista de jogos.

Capas próprias ficam em `img/`. As demais vêm do BoardGameGeek.

## Sorteio e placar

Os jogadores, as rodadas e os resultados ficam salvos no navegador do aparelho que está sendo usado. Use o mesmo aparelho durante o evento e exporte um backup pelo placar de vez em quando.

Organização: Victor, Átila, Gabi e Lyon.

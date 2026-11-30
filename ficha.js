// Ficha do jogo: janela com capa, descrição, pontuação e link do manual.
// Uso: FICHA.open('Nome do jogo'), ou qualquer elemento com data-ficha="Nome do jogo".
(() => {
const { game, players, esc, cover, TYPE_LABEL, coopPts } = window.CBG;

const SCORE = {
  rank: 'Colocação: o 1º leva o número de jogadores da mesa, o 2º um a menos, até o último com 1 ponto.',
  win: 'Ganhar ou perder: quem vence (ou o time vencedor) leva o número de jogadores da mesa; quem perde fica com 0.',
  coop: `Cooperativo: se a mesa vencer, cada um leva os pontos do meio da tabela (mesa de 4: ${coopPts(4)} pontos cada). Se perder, todos ficam com 0.`,
};

function manualLink(url) {
  if (!url) return '<p class="fx-none">Manual ainda não encontrado.</p>';
  const host = new URL(url).hostname;
  if (/ludopedia/.test(host)) return `<a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">Manual na Ludopedia ↗</a>
    <p class="fx-hint">Para baixar, a Ludopedia pede uma conta gratuita.</p>`;
  if (/wikipedia/.test(host)) return `<a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">Regras na Wikipédia ↗</a>`;
  return `<a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">Abrir manual (PDF) ↗</a>`;
}

let dlg;
function build() {
  dlg = document.createElement('dialog');
  dlg.className = 'ficha';
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('[data-close]')) close(); });
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  document.body.append(dlg);
}
function close() {
  dlg.classList.add('out');
  setTimeout(() => { dlg.classList.remove('out'); dlg.close(); }, 180);
}
function open(name) {
  const g = game(name);
  if (!g) return;
  if (!dlg) build();
  dlg.className = `ficha ${g.k}`;
  dlg.setAttribute('aria-label', g.name);
  dlg.innerHTML = `
    <button class="fx-x" data-close aria-label="Fechar">×</button>
    <div class="fx-cover">${cover(g)}</div>
    <div class="fx-body">
      <div class="fx-cat">${esc(g.catName)}${g.removed ? ' · <b>Removido</b>' : ''}</div>
      <h2>${esc(g.name)}</h2>
      ${g.sub ? `<div class="fx-sub">${esc(g.sub)}</div>` : ''}
      <div class="fx-meta"><span>${players(g.pmin, g.pmax)} jogadores</span><span>${esc(g.dur)}</span><span class="tag">${TYPE_LABEL[g.type]}</span></div>
      ${g.desc ? `<p class="fx-desc">${esc(g.desc)}</p>` : ''}
      <p class="fx-score">${SCORE[g.type]}${g.peso > 1 ? ` <b>Por ser da categoria ${esc(g.catName)}, os pontos valem ×${g.peso}.</b>` : ''}</p>
      <div class="fx-man">${manualLink(g.manual)}</div>
    </div>`;
  dlg.showModal();
  dlg.querySelector('.fx-x').focus();
}

document.addEventListener('click', e => {
  const el = e.target.closest('[data-ficha]');
  if (!el || e.target.closest('a[href]:not([data-ficha]), button:not([data-ficha])')) return;
  e.preventDefault();
  open(el.dataset.ficha);
});
document.addEventListener('keydown', e => {
  const el = e.target.closest && e.target.closest('[data-ficha]');
  if (el && (e.key === 'Enter' || e.key === ' ') && el.tagName !== 'BUTTON') { e.preventDefault(); open(el.dataset.ficha); }
});

window.FICHA = { open, close };
})();

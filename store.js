// Estado do evento (jogadores, rodadas, resultados), salvo no navegador deste aparelho.
(() => {
const KEY = 'cbg-edicao1-2026';
const blank = () => ({
  v: 1,
  players: Array.from({ length: 12 }, (_, i) => ({ id: 'p' + (i + 1), name: (window.CBG && window.CBG.CONFIRMADOS[i]) || `Jogador ${i + 1}`, on: true })),
  rounds: [],   // { id, n, cat, at, tables: [{ id, game, type: 'rank'|'win'|'coop', players: [ids], pos: {id: n}, winners: [ids], won, done }] }
});

// Quem ainda está com o nome padrão ("Jogador N") recebe o nome do N-ésimo confirmado.
// Nomes editados à mão no placar não são tocados.
function fillNames(s) {
  const conf = (window.CBG && window.CBG.CONFIRMADOS) || [];
  s.players.forEach((p, i) => { if (conf[i] && p.name === `Jogador ${i + 1}`) p.name = conf[i]; });
  return s;
}

let mem = null;
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) { const s = JSON.parse(raw); if (s && Array.isArray(s.players) && Array.isArray(s.rounds)) return fillNames(s); }
  } catch (e) { /* armazenamento indisponível: usa memória */ }
  return mem || (mem = blank());
}
function save(s) {
  mem = s;
  try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; }
}

// Pontos de uma mesa: { playerId: pontos }
function tablePoints(t) {
  const n = t.players.length, out = {};
  const m = window.CBG.peso(t.game); // bônus de duração da categoria do jogo
  t.players.forEach(id => { out[id] = 0; });
  if (!t.done) return out;
  if (t.type === 'coop') { if (t.won) t.players.forEach(id => { out[id] = window.CBG.coopPts(n) * m; }); }
  else if (t.type === 'win') (t.winners || []).forEach(id => { if (id in out) out[id] = n * m; });
  else t.players.forEach(id => { const p = t.pos && t.pos[id]; out[id] = p ? Math.max(n - p + 1, 1) * m : 0; });
  return out;
}

function standings(s) {
  const rows = {};
  s.players.forEach(p => { rows[p.id] = { id: p.id, name: p.name, pts: 0, games: 0, wins: 0, hist: [] }; });
  s.rounds.forEach(r => r.tables.forEach(t => {
    if (!t.done) return;
    const pts = tablePoints(t);
    t.players.forEach(id => {
      const row = rows[id]; if (!row) return;
      row.pts += pts[id]; row.games++;
      // vitória cooperativa não conta como vitória individual no desempate
      const won = t.type === 'coop' ? false : t.type === 'win' ? (t.winners || []).includes(id) : (t.pos && t.pos[id] === 1);
      if (won) row.wins++;
      row.hist.push({ r: r.n, game: t.game, pts: pts[id], won });
    });
  }));
  return Object.values(rows).sort((a, b) => b.pts - a.pts || b.wins - a.wins || a.games - b.games || a.name.localeCompare(b.name, 'pt'));
}

function exportFile(s) {
  const blob = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `campeonato-backup-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-')}.json` });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function importFile(file) {
  return file.text().then(t => {
    const s = JSON.parse(t);
    if (!s || !Array.isArray(s.players) || !Array.isArray(s.rounds)) throw new Error('Arquivo inválido');
    save(s); return s;
  });
}

function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) { el = Object.assign(document.createElement('div'), { className: 'toast', role: 'status' }); document.body.append(el); }
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('on'), 2400);
}

const uid = () => Math.random().toString(36).slice(2, 9);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

window.STORE = { KEY, load, save, blank, tablePoints, standings, exportFile, importFile, toast, uid, shuffle };
})();

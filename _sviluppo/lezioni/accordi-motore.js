/* ================= accordi: triadi, disegno e ascolto (usato da la-triade e gradi-e-funzioni) ================= */
const SPECIE = { M: { sem: [4, 7], nome: "maggiore" }, m: { sem: [3, 7], nome: "minore" }, dim: { sem: [3, 6], nome: "diminuita" }, ecc: { sem: [4, 8], nome: "eccedente" } };
/* le tre note di una triade in stato fondamentale */
function triade(nome, ott, a, sp) {
  const f = NOTA(nome, ott, a), g = NOMI.indexOf(nome);
  return [f, ...[2, 4].map((k, i) => { const n = NOMI[(g + k) % 7], o = ott + Math.floor((g + k) / 7), d = f.m + SPECIE[sp].sem[i] - midiDi(n, o); return NOTA(n, o, { 0: "", 1: "#", "-1": "b", 2: "##", "-2": "bb" }[d]); })];
}
/* evento per VexFlow con tutte le note dell'accordo */
const evAccordo = (T, fig = "w", x = {}) => Object.assign({ fig, punti: 0, p: T[0].p, acc: T[0].a || undefined, pp: T.slice(1).map(n => [n.p, n.a]), gambo: T[T.length - 1].p + T[0].p >= 8 ? -1 : 1 }, x);
/* accordi in fila sul pentagramma. L: [{ n: note, su, giu, sotto, cls }]; su = scritta sopra (gradi), giu = nome, sotto = specie. Si toccano e si sentono */
function scenaAccordi(L, o = {}) {
  const r = o.r || R(25, 980, o.yb || 235, "violino"), x0 = o.x0 || 235, x1 = o.x1 || 910, X = i => L.length === 1 ? (x0 + x1) / 2 : x0 + i * (x1 - x0) / (L.length - 1), dx = L.length === 1 ? 200 : (x1 - x0) / (L.length - 1), larga = Math.min(150, dx - 8);
  let s = L.map((c, i) => c.fondo ? `<rect class="fondo-acc ${c.fondo}" x="${X(i) - larga / 2}" y="22" width="${larga}" height="386" rx="16"/>` : "").join("");
  s += svgRigo(r) + vfRigo({ x0: r.x0, x1: r.x1, yb: r.yb, chiave: "violino", armatura: o.armatura, ev: L.map(c => evAccordo(c.n, o.fig || "w")), xs: L.map((_, i) => X(i)) });
  L.forEach((c, i) => {
    s += `<g class="ac vela" data-i="${i}" style="cursor:pointer"><rect class="colpo" x="${X(i) - dx / 2 + 2}" y="30" width="${dx - 4}" height="370"/>` + (c.su ? `<text class="grado${c.suCls ? " " + c.suCls : ""}" x="${X(i)}" y="62" style="font-size:30px">${c.su}</text>` : "") +
      (c.giu ? svgEtichetta(X(i), r.yb + 90, c.giu.nome, c.giu.a || "", "", "", 26) : "") + (c.sotto ? `<text class="notina" x="${X(i)}" y="${r.yb + 122}" style="font-size:${o.px || 19}px">${c.sotto}</text>` : "") + (c.sotto2 ? `<text class="notina" x="${X(i)}" y="${r.yb + 152}" style="font-size:${o.px || 19}px;font-weight:800;fill:#1E293B">${c.sotto2}</text>` : "") + `</g>`;
  });
  q1(o.dove || ".scena").innerHTML = s + (o.extra || ""); vfRiempi();
  qa(".ac").forEach(g => g.addEventListener("click", () => { const i = +g.dataset.i; if (o.tocca) { o.tocca(i); return; } fermaTutto(); suonaAccordo(L[i].n, .05, 1.8, o); saltaAcc(i); if (L[i].cart) cart(L[i].cart, false); }));
  return L;
}
const saltaAcc = i => { const e = q1(`.scena .ev[data-i="${i}"]`); if (e) salta(e); };
/* o.arp: prima una nota alla volta; o.basso: aggiunge la fondamentale un'ottava sotto */
function suonaAccordo(T, quando = 0, dur = 1.6, o = {}) {
  let q = quando; if (o.arp) { T.forEach((n, i) => suona(n.m, q + i * .5, .7, .9)); q += 1.7; }
  T.forEach(n => suona(n.m, q, dur, .62)); if (o.basso) suona(T[0].m - 12, q, dur, .7);
  return q + dur;
}
/* una successione di accordi: L come in scenaAccordi, giro = indici, sec = durata di ciascuno */
function suonaGiro(L, giro, o = {}) {
  if (!o.insieme) fermaTutto(); const sec = o.sec || 1.25, da = o.da || .15;
  giro.forEach((i, k) => { const ult = k === giro.length - 1; suonaAccordo(L[i].n, da + k * sec, sec * (ult ? 1.9 : .98), { basso: true }); dopo((da + k * sec) * 1000, () => { saltaAcc(o.pos ? k : i); if (o.passo) o.passo(i, k); }); });
  return da + giro.length * sec;
}

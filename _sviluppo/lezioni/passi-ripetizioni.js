/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Il ritornello", colore: "var(--c0)" },
  { nome: "Da capo", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
/* le quattro battute di ogni esempio (melodie inventate) */
const B1 = "q:c4 q:e4 q:g4 q:e4", B2 = "q:f4 q:a4 h:g4", B3 = "q:e4 q:g4 q:f4 q:d4", FIN = "w:c4", SOSP = "h:d4 h:g4", MEDIO = "q:g4 q:e4 h:c4";
/* un brano: b = battute; rit = [[da, a]] · volte = [prima, seconda] · dc / ds = battuta dove si legge D.C. / D.S. · fine · segno · acoda (da dove si salta) · coda */
const BRANI = {
  tutto: { b: [B1, B2, B3, FIN], rit: [[1, 4]] },
  meta: { b: [B1, B2, B3, FIN], rit: [[3, 4]] },
  volte: { b: [B1, B2, SOSP, FIN], rit: [[1, 3]], volte: [3, 4] },
  dc: { b: [B1, MEDIO, B3, SOSP], dc: 4, fine: 2 },
  ds: { b: [B1, B2, MEDIO, SOSP], ds: 4, segno: 2, fine: 3 },
  coda: { b: [B1, B2, SOSP, FIN], dc: 3, acoda: 2, coda: 4 },
  r12: { b: [B1, MEDIO, B3, FIN], rit: [[1, 2]] }, r24: { b: [B1, B2, B3, FIN], rit: [[2, 4]] }, r13: { b: [B1, B2, SOSP, FIN], rit: [[1, 3]] }, due: { b: [B1, SOSP, B3, FIN], rit: [[1, 2], [3, 4]] },
  dc1: { b: [MEDIO, B2, B3, SOSP], dc: 4, fine: 1 }, dc3: { b: [B1, B2, MEDIO, SOSP], dc: 4, fine: 3 }, ds22: { b: [B1, MEDIO, B3, SOSP], ds: 4, segno: 2, fine: 2 }
};
/* in che ordine si suonano le battute */
function ordine(K) {
  const out = [], fatto = new Set(), n = K.b.length; let i = 1, dopoDC = false, guardia = 0;
  while (i <= n && guardia++ < 60) {
    if (K.volte && i === K.volte[0] && fatto.has(i)) { i = K.volte[1]; continue; }
    out.push(i);
    if (dopoDC && K.fine === i) break;
    if (dopoDC && K.acoda === i) { i = K.coda; dopoDC = false; K = Object.assign({}, K, { dc: 0, ds: 0 }); continue; }
    const r = !dopoDC && (K.rit || []).find(x => x[1] === i); if (r && !fatto.has(i)) { fatto.add(i); i = r[0]; continue; }
    if (!dopoDC && (K.dc === i || K.ds === i)) { dopoDC = true; i = K.ds ? K.segno : 1; continue; }
    i++;
  }
  return out;
}
/* il segno e la coda, dai glifi di VexFlow */
function glifoVF(nome, x, y, px, cls = "seg-r") {
  const div = document.createElement("div"); div.style.cssText = "position:absolute;left:-9999px;visibility:hidden"; document.body.appendChild(div);
  const ren = new VF.Renderer(div, VF.Renderer.Backends.SVG); ren.resize(200, 200); VF.Glyph.renderGlyph(ren.getContext(), 100, 100, 40, nome);
  const p = div.querySelector("path"), b = p.getBBox(), d = p.getAttribute("d"), k = px / b.height; div.remove();
  return `<path class="${cls}" d="${d}" transform="translate(${x - (b.x + b.width / 2) * k} ${y - (b.y + b.height / 2) * k}) scale(${k})"/>`;
}
/* disegna il brano con i suoi segni. quanti = quante caselle dell'ordine si vedono già scritte */
function disegnaBrano(P, K, o = {}) {
  fermaTutto(); P.K = K; P.ord = ordine(K); const evi = o.evi || "";
  const fineRit = (K.rit || []).some(r => r[1] === K.b.length);
  const B = scenaPic(P, "s1", K.b.join(" "), { senzaFine: fineRit || K.dc === K.b.length || K.ds === K.b.length });
  const X = m => B.fineBattuta(m), top = 72, bot = 200; let s = "", velo = "";
  K.b.forEach((_, i) => { velo += `<rect class="velo-b" data-b="${i + 1}" x="${X(i) + (i ? 4 : -20)}" y="30" width="${X(i + 1) - X(i) - (i ? 8 : -12)}" height="250" rx="16"/>`; s += `<g class="tasto-b"><circle cx="${(X(i) + X(i + 1)) / 2}" cy="300" r="27" fill="#E0F2FE" stroke="#0284C7" stroke-width="3"/><text class="t-ord" x="${(X(i) + X(i + 1)) / 2}" y="313" style="font-size:38px">${i + 1}</text></g>`; });
  const punti = x => [120, 152].map(y => `<circle class="seg-r ${evi}" cx="${x}" cy="${y}" r="7.5"/>`).join("");
  (K.rit || []).forEach(([a, b]) => {
    if (a > 1) { const x = X(a - 1); s += `<rect class="seg-r ${evi}" x="${x - 6}" y="${top}" width="13" height="${bot - top}"/><rect class="seg-r ${evi}" x="${x + 14}" y="${top}" width="3.5" height="${bot - top}"/>` + punti(x + 30); }
    const x = X(b); s += `<rect class="seg-r ${evi}" x="${x - 9}" y="${top}" width="13" height="${bot - top}"/><rect class="seg-r ${evi}" x="${x - 20}" y="${top}" width="3.5" height="${bot - top}"/>` + punti(x - 33);
  });
  if (K.volte) K.volte.forEach((m, i) => { const a = X(m - 1) + 8, b = X(m) - 8; s += `<path class="volta" d="M${a} 44 V8 H${b}${i ? "" : " V44"}"/><text class="titoletto sx" x="${a + 14}" y="46" style="font-size:36px">${i + 1}.</text>`; });
  const doppia = m => m < K.b.length ? `<rect class="seg-r" x="${X(m) - 8}" y="${top}" width="3.5" height="${bot - top}"/>` : `<rect class="seg-r" x="${X(m) - 12}" y="${top}" width="4" height="${bot - top}"/>`;
  if (K.fine) s += doppia(K.fine) + `<text class="seg-t ${evi}" x="${X(K.fine) - 6}" y="50" text-anchor="end">Fine</text>`;
  if (K.dc) s += doppia(K.dc) + `<text class="seg-t ${evi}" x="${X(K.dc) - 6}" y="${K.acoda ? 50 : 50}" text-anchor="end">D.C. ${K.acoda ? "al Coda" : "al Fine"}</text>`;
  if (K.ds) s += doppia(K.ds) + `<text class="seg-t ${evi}" x="${X(K.ds) - 6}" y="50" text-anchor="end">D.S. al Fine</text>`;
  if (K.segno) s += glifoVF("segno", X(K.segno - 1) + 34, 34, 58, "seg-r " + evi);
  if (K.acoda) s += glifoVF("coda", X(K.acoda) - 30, 34, 58, "seg-r " + evi);
  if (K.coda) s += glifoVF("coda", X(K.coda - 1) + 40, 34, 58, "seg-r " + evi) + `<text class="seg-t ${evi}" x="${X(K.coda - 1) + 80}" y="50">Coda</text>`;
  q1(".s1").insertAdjacentHTML("afterbegin", velo); q1(".s1").insertAdjacentHTML("beforeend", s);
  strisciaOrdine(P, o.scritte === undefined ? P.ord.length : o.scritte, o.mancano);
}
function strisciaOrdine(P, n, extra) {
  const N = extra ? n + 1 : P.ord.length, w = Math.min(92, 900 / N), x0 = 500 - N * w / 2;
  q1(".s2").innerHTML = `<text class="notina" x="500" y="286">${extra ? "finora abbiamo suonato:" : "si suona in questo ordine:"}</text>` + Array.from({ length: N }, (_, i) => `<rect class="ord" data-k="${i}" x="${x0 + i * w + 4}" y="304" width="${w - 8}" height="72" rx="12"${i >= n ? ' stroke-dasharray="7 5"' : ""}/><text class="t-ord" data-k="${i}" x="${x0 + i * w + w / 2}" y="352" style="font-size:36px">${i < n ? P.ord[i] : extra ? "?" : ""}</text>`).join("");
}
/* suona il brano: si accende la battuta e la casella dell'ordine */
function suonaBrano(P, o = {}) {
  const ord = P.ord.slice(o.da || 0, o.fino), sec = .36, bat = sec * 4; fermaTutto(); strisciaOrdine(P, o.scrivi === false ? (o.fino || 0) : 0, o.scrivi === false ? "?" : 0);
  const ev = P.K.b.map(t => MEL(t)); let base = 0; const ini = P.K.b.map((t, i) => { const x = base; base += ev[i].length; return x; });
  ord.forEach((b, k) => {
    let t = .15 + k * bat; ev[b - 1].forEach((e, j) => { const d = valore(e.fig, e.punti) * sec, tt = t; suonaTenuto(e.midi, tt, d, .75); dopo(tt * 1000, () => salta(q1(`.s1 .ev[data-i="${ini[b - 1] + j}"]`))); t += d; });
    dopo((.15 + k * bat) * 1000, () => { qa(".velo-b").forEach(v => v.classList.toggle("on", +v.dataset.b === b)); qa(".ord").forEach(r => r.classList.toggle("on", +r.dataset.k === k)); if (o.scrivi !== false) { const c = q1(`.t-ord[data-k="${k}"]`); if (c) c.textContent = b; } });
  });
  dopo((.15 + ord.length * bat) * 1000 + 250, () => { qa(".velo-b.on, .ord.on").forEach(x => x.classList.remove("on")); if (o.fine) o.fine(); });
}
const PALCO_R = gruppoPic("s1", 26) + `<g class="s2"></g>`;
function passoSegni(o) {
  return {
    cap: o.cap, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() { svg(VB, PALCO_R); strumenti([...(o.gruppo ? [{ gruppo: o.gruppo.map(([t, k]) => ({ t, fn: () => this.asc(k) })), id: "gBr" }] : []), { t: "▶ Segui la mappa", cls: "forte", fn: () => suonaBrano(this) }, { suggerimento: o.sugg || "Segui con il dito" }]); },
    disegna(k) { this.k = k; disegnaBrano(this, BRANI[k], { evi: "evi" }); if (o.gruppo) document.querySelectorAll("#gBr .btn").forEach((b, i) => b.classList.toggle("on", o.gruppo[i][1] === k)); },
    asc(k) { this.disegna(k || this.k); suonaBrano(this); },
    fase(f, anim) { this.disegna(o.fasi[f]); cart(o.cart[f], anim); ascoltaNelTesto(this); }
  };
}
/* ---------- 1. Perché ---------- */
PASSI.push(passoSegni({
  cap: 0, breve: "Il ritornello", titolo: "Il segno di ritornello", fasi: ["tutto", "tutto", "tutto"], cart: ["Due puntini: <b>si ripete</b>", "4 battute scritte, 8 suonate", "Si torna all'inizio, <b>una volta sola</b>"],
  punti: [
    "Nella musica molte parti <b>si ripetono</b>. Per non riscriverle si usano dei segni: una specie di <b>mappa</b> che dice dove andare.",
    `Il più comune è il <b>segno di ritornello</b>: una doppia stanghetta con <b>due puntini</b>. Vuol dire: torna indietro e suona di nuovo. ${ASCOLTA("asc")}`,
    "La <b>seconda</b> volta che lo incontri vai avanti: si ripete una volta sola (se non c'è scritto altro)."
  ],
  quaderno: "<p><b>Segno di ritornello</b>: doppia stanghetta con due puntini. Si torna indietro e si ripete <b>una volta</b>.</p>"
}));
PASSI.push(passoSegni({
  cap: 0, breve: "Da dove a dove", titolo: "Da dove si ripete?", fasi: ["meta", "r12"], gruppo: [["solo la fine", "meta"], ["solo l'inizio", "r12"]], cart: ["Si ripete solo quello che sta <b>fra i due segni</b>", "Senza segno di inizio si torna <b>da capo</b>"],
  punti: [
    `I due puntini guardano <b>verso la parte da ripetere</b>. Se ci sono due segni, si ripete solo quello che sta <b>in mezzo</b>. ${ASCOLTA("asc", "▶ Ascolta", "meta")}`,
    `Se c'è solo il segno di <b>fine</b>, si torna all'inizio del brano. ${ASCOLTA("asc", "▶ Ascolta", "r12")}`
  ],
  quaderno: "<p>Si ripete la parte che sta <b>fra i due segni</b> di ritornello. Se manca il primo, si torna all'<b>inizio</b>.</p>"
}));
PASSI.push(passoSegni({
  cap: 0, breve: "Prima e seconda", titolo: "Prima e seconda volta", fasi: ["volte", "volte"], cart: ["<b>1.</b> prima volta · <b>2.</b> seconda volta", "La battuta 3 si suona <b>solo</b> la prima volta"],
  punti: [
    "A volte la ripetizione ha un <b>finale diverso</b>. Si usano due parentesi numerate: <b>1.</b> (prima volta) e <b>2.</b> (seconda volta).",
    `Alla prima esecuzione si suona la <b>1.</b> e si torna indietro. Alla seconda la <b>1.</b> si <b>salta</b> e si va diritti alla <b>2.</b> ${ASCOLTA("asc")}`
  ],
  quaderno: "<p><b>Prima e seconda volta</b>: la prima volta si suona la parentesi <b>1.</b>, la seconda si salta la 1. e si suona la <b>2.</b></p>"
}));
PASSI.push(passoSegni({
  cap: 1, breve: "Da capo al Fine", titolo: "D.C. al Fine", fasi: ["dc", "dc"], cart: ["<b>D.C.</b> = da capo", "Si torna all'inizio e ci si ferma a <b>Fine</b>"],
  punti: [
    "<b>D.C.</b> vuol dire <b>da capo</b>: si torna all'inizio del brano, alla «testa».",
    `<b>D.C. al Fine</b>: si torna da capo e si suona fino alla parola <b>Fine</b>. La prima volta, invece, la parola Fine si ignora. ${ASCOLTA("asc")}`
  ],
  quaderno: "<p><b>D.C. (da capo) al Fine</b>: si torna all'inizio e si suona fino alla parola <b>Fine</b>.</p>"
}));
PASSI.push(passoSegni({
  cap: 1, breve: "Dal Segno", titolo: "D.S. al Fine", fasi: ["ds", "ds"], cart: ["Il <b>segno</b>: una S con una barra e due punti", "Si torna al <b>segno</b>, non all'inizio"],
  punti: [
    "A volte non si torna all'inizio, ma a un punto preciso, marcato con un simbolo: il <b>segno</b>, una S con una sbarra e due punti.",
    `<b>D.S. al Fine</b> (dal segno al fine): si torna al simbolo e si suona fino a <b>Fine</b>. ${ASCOLTA("asc")}`
  ],
  quaderno: "<p><b>D.S. (dal segno) al Fine</b>: si torna al <b>segno</b> (una S sbarrata con due punti) e si suona fino a Fine.</p>"
}));
PASSI.push(passoSegni({
  cap: 1, breve: "La coda", titolo: "La coda: un finale a parte", fasi: ["coda", "coda"], cart: ["La <b>coda</b>: un cerchio con una croce", "Dopo il da capo si <b>salta</b> alla coda"],
  punti: [
    "La <b>coda</b> è un finale aggiunto, che si suona solo alla fine. Il suo simbolo è un <b>cerchio con una croce</b> e compare due volte.",
    `<b>D.C. al Coda</b>: si torna da capo; arrivati al <b>primo</b> simbolo si salta al <b>secondo</b>, dove comincia la coda. ${ASCOLTA("asc")}`
  ],
  quaderno: "<p><b>Coda</b>: il finale di un brano. <b>D.C. al Coda</b>: si torna da capo e, arrivati al simbolo della coda, si <b>salta</b> alla parte finale.</p>"
}));

/* ---------- 7. Quante battute? ---------- */
PASSI.push(passoQuiz({
  cap: 2, breve: "Quante battute?", titolo: "Quante battute si suonano in tutto?",
  punti: ["Le battute scritte sono 4. Ma quante se ne <b>suonano</b>, con le ripetizioni?", "Segui la mappa con il dito e conta ad alta voce."],
  opzioni: [5, 6, 7, 8].map(n => [String(n), n]), domanda: "Quante battute in tutto?",
  nuova: q => { const g = caso([5, 6, 7, 8]); q.id = caso(Object.keys(BRANI).filter(k => ordine(BRANI[k]).length === g)); q.chiave = q.id; return g; },
  disegna(q, risolta) { if (!q1(".s1")) q1("svg").insertAdjacentHTML("beforeend", PALCO_R); disegnaBrano(q, BRANI[q.id]); if (!risolta) q1(".s2").innerHTML = `<text class="numerone" x="500" y="345" style="fill:#94A3B8">?</text>`; },
  ascolta: q => { if (q.risolta) suonaBrano(q); else { const f = q1(".s2").innerHTML; suonaBrano(q, { scrivi: false }); q1(".s2").innerHTML = f; } },
  giusto: q => `${q.ord.join(" · ")}`, sbagliato: () => "Segui la mappa battuta per battuta e riconta"
}));

/* ---------- 8. E adesso dove si va? ---------- */
PASSI.push(passoQuiz({
  cap: 2, breve: "Dove si va?", titolo: "E adesso dove si va?",
  punti: ["Qualcuno sta suonando e si è fermato. In basso leggi le battute già suonate: qual è la <b>prossima</b>?", "Se il brano è finito, scegli «è finito»."],
  opzioni: [["1", 1], ["2", 2], ["3", 3], ["4", 4], ["è finito", 0]], domanda: "Qual è la prossima battuta?",
  nuova: q => { let salto, n = 0; do { q.id = caso(Object.keys(BRANI)); const O = ordine(BRANI[q.id]); q.n = 1 + Math.floor(Math.random() * O.length); q.pr = O[q.n] || 0; salto = q.pr !== O[q.n - 1] + 1; } while (!salto && ++n < 30); q.chiave = q.id + q.n; return q.pr; },
  disegna(q, risolta) { if (!q1(".s1")) q1("svg").insertAdjacentHTML("beforeend", PALCO_R); disegnaBrano(q, BRANI[q.id], { scritte: q.n, mancano: 1 }); q1(`.velo-b[data-b="${q.ord[q.n - 1]}"]`).classList.add("on"); if (risolta) { const c = q1(`.t-ord[data-k="${q.n}"]`); if (c) c.textContent = q.pr || "✓"; } },
  giusto: q => q.pr ? `dopo la ${q.ord[q.n - 1]} si va alla <b>${q.pr}</b>` : "il brano è finito qui",
  sbagliato: q => "Guarda il segno alla fine della battuta illuminata: è la <b>prima</b> volta che lo incontri?"
}));

/* ---------- 9. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Segno di ritornello", "doppia stanghetta con due puntini: si torna indietro e si ripete una volta."],
  [2, "Da dove si ripete", "dal segno di inizio; se manca, dall'inizio del brano."],
  [3, "Prima e seconda volta", "la prima volta si suona la 1.; la seconda si salta la 1. e si suona la 2."],
  [4, "D.C. al Fine", "da capo al fine: si torna all'inizio e si suona fino a Fine."],
  [5, "D.S. al Fine", "dal segno al fine: si torna al segno e si suona fino a Fine."],
  [6, "Coda", "il finale di un brano. D.C. al Coda: da capo, poi si salta alla coda."]
], [["frase-e-forma.html", "📖 La frase e la forma"], ["spartiti.html", "🎼 Gli spartiti"], ["solfeggio.html", "🎵 Il solfeggio"]]));

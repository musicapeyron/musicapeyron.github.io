/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "La frase", colore: "var(--c0)" },
  { nome: "Le forme", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
/* frasi di 8 tempi (inventate): melodia, accordi [tempo, note, durata] */
const FR = {
  A: { c: "#7DD3FC", m: "q:g4 q:e4 q:g4 q:c5 q:b4 q:d5 h:c5", a: [[0, [48, 55, 64], 4], [4, [43, 53, 59], 2], [6, [48, 55, 64], 2]] },
  "A'": { c: "#BAE6FD", m: "8:g4 8:a4 8:g4 8:e4 8:g4 8:b4 q:c5 8:b4 8:c5 8:d5 8:b4 h:c5", a: [[0, [48, 55, 64], 4], [4, [43, 53, 59], 2], [6, [48, 55, 64], 2]] },
  "A''": { c: "#C7D2FE", m: "q:g4 q:eb4 q:g4 q:c5 q:b4 q:d5 h:c5", a: [[0, [48, 55, 63], 4], [4, [43, 53, 59], 2], [6, [48, 55, 63], 2]] },
  B: { c: "#F9A8D4", m: "h:a4 h:e4 q:f4 q:d4 h:e4", a: [[0, [45, 52, 60], 4], [4, [50, 57, 65], 2], [6, [52, 56, 59], 2]] },
  C: { c: "#FCD34D", m: "8:c5 8:g4 8:e4 8:g4 8:c5 8:g4 8:e4 8:g4 8:d5 8:b4 8:g4 8:b4 q:d5 q:g4", a: [[0, [48, 55, 64], 4], [4, [43, 50, 59], 4]] },
  S1: { c: "#A7F3D0", n: "strofa", m: "8:e4 8:e4 q:e4 8:d4 8:c4 q:d4 8:e4 8:e4 q:d4 h:c4", a: [[0, [48, 55, 64], 4], [4, [45, 52, 60], 4]] },
  R: { c: "#FDBA74", n: "ritornello", m: "q:c5 q:c5 q:b4 q:g4 q:a4 8:a4 8:b4 h:c5", a: [[0, [48, 55, 64], 2], [2, [43, 50, 59], 2], [4, [41, 53, 57], 2], [6, [48, 55, 64], 2]] },
  I: { c: "#E2E8F0", n: "intro", m: "q:c4 q:e4 q:g4 q:e4 q:c4 q:e4 h:g4", a: [[0, [48], 4], [4, [43], 4]] },
  P: { c: "#DDD6FE", n: "ponte", m: "h:f4 h:a4 h:g4 h:b4", a: [[0, [41, 53, 57], 4], [4, [43, 50, 59], 4]] }
};
FR.S2 = Object.assign({}, FR.S1, { n: "strofa" });
const TEMPOF = .36;
/* una fila di blocchi; ogni blocco mostra il profilo della melodia (i puntini salgono e scendono come le note) */
function blocchi(L, o = {}) {
  const n = L.length, w = Math.min(o.max || 220, (956 - (n - 1) * 8) / n), x0 = 500 - (n * w + (n - 1) * 8) / 2, y = o.y || 90, h = o.h || 190;
  return L.map((k, i) => { const F = FR[k], x = x0 + i * (w + 8), ev = MEL(F.m), P = ev.map(e => e.p), lo = -2, hi = 12; let t = 0; const nome = o.nomi ? o.nomi[i] : F.n ? "" : k;
    const pt = ev.map((e, j) => { const cx = x + 14 + (w - 28) * (t + .3) / 8, cy = y + h - 26 - (P[j] - lo) / (hi - lo) * (h * .42); t += valore(e.fig, e.punti); return `<circle data-j="${j}" cx="${cx}" cy="${cy}" r="${Math.min(6.5, w / 26)}"/>`; }).join("");
    return `<g class="blocco vela" data-i="${i}" data-k="${k}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${F.c}"/>` + (F.n && !o.nomi ? `<text class="nomb" x="${x + w / 2}" y="${y + 46}" style="font-size:${Math.min(24, w / 6)}px">${F.n}</text>` : `<text class="lett" x="${x + w / 2}" y="${y + 66}">${nome}</text>`) + pt + `</g>`; }).join("");
}
/* suona i blocchi; o.solo = [indici] */
function suonaFrase(k, da) {
  const F = FR[k], ev = MEL(F.m); let t = 0;
  ev.forEach(e => { const d = valore(e.fig, e.punti); suona(e.midi, da + t * TEMPOF, d * TEMPOF * 1.05, .95); t += d; }); F.a.forEach(([q, N, d]) => N.forEach(m => suona(m, da + q * TEMPOF, d * TEMPOF, .42)));
}
function suonaBlocchi(L, o = {}) {
  fermaTutto(); const D = 8 * TEMPOF + .12; L.forEach((k, i) => { const q = .15 + i * D; suonaFrase(k, q); dopo(q * 1000, () => { const r = q1(`.blocco[data-i="${i}"] rect`); qa(".blocco rect").forEach(x => x.style.strokeWidth = ""); if (r) { r.style.strokeWidth = 6; salta(r.parentNode.querySelector("text")); } if (o.passo) o.passo(i); }); });
  dopo((.15 + L.length * D) * 1000 + 300, () => { qa(".blocco rect").forEach(x => x.style.strokeWidth = ""); if (o.fine) o.fine(); }); return L.length * D;
}
const toccaBlocchi = () => qa(".blocco").forEach(g => g.addEventListener("click", () => { fermaTutto(); suonaFrase(g.dataset.k, .05); salta(g.querySelector("text")); }));

/* ---------- 1. La frase ---------- */
const G1 = "q:e4 q:e4 q:f4 q:g4 q:g4 q:f4 q:e4 q:d4 q:c4 q:c4 q:d4 q:e4", GD = " q.:e4 8:d4 h:d4", GR = " q.:d4 8:c4 h:c4";
function dueFrasi(P, vis) {
  fermaTutto(); svgGioia(); const arco = (t, c) => `<path d="M215 30 Q1030 -46 1850 30" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><text class="titoletto" x="1030" y="${-6}" style="font-size:42px;fill:${c};paint-order:stroke;stroke:#fff;stroke-width:16px">${t}</text>`;
  P.Ba = scenaPic(P, "s1", G1 + GD, { senzaFine: true, larga: [[13.5, 13.2]] }); q1(".s1").insertAdjacentHTML("beforeend", arco(vis > 1 ? "domanda" : "prima frase", "#0369A1")); P.Bb = null;
  if (vis > 1) { P.Bb = scenaPic(P, "s2", G1 + GR, { i0: 0, larga: [[13.5, 13.2]] }); q1(".s2").insertAdjacentHTML("beforeend", arco("risposta", "#BE185D")); }
  const segno = (g, B, t, c) => q1(g).insertAdjacentHTML("beforeend", `<text class="titoletto" x="${B.x(14) + 40}" y="290" style="font-size:36px;fill:${c}">${t}</text>`);
  if (vis > 1) { segno(".s1", P.Ba, "RE: in sospeso", "#0369A1"); segno(".s2", P.Bb, "DO: conclusa", "#BE185D"); }
}
const svgGioia = () => svg(VB, gruppoPic("s1", 44) + gruppoPic("s2", 252));
PASSI.push({
  cap: 0, breve: "La frase", titolo: "La frase musicale",
  punti: [
    `Quando parliamo usiamo delle frasi, con una pausa per respirare. Anche la musica! Una <b>frase musicale</b> è un pezzo di melodia che ha un <b>senso compiuto</b>. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    "Spesso dura <b>4 battute</b> (o 8) e finisce con una nota lunga: lì chi canta o suona uno strumento a fiato può <b>respirare</b>.",
    `Spesso due frasi si parlano: la prima fa una <b>domanda</b> e resta in sospeso, la seconda dà la <b>risposta</b> e finisce sulla tonica. ${ASCOLTA("asc", "▶ Tutte e due", "2")}`
  ],
  quaderno: "<p><b>Frase musicale</b>: parte di melodia con un senso compiuto, spesso di 4 battute (o di 8). <b>Domanda</b>: finisce in sospeso. <b>Risposta</b>: finisce sulla tonica, conclusa.</p>",
  crea() { svgGioia(); strumenti([{ t: "▶ La domanda", fn: () => this.asc(1) }, { t: "▶ Domanda e risposta", cls: "forte", fn: () => this.asc(2) }, { suggerimento: "Inno alla gioia, Beethoven" }]); },
  asc(n) { n = +n; dueFrasi(this, n); const sec = .4, t = suonaScena(this.Ba, { sec, senzaColpi: true }); if (n > 1) suonaScena(this.Bb, { sec, senzaColpi: true, insieme: true, da: 16 * sec + .25 }); },
  fase(f, anim) { dueFrasi(this, f === 2 ? 2 : 1); if (f === 1) { const B = this.Ba; q1(".s1").insertAdjacentHTML("beforeend", `<text class="titoletto" x="${B.x(14) + 60}" y="290" style="font-size:38px;fill:#6D28D9">respiro</text><path class="guida-l" d="M${B.x(14) + 60} 250 V215" style="stroke:#6D28D9;stroke-width:5"/>`); } cart(["Questa <b>frase</b>: 4 battute", "Alla fine si <b>respira</b>", "<b>Domanda</b> e <b>risposta</b>"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 2. Uguale, variato, diverso ---------- */
PASSI.push({
  cap: 0, breve: "Uguale o diverso", titolo: "Ripetere, variare, cambiare",
  punti: [
    `Dopo una frase il compositore può <b>ripeterla</b> uguale. Le diamo la stessa lettera: <b>A A</b>. ${ASCOLTA("asc", "▶ A A", "0")}`,
    `Può <b>variarla</b>: la riconosci, ma qualcosa è cambiato. Si scrive <b>A'</b> (A primo). ${ASCOLTA("asc", "▶ A A'", "1")}`,
    `Oppure può scrivere qualcosa di <b>nuovo</b>, in contrasto: è la <b>B</b>. ${ASCOLTA("asc", "▶ A B", "2")}`
  ],
  quaderno: "<p>Le lettere indicano le parti di un brano. <b>A A</b>: ripetizione. <b>A A'</b>: variazione. <b>A B</b>: contrasto, una parte nuova.</p>",
  L: [["A", "A"], ["A", "A'"], ["A", "B"]],
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ["ripetizione", "variazione", "contrasto"].map((t, i) => ({ t, fn: () => this.asc(i) })), id: "gRi" }, { suggerimento: "I puntini sono le note" }]); },
  disegna(i) { fermaTutto(); this.i = +i; q1(".scena").innerHTML = blocchi(this.L[this.i], { max: 400, y: 80, h: 240 }); toccaBlocchi(); document.querySelectorAll("#gRi .btn").forEach((b, k) => b.classList.toggle("on", k === this.i)); cart(["<b>Ripetizione</b>: A A", "<b>Variazione</b>: A A'", "<b>Contrasto</b>: A B"][this.i], false); },
  asc(i) { this.disegna(i); suonaBlocchi(this.L[this.i]); },
  fase(f) { this.disegna(f); ascoltaNelTesto(this); }
});

/* ---------- 3-6. Le forme ---------- */
function passoForma(o) {
  return {
    cap: 1, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() { svg(VB, `<g class="scena"></g>`); strumenti([...(o.tasti ? [{ gruppo: o.tasti.map((t, i) => ({ t, fn: () => { this.disegna(i); this.asc(); } })), id: "gFo" }] : []), { t: "▶ Ascolta la forma", cls: "forte", fn: () => this.asc() }, { suggerimento: "Tocca un blocco per sentirlo da solo" }]); },
    disegna(i = 0) { fermaTutto(); this.i = i; q1(".scena").innerHTML = blocchi(o.L[i], o.o || {}) + (o.extra ? o.extra[i] || "" : ""); toccaBlocchi(); if (o.tasti) document.querySelectorAll("#gFo .btn").forEach((b, k) => b.classList.toggle("on", k === i)); cart(o.cart[i], false); },
    asc(i) { if (i !== undefined && i !== "") this.disegna(+i); suonaBlocchi(o.L[this.i]); },
    fase(f) { this.disegna(o.fasi[f]); ascoltaNelTesto(this); }
  };
}
const NOTA_F = t => `<text class="titoletto" x="500" y="345" style="font-size:25px">${t}</text>`;
PASSI.push(passoForma({
  breve: "AB e ABA", titolo: "Forma AB e forma ABA", L: [["A", "B"], ["A", "B", "A"]], fasi: [0, 1, 1], tasti: ["AB", "ABA"], o: { max: 290, y: 60, h: 220 }, cart: ["Forma <b>binaria</b>: A B", "Forma <b>ternaria</b>: A B A"], extra: [NOTA_F("due parti diverse"), NOTA_F("si parte, si cambia, si torna")],
  punti: [
    `La <b>forma</b> è come sono messe in fila le parti di un brano: il suo «progetto». La più semplice ha due parti diverse: è la forma <b>binaria</b>, <b>AB</b>. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `Se dopo la B torna la <b>A</b>, la forma è <b>ternaria</b>: <b>ABA</b>. È come fare una gita e tornare a casa. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    "La forma ABA si trova nel <b>minuetto</b> e nell'<b>aria col da capo</b> dell'opera barocca: dopo la B si legge «D.C.» e si ricomincia."
  ],
  quaderno: "<p><b>Forma</b>: come sono ordinate le parti di un brano. <b>Binaria</b>: A B. <b>Ternaria</b>: A B A (minuetto, aria col da capo).</p>"
}));
PASSI.push(passoForma({
  breve: "Il rondò", titolo: "Il rondò: ABACA", L: [["A", "B", "A", "C", "A"]], fasi: [0, 0], o: { y: 60, h: 220 }, cart: ["<b>Rondò</b>: A B A C A"], extra: [NOTA_F("la A torna sempre")],
  punti: [
    `Nel <b>rondò</b> la parte A, il <b>ritornello</b>, torna sempre. In mezzo ci sono parti ogni volta diverse, gli <b>episodi</b>: B, C… ${ASCOLTA("asc")}`,
    "Come in un <b>girotondo</b>, si torna sempre allo stesso punto. Il rondò più famoso è «<b>Per Elisa</b>» di Beethoven."
  ],
  quaderno: "<p><b>Rondò</b>: A B A C A. Il <b>ritornello</b> (A) torna sempre e si alterna con <b>episodi</b> diversi (B, C). Esempio: «Per Elisa» di Beethoven.</p>"
}));
PASSI.push(passoForma({
  breve: "Tema e variazioni", titolo: "Tema con variazioni", L: [["A", "A'", "A''"]], fasi: [0, 0], o: { max: 290, y: 60, h: 220, nomi: ["tema", "var. 1", "var. 2"] }, cart: ["<b>Tema con variazioni</b>: A A' A'' …"], extra: [NOTA_F("sempre la stessa melodia, travestita")],
  punti: [
    `Si presenta una melodia, il <b>tema</b>, e poi la si ripete <b>trasformata</b>: più note, un altro ritmo, in minore, in un altro andamento… ${ASCOLTA("asc")}`,
    "Il tema è come un attore che cambia costume: sotto è sempre lui. Mozart ha scritto dodici variazioni sulla melodia che noi conosciamo come «<b>Brilla brilla la stellina</b>»."
  ],
  quaderno: "<p><b>Tema con variazioni</b>: una melodia (tema) ripetuta più volte, ogni volta trasformata: A A' A'' A'''…</p>"
}));
PASSI.push(passoForma({
  breve: "La canzone", titolo: "Strofa e ritornello: la canzone", L: [["S1", "R", "S2", "R"], ["I", "S1", "R", "S2", "R", "P", "R"]], fasi: [0, 0, 1], tasti: ["la base", "completa"], o: { y: 60, h: 220 }, cart: ["Strofa e ritornello", "Una canzone intera"], extra: [NOTA_F("il ritornello è la parte che resta in testa"), NOTA_F("intro e ponte rendono tutto più vario")],
  punti: [
    `Quasi tutte le canzoni pop alternano <b>strofa</b> e <b>ritornello</b>. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    "Nella <b>strofa</b> di solito la melodia si ripete ma le <b>parole cambiano</b>. Il <b>ritornello</b> torna più volte, di solito con <b>parole e musica uguali</b>.",
    `Spesso ci sono anche un'<b>introduzione</b> strumentale (intro) e un <b>ponte</b> (bridge), una parte nuova, spesso prima dell'ultimo ritornello. ${ASCOLTA("asc", "▶ Ascolta", "1")}`
  ],
  quaderno: "<p><b>Strofa</b>: di solito stessa musica, parole diverse. <b>Ritornello</b>: torna più volte, di solito con musica e parole uguali. <b>Intro</b>: l'inizio, spesso strumentale. <b>Ponte</b> (bridge): parte nuova, spesso prima dell'ultimo ritornello.</p>"
}));

/* ---------- 7. Uguale, variato o diverso? ---------- */
const ORECCHIO_F = `<text x="500" y="200" text-anchor="middle" font-size="120">👂</text><text class="titoletto" x="500" y="290">Premi «Ascolta»</text>`;
PASSI.push(passoQuiz({
  cap: 2, breve: "Uguale o diverso?", titolo: "La seconda frase è uguale?",
  punti: ["Ascolta due frasi. La seconda è <b>uguale</b>, <b>variata</b> o <b>nuova</b>?", "Variata vuol dire che riconosci la melodia, ma c'è qualche nota diversa."],
  opzioni: [["uguale (A A)", 0], ["variata (A A')", 1], ["nuova (A B)", 2]], domanda: "Com'è la seconda frase?", subito: true, zitto: true,
  nuova: q => { q.k = caso([0, 1, 2]); q.L = [["A", "A"], ["A", "A'"], ["A", caso(["B", "C"])]][q.k]; q.chiave = q.L.join(); return q.k; },
  disegna(q, risolta) { q1(".scena").innerHTML = risolta ? blocchi(q.L, { max: 400, y: 80, h: 240, nomi: ["A", ["A", "A'", "B"][q.k]] }) : ORECCHIO_F; if (risolta) toccaBlocchi(); },
  ascolta: q => suonaBlocchi(q.L),
  giusto: q => ["sono identiche: <b>A A</b>", "è la A con qualche nota in più: <b>A A'</b>", "è un'altra melodia: <b>A B</b>"][q.k], sbagliato: () => "Riascolta: la melodia della seconda la <b>conosci già</b>?"
}));

/* ---------- 8. Che forma è? ---------- */
const FORME = { AB: ["A", "B"], ABA: ["A", "B", "A"], rondo: ["A", "B", "A", "C", "A"] };
PASSI.push(passoQuiz({
  cap: 2, breve: "Che forma è?", titolo: "Che forma è? A orecchio",
  punti: ["Ascolta tutto il brano e scrivi una lettera per ogni parte. Che forma viene fuori?", "Ogni volta che senti la melodia dell'inizio, scrivi <b>A</b>."],
  opzioni: [["AB", "AB"], ["ABA", "ABA"], ["rondò ABACA", "rondo"]], domanda: "Che forma è?", subito: true, zitto: true,
  nuova: q => { q.k = caso(Object.keys(FORME)); q.inv = caso([0, 1, 2]); q.L = FORME[q.k].map(x => [{ A: "A", B: "B", C: "C" }, { A: "C", B: "B", C: "A" }, { A: "R", B: "P", C: "C" }][q.inv][x]); q.chiave = q.k + q.inv; return q.k; },
  disegna(q, risolta) { q1(".scena").innerHTML = risolta ? blocchi(q.L, { max: 290, y: 60, h: 220, nomi: FORME[q.k] }) : ORECCHIO_F; if (risolta) toccaBlocchi(); },
  ascolta: q => suonaBlocchi(q.L, { passo: i => { if (!q.risolta) cart(`Parte ${i + 1}: che lettera scrivi?`, false); } }),
  giusto: q => ({ AB: "due parti diverse: forma <b>binaria</b>", ABA: "la A torna alla fine: forma <b>ternaria</b>", rondo: "la A torna sempre: <b>rondò</b>" }[q.k]), sbagliato: () => "Conta quante parti senti e quante volte torna la prima"
}));

/* ---------- 9. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Frase musicale", "parte di melodia con un senso compiuto, spesso di 4 battute (o di 8)."],
  [1, "Domanda e risposta", "la prima frase resta in sospeso, la seconda finisce sulla tonica."],
  [2, "Ripetizione, variazione, contrasto", "A A · A A' · A B."],
  [3, "Forma", "come sono ordinate le parti di un brano. Binaria: AB. Ternaria: ABA."],
  [4, "Rondò", "ABACA: il ritornello torna sempre, gli episodi cambiano."],
  [5, "Tema con variazioni", "una melodia ripetuta e ogni volta trasformata."],
  [6, "Strofa e ritornello", "strofa: di solito stessa musica, parole diverse. Ritornello: torna più volte, di solito uguale."],
  [6, "Intro e ponte", "l'inizio strumentale; la parte nuova prima dell'ultimo ritornello."]
], [["segni-di-ripetizione.html", "📖 I segni di ripetizione"], ["dettato-melodico.html", "🎼 Dettato melodico"], ["storia-classicismo.html", "🏛️ Il Classicismo"]]));

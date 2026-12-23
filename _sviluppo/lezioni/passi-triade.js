/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "L'accordo", colore: "var(--c0)" },
  { nome: "Le quattro specie", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const DO_M3 = triade("do", 4, "", "M"), DO_m3 = triade("do", 4, "", "m"), DO_d = triade("do", 4, "", "dim"), DO_e = triade("do", 4, "", "ecc");
const COLN = n => coloreTesto(n.nome);
const nomeT = T => T.map(n => `<b style="color:${COLN(n)}">${NA(n.nome, n.a)}</b>`).join(" ");
/* a sinistra la triade sul pentagramma, a destra la tastiera; sotto i due «mattoni» (le terze) */
const FMP = ["fondamentale", "terza", "quinta"];
function palcoTriade() {
  const r = R(20, 290, 232, "violino"), T = Tastiera(440, 118, 548, 200, 59, 76);
  return { r, T, s: svgRigo(r) + svgChiave(r, 28) + `<g class="note-alt"></g>` + svgTastiera(T) + `<g class="mattoni"></g>` };
}
function mostraTriade(P, L, o = {}) {
  fermaTutto(); lascia(); togliArchi(); P.L = L; const n = o.quante || 3, X = 215, XN = 338;
  let s = vfRigo({ x0: P.r.x0, x1: P.r.x1, yb: P.r.yb, chiave: null, ev: [n === 1 ? { fig: "w", punti: 0, p: L[0].p, acc: L[0].a || undefined } : evAccordo(L.slice(0, n))], xs: [X] });
  if (o.nomi !== false) { const ys = P.r; L.slice(0, n).forEach((x, i) => { s += svgEtichetta(XN, ys.y(x.p) + 9 + (i === 0 ? 5 : i === 2 ? -5 : 0), x.nome, x.a, "", "", 25); }); }
  if (o.parti) L.slice(0, n).forEach((x, i) => { s += `<text class="notina" x="${XN + 40}" y="${P.r.y(x.p) + 8 + (i === 0 ? 5 : i === 2 ? -5 : 0)}" style="font-size:17px;text-anchor:start">${["1ª", "3ª", "5ª"][i]}</text>`; });
  q1(".note-alt").innerHTML = s; vfRiempi();
  L.slice(0, n).forEach(x => premi(x.m, true, COLN(x)));
  const a = L[1].m - L[0].m, b = L[2].m - L[1].m; let m = "";
  if (o.mattoni) {
    const w = 38, x0 = 712 - (a + b) * w / 2, B = (x, k) => `<rect class="mattone ${k === 4 ? "magg" : "min"}" x="${x}" y="345" width="${k * w}" height="50" rx="9"/><text class="t-mattone" x="${x + k * w / 2}" y="377">3ª ${k === 4 ? "magg" : "min"}</text>`;
    m = B(x0, a) + B(x0 + a * w, b);
    arco(P.T, L[0].m, L[1].m, a === 4 ? "2 toni" : "1 e ½", a === 4 ? "rosa" : ""); arco(P.T, L[1].m, L[2].m, b === 4 ? "2 toni" : "1 e ½", b === 4 ? "rosa" : "");
  }
  q1(".mattoni").innerHTML = m; if (o.testo) cart(o.testo, false);
}
function suonaTriade(L, arp = true) { suonaAccordo(L, .1, 1.9, { arp }); if (arp) L.forEach((n, i) => dopo(100 + i * 500, () => { const t = tasto(n.m); if (t) salta(t); })); dopo(arp ? 1800 : 100, () => salta(q1(".note-alt .vfr"))); }
const suTasti = () => tastiInterattivi(m => { fermaTutto(); suona(m); cart(nomeTastoHTML(m), false); });

/* ---------- 1. Che cos'è un accordo ---------- */
PASSI.push({
  cap: 0, breve: "Suoni insieme", titolo: "Che cos'è un accordo",
  punti: [
    `Finora abbiamo letto una nota alla volta: è la <b>melodia</b>. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `Se suoniamo <b>tre o più note insieme</b> nasce un <b>accordo</b>. Lo fanno la chitarra, il pianoforte… o tre amici che cantano note diverse. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    "Lo studio degli accordi, e di come si seguono, si chiama <b>armonia</b>. La melodia si legge in <b>orizzontale</b>, l'accordo in <b>verticale</b>."
  ],
  quaderno: "<p><b>Accordo</b>: tre o più note diverse suonate insieme. <b>Melodia</b>: note una dopo l'altra. <b>Armonia</b>: lo studio degli accordi e di come si seguono.</p>",
  crea() {
    const r = R(40, 960, 235, "violino"), T = DO_M3; svg(VB, svgRigo(r) + vfRigo({ x0: 40, x1: 960, yb: 235, chiave: "violino", ev: [...T.map(n => ({ fig: "q", punti: 0, p: n.p })), evAccordo(T)], xs: [250, 350, 450, 740] }) +
      `<g class="p-mel vela"><text class="titoletto" x="350" y="345">melodia</text><path class="guida-l" d="M265 368 H435 M421 358 L435 368 L421 378"/></g><g class="p-acc vela"><text class="titoletto" x="740" y="345">accordo</text><path class="guida-l" d="M850 260 V150 M840 164 L850 150 L860 164"/></g>`);
    strumenti([{ t: "▶ Una alla volta", fn: () => this.asc(0) }, { t: "▶ Insieme", cls: "forte", fn: () => this.asc(1) }]);
  },
  asc(k) { fermaTutto(); if (+k) { suonaAccordo(DO_M3, .1, 2.2); salta(q1('.ev[data-i="3"]')); } else DO_M3.forEach((n, i) => { suona(n.m, .1 + i * .6, .7); dopo(100 + i * 600, () => salta(q1(`.ev[data-i="${i}"]`))); }); },
  fase(f, anim) { fermaTutto(); q1('.ev[data-i="3"]').style.opacity = f ? 1 : 0; mostra(q1(".p-acc"), f > 0); cart(["Una nota <b>dopo</b> l'altra", "Tre note <b>insieme</b>", "Orizzontale: melodia · verticale: armonia"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 2. La triade ---------- */
PASSI.push({
  cap: 0, breve: "La triade", titolo: "La triade: tre note a distanza di terza",
  punti: [
    "L'accordo più semplice è la <b>triade</b>: tre note. Si parte da una nota, la <b>fondamentale</b>, che dà il nome all'accordo.",
    "Si aggiunge la nota una <b>terza</b> più in alto: DO (re) <b>MI</b>. È la <b>terza</b> dell'accordo.",
    `Poi un'altra terza: MI (fa) <b>SOL</b>. Dalla fondamentale è la <b>quinta</b>. Ecco la triade di DO: DO MI SOL. ${ASCOLTA("asc")}`,
    "Sul pentagramma sembra un <b>pupazzo di neve</b>: tre teste una sopra l'altra, tutte sulle righe o tutte negli spazi."
  ],
  quaderno: "<p><b>Triade</b>: accordo di tre note a distanza di terza: <b>fondamentale</b> (dà il nome), <b>terza</b> e <b>quinta</b>. Esempio: do – mi – sol.</p>",
  crea() { this.P = palcoTriade(); svg(VB, this.P.s); suTasti(); strumenti([{ gruppo: ["do", "fa", "sol"].map((n, i) => ({ t: MAIU(n), fn: () => this.scegli(i, true) })), id: "gFond" }, { t: "▶ Ascolta", cls: "forte", fn: () => this.asc() }]); this.i = 0; },
  scegli(i, s) { this.i = i; document.querySelectorAll("#gFond .btn").forEach((b, k) => b.classList.toggle("on", k === i)); const T = i === 2 ? triade("sol", 4, "", "M") : triade(["do", "fa"][i], 4, "", "M"); mostraTriade(this.P, T, { parti: true, testo: `Triade di <b>${MAIU(T[0].nome)}</b>: ${nomeT(T)}` }); if (s) suonaTriade(T); },
  asc() { mostraTriade(this.P, this.P.L, { parti: true }); suonaTriade(this.P.L); },
  fase(f, anim) {
    fermaTutto(); this.scegli(0); if (f < 2) mostraTriade(this.P, DO_M3, { quante: f + 1, parti: true }); cart(["<b>Fondamentale</b>: DO", "<b>Terza</b>: MI", "<b>Quinta</b>: SOL", "Tutte sulle righe, o tutte negli spazi"][f], anim);
    if (anim && f < 2) suona(DO_M3[f].m); ascoltaNelTesto(this);
  }
});

/* ---------- 3-6. Le specie ---------- */
function passoSpecie(o) {
  return {
    cap: 1, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() { this.P = palcoTriade(); svg(VB, this.P.s); suTasti(); strumenti([{ gruppo: o.es.map(([, t], i) => ({ t, fn: () => this.asc(i) })), id: "gEs" }, { t: "▶ Ascolta", cls: "forte", fn: () => this.asc(this.i) }]); },
    disegna(i) { this.i = +i; const [L, , t] = o.es[this.i]; mostraTriade(this.P, L, { mattoni: true, testo: `${nomeT(L)} <span class="piccolo">· ${t}</span>` }); document.querySelectorAll("#gEs .btn").forEach((b, k) => b.classList.toggle("on", k === this.i)); },
    asc(i) { this.disegna(i === undefined || i === "" ? this.i : i); suonaTriade(o.es[this.i][0]); },
    fase(f) { this.disegna(o.fasi[f]); ascoltaNelTesto(this); }
  };
}
PASSI.push(passoSpecie({
  breve: "Maggiore", titolo: "La triade maggiore", fasi: [0, 0, 1],
  es: [[DO_M3, "DO", "do maggiore"], [triade("re", 4, "", "M"), "RE", "re maggiore"], [triade("fa", 4, "", "M"), "FA", "fa maggiore"]],
  punti: [
    `La triade è fatta di <b>due terze</b>, come due mattoni. In DO MI SOL sotto c'è una terza <b>maggiore</b> (2 toni), sopra una <b>minore</b> (1 tono e mezzo). ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    "È la <b>triade maggiore</b>: suono <b>luminoso</b>, stabile.",
    `Partendo da RE serve il ${NA("fa", "#")}: RE ${NA("fa", "#")} LA. Contiamo sempre i toni! ${ASCOLTA("asc", "▶ Ascolta", "1")}`
  ],
  quaderno: `<p><b>Triade maggiore</b>: terza maggiore + terza minore. Do mi sol; re fa${A("#")} la; fa la do.</p>`
}));
PASSI.push(passoSpecie({
  breve: "Minore", titolo: "La triade minore", fasi: [0, 0, 1],
  es: [[DO_m3, "DO", "do minore"], [triade("re", 4, "", "m"), "RE", "re minore"], [triade("mi", 4, "", "m"), "MI", "mi minore"]],
  punti: [
    `Scambiamo i mattoni: sotto la terza <b>minore</b>, sopra la <b>maggiore</b>. DO ${NA("mi", "b")} SOL. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    "È la <b>triade minore</b>: suono più <b>scuro</b>, malinconico.",
    `RE FA LA è già minore senza alterazioni. ${ASCOLTA("asc", "▶ Ascolta", "1")}`
  ],
  quaderno: `<p><b>Triade minore</b>: terza minore + terza maggiore. Do mi${A("b")} sol; re fa la; mi sol si.</p>`
}));
PASSI.push({
  cap: 1, breve: "A confronto", titolo: "Maggiore e minore: cambia una nota sola",
  punti: [
    `Stessa fondamentale e stessa quinta. Cambia solo la nota <b>in mezzo</b>, la terza, e di un solo <b>semitono</b>. ${ASCOLTA("asc", "▶ Maggiore, poi minore")}`,
    "È la terza che decide il «colore» dell'accordo. La quinta è <b>giusta</b> in tutti e due (3 toni e mezzo)."
  ],
  quaderno: "<p>Maggiore e minore hanno la stessa fondamentale e la stessa <b>quinta giusta</b>: cambia solo la <b>terza</b>, di un semitono.</p>",
  crea() { this.P = palcoTriade(); svg(VB, this.P.s); suTasti(); strumenti([{ gruppo: [["maggiore", 0], ["minore", 1]].map(([t, k]) => ({ t, fn: () => { this.disegna(k); suonaTriade(this.P.L, false); } })), id: "gMm" }, { t: "▶ Prima uno, poi l'altro", cls: "forte", fn: () => this.asc() }]); },
  disegna(k) { mostraTriade(this.P, k ? DO_m3 : DO_M3, { mattoni: true, testo: `${nomeT(k ? DO_m3 : DO_M3)} <span class="piccolo">· do ${k ? "minore" : "maggiore"}</span>` }); document.querySelectorAll("#gMm .btn").forEach((b, i) => b.classList.toggle("on", i === k)); },
  asc() { this.disegna(0); suonaTriade(DO_M3, false); dopo(2300, () => { this.disegna(1); suonaTriade(DO_m3, false); }); },
  fase(f) { this.disegna(f); ascoltaNelTesto(this); }
});
PASSI.push(passoSpecie({
  breve: "Diminuita, eccedente", titolo: "La triade diminuita e l'eccedente", fasi: [0, 1, 1],
  es: [[triade("si", 4, "", "dim").map(n => NOTA(n.nome, n.ott - 1, n.a)), "diminuita", "si diminuita"], [DO_e, "eccedente", "do eccedente"]],
  punti: [
    `Due terze <b>minori</b>: triade <b>diminuita</b>. SI RE FA. La quinta è più stretta del normale e il suono è teso, da film giallo. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `Due terze <b>maggiori</b>: triade <b>eccedente</b> (o aumentata). DO MI ${NA("sol", "#")}. La quinta è più larga: suono strano, come in un sogno. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    "Sono accordi <b>instabili</b>: l'orecchio aspetta che si muovano verso un accordo maggiore o minore."
  ],
  quaderno: `<p><b>Triade diminuita</b>: due terze minori (si re fa). <b>Triade eccedente</b>: due terze maggiori (do mi sol${A("#")}). Sono accordi instabili.</p>`
}));

/* ---------- 7. Le quattro specie ---------- */
PASSI.push({
  cap: 1, breve: "Tutte e quattro", titolo: "Le quattro specie a confronto",
  punti: ["Partiamo sempre da DO e cambiamo i mattoni: ecco le <b>quattro specie</b> di triade. Toccale una alla volta.", "Copiate lo schema: serve a riconoscerle tutte."],
  quaderno: "<p><b>Maggiore</b> = 3ª magg + 3ª min. <b>Minore</b> = 3ª min + 3ª magg. <b>Diminuita</b> = 3ª min + 3ª min. <b>Eccedente</b> = 3ª magg + 3ª magg.</p>",
  crea() {
    svg(VB, `<g class="scena"></g>`); this.L = scenaAccordi([["M", DO_M3], ["m", DO_m3], ["dim", DO_d], ["ecc", DO_e]].map(([k, n]) => ({ n, fondo: "f", cart: `${nomeT(n)} <span class="piccolo">· ${SPECIE[k].nome}</span>` })), { yb: 184, x0: 260, x1: 890, arp: true,
      extra: ["M", "m", "dim", "ecc"].map((k, i) => { const x = 260 + i * 210, [a, q] = SPECIE[k].sem, B = (y, d) => `<rect class="mattone ${d === 4 ? "magg" : "min"}" x="${x - 62}" y="${y}" width="124" height="${d * 13}" rx="8"/><text class="t-mattone" x="${x}" y="${y + d * 6.5 + 7}">3ª ${d === 4 ? "magg" : "min"}</text>`; return `<g style="pointer-events:none"><text class="titoletto" x="${x}" y="276">${SPECIE[k].nome}</text>` + B(395 - q * 13, q - a) + B(395 - a * 13, a) + `</g>`; }).join("") });
    strumenti([{ t: "▶ Tutte e quattro", cls: "forte", fn: () => { fermaTutto(); this.L.forEach((c, i) => { suonaAccordo(c.n, .1 + i * 1.9, 1.7); dopo(100 + i * 1900, () => { saltaAcc(i); cart(c.cart, false); }); }); } }, { suggerimento: "I mattoni si leggono dal basso" }]);
  },
  fase(f) { fermaTutto(); cart(["Tocca un accordo", "I mattoni si leggono dal <b>basso</b>"][f], false); }
});

/* ---------- 8. A orecchio ---------- */
PASSI.push(passoQuiz({
  cap: 2, breve: "A orecchio", titolo: "Maggiore o minore? A orecchio",
  punti: ["Ascolta l'accordo: è <b>maggiore</b> o <b>minore</b>?", "Trucco: canta la nota <b>in mezzo</b>. È lei che cambia il colore."],
  opzioni: [["maggiore", "M"], ["minore", "m"]], domanda: "Maggiore o minore?", subito: true, zitto: true,
  nuova: q => { q.k = caso(["M", "m"]); const f = caso([["do", 4, ""], ["re", 4, ""], ["mi", 4, ""], ["fa", 4, ""], ["sol", 4, ""], ["la", 3, ""]]); q.L = triade(...f, q.k); q.chiave = q.k + f[0]; return q.k; },
  disegna(q, risolta) {
    if (risolta) { scenaAccordi([{ n: q.L, giu: q.L[0], sotto: SPECIE[q.k].nome }], { yb: 220 }); return; }
    q1(".scena").innerHTML = `<text x="500" y="200" text-anchor="middle" font-size="120">👂</text><text class="titoletto" x="500" y="290">Premi «Ascolta»</text>`;
  },
  ascolta: q => { fermaTutto(); suonaAccordo(q.L, .1, 1.7); suonaAccordo(q.L, 2, 1.7, { arp: true }); },
  giusto: q => `${NA(q.L[0].nome)} ${SPECIE[q.k].nome}: ${nomeT(q.L)}`,
  sbagliato: () => "Riascolta: il suono è <b>luminoso</b> o <b>scuro</b>?"
}));

/* ---------- 9. Che specie è? ---------- */
const FOND = [["do", 4], ["re", 4], ["mi", 4], ["fa", 4], ["sol", 4], ["la", 4], ["si", 4]];
PASSI.push(passoQuiz({
  cap: 2, breve: "Che specie è?", titolo: "Conta le terze: che triade è?",
  punti: ["Guarda le tre note e conta i toni: prima fra <b>fondamentale e terza</b>, poi fra <b>terza e quinta</b>.", "Ricorda: fra MI e FA e fra SI e DO c'è un <b>semitono</b>."],
  opzioni: [["maggiore", "M"], ["minore", "m"], ["diminuita", "dim"], ["eccedente", "ecc"]], domanda: "Che triade è?",
  nuova: q => { let ok, n = 0; do { q.k = caso(["M", "m", "dim", "ecc"]); q.f = caso(FOND); q.L = triade(q.f[0], q.f[1], "", q.k); ok = !q.L.some(x => x.a.length > 1); } while (!ok && ++n < 50); q.chiave = q.k + q.f[0]; return q.k; },
  disegna(q, risolta) {
    const a = q.L[1].m - q.L[0].m, b = q.L[2].m - q.L[1].m, w = 44, x0 = 685 - (a + b) * w / 2, B = (x, k) => `<rect class="mattone ${k === 4 ? "magg" : "min"}" x="${x}" y="290" width="${k * w}" height="56" rx="9"/><text class="t-mattone" x="${x + k * w / 2}" y="325">3ª ${k === 4 ? "magg" : "min"}</text>`, r = R(60, 440, 210, "violino");
    q1(".scena").innerHTML = svgRigo(r) + vfRigo({ x0: 60, x1: 440, yb: 210, chiave: "violino", ev: [evAccordo(q.L)], xs: [320] }) + q.L.map((n, i) => svgEtichetta(560 + i * 125, 180, n.nome, n.a, "", "", 40)).join("") + (risolta ? B(x0, a) + B(x0 + a * w, b) : `<text class="notina" x="685" y="320">conta i toni</text>`); vfRiempi();
  },
  ascolta: q => { fermaTutto(); suonaAccordo(q.L, .1, 1.7, { arp: true }); },
  giusto: q => `${NA(q.L[0].nome)} ${SPECIE[q.k].nome}`,
  sbagliato: q => `Fra ${NA(q.L[0].nome, q.L[0].a)} e ${NA(q.L[1].nome, q.L[1].a)}: 2 toni o 1 e mezzo?`
}));

/* ---------- 10. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Accordo", "tre o più note diverse suonate insieme."],
  [2, "Triade", "accordo di tre note a distanza di terza: fondamentale, terza e quinta."],
  [2, "Fondamentale", "la nota da cui si parte: dà il nome all'accordo."],
  [3, "Triade maggiore", "terza maggiore + terza minore (do mi sol): suono luminoso."],
  [4, "Triade minore", `terza minore + terza maggiore (do mi${A("b")} sol): suono più scuro.`],
  [6, "Triade diminuita", "due terze minori (si re fa): suono teso."],
  [6, "Triade eccedente", `due terze maggiori (do mi sol${A("#")}): suono sospeso.`]
], [["costruisci-triade.html", "🧱 Costruisci la triade"], ["nomina-triade.html", "🎯 Nomina la triade"], ["ascolta-accordi.html", "👂 Ascolta gli accordi"], ["identifica-accordi.html", "🔎 Identifica gli accordi"]]));

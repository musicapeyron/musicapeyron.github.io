/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Che cos'è", colore: "var(--c0)" },
  { nome: "Il numero", colore: "var(--c1)" },
  { nome: "La qualità", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const NUM_INT = ["", "unisono", "seconda", "terza", "quarta", "quinta", "sesta", "settima", "ottava"];
const N8 = (nome, ott = 4, a = "") => ({ nome, ott, a, p: posDi(nome, ott), m: midiDi(nome, ott, a) });
const daP = p => { const d = 30 + p, n = NOMI[((d % 7) + 7) % 7]; return N8(n, Math.floor(d / 7)); };
const nomeN = n => `<b style="color:${coloreTesto(n.nome)}">${NA(n.nome, n.a)}</b>`;
/* nota con il suo nome sotto il pentagramma */
function notaNome(r, x, n, o = {}) {
  return `<g class="nn ${o.cls || ""}" data-m="${n.m}" style="cursor:pointer">` + svgNotaA(r, x, n.p, n.a, { cls: o.nc || "", gambo: o.gambo }) + (o.nome === false ? "" : svgEtichetta(x, r.yb + (o.dy || 82), n.nome, n.a)) + `</g>`;
}
function tocca() { qa(".nn").forEach(g => g.addEventListener("click", () => { suona(+g.dataset.m, 0, 1); salta(g.querySelector(".vfr")); })); }

/* ---------- 1. Che cos'è un intervallo ---------- */
PASSI.push({
  cap: 0, breve: "La distanza", titolo: "Che cos'è un intervallo",
  punti: [
    "L'<b>intervallo</b> è la <b>distanza</b> fra due suoni: quanto è lontana una nota dall'altra.",
    `Se le note suonano <b>una dopo l'altra</b> l'intervallo è <b>melodico</b>: <b>ascendente</b> se sale, <b>discendente</b> se scende. ${ASCOLTA("asc", "▶ Sale", "0")} ${ASCOLTA("asc", "▶ Scende", "1")}`,
    `Se suonano <b>insieme</b> l'intervallo è <b>armonico</b>. ${ASCOLTA("asc", "▶ Insieme", "2")}`
  ],
  quaderno: "<p><b>Intervallo</b>: la distanza fra due suoni. <b>Melodico</b>: un suono dopo l'altro (ascendente o discendente). <b>Armonico</b>: i due suoni insieme.</p>",
  crea() {
    const r = R(60, 940, 230, "violino"), a = N8("do"), b = N8("sol"); let s = svgRigo(r) + svgChiave(r, 74);
    const G = (i, cls, x, t) => { s += `<g class="gr gr${i} vela">` + (i === 2 ? notaNome(r, x + 40, a, { gambo: 1, nome: false }) + notaNome(r, x + 40, b, { gambo: 1, nome: false }) : notaNome(r, x, i ? b : a, { nome: false }) + notaNome(r, x + 90, i ? a : b, { nome: false })) +
      `<text class="titoletto" x="${x + 45}" y="345" style="font-size:21px">${t}</text><text class="notina" x="${x + 45}" y="372">${cls}</text></g>`; };
    G(0, "melodico", 260, "ascendente"); G(1, "melodico", 500, "discendente"); G(2, "armonico", 740, "insieme");
    svg(VB, s); tocca(); strumenti([{ t: "▶ Sale", fn: () => this.asc(0) }, { t: "▶ Scende", fn: () => this.asc(1) }, { t: "▶ Insieme", fn: () => this.asc(2) }]);
  },
  asc(i) {
    fermaTutto(); i = +i; const el = [...q1(".gr" + i).querySelectorAll(".vfr")], m = i === 1 ? [67, 60] : [60, 67]; mostra(q1(".gr" + i));
    m.forEach((x, k) => { const t = i === 2 ? 0 : k * .8; suona(x, t, 1.4); dopo(t * 1000, () => salta(el[k])); });
    cart(["DO → SOL: <b>sale</b>", "SOL → DO: <b>scende</b>", "DO e SOL <b>insieme</b>"][i], false);
  },
  fase(f, anim) { fermaTutto(); mostra(q1(".gr1"), f >= 1); mostra(q1(".gr2"), f >= 2); cart(["Quanto è lontano il SOL dal DO?", "<b>Melodico</b>: una nota dopo l'altra", "<b>Armonico</b>: due note insieme"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 2. Contare i nomi ---------- */
PASSI.push({
  cap: 1, breve: "Contare i nomi", titolo: "Il numero: si contano i nomi",
  punti: [
    `Per dare il nome a un intervallo si <b>contano le note</b>, dalla prima all'ultima. DO-MI: <b>do, re, mi</b> = 3. È una <b>terza</b>. ${ASCOLTA("conta", "▶ Conta", "0,2")}`,
    `DO-SOL: <b>do, re, mi, fa, sol</b> = 5. È una <b>quinta</b>. ${ASCOLTA("conta", "▶ Conta", "0,4")}`,
    "Attenzione: si conta <b>anche la nota di partenza</b>! È l'errore più comune.",
    "Prova tu: tocca il pentagramma sopra la nota di partenza e scopri l'intervallo."
  ],
  quaderno: "<p>Il <b>numero</b> dell'intervallo si trova contando i nomi delle note, <b>compresa la prima e l'ultima</b>: DO-MI = do, re, mi = <b>terza</b>.</p>",
  crea() {
    this.r = R(60, 940, 240, "violino"); this.b0 = -2;
    svg(VB, svgRigo(this.r) + svgChiave(this.r, 74) + `<g class="scena"></g><g class="tocchi"></g>`);
    for (let p = -2; p <= 9; p++) q1(".tocchi").insertAdjacentHTML("beforeend", `<rect class="colpo" data-p="${p}" x="190" y="${this.r.y(p) - H / 2}" width="740" height="${H}"/>`);
    qa(".tocchi .colpo").forEach(c => c.addEventListener("click", () => { const g = +c.dataset.p - this.b0; if (g >= 0 && g <= 7) { fermaTutto(); this.disegna(this.b0, g, true); } else cart("Tocca una nota più in alto di quella di partenza, entro l'ottava", false); }));
    strumenti([{ t: "↻ Cambia la prima nota", fn: () => { let b; do { b = -2 + Math.floor(Math.random() * 5); } while (b === this.b0); this.b0 = b; this.disegna(b, 0, false); cart(`Si parte da ${nomeN(daP(b))}: tocca un'altra nota`, false); } }, { t: "▶ Conta", cls: "forte", fn: () => this.disegna(this.b0, this.g, true) }, { suggerimento: "Tocca il pentagramma" }]);
  },
  disegna(b, g, anim) {
    fermaTutto(); this.b0 = b; this.g = g; const r = this.r; let s = "";
    for (let k = 0; k <= g; k++) { const n = daP(b + k), x = 230 + k * 92, est = k === 0 || k === g;
      s += `<g class="passo-c vela${anim ? " nascosto" : ""}" data-k="${k}" style="${est ? "" : "--o:.45"}">` + `<g style="opacity:${est ? 1 : .4}">${notaNome(r, x, n)}</g>` + svgNum(x, 52, k + 1, "", est ? "#FB923C" : "#94A3B8") + `</g>`; }
    q1(".scena").innerHTML = s;
    const fine = () => cart(g ? `${nomeN(daP(b))} – ${nomeN(daP(b + g))} = <b>${NUM_INT[g + 1]}</b>` : `${nomeN(daP(b))}: nota di partenza`, false);
    if (!anim) { fine(); return; }
    for (let k = 0; k <= g; k++) dopo(150 + k * 560, () => { mostra(q1(`.passo-c[data-k="${k}"]`)); suona(daP(b + k).m, 0, .7); cart(`<b>${k + 1}</b> · ${daP(b + k).nome}`, false); });
    dopo(150 + (g + 1) * 560, () => { fine(); suona(daP(b).m, .1, 1); suona(daP(b + g).m, .7, 1.2); });
  },
  conta(a) { const [b, g] = a.split(",").map(Number); this.disegna(b - 2, g, true); },
  fase(f, anim) { this.disegna(-2, [2, 4, 2, 0][f], anim && f < 2); if (f === 2) cart("do <b>1</b> · re <b>2</b> · mi <b>3</b> = terza (non seconda!)", anim); if (f === 3) cart(`Si parte da ${nomeN(daP(-2))}: tocca un'altra nota`, anim); ascoltaNelTesto(this); }
});

/* ---------- 3. Tutti i nomi ---------- */
PASSI.push({
  cap: 1, breve: "Dall'unisono all'ottava", titolo: "Dall'unisono all'ottava",
  punti: [
    "Partendo sempre dal DO: <b>seconda</b>, <b>terza</b>, <b>quarta</b>, <b>quinta</b>, <b>sesta</b>, <b>settima</b>, <b>ottava</b>.",
    "Due note <b>uguali</b> formano un <b>unisono</b>: distanza zero, il numero è 1.",
    "Nell'<b>ottava</b> si ritrova lo <b>stesso nome</b>, più in alto. Tocca un intervallo per ascoltarlo."
  ],
  quaderno: "<p>1 unisono · 2 <b>seconda</b> · 3 <b>terza</b> · 4 <b>quarta</b> · 5 <b>quinta</b> · 6 <b>sesta</b> · 7 <b>settima</b> · 8 <b>ottava</b>.</p>",
  crea() {
    const r = R(20, 985, 230, "violino"); let s = svgRigo(r) + svgChiave(r, 30);
    for (let g = 0; g < 8; g++) { const x = 165 + g * 104;
      s += `<g class="co vela" data-g="${g}" style="cursor:pointer"><rect class="tab-r" x="${x - 44}" y="318" width="98" height="78" rx="12"/>` + svgNotaA(r, x - 14, -2, "", {}) + svgNotaA(r, x + 28, -2 + g, "", {}) +
        `<text class="titoletto" x="${x + 5}" y="350">${g + 1}ª</text><text class="notina" x="${x + 5}" y="380" style="font-size:16px">${NUM_INT[g + 1]}</text><rect class="colpo" x="${x - 44}" y="70" width="98" height="330"/></g>`; }
    svg(VB, s.replace(">1ª<", ">1<")); qa(".co").forEach(c => c.addEventListener("click", () => this.suona(+c.dataset.g)));
    strumenti([{ t: "▶ Tutti in fila", cls: "forte", fn: () => { fermaTutto(); for (let g = 1; g < 8; g++) dopo((g - 1) * 1700, () => this.suona(g, true)); } }, { suggerimento: "Tocca un intervallo" }]);
  },
  suona(g, z) { if (!z) fermaTutto(); const v = q1(`.co[data-g="${g}"]`).querySelectorAll(".vfr"); suona(60, 0, .7); suona(daP(-2 + g).m, .6, 1); salta(v[0]); dopo(600, () => salta(v[1])); cart(`DO – ${nomeN(daP(-2 + g))} = <b>${NUM_INT[g + 1]}</b>`, false); },
  fase(f, anim) { fermaTutto(); mostra(q1('.co[data-g="0"]'), f >= 1); cart(["Dal DO: dalla seconda all'ottava", "<b>Unisono</b>: la stessa nota", "<b>Ottava</b>: stesso nome, più in alto"][f], anim); if (anim && f) dopo(300, () => this.suona(f === 1 ? 0 : 7, true)); }
});

/* ---------- 4. A colpo d'occhio ---------- */
PASSI.push({
  cap: 1, breve: "A colpo d'occhio", titolo: "Riconoscerli a colpo d'occhio",
  punti: [
    "<b>Seconda</b>: le note si toccano quasi. Da una <b>riga</b> allo <b>spazio</b> vicino, o il contrario.",
    "<b>Terza</b>: da una <b>riga</b> alla <b>riga subito sopra</b> (o sotto), oppure da uno <b>spazio</b> allo spazio subito sopra (o sotto).",
    "<b>Quinta</b>: ancora riga-riga o spazio-spazio, ma in mezzo si <b>salta</b> una riga (o uno spazio).",
    "La regola: numeri <b>dispari</b> (3, 5, 7) = tutte e due sulla riga o tutte e due nello spazio. Numeri <b>pari</b> (2, 4, 6, 8) = una sulla riga e una nello spazio."
  ],
  quaderno: "<p>Intervalli <b>dispari</b> (3ª, 5ª, 7ª): riga-riga o spazio-spazio. Intervalli <b>pari</b> (2ª, 4ª, 6ª, 8ª): riga-spazio o spazio-riga.</p>",
  crea() { this.r = R(60, 940, 230, "violino"); svg(VB, svgRigo(this.r, { spazi: true }) + svgChiave(this.r, 74) + `<g class="scena"></g>`); strumenti([{ suggerimento: "Tocca una nota per ascoltarla" }]); },
  fase(f, anim) {
    fermaTutto(); const r = this.r, G = [[[2, 3, "riga – spazio"], [3, 4, "spazio – riga"]], [[0, 2, "riga – riga"], [1, 3, "spazio – spazio"]], [[0, 4, "riga – riga"], [1, 5, "spazio – spazio"]], [[0, 2, "3ª"], [0, 3, "4ª"], [1, 5, "5ª"], [1, 6, "6ª"]]][f];
    let s = ""; const w = f === 3 ? 180 : 330, x0 = f === 3 ? 235 : 330, d = f === 3 ? 66 : 90;
    G.forEach(([a, b, t], i) => { const x = x0 + i * w, pari = (b - a) % 2; s += notaNome(r, x, daP(a), { nome: false }) + notaNome(r, x + d, daP(b), { nome: false }) + `<text class="titoletto" x="${x + d / 2}" y="330">${t}</text>`;
      if (f === 3) s += `<text class="notina" x="${x + d / 2}" y="360" style="fill:${pari ? "#B45309" : "#047857"}">${pari ? "pari: diverse" : "dispari: uguali"}</text>`; });
    q1(".scena").innerHTML = s; tocca(); spegniRighe();
    if (f < 3) G.forEach(([a, b]) => [a, b].forEach(p => luce(q1(p % 2 ? `.spazio[data-spazio="${(p + 1) / 2}"]` : `.riga[data-riga="${p / 2 + 1}"]`), i0(p), p % 2 ? "#38BDF8" : "#F59E0B")));
    cart(["<b>Seconda</b>: riga e spazio vicini", "<b>Terza</b>: riga-riga, spazio-spazio", "<b>Quinta</b>: si salta una riga o uno spazio", "Dispari: uguali · pari: diverse"][f], anim);
    function i0() { return true; }
  }
});

/* ---------- pentagramma a sinistra, tastiera a destra ---------- */
function palcoDoppio(da = 60, a = 72) {
  const r = R(30, 400, 260, "violino"), T = Tastiera(440, 130, 545, 250, da, a);
  return { r, T, s: svgRigo(r) + svgChiave(r, 40) + `<g class="note-alt"></g>` + svgTastiera(T) };
}
/* mostra e fa sentire un intervallo: note, tasti e semitoni contati */
function mostraIntervallo(P, a, b, testo, o = {}) {
  fermaTutto(); lascia(); togliArchi();
  q1(".note-alt").innerHTML = notaNome(P.r, 200, a) + notaNome(P.r, 310, b); tocca();
  premi(a.m, true, coloreTesto(a.nome)); premi(b.m, true, coloreTesto(b.nome));
  const lo = Math.min(a.m, b.m), hi = Math.max(a.m, b.m);
  if (o.passi !== false) for (let m = lo; m < hi; m++) arco(P.T, m, m + 1, "½", "piccolo-arco");
  cart(testo, false);
  if (o.suona !== false) { suona(a.m, .1, .8); suona(b.m, .8, .9); suona(a.m, 1.8, 1.5); suona(b.m, 1.8, 1.5); const v = q1(".note-alt").querySelectorAll(".vfr"); dopo(100, () => salta(v[0])); dopo(800, () => salta(v[1])); dopo(1800, () => v.forEach(salta)); }
}
const TONI = n => n % 2 ? (n === 1 ? "1 semitono" : `${(n - 1) / 2} ${n === 3 ? "tono" : "toni"} e ½`) : `${n / 2} ${n === 2 ? "tono" : "toni"}`;
/* passo «qualità»: esempi = [nota, nota, testo del cartellino, nome del pulsante] */
function passoQualita(o) {
  return {
    cap: 2, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() { this.P = palcoDoppio(o.da, o.a); svg(VB, this.P.s); tastiInterattivi(m => { fermaTutto(); lascia(); premi(m); suona(m); cart(nomeTastoHTML(m), false); }); strumenti(o.esempi.map((e, i) => ({ t: "▶ " + e[3], fn: () => this.es(i) }))); },
    es(i, zitto) { const e = o.esempi[+i]; mostraIntervallo(this.P, e[0], e[1], `${nomeN(e[0])} – ${nomeN(e[1])}: ${e[2]} <span class="piccolo">· ${TONI(Math.abs(e[1].m - e[0].m))}</span>`, { suona: !zitto }); },
    fase(f, anim) { this.es(o.fasi[f], !anim); ascoltaNelTesto(this); }
  };
}

/* ---------- 5. Le seconde ---------- */
PASSI.push(passoQualita({
  breve: "Seconde", titolo: "Non tutte le seconde sono uguali", fasi: [0, 0, 1],
  punti: [
    `DO-RE e MI-FA sono tutte e due <b>seconde</b>. Ma sulla tastiera la distanza è <b>diversa</b>! ${ASCOLTA("es", "▶ DO-RE", "0")} ${ASCOLTA("es", "▶ MI-FA", "1")}`,
    "<b>Seconda maggiore</b>: 1 <b>tono</b>, cioè due semitoni (DO-RE).",
    "<b>Seconda minore</b>: 1 <b>semitono</b> (MI-FA). Fra le note naturali ce ne sono solo due: <b>MI-FA</b> e <b>SI-DO</b>, dove manca il tasto nero."
  ],
  quaderno: "<p>La <b>qualità</b> dice quanto è grande l'intervallo. <b>Seconda maggiore</b> = 1 tono; <b>seconda minore</b> = 1 semitono (MI-FA, SI-DO).</p>",
  esempi: [[N8("do"), N8("re"), "seconda <b>maggiore</b>", "DO-RE"], [N8("mi"), N8("fa"), "seconda <b>minore</b>", "MI-FA"], [N8("fa"), N8("sol"), "seconda <b>maggiore</b>", "FA-SOL"], [N8("si"), N8("do", 5), "seconda <b>minore</b>", "SI-DO"]]
}));

/* ---------- 6. Le terze ---------- */
PASSI.push(passoQualita({
  breve: "Terze", titolo: "Terze maggiori e terze minori", fasi: [0, 1, 2], da: 60, a: 74,
  punti: [
    `<b>Terza maggiore</b>: 2 <b>toni</b>, cioè 4 semitoni. Esempio: DO-MI. Ha un suono <b>luminoso</b>. ${ASCOLTA("es", "▶ Ascolta", "0")}`,
    `<b>Terza minore</b>: 1 <b>tono e mezzo</b>, cioè 3 semitoni. Esempio: RE-FA. Ha un suono più <b>scuro</b>. ${ASCOLTA("es", "▶ Ascolta", "1")}`,
    "Un trucco: se fra le due note passi da <b>MI-FA</b> o da <b>SI-DO</b>, la terza è <b>minore</b>. Con le note naturali le terze maggiori sono solo tre: DO-MI, FA-LA, SOL-SI."
  ],
  quaderno: "<p><b>Terza maggiore</b> = 2 toni (DO-MI, FA-LA, SOL-SI). <b>Terza minore</b> = 1 tono e mezzo (RE-FA, MI-SOL, LA-DO, SI-RE).</p>",
  esempi: [[N8("do"), N8("mi"), "terza <b>maggiore</b>", "DO-MI"], [N8("re"), N8("fa"), "terza <b>minore</b>", "RE-FA"], [N8("fa"), N8("la"), "terza <b>maggiore</b>", "FA-LA"], [N8("la"), N8("do", 5), "terza <b>minore</b>", "LA-DO"]]
}));

/* ---------- 7. Quarte, quinte, ottave ---------- */
PASSI.push(passoQualita({
  breve: "Quarte, quinte, ottave", titolo: "Quarte, quinte e ottave: giuste", fasi: [0, 1, 2, 3], da: 60, a: 72,
  punti: [
    `Quarte, quinte e ottave non sono né maggiori né minori: si dicono <b>giuste</b> (o <b>perfette</b>). <b>Quarta giusta</b>: 2 toni e ½. ${ASCOLTA("es", "▶ Ascolta", "0")}`,
    `<b>Quinta giusta</b>: 3 toni e ½. ${ASCOLTA("es", "▶ Ascolta", "1")}`,
    `<b>Ottava giusta</b>: 6 toni, cioè 12 semitoni. ${ASCOLTA("es", "▶ Ascolta", "2")}`,
    `Un'eccezione: <b>FA-SI</b> è una quarta di <b>3 toni</b>, più larga delle altre. Si dice <b>aumentata</b>. Il suo suono è teso. ${ASCOLTA("es", "▶ Ascolta", "3")}`
  ],
  quaderno: "<p><b>Quarta giusta</b> = 2 toni e ½ (DO-FA) · <b>quinta giusta</b> = 3 toni e ½ (DO-SOL) · <b>ottava giusta</b> = 6 toni (DO-DO). Eccezione: FA-SI è una quarta <b>aumentata</b> (3 toni).</p>",
  esempi: [[N8("do"), N8("fa"), "quarta <b>giusta</b>", "DO-FA"], [N8("do"), N8("sol"), "quinta <b>giusta</b>", "DO-SOL"], [N8("do"), N8("do", 5), "ottava <b>giusta</b>", "DO-DO"], [N8("fa"), N8("si"), "quarta <b>aumentata</b>", "FA-SI"]]
}));

/* ---------- 8. Le alterazioni cambiano la qualità ---------- */
PASSI.push(passoQualita({
  breve: "Con le alterazioni", titolo: "Con diesis e bemolli", fasi: [0, 1, 2, 3],
  punti: [
    "DO-MI è una <b>terza maggiore</b>: 4 semitoni.",
    `DO-MI${A("b")}: i nomi sono sempre do, re, mi, quindi è ancora una <b>terza</b>. Ma ha 3 semitoni: è <b>minore</b>. ${ASCOLTA("es", "▶ Ascolta", "1")}`,
    `Un intervallo <b>giusto</b> o <b>maggiore</b>, allargato di un semitono, diventa <b>aumentato</b>: DO-SOL${A("#")}. ${ASCOLTA("es", "▶ Ascolta", "2")}`,
    `Un intervallo <b>giusto</b> o <b>minore</b>, ristretto di un semitono, diventa <b>diminuito</b>: DO-SOL${A("b")}. ${ASCOLTA("es", "▶ Ascolta", "3")}`
  ],
  quaderno: "<p>Le alterazioni cambiano la <b>qualità</b>, mai il <b>numero</b>. <b>Aumentato</b>: un semitono in più di giusto o maggiore. <b>Diminuito</b>: un semitono in meno di giusto o minore.</p>",
  esempi: [[N8("do"), N8("mi"), "terza <b>maggiore</b>", "DO-MI"], [N8("do"), N8("mi", 4, "b"), "terza <b>minore</b>", "DO-MI" + A("b")], [N8("do"), N8("sol", 4, "#"), "quinta <b>aumentata</b>", "DO-SOL" + A("#")], [N8("do"), N8("sol", 4, "b"), "quinta <b>diminuita</b>", "DO-SOL" + A("b")]]
}));

/* ---------- 9. La tabella ---------- */
const TAB_INT = [["2ª minore", 1, "MI-FA", 64], ["2ª maggiore", 2, "DO-RE", 60], ["3ª minore", 3, "RE-FA", 62], ["3ª maggiore", 4, "DO-MI", 60], ["4ª giusta", 5, "DO-FA", 60], ["5ª giusta", 7, "DO-SOL", 60], ["6ª minore", 8, "MI-DO", 64], ["6ª maggiore", 9, "DO-LA", 60], ["7ª minore", 10, "RE-DO", 62], ["7ª maggiore", 11, "DO-SI", 60], ["8ª giusta", 12, "DO-DO", 60]];
PASSI.push({
  cap: 2, breve: "La tabella", titolo: "La tabella degli intervalli",
  punti: [
    "Seconde, terze, <b>seste</b> e <b>settime</b> possono essere <b>maggiori</b> o <b>minori</b>. Quarte, quinte e ottave sono <b>giuste</b>.",
    "Fra minore e maggiore c'è sempre <b>1 semitono</b> di differenza. Tocca una riga per ascoltare."
  ],
  quaderno: "<p>Copia la tabella con il nome, i semitoni e un esempio per ogni intervallo.</p>",
  crea() {
    let s = ""; TAB_INT.forEach(([n, st, es], i) => { const c = i < 6 ? 0 : 1, x = 30 + c * 485, y = 40 + (i % 6) * 62;
      s += `<g class="riga-t" data-i="${i}" style="cursor:pointer"><rect class="tab-r" x="${x}" y="${y}" width="455" height="54" rx="12" style="fill:${n.includes("giusta") ? "#FEF3C7" : n.includes("magg") ? "#DCFCE7" : "#E0E7FF"}"/><text class="titoletto sx" x="${x + 18}" y="${y + 36}">${n}</text><text class="titoletto" x="${x + 265}" y="${y + 36}">${st}</text><text class="notina sx" x="${x + 330}" y="${y + 35}">${es}</text></g>`; });
    [0, 1].forEach(c => s += `<text class="notina" x="${30 + c * 485 + 265}" y="28">semitoni</text><text class="notina sx" x="${30 + c * 485 + 330}" y="28">esempio</text>`);
    svg(VB, s); qa(".riga-t").forEach(g => g.addEventListener("click", () => this.suona(g)));
    strumenti([{ suggerimento: "Tocca una riga per ascoltare l'intervallo" }]);
  },
  suona(g) { fermaTutto(); const [n, st, es, m] = TAB_INT[+g.dataset.i]; suona(m, 0, .8); suona(m + st, .7, .9); suona(m, 1.7, 1.4); suona(m + st, 1.7, 1.4); salta(g.querySelector("text")); cart(`<b>${n}</b> <span class="piccolo">· ${es} · ${TONI(st)}</span>`, false); },
  fase(f, anim) { fermaTutto(); cart(["Minori, maggiori, giuste", "Tocca una riga"][f], anim); }
});

/* ---------- 10. Che intervallo è? ---------- */
PASSI.push(passoQuiz({
  cap: 3, breve: "Che intervallo è?", titolo: "Che intervallo è?",
  punti: ["Trova il <b>numero</b>: conta i nomi dalla nota più bassa alla più alta, comprese tutte e due.", "Prima di contare guarda: riga-riga o spazio-spazio? Allora è <b>dispari</b>."],
  opzioni: [2, 3, 4, 5, 6, 7, 8].map(n => [n + "ª", n]), domanda: "Che intervallo è?",
  nuova: q => { q.n = 2 + Math.floor(Math.random() * 7); q.b = -2 + Math.floor(Math.random() * Math.max(1, 12 - q.n)); q.giu = Math.random() < .3; q.chiave = q.n + "," + q.b; return q.n; },
  disegna(q, risolta) {
    const r = R(150, 850, 230, "violino"), a = daP(q.b), b = daP(q.b + q.n - 1), L = q.giu ? [b, a] : [a, b]; q.L = L;
    let s = svgRigo(r) + svgChiave(r, 164) + notaNome(r, 440, L[0], { nome: risolta }) + notaNome(r, 620, L[1], { nome: risolta });
    if (risolta) { const nomi = []; for (let k = 0; k < q.n; k++) nomi.push(daP(q.b + k).nome); s += `<text class="somma" x="500" y="382" text-anchor="middle">${nomi.join(" · ")} = ${q.n}</text>`; }
    q1(".scena").innerHTML = s; vfRiempi(); tocca();
  },
  ascolta: q => { fermaTutto(); suona(q.L[0].m, 0, .9); suona(q.L[1].m, .8, 1.3); const v = qa(".nn .vfr"); salta(v[0]); dopo(800, () => salta(v[1])); },
  giusto: q => `è una <b>${NUM_INT[q.n]}</b>`,
  sbagliato: (q, v) => v === q.n - 1 ? "Quasi! Hai contato anche la <b>nota di partenza</b>?" : (v - q.n) % 2 ? "Guarda: tutte e due sulla riga (o nello spazio)? <b>Dispari</b>. Se no, <b>pari</b>" : "Conta di nuovo i nomi, uno per uno"
}));

/* ---------- 11. Maggiore o minore? ---------- */
const MM = [["do", "re"], ["re", "mi"], ["mi", "fa"], ["fa", "sol"], ["sol", "la"], ["la", "si"], ["do", "mi"], ["re", "fa"], ["mi", "sol"], ["fa", "la"], ["sol", "si"]];
PASSI.push(passoQuiz({
  cap: 3, breve: "Maggiore o minore?", titolo: "Maggiore o minore?",
  punti: ["Una seconda o una terza: è <b>maggiore</b> o <b>minore</b>? Conta i semitoni sulla tastiera.", "Seconda: 1 = minore, 2 = maggiore. Terza: 3 = minore, 4 = maggiore."],
  opzioni: [["maggiore", "M"], ["minore", "m"]], domanda: "Maggiore o minore?",
  nuova: q => { const i = Math.floor(Math.random() * MM.length); q.a = N8(MM[i][0]); q.b = N8(MM[i][1]); q.d = q.b.m - q.a.m; q.terza = q.b.p - q.a.p === 2; q.chiave = "" + i; return q.d === 1 || q.d === 3 ? "m" : "M"; },
  disegna(q, risolta) {
    const P = palcoDoppio(); q1(".scena").innerHTML = P.s; vfRiempi();
    q1(".note-alt").innerHTML = notaNome(P.r, 200, q.a) + notaNome(P.r, 310, q.b); tocca();
    tastiInterattivi(m => { suona(m); cart(nomeTastoHTML(m), false); });
    premi(q.a.m, true, coloreTesto(q.a.nome)); premi(q.b.m, true, coloreTesto(q.b.nome));
    if (risolta) for (let m = q.a.m; m < q.b.m; m++) arco(P.T, m, m + 1, "½", "piccolo-arco");
  },
  ascolta: q => { fermaTutto(); suona(q.a.m, 0, .8); suona(q.b.m, .7, .9); suona(q.a.m, 1.6, 1.4); suona(q.b.m, 1.6, 1.4); },
  giusto: q => `${q.terza ? "Terza" : "Seconda"} ${q.giusta === "M" ? "maggiore" : "minore"}: ${TONI(q.d)}`,
  sbagliato: q => `Conta i semitoni, un tasto alla volta${q.terza ? ": maggiore ne ha <b>4</b>, minore <b>3</b>" : ": maggiore ne ha <b>2</b>, minore <b>1</b>"}`
}));

/* ---------- 12. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Intervallo", "la distanza fra due suoni. Melodico: uno dopo l'altro (ascendente o discendente). Armonico: insieme."],
  [2, "Il numero", "si trova contando i nomi delle note, compresa la prima e l'ultima: DO-MI = terza."],
  [4, "Riga o spazio", "3ª, 5ª, 7ª: riga-riga o spazio-spazio. 2ª, 4ª, 6ª, 8ª: riga-spazio."],
  [5, "Seconda", "maggiore = 1 tono; minore = 1 semitono (MI-FA e SI-DO)."],
  [6, "Terza", "maggiore = 2 toni (DO-MI); minore = 1 tono e mezzo (RE-FA)."],
  [7, "Intervalli giusti", "quarta = 2 toni e ½ · quinta = 3 toni e ½ · ottava = 6 toni."],
  [8, "Aumentato e diminuito", "aumentato: 1 semitono in più di giusto o maggiore. Diminuito: 1 semitono in meno di giusto o minore."],
  [8, "Le alterazioni", "cambiano la qualità dell'intervallo, mai il numero."]
], [["nomina-intervalli.html", "🎯 Nomina gli intervalli"], ["ascolta-intervalli.html", "👂 Ascolta gli intervalli"], ["alterazioni.html", "📖 Tono e semitono"]]));

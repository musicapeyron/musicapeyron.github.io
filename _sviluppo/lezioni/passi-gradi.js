/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Accordi sui gradi", colore: "var(--c0)" },
  { nome: "Le funzioni", colore: "#F472B6" },
  { nome: "Accompagnare", colore: "var(--c1)" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const NG = ["do", "re", "mi", "fa", "sol", "la", "si"], SG = ["M", "m", "m", "M", "M", "m", "dim"];
const ACG = NG.map((n, i) => triade(n, 4, "", SG[i]));
const NOMEG = ["tonica", "sopratonica", "mediante", "sottodominante", "dominante", "sopradominante", "sensibile"];
const COLN = n => coloreTesto(n.nome), nomeT = T => T.map(n => `<b style="color:${COLN(n)}">${NA(n.nome, n.a)}</b>`).join(" ");
const FUNZ = { 0: ["f-t", "casa"], 3: ["f-s", "partenza"], 4: ["f-d", "tensione"] };

/* ---------- 1. Una triade su ogni grado ---------- */
PASSI.push({
  cap: 0, breve: "Una per grado", titolo: "Una triade su ogni grado",
  punti: [
    `Ripassiamo: ogni nota della scala è un <b>grado</b>, scritto con un numero romano. ${ASCOLTA("asc", "▶ La scala", "0")}`,
    `Ora mettiamo una <b>triade</b> sopra ogni grado, usando solo le note della scala: nessuna alterazione. ${ASCOLTA("asc", "▶ Gli accordi", "1")}`,
    "Ogni accordo prende il numero del suo grado: accordo di <b>I</b>, di <b>II</b>, di <b>III</b>… Tocca un accordo per sentirlo."
  ],
  quaderno: "<p>Su ogni grado della scala si costruisce una <b>triade</b> con le note della scala. L'accordo prende il numero romano del grado: I, II, III, IV, V, VI, VII.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ La scala", fn: () => this.asc(0) }, { t: "▶ Gli accordi", cls: "forte", fn: () => this.asc(1) }]); },
  disegna(k) {
    fermaTutto(); this.k = k; if (k) { scenaAccordi(ACG.map((n, i) => ({ n, su: ROM[i], giu: n[0], cart: `Accordo di <b>${ROM[i]}</b>: ${nomeT(n)}` })), { basso: true, yb: 240 }); return; }
    const r = R(25, 980, 240, "violino"); q1(".scena").innerHTML = svgRigo(r) + vfRigo({ x0: 25, x1: 980, yb: 240, chiave: "violino", ev: ACG.map(n => ({ fig: "w", punti: 0, p: n[0].p })), xs: ACG.map((_, i) => 235 + i * 112.5) }) + ACG.map((n, i) => `<text class="grado" x="${235 + i * 112.5}" y="62" style="font-size:30px">${ROM[i]}</text>` + svgEtichetta(235 + i * 112.5, 330, n[0].nome, "", "", "", 26)).join(""); vfRiempi();
  },
  asc(k) { this.disegna(+k); if (+k) suonaGiro(ACG.map(n => ({ n })), [0, 1, 2, 3, 4, 5, 6], { sec: .95 }); else ACG.forEach((n, i) => { suona(n[0].m, .1 + i * .55, .65); dopo(100 + i * 550, () => saltaAcc(i)); }); },
  fase(f, anim) { this.disegna(f ? 1 : 0); cart(["I <b>gradi</b> della scala di do maggiore", "Una <b>triade</b> su ogni grado", "Tocca un accordo"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 2. Maggiori, minori, diminuita ---------- */
PASSI.push({
  cap: 0, breve: "Di che specie?", titolo: "Tre maggiori, tre minori, una diminuita",
  punti: [
    `Contiamo le terze. Gli accordi di <b>I, IV e V</b> sono <b>maggiori</b>. ${ASCOLTA("asc", "▶ Ascolta", "0,3,4")}`,
    `Quelli di <b>II, III e VI</b> sono <b>minori</b>. ${ASCOLTA("asc", "▶ Ascolta", "1,2,5")}`,
    `Quello di <b>VII</b> è <b>diminuito</b>: due terze minori. ${ASCOLTA("asc", "▶ Ascolta", "6")}`,
    "È così in <b>tutte</b> le tonalità maggiori: cambia la nota di partenza, non lo schema."
  ],
  quaderno: "<p>In una tonalità <b>maggiore</b>: I, IV, V = accordi <b>maggiori</b>; II, III, VI = <b>minori</b>; VII = <b>diminuito</b>.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); scenaAccordi(ACG.map((n, i) => ({ n, su: ROM[i], giu: n[0], sotto: { M: "magg", m: "min", dim: "dim" }[SG[i]], cart: `${ROM[i]}: ${nomeT(n)} <span class="piccolo">· ${SPECIE[SG[i]].nome}</span>` })), { basso: true, yb: 230 }); strumenti([{ t: "▶ Maggiori", fn: () => this.asc("0,3,4") }, { t: "▶ Minori", fn: () => this.asc("1,2,5") }, { t: "▶ Diminuito", fn: () => this.asc("6") }]); },
  luce(L) { qa(".ac").forEach((g, i) => { const o = !L || L.includes(i) ? 1 : .22; g.style.opacity = o; const e = q1(`.ev[data-i="${i}"]`); if (e) e.style.opacity = o; }); },
  asc(t) { const L = t.split(",").map(Number); this.luce(L); suonaGiro(ACG.map(n => ({ n })), L, { sec: 1.2 }); },
  fase(f, anim) { fermaTutto(); this.luce([[0, 3, 4], [1, 2, 5], [6], null][f]); cart(["<b>Maggiori</b>: I · IV · V", "<b>Minori</b>: II · III · VI", "<b>Diminuito</b>: VII", "3 maggiori, 3 minori, 1 diminuito"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 3. I nomi dei gradi ---------- */
PASSI.push({
  cap: 1, breve: "I nomi", titolo: "I gradi hanno un nome",
  punti: [
    "Il <b>I</b> grado è la <b>tonica</b>. Il <b>V</b> è la <b>dominante</b>, il <b>IV</b> la <b>sottodominante</b>. Sono i tre più importanti: imparali bene.",
    "Il <b>VII</b> è la <b>sensibile</b>: è a un semitono dalla tonica e «sente» il richiamo di casa.",
    "Gli altri: <b>II</b> sopratonica, <b>III</b> mediante (o modale: decide se è maggiore o minore), <b>VI</b> sopradominante."
  ],
  quaderno: "<p><b>I</b> tonica · <b>II</b> sopratonica · <b>III</b> mediante (modale) · <b>IV</b> sottodominante · <b>V</b> dominante · <b>VI</b> sopradominante · <b>VII</b> sensibile.</p>",
  crea() {
    let s = ""; NG.forEach((n, i) => { const x = 45 + i * 131, h = 60 + i * 38, y = 395 - h; s += `<g class="gradino" data-i="${i}" style="cursor:pointer"><rect class="tab-r" x="${x}" y="${y}" width="125" height="${h}" rx="10"/><text class="grado" x="${x + 62}" y="${y + 36}" style="font-size:30px">${ROM[i]}</text><g class="nome-g vela"><text class="notina" x="${x + 62}" y="${y - 12}" style="font-size:${n === "la" || n === "fa" ? 16 : 18}px;font-weight:800;fill:#1E293B">${NOMEG[i]}</text></g></g>`; });
    svg(VB, s); qa(".gradino").forEach(g => g.addEventListener("click", () => { fermaTutto(); const i = +g.dataset.i; suona(ACG[i][0].m, 0, 1.2); salta(g.querySelector("text")); cart(`${ROM[i]} grado: <b>${NOMEG[i]}</b>`, false); })); strumenti([{ suggerimento: "Tocca un gradino" }]);
  },
  fase(f, anim) { fermaTutto(); const V = [[0, 3, 4], [0, 3, 4, 6], [0, 1, 2, 3, 4, 5, 6]][f], N = [[0, 3, 4], [6], [1, 2, 5]][f]; qa(".gradino").forEach((g, i) => { mostra(g.querySelector(".nome-g"), V.includes(i)); g.querySelector("rect").style.fill = N.includes(i) ? "#FEF3C7" : ""; g.querySelector("rect").style.stroke = N.includes(i) ? "#D97706" : ""; }); cart(["Tonica, sottodominante, dominante", "La <b>sensibile</b> tira verso la tonica", "Tutti i nomi"][f], anim); }
});

/* ---------- 4. Tonica e dominante ---------- */
const L3 = [0, 3, 4].map(i => ({ n: ACG[i], su: ROM[i], giu: ACG[i][0], fondo: FUNZ[i][0], sotto: NOMEG[i], sotto2: FUNZ[i][1], cart: `${ROM[i]}, ${NOMEG[i]}: <b>${FUNZ[i][1]}</b>` }));
function passoFunz(o) {
  return Object.assign({
    cap: 1, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() { svg(VB, `<g class="scena"></g>`); strumenti(o.tasti(this)); },
    disegna(giro) { fermaTutto(); this.g = giro; scenaAccordi(giro.map(i => L3[i]), { basso: true, yb: 215, x0: giro.length === 2 ? 380 : 270, x1: giro.length === 2 ? 760 : 880 }); },
    asc(t) { const G = String(t).split(",").map(Number); this.disegna(G); suonaGiro(G.map(i => L3[i]), G.map((_, k) => k), { sec: 1.35, passo: i => cart(L3[G[i]].cart, false) }); },
    fase(f, anim) { this.disegna(o.fasi[f]); cart(o.cart[f], anim); ascoltaNelTesto(this); }
  });
}
PASSI.push(passoFunz({
  breve: "Casa e tensione", titolo: "Tonica e dominante: casa e tensione",
  punti: [
    `L'accordo di <b>I</b> è la <b>casa</b>: dà riposo. Un brano di solito finisce qui, e spesso comincia anche. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `L'accordo di <b>V</b> crea <b>tensione</b>: dentro c'è la sensibile (SI), che vuole salire al DO. Se ci fermiamo qui restiamo in sospeso. ${ASCOLTA("asc", "▶ I – V", "0,2")}`,
    `Quando dal V si torna al I la tensione <b>si scioglie</b>. È uno dei modi più usati per finire: si chiama <b>cadenza perfetta</b>. ${ASCOLTA("asc", "▶ V – I", "2,0")}`
  ],
  quaderno: "<p><b>Tonica</b> (I): riposo, è la casa. <b>Dominante</b> (V): tensione, vuole tornare alla tonica. <b>Cadenza perfetta</b>: V – I, il passaggio che chiude un brano.</p>",
  fasi: [[0], [0, 2], [2, 0]], cart: ["Accordo di I: <b>casa</b>", "Dal I al V: <b>tensione</b>", "Dal V al I: <b>si torna a casa</b>"],
  tasti: P => [{ t: "▶ I – V", fn: () => P.asc("0,2") }, { t: "▶ V – I", cls: "forte", fn: () => P.asc("2,0") }, { t: "▶ I – V – I", fn: () => P.asc("0,2,0") }]
}));
PASSI.push(passoFunz({
  breve: "La partenza", titolo: "La sottodominante: si parte",
  punti: [
    `L'accordo di <b>IV</b> si allontana da casa, ma senza vera tensione: è la <b>partenza</b>, il viaggio. ${ASCOLTA("asc", "▶ I – IV", "0,1")}`,
    `Mettiamoli in fila: <b>casa → partenza → tensione → casa</b>. È il giro <b>I – IV – V – I</b>. ${ASCOLTA("asc", "▶ Il giro", "0,1,2,0")}`,
    "Questi tre ruoli si chiamano <b>funzioni</b>. Con tre accordi soli si accompagnano centinaia di canzoni: il blues, il rock, i canti di Natale."
  ],
  quaderno: "<p><b>Sottodominante</b> (IV): allontanamento, è la partenza. <b>Funzione</b>: il ruolo di un accordo nella tonalità. Giro base: <b>I – IV – V – I</b>.</p>",
  fasi: [[0, 1], [0, 1, 2, 0], [0, 1, 2, 0]], cart: ["Dal I al IV: <b>si parte</b>", "Casa → partenza → tensione → casa", "Tre <b>funzioni</b>"],
  tasti: P => [{ t: "▶ I – IV", fn: () => P.asc("0,1") }, { t: "▶ I – IV – V – I", cls: "forte", fn: () => P.asc("0,1,2,0") }]
}));

/* ---------- 6. Altri giri ---------- */
const GIRI = [["I – V – VI – IV", [0, 4, 5, 3], "Lo usano tantissime canzoni pop"], ["I – VI – IV – V", [0, 5, 3, 4], "In tante canzoni degli anni '50 e '60"], ["VI – IV – I – V", [5, 3, 0, 4], "Gli stessi accordi, ma comincia dal minore"]];
PASSI.push({
  cap: 1, breve: "I giri famosi", titolo: "I giri delle canzoni",
  punti: [
    `Aggiungiamo un accordo minore, il <b>VI</b>. Con quattro accordi si fanno i giri di moltissime canzoni pop. ${ASCOLTA("asc", "▶ I V VI IV", "0")}`,
    `Il giro <b>I – VI – IV – V</b> si sente in tante canzoni degli anni '50 e '60. In do maggiore: do, la minore, fa, sol. ${ASCOLTA("asc", "▶ I VI IV V", "1")}`,
    `Cambiando l'ordine cambia l'effetto. Questo comincia dall'accordo minore: che differenza senti? ${ASCOLTA("asc", "▶ VI IV I V", "2")}`
  ],
  quaderno: "<p><b>Giro armonico</b>: una successione di accordi che si ripete. Esempi: I – VI – IV – V (in do maggiore: do, la minore, fa, sol); I – V – VI – IV (molto usato nel pop).</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: GIRI.map(([t], i) => ({ t: t.replace(/ – /g, " "), fn: () => this.asc(i) })), id: "gGiri" }]); },
  disegna(i) { fermaTutto(); this.i = +i; const G = GIRI[this.i]; scenaAccordi(G[1].map(k => ({ n: ACG[k], su: ROM[k], giu: ACG[k][0], sotto: SPECIE[SG[k]].nome, fondo: "f" })), { basso: true, yb: 220, x0: 270, x1: 880 }); document.querySelectorAll("#gGiri .btn").forEach((b, k) => b.classList.toggle("on", k === this.i)); cart(`<b>${G[0]}</b> <span class="piccolo">· ${G[2]}</span>`, false); },
  asc(i) {
    this.disegna(i); const G = GIRI[this.i][1], sec = 1.5;      // arpeggio di accompagnamento, due volte, e chiusura sul I
    [0, 1].forEach(v => G.forEach((k, j) => { const q = .15 + (v * 4 + j) * sec, T = ACG[k]; suona(T[0].m - 12, q, sec, .75); [0, 1, 2, 1].forEach((x, y) => suona(T[x].m, q + y * sec / 4, sec / 3, .62)); dopo(q * 1000, () => saltaAcc(j)); }));
    suonaAccordo(ACG[0], .15 + 8 * sec, 2, { basso: true });
  },
  fase(f) { this.disegna(f); ascoltaNelTesto(this); }
});

/* ---------- 7. Accompagnare una melodia ---------- */
const GIOIA = [
  { t: "Prima frase", ev: "q:c4 q:c4 q:d4 q:e4 q:e4 q:d4 h:d4", ac: [[0, 0, 4], [4, 4, 4]], fine: "finisce sul V: in sospeso" },
  { t: "Seconda frase", ev: "q:c4 q:c4 q:d4 q:e4 q:d4 q:c4 h:c4", ac: [[0, 0, 4], [4, 4, 2], [6, 0, 2]], fine: "V – I: finisce a casa" }
];
PASSI.push({
  cap: 2, breve: "Accompagnare", titolo: "Accompagnare una melodia",
  punti: [
    `Come si sceglie l'accordo? Si guardano le <b>note della battuta</b>: l'accordo giusto contiene le più importanti. Qui DO e MI stanno nell'accordo di <b>I</b>. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    "Nella seconda battuta la nota importante è <b>RE</b>. Il RE sta nell'accordo di <b>V</b> (SOL SI RE): la frase resta in sospeso.",
    `Beethoven ripete la melodia, ma la fa finire su <b>DO</b>, con V – I. Senti la differenza! ${ASCOLTA("asc", "▶ Ascolta", "1")}`
  ],
  quaderno: "<p>Per accompagnare una melodia si sceglie l'accordo che contiene le <b>note più importanti</b> della battuta. Se la frase finisce su V resta in sospeso, se finisce su I è conclusa.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: GIOIA.map((g, i) => ({ t: g.t, fn: () => this.asc(i) })), id: "gFr" }, { t: "▶ Ascolta", cls: "forte", fn: () => this.asc(this.i) }, { suggerimento: "Ritmo semplificato" }]); },
  disegna(i) {
    fermaTutto(); this.i = +i; const G = GIOIA[this.i]; scena(this, MEL(G.ev), { r: RIGO_LARGO(205), x0: 205, x1: 980, tempo: "4/4", m: 4, file: [], senzaFine: !this.i });
    q1(".scena").insertAdjacentHTML("beforeend", G.ac.map(([t, k, d]) => { const x = this.B.x(t) - 6, w = d * this.B.u - 14; return `<g class="cas" data-t="${t}"><rect class="mattone" x="${x}" y="272" width="${w}" height="84" rx="12" style="fill:${k ? "#FEE2E2" : "#DCFCE7"};stroke:${k ? "#DC2626" : "#16A34A"}"/><text class="titoletto" x="${x + w / 2}" y="310" style="font-size:30px">${ROM[k]}</text><text class="notina" x="${x + w / 2}" y="340">${ACG[k].map(n => n.nome).join(" ")}</text></g>`; }).join(""));
    document.querySelectorAll("#gFr .btn").forEach((b, k) => b.classList.toggle("on", k === this.i)); cart(`Inno alla gioia <span class="piccolo">· ${G.t.toLowerCase()}: ${G.fine}</span>`, false);
  },
  asc(i) {
    this.disegna(i); const s = .62, G = GIOIA[this.i]; suonaScena(this.B, { sec: s, senzaColpi: true });
    G.ac.forEach(([t, k, d]) => { const T = ACG[k].map(n => n.m - 12); T.forEach(m => suona(m, .35 + t * s, d * s * .98, .5)); });
  },
  fase(f) { this.disegna(f === 2 ? 1 : 0); ascoltaNelTesto(this); }
});

/* ---------- 8. Quale accordo? ---------- */
const BATT = { 0: ["q:c4 q:e4 q:g4 q:e4", "q:g4 q:e4 h:c4", "h:e4 q:c4 q:g4", "q:e4 q:c4 q:e4 q:g4"], 3: ["q:f4 q:a4 q:c5 q:a4", "q:c5 q:a4 h:f4", "h:a4 q:f4 q:c5", "q:a4 q:f4 q:a4 q:c5"], 4: ["q:g4 q:b4 q:d5 q:b4", "q:d5 q:b4 h:g4", "h:b4 q:g4 q:d5", "q:b4 q:g4 q:b4 q:d5"] };
PASSI.push(passoQuiz({
  cap: 3, breve: "Quale accordo?", titolo: "Quale accordo contiene le note della battuta?",
  punti: ["Siamo in <b>do maggiore</b>. Leggi le note: quale accordo le contiene <b>tutte</b>?", "I = do mi sol · IV = fa la do · V = sol si re."],
  opzioni: [["I", 0], ["IV", 3], ["V", 4]], domanda: "I, IV o V?",
  nuova: q => { q.k = caso([0, 3, 4]); const j = Math.floor(Math.random() * 4); q.ev = BATT[q.k][j]; q.chiave = q.k + "-" + j; return q.k; },
  disegna(q, risolta) {
    fermaTutto(); scena(q, MEL(q.ev), { r: RIGO(205), x0: 250, x1: 930, tempo: "4/4", m: 4, file: [], senzaFine: true });
    const f = { 0: ["#DCFCE7", "#16A34A"], 3: ["#FEF3C7", "#D97706"], 4: ["#FEE2E2", "#DC2626"] }[q.k]; q1(".scena").insertAdjacentHTML("beforeend", risolta ? `<rect class="mattone" x="430" y="285" width="320" height="84" rx="12" style="fill:${f[0]};stroke:${f[1]}"/><text class="titoletto" x="590" y="322" style="font-size:30px">${ROM[q.k]}</text><text class="notina" x="590" y="353">${ACG[q.k].map(n => n.nome).join(" ")}</text>` : `<rect class="manca" x="430" y="285" width="320" height="84" rx="12"/><text class="numerone" x="590" y="345" style="fill:#B45309">?</text>`);
  },
  ascolta: q => { suonaScena(q.B, { sec: .6, senzaColpi: true }); if (q.risolta) ACG[q.k].forEach(n => suona(n.m - 12, .35, 2.4, .5)); },
  giusto: q => `${ROM[q.k]}, ${NOMEG[q.k]}: ${nomeT(ACG[q.k])}`,
  sbagliato: (q, v) => `L'accordo di ${ROM[v]} è ${nomeT(ACG[v])}: le note della battuta ci sono <b>tutte</b>?`
}));

/* ---------- 9. A casa o in sospeso? ---------- */
const FINI = { casa: [[0, 3, 4, 0], [0, 4, 0], [0, 5, 3, 4, 0]], sosp: [[0, 3, 4], [0, 5, 4], [0, 3, 0, 4]] };
PASSI.push(passoQuiz({
  cap: 3, breve: "Casa o sospeso?", titolo: "A casa o in sospeso? A orecchio",
  punti: ["Ascolta il giro di accordi. Alla fine siamo <b>a casa</b> (I) o <b>in sospeso</b> (V)?", "Se hai voglia di sentire ancora un accordo, sei in sospeso."],
  opzioni: [["🏠 a casa", "casa"], ["⏳ in sospeso", "sosp"]], domanda: "Come finisce?", subito: true, zitto: true,
  nuova: q => { q.k = caso(["casa", "sosp"]); const j = Math.floor(Math.random() * 3); q.G = FINI[q.k][j]; q.chiave = q.k + j; return q.k; },
  disegna(q, risolta) {
    if (!risolta) { q1(".scena").innerHTML = `<text x="500" y="200" text-anchor="middle" font-size="120">👂</text><text class="titoletto" x="500" y="290">Premi «Ascolta»</text>`; return; }
    scenaAccordi(q.G.map((k, i) => ({ n: ACG[k], su: ROM[k], giu: ACG[k][0], fondo: i === q.G.length - 1 ? (k ? "f-d" : "f-t") : "f" })), { yb: 220, x0: 270, x1: 890, basso: true });
  },
  ascolta: q => suonaGiro(q.G.map(k => ({ n: ACG[k] })), q.G.map((_, i) => i), { sec: 1.05 }),
  giusto: q => q.k === "casa" ? "finisce con V – I: <b>cadenza perfetta</b>" : "si ferma sul V: manca il ritorno al I",
  sbagliato: () => "Riascolta l'ultimo accordo: dà <b>riposo</b> o fa <b>aspettare</b>?"
}));

/* ---------- 10. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Accordi sui gradi", "su ogni nota della scala si costruisce una triade, che prende il numero romano del grado."],
  [2, "In tonalità maggiore", "I, IV, V maggiori; II, III, VI minori; VII diminuito."],
  [3, "Nomi dei gradi", "I tonica, II sopratonica, III mediante, IV sottodominante, V dominante, VI sopradominante, VII sensibile."],
  [4, "Tonica (I)", "riposo: è la casa."],
  [5, "Sottodominante (IV)", "allontanamento: è la partenza."],
  [4, "Dominante (V)", "tensione: vuole tornare alla tonica."],
  [4, "Cadenza perfetta", "V – I: chiude una frase o un brano."],
  [6, "Giro armonico", "successione di accordi che si ripete: I – IV – V – I; I – VI – IV – V."]
], [["triadi-tonali.html", "🎯 Triadi in contesto tonale"], ["ascolta-accordi.html", "👂 Ascolta gli accordi"], ["la-triade.html", "📖 La triade"]]));

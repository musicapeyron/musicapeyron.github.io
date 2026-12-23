/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "La scala", colore: "var(--c0)" },
  { nome: "Scala maggiore", colore: "#F472B6" },
  { nome: "Scala minore", colore: "var(--c1)" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const MAGG = [2, 2, 1, 2, 2, 2, 1], MIN = [2, 1, 2, 2, 1, 2, 2], ARM = [2, 1, 2, 2, 1, 3, 1], MEL = [2, 1, 2, 2, 2, 2, 1];
const NOTA = (nome, ott, a = "") => ({ nome, ott, a, p: posDi(nome, ott), m: midiDi(nome, ott, a) });
const TS = d => d === 1 ? "S" : d === 2 ? "T" : d === 3 ? "T+S" : d === 0 ? "0" : d;
/* gli 8 gradi dalla tonica, senza alterazioni (tranne quella della tonica) */
function gradi(nome, ott, a = "") { const i = NOMI.indexOf(nome); return Array.from({ length: 8 }, (_, k) => { const n = NOMI[(i + k) % 7]; return NOTA(n, ott + Math.floor((i + k) / 7), k % 7 === 0 ? a : ""); }); }
/* mette le alterazioni che servono per ottenere lo schema */
function conSchema(L, sch) { let m = L[0].m; return L.map((n, k) => { if (k) m += sch[k - 1]; const d = m - midiDi(n.nome, n.ott); return NOTA(n.nome, n.ott, { 0: "", 1: "#", "-1": "b", 2: "##", "-2": "bb" }[d]); }); }
const daGradi = (nome, ott, a, sch) => conSchema(gradi(nome, ott, a), sch);
const nomeS = n => `<b style="color:${coloreTesto(n.nome)}">${NA(n.nome, n.a)}</b>`;

/* la scala sul pentagramma: note, nomi, gradi (numeri romani) e distanze T / S fra una nota e l'altra.
   o: armatura (sigla VexFlow: le alterazioni non si scrivono più davanti alle note) · distanze · schema (per colorare giusto/sbagliato) · gradi · yb */
function scenaScala(L, o = {}) {
  const bassa = L.some(n => n.p < -2), r = R(25, 980, o.yb || (bassa ? 177 : 190), "violino"), yN = o.yb ? o.yb + 82 : bassa ? 280 : 272, x0 = o.armatura ? 222 : 185, dx = (935 - x0) / (L.length - 1), X = i => x0 + i * dx;
  let s = svgRigo(r) + vfRigo({ x0: r.x0, x1: r.x1, yb: r.yb, chiave: "violino", armatura: o.armatura, ev: [] });
  L.forEach((n, i) => {
    const est = o.semitoni && ((i && L[i].m - L[i - 1].m === 1) || (L[i + 1] && L[i + 1].m - L[i].m === 1));
    s += `<g class="nn vela" data-i="${i}" data-m="${n.m}" style="cursor:pointer"><rect class="colpo" x="${X(i) - dx / 2 + 2}" y="40" width="${dx - 4}" height="${yN - 20}"/>` + svgNotaA(r, X(i), n.p, o.armatura ? "" : n.a, {}) + svgEtichetta(X(i), yN, n.nome, n.a, "", "", 24) +
      (o.gradi !== false ? `<text class="grado${est ? " s" : ""}" x="${X(i)}" y="${yN + 118}">${ROM[i] || ""}</text>` : "") + `</g>`;
  });
  if (o.distanze !== false) for (let i = 0; i < L.length - 1; i++) {
    const d = Math.abs(L[i + 1].m - L[i].m), ok = !o.schema || o.schema[i] === d, xm = (X(i) + X(i + 1)) / 2, y = yN + 26;
    s += `<g class="dist vela ${d === 1 ? "se" : d === 2 ? "to" : "al"}${ok ? "" : " err"}" data-i="${i}"><path d="M${X(i) + 10} ${y} Q${xm} ${y + 34} ${X(i + 1) - 10} ${y}"/><circle cx="${xm}" cy="${y + 30}" r="19"/><text x="${xm}" y="${y + 38}"${d === 3 ? ' style="font-size:15px"' : ""}>${TS(d)}</text></g>`;
  }
  s += o.extra || "";
  q1(".scena").innerHTML = s; vfRiempi();
  qa(".nn").forEach(g => g.addEventListener("click", () => { if (o.tocca) o.tocca(+g.dataset.i, g); else { suona(+g.dataset.m, 0, 1); salta(g.querySelector(".vfr")); cart(nomeS(L[+g.dataset.i]) + (o.gradi !== false && ROM[+g.dataset.i] ? ` <span class="piccolo">· ${ROM[+g.dataset.i]} grado</span>` : ""), false); } }));
  return L;
}
/* fa sentire la scala (e, se giu, anche in discesa) */
function suonaScala(L, o = {}) {
  if (!o.insieme) fermaTutto(); const ms = o.ms || 480, da = o.da || 100, N = o.giu ? [...L.keys(), ...[...L.keys()].reverse().slice(1)] : [...L.keys()];
  N.forEach((i, k) => { suona(L[i].m, (da + k * ms) / 1000, ms / 1000 * (k === N.length - 1 ? 2.2 : 1.15)); dopo(da + k * ms, () => { const g = q1(`.nn[data-i="${i}"] .vfr`); if (g) salta(g); if (o.passo) o.passo(i, k); }); });
  return da + N.length * ms;
}
const DO_M = daGradi("do", 4, "", MAGG);

/* ---------- 1. Che cos'è una scala ---------- */
PASSI.push({
  cap: 0, breve: "Note in fila", titolo: "Che cos'è una scala",
  punti: [
    `La <b>scala</b> è una fila di note <b>vicine</b>, un gradino dopo l'altro, da una nota fino alla stessa nota più in alto (l'<b>ottava</b>). ${ASCOLTA("su", "▶ Sale")}`,
    `Se sale è <b>ascendente</b>, se scende è <b>discendente</b>. ${ASCOLTA("giu", "▶ Sale e scende")}`,
    "Ogni nota è un <b>grado</b> della scala e si scrive con un numero romano: dal <b>I</b> all'<b>VIII</b>.",
    "Il <b>I grado</b> è la <b>tonica</b>: dà il nome alla scala ed è la nota di «casa», dove la musica riposa."
  ],
  quaderno: "<p><b>Scala</b>: successione di note per <b>gradi congiunti</b> (vicini), ascendente o discendente, dalla tonica alla sua ottava. <b>Grado</b>: ogni nota della scala (I, II, III…). <b>Tonica</b>: il I grado.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); scenaScala(DO_M, { distanze: false, yb: 215 }); qa(".grado").forEach(g => { g.classList.add("vela"); g.setAttribute("y", 345); }); strumenti([{ t: "▶ Sale", fn: () => this.su() }, { t: "▶ Sale e scende", cls: "forte", fn: () => this.giu() }, { suggerimento: "Tocca una nota" }]); },
  su() { suonaScala(DO_M); }, giu() { suonaScala(DO_M, { giu: true }); },
  fase(f, anim) {
    fermaTutto(); qa(".grado").forEach(g => mostra(g, f >= 2)); cart(["Un gradino dopo l'altro, dal DO al DO", "Ascendente e discendente", "I <b>gradi</b> della scala", "Il <b>I grado</b> è la <b>tonica</b>"][f], anim);
    if (anim && f === 3) dopo(300, () => { salta(q1('.nn[data-i="0"] .vfr')); salta(q1('.nn[data-i="7"] .vfr')); }); ascoltaNelTesto(this);
  }
});

/* ---------- 2. Diatonica e cromatica ---------- */
PASSI.push({
  cap: 0, breve: "Diatonica e cromatica", titolo: "Scala diatonica e scala cromatica",
  punti: [
    `La scala di DO usa solo i tasti bianchi: <b>7 note</b> diverse, a distanza di <b>tono</b> (T) o <b>semitono</b> (S). È una scala <b>diatonica</b>. ${ASCOLTA("dia", "▶ Ascolta")}`,
    `Se suoniamo <b>tutti</b> i tasti, bianchi e neri, abbiamo <b>12 semitoni</b>: è la scala <b>cromatica</b>. ${ASCOLTA("cro", "▶ Ascolta")}`
  ],
  quaderno: "<p><b>Scala diatonica</b>: 7 note diverse, separate da 5 toni e 2 semitoni. <b>Scala cromatica</b>: 12 note, tutte a distanza di semitono.</p>",
  crea() { this.T = Tastiera(40, 130, 920, 260, 60, 72); svg(VB, svgTastiera(this.T)); tastiInterattivi(m => { fermaTutto(); lascia(); premi(m); suona(m); cart(nomeTastoHTML(m), false); }); strumenti([{ t: "▶ Diatonica", fn: () => this.dia() }, { t: "▶ Cromatica", fn: () => this.cro() }]); },
  dia() { this.fila([60, 62, 64, 65, 67, 69, 71, 72], "Diatonica: <b>7 note</b>, toni e semitoni"); },
  cro() { this.fila([60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72], "Cromatica: <b>12 semitoni</b>"); },
  fila(L, t) {
    fermaTutto(); lascia(); togliArchi(); cart(t, false);
    L.forEach((m, i) => dopo(i * 560, () => { lascia(); premi(m, true, NERI.has(m % 12) ? "#FDE047" : coloreTesto(NATURALE[m % 12])); suona(m, 0, .8); if (i) { const s = m - L[i - 1] === 1; arco(this.T, L[i - 1], m, s ? "S" : "T", s ? "rosa" + (L.length > 8 ? " piccolo-arco" : "") : "tono"); } }));
    dopo(L.length * 560 + 300, lascia);
  },
  fase(f, anim) {
    fermaTutto(); lascia(); togliArchi(); if (anim) { f ? this.cro() : this.dia(); }
    else { const L = f ? [...Array(13)].map((_, i) => 60 + i) : [60, 62, 64, 65, 67, 69, 71, 72]; L.forEach((m, i) => { if (i) { const s = m - L[i - 1] === 1; arco(this.T, L[i - 1], m, s ? "S" : "T", s ? "rosa" + (f ? " piccolo-arco" : "") : "tono"); } }); cart(["Diatonica: <b>7 note</b>, toni e semitoni", "Cromatica: <b>12 semitoni</b>"][f], false); }
    ascoltaNelTesto(this);
  }
});

/* ---------- 3. La scala maggiore ---------- */
PASSI.push({
  cap: 1, breve: "Lo schema", titolo: "La scala maggiore",
  punti: [
    `Guardiamo le distanze nella scala di DO: <b>T T S T T T S</b>. Questo è lo schema della <b>scala maggiore</b>. ${ASCOLTA("su", "▶ Ascolta")}`,
    "I <b>semitoni</b> sono solo due: fra il <b>III e il IV</b> grado e fra il <b>VII e l'VIII</b>. Tutti gli altri sono toni.",
    "Con questo schema si può costruire una scala maggiore <b>partendo da qualsiasi nota</b>: basta rispettare le distanze."
  ],
  quaderno: "<p><b>Scala maggiore</b>: T T S T T T S. I semitoni sono fra <b>III-IV</b> e <b>VII-VIII</b> grado.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); scenaScala(DO_M, { semitoni: true }); strumenti([{ t: "▶ Ascolta la scala", cls: "forte", fn: () => this.su() }, { suggerimento: "Dite: tono, tono, semitono, tono, tono, tono, semitono" }]); },
  su() { suonaScala(DO_M, { ms: 560, passo: i => { if (i) salta(q1(`.dist[data-i="${i - 1}"] circle`)); } }); },
  fase(f, anim) { fermaTutto(); qa(".dist.to").forEach(d => d.style.opacity = f === 1 ? .3 : 1); if (anim && f === 1) qa(".dist.se circle").forEach((c, i) => dopo(300 + i * 700, () => salta(c))); cart(["T T <b>S</b> T T T <b>S</b>", "Semitoni: <b>III-IV</b> e <b>VII-VIII</b>", "Lo schema vale da qualsiasi nota"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 4 e 5. Costruire da SOL e da FA ---------- */
function passoCostruisci(o) {
  return {
    cap: o.cap, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Ascolta", cls: "forte", fn: () => suonaScala(this.L) }, { t: "▶ Senza alterazione", fn: () => { this.disegna(0); suonaScala(this.L); } }, { t: "▶ Con l'alterazione", fn: () => { this.disegna(1); suonaScala(this.L); } }]); },
    disegna(k) {
      fermaTutto(); this.L = k ? daGradi(o.t, o.ott, "", o.sch) : gradi(o.t, o.ott);
      scenaScala(this.L, { schema: o.sch, armatura: k === 2 ? o.arm : null, extra: k === 0 ? "" : "" });
      cart(k === 0 ? o.cErr : k === 1 ? o.cOk : o.cArm, false);
    },
    asc(k) { this.disegna(+k); suonaScala(this.L); },
    fase(f, anim) { this.disegna(f); if (anim && f === 0) dopo(300, () => qa(".dist.err circle").forEach(salta)); if (anim && f === 1) dopo(300, () => salta(q1(`.nn[data-i="${o.gr}"] .vfr`))); ascoltaNelTesto(this); }
  };
}
PASSI.push(passoCostruisci({
  cap: 1, breve: "Da SOL: un diesis", titolo: "Costruire la scala di SOL maggiore", t: "sol", ott: 4, sch: MAGG, arm: "G", gr: 6,
  punti: [
    `Partiamo da SOL con le note naturali e misuriamo: T T S T T <b>S T</b>. Gli ultimi due sono <b>sbagliati</b> (in rosso). ${ASCOLTA("asc", "▶ Ascolta l'errore", "0")}`,
    `Fra MI e FA serve un tono, quindi il FA si <b>alza</b>: ${NA("fa", "#")}. Ora lo schema è giusto. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    "Il diesis serve sempre, quindi si scrive una volta sola <b>all'inizio</b>, dopo la chiave: è l'<b>armatura di chiave</b>. Vale per tutti i FA del brano."
  ],
  quaderno: `<p><b>Sol maggiore</b>: sol la si do re mi <b>fa${A("#")}</b> sol. <b>Armatura di chiave</b>: le alterazioni scritte dopo la chiave, che valgono per tutto il brano.</p>`,
  cErr: "Manca un tono fra MI e FA", cOk: `MI – ${NA("fa", "#")} = <b>tono</b>: ora è giusto`, cArm: `Armatura: un diesis, ${NA("fa", "#")}`
}));
PASSI.push(passoCostruisci({
  cap: 1, breve: "Da FA: un bemolle", titolo: "Costruire la scala di FA maggiore", t: "fa", ott: 4, sch: MAGG, arm: "F", gr: 3,
  punti: [
    `Partiamo da FA: T T <b>T S</b> T T S. Fra il III e il IV grado c'è un tono, ma serve un <b>semitono</b>. ${ASCOLTA("asc", "▶ Ascolta l'errore", "0")}`,
    `Il SI è troppo alto: si <b>abbassa</b> con un bemolle, ${NA("si", "b")}. Lo schema torna. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    "Anche il bemolle va nell'<b>armatura di chiave</b>. Perché non LA diesis? Perché ogni nome di nota si usa <b>una volta sola</b>: dopo il LA viene il SI."
  ],
  quaderno: `<p><b>Fa maggiore</b>: fa sol la <b>si${A("b")}</b> do re mi fa. In una scala ogni nome di nota si usa una volta sola (tranne la tonica, che torna all'ottava).</p>`,
  cErr: "Fra LA e SI c'è un tono: serve un semitono", cOk: `LA – ${NA("si", "b")} = <b>semitono</b>: ora è giusto`, cArm: `Armatura: un bemolle, ${NA("si", "b")}`
}));

/* ---------- 6. La scala minore ---------- */
const LA_m = daGradi("la", 3, "", MIN);
PASSI.push({
  cap: 2, breve: "Lo schema", titolo: "La scala minore naturale",
  punti: [
    `Suoniamo i tasti bianchi partendo dal <b>LA</b>. Le note sono le stesse di DO maggiore, ma il <b>colore</b> è diverso, più malinconico. ${ASCOLTA("su", "▶ Ascolta")}`,
    "Lo schema è cambiato: <b>T S T T S T T</b>. È la scala <b>minore naturale</b>.",
    "I <b>semitoni</b> ora sono fra il <b>II e il III</b> grado e fra il <b>V e il VI</b>."
  ],
  quaderno: "<p><b>Scala minore naturale</b>: T S T T S T T. I semitoni sono fra <b>II-III</b> e <b>V-VI</b> grado. Esempio: la si do re mi fa sol la.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); scenaScala(LA_m, { semitoni: true }); strumenti([{ t: "▶ La minore", cls: "forte", fn: () => this.su() }, { t: "▶ Do maggiore, per confronto", fn: () => { fermaTutto(); suonaSenza(DO_M); cart("Do maggiore <span class=\"piccolo\">· le stesse note, un altro punto di partenza</span>", false); } }]); },
  su() { suonaScala(LA_m, { ms: 560 }); cart("La minore naturale", false); },
  fase(f, anim) { fermaTutto(); qa(".dist.to").forEach(d => d.style.opacity = f === 2 ? .3 : 1); if (anim && f === 2) qa(".dist.se circle").forEach((c, i) => dopo(300 + i * 700, () => salta(c))); cart(["La minore: dal LA al LA", "T <b>S</b> T T <b>S</b> T T", "Semitoni: <b>II-III</b> e <b>V-VI</b>"][f], anim); ascoltaNelTesto(this); }
});
function suonaSenza(L, da = 0, ms = 420) { L.forEach((n, k) => suona(n.m, (da + k * ms) / 1000, ms / 1000 * (k === L.length - 1 ? 2.2 : 1.15))); return da + L.length * ms; }

/* ---------- 7. Maggiore e minore a confronto ---------- */
const DO_m = daGradi("do", 4, "", MIN);
PASSI.push({
  cap: 2, breve: "Il confronto", titolo: "Maggiore e minore a confronto",
  punti: [
    `Partiamo dalla <b>stessa nota</b>, il DO. ${ASCOLTA("asc", "▶ Do maggiore", "M")} ${ASCOLTA("asc", "▶ Do minore", "m")}`,
    `La nota che cambia tutto è il <b>III grado</b>: MI nella maggiore, ${NA("mi", "b")} nella minore. ${ASCOLTA("terze", "▶ DO-MI, DO-MI♭")}`,
    `Dalla tonica al III grado c'è una <b>terza maggiore</b> (2 toni) o una <b>terza minore</b> (1 tono e mezzo): da qui vengono i due nomi. Nella minore naturale si abbassano anche il VI e il VII.`
  ],
  quaderno: "<p>La differenza principale è il <b>III grado</b>: a una <b>terza maggiore</b> dalla tonica nella scala maggiore, a una <b>terza minore</b> nella scala minore.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: [["Do maggiore", "M"], ["Do minore", "m"]].map(([t, k]) => ({ t, fn: () => this.asc(k) })), id: "gMm" }, { t: "▶ Solo le terze", fn: () => this.terze() }]); },
  disegna(k) {
    fermaTutto(); this.k = k; scenaScala(k === "M" ? DO_M : DO_m, { semitoni: true }); document.querySelectorAll("#gMm .btn").forEach((b, i) => b.classList.toggle("on", (i === 0) === (k === "M")));
    cart(k === "M" ? "Do maggiore: suono <b>luminoso</b>" : "Do minore: suono più <b>scuro</b>", false);
  },
  asc(k) { this.disegna(k); suonaScala(k === "M" ? DO_M : DO_m); },
  terze() { fermaTutto(); this.disegna("M"); suona(60, .1, .7); suona(64, .7, 1); suona(60, 1.6, 1.3); suona(64, 1.6, 1.3); cart("DO – MI: <b>terza maggiore</b>", false); dopo(3200, () => { this.k = "m"; scenaScala(DO_m, { semitoni: true }); segna("gMm", document.querySelectorAll("#gMm .btn")[1]); suona(60, .1, .7); suona(63, .7, 1); suona(60, 1.6, 1.3); suona(63, 1.6, 1.3); cart(`DO – ${NA("mi", "b")}: <b>terza minore</b>`, false); }); },
  fase(f, anim) { this.disegna(f === 1 ? "m" : f === 2 ? "m" : "M"); if (f) { const g = q1('.nn[data-i="2"]'); if (anim) dopo(300, () => salta(g.querySelector(".vfr"))); cart(f === 1 ? `Il III grado: MI o ${NA("mi", "b")}` : "Terza maggiore o terza minore dalla tonica", anim); } ascoltaNelTesto(this); }
});

/* ---------- 8. Le relative ---------- */
const COPPIE = [["do", "la", null, "nessuna alterazione"], ["sol", "mi", "G", `1 diesis: fa${A("#")}`], ["re", "si", "D", `2 diesis: fa${A("#")}, do${A("#")}`], ["fa", "re", "F", `1 bemolle: si${A("b")}`], ["si", "sol", "Bb", `2 bemolli: si${A("b")}, mi${A("b")}`]];
PASSI.push({
  cap: 2, breve: "Le relative", titolo: "Due scale con le stesse note",
  punti: [
    "Do maggiore e la minore usano le <b>stesse note</b>, quindi hanno la <b>stessa armatura</b>. Si dicono <b>relative</b>.",
    "La relativa minore comincia sul <b>VI grado</b> della maggiore. Più in fretta: si scende di <b>1 tono e mezzo</b> dalla tonica (DO → SI → LA).",
    "Ogni maggiore ha la sua relativa minore. Tocca una coppia per ascoltarla."
  ],
  quaderno: `<p><b>Relativa minore</b>: ha la stessa armatura della maggiore e la tonica 1 tono e mezzo più in basso. Do–la · sol–mi · re–si · fa–re · si${A("b")}–sol.</p>`,
  crea() {
    let s = `<text class="notina" x="260" y="34">maggiore</text><text class="notina" x="480" y="34">relativa minore</text><text class="notina" x="800" y="34">armatura di chiave</text>`;
    COPPIE.forEach(([M, m, arm], i) => { const y = 42 + i * 72;
      s += `<g class="coppia" data-i="${i}" style="cursor:pointer"><rect class="tab-r" x="60" y="${y}" width="880" height="66" rx="12"/>` + svgEtichetta(260, y + 43, M, i === 4 ? "b" : "", "", "", 28) + `<path class="guida-l" d="M345 ${y + 33} H395 M385 ${y + 24} L395 ${y + 33} L385 ${y + 42}"/>` + svgEtichetta(480, y + 43, m, "", "", "", 28) + `<g class="arma" data-arm="${arm || ""}" transform="translate(705 ${y + 10})"></g></g>`; });
    svg(VB, s);
    // piccole armature disegnate con i segni del sito
    const POS = { "#": [8, 5, 9, 6], b: [4, 7, 3, 6] };
    qa(".arma").forEach(g => { const a = g.dataset.arm, n = { "": 0, G: 1, D: 2, F: 1, Bb: 2 }[a], t = a === "F" || a === "Bb" ? "b" : "#"; let x = ""; for (let j = 0; j < 5; j++) x += `<line x1="0" x2="190" y1="${j * 11.5}" y2="${j * 11.5}" stroke="#1F2937" stroke-width="1.6"/>`;
      x += `<path d="${GLIFI.treble}" transform="translate(6 34.5) scale(1.15)" fill="#111827"/>`; for (let j = 0; j < n; j++) x += `<path d="${GLIFI.alt[t]}" transform="translate(${52 + j * 17} ${46 - POS[t][j] * 5.75}) scale(1.15)" fill="#111827"/>`; g.innerHTML = x; });
    qa(".coppia").forEach(c => c.addEventListener("click", () => this.suona(+c.dataset.i))); strumenti([{ suggerimento: "Tocca una coppia: prima la maggiore, poi la minore" }]);
  },
  suona(i) {
    fermaTutto(); const [M, m, , d] = COPPIE[i], b = i === 4 ? "b" : "", A1 = daGradi(M, i === 4 ? 3 : 4, b, MAGG), A2 = daGradi(m, A1[0].m - 3 < 60 ? 3 : 4, "", MIN);
    const t1 = suonaSenza(A1, 100, 300) + 700; suonaSenza(A2, t1, 300); salta(q1(`.coppia[data-i="${i}"] .arma`).firstChild);
    cart(`${NA(M, b)} maggiore <span class="piccolo">· ${d}</span>`, false); dopo(t1, () => cart(`${NA(m)} minore <span class="piccolo">· ${d}</span>`, false));
  },
  fase(f, anim) { fermaTutto(); qa(".coppia").forEach((c, i) => { c.style.opacity = f < 2 && i ? .25 : 1; }); cart(["Do maggiore e la minore: <b>relative</b>", "DO → SI → LA: 1 tono e mezzo sotto", "Tocca una coppia"][f], anim); }
});

/* ---------- 9. Armonica e melodica ---------- */
const LA_ARM = daGradi("la", 3, "", ARM), LA_MEL = daGradi("la", 3, "", MEL), LA_GIU = [...LA_m].reverse();
PASSI.push({
  cap: 2, breve: "Armonica e melodica", titolo: "Tre tipi di scala minore",
  punti: [
    `<b>Naturale</b>: la conosciamo già. Fra VII e VIII c'è un <b>tono</b>, e la fine sembra poco decisa. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `<b>Armonica</b>: si alza il <b>VII</b> grado (${NA("sol", "#")}), così il VII «tira» verso la tonica. Fra VI e VII nasce un salto di 1 tono e mezzo, che ricorda le melodie mediorientali. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    `<b>Melodica</b>: salendo si alzano il <b>VI</b> e il <b>VII</b> (${NA("fa", "#")}, ${NA("sol", "#")}); scendendo si torna alla <b>naturale</b>. ${ASCOLTA("asc", "▶ Ascolta", "2")}`
  ],
  quaderno: "<p>Minore <b>naturale</b>: nessun cambiamento. <b>Armonica</b>: VII grado alzato di un semitono. <b>Melodica</b>: VI e VII alzati in salita, naturale in discesa.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ["naturale", "armonica", "melodica"].map((t, i) => ({ t, fn: () => this.asc(i) })), id: "gTre" }]); },
  disegna(k) { fermaTutto(); scenaScala([LA_m, LA_ARM, LA_MEL][k], { semitoni: true }); document.querySelectorAll("#gTre .btn").forEach((b, i) => b.classList.toggle("on", i === k)); cart(["Minore <b>naturale</b>", `Minore <b>armonica</b>: ${NA("sol", "#")}`, "Minore <b>melodica</b>: in salita"][k], false); },
  asc(k) {
    k = +k; this.disegna(k); const L = [LA_m, LA_ARM, LA_MEL][k], t = suonaScala(L);
    if (k === 2) dopo(t + 400, () => { scenaScala(LA_GIU, { gradi: false }); cart("In discesa: <b>naturale</b>", false); suonaScala(LA_GIU, { insieme: true }); });
  },
  fase(f, anim) { this.disegna(f); ascoltaNelTesto(this); }
});

/* ---------- 10. Costruisci tu ---------- */
const TON_M = [["do", 4, ""], ["sol", 4, ""], ["re", 4, ""], ["fa", 4, ""], ["si", 3, "b"]], TON_m = [["la", 3, ""], ["mi", 4, ""], ["si", 3, ""], ["re", 4, ""], ["sol", 4, ""]];
PASSI.push({
  cap: 3, breve: "Costruisci tu", titolo: "Costruisci tu la scala",
  punti: [
    "Scegli la scala. Vedi le note naturali e le distanze: quelle <b>rosse</b> non rispettano lo schema.",
    "<b>Tocca una nota</b> per alterarla: una volta diesis, due volte bemolle, tre volte torna naturale. Quando tutte le distanze sono giuste, la scala è fatta!"
  ],
  quaderno: "<p>Costruisci sul quaderno: re maggiore, si♭ maggiore, mi minore, re minore. Sotto le note scrivi T e S.</p>",
  crea() {
    this.modo = this.modo || "M"; this.i = this.i === undefined ? 1 : this.i; svg(VB, `<g class="scena"></g>`); this.tasti(); this.nuova();
  },
  tasti() {
    const L = this.modo === "M" ? TON_M : TON_m;
    strumenti([{ gruppo: [["maggiore", "M"], ["minore", "m"]].map(([t, k]) => ({ t, cls: k === this.modo ? "on" : "", fn: () => { this.modo = k; this.tasti(); this.nuova(); } })), id: "gModo" },
      { gruppo: L.map(([n, , a], i) => ({ t: NA(n, a), cls: i === this.i ? "on" : "", fn: el => { segna("gTon", el); this.i = i; this.nuova(); } })), id: "gTon" }, { t: "↺", title: "Ricomincia", fn: () => this.nuova() }, { t: "▶ Ascolta", cls: "forte", fn: () => suonaScala(this.L) }]);
  },
  nuova() { const [n, o, a] = (this.modo === "M" ? TON_M : TON_m)[this.i]; this.L = gradi(n, o, a); this.disegna(); },
  disegna() {
    fermaTutto(); const sch = this.modo === "M" ? MAGG : MIN, giusta = this.L.every((n, i) => !i || n.m - this.L[i - 1].m === sch[i - 1]), nome = `${NA(this.L[0].nome, this.L[0].a)} ${this.modo === "M" ? "maggiore" : "minore"}`;
    scenaScala(this.L, { schema: sch, tocca: (i) => this.altera(i), extra: `<text class="notina" x="560" y="30">schema: ${sch.map(TS).join("  ")}</text>` });
    this.fatta = giusta; const err = this.L.filter((n, i) => i && n.m - this.L[i - 1].m !== sch[i - 1]).length;
    cart(giusta ? `<b>${nome}: giusta!</b>` : `${nome} <span class="piccolo">· ${err === 1 ? "1 distanza sbagliata" : err + " distanze sbagliate"}</span>`, false);
  },
  altera(i) {
    const n = this.L[i]; if (i === 0 || i === 7) { suona(n.m); cart("La tonica non si tocca: dà il nome alla scala", false); return; }
    this.L[i] = NOTA(n.nome, n.ott, { "": "#", "#": "b", b: "" }[n.a]); this.disegna(); suona(this.L[i].m, 0, .7); if (this.fatta) dopo(700, () => suonaScala(this.L, { insieme: true }));
  },
  fase(f) { fermaTutto(); }
});

/* ---------- 11. Maggiore o minore? ---------- */
PASSI.push(passoQuiz({
  cap: 3, breve: "Maggiore o minore?", titolo: "Maggiore o minore? A orecchio",
  punti: ["Ascolta la scala. È <b>maggiore</b> o <b>minore naturale</b>?", "Un trucco: fermati sulle prime <b>tre note</b>. Il III grado ti dice tutto."],
  opzioni: [["maggiore", "M"], ["minore", "m"]], domanda: "Maggiore o minore?", subito: true, zitto: true,
  nuova: q => { q.k = caso(["M", "m"]); const T = { M: [["do", 4, ""], ["re", 4, ""], ["fa", 4, ""], ["sol", 4, ""], ["la", 3, ""]], m: [["do", 4, ""], ["re", 4, ""], ["mi", 4, ""], ["sol", 4, ""], ["la", 3, ""]] }[q.k], i = Math.floor(Math.random() * 5); q.L = daGradi(...T[i], q.k === "M" ? MAGG : MIN); q.chiave = q.k + i; return q.k; },
  disegna(q, risolta) {
    if (risolta) { scenaScala(q.L, { semitoni: true }); return; }
    q1(".scena").innerHTML = `<text x="500" y="200" text-anchor="middle" font-size="120">👂</text><text class="titoletto" x="500" y="290">Premi «Ascolta»</text>`;
    document.querySelectorAll("#tre-note").forEach(x => x.remove()); const b = bottone({ t: "▶ Solo le prime tre", id: "tre-note", fn: () => { fermaTutto(); suonaSenza(q.L.slice(0, 3), 100, 520); } }); STRUM.appendChild(b);
  },
  ascolta: q => { fermaTutto(); q.risolta ? suonaScala(q.L) : suonaSenza(q.L, 100, 430); },
  giusto: q => `${NA(q.L[0].nome, q.L[0].a)} ${q.k === "M" ? "maggiore: terza maggiore" : "minore: terza minore"} dalla tonica`,
  sbagliato: () => "Riascolta solo le <b>prime tre note</b>: la terza è luminosa o scura?"
}));

/* ---------- 12. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Scala, grado, tonica", "successione di note per gradi congiunti (vicini) fino all'ottava. Ogni nota è un grado (I, II, III…); il I grado è la tonica."],
  [2, "Diatonica e cromatica", "diatonica: 7 note, 5 toni e 2 semitoni. Cromatica: 12 note, tutte a distanza di semitono."],
  [3, "Scala maggiore", "T T S T T T S. Semitoni fra III-IV e VII-VIII."],
  [6, "Scala minore naturale", "T S T T S T T. Semitoni fra II-III e V-VI."],
  [4, "Armatura di chiave", "le alterazioni scritte dopo la chiave: valgono per tutto il brano."],
  [7, "Maggiore o minore", "lo decide il III grado: a una terza maggiore o a una terza minore dalla tonica."],
  [8, "Relativa minore", "stessa armatura della maggiore, tonica 1 tono e mezzo più in basso (do maggiore – la minore)."],
  [9, "Armonica e melodica", "armonica: VII alzato. Melodica: VI e VII alzati in salita, naturale in discesa."]
], [["ascolta-scala.html", "👂 Ascolta la scala"], ["identifica-tonalita.html", "🎯 Identifica la tonalità"], ["alterazioni.html", "📖 Le alterazioni"]]));

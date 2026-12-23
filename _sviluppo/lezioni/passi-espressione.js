/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Perché", colore: "var(--c0)" },
  { nome: "Dinamica", colore: "#F472B6" },
  { nome: "Andamento", colore: "var(--c1)" },
  { nome: "Articolazione", colore: "#FB923C" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const DIN = [["pp", "pianissimo", .1], ["p", "piano", .2], ["mp", "mezzopiano", .36], ["mf", "mezzoforte", .58], ["f", "forte", .85], ["ff", "fortissimo", 1.2]];
const ANDA = [["Largo", 46, "molto lento, ampio"], ["Adagio", 60, "lento"], ["Andante", 84, "come camminare"], ["Moderato", 108, "né lento né veloce"], ["Allegro", 132, "veloce, vivace"], ["Presto", 184, "molto veloce"]];
const GIOIA2 = "q:e4 q:e4 q:f4 q:g4 q:g4 q:f4 q:e4 q:d4", ALTRA = "q:c4 q:d4 q:e4 q:f4 q:g4 q:e4 h:c4";
/* suona la scena: vol = numero o [inizio, fine]; bpm = numero o [inizio, fine]; art = "leg", "stac", "ten"; forti = indici delle note accentate; ferma = indice della nota con la corona */
function suonaEsp(B, o = {}) {
  fermaTutto(); const N = B.ev.length, V = Array.isArray(o.vol) ? o.vol : [o.vol || .5, o.vol || .5], T = Array.isArray(o.bpm) ? o.bpm : [o.bpm || 92, o.bpm || 92]; let q = .25;
  B.ev.forEach((e, i) => {
    const f = N > 1 ? i / (N - 1) : 0, bpm = T[0] + (T[1] - T[0]) * f, v = V[0] * Math.pow(V[1] / V[0], f), d = e.d * 60 / bpm, lun = o.ferma === i ? d * 2.6 : d, dn = o.art === "stac" ? Math.min(.16, d * .35) : o.art === "leg" ? lun + .07 : lun * .9, qq = q;
    if (!e.pausa) { suonaTenuto(e.midi || nota("violino", e.p).midi, qq, dn, (o.forti || []).includes(i) ? v * 2 : v); if (o.colpi) colpoLivello(i % 4 ? "d" : "F", qq); }
    dopo(qq * 1000, () => { salta(q1(`.scena .ev[data-i="${i}"]`)); if (o.nota) o.nota(i); }); q += lun;
  });
  if (o.fine) dopo(q * 1000 + 300, o.fine); return q;
}
const brano = (P, ev, o = {}) => scena(P, typeof ev === "string" ? MEL(ev) : ev, Object.assign({ r: RIGO_LARGO(190), x0: 205, x1: 980, tempo: "4/4", m: 4, file: [], senzaFine: true }, o));
const sotto = s => q1(".scena").insertAdjacentHTML("beforeend", s);
const forcina = (x0, x1, y, cresce) => cresce ? `<path class="forcina" d="M${x1} ${y - 18} L${x0} ${y} L${x1} ${y + 18}"/>` : `<path class="forcina" d="M${x0} ${y - 18} L${x1} ${y} L${x0} ${y + 18}"/>`;

/* ---------- 1. Le stesse note, un altro carattere ---------- */
const MODI = [["Dolce", { vol: .2, bpm: 66, art: "leg" }, "p", "Adagio", "piano, lento, legato"], ["Allegro e deciso", { vol: .95, bpm: 138, art: "stac" }, "f", "Allegro", "forte, veloce, staccato"]];
PASSI.push({
  cap: 0, breve: "Stesse note", titolo: "Le stesse note, un altro carattere",
  punti: [
    `Le note dicono <b>che cosa</b> suonare. Ma <b>come</b>? Ascolta questa melodia. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `Ora le <b>stesse identiche note</b>, suonate in un altro modo. ${ASCOLTA("asc", "▶ Ascolta", "1")} Che cosa è cambiato?`,
    "Tre cose: l'<b>intensità</b> (la dinamica), la <b>velocità</b> (l'andamento) e il modo di <b>attaccare</b> le note (l'articolazione). Sono i <b>segni di espressione</b>."
  ],
  quaderno: "<p><b>Segni di espressione</b>: indicano <b>come</b> suonare le note. Riguardano la <b>dinamica</b> (piano o forte), l'<b>andamento</b> (lento o veloce) e l'<b>articolazione</b> (legato o staccato).</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti(MODI.map((m, i) => ({ t: "▶ " + m[0], cls: i ? "" : "forte", fn: () => this.asc(i) }))); },
  disegna(i, scritte) { fermaTutto(); const m = MODI[i]; const ev = MEL(GIOIA2); if (i) ev.forEach(e => e.art = ["a."]); brano(this, ev, { curve: i ? [] : [[0, 3], [4, 7]] }); if (scritte !== false) sotto(`<text class="and" x="118" y="46">${m[3]}</text><text class="din" x="${this.B.x(0) + 20}" y="318">${m[2]}</text>`); cart(`<b>${m[0]}</b> <span class="piccolo">· ${m[4]}</span>`, false); },
  asc(i) { this.disegna(+i); suonaEsp(this.B, MODI[+i][1]); },
  fase(f, anim) { this.disegna(f ? 1 : 0); if (f === 2) cart("Dinamica · andamento · articolazione", anim); ascoltaNelTesto(this); }
});

/* ---------- 2. La dinamica ---------- */
PASSI.push({
  cap: 1, breve: "Piano e forte", titolo: "La dinamica: piano e forte",
  punti: [
    "La <b>dinamica</b> dice quanto forte si suona. I segni sono lettere, e le parole sono <b>italiane</b> in tutto il mondo: <b>p</b> = piano, <b>f</b> = forte.",
    "<b>m</b> vuol dire «mezzo»: <b>mp</b> mezzopiano, <b>mf</b> mezzoforte. Raddoppiando la lettera si va all'estremo: <b>pp</b> pianissimo, <b>ff</b> fortissimo.",
    "Tocca i segni dal più debole al più forte e ascolta la stessa melodia."
  ],
  quaderno: "<p><b>Dinamica</b>: l'intensità del suono. <b>pp</b> pianissimo · <b>p</b> piano · <b>mp</b> mezzopiano · <b>mf</b> mezzoforte · <b>f</b> forte · <b>ff</b> fortissimo.</p>",
  crea() {
    svg(VB, `<g class="scena"></g>` + DIN.map(([s, n], i) => { const x = 22 + i * 161, h = 34 + i * 22; return `<g class="tasto-p vela" data-i="${i}"><rect x="${x}" y="300" width="151" height="108" rx="14"/><text class="din" x="${x + 75}" y="354">${s}</text><text class="pic" x="${x + 75}" y="390">${n}</text></g>`; }).join(""));
    brano(this, GIOIA2, { r: RIGO_LARGO(177) }); qa(".tasto-p").forEach(g => g.addEventListener("click", () => this.asc(+g.dataset.i))); strumenti([{ t: "▶ Dal pp al ff", cls: "forte", fn: () => this.tutti() }, { suggerimento: "Tocca un segno" }]);
  },
  segno(i) { qa(".tasto-p").forEach((g, k) => g.classList.toggle("on", k === i)); cart(`<b>${DIN[i][0]}</b> = ${DIN[i][1]}`, false); },
  asc(i) { fermaTutto(); this.segno(i); suonaEsp(this.B, { vol: DIN[i][2], bpm: 112 }); },
  tutti() { fermaTutto(); DIN.forEach((d, i) => { [67, 72].forEach((m, k) => suonaTenuto(m, .2 + i * 1.3 + k * .55, .55, d[2])); dopo(200 + i * 1300, () => this.segno(i)); }); },
  fase(f, anim) { fermaTutto(); const V = [[1, 4], [0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5]][f]; qa(".tasto-p").forEach((g, i) => { mostra(g, V.includes(i)); g.classList.remove("on"); }); cart(["<b>p</b> = piano · <b>f</b> = forte", "Sei gradini, dal pianissimo al fortissimo", "Tocca un segno e ascolta"][f], anim); }
});

/* ---------- 3. Crescendo e diminuendo ---------- */
PASSI.push({
  cap: 1, breve: "Crescendo", titolo: "Crescendo e diminuendo",
  punti: [
    `Il suono può cambiare <b>a poco a poco</b>. Se diventa più forte è un <b>crescendo</b>: si scrive con una forcina che si <b>apre</b>. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `Se diventa più piano è un <b>diminuendo</b> (o decrescendo): la forcina si <b>chiude</b>. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    `Spesso vanno in coppia, come un'onda. A volte si scrivono con le parole: <b>cresc.</b> e <b>dim.</b> ${ASCOLTA("asc", "▶ Ascolta", "2")}`
  ],
  quaderno: `<p><b>Crescendo</b> (cresc.): sempre più forte, forcina che si apre &lt;. <b>Diminuendo</b> (dim.): sempre più piano, forcina che si chiude &gt;.</p>`,
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ["crescendo", "diminuendo", "tutti e due"].map((t, i) => ({ t, fn: () => this.asc(i) })), id: "gCr" }]); },
  disegna(i) {
    fermaTutto(); this.i = i; brano(this, GIOIA2); const B = this.B, a = B.x(0) + 18, z = B.x(7) + 18, m = (a + z) / 2;
    sotto(i === 0 ? `<text class="din" x="${a}" y="318">p</text>${forcina(a + 45, z - 45, 304, true)}<text class="din" x="${z}" y="318">f</text>` : i === 1 ? `<text class="din" x="${a}" y="318">f</text>${forcina(a + 45, z - 45, 304, false)}<text class="din" x="${z}" y="318">p</text>` : `<text class="din" x="${a}" y="318">p</text>${forcina(a + 45, m - 40, 304, true)}<text class="din" x="${m}" y="318">f</text>${forcina(m + 40, z - 45, 304, false)}<text class="din" x="${z}" y="318">p</text>`);
    document.querySelectorAll("#gCr .btn").forEach((b, k) => b.classList.toggle("on", k === i)); cart(["<b>Crescendo</b>: sempre più forte", "<b>Diminuendo</b>: sempre più piano", "Crescendo e diminuendo"][i], false);
  },
  asc(i) { i = +i; this.disegna(i); if (i < 2) suonaEsp(this.B, { vol: i ? [1, .12] : [.12, 1], bpm: 88, art: "leg" }); else { const v = [.12, .25, .5, 1, 1, .5, .25, .12]; this.B.ev.forEach((e, k) => { const q = .25 + k * 60 / 88; suonaTenuto(nota("violino", e.p).midi, q, .75, v[k]); dopo(q * 1000, () => salta(q1(`.scena .ev[data-i="${k}"]`))); }); } },
  fase(f) { this.disegna(f); ascoltaNelTesto(this); }
});

/* ---------- 4. L'andamento ---------- */
PASSI.push({
  cap: 2, breve: "Lento e veloce", titolo: "L'andamento: lento e veloce",
  punti: [
    "L'<b>andamento</b> dice a che velocità va la pulsazione. Si scrive all'inizio, sopra il pentagramma, con parole <b>italiane</b>: <b>Adagio</b>, <b>Andante</b>, <b>Allegro</b>…",
    "Tocca un andamento: le note sono sempre le stesse, cambia la velocità. <b>Andante</b> vuol dire proprio «che cammina».",
    `Per essere precisi si usa il <b>metronomo</b>: ${miniFig("q")} = 60 vuol dire 60 pulsazioni in un minuto, una al secondo. Si dice <b>bpm</b>, battiti per minuto.`
  ],
  quaderno: "<p><b>Andamento</b>: la velocità della pulsazione. Dal più lento: <b>Largo, Adagio, Andante, Moderato, Allegro, Presto</b>. Si misura con il <b>metronomo</b>, in battiti al minuto (<b>bpm</b>).</p>",
  crea() {
    svg(VB, `<g class="scena"></g>` + ANDA.map(([n, b, t], i) => { const x = 22 + i * 161; return `<g class="tasto-p" data-i="${i}"><rect x="${x}" y="298" width="151" height="110" rx="14"/><text x="${x + 75}" y="332" style="font-size:24px">${n}</text><text class="pic" x="${x + 75}" y="360" style="font-size:15px">${t.split(",")[0]}</text><text class="pic bpm vela" x="${x + 75}" y="390" style="font-weight:800;fill:#6D28D9">${b} bpm</text></g>`; }).join(""));
    brano(this, GIOIA2, { r: RIGO_LARGO(184) }); sotto(`<text class="and nomeA" x="118" y="40"></text>`); qa(".tasto-p").forEach(g => g.addEventListener("click", () => this.asc(+g.dataset.i))); strumenti([{ suggerimento: "Tocca un andamento e batti il tempo con la mano" }]);
  },
  segno(i) { qa(".tasto-p").forEach((g, k) => g.classList.toggle("on", k === i)); q1(".nomeA").textContent = i < 0 ? "" : ANDA[i][0]; if (i >= 0) cart(`<b>${ANDA[i][0]}</b> <span class="piccolo">· ${ANDA[i][2]} · ${ANDA[i][1]} bpm</span>`, false); },
  asc(i) { fermaTutto(); this.segno(i); suonaEsp(this.B, { vol: .5, bpm: ANDA[i][1], colpi: true }); },
  fase(f, anim) { fermaTutto(); this.segno(f ? 2 : -1); qa(".bpm").forEach(b => mostra(b, f === 2)); if (f !== 1) cart(["Dal più lento al più veloce", "", "Il metronomo conta i <b>bpm</b>"][f], anim); }
});

/* ---------- 5. Rallentando e accelerando ---------- */
PASSI.push({
  cap: 2, breve: "Rallentando", titolo: "Rallentando, accelerando, corona",
  punti: [
    `Anche la velocità può cambiare a poco a poco. <b>Rallentando</b> (rall.): sempre più lento, spesso alla fine di un brano. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `<b>Accelerando</b> (accel.): sempre più veloce. Con <b>a tempo</b> si torna alla velocità di prima. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    `La <b>corona</b> (o punto coronato) è un archetto con un punto: la nota si <b>ferma</b> e dura quanto vuole chi suona o dirige. ${ASCOLTA("asc", "▶ Ascolta", "2")}`
  ],
  quaderno: "<p><b>Rallentando</b> (rall.): sempre più lento. <b>Accelerando</b> (accel.): sempre più veloce. <b>A tempo</b>: si torna alla velocità di prima. <b>Corona</b>: la nota si prolunga a piacere.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ["rallentando", "accelerando", "corona"].map((t, i) => ({ t, fn: () => this.asc(i) })), id: "gRa" }]); },
  disegna(i) { fermaTutto(); const ev = MEL(ALTRA); if (i === 2) ev[4].art = ["a@a"]; brano(this, ev, { senzaFine: i === 1, r: RIGO_LARGO(i === 2 ? 225 : 190) }); const x = this.B.x(i === 1 ? 0 : 2); if (i < 2) sotto(`<text class="seg-t" x="${x}" y="312" style="font-size:36px">${["rall.", "accel."][i]}</text><path class="guida-l" d="M${x + (i ? 110 : 80)} 302 H960" stroke-dasharray="14 12"/>`); document.querySelectorAll("#gRa .btn").forEach((b, k) => b.classList.toggle("on", k === i)); cart(["<b>Rallentando</b>: sempre più lento", "<b>Accelerando</b>: sempre più veloce", "<b>Corona</b>: ci si ferma sul SOL"][i], false); },
  asc(i) { i = +i; this.disegna(i); suonaEsp(this.B, i === 2 ? { vol: .5, bpm: 100, ferma: 4 } : { vol: .5, bpm: i ? [70, 190] : [120, 42] }); },
  fase(f) { this.disegna(f); ascoltaNelTesto(this); }
});

/* ---------- 6. L'articolazione ---------- */
const ARTI = [["legato", "leg", "le note sono unite, senza stacchi"], ["staccato", "stac", "note corte e separate, come gocce"], ["accento", "acc", "la nota si attacca con più forza"]];
PASSI.push({
  cap: 3, breve: "Legato, staccato", titolo: "Legato, staccato, accento",
  punti: [
    `<b>Legato</b>: le note scorrono <b>unite</b>. Il segno è un arco, la legatura di portamento. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `<b>Staccato</b>: note <b>corte</b> e separate, come gocce. Il segno è un <b>puntino</b> sopra o sotto la nota. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    `<b>Accento</b> (&gt;): la nota va suonata con più <b>forza</b>. ${ASCOLTA("asc", "▶ Ascolta", "2")}`,
    "Attenzione! Il puntino <b>sopra o sotto</b> è lo staccato; <b>a destra</b> è il punto di valore, che allunga."
  ],
  quaderno: "<p><b>Legato</b>: note unite (arco). <b>Staccato</b>: note corte e separate (puntino sopra o sotto). <b>Accento</b> (&gt;): nota più forte. Il puntino <b>a destra</b> invece è il punto di valore.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ARTI.map(([t], i) => ({ t, fn: () => this.asc(i) })), id: "gAr" }]); },
  disegna(i) { fermaTutto(); this.i = i; const ev = MEL(GIOIA2); if (i === 1) ev.forEach(e => e.art = ["a."]); if (i === 2) [0, 4].forEach(k => ev[k].art = ["a>"]); brano(this, ev, { curve: i ? [] : [[0, 3], [4, 7]] }); document.querySelectorAll("#gAr .btn").forEach((b, k) => b.classList.toggle("on", k === i)); cart(`<b>${ARTI[i][0]}</b> <span class="piccolo">· ${ARTI[i][2]}</span>`, false); },
  asc(i) { i = +i; this.disegna(i); suonaEsp(this.B, { vol: i === 2 ? .4 : .55, bpm: 100, art: ["leg", "stac", "ten"][i], forti: i === 2 ? [0, 4] : [] }); },
  fase(f, anim) {
    if (f < 3) this.disegna(f); else { fermaTutto(); scena(this, EV([["q", 3, { art: ["a."] }], "qr", ["q.", 3], "8r"]), { r: RIGO(190), x0: 250, x1: 930, tempo: "4/4", m: 4, file: [], senzaFine: true }); sotto(`<text class="titoletto" x="${this.B.x(0) + 20}" y="318">staccato</text><text class="notina" x="${this.B.x(0) + 20}" y="346">più corta</text><text class="titoletto" x="${this.B.x(2) + 24}" y="318">punto di valore</text><text class="notina" x="${this.B.x(2) + 24}" y="346">più lunga</text>`); document.querySelectorAll("#gAr .btn").forEach(b => b.classList.remove("on")); cart("Due puntini, due significati", anim); } ascoltaNelTesto(this);
  }
});

/* ---------- 7. Dirigi tu ---------- */
PASSI.push({
  cap: 4, breve: "Dirigi tu", titolo: "Dirigi tu",
  punti: ["Scegli dinamica, andamento e articolazione, poi ascolta. Quale carattere viene fuori?", "Provate a immaginare una scena di un film per ogni combinazione: un inseguimento, una ninna nanna, un esercito in marcia…"],
  quaderno: "<p>Inventa due combinazioni per la stessa melodia e scrivi quale scena di un film accompagnerebbero.</p>",
  G: [["d", [["p", .2], ["mf", .5], ["f", .95], ["cresc.", [.12, 1]], ["dim.", [1, .12]]]], ["a", [["Adagio", 60], ["Andante", 84], ["Allegro", 132], ["Presto", 184]]], ["r", [["legato", "leg"], ["staccato", "stac"], ["accenti", "acc"]]]],
  crea() {
    this.s = this.s || { d: 1, a: 1, r: 0 }; const NG = ["dinamica", "andamento", "articolazione"];
    svg(VB, `<g class="scena"></g>` + this.G.map(([k, L], j) => { const y = 252 + j * 55; return `<text class="notina sx" x="24" y="${y + 32}">${NG[j]}</text>` + L.map(([t], i) => `<g class="tasto-p" data-k="${k}" data-i="${i}"><rect x="${190 + i * 158}" y="${y}" width="148" height="47" rx="11"/><text x="${264 + i * 158}" y="${y + 31}">${t}</text></g>`).join(""); }).join(""));
    qa(".tasto-p").forEach(g => g.addEventListener("click", () => { fermaTutto(); this.s[g.dataset.k] = +g.dataset.i; this.disegna(); })); strumenti([{ t: "▶ Ascolta", cls: "forte", fn: () => this.asc() }, { t: "🎲 A caso", fn: () => { this.s = { d: Math.floor(Math.random() * 5), a: Math.floor(Math.random() * 4), r: Math.floor(Math.random() * 3) }; this.disegna(); this.asc(); } }]); this.disegna();
  },
  v(k) { return this.G.find(g => g[0] === k)[1][this.s[k]]; },
  disegna() { const ev = MEL(GIOIA2), r = this.v("r")[1]; if (r === "stac") ev.forEach(e => e.art = ["a."]); if (r === "acc") [0, 4].forEach(k => ev[k].art = ["a>"]); brano(this, ev, { r: RIGO_LARGO(178), curve: r === "leg" ? [[0, 3], [4, 7]] : [] }); sotto(`<text class="and" x="118" y="35">${this.v("a")[0]}</text>`); qa(".tasto-p").forEach(g => g.classList.toggle("on", this.s[g.dataset.k] === +g.dataset.i)); cart(`<b>${this.v("d")[0]}</b> · <b>${this.v("a")[0]}</b> · <b>${this.v("r")[0]}</b>`, false); },
  asc() { const r = this.v("r")[1]; suonaEsp(this.B, { vol: r === "acc" ? [].concat(this.v("d")[1]).map(x => x * .6) : this.v("d")[1], bpm: this.v("a")[1], art: r === "acc" ? "ten" : r, forti: r === "acc" ? [0, 4] : [] }); },
  fase() { fermaTutto(); }
});

/* ---------- 8-10. Domande a orecchio ---------- */
const ORECCHIO = `<text x="500" y="200" text-anchor="middle" font-size="120">👂</text><text class="titoletto" x="500" y="290">Premi «Ascolta»</text>`;
function quizEsp(o) {
  return passoQuiz(Object.assign({ cap: 4, subito: true, zitto: true,
    disegna(q, risolta) { brano(q, q.mel, Object.assign({}, risolta ? o.come(q) : {})); if (!risolta) { q1(".scena").style.display = "none"; if (!q1(".orec")) q1("svg").insertAdjacentHTML("beforeend", `<g class="orec">${ORECCHIO}</g>`); } else { q1(".scena").style.display = ""; const x = q1(".orec"); if (x) x.remove(); if (o.segni) sotto(o.segni(q)); } },
    ascolta: q => suonaEsp(q.B, o.par(q)) }, o));
}
const MELQ = [GIOIA2, ALTRA, "q:g4 q:e4 q:g4 q:e4 q:f4 q:d4 h:c4"];
PASSI.push(quizEsp({
  breve: "Che dinamica?", titolo: "Che dinamica senti?",
  punti: ["Ascolta: il suono è <b>piano</b>, <b>forte</b>, <b>cresce</b> o <b>diminuisce</b>?", "Se la prima e l'ultima nota hanno la stessa forza, non c'è né crescendo né diminuendo."],
  opzioni: [["piano", "p"], ["forte", "f"], ["crescendo", "c"], ["diminuendo", "d"]], domanda: "Che dinamica è?",
  nuova: q => { q.k = caso(["p", "f", "c", "d"]); q.mel = caso(MELQ); q.chiave = q.k + q.mel; return q.k; }, come: () => ({}),
  par: q => ({ vol: { p: .13, f: 1, c: [.1, 1.1], d: [1.1, .1] }[q.k], bpm: 100 }),
  segni: q => { const B = q.B, a = B.x(0) + 18, z = 940; return q.k === "p" || q.k === "f" ? `<text class="din" x="${a}" y="318">${q.k}</text>` : forcina(a, z, 304, q.k === "c"); },
  giusto: q => ({ p: "<b>p</b>, piano dall'inizio alla fine", f: "<b>f</b>, forte dall'inizio alla fine", c: "parte piano e arriva forte", d: "parte forte e arriva piano" }[q.k]), sbagliato: () => "Confronta la <b>prima</b> e l'<b>ultima</b> nota"
}));
PASSI.push(quizEsp({
  breve: "Legato o staccato?", titolo: "Legato o staccato?",
  punti: ["Le note sono <b>unite</b> o <b>separate</b>? Ascolta gli spazi fra una nota e l'altra."],
  opzioni: [["legato", "leg"], ["staccato", "stac"]], domanda: "Legato o staccato?",
  nuova: q => { q.k = caso(["leg", "stac"]); q.m = caso(MELQ); q.bpm = caso([76, 96, 120]); q.mel = MEL(q.m).map(e => Object.assign(e, q.k === "stac" ? { art: ["a."] } : {})); q.chiave = q.k + q.m; return q.k; },
  come: q => ({ curve: q.k === "leg" ? [[0, q.mel.length - 1]] : [] }), par: q => ({ vol: .55, bpm: q.bpm, art: q.k }),
  giusto: q => q.k === "leg" ? "le note scorrono unite" : "note corte, con un po' di silenzio in mezzo", sbagliato: () => "C'è silenzio fra una nota e l'altra?"
}));
PASSI.push(quizEsp({
  breve: "Che andamento?", titolo: "Che andamento è?",
  punti: ["Batti la pulsazione. È lenta come un respiro (<b>Adagio</b>), come una camminata (<b>Andante</b>) o come una corsa (<b>Presto</b>)?"],
  opzioni: [["Adagio", 0], ["Andante", 1], ["Presto", 2]], domanda: "Che andamento è?",
  nuova: q => { q.k = caso([0, 1, 2]); q.mel = caso(MELQ); q.chiave = q.k + q.mel; return q.k; }, come: () => ({}),
  par: q => ({ vol: .5, bpm: [50, 88, 184][q.k], colpi: true }), segni: q => `<text class="and" x="118" y="46">${["Adagio", "Andante", "Presto"][q.k]}</text>`,
  giusto: q => ["lento: meno di una pulsazione al secondo", "il passo di una camminata", "molto veloce"][q.k], sbagliato: () => "Prova a <b>camminare</b> a quella velocità"
}));

/* ---------- 11. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Segni di espressione", "dicono come suonare: dinamica, andamento, articolazione."],
  [2, "Dinamica", "pp pianissimo, p piano, mp mezzopiano, mf mezzoforte, f forte, ff fortissimo."],
  [3, "Crescendo e diminuendo", "sempre più forte (forcina che si apre), sempre più piano (forcina che si chiude)."],
  [4, "Andamento", "la velocità: Largo, Adagio, Andante, Moderato, Allegro, Presto."],
  [4, "Metronomo e bpm", "misura la velocità in battiti al minuto."],
  [5, "Rallentando, accelerando, a tempo", "sempre più lento, sempre più veloce, si torna alla velocità di prima."],
  [5, "Corona", "la nota si prolunga a piacere."],
  [6, "Legato, staccato, accento", "note unite; note corte e separate; nota più forte."]
], [["qualita-del-suono.html", "🔊 Le qualità del suono"], ["solfeggio-cantato.html", "🎤 Solfeggio cantato"], ["spartiti.html", "🎼 Gli spartiti"]]));

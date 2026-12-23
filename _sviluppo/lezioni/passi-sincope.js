/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Gli accenti", colore: "var(--c0)" },
  { nome: "La sincope", colore: "#FB923C" },
  { nome: "Il contrattempo", colore: "var(--c1)" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const SI = { evi: true };

/* ---------- 1. Forte e debole ---------- */
PASSI.push({
  cap: 0, breve: "Forte e debole", titolo: "Tempi forti e tempi deboli",
  punti: [
    `In una battuta i movimenti non sono tutti uguali: il <b>primo</b> è <b>forte</b>, gli altri più deboli. In 4/4 anche il <b>terzo</b> è un po' forte. ${ASCOLTA("asc", "▶ Ascolta", "4")}`,
    `Anche <b>dentro</b> un movimento c'è una parte <b>forte</b> e una <b>debole</b>: quando il piede <b>scende</b> (in battere, «1») e quando il piede <b>sale</b> (in levare, «e»). ${ASCOLTA("asc", "▶ Ascolta", "2")}`,
    "Di solito i suoni lunghi partono sul <b>forte</b>. Sincope e contrattempo fanno proprio il <b>contrario</b>: per questo sorprendono!"
  ],
  quaderno: "<p>Movimenti <b>forti</b> e <b>deboli</b>: in 4/4 F – d – mf – d. Anche ogni movimento ha una parte forte (in <b>battere</b>) e una debole (in <b>levare</b>).</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: [["movimenti", 4], ["suddivisioni", 2]].map(([t, k]) => ({ t, fn: () => this.asc(k) })), id: "gAcc" }, { suggerimento: "Il piede batte i movimenti" }]); },
  disegna(k) {
    fermaTutto();
    if (k === 4) scena(this, EV([["q", 0], ["q", 0], ["q", 0], ["q", 0]]), { tempo: "4/4", m: 4, file: ["acc"], y: 285 });
    else scena(this, EV([["8t", 0], ["8", 0], ["8t", 0], ["8", 0]]), { tempo: "2/4", m: 2, parti: 2, file: ["sud"], y: 290 });
    document.querySelectorAll("#gAcc .btn").forEach((b, i) => b.classList.toggle("on", (i === 0) === (k === 4)));
    cart(k === 4 ? "Forte · debole · mezzoforte · debole" : "Battere <b>forte</b> (1, 2) · levare <b>debole</b> (e)", false);
  },
  asc(k) { this.disegna(+k); suonaScena(this.B, { sec: +k === 4 ? .85 : 1.1, sudd: +k === 2 }); },
  fase(f, anim) { this.disegna(f === 0 ? 4 : 2); ascoltaNelTesto(this); }
});

/* ---------- 2. La sincope ---------- */
PASSI.push({
  cap: 1, breve: "Come nasce", titolo: "Come nasce la sincope",
  punti: [
    `<b>Quattro crome</b> in 2/4: forte e debole si alternano. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `<b>Leghiamo</b> la seconda alla terza: il suono parte sul <b>debole</b> («e») e <b>continua</b> sul <b>forte</b> («2»), senza ribattere. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    `Due crome legate = una <b>semiminima</b>. Si scrive <b>croma – semiminima – croma</b>. ${ASCOLTA("asc", "▶ Ascolta", "2")}`,
    "Questa è la <b>sincope</b>: l'accento si <b>sposta</b> dal forte al debole."
  ],
  quaderno: "<p><b>Sincope</b>: suono che inizia su un tempo (o una suddivisione) <b>debole</b> e si prolunga sul tempo (o sulla suddivisione) <b>forte</b> successivo.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Ascolta e conta", cls: "forte", fn: () => this.asc(this.k) }, { suggerimento: "Dite: 1-e-2-e. La nota arancione è la sincope" }]); },
  disegna(k) {
    fermaTutto(); this.k = k;
    const E = [[["8t", 0], ["8", 0], ["8t", 0], ["8", 0]], [["8t", 0], ["8~", 0, SI], ["8t", 0, SI], ["8", 0]], [["8", 0], ["q", 0, SI], ["8", 0]], [["8", 0], ["q", 0, { evi: true, accento: true }], ["8", 0]]][k];
    scena(this, EV(E), { tempo: "2/4", m: 2, parti: 2, file: ["barre", "sud"] });
    cart(["Quattro crome: tutto regolare", "La seconda croma <b>continua</b> sulla terza", "Croma – <b>semiminima</b> – croma", "L'<b>accento</b> si sposta sul debole"][k], false);
  },
  asc(k) { this.disegna(+k); suonaScena(this.B, { sec: 1.1, sudd: true }); },
  fase(f, anim) { this.disegna(f); if (anim && f) dopo(400, () => salta(q1('.ev[data-i="1"]'))); ascoltaNelTesto(this); }
});

/* ---------- 3. Fra i movimenti ---------- */
PASSI.push({
  cap: 1, breve: "Fra i movimenti", titolo: "La sincope fra i movimenti",
  punti: [
    `La sincope si può fare anche con note più lunghe: <b>semiminima – minima – semiminima</b> in 4/4. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    "La minima parte sul <b>2</b> (debole) e continua sul <b>3</b> (mezzoforte): anche questa è una sincope. È la stessa figura di prima, <b>due volte più lenta</b>.",
    `Più sincopi di seguito: ogni nota parte sul debole. Il ritmo «zoppica». ${ASCOLTA("asc", "▶ Ascolta", "1")}`
  ],
  quaderno: "<p>Sincope fra i <b>movimenti</b>: semiminima – minima – semiminima (4/4). Sincope fra le <b>suddivisioni</b>: croma – semiminima – croma (2/4).</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ["una sincope", "tre di seguito"].map((t, i) => ({ t, fn: () => this.asc(i) })), id: "gMov" }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => this.asc(this.k) }]); },
  disegna(k) {
    fermaTutto(); this.k = k;
    if (k === 0) scena(this, EV([["q", 0], ["h", 0, SI], ["q", 0]]), { tempo: "4/4", m: 4, file: ["barre", "acc"] });
    else scena(this, EV([["8", 0], ["q", 0, SI], ["q", 0, SI], ["q", 0, SI], ["8", 0]]), { r: RIGO_LARGO(), tempo: "4/4", m: 4, x0: 205, x1: 980, parti: 2, file: ["barre", "sud"] });
    document.querySelectorAll("#gMov .btn").forEach((b, i) => b.classList.toggle("on", i === k));
    cart(k === 0 ? "Parte sul <b>2</b>, continua sul <b>3</b>" : "Tre sincopi di seguito", false);
  },
  asc(k) { this.disegna(+k); suonaScena(this.B, { sec: +k ? 1.05 : .85, sudd: !!+k }); },
  fase(f, anim) { this.disegna(f === 2 ? 1 : 0); if (anim && f === 1) { [1, 2].forEach((b, i) => dopo(400 + i * 700, () => salta(q1(`.acc[data-b="${b}"]`)))); } ascoltaNelTesto(this); }
});

/* ---------- 4. Per legatura ---------- */
PASSI.push({
  cap: 1, breve: "Con la legatura", titolo: "La sincope con la legatura",
  punti: [
    `La sincope può scavalcare la <b>stanghetta</b>: il suono parte sul 4 (debole) e continua sull'<b>1</b> della battuta dopo, il più forte di tutti. Qui serve la <b>legatura</b>. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `Lo stesso con le crome: l'ultima «e» è legata all'1. È il ritmo «in anticipo» di tantissime <b>canzoni</b>. ${ASCOLTA("asc", "▶ Ascolta", "1")}`
  ],
  quaderno: "<p><b>Sincope per legatura</b>: la nota sul tempo debole è <b>legata</b> alla nota sul tempo forte successivo.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Ascolta e conta", cls: "forte", fn: () => this.asc(this.k) }, { suggerimento: "Sull'1 della seconda battuta non si ribatte" }]); },
  disegna(k) {
    fermaTutto(); this.k = k; const r = RIGO_LARGO();
    if (k === 0) scena(this, EV([["q", 0], ["q", 1], ["q", 2], ["q~", 3, SI], ["h", 3, SI], ["h", 2]]), { r, tempo: "4/4", m: 4, x0: 205, x1: 980, file: ["barre", "acc"] });
    else scena(this, EV([["8t", 0], ["8", 1], ["8t", 2], ["8~", 3, SI], ["q", 3, SI], ["q", 2]]), { r, tempo: "2/4", m: 2, x0: 205, x1: 980, parti: 2, file: ["barre", "sud"] });
    cart(k === 0 ? "Dal <b>4</b> all'<b>1</b>, oltre la stanghetta" : "L'ultima croma <b>anticipa</b> l'1", false);
  },
  asc(k) { this.disegna(+k); suonaScena(this.B, { sec: +k ? 1.05 : .85, sudd: !!+k }); },
  fase(f, anim) { this.disegna(f); if (anim) dopo(400, () => salta(q1('.ev[data-i="3"]'))); ascoltaNelTesto(this); }
});

/* ---------- 5. Il contrattempo ---------- */
PASSI.push({
  cap: 2, breve: "Il contrattempo", titolo: "Il contrattempo",
  punti: [
    `Ripartiamo dalle <b>quattro crome</b>. Questa volta togliamo quelle sul <b>forte</b> e al loro posto mettiamo una <b>pausa</b>. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    "Sul forte <b>silenzio</b>, sul debole <b>suono</b>: è il <b>contrattempo</b> (o controtempo). Il piede batte, le mani rispondono.",
    `Si può fare anche con i movimenti interi: pausa sull'1 e sul 3, suono sul 2 e sul 4. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    "Lo senti nella chitarra del <b>reggae</b> e dello <b>ska</b>, e nell'«un-<b>pà</b> un-<b>pà</b>» delle bande."
  ],
  quaderno: "<p><b>Contrattempo</b>: i tempi (o le suddivisioni) <b>forti</b> hanno una <b>pausa</b> e i suoni cadono sui tempi (o sulle suddivisioni) <b>deboli</b>.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ["con le crome", "con le semiminime"].map((t, i) => ({ t, fn: () => this.asc(i) })), id: "gCon" }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => this.asc(this.k) }]); },
  disegna(k) {
    fermaTutto(); this.k = k;
    if (k === 0) scena(this, EV([["8r"], ["8", 0], ["8r"], ["8", 0]]), { tempo: "2/4", m: 2, parti: 2, file: ["barre", "sud"] });
    else scena(this, EV([["qr"], ["q", 0], ["qr"], ["q", 0]]), { tempo: "4/4", m: 4, file: ["barre", "acc"] });
    document.querySelectorAll("#gCon .btn").forEach((b, i) => b.classList.toggle("on", i === k));
    cart("Forte = <b>pausa</b> · debole = <b>suono</b>", false);
  },
  asc(k) { this.disegna(+k); const s = +k ? .8 : 1.1, t = (+k ? 4 : 2) * s; suonaScena(this.B, { sec: s, insieme: true }); suonaScena(this.B, { sec: s, da: t, insieme: true }); },
  fase(f, anim) { this.disegna(f === 2 ? 1 : 0); if (anim && f === 1) [1, 3].forEach((i, k) => dopo(400 + k * 600, () => salta(q1(`.ev[data-i="${i}"]`)))); if (f === 3) cart("«un-<b>pà</b>, un-<b>pà</b>»", anim); ascoltaNelTesto(this); }
});

/* ---------- 6. A confronto ---------- */
PASSI.push({
  cap: 2, breve: "A confronto", titolo: "Sincope o contrattempo?",
  punti: [
    `Tutti e due mettono in evidenza il tempo <b>debole</b>. Ma che cosa succede sul <b>forte</b>? ${ASCOLTA("asc", "▶ Sincope", "s")} ${ASCOLTA("asc", "▶ Contrattempo", "c")}`,
    "Nella <b>sincope</b> sul forte il suono <b>continua</b>.",
    "Nel <b>contrattempo</b> sul forte c'è <b>silenzio</b>."
  ],
  quaderno: "<p>Sul tempo forte: nella <b>sincope</b> il suono <b>continua</b>; nel <b>contrattempo</b> c'è una <b>pausa</b>.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Sincope", fn: () => this.asc("s") }, { t: "▶ Contrattempo", fn: () => this.asc("c") }]); this.disegna(); },
  disegna() {
    const r = RIGO();
    this.S = scena(null, EV([["8", 0], ["q", 0, SI], ["8", 0]]), { r, m: 2, parti: 2, tempo: "2/4", x0: 235, x1: 575, file: ["barre", "sud"], valori: false, senzaFine: true });
    this.C = scena(null, EV([["8r"], ["8", 0], ["8r"], ["8", 0]]), { r, m: 2, parti: 2, x0: 595, x1: 935, chiave: false, file: ["barre", "sud"], aggiungi: true, senzaRigo: true, i0: 3, b0: 2, valori: false,
      extra: `<text class="titoletto" x="425" y="40">Sincope</text><text class="titoletto" x="785" y="40">Contrattempo</text>` });
    // il tempo forte da osservare: il 2 di ogni battuta
    let s = ""; [[this.S, "c1"], [this.C, "c2"]].forEach(([B, c]) => s += `<rect class="vela nascosto zona ${c}" x="${B.x(1) - 8}" y="66" width="64" height="318" rx="12" fill="none" stroke="#7C3AED" stroke-width="3" stroke-dasharray="8 6"/>`);
    q1(".scena").insertAdjacentHTML("beforeend", s);
  },
  asc(k) { const B = k === "s" ? this.S : this.C; suonaScena(B, { sec: 1.1 }); cart(k === "s" ? "Sincope: sul 2 il suono <b>continua</b>" : "Contrattempo: sul 2 <b>silenzio</b>", false); },
  fase(f, anim) {
    fermaTutto(); mostra(q1(".c1"), f === 0 || f === 1); mostra(q1(".c2"), f === 0 || f === 2);
    cart(["Che cosa succede sul <b>2</b>?", "Sincope: il suono <b>continua</b>", "Contrattempo: <b>silenzio</b>"][f], anim); ascoltaNelTesto(this);
  }
});

/* ---------- 7. Quiz ---------- */
const D_SC = {
  s: [[["8", "q", "8"], 2, 2], [["q", "h", "q"], 4, 1], [["8", "q", "q", "q", "8"], 4, 2], [["8t", "8~", "8t", "8"], 2, 2], [["q", "8", "q", "8"], 3, 2]],
  c: [[["8r", "8", "8r", "8"], 2, 2], [["qr", "q", "qr", "q"], 4, 1], [["qr", "q", "q"], 3, 1], [["8r", "8", "8r", "8", "8r", "8"], 3, 2]],
  n: [[["q", "8t", "8"], 2, 2], [["8t", "8", "q"], 2, 2], [["h", "q", "q"], 4, 1], [["q.", "8", "h"], 4, 2], [["h", "q"], 3, 1], [["q", "qr", "q", "qr"], 4, 1], [["8", "8r", "8", "8r"], 2, 2]]
};
PASSI.push(passoQuiz({
  cap: 3, breve: "Quale dei due?", titolo: "Sincope, contrattempo o nessuno dei due?",
  punti: ["Guarda la battuta e ascoltala. C'è una <b>sincope</b>, un <b>contrattempo</b> o è tutto regolare?", "Trucco: cerca i tempi <b>forti</b>. C'è una pausa? O una nota che arriva da prima?"],
  quaderno: "<p>Pausa sul forte e suono sul debole → <b>contrattempo</b>. Suono che dal debole continua sul forte → <b>sincope</b>.</p>",
  opzioni: [["sincope", "s"], ["contrattempo", "c"], ["nessuno dei due", "n"]], domanda: "Che cosa c'è in questa battuta?",
  nuova: q => { q.k = caso(["s", "c", "n"]); const i = Math.floor(Math.random() * D_SC[q.k].length); q.q = D_SC[q.k][i]; q.chiave = q.k + i; return q.k; },
  disegna(q, risolta) {
    const [ev, m, parti] = q.q;
    let e = EV(ev);
    if (risolta && q.k === "s") { let t = 0; e = e.map(x => { const d = valore(x.fig, x.punti), a = t, base = parti === 2 ? 1 : 2; t += d; const deb = Math.abs(a / base - Math.round(a / base)) > 1e-6 && Math.floor((a + d - 1e-6) / base) > Math.floor(a / base); return Object.assign(x, { evi: deb || (x.fig === "8" && a === 1 && ev.includes("8~")) || x.lega }); }); }
    scena(q, e, { tempo: m + "/4", m, parti, file: ["barre", parti === 2 ? "sud" : "acc"], valori: false });
    if (!risolta) qa(".barra").forEach(b => b.style.opacity = 0);
  },
  ascolta: q => suonaScena(q.B, { sec: q.q[2] === 2 ? 1.05 : .85 }),
  giusto: q => ({ s: "Dal debole continua sul forte", c: "Pausa sul forte, suono sul debole", n: "I suoni partono sul forte: tutto regolare" }[q.k]),
  sbagliato: q => ({ s: "Guarda bene: c'è una nota che parte sul debole e <b>continua</b>?", c: "Guarda bene: che cosa c'è sui tempi <b>forti</b>?", n: "Guarda i tempi forti: hanno tutti un suono che <b>parte</b> lì, oppure uno partito sul forte?" }[q.k])
}));

/* ---------- 8. Esempi ---------- */
PASSI.push(passoEsempi({
  cap: 3,
  esempi: [
    { testo: "2/4: la <b>sincope</b> croma – semiminima – croma, poi due semiminime.", ev: [["8", 0], ["q", 2, SI], ["8", 1], ["q", 0], ["q", 0]], o: { r: RIGO_LARGO(), tempo: "2/4", m: 2, x0: 205, x1: 980, parti: 2, file: ["barre", "sud"] }, sec: 1 },
    { testo: "4/4: <b>sincope</b> fra i movimenti, semiminima – minima – semiminima.", ev: [["q", 0], ["h", 2, SI], ["q", 0]], o: { tempo: "4/4", m: 4, file: ["barre", "acc"] }, sec: .85 },
    { testo: "2/4: <b>contrattempo</b> con le crome.", ev: [["8r"], ["8", 2], ["8r"], ["8", 2]], o: { tempo: "2/4", m: 2, parti: 2, file: ["barre", "sud"] }, sec: 1.1 },
    { testo: "3/4: <b>contrattempo</b> del valzer. Pausa sull'1, suono sul 2 e sul 3: «um-<b>pa</b>-<b>pa</b>».", ev: [["qr"], ["q", 2], ["q", 2]], o: { tempo: "3/4", m: 3, file: ["barre", "acc"] }, sec: .75 }
  ],
  sugg: "Il piede batte i movimenti, le mani le note",
  quaderno: "<p>Copia le battute. Sotto ogni movimento scrivi <b>F</b>, <b>mf</b> o <b>d</b> e colora la nota della sincope.</p>"
}));

/* ---------- 9. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Forte e debole", "in 4/4: F – d – mf – d. In ogni movimento: parte forte (battere) e parte debole (levare)."],
  [2, "Sincope", "suono che inizia su un tempo (o una suddivisione) debole e si prolunga sul tempo (o sulla suddivisione) forte successivo."],
  [3, "Esempi di sincope", "croma – semiminima – croma (2/4); semiminima – minima – semiminima (4/4)."],
  [4, "Sincope per legatura", "la nota sul tempo debole è legata alla nota sul tempo forte successivo, anche oltre la stanghetta."],
  [5, "Contrattempo", "i tempi (o le suddivisioni) forti hanno una pausa e i suoni cadono sui deboli."],
  [6, "La differenza", "sul forte: nella sincope il suono continua, nel contrattempo c'è silenzio."]
], [["lettura-ritmica.html", "👏 Lettura ritmica"], ["imita-il-ritmo.html", "🥁 Imita il ritmo"], ["dettato-ritmico.html", "✍️ Dettato ritmico"]]));

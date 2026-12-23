/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Regolare", colore: "var(--c0)" },
  { nome: "La terzina", colore: "var(--c1)" },
  { nome: "La sestina", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const T3 = { grp: { n: 3, di: 2 } }, T6 = { grp: { n: 6, di: 4 } };
/* un movimento diviso in 1, 2, 3, 4 o 6 parti (tutte sulla stessa nota: si ascolta solo il ritmo) */
const DIVISO = {
  1: p => [["q", p]],
  2: p => [["8t", p], ["8", p]],
  3: p => [["8t", p, T3], ["8t", p], ["8", p]],
  4: p => [["16t", p], ["16t", p], ["16t", p], ["16", p]],
  6: p => [["16t", p, T6], ["16t", p], ["16t", p], ["16t", p], ["16t", p], ["16", p]]
};
const PAROLA = { 1: ["TÈ"], 2: ["PE", "RA"], 3: ["FRA", "GO", "LA"], 4: ["CIOC", "CO", "LA", "TA"] };
const NOME_DIV = { 1: "1 semiminima", 2: "2 crome", 3: "3 crome in una terzina", 4: "4 semicrome", 6: "6 semicrome in una sestina" };

/* ---------- 1. Dividere un movimento ---------- */
PASSI.push({
  cap: 0, breve: "Dividere in due", titolo: "Dividere un movimento",
  punti: [
    `In 2/4, 3/4 e 4/4 ogni movimento vale una <b>semiminima</b>. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    `Di solito il movimento si divide in <b>2</b> parti uguali: due <b>crome</b>, ½ + ½. ${ASCOLTA("asc", "▶ Ascolta", "2")}`,
    `Se dividi ancora per 2 hai <b>4</b> parti uguali: quattro <b>semicrome</b>, ¼ ciascuna. ${ASCOLTA("asc", "▶ Ascolta", "4")}`,
    "2, 4… Le figure si dividono sempre <b>a metà</b>: questa è la divisione <b>regolare</b>. E se volessimo dividere in <b>3</b>?"
  ],
  quaderno: "<p>Nei tempi semplici il movimento si divide <b>regolarmente</b> in 2 parti (due crome) o in 4 (quattro semicrome).</p>",
  crea() {
    svg(VB, `<g class="scena"></g>`);
    strumenti([{ gruppo: [1, 2, 4].map(n => ({ t: { 1: "intero", 2: "in 2", 4: "in 4" }[n], fn: el => { segna("gDiv1", el); this.disegna(n); this.ascolta(); } })), id: "gDiv1" }, { suggerimento: "Battete il movimento, dite le parti" }]);
  },
  disegna(n) {
    fermaTutto(); this.n = n;
    scena(this, EV([...DIVISO[n](0), ...DIVISO[n](0)]), { tempo: "2/4", m: 2, parti: n, file: ["barre", "mov"] });
    document.querySelectorAll("#gDiv1 .btn").forEach((b, i) => b.classList.toggle("on", [1, 2, 4][i] === n));
    cart(n === 1 ? "Un movimento = <b>1 semiminima</b>" : `Un movimento = <b>${NOME_DIV[n]}</b>`, false);
  },
  ascolta() { suonaScena(this.B, { sec: 1 }); },
  asc(n) { this.disegna(+n); this.ascolta(); },
  fase(f, anim) {
    this.disegna([1, 2, 4, 4][f]);
    if (f === 3) cart("In 2, in 4… e <b>in 3?</b>", anim);
    ascoltaNelTesto(this);
  }
});

/* ---------- 2. Tre note in un movimento ---------- */
PASSI.push({
  cap: 1, breve: "Dividere in tre", titolo: "Tre note in un movimento",
  punti: [
    "Prendiamo un movimento e tagliamolo in <b>3 parti uguali</b>. Ogni parte dura <b>un terzo</b> (⅓) di movimento.",
    "Ma quale figura dura un terzo? <b>Nessuna!</b> La croma dura ½, la semicroma ¼: tre crome sono <b>troppe</b> (1½), tre semicrome sono <b>poche</b> (¾).",
    `Allora si scrivono <b>3 crome</b> con un <b>3</b> sopra: il numero dice «queste tre stanno nel posto di due». ${ASCOLTA("asc")}`
  ],
  quaderno: "<p>Per dividere un movimento in <b>3</b> parti uguali si scrivono 3 crome con il numero <b>3</b>.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Ascolta e conta", cls: "forte", fn: () => this.asc() }, { suggerimento: "Dite: 1-e-a, 2-e-a" }]); },
  asc() { if (this.f !== 2) { vai(passo, 2, false); } suonaScena(this.B, { sec: 1.1 }); },
  disegnaTagli() {                                // una barra lunga un movimento, tagliata in 2, 3 e 4
    const X = 250, W = 640; let s = "";
    [[2, "in 2", "croma", "½"], [3, "in 3", "?", "⅓"], [4, "in 4", "semicroma", "¼"]].forEach(([n, t, fig, v], i) => {
      const y = 70 + i * 116; s += `<text class="titoletto sx" x="70" y="${y + 40}">${t}</text><g class="barra${n === 3 ? " evi" : ""}">`;
      for (let k = 0; k < n; k++) { s += `<rect class="pezzo pz0" x="${X + k * W / n}" y="${y}" width="${W / n - 6}" height="62" rx="9"/><text class="val-pezzo" x="${X + (k + .5) * W / n - 3}" y="${y + 41}">${v}</text>`; }
      s += `</g><text class="notina" x="${X + W / 2}" y="${y + 86}">${fig === "?" ? "quale figura dura un terzo?" : "ogni parte è una " + fig}</text>`;
    });
    return s;
  },
  disegnaConfronto() {
    const U = 380, X = 330, fig = (y, f, n, v, testo, cls) => {
      let s = ""; for (let k = 0; k < n; k++) s += svgFig(80 + k * 62, y + 34, f, 0, { k: 1.8 });
      s += `<g class="barra ${cls}">`; for (let k = 0; k < n; k++) s += `<rect class="pezzo pz0" x="${X + k * v * U}" y="${y}" width="${v * U - 5}" height="50" rx="8"/><text class="val-pezzo" style="font-size:22px" x="${X + (k + .5) * v * U - 2}" y="${y + 33}">${num(v)}</text>`;
      return s + `</g><text class="notina sx" x="${X + 14}" y="${y + 80}">${testo}</text>`;
    };
    return `<rect x="${X}" y="52" width="${U - 5}" height="300" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5" stroke-dasharray="7 5"/><text class="titoletto" x="${X + U / 2}" y="40">un movimento</text>` +
      fig(95, "8", 3, .5, "3 crome = 1½: non ci stanno", "") + fig(235, "16", 3, .25, "3 semicrome = ¾: avanza un pezzo", "");
  },
  fase(f, anim) {
    fermaTutto(); this.f = f;
    if (f === 0) { q1(".scena").innerHTML = this.disegnaTagli(); if (anim) qa(".barra.evi .pezzo").forEach((p, i) => dopo(400 + i * 600, () => salta(p))); }
    if (f === 1) { q1(".scena").innerHTML = this.disegnaConfronto(); vfRiempi(); }
    if (f === 2) scena(this, EV([...DIVISO[3](0), ...DIVISO[3](0)]), { tempo: "2/4", m: 2, parti: 3, file: ["barre", "mov"], sill: ["1", "e", "a"] });
    cart(["Un movimento in <b>3</b> parti uguali", "Nessuna figura dura ⅓", "3 crome con il numero <b>3</b>"][f], anim);
    ascoltaNelTesto(this);
  }
});

/* ---------- 3. La terzina: gruppo irregolare ---------- */
PASSI.push({
  cap: 1, breve: "La terzina", titolo: "La terzina",
  punti: [
    "Queste tre note insieme si chiamano <b>terzina</b>: <b>3 note al posto di 2</b>, nello <b>stesso tempo</b>.",
    `Tutte e due durano <b>un movimento</b>: nella terzina le note vanno solo un po' più <b>veloci</b>. ${ASCOLTA("due", "▶ Due crome")} ${ASCOLTA("tre", "▶ Terzina")}`,
    "La terzina è un <b>gruppo irregolare</b>: ha un numero di note <b>diverso</b> da quello che il movimento dovrebbe contenere. Il numero sopra dice <b>quante</b> sono."
  ],
  quaderno: "<p><b>Gruppo irregolare</b>: gruppo di note più numeroso (o meno numeroso) di quello che il movimento o la battuta dovrebbe contenere. Un <b>numero</b> dice quante note ci sono.</p>" +
    "<p><b>Terzina</b>: 3 note al posto di 2 della stessa figura.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Due crome", fn: () => this.due() }, { t: "▶ Terzina", fn: () => this.tre() }, { t: "▶ Una dopo l'altra", cls: "forte", fn: () => this.tutte() }]); },
  disegna() {
    const r = RIGO(), a = scena(null, EV(DIVISO[2](0)), { r, m: 1, x0: 250, x1: 560, parti: 2, file: ["barre", "mov"], senzaFine: true });
    this.A = a;
    this.C = scena(null, EV(DIVISO[3](0)), { r, m: 1, x0: 620, x1: 930, parti: 3, file: ["barre", "mov"], aggiungi: true, senzaRigo: true, chiave: false, i0: 2, b0: 1,
      extra: `<text class="titoletto" x="405" y="34">2 crome</text><text class="titoletto" x="775" y="34">3 crome: terzina</text><text class="notina" x="590" y="396">stesso tempo: un movimento</text>` });
  },
  due() { suonaScena(this.A, { sec: 1.2 }); cart("Due crome: ½ + ½", false); },
  tre() { suonaScena(this.C, { sec: 1.2 }); cart("Terzina: ⅓ + ⅓ + ⅓", false); },
  tutte() {
    fermaTutto(); const sec = 1; let k = 0;
    [this.A, this.C, this.A, this.C].forEach(B => { suonaScena(B, { sec, da: k * sec, insieme: true }); k++; });
    cart("Stesso tempo, note diverse", false);
  },
  fase(f, anim) {
    fermaTutto(); this.disegna();
    if (anim && f === 2) dopo(300, () => salta(q1(".vf-gruppo-irr")));
    cart(["<b>3 note al posto di 2</b>", "Due crome e terzina: stessa durata", "La terzina è un <b>gruppo irregolare</b>"][f], anim);
    ascoltaNelTesto(this);
  }
});

/* ---------- 4. Dirle bene: pera, fragola, cioccolata ---------- */
PASSI.push({
  cap: 1, breve: "Pera, fragola…", titolo: "Un trucco: dirla con le parole",
  punti: [
    `Una terzina si dice come <b>FRA-GO-LA</b>: tre sillabe uguali, la prima più forte. ${ASCOLTA("asc", "▶ Ascolta", "3")}`,
    `Due crome: <b>PE-RA</b>. Quattro semicrome: <b>CIOC-CO-LA-TA</b>. Tutte in un solo movimento. ${ASCOLTA("asc", "▶ PE-RA", "2")} ${ASCOLTA("asc", "▶ CIOC-CO-LA-TA", "4")}`,
    "Prova tu: cambia i tre movimenti toccando le caselle, poi leggete ad alta voce a tempo."
  ],
  quaderno: "<p>Due crome: <b>pe-ra</b> · terzina: <b>fra-go-la</b> · quattro semicrome: <b>cioc-co-la-ta</b>.</p>",
  crea() {
    this.d = this.d || [2, 3, 4];
    svg(VB, `<g class="scena"></g>`);
    strumenti([{ t: "🎲 Mescola", fn: () => { this.d = [0, 0, 0].map(() => caso([1, 2, 3, 3, 4])); this.disegna(); this.testo(); } }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => suonaScena(this.B, { sec: 1 }) }, { suggerimento: "Tocca una casella per cambiarla" }]);
  },
  disegna() {
    fermaTutto();
    const n = this.d.length;
    scena(this, EV(this.d.flatMap(k => DIVISO[k](0))), { r: RIGO_LARGO(), tempo: n + "/4", m: n, x0: 205, x1: 980, parti: this.d, file: ["mov"], y: 275 });
    // le sillabe dentro le caselle, al posto dei numeri
    const B = this.B; let s = "";
    this.d.forEach((k, b) => {
      const g = q1(`.mov[data-b="${b}"]`), rc = g.querySelector("rect"), x = +rc.getAttribute("x"), w = +rc.getAttribute("width");
      g.querySelectorAll("text").forEach((t, j) => { t.textContent = PAROLA[k][j]; t.setAttribute("class", ""); t.style.fontSize = Math.min(24, w / k * 0.42) + "px"; });
      s += `<text class="notina" x="${x + w / 2}" y="358">${b + 1}</text>`;
      if (n === 3) s += `<rect class="colpo cambia" data-b="${b}" x="${x}" y="255" width="${w}" height="116"/>`;
    });
    q1(".scena").insertAdjacentHTML("beforeend", s);
    qa(".cambia").forEach(c => c.addEventListener("click", () => { const b = +c.dataset.b, giro = [1, 2, 3, 4]; this.d[b] = giro[(giro.indexOf(this.d[b]) + 1) % 4]; this.disegna(); this.testo(); }));
  },
  testo() { cart(this.d.map(k => PAROLA[k].join("-")).join(" · "), false); },
  asc(n) { this.d = [+n, +n]; this.disegna(); this.testo(); suonaScena(this.B, { sec: 1 }); },
  fase(f, anim) { this.d = f === 0 ? [3, 3] : f === 1 ? [2, 3, 4] : [3, 1, 3]; this.disegna(); this.testo(); ascoltaNelTesto(this); }
});

/* ---------- 5. Altre terzine ---------- */
const TERZINE = [
  { ev: [["8t", 0, T3], ["8t", 0], ["8", 0], ["q", 0]], t: "Terzina di 3 crome", parti: [3, 1] },
  { ev: [["8", 0, T3], ["8r"], ["8", 0], ["q", 0]], t: "Con una pausa in mezzo", parti: [3, 1] },
  { ev: [["q", 0, { grp: { n: 3, di: 2, q: 2 } }], ["8", 0], ["q", 0]], t: "Semiminima e croma: ⅔ + ⅓", parti: [3, 1] },
  { ev: [["q", 0, T3], ["q", 0], ["q", 0]], t: "Terzina di semiminime: 2 movimenti", parti: [1, 1] }
];
PASSI.push({
  cap: 1, breve: "Altre terzine", titolo: "Altri modi di scrivere la terzina",
  punti: [
    "Quando le note non hanno la trave, il gruppo si chiude in una <b>parentesi</b> con il 3.",
    `Dentro la terzina ci può stare una <b>pausa</b>: il suo terzo di movimento passa in <b>silenzio</b>. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    `Due terzi si possono unire in una <b>semiminima</b>: lunga e breve, ⅔ + ⅓. È il passo «dondolante» dello <b>swing</b> nel jazz. ${ASCOLTA("asc", "▶ Ascolta", "2")}`,
    `Terzina di <b>semiminime</b>: 3 semiminime al posto di 2, in <b>2 movimenti</b>. ${ASCOLTA("asc", "▶ Ascolta", "3")}`
  ],
  quaderno: "<p>Nella terzina ci possono essere anche <b>pause</b> e figure diverse: la somma resta la stessa. Terzina di <b>semiminime</b>: 3 al posto di 2, dura 2 movimenti.</p>",
  crea() {
    svg(VB, `<g class="scena"></g>`);
    strumenti([{ gruppo: ["3 crome", "con pausa", "lunga e breve", "di semiminime"].map((t, i) => ({ t, fn: () => { this.disegna(i); this.ascolta(); } })), id: "gTerz" }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => this.ascolta() }]);
  },
  disegna(i) {
    fermaTutto(); this.i = i; const E = TERZINE[i];
    scena(this, EV(E.ev), { tempo: "2/4", m: 2, parti: E.parti, file: ["barre", "mov"] });
    document.querySelectorAll("#gTerz .btn").forEach((b, k) => b.classList.toggle("on", k === i));
    cart(E.t, false);
  },
  ascolta() { suonaScena(this.B, { sec: 1.1 }); },
  asc(i) { this.disegna(+i); this.ascolta(); },
  fase(f, anim) { this.disegna(f); if (anim) dopo(250, () => salta(q1(".vf-gruppo-irr"))); ascoltaNelTesto(this); }
});

/* ---------- 6. La sestina ---------- */
PASSI.push({
  cap: 2, breve: "La sestina", titolo: "La sestina",
  punti: [
    `In un movimento ci stanno <b>4 semicrome</b>. ${ASCOLTA("asc", "▶ Ascolta", "4")}`,
    `Se nello stesso tempo ne mettiamo <b>6</b>, è una <b>sestina</b>: 6 note al posto di 4. Sopra si scrive <b>6</b>. ${ASCOLTA("asc", "▶ Ascolta", "6")}`,
    `Anche la sestina è un <b>gruppo irregolare</b>. Ogni nota dura <b>⅙</b> di movimento: è la metà di una nota della terzina. ${ASCOLTA("asc", "▶ Terzina", "3")} ${ASCOLTA("asc", "▶ Sestina", "6")}`
  ],
  quaderno: "<p><b>Sestina</b>: 6 note al posto di 4 della stessa figura (6 semicrome in un movimento).</p>",
  crea() {
    svg(VB, `<g class="scena"></g>`);
    strumenti([{ gruppo: [3, 4, 6].map(n => ({ t: { 3: "terzina", 4: "4 semicrome", 6: "sestina" }[n], fn: () => this.asc(n) })), id: "gSest" }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => suonaScena(this.B, { sec: 1.4 }) }]);
  },
  disegna(n) {
    fermaTutto();
    scena(this, EV([...DIVISO[n](0), ["q", 0]]), { tempo: "2/4", m: 2, parti: [n, 1], file: ["barre", "mov"], x0: 230, x1: 945 });
    document.querySelectorAll("#gSest .btn").forEach((b, k) => b.classList.toggle("on", [3, 4, 6][k] === n));
    cart({ 3: "Terzina: <b>3</b> crome al posto di 2", 4: "<b>4</b> semicrome: divisione regolare", 6: "Sestina: <b>6</b> semicrome al posto di 4" }[n], false);
  },
  asc(n) { this.disegna(+n); suonaScena(this.B, { sec: 1.4 }); },
  fase(f, anim) { this.disegna(f === 0 ? 4 : 6); if (anim && f) dopo(300, () => salta(q1(".vf-gruppo-irr"))); ascoltaNelTesto(this); }
});

/* ---------- 7. Quante note senti? ---------- */
PASSI.push(passoQuiz({
  cap: 3, breve: "Quante note?", titolo: "Quante note senti?",
  punti: ["Ascolta: la battuta suona due volte. Nel <b>secondo</b> movimento quante note ci sono? 2, 3 o 4?", "Un aiuto: prova a dire <b>pera</b>, <b>fragola</b> o <b>cioccolata</b> mentre ascolti."],
  quaderno: "<p>Regolare: 2 o 4 note in un movimento. Irregolare: 3 (terzina) o 6 (sestina).</p>",
  opzioni: [["2 crome", 2], ["terzina", 3], ["4 semicrome", 4]], domanda: "Quante note nel 2° movimento?", tastoAscolta: "▶ Ascolta", subito: true,
  nuova: q => { q.n = caso([2, 3, 4]); return q.n; },
  disegna(q, risolta) {
    const vere = EV([["q", 0], ...DIVISO[q.n](0)]);
    scena(q, vere, { tempo: "2/4", m: 2, parti: risolta ? [1, q.n] : 1, file: ["mov"], y: 285, finti: risolta ? null : EV([["q", 0], ["q", 0, { cls: "nascosta" }]]) });
    if (!risolta) { const rc = q1('.mov[data-b="1"] rect'), x = +rc.getAttribute("x") - 4, w = +rc.getAttribute("width") + 4;
      q1(".scena").insertAdjacentHTML("beforeend", `<g class="buco"><rect x="${x}" y="70" width="${w}" height="166" rx="10"/><text x="${x + w / 2}" y="170">?</text></g>`); }
  },
  ascolta: q => { const t = 1.05; fermaTutto(); suonaScena(q.B, { sec: t, insieme: true }); suonaScena(q.B, { sec: t, da: 2 * t, insieme: true }); },
  giusto: q => ({ 2: "Due crome: pe-ra", 3: "Una terzina: fra-go-la", 4: "Quattro semicrome: cioc-co-la-ta" }[q.n]),
  sbagliato: (q, v) => v > q.n ? "Sono di <b>meno</b>: riascolta e conta" : "Sono di <b>più</b>: riascolta e conta"
}));

/* ---------- 8. Esempi in battuta ---------- */
PASSI.push(passoEsempi({
  cap: 3,
  esempi: [
    { testo: "2/4: una <b>terzina</b> e una semiminima.", ev: [["8t", 0, T3], ["8t", 1], ["8", 2], ["q", 1]], o: { tempo: "2/4", m: 2, parti: [3, 1], file: ["barre", "mov"] }, sec: 1 },
    { testo: "3/4: due crome, <b>terzina</b>, semiminima. Attenzione al cambio: da 2 a 3!", ev: [["8t", 0], ["8", 1], ["8t", 2, T3], ["8t", 1], ["8", 2], ["q", 0]], o: { tempo: "3/4", m: 3, parti: [2, 3, 1], file: ["barre", "mov"] }, sec: 1 },
    { testo: "4/4: <b>terzina</b>, semiminima, <b>terzina</b>, semiminima: sembra un tamburo in marcia.", ev: [["8t", 0, T3], ["8t", 0], ["8", 0], ["q", 2], ["8t", 0, T3], ["8t", 0], ["8", 0], ["q", 2]], o: { r: RIGO_LARGO(), tempo: "4/4", m: 4, x0: 205, x1: 980, parti: [3, 1], file: ["barre", "mov"] }, sec: .85 },
    { testo: "2/4: una <b>sestina</b> di semicrome e una semiminima.", ev: [["16t", 0, T6], ["16t", 1], ["16t", 2], ["16t", 3], ["16t", 2], ["16", 1], ["q", 0]], o: { tempo: "2/4", m: 2, x0: 230, x1: 945, parti: [6, 1], file: ["barre", "mov"] }, sec: 1.4 }
  ],
  quaderno: "<p>Copia le battute sul quaderno pentagrammato. Cerchia i gruppi irregolari e scrivi: «3 al posto di 2» o «6 al posto di 4».</p>"
}));

/* ---------- 9. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Divisione regolare", "nei tempi semplici il movimento si divide in 2 crome o in 4 semicrome."],
  [3, "Gruppo irregolare", "gruppo di note più numeroso (o meno numeroso) di quello che il movimento o la battuta dovrebbe contenere. Un numero dice quante note ci sono."],
  [3, "Terzina", "3 note al posto di 2 della stessa figura. Tre crome in un movimento: ogni nota dura ⅓."],
  [6, "Sestina", "6 note al posto di 4 della stessa figura. Sei semicrome in un movimento: ogni nota dura ⅙."],
  [5, "Terzina di semiminime", "3 semiminime al posto di 2: dura 2 movimenti."],
  [5, "Pause e figure diverse", "nella terzina la somma resta la stessa: per esempio semiminima + croma = ⅔ + ⅓."]
], [["lettura-ritmica.html", "👏 Lettura ritmica"], ["dettato-ritmico.html", "✍️ Dettato ritmico"], ["tempi-composti.html", "📖 I tempi composti"]]));

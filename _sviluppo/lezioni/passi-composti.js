/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Dividere in tre", colore: "var(--c0)" },
  { nome: "Il 6/8", colore: "var(--c1)" },
  { nome: "Gli altri", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
/* tre crome unite */
const C3 = (a, b, c) => [["8t", a], ["8t", b], ["8", c]];

/* ---------- 1. Semplice o composto ---------- */
PASSI.push({
  cap: 0, breve: "In due o in tre", titolo: "Ogni movimento: in due o in tre?",
  punti: [
    `Nei tempi <b>semplici</b> ogni movimento si divide in <b>2</b> parti uguali. ${ASCOLTA("asc", "▶ Ascolta il 2/4", "s")}`,
    `Nei tempi <b>composti</b> ogni movimento si divide in <b>3</b> parti uguali. ${ASCOLTA("asc", "▶ Ascolta il 6/8", "c")}`,
    "I movimenti sono sempre <b>due</b>: cambia solo come si <b>dividono</b>. Il primo sembra una marcia, il secondo dondola."
  ],
  quaderno: "<p><b>Tempo composto</b>: ogni movimento si divide in <b>tre</b> parti uguali. (Tempo semplice: in <b>due</b>.)</p>",
  crea() {
    svg(VB, `<g class="scena"></g>`);
    strumenti([{ gruppo: [["2/4 semplice", "s"], ["6/8 composto", "c"]].map(([t, k]) => ({ t, fn: () => this.asc(k) })), id: "gComp" }, { suggerimento: "Con il piede i movimenti, con le mani le parti" }]);
  },
  disegna(k) {
    fermaTutto(); this.k = k;
    if (k === "s") scena(this, EV([["8t", 0], ["8", 2], ["8t", 4], ["8", 2]]), { tempo: "2/4", m: 2, parti: 2, file: ["mov"], y: 285 });
    else scena(this, EV([...C3(0, 1, 2), ...C3(4, 3, 2)]), { tempo: "6/8", m: 2, ub: 1.5, parti: 3, file: ["mov"], y: 285 });
    document.querySelectorAll("#gComp .btn").forEach((b, i) => b.classList.toggle("on", (i === 0) === (k === "s")));
    cart(k === "s" ? "Semplice: ogni movimento in <b>2</b>" : "Composto: ogni movimento in <b>3</b>", false);
  },
  asc(k) { this.disegna(k); suonaScena(this.B, { sec: 1.1, sudd: true }); },
  fase(f, anim) { this.disegna(f === 0 ? "s" : "c"); if (anim) qa(".mov").forEach((m, i) => dopo(250 + i * 600, () => salta(m))); ascoltaNelTesto(this); }
});

/* ---------- 2. Perché ci vuole il punto ---------- */
PASSI.push({
  cap: 0, breve: "Serve il punto", titolo: "Il movimento ha il punto",
  punti: [
    "La <b>semiminima</b> vale <b>2 crome</b>: si divide in due. Va bene per i tempi semplici.",
    "Per averne <b>3</b> bisogna allungarla: si aggiunge il <b>punto</b>. La <b>semiminima col punto</b> vale <b>3 crome</b>.",
    "Nei tempi composti il movimento vale sempre una figura <b>col punto</b>."
  ],
  quaderno: "<p>Nel tempo composto ogni movimento vale una figura <b>col punto</b>: semiminima col punto = <b>3 crome</b>.</p>",
  crea() {
    const U = 105, X = 300; let s = "";
    [[2, 0, 120, "r-s", "semplice"], [3, 1, 300, "r-c vela", "composto"]].forEach(([n, pt, y, cls, nome]) => {
      s += `<g class="${cls}"><text class="titoletto sx" x="40" y="${y - 84}">Tempo ${nome}</text>` + svgFig(110, y + 14, "q", pt, { k: 2.2 }) + `<text class="uguale" x="185" y="${y + 20}">=</text>`;
      s += `<g class="barra${n === 3 ? " evi" : ""}">`;
      for (let k = 0; k < n; k++) s += `<rect class="pezzo" x="${X + k * U * 1.6}" y="${y - 24}" width="${U * 1.6 - 6}" height="56" rx="9"/>` ;
      s += `</g>`;
      for (let k = 0; k < n; k++) s += `<text class="val-pezzo" style="font-size:22px" x="${X + (k + .5) * U * 1.6 - 3}" y="${y + 12}">croma</text>`;
      s += `<text class="titoletto sx" x="${X + n * U * 1.6 + 14}" y="${y + 13}">${n} crome</text></g>`;
    });
    svg(VB, s); strumenti([{ suggerimento: "Il punto aggiunge metà del valore: una croma in più" }]);
  },
  fase(f, anim) {
    fermaTutto(); mostra(q1(".r-c"), f >= 1);
    qa(".barra .pezzo").forEach(p => p.classList.add("pz0"));
    if (anim && f === 1) qa(".r-c .pezzo").forEach((p, i) => dopo(300 + i * 500, () => salta(p)));
    cart(["Semiminima = 2 crome", "Semiminima <b>col punto</b> = 3 crome", "Tempi composti: movimento <b>col punto</b>"][f], anim);
  }
});

/* ---------- 3. Come si legge 6/8 ---------- */
PASSI.push({
  cap: 1, breve: "Leggere 6/8", titolo: "Come si legge 6/8",
  punti: [
    "Il numero <b>sotto</b> è <b>8</b>: si conta con le <b>crome</b>.",
    "Il numero <b>sopra</b> è <b>6</b>: in ogni battuta ci sono <b>6 crome</b>.",
    `Attenzione: 6 <b>non</b> sono i movimenti! Le crome vanno a gruppi di 3, e 6 : 3 = <b>2 movimenti</b>. ${ASCOLTA("asc")}`
  ],
  quaderno: "<p><b>6/8</b>: 6 crome in ogni battuta, raggruppate a 3 a 3. I movimenti sono <b>2</b>, da una semiminima col punto. È un tempo composto <b>binario</b>.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Ascolta e conta", cls: "forte", fn: () => this.asc() }]); },
  asc() { suonaScena(this.B, { sec: 1.3, sudd: true }); },
  fase(f, anim) {
    fermaTutto();
    scena(this, EV([...C3(0, 0, 0), ...C3(0, 0, 0)]), { tempo: "6/8", m: 2, ub: 1.5, parti: 3, file: ["mov"], y: 285, contaTutto: f === 1 });
    qa(".mov").forEach(m => { m.classList.add("vela"); mostra(m, f >= 1); });
    const t = q1(".tempo-vf"), su = q1(".cifra-su"), giu = q1(".cifra-giu"); t.style.setProperty("--luce", "#F59E0B");
    if (su && giu) { su.classList.toggle("evid", f === 1); giu.classList.toggle("evid", f === 0); }
    cart(["Sotto: <b>8</b> = croma", "Sopra: <b>6</b> crome in ogni battuta", "6 : 3 = <b>2 movimenti</b>"][f], anim);
    if (anim && f === 1) qa(".ev").forEach((e, i) => dopo(300 + i * 450, () => salta(e)));
    if (anim && f === 2) qa(".mov").forEach((m, i) => dopo(300 + i * 700, () => salta(m)));
    ascoltaNelTesto(this);
  }
});

/* ---------- 4. Contare il 6/8 ---------- */
PASSI.push({
  cap: 1, breve: "Contare in 6/8", titolo: "Come si conta il 6/8",
  punti: [
    `<b>Lento</b>: si contano le sei crome. Più forte sull'<b>1</b> e un po' anche sul <b>4</b>: «<b>1</b> 2 3 <b>4</b> 5 6». ${ASCOLTA("lento", "▶ Ascolta")}`,
    `<b>Veloce</b>: si contano i due movimenti: «<b>1</b>-e-a <b>2</b>-e-a». Il direttore batte in <b>due</b>. ${ASCOLTA("veloce", "▶ Ascolta")}`,
    `È il tempo della <b>tarantella</b> e di tante <b>ninne nanne</b>. ${ASCOLTA("tarantella", "▶ Come una tarantella")} ${ASCOLTA("ninna", "▶ Come una ninna nanna")}`
  ],
  quaderno: "<p>Il 6/8 lento si conta in <b>sei</b> (1 2 3 4 5 6), veloce in <b>due</b> (1-e-a 2-e-a).</p>",
  crea() {
    svg(VB, `<g class="scena"></g>`);
    strumenti([{ t: "🐢 In sei", fn: () => this.lento() }, { t: "🐇 In due", fn: () => this.veloce() }, { t: "💃 Tarantella", fn: () => this.tarantella() }, { t: "🌙 Ninna nanna", fn: () => this.ninna() }]);
  },
  disegna(quale) {
    fermaTutto();
    const M = { crome: [...C3(0, 0, 0), ...C3(0, 0, 0)], tarantella: [...C3(4, 3, 4), ...C3(2, 1, 0), ["q", 3], ["8", 1], ["q.", 2]], ninna: [["q", 4], ["8", 3], ["q", 2], ["8", 1], ["q.", 2], ["q.", 0]] };
    const due = quale === "tarantella" || quale === "ninna";
    scena(this, EV(M[quale === "sei" || quale === "due" ? "crome" : quale]), { r: due ? RIGO_LARGO() : null, tempo: "6/8", m: 2, ub: 1.5, x0: due ? 205 : 250, x1: due ? 980 : 930, parti: 3, file: ["mov"], y: 285, contaTutto: quale === "sei", sill: ["1", "e", "a"] });
  },
  lento() { this.disegna("sei"); suonaScena(this.B, { sec: 2.1, sudd: true }); cart("Lento: <b>1</b> 2 3 <b>4</b> 5 6", false); },
  veloce() { this.disegna("due"); suonaScena(this.B, { sec: 0.9, sudd: true }); cart("Veloce: <b>1</b>-e-a <b>2</b>-e-a", false); },
  tarantella() { this.disegna("tarantella"); suonaScena(this.B, { sec: 0.72 }); cart("Veloce e saltellante", false); },
  ninna() { this.disegna("ninna"); suonaScena(this.B, { sec: 1.7 }); cart("Lento e cullante", false); },
  fase(f, anim) {
    this.disegna(["sei", "due", "tarantella"][f]);
    cart(["Lento: si conta fino a <b>6</b>", "Veloce: si conta in <b>2</b>", "Tarantelle e ninne nanne"][f], anim); ascoltaNelTesto(this);
  }
});

/* ---------- 5. 3/4 o 6/8? ---------- */
PASSI.push({
  cap: 1, breve: "3/4 o 6/8?", titolo: "Sei crome: 3/4 o 6/8?",
  punti: [
    `Anche in <b>3/4</b> ci stanno sei crome! Ma sono <b>3 movimenti</b> da 2 crome: le travi le uniscono a <b>due a due</b>. ${ASCOLTA("asc", "▶ Ascolta", "3")}`,
    `In <b>6/8</b> sono <b>2 movimenti</b> da 3 crome: le travi le uniscono a <b>tre a tre</b>. ${ASCOLTA("asc", "▶ Ascolta", "6")}`,
    "Stesso numero di note, <b>accenti diversi</b>: guarda le travi e ascolta dove cade il forte."
  ],
  quaderno: "<p><b>3/4</b> = 3 movimenti da 2 crome (semplice). <b>6/8</b> = 2 movimenti da 3 crome (composto).</p>",
  crea() {
    svg(VB, `<g class="scena"></g>`);
    strumenti([{ gruppo: ["3/4", "6/8"].map(t => ({ t, fn: () => this.asc(t[0]) })), id: "g34" }, { t: "▶ Uno dopo l'altro", cls: "forte", fn: () => { this.asc("3"); dopo(7200, () => this.asc("6")); } }]);
  },
  disegna(k) {
    fermaTutto();
    if (k === "3") scena(this, EV([["8t", 0], ["8", 0], ["8t", 0], ["8", 0], ["8t", 0], ["8", 0]]), { tempo: "3/4", m: 3, parti: 2, file: ["mov"], y: 285 });
    else scena(this, EV([...C3(0, 0, 0), ...C3(0, 0, 0)]), { tempo: "6/8", m: 2, ub: 1.5, parti: 3, file: ["mov"], y: 285 });
    document.querySelectorAll("#g34 .btn").forEach((b, i) => b.classList.toggle("on", (i === 0) === (k === "3")));
    cart(k === "3" ? "3/4: <b>3</b> movimenti da 2 crome" : "6/8: <b>2</b> movimenti da 3 crome", false);
  },
  // le crome vanno alla stessa velocità nei due tempi; la battuta si ripete
  asc(k) { this.disegna(k); const cr = 0.5, m = cr * (k === "3" ? 2 : 3); suonaScena(this.B, { sec: m, insieme: true }); suonaScena(this.B, { sec: m, da: 6 * cr, insieme: true }); },
  fase(f, anim) { this.disegna(f === 0 ? "3" : "6"); if (anim) qa(".mov").forEach((m, i) => dopo(250 + i * 600, () => salta(m))); ascoltaNelTesto(this); }
});

/* ---------- 6. Le figure nel 6/8 ---------- */
const CELLE68 = [
  { n: "semiminima col punto", ev: p => [["q.", p]] },
  { n: "tre crome", ev: p => C3(p, p, p) },
  { n: "semiminima e croma", ev: p => [["q", p], ["8", p]] },
  { n: "croma e semiminima", ev: p => [["8", p], ["q", p]] },
  { n: "pausa di semiminima e croma", ev: p => [["qr", p], ["8", p]] }
];
PASSI.push({
  cap: 1, breve: "Le figure nel 6/8", titolo: "Che cosa sta in un movimento",
  punti: [
    `Un movimento di 6/8 è fatto di <b>3 crome</b>. Una sola nota che lo riempie è la <b>semiminima col punto</b>. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `Due crome si possono unire: <b>semiminima e croma</b>, lunga e breve. È il ritmo più tipico del 6/8. ${ASCOLTA("asc", "▶ Ascolta", "2")}`,
    `Una <b>minima col punto</b> riempie <b>tutta</b> la battuta: 6 crome. ${ASCOLTA("minima", "▶ Ascolta")}`,
    "Prova tu: tocca una casella per cambiare il ritmo di quel movimento."
  ],
  quaderno: "<p>In 6/8: semiminima col punto = <b>1 movimento</b>; semiminima + croma = 1 movimento; minima col punto = <b>2 movimenti</b> (tutta la battuta).</p>",
  crea() {
    this.d = this.d || [2, 1];
    svg(VB, `<g class="scena"></g>`);
    strumenti([{ t: "🎲 Mescola", fn: () => { this.d = [caso([0, 1, 2, 3, 4]), caso([0, 1, 2, 3])]; this.disegna(); } }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => suonaScena(this.B, { sec: 1.3 }) }, { suggerimento: "Tocca una casella per cambiarla" }]);
  },
  disegna() {
    fermaTutto();
    scena(this, EV([...CELLE68[this.d[0]].ev(0), ...CELLE68[this.d[1]].ev(0)]), { tempo: "6/8", m: 2, ub: 1.5, parti: 3, file: ["barre", "mov"], valori: false });
    let s = ""; qa(".mov").forEach(m => { const r = m.querySelector("rect"), x = +r.getAttribute("x"), w = +r.getAttribute("width"); s += `<text class="notina" x="${x + w / 2}" y="384">${CELLE68[this.d[+m.dataset.b]].n}</text><rect class="colpo cambia" data-b="${m.dataset.b}" x="${x}" y="260" width="${w}" height="132"/>`; });
    q1(".scena").insertAdjacentHTML("beforeend", s);
    qa(".cambia").forEach(c => c.addEventListener("click", () => { const b = +c.dataset.b; this.d[b] = (this.d[b] + 1) % (b ? 4 : 5); this.disegna(); }));
    cart("Ogni movimento = <b>3 crome</b>", false);
  },
  asc(n) { this.d = [+n, +n]; this.disegna(); cart(`<b>${CELLE68[+n].n}</b>`, false); suonaScena(this.B, { sec: 1.3 }); },
  disegnaMinima() { fermaTutto(); scena(this, EV([["h.", 0]]), { tempo: "6/8", m: 2, ub: 1.5, parti: 3, file: ["barre", "mov"], valori: false }); cart("<b>Minima col punto</b> = tutta la battuta", false); },
  minima() { this.disegnaMinima(); suonaScena(this.B, { sec: 1.3 }); },
  fase(f, anim) {
    if (f === 2) this.disegnaMinima();
    else { this.d = [[0, 0], [2, 2], null, [2, 1]][f]; this.disegna(); if (f < 2) cart(`<b>${CELLE68[this.d[0]].n}</b>`, anim); }
    ascoltaNelTesto(this);
  }
});

/* ---------- 7. 9/8 e 12/8 ---------- */
PASSI.push({
  cap: 2, breve: "9/8 e 12/8", titolo: "Gli altri tempi composti",
  punti: [
    `<b>9/8</b>: nove crome, 9 : 3 = <b>3 movimenti</b>. È <b>ternario</b>. ${ASCOLTA("asc", "▶ Ascolta", "3")}`,
    `<b>12/8</b>: dodici crome, 12 : 3 = <b>4 movimenti</b>. È <b>quaternario</b>. ${ASCOLTA("asc", "▶ Ascolta", "4")}`,
    "La <b>regola</b>: se il numero sopra è 6, 9 o 12, il tempo è <b>composto</b>. <b>Dividi per 3</b> e trovi i movimenti."
  ],
  quaderno: "<p>Nei tempi composti il numero sopra è <b>6, 9 o 12</b>. Diviso per <b>3</b> dà i movimenti: 6/8 = 2 · 9/8 = 3 · 12/8 = 4.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: [2, 3, 4].map(m => ({ t: m * 3 + "/8", fn: () => this.asc(m) })), id: "g98" }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => suonaScena(this.B, { sec: 1, sudd: true }) }]); },
  disegna(m) {
    fermaTutto(); let ev = []; for (let b = 0; b < m; b++) ev.push(...[C3(0, 1, 2), C3(3, 2, 1), C3(2, 1, 0), C3(1, 2, 0)][b]);
    scena(this, EV(ev), { r: RIGO_LARGO(), tempo: m * 3 + "/8", m, ub: 1.5, x0: 215, x1: 980, parti: 3, file: ["mov"], y: 285, extra: `<text class="titoletto" x="600" y="378">${m * 3} : 3 = ${m} movimenti</text>` });
    document.querySelectorAll("#g98 .btn").forEach((b, i) => b.classList.toggle("on", i + 2 === m));
    cart(`<b>${m * 3}/8</b> · ${m} movimenti · ${{ 2: "binario", 3: "ternario", 4: "quaternario" }[m]}`, false);
  },
  asc(m) { this.disegna(+m); suonaScena(this.B, { sec: 1, sudd: true }); },
  fase(f, anim) { this.disegna([3, 4, 2][f]); ascoltaNelTesto(this); }
});

/* ---------- 8. La tabella ---------- */
PASSI.push({
  cap: 2, breve: "La tabella", titolo: "Semplici e composti a confronto",
  punti: [
    "Ogni tempo semplice ha un <b>compagno</b> composto con lo <b>stesso numero di movimenti</b>.",
    "Per passare dal semplice al composto: numero sopra <b>× 3</b>, numero sotto <b>× 2</b>. Così 2/4 diventa 6/8.",
    "Tocca un tempo per ascoltarlo."
  ],
  quaderno: "<p>Copia la tabella: 2/4 → 6/8 · 3/4 → 9/8 · 4/4 → 12/8.</p>",
  crea() {
    let s = `<text class="titoletto" x="470" y="46">SEMPLICE</text><text class="titoletto" x="780" y="46">COMPOSTO</text><text class="notina" x="470" y="72">movimento in 2</text><text class="notina" x="780" y="72">movimento in 3</text>`;
    [[2, "Binario", "2 movimenti"], [3, "Ternario", "3 movimenti"], [4, "Quaternario", "4 movimenti"]].forEach(([m, n, q], i) => {
      const y = 92 + i * 106;
      s += `<text class="titoletto sx" x="60" y="${y + 44}">${n}</text><text class="notina sx" x="60" y="${y + 70}">${q}</text>`;
      [[m + "/4", 470, "s"], [m * 3 + "/8", 780, "c"]].forEach(([t, x, k]) => s += `<g class="cella-t" data-m="${m}" data-k="${k}" style="cursor:pointer"><rect class="tab-r" x="${x - 120}" y="${y}" width="240" height="94" rx="14"/><text class="numerone" x="${x}" y="${y + 66}">${t}</text></g>`);
      s += `<g class="vela nascosto frecce"><path class="guida-l" d="M598 ${y + 47} H652 M640 ${y + 37} L652 ${y + 47} L640 ${y + 57}"/></g>`;
    });
    svg(VB, s);
    qa(".cella-t").forEach(c => c.addEventListener("click", () => this.suona(c)));
    strumenti([{ suggerimento: "Tocca un tempo per ascoltarlo" }]);
  },
  suona(c) {
    fermaTutto(); const m = +c.dataset.m, k = c.dataset.k, n = k === "s" ? 2 : 3, mov = 0.9; let s = 0;
    salta(c.querySelector("text"));
    for (let g = 0; g < 2; g++) for (let b = 0; b < m; b++) { const q = 0.3 + (g * m + b) * mov; colpoLivello(ACCENTI[m][b], q);
      for (let j = 0; j < n; j++) suonaTenuto(nota("violino", [0, 2, 1][j]).midi, q + j * mov / n, mov / n, j ? .6 : VOL[ACCENTI[m][b]]);
      dopo(q * 1000, () => cart(`<b>${k === "s" ? m + "/4" : m * 3 + "/8"}</b> · ${b + 1}`, false)); }
  },
  fase(f, anim) { fermaTutto(); qa(".frecce").forEach(x => mostra(x, f >= 1)); cart(["Stessi movimenti, divisione diversa", "Sopra × 3, sotto × 2", "Tocca un tempo"][f], anim); }
});

/* ---------- 9. La duina ---------- */
PASSI.push({
  cap: 2, breve: "La duina", titolo: "Un gruppo irregolare: la duina",
  punti: [
    `In un movimento composto ci stanno <b>3</b> crome. ${ASCOLTA("asc", "▶ Ascolta", "3")}`,
    `Se invece ne vogliamo solo <b>2</b>, uguali, si scrive un <b>2</b> sopra: è una <b>duina</b>, 2 note al posto di 3. ${ASCOLTA("asc", "▶ Ascolta", "2")}`,
    "È il <b>contrario</b> della terzina: la terzina porta il 3 nei tempi semplici, la duina porta il 2 nei tempi composti."
  ],
  quaderno: "<p><b>Duina</b>: gruppo irregolare dei tempi composti, 2 note al posto di 3 della stessa figura.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Ascolta e conta", cls: "forte", fn: () => suonaScena(this.B, { sec: 1.3 }) }]); },
  disegna(k) {
    fermaTutto(); const D = { grp: { n: 2, di: 3 } };
    scena(this, EV(k === 3 ? [...C3(0, 0, 0), ...C3(0, 0, 0)] : [...C3(0, 0, 0), ["8t", 0, D], ["8", 0]]), { tempo: "6/8", m: 2, ub: 1.5, parti: [3, k], file: ["barre", "mov"], valori: false });
    cart(k === 3 ? "3 crome: divisione regolare" : "Duina: <b>2</b> crome al posto di 3", false);
  },
  asc(k) { this.disegna(+k); suonaScena(this.B, { sec: 1.3 }); },
  fase(f, anim) { this.disegna(f === 0 ? 3 : 2); if (anim && f) dopo(300, () => salta(q1(".vf-gruppo-irr"))); if (f === 2) cart("Terzina e duina: una il contrario dell'altra", anim); ascoltaNelTesto(this); }
});

/* ---------- 10. Semplice o composto? ---------- */
const MEL_S = [[0, 2], [4, 2], [3, 1], [2, 0]], MEL_C = [[0, 1, 2], [4, 3, 2], [3, 2, 1], [2, 1, 0]];
PASSI.push(passoQuiz({
  cap: 3, breve: "Semplice o composto?", titolo: "Semplice o composto?",
  punti: ["A volte <b>vedi</b> l'indicazione di tempo, a volte <b>ascolti</b> soltanto. Il tempo è semplice o composto?", "Se vedi: guarda il numero <b>sopra</b>. Se ascolti: ogni movimento si divide in <b>due</b> o in <b>tre</b>?"],
  quaderno: "<p>Sopra 2, 3, 4 → <b>semplice</b>. Sopra 6, 9, 12 → <b>composto</b>.</p>",
  opzioni: [["semplice", "s"], ["composto", "c"]], domanda: "Semplice o composto?",
  nuova: q => { q.k = caso(["s", "c"]); q.m = caso([2, 3, 4]); q.senti = Math.random() < .5; q.chiave = q.k + q.m + q.senti; return q.k; },
  disegna(q, risolta) {
    const t = q.k === "s" ? q.m + "/4" : q.m * 3 + "/8", ev = [];
    for (let b = 0; b < q.m; b++) q.k === "s" ? ev.push(["8t", MEL_S[b][0]], ["8", MEL_S[b][1]]) : ev.push(...C3(...MEL_C[b]));
    if (risolta) { scena(q, EV(ev), { r: RIGO_LARGO(), tempo: t, m: q.m, ub: q.k === "s" ? 1 : 1.5, x0: 215, x1: 980, parti: q.k === "s" ? 2 : 3, file: ["mov"], y: 285 }); return; }
    scena(q, EV(ev), { m: q.m, ub: q.k === "s" ? 1 : 1.5, parti: q.k === "s" ? 2 : 3, file: [] });
    q1(".scena").innerHTML = q.senti ? `<text x="500" y="200" text-anchor="middle" font-size="120">👂</text><text class="titoletto" x="500" y="290">Premi «Ascolta»</text>` : `<text class="numerone" style="font-size:190px" x="500" y="270">${t}</text>`;
  },
  ascolta: q => { fermaTutto(); const s = 1; suonaScena(q.B, { sec: s, insieme: true, sudd: true }); suonaScena(q.B, { sec: s, da: q.m * s, insieme: true, sudd: true }); },
  giusto: q => q.k === "s" ? `${q.m}/4: ogni movimento in 2` : `${q.m * 3}/8: ogni movimento in 3`,
  sbagliato: q => q.senti ? "Riascolta: tra un colpo forte e l'altro conta le note" : "Guarda il numero sopra: si può dividere in gruppi di 3?"
}));

/* ---------- 11. Esempi ---------- */
PASSI.push(passoEsempi({
  cap: 3,
  esempi: [
    { testo: "6/8: tre crome, poi una <b>semiminima col punto</b>.", ev: [...C3(0, 1, 2), ["q.", 1]], o: { tempo: "6/8", m: 2, ub: 1.5, parti: 3, file: ["mov"], y: 285 }, sec: 1.2 },
    { testo: "6/8: <b>semiminima e croma</b> due volte, lunga-breve, lunga-breve.", ev: [["q", 2], ["8", 1], ["q", 0], ["8", 1]], o: { tempo: "6/8", m: 2, ub: 1.5, parti: 3, file: ["mov"], y: 285 }, sec: 1.2 },
    { testo: "6/8 in due battute: la seconda è una sola <b>minima col punto</b>.", ev: [["q", 0], ["8", 1], ...C3(2, 3, 4), ["h.", 2]], o: { r: RIGO_LARGO(), tempo: "6/8", m: 2, ub: 1.5, x0: 205, x1: 980, parti: 3, file: ["mov"], y: 285 }, sec: 1.2 },
    { testo: "9/8: tre movimenti, tutti <b>col punto</b> o da tre crome.", ev: [["q.", 0], ...C3(2, 1, 0), ["q.", 2]], o: { tempo: "9/8", m: 3, ub: 1.5, parti: 3, file: ["mov"], y: 285 }, sec: 1.2 }
  ],
  quaderno: "<p>Copia le battute e cerchia i <b>movimenti</b>: ogni cerchio deve contenere il valore di 3 crome.</p>"
}));

/* ---------- 12. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Tempo composto", "ogni movimento si divide in <b>tre</b> parti uguali. (Tempo semplice: in due.)"],
  [2, "Il movimento", "vale una figura col punto: semiminima col punto = 3 crome."],
  [3, "6/8", "6 crome in ogni battuta, a gruppi di 3. I movimenti sono 2: tempo composto binario."],
  [7, "9/8 e 12/8", "9 : 3 = 3 movimenti (ternario) · 12 : 3 = 4 movimenti (quaternario)."],
  [5, "3/4 e 6/8", "tutti e due hanno 6 crome: 3/4 = 3 movimenti da 2; 6/8 = 2 movimenti da 3."],
  [8, "Dal semplice al composto", "2/4 → 6/8 · 3/4 → 9/8 · 4/4 → 12/8 (sopra × 3, sotto × 2)."],
  [6, "Figure in 6/8", "semiminima col punto = 1 movimento; minima col punto = 2 movimenti."],
  [9, "Duina", "gruppo irregolare: 2 note al posto di 3."]
], [["lettura-ritmica.html", "👏 Lettura ritmica"], ["tempi-semplici.html", "📖 I tempi semplici"], ["gruppi-irregolari.html", "📖 I gruppi irregolari"]]));

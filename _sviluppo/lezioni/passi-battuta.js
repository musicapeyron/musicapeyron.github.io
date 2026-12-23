/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "La regola", colore: "var(--c0)" },
  { nome: "Costruire", colore: "var(--c1)" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const totale = ev => ev.reduce((s, e) => s + valore(e.fig, e.punti || 0), 0);
const contoTesto = ev => ev.map(e => num(valore(e.fig, e.punti || 0))).join(" + ") + (ev.length > 1 ? " = " + num(totale(ev)) : "");

/* una battuta che può essere anche incompleta o troppo piena: sotto si vedono le barre delle durate e i movimenti da riempire */
function battutaLibera(passo, ev, m, o = {}) {
  const r = RIGO(), tot = totale(ev), n = Math.max(m, Math.ceil(tot - 1e-9)), yb = 268, ym = 316;
  const B = Battute(r, ev.length ? ev : [], { x0: 250, x1: 930, num: n, barre: yb, senzaFine: !!o.aperta });
  B.nb = 1; B.mw = 680; B.padL = 46; B.padR = 26; B.u = (B.mw - 72) / n; B.x = t => 250 + 46 + t * B.u;
  B.m = n; B.ub = 1; B.acc = ACCENTI[n] || [...ACCENTI[4], "d", "d"]; B.nMov = Math.ceil(Math.max(m, tot) - 1e-9); B.i0 = 0; B.b0 = 0; B.dove = ".scena"; B.parti = () => 1; B.tot = Math.max(tot, m);
  passo.B = B;
  let s = svgRigo(r, { spazi: true }) + svgBattute(B, { tempo: m + "/4" });
  for (let b = 0; b < m; b++) { const x = B.x(b) + 2; s += `<g class="mov" data-b="${b}"><rect x="${x}" y="${ym}" width="${B.u - 8}" height="44" rx="9"/><text x="${x + B.u / 2 - 4}" y="${ym + 31}">${b + 1}</text></g>`; }
  if (!o.senzaAiuto) {
    if (tot < m - 1e-9) { const x = B.x(tot), w = (m - tot) * B.u - 5; s += `<rect class="manca" x="${x}" y="${yb}" width="${w}" height="26" rx="6"/><text class="t-manca" x="${x + w / 2}" y="${yb + 20}">${w > 90 ? (m - tot <= 1 ? "manca " : "mancano ") : ""}${num(m - tot)}</text>`; }
    if (tot > m + 1e-9) { const x = B.x(m), w = (tot - m) * B.u - 5; s += `<rect class="troppo" x="${x}" y="58" width="${w + 8}" height="304" rx="10"/><text class="t-troppo" x="${x + w / 2 + 4}" y="${ym + 31}">${w > 100 ? "di troppo: " : "+"}${num(tot - m)}</text>`; }
  }
  if (o.somma !== false && ev.length) s += `<text class="somma" x="590" y="400" text-anchor="middle">${contoTesto(ev)}</text>`;
  q1(".scena").innerHTML = s; vfRiempi();
  if (o.senzaAiuto) qa(".barra").forEach(b => b.style.opacity = 0);
  return B;
}

/* ---------- 1. La scatola ---------- */
PASSI.push({
  cap: 0, breve: "La scatola", titolo: "La battuta è come una scatola",
  punti: [
    "La <b>battuta</b> è lo spazio fra due <b>stanghette</b>. Immaginala come una scatola da riempire.",
    "L'indicazione di tempo dice <b>quanto è grande</b> la scatola: in <b>4/4</b> ci stanno <b>4 movimenti</b> da una semiminima.",
    "Si riempie con <b>note</b> e <b>pause</b>: la <b>somma</b> dei valori deve fare <b>esattamente 4</b>.",
    `Si può riempire in tantissimi modi. L'importante è che il conto torni! ${ASCOLTA("altri", "▶ Un altro modo")}`
  ],
  quaderno: "<p>La <b>somma</b> dei valori di note e pause in una battuta deve essere uguale al numero di movimenti del tempo: in 4/4 deve fare <b>4</b>.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "🎲 Un altro modo", fn: () => this.altri() }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => { if (!this.B.ev.length) this.altri(); else suonaScena(this.B, { sec: .85 }); } }]); },
  MODI: [["q", "q", "q", "q"], ["h", "h"], ["w"], ["h", "q", "q"], ["q", "h", "q"], ["q", "q", "h"], ["8", "8", "q", "h"], ["h.", "q"], ["q", "qr", "h"], ["h", "8", "8", "q"], ["q.", "8", "h"], ["hr", "q", "q"]],
  altri() {
    let i; do { i = Math.floor(Math.random() * this.MODI.length); } while (i === this.u); this.u = i;
    const P = [0, 2, 1, 3, 2]; battutaLibera(this, conTravi(EV(this.MODI[i].map((f, k) => [f, P[k]]))), 4); cart("Il conto torna: <b>4</b>", false); suonaScena(this.B, { sec: .85 });
  },
  fase(f, anim) {
    fermaTutto();
    battutaLibera(this, f < 2 ? [] : EV(f === 2 ? [["q", 0], ["q", 2], ["h", 1]] : [["h", 1], ["q", 2], ["q", 0]]), 4, { senzaAiuto: f === 0 });
    qa(".mov").forEach(m => { m.classList.add("vela"); mostra(m, f >= 1); });
    if (anim && f === 1) qa(".mov").forEach((m, i) => dopo(300 + i * 550, () => salta(m)));
    cart(["Una scatola fra due stanghette", "4/4: posto per <b>4 movimenti</b>", "1 + 1 + 2 = <b>4</b>: giusto!", "Tanti modi, sempre <b>4</b>"][f], anim); ascoltaNelTesto(this);
  }
});

/* ---------- 2. Giusta, corta, lunga ---------- */
PASSI.push({
  cap: 0, breve: "Il conto deve tornare", titolo: "Né di più, né di meno",
  punti: [
    "<b>Giusta</b>: minima, semiminima, semiminima. 2 + 1 + 1 = <b>4</b>.",
    "<b>Troppo corta</b>: minima e semiminima. 2 + 1 = 3: <b>manca</b> 1 movimento. Una battuta non può restare con un buco: se c'è silenzio, si scrive la <b>pausa</b>.",
    "<b>Troppo lunga</b>: due minime e una semiminima. 2 + 2 + 1 = 5: c'è 1 movimento <b>di troppo</b>."
  ],
  quaderno: "<p>Se la somma è <b>minore</b>, manca qualcosa: si aggiunge una nota o una pausa. Se è <b>maggiore</b>, c'è una figura di troppo.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ["giusta", "troppo corta", "troppo lunga"].map((t, i) => ({ t, fn: () => vai(passo, i, false) })), id: "gGiu" }]); },
  fase(f, anim) {
    fermaTutto(); battutaLibera(this, EV([[["h", 0], ["q", 2], ["q", 1]], [["h", 0], ["q", 2]], [["h", 0], ["h", 2], ["q", 1]]][f]), 4);
    document.querySelectorAll("#gGiu .btn").forEach((b, i) => b.classList.toggle("on", i === f));
    cart(["Giusta: <b>4</b> movimenti", "Troppo corta: <b>3</b>, ne manca 1", "Troppo lunga: <b>5</b>, 1 di troppo"][f], anim);
  }
});

/* ---------- 3. Completare ---------- */
const MANCA = [
  { ev: ["h", "q"], piu: ["q", "qr"] }, { ev: ["q", "q"], piu: ["h", "hr"] }, { ev: ["h", "q", "8"], piu: ["8", "8r"] }, { ev: ["q", "8", "8", "q"], piu: ["q", "qr"] }, { ev: ["h."], piu: ["q", "qr"] }, { ev: ["q.", "h"], piu: ["8", "8r"] }
];
PASSI.push({
  cap: 1, breve: "Completare", titolo: "Completare una battuta",
  punti: [
    "Manca qualcosa? <b>Somma</b> quello che c'è: 2 + 1 = 3.",
    "Fai la <b>sottrazione</b>: 4 − 3 = <b>1</b>. Manca 1 movimento.",
    "Cerca la figura che vale <b>1</b>: la <b>semiminima</b>. Oppure, se vuoi il silenzio, la <b>pausa di semiminima</b>.",
    "Prova tu: quale figura completa la battuta?"
  ],
  quaderno: "<p>Per completare: <b>sommo</b> i valori che ci sono, <b>sottraggo</b> dal totale, scelgo la figura (o la pausa) che vale quanto manca.</p>",
  crea() {
    svg(VB, `<g class="scena"></g>`); this.i = 0;
    strumenti([{ gruppo: ["h", "q", "8", "hr", "qr", "8r"].map(f => ({ t: miniFig(f[0], f[1] === "r"), title: f[1] === "r" ? NOME_PAUSA[f[0]] : NOME_FIG[f[0]], fn: () => this.metti(f) })), id: "gMan" }, { t: "↻ Un'altra", fn: () => { let j; do { j = Math.floor(Math.random() * MANCA.length); } while (j === this.i); if (fase < 3) vai(passo, 3, false); this.carica(j); } }, { suggerimento: "Scegli la figura che manca" }]);
  },
  posti: [0, 2, 1, 2, 3],
  carica(i) { fermaTutto(); this.i = i; this.fatta = false; battutaLibera(this, conTravi(EV(MANCA[i].ev.map((f, k) => [f, this.posti[k]]))), 4); cart("Quale figura manca?", false); },
  metti(f) {
    if (fase < 3) vai(passo, 3, false);
    if (this.fatta) return;
    const M = MANCA[this.i], ev = conTravi(EV([...M.ev, f].map((x, k) => [x, this.posti[k]]))), tot = totale(ev);
    battutaLibera(this, ev, 4); const nome = f[1] === "r" ? NOME_PAUSA[f[0]] : NOME_FIG[f[0]];
    if (Math.abs(tot - 4) < 1e-9) { this.fatta = true; cart(`<b>Giusto!</b> ${nome}: il conto torna`, false); dopo(400, () => suonaScena(this.B, { sec: .85 })); }
    else { cart(tot > 4 ? `${nome}: è <b>troppo</b>` : `${nome}: non <b>basta</b>`, false); const i = this.i; dopo(1900, () => this.carica(i)); }
  },
  fase(f, anim) {
    this.carica(0);
    if (f === 2) { battutaLibera(this, EV([["h", 0], ["q", 2], ["q", 1]]), 4); }
    cart(["2 + 1 = <b>3</b>", "4 − 3 = <b>1</b>", "Semiminima (o la sua pausa)", "Quale figura manca?"][f], anim);
  }
});

/* ---------- 4. Un altro tempo, un'altra scatola ---------- */
PASSI.push({
  cap: 1, breve: "2/4 e 3/4", titolo: "Un altro tempo, un'altra scatola",
  punti: [
    `In <b>3/4</b> la scatola è più piccola: la somma deve fare <b>3</b>. ${ASCOLTA("asc")}`,
    `In <b>2/4</b> deve fare <b>2</b>. La minima da sola basta! ${ASCOLTA("asc")}`,
    "Attenzione: la <b>semibreve</b> vale 4, quindi in 2/4 e in 3/4 <b>non ci sta</b>. Per una battuta tutta in silenzio, invece, si usa la <b>pausa di semibreve</b>, anche in 2/4 e in 3/4."
  ],
  quaderno: "<p>In <b>2/4</b> la somma fa 2, in <b>3/4</b> fa 3, in <b>4/4</b> fa 4. La pausa di semibreve indica una <b>battuta intera</b> di silenzio, anche in 2/4 e in 3/4.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: [2, 3, 4].map(m => ({ t: m + "/4", fn: () => { this.disegna(m); this.asc(); } })), id: "gT4" }, { t: "🎲 Un altro modo", fn: () => { this.disegna(this.m); this.asc(); } }]); },
  MODI: { 2: [["h"], ["q", "q"], ["8", "8", "q"], ["q", "8", "8"], ["q.", "8"], ["q", "qr"]], 3: [["h", "q"], ["q", "q", "q"], ["h."], ["q", "h"], ["8", "8", "q", "q"], ["q", "8", "8", "q"], ["h", "qr"]], 4: [["h", "h"], ["q", "q", "h"], ["w"], ["h.", "q"], ["q", "8", "8", "h"]] },
  disegna(m, i) {
    this.m = m; const M = this.MODI[m]; if (i === undefined) do { i = Math.floor(Math.random() * M.length); } while (i === this.u); this.u = i;
    fermaTutto(); battutaLibera(this, conTravi(EV(M[i].map((f, k) => [f, [0, 2, 1, 2][k]]))), m);
    document.querySelectorAll("#gT4 .btn").forEach((b, k) => b.classList.toggle("on", k + 2 === m)); cart(`<b>${m}/4</b>: la somma fa <b>${m}</b>`, false);
  },
  asc() { suonaScena(this.B, { sec: .85 }); },
  fase(f, anim) {
    if (f < 2) this.disegna([3, 2][f], 0);
    else { fermaTutto(); this.m = 3; battutaLibera(this, EV([["w", 1]]), 3); document.querySelectorAll("#gT4 .btn").forEach((b, k) => b.classList.toggle("on", k === 1)); cart("In 3/4 la semibreve <b>non ci sta</b>", anim); }
    ascoltaNelTesto(this);
  }
});

/* ---------- 5. Far vedere i movimenti ---------- */
PASSI.push({
  cap: 1, breve: "Far vedere i movimenti", titolo: "Far vedere i movimenti",
  punti: [
    `Una battuta giusta si deve anche <b>leggere bene</b>: chi suona deve vedere subito dove comincia ogni <b>movimento</b>. ${ASCOLTA("asc")}`,
    "Per questo le <b>travi</b> uniscono le crome e le semicrome dello <b>stesso movimento</b>: due crome insieme, quattro semicrome insieme.",
    "Senza ordine il conto è giusto, ma non si capisce dove cade il 2 o il 3. Prova con i pulsanti: <b>in ordine</b> e <b>in disordine</b>."
  ],
  quaderno: "<p>Le travi di solito uniscono le note dello <b>stesso movimento</b> (1 movimento = 2 crome = 4 semicrome): così la battuta si legge meglio.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ["in ordine", "in disordine"].map((t, i) => ({ t, fn: () => this.disegna(i) })), id: "gOrd" }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => this.asc() }]); },
  disegna(k) {
    fermaTutto();
    let ev = EV([["8", 0], ["8", 1], ["8", 2], ["16", 3], ["16", 2], ["8", 1], ["8", 0]]);
    if (k === 0) ev = conTravi(ev); else ev.forEach((e, i) => e.trave = [1, 2, 4, 5].includes(i));
    scena(this, ev, { tempo: "3/4", m: 3, parti: 2, file: ["barre", "mov"] });
    document.querySelectorAll("#gOrd .btn").forEach((b, i) => b.classList.toggle("on", i === k));
    cart(k === 0 ? "Ogni trave = <b>un movimento</b>" : "Stesse note, ma dove sono i movimenti?", false);
  },
  asc() { suonaScena(this.B, { sec: 1.1 }); },
  fase(f, anim) { this.disegna(f === 2 ? 1 : 0); if (anim && f === 1) qa(".mov").forEach((m, i) => dopo(300 + i * 600, () => salta(m))); ascoltaNelTesto(this); }
});

/* ---------- 6. Costruisci tu ---------- */
PASSI.push({
  cap: 2, breve: "Costruisci tu", titolo: "Costruisci tu",
  punti: ["Scegli il <b>tempo</b>, poi aggiungi figure e pause finché la battuta è <b>piena</b>. Se una figura è troppo lunga, non entra. Quando il conto torna, ascoltala!"],
  quaderno: "<p>Costruisci sul quaderno 3 battute in 4/4, 2 in 3/4 e 2 in 2/4. Sotto ogni figura scrivi il suo valore e controlla la somma.</p>",
  crea() {
    this.m = this.m || 4; this.L = this.L || []; this.pausa = false; svg(VB, `<g class="scena"></g>`);
    strumenti([
      { gruppo: [2, 3, 4].map(m => ({ t: m + "/4", cls: m === this.m ? "on" : "", fn: el => { segna("gCos", el); this.m = m; this.L = []; this.disegna(); } })), id: "gCos" },
      { gruppo: ["w", "h", "q", "8", "16"].map(f => ({ t: miniFig(f), title: NOME_FIG[f], fn: () => this.metti(f, false) })), id: "gFigC" },
      { gruppo: ["w", "h", "q", "8", "16"].map(f => ({ t: miniFig(f, true), title: NOME_PAUSA[f], fn: () => this.metti(f, true) })), id: "gPauC" },
      { t: "⌫", title: "Togli l'ultima", fn: () => { this.L.pop(); this.disegna(); } }, { t: "▶", title: "Ascolta", cls: "forte", fn: () => this.L.length && suonaScena(this.B, { sec: .9 }) }
    ]);
    this.disegna();
  },
  disegna() {
    fermaTutto(); const P = [0, 2, 1, 3, 2, 1, 0, 2, 3, 4, 3, 2, 1, 2, 3, 2];
    const ev = conTravi(this.L.map(([f, p], i) => ({ fig: f, pausa: p, punti: 0, p: P[i % P.length] }))), tot = totale(ev);
    battutaLibera(this, ev, this.m, { somma: this.L.length <= 9 });
    cart(!this.L.length ? `Battuta vuota: servono <b>${this.m}</b> movimenti` : Math.abs(tot - this.m) < 1e-9 ? "<b>Piena!</b> Il conto torna" : `${num(tot)} su ${this.m} <span class="piccolo">· ${this.m - tot <= 1 ? "manca" : "mancano"} ${num(this.m - tot)}</span>`, false);
  },
  metti(f, p) {
    const tot = this.L.reduce((s, x) => s + BASE_VAL[x[0]], 0), resto = this.m - tot, nome = p ? NOME_PAUSA[f] : NOME_FIG[f];
    if (resto < 1e-9) { cart("La battuta è già <b>piena</b>: premi ▶ per ascoltarla", false); return; }
    if (BASE_VAL[f] > resto + 1e-9) { cart(`La ${nome} vale <b>${num(BASE_VAL[f])}</b>, ma c'è posto solo per <b>${num(resto)}</b>`, false); return; }
    this.L.push([f, p]); this.disegna();
  },
  fase() { fermaTutto(); }
});

/* ---------- 7. Giusta o sbagliata? ---------- */
const B_GIU = { 2: [["q", "q"], ["8", "8", "q"], ["q.", "8"], ["h"], ["q", "8", "8r"]], 3: [["h", "q"], ["q", "q", "qr"], ["8", "8", "h"], ["h."], ["q", "8", "8", "q"]], 4: [["h", "h"], ["q", "8", "8", "h"], ["h.", "q"], ["hr", "h"], ["q", "q", "q", "q"], ["q.", "8", "h"]] };
const B_COR = { 2: [["q", "8"], ["q"], ["8", "8", "8"]], 3: [["h"], ["q", "8", "8"], ["q", "q", "8"], ["h", "8"]], 4: [["h", "q"], ["q", "q", "q"], ["h.", "8"], ["h", "8", "8"]] };
const B_LUN = { 2: [["h", "8"], ["q", "q", "q"], ["q.", "q"]], 3: [["h", "h"], ["h.", "8"], ["q", "q", "q", "8"], ["w"]], 4: [["h", "h", "q"], ["h.", "q", "8"], ["w", "8"], ["h", "q.", "q"]] };
PASSI.push(passoQuiz({
  cap: 2, breve: "Il conto torna?", titolo: "Il conto torna?",
  punti: ["Guarda il <b>tempo</b> e fai la <b>somma</b>. La battuta è giusta, troppo corta o troppo lunga?", "Se sbagli compare il conto: controllalo e riprova."],
  opzioni: [["troppo corta", "c"], ["giusta", "g"], ["troppo lunga", "l"]], domanda: "Il conto torna?", zitto: true,
  nuova: q => { q.k = caso(["c", "g", "g", "l"]); q.m = caso([2, 3, 4]); const L = { c: B_COR, g: B_GIU, l: B_LUN }[q.k][q.m], i = Math.floor(Math.random() * L.length); q.e = L[i]; q.chiave = q.k + q.m + i; return q.k; },
  disegna(q, risolta) { battutaLibera(q, conTravi(EV(q.e.map((f, k) => [f, [0, 2, 1, 3][k]]))), q.m, { senzaAiuto: !risolta, somma: risolta }); if (!risolta) qa(".mov").forEach(x => x.style.display = "none"); },
  aiuto(q) { q1(".scena").insertAdjacentHTML("beforeend", `<text class="somma" x="590" y="400" text-anchor="middle">${contoTesto(q.B.ev)}</text>`); },
  giusto: q => ({ g: `Fa proprio ${q.m}`, c: `Fa ${num(totale(q.B.ev))}: manca ${num(q.m - totale(q.B.ev))}`, l: `Fa ${num(totale(q.B.ev))}: ${num(totale(q.B.ev) - q.m)} di troppo` }[q.k]),
  sbagliato: q => `Guarda il conto sotto: in ${q.m}/4 deve fare <b>${q.m}</b>`
}));

/* ---------- 8. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "La regola", "la somma dei valori di note e pause in una battuta deve essere uguale al numero di movimenti del tempo."],
  [4, "Quanto fa la somma", "in 2/4 fa 2 · in 3/4 fa 3 · in 4/4 fa 4."],
  [2, "Troppo corta o troppo lunga", "se la somma è minore manca una nota o una pausa; se è maggiore c'è una figura di troppo."],
  [3, "Completare", "sommo i valori che ci sono, sottraggo dal totale, scelgo la figura (o la pausa) che vale quanto manca."],
  [4, "Battuta di silenzio", "una battuta intera di silenzio si scrive con la pausa di semibreve, anche in 2/4 e in 3/4."],
  [5, "Le travi", "di solito uniscono le note dello stesso movimento: 2 crome o 4 semicrome."]
], [["costruttore-di-battute.html", "🧱 Costruttore di battute"], ["dettato-ritmico.html", "✍️ Dettato ritmico"], ["tempi-semplici.html", "📖 I tempi semplici"]]));

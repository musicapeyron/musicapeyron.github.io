/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Le figure", colore: "var(--c0)" },
  { nome: "I valori", colore: "var(--c1)" },
  { nome: "Le pause", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const FIG5 = ["w", "h", "q", "8", "16"];

/* ---------- 1. Come è fatta una figura ---------- */
PASSI.push({
  cap: 0, breve: "Testa, gambo, coda", titolo: "Come è fatta una figura",
  punti: [
    "La <b>posizione</b> sul pentagramma dice <b>quale</b> nota suonare. La <b>figura</b>, cioè la forma, dice <b>quanto dura</b>.",
    "La <b>testa</b> è l'ovale: può essere <b>vuota</b> (bianca) o <b>piena</b> (nera).",
    "Il <b>gambo</b> è la linea verticale attaccata alla testa.",
    "La <b>codetta</b> è il ricciolo in cima al gambo: ce ne può essere una o più di una."
  ],
  quaderno: "<p><b>Figura</b>: il segno che indica la <b>durata</b> di un suono. È formata da <b>testa</b>, <b>gambo</b> e <b>codetta</b> (non tutte le figure hanno tutte le parti).</p>",
  crea() {
    const x = 330, y = 325, k = 6.4;
    let s = svgFig(x, y, "8", 0, { k, cls: "grandissima" });
    const E = (cls, tx, ty, t, d, col) => `<g class="vela nascosto ${cls}"><path class="freccia" style="--luce:${col}" d="${d}"/><text class="titoletto sx" style="fill:${col};font-size:30px" x="${tx}" y="${ty}">${t}</text></g>`;
    s += E("p-testa", 90, 336, "TESTA", `M200 326 H270`, "#B45309") + E("p-gambo", 88, 226, "GAMBO", `M205 216 H350`, "#0369A1") + E("p-coda", 490, 136, "CODETTA", `M478 126 H425`, "#BE185D");
    s += `<g class="vela nascosto p-teste">` + svgFig(700, 226, "h", 0, { k: 3.6 }) + svgFig(860, 226, "q", 0, { k: 3.6 }) + `<text class="notina" x="700" y="290">testa vuota</text><text class="notina" x="860" y="290">testa piena</text></g>`;
    s += `<g class="vela nascosto p-code">` + svgFig(700, 226, "8", 0, { k: 3.6 }) + svgFig(860, 226, "16", 0, { k: 3.6 }) + `<text class="notina" x="705" y="290">una codetta</text><text class="notina" x="865" y="290">due codette</text></g>`;
    svg(VB, s); strumenti([{ suggerimento: "Questa è una croma, molto ingrandita" }]);
  },
  fase(f, anim) {
    mostra(q1(".p-testa"), f >= 1); mostra(q1(".p-gambo"), f >= 2); mostra(q1(".p-coda"), f >= 3); mostra(q1(".p-teste"), f === 1); mostra(q1(".p-code"), f === 3);
    cart(["La figura dice <b>quanto dura</b> il suono", "La <b>testa</b>: vuota o piena", "Il <b>gambo</b>", "La <b>codetta</b>: una o più"][f], anim);
  }
});

/* ---------- 2. Le cinque figure ---------- */
const DESCR = { w: "vuota, senza gambo", h: "vuota, con il gambo", q: "piena, con il gambo", 8: "piena, una codetta", 16: "piena, due codette" };
PASSI.push({
  cap: 0, breve: "Le cinque figure", titolo: "Le cinque figure",
  punti: [
    "La <b>semibreve</b>: testa vuota, senza gambo. È la più lunga.",
    "La <b>minima</b>: testa vuota e gambo.",
    "La <b>semiminima</b>: testa piena e gambo.",
    "La <b>croma</b>: come la semiminima, ma con <b>una codetta</b>.",
    "La <b>semicroma</b>: con <b>due codette</b>. Tocca una figura per sentire quanto dura."
  ],
  quaderno: "<p>Disegna le cinque figure e scrivi i nomi: <b>semibreve</b>, <b>minima</b>, <b>semiminima</b>, <b>croma</b>, <b>semicroma</b>.</p>",
  crea() {
    let s = "";
    FIG5.forEach((f, i) => { const x = 110 + i * 195;
      s += `<g class="fig5 vela" data-fig="${f}" style="cursor:pointer"><rect class="tab-r" x="${x - 90}" y="40" width="180" height="335" rx="16"/>` + svgFig(x - (f === "w" ? 0 : 8), 210, f, 0, { k: 3.7 }) +
        `<text class="titoletto" x="${x}" y="278" style="font-size:23px">${NOME_FIG[f]}</text><text class="notina" x="${x}" y="308" style="font-size:16px">${DESCR[f]}</text>` +
        `<g class="barra"><rect class="pezzo pz0" x="${x - 76}" y="328" width="${BASE_VAL[f] * 38}" height="26" rx="6"/><rect class="riempi" x="${x - 76}" y="328" width="${BASE_VAL[f] * 38}" height="26" rx="6"/></g></g>`; });
    svg(VB, s);
    qa(".fig5").forEach(g => g.addEventListener("click", () => this.suona(g)));
    strumenti([{ t: "▶ Dalla più lunga alla più breve", cls: "forte", fn: () => this.tutte() }, { suggerimento: "Tocca una figura" }]);
  },
  suona(g, zitto) {
    if (!zitto) fermaTutto(); const f = g.dataset.fig, sec = 60 / 72, d = BASE_VAL[f], a = .25, ri = g.querySelector(".riempi");
    ri.style.transition = "none"; ri.style.transform = "scaleX(0)"; void ri.getBoundingClientRect();
    for (let b = 0; b < Math.max(1, d); b++) colpoLivello(b ? "d" : "F", a + b * sec);
    suonaTenuto(MI, a, d * sec);
    dopo(a * 1000, () => { ri.style.transition = `transform ${d * sec}s linear`; ri.style.transform = "scaleX(1)"; });
    dopo((a + d * sec + .6) * 1000, () => { ri.style.transition = "transform .4s"; ri.style.transform = "scaleX(0)"; });
    cart(`<b>${NOME_FIG[f]}</b> <span class="piccolo">· testa ${DESCR[f]}</span>`, false);
  },
  tutte() { fermaTutto(); let t = 0; qa(".fig5").forEach(g => { dopo(t * 1000, () => this.suona(g, true)); t += Math.max(1, BASE_VAL[g.dataset.fig]) * 60 / 72 + .8; }); },
  fase(f, anim) { fermaTutto(); qa(".fig5").forEach((g, i) => mostra(g, i <= f)); cart(`<b>${NOME_FIG[FIG5[f]]}</b> <span class="piccolo">· testa ${DESCR[FIG5[f]]}</span>`, anim); }
});

/* ---------- 3. L'albero dei valori ---------- */
PASSI.push({
  cap: 1, breve: "Sempre la metà", titolo: "Ogni figura vale la metà",
  punti: [
    "La <b>semibreve</b> è l'intero: immagina una torta intera.",
    "Tagliala a metà: <b>2 minime</b> durano quanto una semibreve.",
    "Ancora a metà: <b>4 semiminime</b>.",
    "Poi <b>8 crome</b> e <b>16 semicrome</b>. Ogni figura vale la <b>metà</b> di quella sopra e il <b>doppio</b> di quella sotto.",
    "Tocca una riga e ascolta: riempiono tutte lo <b>stesso tempo</b>."
  ],
  quaderno: "<p>1 semibreve = 2 minime = 4 semiminime = 8 crome = 16 semicrome. Ogni figura vale la <b>metà</b> della precedente.</p>",
  crea() {
    let s = ""; const X = 40, W = 760, COLR = ["#BAE6FD", "#C7D2FE", "#DDD6FE", "#FBCFE8", "#FED7AA"];
    FIG5.forEach((f, i) => { const n = 1 << i, y = 12 + i * 80; s += `<g class="liv vela" data-i="${i}" style="cursor:pointer">`;
      for (let k = 0; k < n; k++) s += `<g class="cella" data-k="${k}"><rect x="${X + k * W / n + 1.5}" y="${y}" width="${W / n - 3}" height="74" rx="8" fill="${COLR[i]}" stroke="#94A3B8" stroke-width="1.5"/>${svgFig(X + (k + .5) * W / n - (i ? 3 : 0), y + 59 - (i ? 0 : 20), f, 0, { k: 1.42 })}</g>`;
      s += `<text class="titoletto sx" x="${X + W + 16}" y="${y + 34}" style="font-size:21px">${n}</text><text class="notina sx" x="${X + W + 16}" y="${y + 58}" style="font-size:16px">${[["semibreve", "minime", "semiminime", "crome", "semicrome"][i]]}</text></g>`; });
    svg(VB, s);
    qa(".liv").forEach(g => g.addEventListener("click", () => this.suona(+g.dataset.i)));
    strumenti([{ gruppo: FIG5.map((f, i) => ({ t: (1 << i) + " " + miniFig(f), fn: () => this.suona(i) })), id: "gAlb" }, { suggerimento: "Tocca una riga per ascoltarla" }]);
  },
  suona(i) {
    fermaTutto(); if (passo === 2 && fase < i) vai(2, Math.max(i, i > 2 ? 3 : i), false);
    const sec = 0.95, n = 1 << i, d = 4 / n, a = .3;
    for (let b = 0; b < 4; b++) colpoLivello(ACCENTI[4][b], a + b * sec);
    for (let k = 0; k < n; k++) { suonaTenuto(MI, a + k * d * sec, d * sec, .9); dopo((a + k * d * sec) * 1000, () => salta(q1(`.liv[data-i="${i}"] .cella[data-k="${k}"] .fig, .liv[data-i="${i}"] .cella[data-k="${k}"] .vfr`))); }
    cart(`<b>${n}</b> ${["semibreve", "minime", "semiminime", "crome", "semicrome"][i]} = <b>4 movimenti</b>`, false);
  },
  fase(f, anim) {
    fermaTutto(); qa(".liv").forEach((g, i) => mostra(g, i <= [0, 1, 2, 4, 4][f]));
    cart(["1 semibreve: l'intero", "1 semibreve = <b>2</b> minime", "1 semibreve = <b>4</b> semiminime", "…= <b>8</b> crome = <b>16</b> semicrome", "Tocca una riga"][f], anim);
  }
});

/* ---------- 4. Movimenti e frazioni ---------- */
const FRAZ = { w: ["4", "4"], h: ["2", "4"], q: ["1", "4"], 8: ["1", "8"], 16: ["1", "16"] };
PASSI.push({
  cap: 1, breve: "I valori", titolo: "Quanto vale ogni figura",
  punti: [
    "Il valore si conta in <b>movimenti</b>. Quando il movimento è una semiminima (2/4, 3/4, 4/4): semibreve <b>4</b>, minima <b>2</b>, semiminima <b>1</b>, croma <b>½</b>, semicroma <b>¼</b>.",
    "Si può scrivere anche come <b>frazione</b> della semibreve, che è l'intero: la semiminima è <b>un quarto</b>, la croma <b>un ottavo</b>, la semicroma <b>un sedicesimo</b>.",
    "Per questo nel <b>4/4</b> il numero sotto è 4: vuol dire «quarti», cioè <b>semiminime</b>."
  ],
  quaderno: "<p>Semibreve <b>4</b> movimenti (4/4) · minima <b>2</b> (2/4) · semiminima <b>1</b> (1/4) · croma <b>½</b> (1/8) · semicroma <b>¼</b> (1/16).</p>",
  crea() {
    const Y = i => 88 + i * 74; let s = `<text class="notina" x="560" y="30">movimenti</text><g class="vela nascosto fraz"><text class="notina" x="890" y="30">frazione</text>`;
    FIG5.forEach((f, i) => { const [a, b] = FRAZ[f], y = Y(i); s += `<g class="fr-${f}"><text class="titoletto" x="890" y="${y - 3}" style="font-size:25px">${a}</text><line x1="868" x2="912" y1="${y + 5}" y2="${y + 5}" stroke="#1E293B" stroke-width="2.5"/><text class="titoletto" x="890" y="${y + 29}" style="font-size:25px">${b}</text></g>`; });
    s += `</g>`; let r = ""; FIG5.forEach((f, i) => r += svgRigaValore(Y(i), f, 0, { U: 86, xn: 150, xb: 390, k: 1.6 }));
    svg("0 0 1000 430", r + s);
    qa(".riga-val").forEach(g => g.addEventListener("click", () => ascoltaFigura(g, g.dataset.fig, 0, false)));
    strumenti([{ suggerimento: "Tocca una figura: la senti durare quanto vale" }]);
  },
  fase(f, anim) {
    fermaTutto(); mostra(q1(".fraz"), f >= 1);
    qa(".riga-val").forEach(x => x.classList.toggle("scelta", f === 2 && x.dataset.fig === "q"));
    cart(["Il valore in <b>movimenti</b>", "Il valore come <b>frazione</b> della semibreve", "4/4: quattro <b>quarti</b>, quattro semiminime"][f], anim);
    if (anim && f === 2) dopo(300, () => salta(q1(".fr-q")));
  }
});

/* ---------- 5. Le travi ---------- */
PASSI.push({
  cap: 1, breve: "Le travi", titolo: "Codette o travi?",
  punti: [
    `Quando più <b>crome</b> sono vicine, le codette si trasformano in una <b>trave</b>: una linea che unisce i gambi. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `Le <b>semicrome</b> hanno <b>due</b> codette, quindi <b>due</b> travi. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    `Si possono unire anche figure diverse: una croma e due semicrome. ${ASCOLTA("asc", "▶ Ascolta", "2")}`,
    "La trave <b>non cambia la durata</b>: serve a leggere meglio, perché mostra le note dello stesso <b>movimento</b>."
  ],
  quaderno: "<p><b>Trave</b>: linea che unisce i gambi di crome (1 trave) o semicrome (2 travi) vicine. Non cambia il valore delle note.</p>",
  crea() { this.unite = true; svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: [["con la trave", true], ["con le codette", false]].map(([t, v]) => ({ t, cls: v ? "on" : "", fn: el => { segna("gTrave", el); this.unite = v; this.disegna(this.k); } })), id: "gTrave" }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => this.asc(this.k) }]); },
  disegna(k) {
    fermaTutto(); this.k = k;
    let ev = EV([[["8", 0], ["8", 0], ["8", 0], ["8", 0]], [["16", 0], ["16", 0], ["16", 0], ["16", 0], ["16", 0], ["16", 0], ["16", 0], ["16", 0]], [["8", 0], ["16", 0], ["16", 0], ["8", 0], ["16", 0], ["16", 0]]][k]);
    if (this.unite) ev = conTravi(ev);
    scena(this, ev, { tempo: "2/4", m: 2, parti: [2, 4, 4][k], file: ["barre", "mov"] });
    cart(["Crome: <b>una</b> trave", "Semicrome: <b>due</b> travi", "Croma e due semicrome"][k], false);
  },
  asc(k) { this.disegna(+k); suonaScena(this.B, { sec: 1.1 }); },
  fase(f, anim) { this.unite = true; segna("gTrave", document.querySelector("#gTrave .btn")); this.disegna([0, 1, 2, 0][f]); if (f === 3) cart("Con la trave o con le codette: stessa durata", anim); ascoltaNelTesto(this); }
});

/* ---------- 6. Le pause ---------- */
PASSI.push({
  cap: 2, breve: "Le pause", titolo: "Anche il silenzio si scrive",
  punti: [
    "La <b>pausa</b> è il segno del <b>silenzio</b>. Ogni figura ha la sua pausa, che dura <b>lo stesso tempo</b>.",
    "Pausa di <b>semibreve</b>: un rettangolino <b>appeso</b> sotto la 4ª riga. Pausa di <b>minima</b>: lo stesso rettangolino, <b>appoggiato</b> sulla 3ª riga.",
    "Pausa di <b>semiminima</b>: una specie di <b>saetta</b>.",
    "Pausa di <b>croma</b>: <b>un</b> uncino. Pausa di <b>semicroma</b>: <b>due</b> uncini, come le codette. Tocca una pausa per sentire quanto dura."
  ],
  quaderno: "<p><b>Pausa</b>: segno che indica la durata di un silenzio. Copia le cinque pause: semibreve (appesa alla 4ª riga), minima (appoggiata sulla 3ª), semiminima, croma, semicroma.</p>",
  crea() {
    let s = ""; const k = 2.6;
    FIG5.forEach((f, i) => { const x = 110 + i * 195, y = 165;
      s += `<g class="pau vela" data-fig="${f}" style="cursor:pointer"><rect class="tab-r" x="${x - 90}" y="30" width="180" height="350" rx="16" style="fill:#fff"/>`;
      s += `<g class="rigo-mini">` + [-2, -1, 0, 1, 2].map(j => `<line x1="${x - 74}" x2="${x + 74}" y1="${y + j * 10 * k}" y2="${y + j * 10 * k}"/>`).join("") + `</g>` + svgFig(x, y, f, 0, { k, pausa: true });
      s += `<text class="titoletto" x="${x}" y="272" style="font-size:21px">${NOME_FIG[f]}</text>` + `<text class="notina" x="${x}" y="300" style="font-size:16px">${{ w: "appesa alla 4ª riga", h: "appoggiata sulla 3ª", q: "saetta", 8: "un uncino", 16: "due uncini" }[f]}</text>` +
        `<text class="val-riga" x="${x}" y="352" text-anchor="middle">${num(BASE_VAL[f])}</text></g>`; });
    svg(VB, s);
    qa(".pau").forEach(g => g.addEventListener("click", () => this.suona(g)));
    strumenti([{ suggerimento: "Tocca una pausa: una nota, il silenzio, un'altra nota" }]);
  },
  suona(g) {
    fermaTutto(); const f = g.dataset.fig, sec = 60 / 72, d = BASE_VAL[f], a = .3, n = Math.ceil(1 + d);
    for (let b = 0; b <= n; b++) colpoLivello(b ? "d" : "F", a + b * sec);
    suonaTenuto(MI, a, sec); suonaTenuto(MI, a + (1 + d) * sec, sec);
    dopo(a * 1000, () => cart("nota…", false)); dopo((a + sec) * 1000, () => { salta(g.querySelector(".vfr")); cart(`<b>${NOME_PAUSA[f]}</b> <span class="piccolo">· ${num(d)} ${d <= 1 ? "movimento" : "movimenti"} di silenzio</span>`, false); });
  },
  fase(f, anim) {
    fermaTutto(); const attive = [[], ["w", "h"], ["q"], ["8", "16"]][f];
    qa(".pau").forEach(g => { mostra(g, true); g.querySelector(".tab-r").style.stroke = attive.includes(g.dataset.fig) ? "#DB2777" : "#CBD5E1"; g.querySelector(".tab-r").style.strokeWidth = attive.includes(g.dataset.fig) ? 4 : 1.5; });
    if (anim) attive.forEach((x, i) => dopo(350 + i * 600, () => salta(q1(`.pau[data-fig="${x}"] .vfr`))));
    cart(["Ogni figura ha la sua <b>pausa</b>", "<b>Appesa</b> (semibreve) · <b>appoggiata</b> (minima)", "La saetta: 1 movimento di silenzio", "Uncini come le codette: uno o due"][f], anim);
  }
});

/* ---------- 7. Suono e silenzio in battuta ---------- */
PASSI.push(passoEsempi({
  cap: 3, breve: "Suono e silenzio", titolo: "Suono e silenzio in battuta",
  esempi: [
    { testo: "4/4: due semiminime e una minima. 1 + 1 + 2 = <b>4</b>.", ev: [["q", 0], ["q", 2], ["h", 1]], o: { tempo: "4/4", m: 4, file: ["barre", "mov"] }, sec: .9 },
    { testo: "4/4: semiminima, <b>pausa</b> di semiminima, due crome, semiminima. Nella pausa si conta in silenzio.", ev: [["q", 0], ["qr"], ["8t", 2], ["8", 1], ["q", 0]], o: { tempo: "4/4", m: 4, file: ["barre", "mov"] }, sec: .9 },
    { testo: "3/4: minima e <b>pausa</b> di semiminima. 2 + 1 = <b>3</b>.", ev: [["h", 2], ["qr"]], o: { tempo: "3/4", m: 3, file: ["barre", "mov"] }, sec: .9 },
    { testo: "2/4: quattro <b>semicrome</b>, croma e <b>pausa di croma</b>. 1 + ½ + ½ = <b>2</b>.", ev: [["16t", 0], ["16t", 1], ["16t", 2], ["16", 1], ["8", 0], ["8r"]], o: { tempo: "2/4", m: 2, file: ["barre", "mov"] }, sec: 1.15 }
  ],
  quaderno: "<p>Copia le battute e scrivi sotto ogni figura e sotto ogni pausa quanti movimenti dura.</p>"
}));

/* ---------- 8. Che figura è? ---------- */
PASSI.push(passoQuiz({
  cap: 3, breve: "Che figura è?", titolo: "Che figura è?",
  punti: ["Guarda la <b>figura</b> o la <b>pausa</b> e scegli il suo nome.", "Per le figure guarda testa, gambo e codette. Per le pause: appesa, appoggiata, saetta, uno o due uncini."],
  opzioni: FIG5.map(f => [NOME_FIG[f], f]), domanda: "Come si chiama?",
  nuova: q => { q.f = caso(FIG5); q.pa = Math.random() < .5; q.chiave = q.f + q.pa; return q.f; },
  disegna(q, risolta) {
    const k = 5, y = q.pa ? 185 : 265; let s = "";
    if (q.pa) s += `<g class="rigo-mini">` + [-2, -1, 0, 1, 2].map(j => `<line x1="340" x2="660" y1="${y + j * 10 * k}" y2="${y + j * 10 * k}"/>`).join("") + `</g>`;
    s += svgFig(500, y, q.f, 0, { k, pausa: q.pa, cls: "q-fig" });
    if (risolta) s += `<text class="titoletto" x="500" y="358" style="font-size:30px">${q.pa ? NOME_PAUSA[q.f] : NOME_FIG[q.f]} = ${num(BASE_VAL[q.f])} ${BASE_VAL[q.f] <= 1 ? "movimento" : "movimenti"}</text>`;
    else s += `<text class="notina" x="500" y="358" style="font-size:22px">${q.pa ? "pausa di…" : "è una…"}</text>`;
    q1(".scena").innerHTML = s; vfRiempi();
  },
  giusto: q => q.pa ? NOME_PAUSA[q.f] : NOME_FIG[q.f],
  sbagliato: q => q.pa ? ({ w: "Il rettangolino è <b>appeso</b>: è la pausa più lunga", h: "Il rettangolino è <b>appoggiato</b> sulla riga", q: "È la saetta: 1 movimento di silenzio", 8: "Conta gli uncini: ce n'è <b>uno</b>", 16: "Conta gli uncini: sono <b>due</b>" }[q.f])
    : ({ w: "Testa vuota e <b>niente gambo</b>", h: "Testa <b>vuota</b> con il gambo", q: "Testa <b>piena</b>, gambo, <b>nessuna</b> codetta", 8: "Conta le codette: ce n'è <b>una</b>", 16: "Conta le codette: sono <b>due</b>" }[q.f])
}));

/* ---------- 9. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Figura", "il segno che indica la durata di un suono. È formata da testa, gambo e codetta (non tutte le figure hanno tutte le parti)."],
  [2, "Le cinque figure", "semibreve, minima, semiminima, croma, semicroma. Disegnale con il loro nome."],
  [4, "I valori", "semibreve 4 movimenti · minima 2 · semiminima 1 · croma ½ · semicroma ¼."],
  [4, "Le frazioni", "semibreve 4/4 · minima 2/4 · semiminima 1/4 · croma 1/8 · semicroma 1/16."],
  [3, "La metà", "1 semibreve = 2 minime = 4 semiminime = 8 crome = 16 semicrome."],
  [5, "Trave", "linea che unisce i gambi di crome (1 trave) o semicrome (2 travi) vicine. Non cambia il valore."],
  [6, "Pausa", "segno che indica la durata di un silenzio. Ogni figura ha la sua pausa, con lo stesso valore."],
  [6, "Le due pause simili", "semibreve: appesa sotto la 4ª riga. Minima: appoggiata sulla 3ª riga."]
], [["figure-ritmiche.html", "♩ Figure ritmiche"], ["lettura-ritmica.html", "👏 Lettura ritmica"], ["punto-di-valore.html", "📖 Il punto di valore"]]));

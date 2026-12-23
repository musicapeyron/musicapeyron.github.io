/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "La casa", colore: "var(--c0)" },
  { nome: "L'armatura", colore: "#F472B6" },
  { nome: "Le relative", colore: "var(--c1)" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
/* le tonalità fino a due alterazioni: M = maggiore, m = relativa minore (nome, ottava, alterazione) */
const TON = {
  "0": { M: ["do", 4, ""], m: ["la", 4, ""], arm: null, alt: {}, txt: "nessuna alterazione" },
  "1d": { M: ["sol", 4, ""], m: ["mi", 4, ""], arm: "G", alt: { fa: "#" }, txt: `1 diesis: ${NA("fa", "#")}` },
  "2d": { M: ["re", 4, ""], m: ["si", 3, ""], arm: "D", alt: { fa: "#", do: "#" }, txt: `2 diesis: ${NA("fa", "#")} ${NA("do", "#")}` },
  "1b": { M: ["fa", 4, ""], m: ["re", 4, ""], arm: "F", alt: { si: "b" }, txt: `1 bemolle: ${NA("si", "b")}` },
  "2b": { M: ["si", 3, "b"], m: ["sol", 4, ""], arm: "Bb", alt: { si: "b", mi: "b" }, txt: `2 bemolli: ${NA("si", "b")} ${NA("mi", "b")}` }
};
const NT = (T, modo, min = false) => `<b style="color:${coloreTesto(T[modo][0])}">${NA(T[modo][0], T[modo][2], !min)}</b> ${modo === "M" ? "maggiore" : "minore"}`;
/* melodia scritta con i gradi (0 = tonica): «q:4 q:3 q:-1+ h:0»; + = nota alzata di un semitono */
const MELG = (T, modo, testo) => testo.split(" ").map(v => {
  const [seg, g] = v.split(":"), e = EV([[seg, 0]])[0], su = g.endsWith("+"), k = parseInt(g), i = NOMI.indexOf(T[modo][0]) + k, n = NOMI[((i % 7) + 7) % 7], ott = T[modo][1] + Math.floor(i / 7), a = T.alt[n] || "";
  e.p = posDi(n, ott); e.midi = midiDi(n, ott, a) + (su ? 1 : 0); if (su) e.acc = a === "b" ? "n" : a === "#" ? "##" : "#"; return e;
});
const quantiSegni = T => Object.keys(T.alt).length;
function scenaTon(passo, T, ev, o = {}) { return scena(passo, ev, Object.assign({ r: RIGO_LARGO(o.yb || 215), x0: 205 + quantiSegni(T) * 33 + (quantiSegni(T) ? 38 : 0), x1: 980, tempo: "4/4", m: 4, file: [], armatura: T.arm || undefined }, o)); }
function cornice(B, i, testo, col = "#7C3AED") { const x = B.x(B.ev[i].t); q1(".scena").insertAdjacentHTML("beforeend", `<g class="vela"><rect x="${x - 14}" y="66" width="68" height="250" rx="13" fill="none" stroke="${col}" stroke-width="3.5" stroke-dasharray="8 6"/><text class="titoletto" x="${x + 20}" y="348" style="font-size:21px;fill:${col}">${testo}</text></g>`); }

/* ---------- 1. La nota di casa ---------- */
PASSI.push({
  cap: 0, breve: "La nota di casa", titolo: "La tonalità: avere una casa",
  punti: [
    `Ascolta questa melodia. Alla fine senti che è <b>arrivata</b>: si è fermata sulla <b>tonica</b>, la nota di casa. ${ASCOLTA("asc", "▶ Intera", "1")}`,
    `Ora fermiamoci una nota prima. Resta in <b>sospeso</b>, vero? L'orecchio aspetta la tonica. ${ASCOLTA("asc", "▶ Senza la fine", "0")}`,
    "Quando le note di un brano girano intorno a una tonica, il brano è <b>in una tonalità</b>. Questa melodia è in <b>do maggiore</b>: usa le note della scala di do e finisce su DO."
  ],
  quaderno: "<p><b>Tonalità</b>: l'insieme delle note di una scala, organizzate intorno a una nota principale, la <b>tonica</b>. Prende il nome dalla tonica e dalla scala: do maggiore, la minore…</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Intera", cls: "forte", fn: () => this.asc(1) }, { t: "▶ Senza l'ultima nota", fn: () => this.asc(0) }, { suggerimento: "Cantate voi la nota che manca" }]); },
  disegna(k) { fermaTutto(); this.k = +k; scenaTon(this, TON["0"], MEL("q:e4 q:g4 q:f4 q:d4" + (+k ? " w:c4" : " wr"))); if (+k) cornice(this.B, 4, "TONICA"); cart(+k ? "Finisce sulla <b>tonica</b>: siamo a casa" : "Resta in <b>sospeso</b>…", false); },
  asc(k) { this.disegna(k); suonaScena(this.B, { sec: .62, senzaColpi: true }); },
  fase(f, anim) { this.disegna(f === 1 ? 0 : 1); if (f === 2) cart("Tonalità: <b>do maggiore</b>", anim); ascoltaNelTesto(this); }
});

/* ---------- 2. L'armatura ---------- */
const POSD = [8, 5, 9, 6], POSB = [4, 7, 3, 6];
PASSI.push({
  cap: 1, breve: "Dopo la chiave", titolo: "L'armatura di chiave",
  punti: [
    "Le alterazioni che servono sempre si scrivono una volta sola, <b>subito dopo la chiave</b>: è l'<b>armatura di chiave</b>. Vale per tutto il brano (se non cambia) e in tutte le ottave.",
    `I <b>diesis</b> compaiono sempre in questo ordine: <b>${NA("fa", "", false)} do sol re la mi si</b>. Se ce n'è uno solo è ${NA("fa", "#")}; se sono due, ${NA("fa", "#")} e ${NA("do", "#")}.`,
    `I <b>bemolli</b> arrivano nell'ordine contrario: <b>si mi la re sol do fa</b>. Uno solo: ${NA("si", "b")}. Due: ${NA("si", "b")} e ${NA("mi", "b")}.`
  ],
  quaderno: "<p><b>Armatura di chiave</b>: le alterazioni scritte dopo la chiave. Valgono per tutto il brano (se non cambiano). Ordine dei diesis: <b>fa do sol re la mi si</b>. Ordine dei bemolli: <b>si mi la re sol do fa</b>.</p>",
  K: [["2 diesis", "D", "#", ["fa", "do"]], ["7 diesis", "C#", "#", ["fa", "do", "sol", "re", "la", "mi", "si"]], ["7 bemolli", "Cb", "b", ["si", "mi", "la", "re", "sol", "do", "fa"]]],
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: this.K.map(([t], i) => ({ t, fn: () => this.disegna(i) })), id: "gArm" }, { suggerimento: "Imparate le due file a memoria" }]); },
  disegna(i) {
    fermaTutto(); const [t, arm, a, L] = this.K[i], r = R(120, 880, 200, "violino"), dx = 88, x0 = 500 - (L.length - 1) * dx / 2;
    q1(".scena").innerHTML = svgRigo(r) + vfRigo({ x0: 120, x1: 880, yb: 200, armatura: arm, ev: [] }) + L.map((n, k) => svgNum(x0 + k * dx, 290, k + 1) + svgEtichetta(x0 + k * dx, 348, n, a, "", "", 28)).join(""); vfRiempi();
    document.querySelectorAll("#gArm .btn").forEach((b, k) => b.classList.toggle("on", k === i));
    cart([`Vale per <b>tutti</b> i FA e tutti i DO`, "L'ordine dei <b>diesis</b>", "L'ordine dei <b>bemolli</b>"][i], false);
  },
  fase(f) { this.disegna(f); }
});

/* ---------- 3. Trovare la maggiore: diesis ---------- */
function trovaTonica(o) {
  return {
    cap: 1, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: o.casi.map(k => ({ t: TON[k].txt.replace(/:.*/, ""), fn: () => { this.disegna(k); this.asc(); } })), id: "gCasi" }, { t: "▶ Ascolta la scala", cls: "forte", fn: () => this.asc() }]); },
    disegna(k) {
      fermaTutto(); this.T = TON[k]; const T = this.T, r = R(40, 960, 205, "violino"); o.disegna(this, k, r);
      document.querySelectorAll("#gCasi .btn").forEach((b, i) => b.classList.toggle("on", o.casi[i] === k)); cart(`${T.txt} <span class="piccolo">→</span> ${NT(T, "M")}`, false);
    },
    asc() { fermaTutto(); const [n, ot, a] = this.T.M; suonaSenza(daGradi(n, ot, a, MAGG), 100, 330); },
    fase(f, anim) { this.disegna(o.fasi[f]); if (anim) dopo(400, () => salta(q1(".tonica-t .vfr"))); }
  };
}
PASSI.push(trovaTonica({
  breve: "Con i diesis", titolo: "Riconoscere la maggiore dai diesis", casi: ["1d", "2d"], fasi: ["1d", "2d", "2d"],
  punti: [
    `Trucco: guarda l'<b>ultimo diesis</b> e sali di un <b>semitono</b>. Con un diesis: ${NA("fa", "#")} → <b>SOL</b>. È sol maggiore.`,
    `Con due diesis l'ultimo è ${NA("do", "#")}. Un semitono sopra c'è <b>RE</b>: è re maggiore.`,
    "Funziona sempre, perché l'ultimo diesis è il <b>VII grado</b> della scala maggiore: fra VII e VIII c'è un semitono."
  ],
  quaderno: `<p>Con i <b>diesis</b>: la tonica della maggiore è un <b>semitono sopra l'ultimo diesis</b>. 1 diesis (fa${A("#")}) → sol maggiore. 2 diesis (fa${A("#")} do${A("#")}) → re maggiore.</p>`,
  disegna(P, k, r) {
    const T = P.T, u = k === "1d" ? "fa" : "do", ton = T.M[0], ou = 5, o2 = 5, x1 = 470, x2 = 720;
    q1(".scena").innerHTML = svgRigo(r) + vfRigo({ x0: 40, x1: 960, yb: 205, armatura: T.arm, ev: [] }) + `<g>` + svgNotaA(r, x1, posDi(u, ou), "#", { forma: "tonda" }) + `</g><g class="tonica-t">` + svgNotaA(r, x2, posDi(ton, o2), "", { forma: "tonda" }) + `</g>` +
      svgEtichetta(x1, 292, u, "#", "", "", 30) + svgEtichetta(x2, 292, ton, "", "", "", 34) + `<text class="notina" x="${x1}" y="326">ultimo diesis</text><text class="notina" x="${x1}" y="350">VII grado</text><text class="notina" x="${x2}" y="326">tonica</text><text class="notina" x="${x2}" y="350">VIII = I grado</text>` +
      `<g class="dist se"><path d="M${x1 + 45} 282 Q${(x1 + x2) / 2} 318 ${x2 - 50} 282"/><circle cx="${(x1 + x2) / 2}" cy="300" r="19"/><text x="${(x1 + x2) / 2}" y="308">S</text></g><text class="notina" x="${(x1 + x2) / 2}" y="348">semitono</text>`; vfRiempi();
  }
}));
PASSI.push(trovaTonica({
  breve: "Con i bemolli", titolo: "Riconoscere la maggiore dai bemolli", casi: ["1b", "2b"], fasi: ["1b", "2b", "2b"],
  punti: [
    `Con <b>un solo bemolle</b> (${NA("si", "b")}) la tonalità è <b>fa maggiore</b>. Questa si impara a memoria.`,
    `Con <b>due o più</b> bemolli il nome è già scritto: è il <b>penultimo</b>. Con ${NA("si", "b")} e ${NA("mi", "b")} il penultimo è <b>${NA("si", "b")}</b>: è si bemolle maggiore.`,
    "E se dopo la chiave non c'è <b>niente</b>? Allora è <b>do maggiore</b> (o la sua relativa, la minore: ci arriviamo adesso)."
  ],
  quaderno: `<p>Con i <b>bemolli</b>: 1 bemolle (si${A("b")}) → fa maggiore. Con due o più, la tonica è il <b>penultimo</b> bemolle: si${A("b")} mi${A("b")} → si${A("b")} maggiore. Nessuna alterazione → do maggiore.</p>`,
  disegna(P, k, r) {
    const T = P.T, due = k === "2b", x1 = due ? 440 : 470, x2 = 650;
    q1(".scena").innerHTML = svgRigo(r) + vfRigo({ x0: 40, x1: 960, yb: 205, armatura: T.arm, ev: [] }) + (due
      ? `<g class="tonica-t">` + svgNotaA(r, x1, posDi("si", 4), "b", { forma: "tonda" }) + `</g><g>` + svgNotaA(r, x2, posDi("mi", 5), "b", { forma: "tonda" }) + `</g>` + svgEtichetta(x1, 296, "si", "b", "", "", 34) + svgEtichetta(x2, 296, "mi", "b", "", "", 28) + `<text class="notina" x="${x1}" y="330">penultimo = tonica</text><text class="notina" x="${x2}" y="330">ultimo</text>`
      : `<g>` + svgNotaA(r, x1, posDi("si", 4), "b", { forma: "tonda" }) + `</g><g class="tonica-t">` + svgNotaA(r, x2 + 40, posDi("fa", 4), "", { forma: "tonda" }) + `</g>` + svgEtichetta(x1, 296, "si", "b", "", "", 28) + svgEtichetta(x2 + 40, 296, "fa", "", "", "", 34) + `<text class="notina" x="${x1}" y="330">un solo bemolle</text><text class="notina" x="${x2 + 40}" y="330">tonica (a memoria)</text><path class="guida-l" d="M${x1 + 65} 286 H${x2 - 20} M${x2 - 34} 274 L${x2 - 20} 286 L${x2 - 34} 298"/>`); vfRiempi();
  }
}));

/* ---------- 5. Due tonalità per ogni armatura ---------- */
const FILE_T = ["0", "1d", "2d", "1b", "2b"];
function tabellaTon(clic) {
  let s = `<text class="notina" x="190" y="30">armatura</text><text class="notina" x="480" y="30">maggiore</text><text class="notina" x="780" y="30">relativa minore</text>`;
  FILE_T.forEach((k, i) => { const T = TON[k], y = 40 + i * 74;
    s += `<g class="coppia" data-k="${k}" style="cursor:pointer"><rect class="tab-r" x="40" y="${y}" width="920" height="68" rx="12"/><g class="arma" data-arm="${T.arm || ""}" transform="translate(95 ${y + 7})"></g>` + svgEtichetta(480, y + 44, T.M[0], T.M[2], "", "", 30) + `<path class="guida-l" d="M580 ${y + 34} H670 M658 ${y + 24} L670 ${y + 34} L658 ${y + 44}"/><text class="notina" x="625" y="${y + 24}" style="font-size:15px">– 3ª min</text>` + svgEtichetta(780, y + 44, T.m[0], "", "", "", 30) + `</g>`; });
  svg(VB, s);
  const POS = { "#": POSD, b: POSB };
  qa(".arma").forEach(g => { const a = g.dataset.arm, n = { "": 0, G: 1, D: 2, F: 1, Bb: 2 }[a], t = a === "F" || a === "Bb" ? "b" : "#"; let x = ""; for (let j = 0; j < 5; j++) x += `<line x1="0" x2="190" y1="${j * 11.5}" y2="${j * 11.5}" stroke="#1F2937" stroke-width="1.6"/>`;
    x += `<path d="${GLIFI.treble}" transform="translate(6 34.5) scale(1.15)" fill="#111827"/>`; for (let j = 0; j < n; j++) x += `<path d="${GLIFI.alt[t]}" transform="translate(${54 + j * 18} ${46 - POS[t][j] * 5.75}) scale(1.15)" fill="#111827"/>`; g.innerHTML = x; });
  qa(".coppia").forEach(c => c.addEventListener("click", () => clic(c.dataset.k)));
}
PASSI.push({
  cap: 2, breve: "Due per armatura", titolo: "Ogni armatura vale per due tonalità",
  punti: [
    "Do maggiore e la minore usano le stesse note: hanno la <b>stessa armatura</b>. Sono tonalità <b>relative</b>.",
    "Per trovare la relativa minore si scende di una <b>terza minore</b> (1 tono e mezzo) dalla tonica maggiore: DO → SI → <b>LA</b>.",
    "Ecco le tonalità fino a due alterazioni. Tocca una riga: senti prima la maggiore, poi la sua relativa."
  ],
  quaderno: `<p><b>Tonalità relative</b>: una maggiore e una minore con la <b>stessa armatura</b>. La tonica minore sta una <b>terza minore sotto</b>. Do–la · sol–mi (1${A("#")}) · re–si (2${A("#")}) · fa–re (1${A("b")}) · si${A("b")}–sol (2${A("b")}).</p>`,
  crea() { tabellaTon(k => this.suona(k)); strumenti([{ suggerimento: "Copiate la tabella sul quaderno" }]); },
  suona(k) {
    fermaTutto(); const T = TON[k], a = daGradi(...T.M, MAGG), b = daGradi(T.m[0], T.m[1] - (a[0].m < midiDi(T.m[0], T.m[1]) ? 1 : 0), "", MIN), t1 = suonaSenza(a, 100, 300) + 700; suonaSenza(b, t1, 300);
    cart(`${NT(T, "M")} <span class="piccolo">· ${T.txt}</span>`, false); dopo(t1, () => cart(`${NT(T, "m")} <span class="piccolo">· ${T.txt}</span>`, false));
  },
  fase(f, anim) { fermaTutto(); qa(".coppia").forEach((c, i) => { c.style.opacity = f < 2 && i ? .25 : 1; }); cart(["Do maggiore e la minore: <b>relative</b>", "Da DO si scende di una <b>terza minore</b>", "Tocca una riga"][f], anim); }
});

/* ---------- 6. Maggiore o relativa minore? ---------- */
PASSI.push({
  cap: 2, breve: "Quale delle due?", titolo: "Maggiore o relativa minore?",
  punti: [
    `L'armatura da sola non basta. Primo indizio: l'<b>ultima nota</b>, che di solito è la tonica. Qui è DO: do maggiore. ${ASCOLTA("asc", "▶ Ascolta", "M")}`,
    `Stessa armatura, ma ora finisce su <b>LA</b>: è la minore. ${ASCOLTA("asc", "▶ Ascolta", "m")}`,
    `Secondo indizio: nella minore il <b>VII grado</b> è spesso alzato (${NA("sol", "#")}). Se trovi un'alterazione che <b>non</b> è in chiave, pensa alla minore. Terzo indizio: l'<b>orecchio</b>.`
  ],
  quaderno: "<p>Per capire se è maggiore o relativa minore: 1) guarda l'<b>ultima nota</b> (di solito è la tonica); 2) cerca il <b>VII grado alzato</b>, tipico della minore; 3) ascolta.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: [["do maggiore", "M"], ["la minore", "m"]].map(([t, k]) => ({ t: "▶ " + t, fn: () => this.asc(k) })), id: "gMm" }]); },
  disegna(k, ind) {
    fermaTutto(); const T = TON["0"]; scenaTon(this, T, MELG(T, k, k === "M" ? "q:4 q:3 q:2 q:0 h:-1 h:0" : "q:4 q:3 q:2 q:0 h:-1+ h:0")); cornice(this.B, 5, "ULTIMA NOTA"); if (ind) cornice(this.B, 4, "VII", "#D97706");
    document.querySelectorAll("#gMm .btn").forEach((b, i) => b.classList.toggle("on", (i === 0) === (k === "M"))); cart(NT(T, k), false);
  },
  asc(k) { this.disegna(k, k === "m" && this.f === 2); suonaScena(this.B, { sec: .6, senzaColpi: true }); },
  fase(f) { this.f = f; this.disegna(f ? "m" : "M", f === 2); if (f === 2) cart(`${NA("sol", "#")}: il <b>VII grado alzato</b> della minore`, false); ascoltaNelTesto(this); }
});

/* ---------- 7. Quale maggiore? ---------- */
PASSI.push(passoQuiz({
  cap: 3, breve: "Quale maggiore?", titolo: "Dall'armatura alla tonalità",
  punti: ["Guarda l'armatura: qual è la tonalità <b>maggiore</b>?", "Diesis: un semitono sopra l'<b>ultimo</b>. Bemolli: il <b>penultimo</b>; uno solo è FA."],
  opzioni: FILE_T.map(k => [NA(TON[k].M[0], TON[k].M[2]), k]), domanda: "Quale tonalità maggiore?",
  nuova: q => { q.k = caso(FILE_T); q.chiave = q.k; return q.k; },
  disegna(q, risolta) {
    const T = TON[q.k], r = R(180, 820, 210, "violino"); q1(".scena").innerHTML = svgRigo(r) + vfRigo({ x0: 180, x1: 820, yb: 210, armatura: T.arm || undefined, ev: [] }) + (risolta ? svgNotaA(r, 560, posDi(T.M[0], T.M[1] === 3 ? 4 : T.M[1]), T.M[2], { forma: "tonda" }) + svgEtichetta(560, 330, T.M[0], T.M[2], "", "", 34) : `<text class="numerone" x="560" y="330" style="fill:#94A3B8">?</text>`); vfRiempi();
  },
  ascolta: q => { fermaTutto(); const [n, o, a] = TON[q.k].M; suonaSenza(daGradi(n, o, a, MAGG), 100, 330); },
  giusto: q => `${TON[q.k].txt} → ${NT(TON[q.k], "M")}`,
  sbagliato: q => ({ "0": "Non c'è nessuna alterazione…", "1d": "Qual è la nota un semitono sopra il <b>fa diesis</b>?", "2d": "Qual è la nota un semitono sopra il <b>do diesis</b>?", "1b": "Un solo bemolle: questa si impara a memoria", "2b": "Leggi il nome del <b>penultimo</b> bemolle" }[q.k])
}));

/* ---------- 8. Maggiore o minore? ---------- */
const FRASI_T = ["q:4 q:3 q:2 q:0 h:-1* h:0", "q:0 q:2 q:4 q:1 h:-1* h:0", "q:2 q:4 q:3 q:1 h:-1* h:0"];
PASSI.push(passoQuiz({
  cap: 3, breve: "Che tonalità è?", titolo: "Che tonalità è?",
  punti: ["Guarda armatura e <b>ultima nota</b>, poi ascolta. È la maggiore o la sua relativa minore?", "Cerca anche un'<b>alterazione</b> che non è in chiave: è il VII grado della minore."],
  opzioni: [["maggiore", "M"], ["relativa minore", "m"]], domanda: "Maggiore o minore?",
  nuova: q => { q.k = caso(FILE_T); q.modo = caso(["M", "m"]); q.fr = caso(FRASI_T); q.chiave = q.k + q.modo; return q.modo; },
  disegna(q, risolta) { const T = TON[q.k]; fermaTutto(); scenaTon(q, T, MELG(T, q.modo, q.fr.replace("*", q.modo === "m" ? "+" : ""))); if (risolta) cornice(q.B, q.B.ev.length - 1, "TONICA"); },
  ascolta: q => suonaScena(q.B, { sec: .6, senzaColpi: true }),
  giusto: q => `${NT(TON[q.k], q.modo)} <span class="piccolo">· ${TON[q.k].txt}</span>`,
  sbagliato: q => `Con questa armatura può essere ${NT(TON[q.k], "M")} o ${NT(TON[q.k], "m")}: guarda l'ultima nota`
}));

/* ---------- 9. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Tonalità", "le note di una scala organizzate intorno a una nota principale, la tonica."],
  [2, "Armatura di chiave", "le alterazioni scritte dopo la chiave: valgono per tutto il brano (se non cambiano)."],
  [2, "Ordine delle alterazioni", "diesis: fa do sol re la mi si. Bemolli: si mi la re sol do fa."],
  [3, "Con i diesis", "la tonica maggiore è un semitono sopra l'ultimo diesis."],
  [4, "Con i bemolli", "la tonica maggiore è il penultimo bemolle. Con uno solo: fa maggiore."],
  [5, "Tonalità relative", "una maggiore e una minore con la stessa armatura. La minore sta una terza minore sotto."],
  [6, "Maggiore o minore?", "guarda l'ultima nota, cerca il VII grado alzato, ascolta."]
], [["identifica-tonalita.html", "🎯 Identifica la tonalità"], ["ascolta-scala.html", "👂 Ascolta la scala"], ["scala-maggiore-e-minore.html", "📖 La scala"]]));

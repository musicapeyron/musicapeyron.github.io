/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Come comincia", colore: "var(--c0)" },
  { nome: "Come finisce", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
const LG = { x0: 205, x1: 980 };
/* melodie: tradizionali o di pubblico dominio (Fra Martino, Inno alla gioia, Tanti auguri, Quinta di Beethoven) e poche note inventate */
const TEMI = {
  martino: { t: "Fra Martino", k: "t", ev: "q:c4 q:d4 q:e4 q:c4 q:c4 q:d4 q:e4 q:c4", o: { tempo: "4/4", m: 4, senzaFine: 1 }, sec: .62 },
  gioia: { t: "Inno alla gioia (Beethoven)", k: "t", ev: "q:e4 q:e4 q:f4 q:g4 q:g4 q:f4 q:e4 q:d4", o: { tempo: "4/4", m: 4, senzaFine: 1 }, sec: .55 },
  auguri: { t: "Tanti auguri", k: "a", ev: "8:g4t 8:g4 q:a4 q:g4 q:c5 h:b4 8:g4t 8:g4", o: { tempo: "3/4", m: 3, lev: 1, senzaFine: 1 }, sec: .62 },
  quinta: { t: "Quinta sinfonia (Beethoven)", k: "c", ev: "8r 8:g4t 8:g4t 8:g4 h:eb4", o: { tempo: "2/4", m: 2, senzaFine: 1 }, sec: .62 },
  t1: { t: "Esempio in 3/4", k: "t", ev: "h:c4 q:e4 q:g4 q:f4 q:e4", o: { tempo: "3/4", m: 3 }, sec: .7 },
  t2: { t: "Esempio in 2/4", k: "t", ev: "8:e4t 8:f4 q:g4 q:e4 q:c4", o: { tempo: "2/4", m: 2 }, sec: .75 },
  a1: { t: "Esempio in 4/4", k: "a", ev: "q:g4 q:c5 q:b4 q:a4 q:g4 h.:e4", o: { tempo: "4/4", m: 4, lev: 1, fin: 3 }, sec: .62 },
  a2: { t: "Esempio in 2/4", k: "a", ev: "8:g4 q:e4 q:e4 q:f4 q:d4 q.:c4", o: { tempo: "2/4", m: 2, lev: .5, fin: 1.5 }, sec: .75 },
  c1: { t: "Esempio in 4/4", k: "c", ev: "qr q:e4 q:f4 q:g4 h:e4 h:c4", o: { tempo: "4/4", m: 4 }, sec: .62 },
  c2: { t: "Esempio in 3/4", k: "c", ev: "qr q:g4 q:e4 qr q:f4 q:d4", o: { tempo: "3/4", m: 3 }, sec: .7 }
};
const NOME_IN = { t: "tetico", a: "anacrusico", c: "acefalo" };
function mostraTema(passo, id, fila = ["acc"]) { const T = TEMI[id]; fermaTutto(); passo.T = T; return scena(passo, MEL(T.ev), Object.assign({ r: RIGO_LARGO(), file: fila }, LG, T.o)); }
/* cornice viola intorno al primo tempo forte */
function cerchiaForte(B, t = null, testo = "FORTE") { const tt = t === null ? (B.t0 ? B.o.num : 0) : t, x = B.x(tt); q1(".scena").insertAdjacentHTML("beforeend", `<g class="vela cornice-f"><rect x="${x - 12}" y="62" width="64" height="300" rx="12" fill="none" stroke="#7C3AED" stroke-width="3" stroke-dasharray="8 6"/><text class="titoletto" x="${x + 20}" y="50" style="font-size:19px;fill:#6D28D9">${testo}</text></g>`); }

/* ---------- 1. Dove cade la prima nota? ---------- */
PASSI.push({
  cap: 0, breve: "La prima nota", titolo: "Dove cade la prima nota?",
  punti: [
    `In ogni battuta il primo movimento è il più <b>forte</b>: è il tempo <b>in battere</b>. ${ASCOLTA("asc")}`,
    "Una melodia però non comincia sempre lì! La prima nota può cadere <b>sul</b> forte, <b>prima</b> del forte o <b>dopo</b> una pausa.",
    "Per questo ci sono tre <b>ritmi iniziali</b>: <b>tetico</b>, <b>anacrusico</b> e <b>acefalo</b>."
  ],
  quaderno: "<p><b>Ritmo iniziale</b>: il modo in cui comincia una melodia rispetto al primo tempo forte. Può essere <b>tetico</b>, <b>anacrusico</b> o <b>acefalo</b>.</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Ascolta", cls: "forte", fn: () => this.asc() }, { suggerimento: "Battete il piede sul forte" }]); },
  asc() { suonaScena(this.B, { sec: this.T.sec }); },
  fase(f, anim) { mostraTema(this, "martino"); cerchiaForte(this.B); if (anim) dopo(300, () => salta(q1('.acc[data-b="0"]'))); cart(["Il primo movimento è il più <b>forte</b>", "Sul forte, prima o dopo?", "Tetico · anacrusico · acefalo"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 2-4. I tre ritmi iniziali ---------- */
function passoInizio(o) {
  return {
    cap: 0, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: o.temi.map((id, i) => ({ t: TEMI[id].t.replace(/ \(.*/, ""), fn: () => { this.disegna(i); this.asc(); } })), id: "gTemi" }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => this.asc() }]); },
    disegna(i) { this.i = i; mostraTema(this, o.temi[i]); cerchiaForte(this.B); document.querySelectorAll("#gTemi .btn").forEach((b, k) => b.classList.toggle("on", k === i)); cart(`<b>${this.T.t}</b> <span class="piccolo">· inizio ${NOME_IN[this.T.k]}</span>`, false); },
    asc(i) { if (i !== undefined && i !== "") this.disegna(+i); suonaScena(this.B, { sec: this.T.sec }); },
    fase(f, anim) { this.disegna(o.fasi[f]); if (o.dopo) o.dopo(this, f, anim); ascoltaNelTesto(this); }
  };
}
PASSI.push(passoInizio({
  breve: "Tetico", titolo: "Inizio tetico: sul forte", temi: ["martino", "gioia"], fasi: [0, 1],
  punti: [
    `La melodia comincia <b>in battere</b>, sul primo tempo <b>forte</b>: è un inizio <b>tetico</b>. Come in «Fra Martino». ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    `Anche l'«Inno alla gioia» di Beethoven comincia così. Si parte subito, tutti insieme, quando il direttore abbassa la mano. ${ASCOLTA("asc", "▶ Ascolta", "1")}`
  ],
  quaderno: "<p>Ritmo iniziale <b>tetico</b>: la melodia comincia in <b>battere</b>, sul primo tempo forte della battuta.</p>"
}));
PASSI.push(passoInizio({
  breve: "Anacrusico", titolo: "Inizio anacrusico: in levare", temi: ["auguri", "a1"], fasi: [0, 0, 1],
  punti: [
    `La melodia comincia <b>prima</b> del forte, <b>in levare</b>. È come prendere la rincorsa: «Tan-ti <b>au</b>-gu-ri». ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    "Le note prima della prima stanghetta si chiamano <b>anacrusi</b>. La prima battuta è <b>incompleta</b>: qui ha 1 movimento invece di 3.",
    `Di solito quello che manca all'inizio si ritrova nell'<b>ultima</b> battuta: 1 + 3 = 4 movimenti in 4/4. ${ASCOLTA("asc", "▶ Ascolta", "1")}`
  ],
  quaderno: "<p>Ritmo iniziale <b>anacrusico</b>: la melodia comincia in <b>levare</b>, prima del tempo forte. <b>Anacrusi</b>: la nota o le note prima della prima stanghetta.</p>",
  dopo(P, f, anim) { if (f === 1) { const B = P.B; q1(".scena").insertAdjacentHTML("beforeend", `<g class="vela"><rect x="${B.x(2) - 10}" y="70" width="${B.fineBattuta(1) - B.x(2) + 4}" height="176" rx="10" fill="rgba(251,191,36,.2)" stroke="#D97706" stroke-width="2.5" stroke-dasharray="7 5"/></g>`); cart("L'<b>anacrusi</b>: 1 movimento prima della stanghetta", anim); } }
}));
PASSI.push(passoInizio({
  breve: "Acefalo", titolo: "Inizio acefalo: senza testa", temi: ["quinta", "c1"], fasi: [0, 0, 1],
  punti: [
    `Sul forte c'è una <b>pausa</b>, e la melodia comincia <b>subito dopo</b>. Il caso più famoso è la <b>Quinta sinfonia</b> di Beethoven. ${ASCOLTA("asc", "▶ Ascolta", "0")}`,
    "<b>Acefalo</b> in greco vuol dire «senza testa»: alla battuta manca il suono sul tempo forte.",
    `Attenzione alla differenza: nell'anacrusi la battuta è <b>incompleta</b>; nell'acefalo è <b>completa</b>, ma comincia con una pausa. ${ASCOLTA("asc", "▶ Ascolta", "1")}`
  ],
  quaderno: "<p>Ritmo iniziale <b>acefalo</b> («senza testa»): sul primo tempo forte c'è una <b>pausa</b> e la melodia comincia subito dopo.</p>"
}));

/* ---------- 5. I tre a confronto ---------- */
PASSI.push({
  cap: 0, breve: "A confronto", titolo: "Tre inizi per la stessa melodia",
  punti: [
    `Le note sono quasi le stesse: cambia <b>dove</b> comincia la melodia. ${ASCOLTA("asc", "▶ Tetico", "0")} ${ASCOLTA("asc", "▶ Anacrusico", "1")} ${ASCOLTA("asc", "▶ Acefalo", "2")}`,
    "Per riconoscerli fatti due domande. <b>La prima battuta è completa?</b> Se no, è <b>anacrusico</b>. <b>Comincia con una pausa?</b> Se sì, è <b>acefalo</b>. Altrimenti è <b>tetico</b>."
  ],
  quaderno: "<p>Prima battuta incompleta → <b>anacrusico</b>. Battuta completa che comincia con una pausa → <b>acefalo</b>. Nota sul forte → <b>tetico</b>.</p>",
  E: [{ ev: "q:c4 q:e4 q:g4 h:e4 q:c4", o: { lev: 0 } }, { ev: "q:c4 q:e4 q:g4 q:e4 h:c4", o: { lev: 1, fin: 2 } }, { ev: "qr q:c4 q:e4 q:g4 q:e4 q:c4", o: { lev: 0 } }],
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: ["tetico", "anacrusico", "acefalo"].map((t, i) => ({ t, fn: () => this.asc(i) })), id: "gTre" }]); },
  disegna(i) { fermaTutto(); const E = this.E[i]; scena(this, MEL(E.ev), Object.assign({ r: RIGO_LARGO(), tempo: "3/4", m: 3, file: ["acc"] }, LG, E.o)); cerchiaForte(this.B); document.querySelectorAll("#gTre .btn").forEach((b, k) => b.classList.toggle("on", k === i)); cart(["Tetico: la prima nota è <b>sul forte</b>", "Anacrusico: la prima nota è <b>prima</b> del forte", "Acefalo: sul forte c'è una <b>pausa</b>"][i], false); },
  asc(i) { this.disegna(+i); suonaScena(this.B, { sec: .72 }); },
  fase(f, anim) { this.disegna(f); ascoltaNelTesto(this); }
});

/* ---------- 6. I ritmi finali ---------- */
const FINALI = {
  tr1: { k: "tr", ev: "q:g4 q:f4 q:e4 h.:c4", o: { tempo: "3/4", m: 3 }, sec: .7 }, tr2: { k: "tr", ev: "8:e4t 8:f4 8:g4t 8:d4 h:c4", o: { tempo: "2/4", m: 2 }, sec: .8 }, tr3: { k: "tr", ev: "q:e4 q:g4 q:f4 q:d4 w:c4", o: { tempo: "4/4", m: 4 }, sec: .6 },
  pi1: { k: "pi", ev: "q:g4 q:f4 q:e4 q:d4 h:c4", o: { tempo: "3/4", m: 3 }, sec: .7 }, pi2: { k: "pi", ev: "8:e4t 8:f4 8:g4t 8:e4 q:d4 q:c4", o: { tempo: "2/4", m: 2 }, sec: .8 }, pi3: { k: "pi", ev: "q:e4 q:g4 q:f4 q:e4 q:d4 h.:c4", o: { tempo: "4/4", m: 4 }, sec: .6 }
};
function mostraFinale(P, id) { const F = FINALI[id]; fermaTutto(); P.F = F; const B = scena(P, MEL(F.ev), Object.assign({ r: RIGO_LARGO(), file: ["acc"] }, LG, F.o)); cerchiaForte(B, B.ev[B.ev.length - 1].t, "ULTIMA NOTA"); return B; }
PASSI.push({
  cap: 1, breve: "Tronco e piano", titolo: "I ritmi finali: tronco e piano",
  punti: [
    `Anche la <b>fine</b> può cadere sul forte o sul debole. Se l'ultima nota cade sul tempo <b>forte</b>, il finale è <b>tronco</b>. ${ASCOLTA("asc", "▶ Ascolta", "tr1")}`,
    `Se l'ultima nota cade su un tempo <b>debole</b>, il finale è <b>piano</b>. È più dolce, come se la frase si posasse. ${ASCOLTA("asc", "▶ Ascolta", "pi1")}`,
    "È come per le parole italiane! «Cit-<b>tà</b>» è una parola <b>tronca</b>: l'accento è alla fine. «<b>Ca</b>-sa» è <b>piana</b>: dopo l'accento c'è ancora una sillaba."
  ],
  quaderno: "<p>Ritmo finale <b>tronco</b>: l'ultima nota cade sul tempo <b>forte</b> (come «città»). Ritmo finale <b>piano</b>: l'ultima nota cade su un tempo <b>debole</b> (come «casa»).</p>",
  crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ gruppo: [["tronco", "tr1"], ["piano", "pi1"]].map(([t, k]) => ({ t, fn: () => this.asc(k) })), id: "gFin" }, { t: "▶ Ascolta e conta", cls: "forte", fn: () => suonaScena(this.B, { sec: this.F.sec }) }, { suggerimento: "L'ultima nota è nella cornice viola" }]); },
  disegna(id) { mostraFinale(this, id); document.querySelectorAll("#gFin .btn").forEach((b, k) => b.classList.toggle("on", (k === 0) === (this.F.k === "tr"))); cart(this.F.k === "tr" ? "Finale <b>tronco</b>: l'ultima nota è sul forte" : "Finale <b>piano</b>: l'ultima nota è sul debole", false); },
  asc(id) { this.disegna(id); suonaScena(this.B, { sec: this.F.sec }); },
  fase(f, anim) { this.disegna(["tr1", "pi1", "pi1"][f]); if (f === 2) cart("cit-<b>TÀ</b> (tronca) · <b>CA</b>-sa (piana)", anim); ascoltaNelTesto(this); }
});

/* ---------- 7. Come comincia? ---------- */
PASSI.push(passoQuiz({
  cap: 2, breve: "Come comincia?", titolo: "Tetico, anacrusico o acefalo?",
  punti: ["Guarda l'inizio e ascoltalo. Che ritmo iniziale è?", "Ricorda le due domande: la prima battuta è <b>completa</b>? Comincia con una <b>pausa</b>?"],
  opzioni: [["tetico", "t"], ["anacrusico", "a"], ["acefalo", "c"]], domanda: "Come comincia?",
  nuova: q => { const k = caso(["t", "a", "c"]), L = Object.keys(TEMI).filter(x => TEMI[x].k === k); q.id = caso(L); q.chiave = q.id; return k; },
  disegna(q, risolta) { mostraTema(q, q.id, risolta ? ["acc"] : []); if (risolta) cerchiaForte(q.B); },
  ascolta: q => suonaScena(q.B, { sec: q.T.sec }),
  giusto: q => `${q.T.t}: ${{ t: "la prima nota è sul forte", a: "comincia in levare", c: "pausa sul forte" }[q.giusta]}`,
  sbagliato: q => ({ t: "La battuta è completa e la prima nota è <b>subito</b> sul forte", a: "Conta la prima battuta: è <b>completa</b>?", c: "Guarda il primo segno: è una <b>nota</b> o una <b>pausa</b>?" }[q.giusta])
}));

/* ---------- 8. Come finisce? ---------- */
PASSI.push(passoQuiz({
  cap: 2, breve: "Come finisce?", titolo: "Tronco o piano?",
  punti: ["Dove cade l'<b>ultima</b> nota: sul forte o sul debole?", "Guarda l'ultima battuta: se c'è <b>una sola nota</b> che comincia sull'1, il finale è tronco."],
  opzioni: [["tronco", "tr"], ["piano", "pi"]], domanda: "Come finisce?",
  nuova: q => { q.id = caso(Object.keys(FINALI)); q.chiave = q.id; return FINALI[q.id].k; },
  disegna(q, risolta) { if (risolta) mostraFinale(q, q.id); else { const F = q.F = FINALI[q.id]; fermaTutto(); scena(q, MEL(F.ev), Object.assign({ r: RIGO_LARGO(), file: ["acc"] }, LG, F.o)); } },
  ascolta: q => suonaScena(q.B, { sec: q.F.sec }),
  giusto: q => q.giusta === "tr" ? "l'ultima nota è sull'1, il forte" : "l'ultima nota è su un tempo debole",
  sbagliato: () => "Guarda sotto l'ultima nota: c'è <b>F</b> o <b>d</b>?"
}));

/* ---------- 9. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Ritmo iniziale", "il modo in cui comincia una melodia rispetto al primo tempo forte."],
  [2, "Tetico", "la melodia comincia in battere, sul primo tempo forte (Fra Martino)."],
  [3, "Anacrusico", "la melodia comincia in levare, prima del tempo forte (Tanti auguri)."],
  [3, "Anacrusi", "la nota o le note prima della prima stanghetta: la battuta è incompleta."],
  [4, "Acefalo", "«senza testa»: sul forte c'è una pausa e la melodia comincia subito dopo (Quinta di Beethoven)."],
  [6, "Ritmo finale tronco e piano", "tronco: l'ultima nota cade sul tempo forte. Piano: l'ultima nota cade su un tempo debole."]
], [["dettato-ritmico.html", "✍️ Dettato ritmico"], ["dettato-melodico.html", "🎼 Dettato melodico"], ["sincope-e-contrattempo.html", "📖 Sincope e contrattempo"]]));

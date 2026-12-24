/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "La frase", colore: "var(--c0)" },
  { nome: "Le forme", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
/* ---------- 1. La frase ---------- */
const G1 = "q:e4 q:e4 q:f4 q:g4 q:g4 q:f4 q:e4 q:d4 q:c4 q:c4 q:d4 q:e4", GD = " q.:e4 8:d4 h:d4", GR = " q.:d4 8:c4 h:c4";
function dueFrasi(P, vis) {
  fermaTutto(); svgGioia(); const arco = (t, c) => `<path d="M215 30 Q1030 -46 1850 30" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><text class="titoletto" x="1030" y="${-6}" style="font-size:42px;fill:${c};paint-order:stroke;stroke:#fff;stroke-width:16px">${t}</text>`;
  P.Ba = scenaPic(P, "s1", G1 + GD, { senzaFine: true, larga: [[13.5, 13.2]] }); q1(".s1").insertAdjacentHTML("beforeend", arco(vis > 1 ? "domanda" : "prima frase", "#0369A1")); P.Bb = null;
  if (vis > 1) { P.Bb = scenaPic(P, "s2", G1 + GR, { i0: 0, larga: [[13.5, 13.2]] }); q1(".s2").insertAdjacentHTML("beforeend", arco("risposta", "#BE185D")); }
  const segno = (g, B, t, c) => q1(g).insertAdjacentHTML("beforeend", `<text class="titoletto" x="${B.x(14) + 40}" y="290" style="font-size:36px;fill:${c}">${t}</text>`);
  if (vis > 1) { segno(".s1", P.Ba, "RE: in sospeso", "#0369A1"); segno(".s2", P.Bb, "DO: conclusa", "#BE185D"); }
}
const svgGioia = () => svg(VB, gruppoPic("s1", 44) + gruppoPic("s2", 252));
PASSI.push({
  cap: 0, breve: "La frase", titolo: "La frase musicale",
  punti: [
    `Quando parliamo usiamo delle frasi, con una pausa per respirare. Anche la musica! Una <b>frase musicale</b> è un pezzo di melodia che ha un <b>senso compiuto</b>. ${ASCOLTA("asc", "▶ Ascolta", "1")}`,
    "Spesso dura <b>4 battute</b> (o 8) e finisce con una nota lunga: lì chi canta o suona uno strumento a fiato può <b>respirare</b>.",
    `Spesso due frasi si parlano: la prima fa una <b>domanda</b> e resta in sospeso, la seconda dà la <b>risposta</b> e finisce sulla tonica. ${ASCOLTA("asc", "▶ Tutte e due", "2")}`
  ],
  quaderno: "<p><b>Frase musicale</b>: parte di melodia con un senso compiuto, spesso di 4 battute (o di 8). <b>Domanda</b>: finisce in sospeso. <b>Risposta</b>: finisce sulla tonica, conclusa.</p>",
  crea() { svgGioia(); strumenti([{ t: "▶ La domanda", fn: () => this.asc(1) }, { t: "▶ Domanda e risposta", cls: "forte", fn: () => this.asc(2) }, { suggerimento: "Inno alla gioia, Beethoven" }]); },
  asc(n) { n = +n; dueFrasi(this, n); const sec = .4, t = suonaScena(this.Ba, { sec, senzaColpi: true }); if (n > 1) suonaScena(this.Bb, { sec, senzaColpi: true, insieme: true, da: 16 * sec + .25 }); },
  fase(f, anim) { dueFrasi(this, f === 2 ? 2 : 1); if (f === 1) { const B = this.Ba; q1(".s1").insertAdjacentHTML("beforeend", `<text class="titoletto" x="${B.x(14) + 60}" y="290" style="font-size:38px;fill:#6D28D9">respiro</text><path class="guida-l" d="M${B.x(14) + 60} 250 V215" style="stroke:#6D28D9;stroke-width:5"/>`); } cart(["Questa <b>frase</b>: 4 battute", "Alla fine si <b>respira</b>", "<b>Domanda</b> e <b>risposta</b>"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- melodie famose (di pubblico dominio), due frasi alla volta: [prima, seconda, titolo] ---------- */
const COPPIE = {
  A: [   // uguali
    ["q:c4 q:c4 q:c4 q:d4 h:e4 h:d4 q:c4 q:e4 q:d4 q:d4 w:c4", "q:c4 q:c4 q:c4 q:d4 h:e4 h:d4 q:c4 q:e4 q:d4 q:d4 w:c4", "Au clair de la lune, canto popolare francese"],
    ["q:g4 q:g4 q:f4 q:f4 q:e4 q:e4 h:d4", "q:g4 q:g4 q:f4 q:f4 q:e4 q:e4 h:d4", "Brilla brilla la stellina, la parte in mezzo"],
    ["q:c4 q:d4 q:e4 q:c4 q:c4 q:d4 q:e4 q:c4", "q:c4 q:d4 q:e4 q:c4 q:c4 q:d4 q:e4 q:c4", "Fra Martino campanaro"]],
  "A'": [  // variate
    ["q:e4 q:e4 q:f4 q:g4 q:g4 q:f4 q:e4 q:d4 q:c4 q:c4 q:d4 q:e4 q.:e4 8:d4 h:d4", "q:e4 q:e4 q:f4 q:g4 q:g4 q:f4 q:e4 q:d4 q:c4 q:c4 q:d4 q:e4 q.:d4 8:c4 h:c4", "Inno alla gioia, Beethoven"],
    ["q:g4 q:e4 h:e4 q:f4 q:d4 h:d4 q:c4 q:d4 q:e4 q:f4 q:g4 q:g4 h:g4", "q:g4 q:e4 h:e4 q:f4 q:d4 h:d4 q:c4 q:e4 q:g4 q:g4 w:c4", "Hänschen klein, canto popolare tedesco"]],
  B: [   // nuove
    ["q:c4 q:c4 q:g4 q:g4 q:a4 q:a4 h:g4 q:f4 q:f4 q:e4 q:e4 q:d4 q:d4 h:c4", "q:g4 q:g4 q:f4 q:f4 q:e4 q:e4 h:d4 q:g4 q:g4 q:f4 q:f4 q:e4 q:e4 h:d4", "Brilla brilla la stellina"],
    ["q:e4 q:e4 h:e4 q:e4 q:e4 h:e4 q:e4 q:g4 q.:c4 8:d4 w:e4", "q:f4 q:f4 q.:f4 8:f4 q:f4 q:e4 q:e4 8:e4 8:e4 q:e4 q:d4 q:d4 q:e4 h:d4 h:g4", "Jingle bells, James Pierpont"],
    ["q:g4 q:e4 h:e4 q:f4 q:d4 h:d4 q:c4 q:e4 q:g4 q:g4 w:c4", "q:d4 q:d4 q:d4 q:d4 q:d4 q:e4 h:f4 q:e4 q:e4 q:e4 q:e4 q:e4 q:f4 h:g4", "Hänschen klein, canto popolare tedesco"],
    ["q:c4 q:c4 q:c4 q:d4 h:e4 h:d4 q:c4 q:e4 q:d4 q:d4 w:c4", "q:d4 q:d4 q:d4 q:d4 h:a3 h:a3 q:d4 q:c4 q:b3 q:a3 w:g3", "Au clair de la lune, canto popolare francese"]]
};
const TINTA = { A: "#0369A1", "A'": "#6D28D9", B: "#BE185D" };
/* due pentagrammi, uno per frase, con la lettera sopra */
function coppia(P, [a, b, titolo], l) {
  svg(VB, gruppoPic("s1", 62) + gruppoPic("s2", 262));
  const arco = (g, t, c) => q1(g).insertAdjacentHTML("beforeend", `<path d="M215 30 Q1030 -40 1850 30" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><text class="titoletto" x="1030" y="2" style="font-size:64px;fill:${c};paint-order:stroke;stroke:#fff;stroke-width:20px">${t}</text>`);
  const una = (g, m) => scenaPic(P, g, m, { senzaFine: g === "s1" });
  P.Ba = una("s1", a); P.Bb = una("s2", b); arco(".s1", "A", TINTA.A); arco(".s2", l, TINTA[l]);
}
/* suona le due frasi con il pianoforte (senza bisogno del disegno) */
function suonaCoppia([a, b], P) {
  fermaTutto(); let t = .15; const sec = .42;
  [a, b].forEach((m, k) => { MEL(m).forEach((e, i) => { const d = valore(e.fig, e.punti) * sec; suona(e.midi, t, d * 1.02, 1); const g = k ? ".s2" : ".s1"; dopo(t * 1000, () => salta(q1(`${g} .ev[data-i="${i}"]`))); t += d; }); t += .35; });
}

/* ---------- 2. Uguale, variato, diverso ---------- */
PASSI.push({
  cap: 0, breve: "Uguale o diverso", titolo: "Ripetere, variare, cambiare",
  punti: [
    `Dopo una frase il compositore può <b>ripeterla</b> uguale. Le diamo la stessa lettera: <b>A A</b>. ${ASCOLTA("asc", "▶ A A", "0")}`,
    `Può <b>variarla</b>: la riconosci, ma qualcosa è cambiato. Si scrive <b>A'</b> (A primo). Nell'«Inno alla gioia» cambia solo la fine. ${ASCOLTA("asc", "▶ A A'", "1")}`,
    `Oppure può scrivere qualcosa di <b>nuovo</b>, in contrasto: è la <b>B</b>. ${ASCOLTA("asc", "▶ A B", "2")}`
  ],
  quaderno: "<p>Le lettere indicano le parti di un brano. <b>A A</b>: ripetizione. <b>A A'</b>: variazione. <b>A B</b>: contrasto, una parte nuova.</p>",
  crea() { strumenti([{ gruppo: ["ripetizione", "variazione", "contrasto"].map((t, i) => ({ t, fn: () => this.asc(i) })), id: "gRi" }, { suggerimento: "…" }]); },
  disegna(i) {
    fermaTutto(); this.i = +i; const l = ["A", "A'", "B"][this.i], C = COPPIE[l][0]; coppia(this, C, l);
    document.querySelectorAll("#gRi .btn").forEach((b, k) => b.classList.toggle("on", k === this.i)); STRUM.querySelector(".suggerimento").textContent = C[2];
    cart(["<b>Ripetizione</b>: A A", "<b>Variazione</b>: A A'", "<b>Contrasto</b>: A B"][this.i], false);
  },
  asc(i) { this.disegna(i); suonaCoppia(COPPIE[["A", "A'", "B"][this.i]][0]); },
  fase(f) { this.disegna(f); ascoltaNelTesto(this); }
});

/* ---------- le forme, con musica vera: a sinistra il video, a destra la mappa delle parti ----------
   Un brano: { titolo, chi, yt, canale, img (da media/storia/, facoltativa), parti: [[sigla, che cosa si sente]] }
   Niente parte da YouTube finché non si preme ▶ (youtube-nocookie.com). Per cambiare un video basta cambiare «yt» e «canale». */
const TINTE = { A: "#7DD3FC", "A'": "#BAE6FD", B: "#F9A8D4", C: "#FCD34D", tema: "#7DD3FC", strofa: "#A7F3D0", ritornello: "#FDBA74", ponte: "#DDD6FE", intro: "#E2E8F0", "pre-rit.": "#FDE68A" };
const tinta = s => TINTE[s] || (/^var/.test(s) ? "#C7D2FE" : /^coda/.test(s) ? "#E2E8F0" : "#E2E8F0");
const copertina = b => `<button class="bf-cop${b.img ? "" : " senza"}" aria-label="Ascolta: ${b.titolo}">${b.img ? `<img src="media/storia/${b.img}" alt="">` : ""}<span class="bf-tit"><b>${b.titolo}</b>${b.chi}</span><span class="bf-play">▶</span></button>`;
const mappaHTML = (b, coperta) => `<div class="bf-mappa${b.parti.length > 5 ? " lunga" : ""}">` + b.parti.map(([l, t], i) => `<button class="bf-p${coperta ? " coperta" : ""}" data-i="${i}"><span class="bf-l${l.length > 2 ? " parola" : ""}" style="background:${tinta(l)}">${l}</span><span class="bf-t">${t}</span></button>`).join("") + `</div>`;
function branoNelPalco(b, coperta) {
  PALCO.innerHTML = `<div class="brano-forma"><div class="bf-video">${copertina(b)}</div><div class="bf-lato">${mappaHTML(b, coperta)}</div></div>`;
  q1(".bf-cop").addEventListener("click", () => { fermaTutto(); q1(".bf-video").innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.yt}?autoplay=1&rel=0&playsinline=1" title="${b.titolo}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; });
  seguiMappa();
}
/* si tocca la parte che si sente: resta accesa (e, se era coperta, si scopre) */
function seguiMappa() { qa(".bf-p").forEach(p => p.addEventListener("click", () => { qa(".bf-p").forEach(x => x.classList.toggle("ora", x === p)); p.classList.remove("coperta"); })); }
function passoBrano(o) {
  return {
    cap: 1, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() {
      this.i = -1; this.coperta = false;
      strumenti([...(o.brani.length > 1 ? [{ gruppo: o.brani.map((b, i) => ({ t: b.corto || b.titolo, fn: () => this.scegli(i) })), id: "gBr" }] : []),
        { t: "🙈 Copri la mappa", id: "bCopri", fn: () => this.copri() }, { suggerimento: "…" }]);
    },
    scegli(i) {
      if (i === this.i) return; fermaTutto(); this.i = i; const b = o.brani[i]; this.coperta = false; branoNelPalco(b, false); this.scritte();
      document.querySelectorAll("#gBr .btn").forEach((x, k) => x.classList.toggle("on", k === i)); STRUM.querySelector(".suggerimento").textContent = "Video: " + b.canale;
      cart(`${o.nome} <span class="piccolo">· ${b.chi}</span>`, false);
    },
    copri() { this.coperta = !this.coperta; qa(".bf-p").forEach(p => { p.classList.toggle("coperta", this.coperta); p.classList.remove("ora"); }); this.scritte(); },
    scritte() { $("#bCopri").textContent = this.coperta ? "👀 Mostra la mappa" : "🙈 Copri la mappa"; },
    fase(f) { this.scegli((o.fasi || [])[f] || 0); }
  };
}
/* ---------- 3. AB ---------- */
PASSI.push(passoBrano({
  breve: "Forma AB", titolo: "La forma binaria: AB", nome: "Forma <b>binaria</b>: A B",
  brani: [{ titolo: "Aria sulla quarta corda", chi: "Johann Sebastian Bach", yt: "pzlw6fUux4o", canale: "Voices of Music (canale ufficiale), strumenti d'epoca", img: "barocco/p-bach-3.jpg",
    parti: [["A", "comincia con una nota lunghissima dei violini"], ["A", "la stessa parte, ripetuta"], ["B", "una melodia nuova: dura il doppio di A"], ["B", "la stessa parte, ripetuta"]] }],
  punti: [
    "La <b>forma</b> è come sono messe in fila le parti di un brano: il suo «progetto».",
    "La più semplice ha due parti diverse: è la forma <b>binaria</b>, <b>AB</b>. Spesso ogni parte si ripete.",
    "Ascolta l'<b>Aria</b> di Bach, famosa come sigla di «Superquark». Quando cambia la parte, tocca la sua lettera."
  ],
  quaderno: "<p><b>Forma</b>: come sono ordinate le parti di un brano. <b>Binaria</b> (AB): due parti diverse, spesso ripetute. Esempio: «Aria sulla quarta corda» di Bach.</p>"
}));
/* ---------- 4. ABA ---------- */
PASSI.push(passoBrano({
  breve: "Forma ABA", titolo: "La forma ternaria: ABA", nome: "Forma <b>ternaria</b>: A B A", fasi: [0, 0, 1],
  brani: [
    { titolo: "Lascia ch'io pianga", corto: "L'aria di Händel", chi: "Georg Friedrich Händel", yt: "EKo_EmfEPWs", canale: "Voices of Music (canale ufficiale), strumenti d'epoca", img: "barocco/haendel-rinaldo.jpg",
      parti: [["A", "«Lascia ch'io pianga»: lenta e cantabile"], ["B", "«Il duolo infranga»: parole e melodia nuove"], ["A", "torna «Lascia ch'io pianga»; spesso chi canta aggiunge abbellimenti"]] },
    { titolo: "Minuetto", corto: "Il Minuetto di Boccherini", chi: "Luigi Boccherini", yt: "qmf3vZBKt3Q", canale: "Halidon Music (canale ufficiale)", img: "classicismo/boccherini.jpg",
      parti: [["A", "il minuetto, con la melodia famosa"], ["B", "il «trio»: una melodia nuova"], ["A", "torna il minuetto"]] }
  ],
  punti: [
    "Se dopo la B torna la <b>A</b>, la forma è <b>ternaria</b>: <b>ABA</b>. Si parte, si cambia, si torna.",
    "Nell'opera barocca è l'<b>aria col da capo</b>: finita la B, si legge «D.C.» e si ricomincia. Ascolta Händel.",
    "Nel Classicismo è la forma del <b>minuetto</b>: minuetto, trio, minuetto. Ascolta Boccherini."
  ],
  quaderno: "<p><b>Ternaria</b> (ABA): la prima parte torna alla fine. Esempi: l'aria col da capo («Lascia ch'io pianga» di Händel) e il minuetto con il trio (Boccherini).</p>"
}));
/* ---------- 5. Rondò ---------- */
PASSI.push(passoBrano({
  breve: "Il rondò", titolo: "Il rondò: ABACA", nome: "<b>Rondò</b>: A B A C A", fasi: [0, 0, 1],
  brani: [
    { titolo: "Per Elisa", chi: "Ludwig van Beethoven", yt: "s71I_EWJk7I", canale: "Steinway & Sons (canale ufficiale), Lang Lang", img: "romanticismo/quinta.jpg",
      parti: [["A", "il ritornello: il tema che conoscono tutti"], ["B", "primo episodio: in maggiore, più veloce e leggero"], ["A", "torna il ritornello"], ["C", "secondo episodio: agitato, la mano sinistra ribatte sempre la stessa nota"], ["A", "ancora il ritornello"]] },
    { titolo: "Rondeau", corto: "Rondeau di Purcell", chi: "Henry Purcell, da «Abdelazer»", yt: "VVivtti-n-w", canale: "Voices of Music (canale ufficiale), strumenti d'epoca",
      parti: [["A", "il ritornello, suonato due volte"], ["B", "primo episodio: in maggiore"], ["A", "torna il ritornello"], ["C", "secondo episodio, ancora diverso"], ["A", "ancora il ritornello"]] }
  ],
  punti: [
    "Nel <b>rondò</b> la parte A, il <b>ritornello</b>, torna sempre. In mezzo ci sono parti ogni volta diverse, gli <b>episodi</b>: B, C…",
    "Il più famoso è «<b>Per Elisa</b>» di Beethoven: conta quante volte torna il tema.",
    "Prima si chiamava <b>rondeau</b>, alla francese. Questo di Purcell è del 1695: dura due minuti e le parti si sentono bene."
  ],
  quaderno: "<p><b>Rondò</b> (ABACA): il <b>ritornello</b> (A) torna sempre e si alterna con <b>episodi</b> diversi (B, C). Esempi: «Per Elisa» di Beethoven, Rondeau di Purcell.</p>"
}));
/* ---------- 6. Tema con variazioni ---------- */
PASSI.push(passoBrano({
  breve: "Tema e variazioni", titolo: "Tema con variazioni", nome: "<b>Tema con variazioni</b>: A A' A'' …", fasi: [0, 0, 1],
  brani: [
    { titolo: "«Ah vous dirai-je, maman»", corto: "Mozart", chi: "Wolfgang Amadeus Mozart", yt: "fGGWtz_v6xM", canale: "ClassicalSoundings (canale non ufficiale), Steven Lubin", img: "classicismo/stellina.jpg",
      parti: [["tema", "la melodia di «Brilla brilla la stellina»"], ["var. 1", "note veloci alla mano destra"], ["var. 2", "note veloci alla mano sinistra"], ["var. 8", "in minore"], ["var. 11", "lenta: Adagio"], ["var. 12", "veloce, e il tempo diventa 3/4"]] },
    { titolo: "Capriccio n. 24", corto: "Paganini", chi: "Niccolò Paganini", yt: "MFvdjfPIeDA", canale: "Augustin Hadelich (canale ufficiale)", img: "romanticismo/paganini.jpg",
      parti: [["tema", "breve, con un ritmo che si ripete"], ["var. 3", "a ottave: due note insieme"], ["var. 9", "la mano sinistra pizzica le corde"], ["finale", "arpeggi velocissimi"]] }
  ],
  punti: [
    "Si presenta una melodia, il <b>tema</b>, e poi la si ripete <b>trasformata</b>: più note, un altro ritmo, in minore, più lenta…",
    "Mozart ha scritto <b>dodici variazioni</b> sulla melodia che noi conosciamo come «<b>Brilla brilla la stellina</b>». Qui ne trovi cinque da riconoscere.",
    "Paganini usa le variazioni per far vedere tutto quello che sa fare un <b>violino</b>, da solo."
  ],
  quaderno: "<p><b>Tema con variazioni</b> (A A' A''…): una melodia ripetuta più volte, ogni volta trasformata. Esempio: le variazioni di Mozart su «Ah vous dirai-je, maman».</p>"
}));
/* ---------- 7. La canzone ---------- */
PASSI.push(passoBrano({
  breve: "La canzone", titolo: "Strofa e ritornello: la canzone", nome: "<b>Strofa e ritornello</b>", fasi: [0, 0, 1],
  brani: [
    { titolo: "Azzurro", chi: "Adriano Celentano, 1968", yt: "Jzf9C_PF5hE", canale: "Adriano Celentano, caricato dalla casa discografica",
      parti: [["strofa", "in minore: comincia il racconto"], ["ritornello", "in maggiore: comincia con il titolo"], ["strofa", "stessa musica, parole nuove"], ["ritornello", "uguale a prima"], ["strofa", "ancora parole nuove"], ["ritornello", "uguale a prima"]] },
    { titolo: "Someone like you", chi: "Adele, 2011", yt: "hLQl3WQQoQ0", canale: "Adele (canale ufficiale)",
      parti: [["intro", "solo il pianoforte"], ["strofa", "voce bassa, quasi parlata"], ["pre-rit.", "prepara il ritornello"], ["ritornello", "la voce sale"], ["strofa", "parole nuove"], ["pre-rit.", "come prima"], ["ritornello", "come prima"], ["ponte", "una parte nuova"], ["ritornello", "due volte, per finire"]] }
  ],
  punti: [
    "Tante canzoni alternano <b>strofa</b> e <b>ritornello</b>. In «Azzurro» si sente bene: la strofa è in minore, il ritornello in maggiore.",
    "Nella <b>strofa</b> di solito la melodia si ripete ma le <b>parole cambiano</b>. Il <b>ritornello</b> torna più volte, di solito con <b>parole e musica uguali</b>.",
    "Ci possono essere anche un'<b>introduzione</b> (intro), un <b>pre-ritornello</b> e un <b>ponte</b> (bridge), una parte nuova prima della fine. Ascolta Adele."
  ],
  quaderno: "<p><b>Strofa</b>: di solito stessa musica, parole diverse. <b>Ritornello</b>: torna più volte, di solito con musica e parole uguali. <b>Intro</b>: l'inizio, spesso strumentale. <b>Ponte</b> (bridge): parte nuova, spesso prima dell'ultimo ritornello.</p>"
}));

/* ---------- 8. Uguale, variata o nuova? ---------- */
const ORECCHIO_F = `<text x="500" y="200" text-anchor="middle" font-size="120">👂</text><text class="titoletto" x="500" y="290">Premi «Ascolta»</text>`;
PASSI.push(passoQuiz({
  cap: 2, breve: "Uguale o diverso?", titolo: "La seconda frase è uguale?",
  punti: ["Ascolta due frasi di una melodia famosa. La seconda è <b>uguale</b>, <b>variata</b> o <b>nuova</b>?", "Variata vuol dire che riconosci la melodia, ma c'è qualche nota diversa."],
  opzioni: [["uguale (A A)", "A"], ["variata (A A')", "A'"], ["nuova (A B)", "B"]], domanda: "Com'è la seconda frase?", subito: true, zitto: true,
  nuova: q => { q.k = caso(["A", "A'", "B"]); q.C = caso(COPPIE[q.k]); q.chiave = q.k + q.C[2]; return q.k; },
  disegna(q, risolta) { if (risolta) coppia(q, q.C, q.k); else svg(VB, `<g class="scena">${ORECCHIO_F}</g>`); },
  ascolta: q => suonaCoppia(q.C),
  giusto: q => `${{ A: "<b>A A</b>", "A'": "<b>A A'</b>", B: "<b>A B</b>" }[q.k]} <span class="piccolo">· ${q.C[2]}</span>`, sbagliato: () => "Riascolta: la melodia della seconda la <b>conosci già</b>?"
}));

/* ---------- 9. Che forma è? (musica vera) ---------- */
const DA_SCOPRIRE = [
  { f: "ABA", titolo: "Danza russa", chi: "Pëtr Il'ič Čajkovskij, da «Lo schiaccianoci»", yt: "41sgH_bbgck", canale: "Oslo Philharmonic (canale ufficiale)", perche: "l'inizio torna alla fine",
    parti: [["A", "la danza, suonata due volte"], ["B", "una melodia nuova, negli strumenti gravi"], ["A", "torna la danza, sempre più veloce"]] },
  { f: "rondo", titolo: "Il cucù", chi: "Louis-Claude Daquin, 1735", yt: "z5UmdcYT_pE", canale: "Stefan Temmingh, caricato dalla casa discografica", perche: "il ritornello torna tre volte",
    parti: [["A", "il ritornello, con il verso del cucù"], ["B", "primo episodio"], ["A", "torna il ritornello"], ["C", "secondo episodio"], ["A", "ancora il ritornello"]] },
  { f: "var", titolo: "Sinfonia n. 94, secondo movimento", chi: "Joseph Haydn", yt: "VOLy6JxEDLw", canale: "Severinus Boethius (canale non ufficiale), Berliner Philharmoniker", img: "classicismo/sorpresa.jpg", perche: "la melodia è sempre trasformata",
    parti: [["tema", "semplice e piano, con un colpo a sorpresa"], ["var. 1", "i violini ricamano sopra il tema"], ["var. 2", "in minore, forte"], ["var. 3", "l'oboe ribatte le note"], ["var. 4", "tutta l'orchestra"]] }
];
PASSI.push(passoQuiz({
  cap: 2, breve: "Che forma è?", titolo: "Che forma è? A orecchio",
  punti: ["Fai partire il brano e scrivi una lettera per ogni parte. Che forma viene fuori?", "Ogni volta che senti la melodia dell'inizio, scrivi <b>A</b>. Se la senti trasformata, scrivi <b>A'</b>."],
  opzioni: [["ABA", "ABA"], ["rondò ABACA", "rondo"], ["tema con variazioni", "var"]], domanda: "Che forma è?",
  nuova: q => { q.n = q.n === undefined ? 0 : (q.n + 1) % DA_SCOPRIRE.length; q.b = DA_SCOPRIRE[q.n]; q.chiave = q.b.f; return q.b.f; },
  disegna(q, risolta) {
    if (risolta && q1(".bf-lato")) { q1(".bf-lato").innerHTML = mappaHTML(q.b, false); seguiMappa(); return; }   // il video non si ferma
    branoNelPalco(q.b, false); q1(".bf-lato").innerHTML = `<div class="bf-chiedi"><span>👂</span>Brano ${q.n + 1} di ${DA_SCOPRIRE.length}<small>Ascolta e scrivi una lettera per ogni parte</small></div>`;
  },
  giusto: q => `${q.b.perche}: <b>${{ ABA: "forma ternaria", rondo: "rondò", var: "tema con variazioni" }[q.b.f]}</b>`, sbagliato: () => "Riascolta: la melodia dell'inizio torna? <b>Quante volte</b>? Uguale o trasformata?"
}));

/* ---------- 10. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Frase musicale", "parte di melodia con un senso compiuto, spesso di 4 battute (o di 8)."],
  [1, "Domanda e risposta", "la prima frase resta in sospeso, la seconda finisce sulla tonica."],
  [2, "Ripetizione, variazione, contrasto", "A A · A A' · A B."],
  [3, "Forma", "come sono ordinate le parti di un brano. Binaria: AB («Aria sulla quarta corda»)."],
  [4, "Forma ternaria", "ABA: l'aria col da capo («Lascia ch'io pianga»), il minuetto con il trio."],
  [5, "Rondò", "ABACA: il ritornello torna sempre, gli episodi cambiano («Per Elisa»)."],
  [6, "Tema con variazioni", "una melodia ripetuta e ogni volta trasformata (Mozart, Paganini)."],
  [7, "Strofa e ritornello", "strofa: di solito stessa musica, parole diverse. Ritornello: torna più volte, di solito uguale."]
], [["segni-di-ripetizione.html", "📖 I segni di ripetizione"], ["dettato-melodico.html", "🎼 Dettato melodico"], ["storia-classicismo.html", "🏛️ Il Classicismo"]]));

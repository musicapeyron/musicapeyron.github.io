/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "Che cosa vibra?", colore: "var(--c0)" },
  { nome: "Le classi degli strumenti", colore: "var(--c1)" },
  { nome: "L'orchestra", colore: "#F472B6" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
/* foto e suoni sono quelli di «Riconosci lo strumento»: [nome, classe, sezione d'orchestra, larghezza e altezza della foto] */
const ST = {
  violino: ["Violino", "c", "archi", 151, 317], viola: ["Viola", "c", "archi", 176, 333], violoncello: ["Violoncello", "c", "archi", 168, 406], contrabbasso: ["Contrabbasso", "c", "archi", 179, 464],
  arpa: ["Arpa", "c", "", 210, 462], pianoforte: ["Pianoforte", "c", "", 476, 415],
  flauto: ["Flauto traverso", "a", "legni", 295, 187], oboe: ["Oboe", "a", "legni", 294, 190], clarinetto: ["Clarinetto", "a", "legni", 300, 195], fagotto: ["Fagotto", "a", "legni", 370, 239], sassofono: ["Sassofono", "a", "legni", 137, 336],
  tromba: ["Tromba", "a", "ottoni", 297, 107], corno: ["Corno", "a", "ottoni", 319, 212], trombone: ["Trombone", "a", "ottoni", 396, 105], tuba: ["Tuba", "a", "ottoni", 233, 371],
  timpani: ["Timpani", "m", "percussioni", 455, 241], rullante: ["Rullante", "m", "percussioni", 280, 245],
  xilofono: ["Xilofono", "i", "percussioni", 455, 278], glockenspiel: ["Glockenspiel", "i", "percussioni", 344, 184], triangolo: ["Triangolo", "i", "percussioni", 195, 240], piatti: ["Piatti", "i", "percussioni", 351, 220]
};
const CLASSI = { i: ["Idiofoni", "vibra il corpo stesso dello strumento", "#C2410C", "#FFEDD5"], m: ["Membranofoni", "vibra una membrana tesa", "#7C3AED", "#EDE9FE"], c: ["Cordofoni", "vibrano le corde", "#0369A1", "#E0F2FE"], a: ["Aerofoni", "vibra l'aria", "#047857", "#D1FAE5"] };

/* ---------- ascolto dei passaggi (file audio del sito): uno alla volta, si ferma cambiando passo ---------- */
let CLIP = null;
function fermaClip() { if (CLIP) { CLIP.pause(); CLIP = null; } }
const zittisciBase = zittisci; zittisci = function () { zittisciBase(); fermaClip(); };
const TURNO = {};
function suonaStrumento(id) {
  fermaTutto(); const n = TURNO[id] = ((TURNO[id] || 0) % 2) + 1;       // ogni volta un passaggio diverso
  CLIP = new Audio(`media/strumenti/audio/${id}/${n}.mp3`); CLIP.volume = .9; const c = CLIP; c.play().catch(() => { });
  c.addEventListener("ended", () => { if (CLIP === c) CLIP = null; });
}
/* cornice con la foto intera dello strumento e il nome */
function foto(id, x, y, w, h, o = {}) {
  const [n, cl, , fw, fh] = ST[id], th = o.testo === false ? 0 : 34, k = Math.min((w - 20) / fw, (h - th - 18) / fh), iw = fw * k, ih = fh * k;
  return `<g class="foto vela ${o.cls || ""}" data-id="${id}" style="cursor:pointer"><rect class="tab-r cornice" x="${x}" y="${y}" width="${w}" height="${h}" rx="14" style="fill:#fff"/><image href="media/strumenti/immagini/${id}.webp" x="${x + (w - iw) / 2}" y="${y + 9 + (h - th - 18 - ih) / 2}" width="${iw}" height="${ih}"/>` +
    (th ? `<text class="titoletto" x="${x + w / 2}" y="${y + h - 13}" style="font-size:${o.px || 20}px">${n}</text>` : "") + `</g>`;
}
function fotoVive(fn) { qa(".foto").forEach(g => g.addEventListener("click", () => { suonaStrumento(g.dataset.id); evidenzia([g.dataset.id]); if (fn) fn(g.dataset.id); else cart(`<b>${ST[g.dataset.id][0]}</b> <span class="piccolo">· ${CLASSI[ST[g.dataset.id][1]][0].toLowerCase()}: ${CLASSI[ST[g.dataset.id][1]][1]}</span>`, false); })); }
function evidenzia(ids) { qa(".foto").forEach(g => { const si = ids.includes(g.dataset.id), r = g.querySelector(".cornice"); r.style.stroke = si ? CLASSI[ST[g.dataset.id][1]][2] : "#CBD5E1"; r.style.strokeWidth = si ? 4.5 : 1.5; }); }

/* disegni piccoli: che cosa vibra (corpo, membrana, corda, aria) */
const DIS = {
  i: `<path d="M-42 26 L0 -40 L42 26 L-26 26" fill="none" stroke="#C2410C" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/><path d="M52 -26 q12 10 0 22 M66 -34 q20 18 0 38" fill="none" stroke="#C2410C" stroke-width="4" stroke-linecap="round"/>`,
  m: `<path d="M-46 -8 V24 C-46 44 46 44 46 24 V-8" fill="#EDE9FE" stroke="#7C3AED" stroke-width="5"/><ellipse cx="0" cy="-8" rx="46" ry="16" fill="#fff" stroke="#7C3AED" stroke-width="5"/><path d="M-26 -34 q26 -14 52 0 M-16 -46 q16 -9 32 0" fill="none" stroke="#7C3AED" stroke-width="4" stroke-linecap="round"/>`,
  c: `<circle cx="-56" cy="0" r="7" fill="#0369A1"/><circle cx="56" cy="0" r="7" fill="#0369A1"/><path d="M-56 0 Q0 -40 56 0 M-56 0 Q0 40 56 0" fill="none" stroke="#0369A1" stroke-width="3" stroke-dasharray="7 6"/><path d="M-56 0 H56" stroke="#0369A1" stroke-width="5"/>`,
  a: `<rect x="-60" y="-18" width="120" height="36" rx="16" fill="#D1FAE5" stroke="#047857" stroke-width="5"/><path d="M-40 0 q10 -14 20 0 t20 0 t20 0 t20 0" fill="none" stroke="#047857" stroke-width="4.5" stroke-linecap="round"/>`
};

/* ---------- 1. Che cosa vibra? ---------- */
PASSI.push({
  cap: 0, breve: "La vibrazione", titolo: "Ogni suono è una vibrazione",
  punti: [
    "Per fare un suono qualcosa deve <b>vibrare</b>, cioè muoversi avanti e indietro velocissimo. In ogni strumento c'è una parte che vibra. <b>Quale?</b>",
    "Può vibrare il <b>corpo</b> dello strumento, una <b>membrana</b> (una pelle tesa), una <b>corda</b> oppure l'<b>aria</b>.",
    "Due studiosi, <b>Erich von Hornbostel</b> e <b>Curt Sachs</b>, nel <b>1914</b> hanno usato questa idea per ordinare gli strumenti di <b>tutto il mondo</b>."
  ],
  quaderno: "<p><b>Classificazione Hornbostel-Sachs</b> (1914): divide gli strumenti musicali secondo <b>che cosa vibra</b> per produrre il suono.</p>",
  crea() {
    let s = ""; ["i", "m", "c", "a"].forEach((k, i) => { const x = 20 + i * 242, C = CLASSI[k];
      s += `<g class="cl vela" data-k="${k}"><rect x="${x}" y="22" width="232" height="376" rx="18" fill="${C[3]}" stroke="${C[2]}" stroke-width="2.5"/><g transform="translate(${x + 116} 88)">${DIS[k]}</g><text class="titoletto" x="${x + 116}" y="176" style="font-size:23px;fill:${C[2]}">${["il corpo", "una membrana", "una corda", "l'aria"][i]}</text>` + foto(["triangolo", "rullante", "violino", "flauto"][i], x + 16, 194, 200, 188, { px: 19 }) + `</g>`; });
    svg(VB, s); fotoVive(id => cart(`<b>${ST[id][0]}</b> <span class="piccolo">· ${CLASSI[ST[id][1]][1]}</span>`, false)); strumenti([{ suggerimento: "Tocca uno strumento per ascoltarlo" }]);
  },
  fase(f, anim) { fermaTutto(); evidenzia([]); qa(".cl").forEach(g => mostra(g, true)); if (anim && f === 1) qa(".cl > g[transform]").forEach((g, i) => dopo(200 + i * 600, () => { g.style.opacity = .3; dopo(350, () => g.style.opacity = 1); })); cart(["Che cosa vibra?", "Il corpo, una membrana, una corda o l'aria", "Hornbostel e Sachs, 1914"][f], anim); }
});

/* ---------- le quattro classi ---------- */
function passoClasse(k, o) {
  return {
    cap: 1, breve: CLASSI[k][0], titolo: CLASSI[k][0], punti: o.punti, quaderno: o.quaderno,
    crea() {
      const C = CLASSI[k]; let s = `<g transform="translate(92 74) scale(.95)">${DIS[k]}</g><text class="titoletto sx" x="178" y="70" style="font-size:28px;fill:${C[2]}">${C[0]}</text><text class="notina sx" x="178" y="100" style="font-size:20px">${C[1]}</text>`;
      if (o.gruppi) o.gruppi.forEach(([t, x, w]) => s += `<text class="notina" x="${x + w / 2}" y="152">${t}</text>`);
      s += o.foto.map(([id, x, y, w, h]) => foto(id, x, y, w, h, { px: 18 })).join(""); svg(VB, s + (o.extra || "")); fotoVive(o.dice);
      strumenti([{ suggerimento: "Tocca uno strumento per ascoltarlo" }]);
    },
    fase(f, anim) { fermaTutto(); const e = o.fasi[f]; evidenzia(e); qa(".foto").forEach(g => g.style.opacity = !e.length || e.includes(g.dataset.id) ? 1 : .35); cart(o.cart[f], anim); ascoltaNelTesto(this); },
    asc(id) { suonaStrumento(id); cart(`<b>${ST[id][0]}</b>`, false); }
  };
}
/* ---------- 2. Idiofoni ---------- */
PASSI.push(passoClasse("i", {
  punti: [
    "Negli <b>idiofoni</b> vibra <b>tutto lo strumento</b>: non ci sono corde, pelli o canne. «Idio» in greco vuol dire <b>proprio</b>, «fono» vuol dire <b>suono</b>.",
    "Alcuni hanno <b>note precise</b> e possono suonare una melodia: lo <b>xilofono</b> (barre di legno) e il <b>glockenspiel</b> (barre di metallo).",
    "Altri hanno un suono <b>indeterminato</b>, senza una nota precisa: <b>triangolo</b> e <b>piatti</b>. Sono idiofoni anche maracas, nacchere, legnetti e campanelli."
  ],
  quaderno: "<p><b>Idiofoni</b>: vibra il corpo stesso dello strumento. Esempi: xilofono, glockenspiel, triangolo, piatti, maracas, nacchere.</p>",
  gruppi: [["suonano una melodia", 30, 510], ["senza nota precisa", 570, 400]],
  foto: [["xilofono", 30, 168, 265, 225], ["glockenspiel", 310, 168, 235, 225], ["triangolo", 575, 168, 180, 225], ["piatti", 770, 168, 205, 225]],
  fasi: [[], ["xilofono", "glockenspiel"], ["triangolo", "piatti"]], cart: ["Vibra <b>tutto lo strumento</b>", "Note precise: si può suonare una melodia", "Suono <b>indeterminato</b>"]
}));
/* ---------- 3. Membranofoni ---------- */
PASSI.push(passoClasse("m", {
  punti: [
    "Nei <b>membranofoni</b> vibra una <b>membrana</b>, cioè una pelle (o un foglio di plastica) ben <b>tesa</b>. Sono i <b>tamburi</b> di tutto il mondo.",
    "I <b>timpani</b> sono speciali: tendendo la pelle si <b>intonano</b> su una nota precisa.",
    "Il <b>rullante</b> ha un suono indeterminato e secco: sotto ha dei fili di metallo che vibrano con la pelle. Sono membranofoni anche grancassa, tamburello, bongos e djembe."
  ],
  quaderno: "<p><b>Membranofoni</b>: vibra una membrana tesa. Esempi: timpani, rullante, grancassa, tamburello, bongos, djembe.</p>",
  foto: [["timpani", 60, 135, 480, 262], ["rullante", 590, 135, 330, 262]],
  fasi: [[], ["timpani"], ["rullante"]], cart: ["Vibra una <b>pelle tesa</b>", "I timpani hanno una <b>nota precisa</b>", "Il rullante: suono secco e indeterminato"]
}));
/* ---------- 4. Cordofoni ---------- */
PASSI.push(passoClasse("c", {
  punti: [
    "Nei <b>cordofoni</b> vibrano le <b>corde</b>. La cassa di legno rende il suono più forte.",
    "Corde <b>sfregate</b> con l'<b>archetto</b>: violino, viola, violoncello, contrabbasso. Più lo strumento è <b>grande</b>, più è <b>grave</b>.",
    "Corde <b>pizzicate</b> con le dita o con il plettro: <b>arpa</b>, e anche chitarra, liuto, mandolino, ukulele.",
    "Corde <b>percosse</b>: nel <b>pianoforte</b> ogni tasto muove un martelletto che colpisce le corde."
  ],
  quaderno: "<p><b>Cordofoni</b>: vibrano le corde. <b>Sfregate</b> (violino, viola, violoncello, contrabbasso), <b>pizzicate</b> (arpa, chitarra), <b>percosse</b> (pianoforte).</p>",
  gruppi: [["sfregate", 20, 530], ["pizzicate", 565, 150], ["percosse", 730, 250]],
  foto: [["violino", 20, 168, 125, 225], ["viola", 153, 168, 125, 225], ["violoncello", 286, 168, 125, 225], ["contrabbasso", 419, 168, 131, 225], ["arpa", 565, 168, 150, 225], ["pianoforte", 730, 168, 250, 225]],
  fasi: [[], ["violino", "viola", "violoncello", "contrabbasso"], ["arpa"], ["pianoforte"]], cart: ["Vibrano le <b>corde</b>", "Corde <b>sfregate</b> con l'archetto", "Corde <b>pizzicate</b>", "Corde <b>percosse</b> dai martelletti"]
}));
/* ---------- 5. Aerofoni ---------- */
PASSI.push(passoClasse("a", {
  punti: [
    "Negli <b>aerofoni</b> vibra l'<b>aria</b>, di solito dentro un tubo. Sono gli strumenti <b>a fiato</b> (ma anche l'organo e la fisarmonica).",
    "<b>Flauti</b>: il soffio si rompe contro un <b>bordo</b>. Vale per il flauto traverso e per il flauto dolce.",
    "<b>Ance</b>: il soffio fa vibrare una o due linguette di canna. <b>Ancia semplice</b>: clarinetto e sassofono. <b>Ancia doppia</b>: oboe e fagotto.",
    "<b>Bocchino</b>: vibrano le <b>labbra</b> del musicista. Tromba, corno, trombone, tuba."
  ],
  quaderno: "<p><b>Aerofoni</b>: vibra l'aria. A <b>bordo</b> (flauto), ad <b>ancia semplice</b> (clarinetto, sassofono), ad <b>ancia doppia</b> (oboe, fagotto), a <b>bocchino</b> (tromba, corno, trombone, tuba).</p>",
  gruppi: [["bordo", 15, 190], ["ancia semplice", 217, 262], ["ancia doppia", 497, 200], ["bocchino", 712, 275]],
  foto: [["flauto", 15, 168, 190, 225], ["clarinetto", 217, 168, 150, 225], ["sassofono", 375, 168, 108, 225], ["oboe", 497, 168, 200, 109], ["fagotto", 497, 284, 200, 109], ["tromba", 712, 168, 134, 109], ["trombone", 852, 168, 136, 109], ["corno", 712, 284, 134, 109], ["tuba", 852, 284, 136, 109]],
  fasi: [[], ["flauto"], ["clarinetto", "sassofono", "oboe", "fagotto"], ["tromba", "corno", "trombone", "tuba"]], cart: ["Vibra l'<b>aria</b>", "Il soffio contro un <b>bordo</b>", "Il soffio fa vibrare l'<b>ancia</b>", "Vibrano le <b>labbra</b> nel bocchino"]
}));
/* ---------- 6. Elettrofoni ---------- */
PASSI.push({
  cap: 1, breve: "Elettrofoni", titolo: "La quinta classe: gli elettrofoni",
  punti: [
    "Nel Novecento arrivano strumenti in cui il suono nasce dall'<b>elettricità</b>. Sachs aggiunge una quinta classe: gli <b>elettrofoni</b>.",
    "Il <b>theremin</b> si suona <b>senza toccarlo</b>: le mani si muovono vicino a due antenne. La sua interprete più famosa è stata <b>Clara Rockmore</b>.",
    "Il <b>sintetizzatore</b> crea i suoni con circuiti elettronici: può imitare altri strumenti o inventare suoni nuovi. Il suono esce sempre da un <b>altoparlante</b>."
  ],
  quaderno: "<p><b>Elettrofoni</b>: il suono è prodotto con l'elettricità e si sente da un altoparlante. Esempi: sintetizzatore, theremin, tastiera elettronica.</p>",
  crea() {
    let k = ""; for (let i = 0; i < 14; i++) k += `<rect x="${545 + i * 26}" y="262" width="25" height="86" rx="3" fill="#fff" stroke="#1F2937" stroke-width="1.6"/>`; [0, 1, 3, 4, 5, 7, 8, 10, 11, 12].forEach(i => k += `<rect x="${545 + i * 26 + 17}" y="262" width="16" height="52" rx="2" fill="#111827"/>`);
    let m = ""; for (let i = 0; i < 7; i++) m += `<circle cx="${572 + i * 32}" cy="222" r="10" fill="#475569"/><path d="M${572 + i * 32} 222 l${[5, -4, 0, 6, -6, 3, -5][i]} -8" stroke="#F8FAFC" stroke-width="2.5"/>`;
    svg(VB, `<g class="el-g" data-k="t" style="cursor:pointer"><rect class="tab-r" x="30" y="25" width="450" height="372" rx="18"/><rect x="130" y="230" width="220" height="86" rx="10" fill="#92400E" stroke="#451A03" stroke-width="3"/><circle cx="185" cy="273" r="13" fill="#FDE68A"/><circle cx="240" cy="273" r="13" fill="#FDE68A"/><circle cx="295" cy="273" r="13" fill="#FDE68A"/><path d="M330 230 V75" stroke="#64748B" stroke-width="8" stroke-linecap="round"/><path d="M130 258 H92 C62 258 62 296 92 296 H130" fill="none" stroke="#64748B" stroke-width="8" stroke-linecap="round"/><path d="M360 105 q18 16 0 34 M376 92 q32 30 0 60" fill="none" stroke="#7C3AED" stroke-width="4" stroke-linecap="round"/><text class="notina" x="405" y="80">altezza</text><text class="notina" x="86" y="228">volume</text><text class="titoletto" x="255" y="372">Theremin</text></g>` +
      `<g class="el-g" data-k="s" style="cursor:pointer"><rect class="tab-r" x="510" y="25" width="450" height="372" rx="18"/><rect x="532" y="190" width="392" height="170" rx="12" fill="#1E293B"/>${m}<rect x="800" y="206" width="100" height="32" rx="5" fill="#67E8F9"/>${k}<text class="titoletto" x="735" y="90">Sintetizzatore</text><text class="notina" x="735" y="125">manopole, circuiti e tasti</text></g>`);
    qa(".el-g").forEach(g => g.addEventListener("click", () => g.dataset.k === "t" ? this.theremin() : this.synth()));
    strumenti([{ t: "▶ Theremin", fn: () => this.theremin() }, { t: "▶ Sintetizzatore", fn: () => this.synth() }, { suggerimento: "Suoni creati ora dal computer: anche lui è un elettrofono!" }]);
  },
  voce(tipo, note, taglio) {                       // note: [frequenza, inizio, durata]; il suono nasce qui, da un oscillatore
    fermaTutto(); const ac = audio(); if (!ac) return; const t = ac.currentTime + .05, o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(), fine = note[note.length - 1][1] + note[note.length - 1][2];
    o.type = tipo; f.type = "lowpass"; f.frequency.value = taglio || 4000; g.gain.setValueAtTime(.0001, t); o.connect(f); f.connect(g); g.connect(master);
    const os = [o]; if (tipo === "sine") { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5.5; lg.gain.value = 9; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + fine + .3); os.push(l); note.forEach(([h, a, d], i) => i ? o.frequency.exponentialRampToValueAtTime(h, t + a + .18) || o.frequency.setValueAtTime(h, t + a + d) : (o.frequency.setValueAtTime(h, t), o.frequency.setValueAtTime(h, t + d))); g.gain.exponentialRampToValueAtTime(.45, t + .25); g.gain.setValueAtTime(.45, t + fine - .2); g.gain.exponentialRampToValueAtTime(.0001, t + fine); }
    else { note.forEach(([h, a, d]) => { o.frequency.setValueAtTime(h, t + a); g.gain.setValueAtTime(.0001, t + a); g.gain.exponentialRampToValueAtTime(.22, t + a + .01); g.gain.exponentialRampToValueAtTime(.001, t + a + d * .95); f.frequency.setValueAtTime(3500, t + a); f.frequency.exponentialRampToValueAtTime(500, t + a + d); }); }
    o.start(t); o.stop(t + fine + .2); VOCI.push({ g, os }); riposo(fine + .4);
  },
  theremin() { this.voce("sine", [[440, 0, .7], [659, .7, .7], [587, 1.4, .5], [523, 1.9, .5], [440, 2.4, 1.3]]); cart("<b>Theremin</b>: il suono scivola, come una voce", false); },
  synth() { this.voce("sawtooth", [220, 262, 330, 440, 330, 262, 220, 262, 330, 440, 523, 440].map((h, i) => [h, i * .2, .2])); cart("<b>Sintetizzatore</b>: suono creato dai circuiti", false); },
  fase(f, anim) { fermaTutto(); qa(".el-g").forEach((g, i) => g.style.opacity = f === 0 || i === f - 1 ? 1 : .35); cart(["Il suono nasce dall'<b>elettricità</b>", "Il <b>theremin</b>: si suona senza toccarlo", "Il <b>sintetizzatore</b>"][f], anim); }
});

/* ---------- 7. Attenzione agli inganni ---------- */
const INGANNI = [["pianoforte", "Ha i tasti… ma vibrano le <b>corde</b>: è un <b>cordofono</b>"], ["sassofono", "È di metallo… ma ha l'ancia come il clarinetto: <b>aerofono</b>, fra i <b>legni</b>"], ["flauto", "Oggi è di metallo, un tempo era di legno: resta fra i <b>legni</b>"], ["timpani", "Hanno note precise come una melodia… ma vibra la pelle: <b>membranofoni</b>"]];
PASSI.push({
  cap: 1, breve: "Attenti agli inganni", titolo: "Non farti ingannare dall'aspetto",
  punti: [
    "Per classificare uno strumento non contano il <b>materiale</b> o la <b>forma</b>: conta solo <b>che cosa vibra</b>.",
    "Prova tu: di che classe sono questi quattro? Pensaci, poi <b>tocca</b> la foto per scoprire la risposta."
  ],
  quaderno: "<p>Casi particolari: il <b>pianoforte</b> è un cordofono; il <b>sassofono</b> è di metallo ma sta fra i legni, perché ha l'ancia; il <b>flauto traverso</b> è fra i legni anche se oggi è di metallo.</p>",
  crea() {
    let s = ""; INGANNI.forEach(([id], i) => { const x = 20 + i * 242; s += foto(id, x, 40, 232, 280, { px: 21 }) + `<g class="vela nascosto risp" data-id="${id}"><rect x="${x + 16}" y="336" width="200" height="50" rx="25" fill="${CLASSI[ST[id][1]][3]}" stroke="${CLASSI[ST[id][1]][2]}" stroke-width="2.5"/><text class="titoletto" x="${x + 116}" y="369" style="font-size:21px;fill:${CLASSI[ST[id][1]][2]}">${{ c: "cordofono", a: "aerofono", m: "membranofoni" }[ST[id][1]]}</text></g><g class="buco dom" data-id="${id}"><rect x="${x + 16}" y="336" width="200" height="50" rx="25"/><text x="${x + 116}" y="373" style="font-size:34px">?</text></g>`; });
    svg(VB, s); fotoVive(id => { this.svela(id); cart(INGANNI.find(x => x[0] === id)[1], false); });
    strumenti([{ t: "🙈 Ricopri", fn: () => this.copri() }, { suggerimento: "Tocca una foto per scoprire la risposta" }]);
  },
  svela(id) { mostra(q1(`.risp[data-id="${id}"]`)); q1(`.dom[data-id="${id}"]`).style.display = "none"; },
  copri() { fermaTutto(); evidenzia([]); qa(".risp").forEach(x => mostra(x, false)); qa(".dom").forEach(x => x.style.display = ""); cart("Che cosa vibra?", false); },
  fase(f, anim) { this.copri(); cart(["Conta solo <b>che cosa vibra</b>", "Di che classe sono?"][f], anim); }
});

/* ---------- 8. L'orchestra ---------- */
const SEZ = { archi: ["Archi", "#F0A487"], legni: ["Legni", "#86DCB2"], ottoni: ["Ottoni", "#F4D67A"], percussioni: ["Percussioni", "#CDB6F5"], altri: ["Arpa e pianoforte", "#93C5F0"] };
/* pianta «all'americana», la stessa di «Riconosci lo strumento»: [strumento, etichetta, raggio interno, esterno, angolo da, a] */
const PIANTA = [["violino", "Violini I", 95, 210, 180, 100], ["viola", "Viole", 95, 300, 100, 48], ["violoncello", "Violoncelli", 95, 210, 48, 0], ["violino", "Violini II", 210, 300, 180, 100], ["contrabbasso", "Contrabbassi", 210, 385, 48, 0], ["pianoforte", "Piano", 300, 385, 180, 160], ["arpa", "Arpa", 300, 385, 160, 136], ["flauto", "Flauti", 300, 385, 136, 92], ["oboe", "Oboi", 300, 385, 92, 48], ["corno", "Corni", 385, 470, 180, 130], ["clarinetto", "Clarinetti", 385, 470, 130, 90], ["fagotto", "Fagotti", 385, 470, 90, 52], ["tromba", "Trombe", 385, 470, 52, 0], ["xilofono", "Percussioni", 470, 555, 180, 128], ["timpani", "Timpani", 470, 555, 128, 78], ["trombone", "Tromboni", 470, 555, 78, 36], ["tuba", "Tuba", 470, 555, 36, 0]];
PASSI.push({
  cap: 2, breve: "Le sezioni", titolo: "Le sezioni dell'orchestra",
  punti: [
    "L'<b>orchestra sinfonica</b> riunisce decine di musicisti, divisi in <b>sezioni</b>. Al centro c'è il <b>direttore</b> (o la direttrice), che guida tutti.",
    "Gli <b>archi</b> stanno davanti e sono i più numerosi: ognuno da solo suona più piano di un fiato.",
    "I <b>legni</b> stanno al centro: flauti, oboi, clarinetti, fagotti.",
    "Gli <b>ottoni</b> stanno dietro, perché hanno un suono molto forte: corni, trombe, tromboni, tuba.",
    "Le <b>percussioni</b> sono in fondo. Tocca una sezione per ascoltarla."
  ],
  quaderno: "<p><b>Sezioni dell'orchestra</b>: <b>archi</b> (davanti), <b>legni</b> (al centro), <b>ottoni</b> (dietro), <b>percussioni</b> (in fondo). Il <b>direttore</b> guida l'orchestra.</p>",
  crea() {
    const CX = 500, CY = 600, P = (r, a) => [CX + r * Math.cos(a * Math.PI / 180), CY - r * Math.sin(a * Math.PI / 180)];
    let s = ""; PIANTA.forEach(([id, t, r1, r2, a1, a2]) => {
      const [x1, y1] = P(r1, a1), [x2, y2] = P(r2, a1), [x3, y3] = P(r2, a2), [x4, y4] = P(r1, a2), sz = ST[id][2] || "altri", am = (a1 + a2) / 2, rm = (r1 + r2) / 2, [cx, cy] = P(rm, am);
      const lungo = (r2 - r1) > rm * (a1 - a2) * Math.PI / 180; let rot = lungo ? -am : 90 - am; while (rot > 90) rot -= 180; while (rot < -90) rot += 180;
      const spazio = lungo ? r2 - r1 : rm * (a1 - a2) * Math.PI / 180, px = Math.min(27, spazio / (t.length * .55), 60);
      s += `<g class="zona" data-id="${id}" data-s="${sz}" style="cursor:pointer;transition:opacity .3s"><path d="M${x1} ${y1} L${x2} ${y2} A${r2} ${r2} 0 0 1 ${x3} ${y3} L${x4} ${y4} A${r1} ${r1} 0 0 0 ${x1} ${y1} Z" fill="${SEZ[sz][1]}" stroke="#fff" stroke-width="4"/><text class="titoletto" x="${cx}" y="${cy + px * .35}" transform="rotate(${rot.toFixed(1)} ${cx} ${cy})" style="font-size:${px.toFixed(1)}px">${t}</text></g>`; });
    s += `<path d="M415 600 A85 85 0 0 1 585 600 Z" fill="#E2E8F0"/><text class="titoletto" x="500" y="582" style="font-size:24px">Direttore</text>`;
    svg("-90 35 1180 575", s); qa(".zona").forEach(z => z.addEventListener("click", () => { suonaStrumento(z.dataset.id); this.accendi(z.dataset.s); cart(`<b>${ST[z.dataset.id][0]}</b> <span class="piccolo">· ${SEZ[z.dataset.s][0].toLowerCase()}</span>`, false); }));
    strumenti([...["archi", "legni", "ottoni", "percussioni"].map(k => ({ t: SEZ[k][0], fn: () => { fermaTutto(); this.accendi(k); cart(`<b>${SEZ[k][0]}</b>`, false); } })), { suggerimento: "Tocca uno strumento per ascoltarlo" }]);
  },
  accendi(k) { qa(".zona").forEach(z => z.style.opacity = !k || z.dataset.s === k ? 1 : .25); },
  fase(f, anim) { fermaTutto(); this.accendi([null, "archi", "legni", "ottoni", "percussioni"][f]); cart(["L'orchestra sinfonica", "<b>Archi</b>: davanti", "<b>Legni</b>: al centro", "<b>Ottoni</b>: dietro", "<b>Percussioni</b>: in fondo"][f], anim); }
});

/* ---------- 9. Due modi di ordinare ---------- */
PASSI.push({
  cap: 2, breve: "Due classificazioni", titolo: "Due modi di ordinare gli strumenti",
  punti: [
    "Le <b>sezioni</b> dicono dove sta e come suona uno strumento <b>in orchestra</b>. Le <b>classi</b> dicono <b>che cosa vibra</b>, e valgono per gli strumenti di tutto il mondo.",
    "Gli <b>archi</b> sono tutti <b>cordofoni</b>.",
    "<b>Legni</b> e <b>ottoni</b> sono tutti <b>aerofoni</b>.",
    "Le <b>percussioni</b> si dividono: quelle con la pelle sono <b>membranofoni</b>, le altre <b>idiofoni</b>."
  ],
  quaderno: "<p>Archi → cordofoni · legni e ottoni → aerofoni · percussioni → <b>membranofoni</b> (timpani, tamburi) o <b>idiofoni</b> (xilofono, triangolo, piatti).</p>",
  crea() {
    const B = (x, y, w, t, f, st) => `<rect x="${x}" y="${y}" width="${w}" height="64" rx="14" fill="${f}" stroke="${st}" stroke-width="2.5"/><text class="titoletto" x="${x + w / 2}" y="${y + 41}">${t}</text>`;
    const L = [["archi", 66, ["c"]], ["legni", 158, ["a"]], ["ottoni", 238, ["a"]], ["percussioni", 333, ["m", "i"]]], YC = { c: 70, a: 205, m: 296, i: 370 }; let s = `<text class="notina" x="200" y="44">in orchestra: la sezione</text><text class="notina" x="780" y="44">che cosa vibra: la classe</text>`;
    L.forEach(([k, y, cl]) => { cl.forEach(c => s += `<g class="fr vela" data-s="${k}"><path class="guida-l" style="stroke-width:4;stroke:${CLASSI[c][2]}" d="M345 ${y + 32} C470 ${y + 32} 500 ${YC[c] + 27} 622 ${YC[c] + 27}"/><path d="M618 ${YC[c] + 16} L638 ${YC[c] + 27} L618 ${YC[c] + 38} Z" fill="${CLASSI[c][2]}"/></g>`); });
    L.forEach(([k, y]) => s += `<g class="bs" data-s="${k}">${B(60, y, 280, SEZ[k][0], SEZ[k][1], "#64748B")}</g>`);
    Object.entries(YC).forEach(([c, y]) => s += `<g class="bc" data-c="${c}"><rect x="645" y="${y - 4}" width="290" height="58" rx="14" fill="${CLASSI[c][3]}" stroke="${CLASSI[c][2]}" stroke-width="2.5"/><text class="titoletto" x="790" y="${y + 34}" style="fill:${CLASSI[c][2]}">${CLASSI[c][0]}</text></g>`);
    svg("0 0 1000 440", s); strumenti([{ suggerimento: "Arpa e pianoforte sono cordofoni, ma non fanno parte delle quattro sezioni" }]);
  },
  fase(f, anim) { fermaTutto(); const v = [[], ["archi"], ["legni", "ottoni"], ["percussioni"]][f]; qa(".fr").forEach(x => mostra(x, f === 0 || f === 3 || v.includes(x.dataset.s) || (f === 2 && x.dataset.s === "archi"))); qa(".fr").forEach(x => x.style.opacity = f && !v.includes(x.dataset.s) && !x.classList.contains("nascosto") ? .25 : ""); cart(["Sezione e classe", "Archi = <b>cordofoni</b>", "Legni e ottoni = <b>aerofoni</b>", "Percussioni = <b>membranofoni</b> o <b>idiofoni</b>"][f], anim); }
});

/* ---------- 10. Di che classe è? ---------- */
PASSI.push(passoQuiz({
  cap: 3, breve: "Di che classe è?", titolo: "Di che classe è?",
  punti: ["Guarda lo strumento, ascoltalo e chiediti: <b>che cosa vibra</b>?", "Poi, per i più bravi: a quale <b>sezione</b> dell'orchestra appartiene? La risposta compare insieme alla classe."],
  opzioni: [["idiofono", "i"], ["membranofono", "m"], ["cordofono", "c"], ["aerofono", "a"]], domanda: "Che cosa vibra?", zitto: true,
  nuova: q => { const c = caso(["i", "m", "c", "a"]), L = Object.keys(ST).filter(k => ST[k][1] === c); q.id = caso(L); q.chiave = q.id; return c; },
  disegna(q, risolta) {
    q1(".scena").innerHTML = foto(q.id, 240, 14, 520, risolta ? 330 : 390, { px: 26 }) + (risolta ? `<text class="titoletto" x="500" y="388" style="font-size:28px;fill:${CLASSI[q.giusta][2]}">${CLASSI[q.giusta][0]}${ST[q.id][2] ? " · sezione: " + ST[q.id][2] : ""}</text>` : "");
    qa(".foto").forEach(g => g.addEventListener("click", () => suonaStrumento(q.id)));
  },
  ascolta: q => suonaStrumento(q.id),
  giusto: q => `${ST[q.id][0]}: ${CLASSI[q.giusta][1]}`,
  sbagliato: q => ({ i: "Ci sono corde, pelli o tubi? No: vibra <b>tutto lo strumento</b>", m: "Guarda dove si colpisce: c'è una <b>pelle tesa</b>", c: "Cerca le <b>corde</b>: a volte sono nascoste", a: "Il musicista ci <b>soffia</b> dentro: che cosa vibra?" }[q.giusta])
}));

/* ---------- 11. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Hornbostel-Sachs (1914)", "classifica gli strumenti secondo che cosa vibra per produrre il suono."],
  [2, "Idiofoni", "vibra il corpo dello strumento: xilofono, glockenspiel, triangolo, piatti, maracas."],
  [3, "Membranofoni", "vibra una membrana tesa: timpani, rullante, grancassa, tamburello."],
  [4, "Cordofoni", "vibrano le corde: sfregate (violino), pizzicate (arpa, chitarra), percosse (pianoforte)."],
  [5, "Aerofoni", "vibra l'aria: a bordo (flauto), ad ancia (clarinetto, oboe), a bocchino (tromba)."],
  [6, "Elettrofoni", "il suono è prodotto con l'elettricità: sintetizzatore, theremin."],
  [8, "Sezioni dell'orchestra", "archi, legni, ottoni, percussioni, guidati dal direttore."],
  [9, "Sezioni e classi", "archi = cordofoni; legni e ottoni = aerofoni; percussioni = membranofoni o idiofoni."]
], [["riconosci-lo-strumento.html", "👂 Riconosci lo strumento"], ["memory-strumenti.html", "🃏 Memory – strumenti"], ["crediti.html", "© Foto e suoni"]]));

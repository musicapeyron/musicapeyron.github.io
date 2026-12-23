/* ================= i passi ================= */
const CAPITOLI = [
  { nome: "La voce", colore: "var(--c0)" },
  { nome: "I registri", colore: "#F472B6" },
  { nome: "Le chiavi", colore: "var(--c1)" },
  { nome: "In pratica", colore: "var(--c2)" },
  { nome: "Ripasso", colore: "var(--c3)" }
];
/* le altre chiavi: nota della 1ª riga, in gradi dal do (il do centrale è 28) */
Object.assign(BASE, { soprano: 28, mezzosoprano: 26, contralto: 24, tenore: 22, baritono: 20 });
/* qui servono anche i suoni gravi del pianoforte */
PIANO.unshift(...[["A2", 45], ["C3", 48], ["Ds3", 51], ["Fs3", 54]].map(([n, m]) => ({ m, dati: fetch(`media/suoni/pianoforte/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null) })));

/* i registri: nome, da, a (estensione indicativa), colore, donna/uomo */
const VOCE = {
  soprano: { n: "soprano", da: 60, a: 81, c: "#DB2777", f: 1, t: "la più acuta" }, mezzo: { n: "mezzosoprano", da: 57, a: 77, c: "#C026D3", f: 1, t: "in mezzo" }, contralto: { n: "contralto", da: 53, a: 74, c: "#7C3AED", f: 1, t: "la più grave" },
  tenore: { n: "tenore", da: 48, a: 69, c: "#0284C7", f: 0, t: "la più acuta" }, baritono: { n: "baritono", da: 45, a: 65, c: "#0F766E", f: 0, t: "in mezzo" }, basso: { n: "basso", da: 40, a: 60, c: "#4D7C0F", f: 0, t: "la più grave" }
};
const nomeOtt = m => { const n = NATURALE[m % 12] || nomiTasto(m)[0].nome; return `${n}<tspan style="font-size:.75em" dy="4">${Math.floor(m / 12) - 1}</tspan>`; };

/* ---------- 1. Come nasce la voce ---------- */
PASSI.push({
  cap: 0, breve: "Lo strumento voce", titolo: "La voce è uno strumento",
  punti: [
    "La voce è lo strumento più antico. Ha tre parti. La prima è il <b>mantice</b>: i <b>polmoni</b>, spinti dal diaframma, mandano fuori l'aria.",
    "L'aria fa <b>vibrare</b> le <b>corde vocali</b>, due piccole pieghe nella <b>laringe</b>. Mano sulla gola e fai «mmm»: lo senti?",
    "Il suono si rinforza nella <b>gola</b>, nella <b>bocca</b> e nel <b>naso</b>: sono i <b>risuonatori</b>, e danno il timbro.",
    "Corde vocali più <b>lunghe e spesse</b> fanno una voce più <b>grave</b>. Per questo crescendo la voce cambia: è la <b>muta vocale</b>."
  ],
  quaderno: "<p>La voce ha tre parti: <b>mantice</b> (polmoni e diaframma), <b>corde vocali</b> nella laringe, che vibrano, e <b>risuonatori</b> (gola, bocca, naso), che danno il timbro. <b>Muta vocale</b>: il cambio di voce nella crescita.</p>",
  crea() {
    const parte = (k, y, n, t, d) => `<g class="pt pt${k} vela"><path class="guida-l" d="M${[430, 402, 440][k]} ${[330, 214, 130][k]} L560 ${y}"/><circle cx="${[430, 402, 440][k]}" cy="${[330, 214, 130][k]}" r="6" fill="#475569"/>` + `<rect class="tab-r" x="560" y="${y - 38}" width="400" height="78" rx="14"/><text class="titoletto sx" x="582" y="${y - 6}">${n}</text><text class="notina sx" x="582" y="${y + 23}">${t}</text></g>`;
    svg(VB, `<g stroke-linejoin="round" stroke-linecap="round">
      <path d="M150 412 C150 330 190 290 300 278 L345 268 L345 226 L455 226 L455 268 L500 278 C610 290 650 330 650 412" fill="#F1F5F9" stroke="#94A3B8" stroke-width="3" transform="translate(0 0)"/>
      <path d="M400 28 C330 28 300 78 306 132 C311 190 352 232 400 232 C448 232 489 190 494 132 C500 78 470 28 400 28 Z" fill="#F8FAFC" stroke="#94A3B8" stroke-width="3"/>
      <g class="org o0"><path d="M386 290 C330 296 292 330 286 400 L386 400 Z" /><path d="M414 290 C470 296 508 330 514 400 L414 400 Z"/><path d="M400 250 V292 M400 292 L372 318 M400 292 L428 318" class="lin"/></g>
      <g class="org o1"><rect x="378" y="196" width="44" height="40" rx="8"/><path d="M400 200 L388 232 M400 200 L412 232" class="lin"/></g>
      <g class="org o2"><path d="M372 158 C384 176 416 176 428 158 C416 150 384 150 372 158 Z"/><path d="M392 96 C388 116 386 128 400 130 C414 128 412 116 408 96 Z"/><path d="M400 172 V194" class="lin"/></g></g>` +
      parte(0, 340, "Mantice", "polmoni e diaframma: l'aria") + parte(1, 224, "Corde vocali", "nella laringe: vibrano") + parte(2, 108, "Risuonatori", "gola, bocca, naso: il timbro"));
    strumenti([{ suggerimento: "Mano sulla gola: «mmm»" }]);
  },
  fase(f, anim) { fermaTutto(); [0, 1, 2].forEach(k => { const on = f === 3 || k <= f; mostra(q1(".pt" + k), on); q1(".o" + k).classList.toggle("acceso", f === 3 ? k === 1 : k === f); }); if (anim && f < 3) salta(q1(".o" + f)); cart(["L'aria dai <b>polmoni</b>", "Le <b>corde vocali</b> vibrano", "I <b>risuonatori</b> danno il timbro", "Corde lunghe e spesse = voce <b>grave</b>"][f], anim); }
});

/* ---------- 2-4. I registri sulla tastiera ---------- */
function palcoVoci(L) {
  const T = Tastiera(24, 292, 952, 112, 38, 83), n = L.length, h = n > 4 ? 34 : 46, y0 = n > 4 ? 14 : 40, pas = n > 4 ? 41 : 66, xa = m => T.cx[m] - T.kw / 2 + 2, xb = m => T.cx[m] + T.kw / 2 - 2;
  svg(VB, svgTastiera(T, { nomi: false }) + `<text class="notina" x="${T.cx[60]}" y="${T.y0 + 90}" style="font-size:15px;font-weight:800;fill:#1E293B">DO</text><circle cx="${T.cx[60]}" cy="${T.y0 + 66}" r="5" fill="#E21C48"/>` + L.map((k, i) => { const v = VOCE[k], y = y0 + i * pas, w = xb(v.a) - xa(v.da);
    return `<g class="reg vela" data-k="${k}" style="cursor:pointer"><path d="M${xa(v.da)} ${y + h} V${T.y0} M${xb(v.a)} ${y + h} V${T.y0}" stroke="${v.c}" stroke-width="2" stroke-dasharray="4 6" fill="none" opacity=".45"/><rect class="barra-v" x="${xa(v.da)}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${v.c}"/><text class="t-voce" x="${xa(v.da) + w / 2}" y="${y + h / 2 + 8}">${v.n}</text><text class="t-est" x="${xa(v.da) + 14}" y="${y + h / 2 + 7}">${nomeOtt(v.da)}</text><text class="t-est" x="${xb(v.a) - 14}" y="${y + h / 2 + 7}" style="text-anchor:end">${nomeOtt(v.a)}</text></g>`; }).join(""));
  tastiInterattivi(m => { fermaTutto(); lascia(); premi(m); suona(m, 0, 1.4); cart(nomeTastoHTML(m) + (m === 60 ? ' <span class="piccolo">· do centrale</span>' : ""), false); });
  qa(".reg").forEach(g => g.addEventListener("click", () => suonaVoce(g.dataset.k)));
  return T;
}
function suonaVoce(k) {
  fermaTutto(); lascia(); const v = VOCE[k], S = []; for (let m = v.da; m <= v.a; m++) if (!NERI.has(m % 12)) S.push(m);
  const ms = 240; S.forEach((m, i) => { suona(m, .1 + i * ms / 1000, .4); });
  dopo(100, () => { premi(v.da, true, v.c); salta(q1(`.reg[data-k="${k}"] rect`)); }); dopo(100 + (S.length - 1) * ms, () => premi(v.a, true, v.c)); dopo(700 + S.length * ms, lascia);
  cart(`<b>${v.n}</b> <span class="piccolo">· voce ${v.f ? "femminile" : "maschile"}, ${v.t}</span>`, false);
}
function passoVoci(o) {
  return { cap: 1, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno,
    crea() { palcoVoci(o.L); strumenti([{ gruppo: o.L.map(k => ({ t: VOCE[k].n, fn: () => suonaVoce(k) })), id: "gVo" }]); },
    asc(k) { suonaVoce(k); },
    fase(f, anim) { fermaTutto(); lascia(); qa(".reg").forEach(g => { g.style.opacity = o.vis[f].includes(g.dataset.k) ? 1 : .18; }); cart(o.cart[f], anim); ascoltaNelTesto(this); } };
}
PASSI.push(passoVoci({
  breve: "Voci femminili", titolo: "Le voci femminili", L: ["soprano", "mezzo", "contralto"], vis: [["soprano"], ["soprano", "mezzo", "contralto"], ["soprano", "mezzo", "contralto"]],
  punti: [
    `Le voci si dividono in <b>registri</b>, dal più acuto al più grave. La voce femminile più acuta è il <b>soprano</b>: spesso fa la protagonista dell'opera. ${ASCOLTA("asc", "▶ Estensione", "soprano")}`,
    `Un po' più grave c'è il <b>mezzosoprano</b> (Carmen, nell'opera di Bizet). La più grave è il <b>contralto</b>, una voce rara. ${ASCOLTA("asc", "▶ Contralto", "contralto")}`,
    "Prima della muta le voci di bambine e bambini sono acute: si chiamano <b>voci bianche</b>."
  ],
  quaderno: "<p><b>Voci femminili</b>, dalla più acuta: <b>soprano</b>, <b>mezzosoprano</b>, <b>contralto</b>. <b>Voci bianche</b>: le voci dei bambini, prima della muta.</p>",
  cart: ["<b>Soprano</b>: la più acuta", "Soprano, mezzosoprano, contralto", "Tocca una voce per sentire da dove a dove arriva"]
}));
PASSI.push(passoVoci({
  breve: "Voci maschili", titolo: "Le voci maschili", L: ["tenore", "baritono", "basso"], vis: [["tenore"], ["tenore", "baritono"], ["tenore", "baritono", "basso"], ["tenore", "baritono", "basso"]],
  punti: [
    `Fra le voci maschili più comuni la più acuta è il <b>tenore</b>: nell'opera spesso è l'innamorato. Pavarotti era un tenore. ${ASCOLTA("asc", "▶ Estensione", "tenore")}`,
    `In mezzo c'è il <b>baritono</b>, una voce molto comune. Figaro, il barbiere di Rossini, è un baritono. ${ASCOLTA("asc", "▶ Estensione", "baritono")}`,
    `La più grave è il <b>basso</b>: nell'opera fa re, sacerdoti, vecchi saggi… o cattivi. ${ASCOLTA("asc", "▶ Estensione", "basso")}`,
    "Alcuni uomini cantano ancora più in alto: sono i <b>controtenori</b>."
  ],
  quaderno: "<p><b>Voci maschili</b>, dalla più acuta: <b>tenore</b>, <b>baritono</b>, <b>basso</b>. <b>Controtenori</b>: uomini che cantano più in alto dei tenori.</p>",
  cart: ["<b>Tenore</b>: la più acuta", "<b>Baritono</b>: in mezzo", "<b>Basso</b>: la più grave", "<b>Controtenori</b>: ancora più acuti"]
}));
PASSI.push(passoVoci({
  breve: "Tutte insieme", titolo: "Le sei voci a confronto", L: ["soprano", "mezzo", "contralto", "tenore", "baritono", "basso"], vis: [["soprano", "mezzo", "contralto", "tenore", "baritono", "basso"], ["soprano", "tenore", "contralto", "basso"], ["soprano", "mezzo", "contralto", "tenore", "baritono", "basso"]],
  punti: [
    "Ecco le sei voci sulla tastiera. Ognuna ha la sua <b>estensione</b>: le note che riesce a cantare bene, dalla più grave alla più acuta.",
    "Le voci si <b>sovrappongono</b>. Il soprano canta circa un'<b>ottava</b> sopra il tenore, il contralto circa un'ottava sopra il basso.",
    "I confini sono indicativi: ogni voce è unica. E voi, da quale nota a quale nota arrivate?"
  ],
  quaderno: "<p><b>Estensione</b>: tutte le note che una voce (o uno strumento) riesce a fare, dalla più grave alla più acuta. <b>Registri</b>: soprano, mezzosoprano, contralto, tenore, baritono, basso.</p>",
  cart: ["Dal grave (sinistra) all'acuto (destra)", "Un'<b>ottava</b> di differenza", "Tocca una voce"]
}));

/* ---------- 5. Il coro ---------- */
const CORO = [["soprano", 72], ["contralto", 64], ["tenore", 55], ["basso", 48]];
PASSI.push({
  cap: 1, breve: "Il coro", titolo: "Il coro a quattro voci",
  punti: [
    "In un <b>coro misto</b> donne e uomini si dividono in quattro gruppi, dal più acuto: <b>soprani, contralti, tenori, bassi</b> (S C T B).",
    `Ogni gruppo canta una nota diversa, e insieme fanno un <b>accordo</b>. Ascolta le voci entrare una alla volta. ${ASCOLTA("asc", "▶ Ascolta")}`,
    "Se tutti cantano la stessa melodia il canto è all'<b>unisono</b>. Se le parti sono diverse è <b>polifonico</b>. Senza strumenti si dice <b>a cappella</b>."
  ],
  quaderno: "<p><b>Coro misto</b>: soprani, contralti, tenori, bassi. <b>Unisono</b>: tutti la stessa melodia. <b>Polifonia</b>: più melodie diverse insieme. <b>A cappella</b>: senza strumenti.</p>",
  crea() {
    svg(VB, CORO.map(([k, m], i) => { const v = VOCE[k], y = 24 + i * 96; return `<g class="cor vela" data-i="${i}" style="cursor:pointer"><rect class="barra-v" x="60" y="${y}" width="880" height="80" rx="16" fill="${v.c}"/><text class="t-voce" x="100" y="${y + 52}" style="font-size:42px;text-anchor:start">${{ soprano: "S", contralto: "C", tenore: "T", basso: "B" }[k]}</text><text class="t-voce" x="180" y="${y + 50}" style="font-size:28px;text-anchor:start">${{ soprano: "soprani", contralto: "contralti", tenore: "tenori", basso: "bassi" }[k]}</text><text class="t-voce" x="560" y="${y + 50}">${v.f ? "donne" : "uomini"}</text><text class="t-voce" x="860" y="${y + 52}" style="font-size:34px">${MAIU(NATURALE[m % 12])}</text></g>`; }).join(""));
    qa(".cor").forEach(g => g.addEventListener("click", () => { fermaTutto(); suona(CORO[+g.dataset.i][1], 0, 2); salta(g.querySelector("rect")); }));
    strumenti([{ t: "▶ Una alla volta, dal basso", cls: "forte", fn: () => this.asc() }, { t: "▶ Tutti insieme", fn: () => { fermaTutto(); CORO.forEach(([, m]) => suona(m, .1, 2.6, .6)); } }]);
  },
  asc() { fermaTutto(); [3, 2, 1, 0].forEach((i, k) => { for (let j = k; j < 5; j++) suona(CORO[i][1], .1 + j * 1.1, j === 4 ? 2.6 : 1.1, .6); dopo(100 + k * 1100, () => salta(q1(`.cor[data-i="${i}"] rect`))); }); },
  fase(f, anim) { fermaTutto(); cart(["S C T B: dall'acuto al grave", "Quattro note = un <b>accordo</b>", "Unisono · polifonia · a cappella"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 6. La chiave indica una nota ---------- */
const doC = ch => 28 - BASE[ch];           // posizione del do centrale in una chiave
PASSI.push({
  cap: 2, breve: "Che cosa dice", titolo: "Una chiave indica una nota",
  punti: [
    "Lo sappiamo già: la chiave dà il nome a <b>una riga</b>, e da lì si contano tutte le altre note. La chiave di violino indica il <b>SOL</b>, quella di basso il <b>FA</b>.",
    "Esiste un terzo segno: la <b>chiave di DO</b>. Il punto in mezzo, dove si toccano i due archetti, indica la riga del <b>DO centrale</b>.",
    `Ecco lo stesso DO nelle tre chiavi: cambia il posto, il suono è <b>uguale</b>. ${ASCOLTA("asc", "▶ Il do centrale")}`
  ],
  quaderno: "<p>Le chiavi sono di tre tipi: di <b>SOL</b>, di <b>FA</b> e di <b>DO</b>. Il segno indica la riga di quella nota. La chiave di DO indica il <b>DO centrale</b>.</p>",
  crea() {
    const C = [["violino", "chiave di SOL"], ["basso", "chiave di FA"], ["contralto", "chiave di DO"]];
    svg(VB, C.map(([c, t], i) => { const x0 = 20 + i * 328, r = R(x0, x0 + 304, 240, c); const rg = { violino: 2, basso: 6, contralto: 4 }[c];
      return `<g class="ch vela" data-i="${i}"><line x1="${x0}" x2="${x0 + 304}" y1="${r.y(rg)}" y2="${r.y(rg)}" stroke="#FDE047" stroke-width="14" opacity=".75"/>` + svgRigo(r) + svgChiave(r, x0 + 14) + `<g class="doc vela">` + svgNotaA(r, x0 + 215, doC(c), "", { forma: "tonda" }) + `</g><text class="titoletto" x="${x0 + 152}" y="345">${t}</text></g>`; }).join(""));
    strumenti([{ t: "▶ Il do centrale", cls: "forte", fn: () => this.asc() }, { suggerimento: "In giallo la riga indicata dalla chiave" }]);
  },
  asc() { fermaTutto(); [0, 1, 2].forEach(i => { suona(60, .1 + i * .8, .9); dopo(100 + i * 800, () => salta(q1(`.ch[data-i="${i}"] .doc .vfr`))); }); },
  fase(f, anim) { fermaTutto(); mostra(q1('.ch[data-i="2"]'), f > 0); qa(".doc").forEach(d => mostra(d, f === 2)); if (anim && f === 1) salta(q1('.ch[data-i="2"] .chiave .vfr')); cart(["Chiave di <b>SOL</b> e chiave di <b>FA</b>", "La chiave di <b>DO</b>", "Lo stesso DO, tre posti diversi"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 7. Il setticlavio ---------- */
const SETTE = [["soprano", "soprano", "DO, 1ª riga"], ["mezzosoprano", "mezzosoprano", "DO, 2ª riga"], ["contralto", "contralto", "DO, 3ª riga"], ["tenore", "tenore", "DO, 4ª riga"], ["baritono", "baritono", "FA, 3ª riga"], ["basso", "basso", "FA, 4ª riga"], ["violino", "violino", "SOL, 2ª riga"]];
PASSI.push({
  cap: 2, breve: "Il setticlavio", titolo: "Sette chiavi: il setticlavio",
  punti: [
    "Una volta ogni voce aveva la sua chiave. La chiave di <b>DO</b> si spostava su quattro righe: <b>soprano</b> (1ª), <b>mezzosoprano</b> (2ª), <b>contralto</b> (3ª), <b>tenore</b> (4ª).",
    "La chiave di <b>FA</b> si metteva sulla 3ª riga per il <b>baritono</b>, sulla 4ª per il <b>basso</b>.",
    "Con la chiave di violino sono <b>sette</b>: tutte insieme si chiamano <b>setticlavio</b>. In ogni riquadro la nota è sempre il DO centrale."
  ],
  quaderno: "<p><b>Setticlavio</b>: le sette chiavi. Di DO: <b>soprano</b> (1ª riga), <b>mezzosoprano</b> (2ª), <b>contralto</b> (3ª), <b>tenore</b> (4ª). Di FA: <b>baritono</b> (3ª), <b>basso</b> (4ª). Di SOL: <b>violino</b> (2ª).</p>",
  crea() {
    svg(VB, SETTE.map(([c, n, t], i) => { const riga = i < 4 ? 0 : 1, col = riga ? i - 4 : i, X = riga ? 145 + col * 245 : 22 + col * 245, r = R(0, 330, 150, c);
      return `<g class="ch vela" data-i="${i}" style="cursor:pointer" transform="translate(${X} ${riga ? 214 : 6}) scale(.64)">` + svgRigo(r) + svgChiave(r, 12) + svgNotaA(r, 235, doC(c), "", { forma: "tonda" }) + `<text class="titoletto" x="165" y="252" style="font-size:33px">${n}</text><text class="notina" x="165" y="284" style="font-size:25px">${t}</text><rect class="colpo" x="0" y="0" width="330" height="290"/></g>`; }).join(""));
    qa(".ch").forEach(g => g.addEventListener("click", () => { fermaTutto(); suona(60, 0, 1.2); salta(g.querySelectorAll(".vfr")[1]); const s = SETTE[+g.dataset.i]; cart(`Chiave di <b>${s[1]}</b> <span class="piccolo">· ${s[2]}</span>`, false); })); strumenti([{ suggerimento: "Tocca una chiave: il suono è sempre lo stesso DO" }]);
  },
  fase(f, anim) { fermaTutto(); const V = [[0, 1, 2, 3], [4, 5], [0, 1, 2, 3, 4, 5, 6]][f]; qa(".ch").forEach((g, i) => { g.style.opacity = V.includes(i) ? 1 : .15; }); cart(["Quattro chiavi di <b>DO</b>", "Due chiavi di <b>FA</b>", "Sette in tutto: il <b>setticlavio</b>"][f], anim); }
});

/* ---------- 8. A che cosa servono ---------- */
PASSI.push({
  cap: 2, breve: "A che servono", titolo: "A che cosa servono, ancora oggi",
  punti: [
    `Ecco quattro note della <b>viola</b> in chiave di violino: servono molti <b>tagli addizionali</b>, difficili da leggere. ${ASCOLTA("asc", "▶ Ascolta")}`,
    "Le stesse note in chiave di <b>contralto</b> stanno comode sul pentagramma. Ecco perché esistono tante chiavi: per <b>evitare i tagli</b>.",
    "Oggi la chiave di <b>contralto</b> la usa la viola; quella di <b>tenore</b> violoncello, fagotto e trombone, per le note acute. I cantanti ormai leggono in violino o in basso."
  ],
  quaderno: "<p>Tante chiavi servono a scrivere le note con <b>pochi tagli addizionali</b>. Oggi si usano ancora la chiave di <b>contralto</b> (viola) e di <b>tenore</b> (violoncello, fagotto, trombone).</p>",
  N: ["g3", "b3", "c4", "a3"].map(x => POS_LAT(x)),
  crea() {
    const F = (c, i) => { const x0 = 20 + i * 490, r = R(x0, x0 + 470, 190, c); return `<g class="ch vela" data-i="${i}">` + svgRigo(r) + svgChiave(r, x0 + 14) + this.N.map((n, k) => `<g class="n" data-k="${k}">` + svgNotaA(r, x0 + 165 + k * 82, n.p + 30 - BASE[c], "", {}) + svgNome(x0 + 165 + k * 82, 320, n.nome) + `</g>`).join("") + `<text class="titoletto" x="${x0 + 235}" y="375">chiave di ${c}</text></g>`; };
    svg(VB, F("violino", 0) + F("contralto", 1)); strumenti([{ t: "▶ Ascolta", cls: "forte", fn: () => this.asc() }]);
  },
  asc() { fermaTutto(); this.N.forEach((n, k) => { suona(n.m, .1 + k * .6, .7); dopo(100 + k * 600, () => qa(`.n[data-k="${k}"] .vfr`).forEach(salta)); }); },
  fase(f, anim) { fermaTutto(); mostra(q1('.ch[data-i="1"]'), f > 0); cart(["In chiave di violino: tanti tagli", "In chiave di <b>contralto</b>: tutto comodo", "Viola: contralto · violoncello: anche tenore"][f], anim); ascoltaNelTesto(this); }
});

/* ---------- 9. Leggere in chiave di do ---------- */
PASSI.push(passoQuiz({
  cap: 3, breve: "Leggi in chiave di do", titolo: "Che nota è?",
  punti: ["Trova la riga del <b>DO</b>: è quella al centro della chiave. Poi conta riga, spazio, riga, spazio.", "Attenzione: a volte la chiave è di <b>contralto</b> (3ª riga), a volte di <b>tenore</b> (4ª riga)."],
  opzioni: NOMI.map(n => [MAIU(n), n]), domanda: "Che nota è?",
  nuova: q => { q.c = caso(["contralto", "contralto", "tenore"]); q.p = Math.floor(Math.random() * 9); q.chiave = q.c + q.p; return nota(q.c, q.p).nome; },
  disegna(q, risolta) {
    const r = R(150, 850, 230, q.c), y = r.y(doC(q.c)); q1(".scena").innerHTML = (risolta || q.aiuta ? `<line x1="150" x2="850" y1="${y}" y2="${y}" stroke="#FDE047" stroke-width="14" opacity=".75"/>` : "") + svgRigo(r) + svgChiave(r, 168) + svgNotaA(r, 540, q.p, "", { forma: "tonda", colore: risolta }) + (risolta ? svgNome(540, 345, nota(q.c, q.p).nome) : "") + `<text class="notina" x="290" y="345">chiave di ${q.c}</text>`; q.aiuta = false; vfRiempi();
  },
  aiuto: q => { q.aiuta = true; const o = q1(".scena"); if (!o.querySelector("line[stroke='#FDE047']")) { const r = R(150, 850, 230, q.c), y = r.y(doC(q.c)); o.insertAdjacentHTML("afterbegin", `<line x1="150" x2="850" y1="${y}" y2="${y}" stroke="#FDE047" stroke-width="14" opacity=".75"/>`); } },
  ascolta: q => { fermaTutto(); suona(nota(q.c, q.p).midi, .05, 1.4); },
  giusto: q => `${MAIU(nota(q.c, q.p).nome)} in chiave di ${q.c}`, sbagliato: () => "La riga gialla è il <b>DO</b>: conta da lì"
}));

/* ---------- 10. Che voce è? ---------- */
const IND_V = { soprano: ["La voce femminile più acuta", "Nel coro sta in cima: canta la parte più alta"], mezzo: ["La voce femminile di mezzo", "La voce di Carmen, nell'opera di Bizet"], contralto: ["La voce femminile più grave", "Nel coro canta subito sotto i soprani"], tenore: ["Fra tenore, baritono e basso è il più acuto", "Nell'opera spesso è l'innamorato", "La voce di Luciano Pavarotti"], baritono: ["La voce maschile di mezzo", "La voce di Figaro, il barbiere di Rossini"], basso: ["La voce maschile più grave", "Nel coro canta la parte più bassa"] };
PASSI.push(passoQuiz({
  cap: 3, breve: "Che voce è?", titolo: "Che voce è?",
  punti: ["Leggi l'indizio: di quale <b>registro</b> si parla?", "Dalla più acuta: soprano, mezzosoprano, contralto · tenore, baritono, basso."],
  opzioni: Object.keys(VOCE).map(k => [k === "mezzo" ? "mezzosopr." : VOCE[k].n, k]), domanda: "Che voce è?",
  nuova(q) { q.k = caso(Object.keys(VOCE)); q.ind = caso(IND_V[q.k]); q.chiave = q.ind; return q.k; },
  disegna(q, risolta) { q1(".scena").innerHTML = `<rect class="tab-r" x="80" y="110" width="840" height="110" rx="20"/><text class="titoletto" x="500" y="176" style="font-size:33px">${q.ind}</text>` + (risolta ? `<rect class="barra-v" x="300" y="262" width="400" height="84" rx="42" fill="${VOCE[q.k].c}"/><text class="t-voce" x="500" y="316" style="font-size:36px">${VOCE[q.k].n}</text>` : `<text class="numerone" x="500" y="325" style="fill:#94A3B8">?</text>`); },
  giusto: q => `voce ${VOCE[q.k].f ? "femminile" : "maschile"}, ${VOCE[q.k].t}`,
  sbagliato: q => `È una voce <b>${VOCE[q.k].f ? "femminile" : "maschile"}</b>: acuta, media o grave?`
}));

/* ---------- 11. Ripasso ---------- */
PASSI.push(passoRipasso([
  [1, "Come nasce la voce", "mantice (polmoni), corde vocali (nella laringe), risuonatori (gola, bocca, naso)."],
  [2, "Voci femminili", "soprano, mezzosoprano, contralto (dalla più acuta)."],
  [3, "Voci maschili", "tenore, baritono, basso (dalla più acuta)."],
  [4, "Estensione", "le note che una voce riesce a fare, dalla più grave alla più acuta."],
  [5, "Coro misto", "soprani, contralti, tenori, bassi. Unisono: stessa melodia. A cappella: senza strumenti."],
  [6, "Chiave di DO", "indica la riga del DO centrale."],
  [7, "Setticlavio", "le sette chiavi: soprano, mezzosoprano, contralto, tenore, baritono, basso, violino."],
  [8, "A che servono", "a scrivere le note con pochi tagli. Contralto: viola. Tenore: violoncello, fagotto, trombone."]
], [["leggi-la-nota.html", "🎯 Leggi la nota"], ["storia-romanticismo.html", "🎭 L'opera nel Romanticismo"], ["note-sul-pentagramma.html", "📖 Il pentagramma"]]));

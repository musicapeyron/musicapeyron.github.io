/* ================= pezzi comuni delle lezioni di dicembre 2026 (figure, battute, sincope, gruppi irregolari, tempi composti, intervalli, scale, strumenti) ================= */
const VB = "0 0 1000 420";
const PASSI = [];
const RIGO = (yb = 215) => R(60, 940, yb, "violino");
const RIGO_LARGO = (yb = 215) => R(20, 985, yb, "violino");   // per le battute lunghe: con o.x0 = 205, o.x1 = 980

/* accenti dei movimenti: F = forte, mf = mezzoforte, d = debole */
const ACCENTI = { 1: ["F"], 2: ["F", "d"], 3: ["F", "d", "d"], 4: ["F", "d", "mf", "d"] };
const NOME_ACC = { F: "forte", mf: "mezzoforte", d: "debole" };
const RAGGIO = { F: 25, mf: 19, d: 14 };
const VOL = { F: 1, mf: 0.8, d: 0.62 };

/* note scritte in breve: [segno, posizione, altro] → eventi
   segno = figura (w h q 8 16) + punti (.) + r (pausa) + t (unita alla seguente dalla trave) + ~ (legata alla seguente) */
const EV = lista => lista.map(v => {
  const [seg, p, x] = Array.isArray(v) ? v : [v, 0];
  const m = seg.match(/^(16|8|w|h|q)(\.*)(r?)(t?)(~?)$/);
  return Object.assign({ fig: m[1], punti: m[2].length, pausa: !!m[3], trave: !!m[4], lega: !!m[5], p: p === undefined ? 0 : p }, x || {});
});

/* il legnetto più o meno forte: l = F, mf, d (movimenti) oppure s (suddivisioni) */
function colpoLivello(l, quando) {
  const ac = audio(); if (!ac) return;
  const t = ac.currentTime + 0.03 + quando, g = ac.createGain(); g.gain.value = { F: 0.95, mf: 0.62, d: 0.4, s: 0.16 }[l]; g.connect(master);
  const buf = campione("legno"); let o;
  if (buf) { o = ac.createBufferSource(); o.buffer = buf; o.playbackRate.value = l === "F" ? 1.12 : l === "s" ? 1.3 : 1; o.connect(g); o.start(t); }
  else { o = ac.createOscillator(); const e = ac.createGain(); o.type = "sine"; o.frequency.setValueAtTime(l === "F" ? 1500 : 1150, t); o.frequency.exponentialRampToValueAtTime(700, t + 0.04);
    e.gain.setValueAtTime(0.0001, t); e.gain.exponentialRampToValueAtTime(0.3, t + 0.003); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.06); o.connect(e); e.connect(g); o.start(t); o.stop(t + 0.08); }
  VOCI.push({ g, os: [o] }); riposo(quando + 0.3);
}

/* una scena: pentagramma + battute (VexFlow) + le file sotto.
   o: tempo ("3/4", "6/8", null) · m (movimenti per battuta) · ub (valore di un movimento: 1 = semiminima, 1.5 = semiminima col punto) · x0, x1
      file: elenco di "barre" (quanto dura ogni nota), "mov" (una casella per movimento), "acc" (forte e debole), "sud" (battere e levare)
      parti: in quante parti si vede diviso ogni movimento (numero, o elenco con un numero per movimento) · sill: cosa si legge nelle parti (["1", "e"]: il primo è il numero) · contaTutto: si contano le parti (1 2 3 4 5 6)
      dove: selettore del gruppo dove disegnare (di base .scena) · senzaFine · extra · finti (note da disegnare al posto di quelle vere: per le domande) · i0 (numero della prima nota, se ci sono più pezzi) */
function scena(passo, ev, o) {
  const r = o.r || RIGO(), ub = o.ub || 1, m = o.m, file = o.file || ["mov"];
  let y = o.y || r.yb + 50; const Y = {};
  file.forEach(f => { Y[f] = y; y += { barre: 44, mov: 62, acc: 96, sud: 92 }[f]; });
  const B = Battute(r, ev, { x0: o.x0 || 250, x1: o.x1 || 930, num: m * ub, barre: Y.barre || 0, senzaFine: o.senzaFine, lev: o.lev, fin: o.fin, larga: o.larga });
  if (passo) passo.B = B;
  const V = o.finti ? Battute(r, o.finti, B.o) : B;
  B.m = m; B.ub = ub; B.acc = ACCENTI[m]; B.nMov = B.nb * m; B.i0 = o.i0 || 0; B.b0 = o.b0 || 0; B.dove = o.dove || ".scena";
  B.parti = b => Array.isArray(o.parti) ? o.parti[b % o.parti.length] : (o.parti || 1);
  let s = (o.senzaRigo ? "" : svgRigo(r, { spazi: true })) + svgBattute(V, { tempo: o.tempo || null, chiave: o.chiave, i0: B.i0, valori: o.valori, curve: o.curve, armatura: o.armatura });
  for (let b = 0; b < B.nMov; b++) {
    if (B.t0 && b * ub < B.t0 - 1e-6 || o.fin && b * ub > B.tot - 1e-6) continue;       // battute incomplete: solo i movimenti che ci sono
    const t = b * ub, xa = B.x(t) + 2, xb = B.x(t) + ub * B.u - 8, l = B.acc[b % m], n = (b % m) + 1, parti = B.parti(b), bb = b + B.b0;
    if (Y.mov) {
      s += `<g class="mov" data-b="${bb}"><rect x="${xa}" y="${Y.mov}" width="${xb - xa}" height="44" rx="9"/>`;
      for (let k = 1; k < parti; k++) s += `<line x1="${xa + (xb - xa) * k / parti}" x2="${xa + (xb - xa) * k / parti}" y1="${Y.mov + 6}" y2="${Y.mov + 38}"/>`;
      const px = Math.min(24, (xb - xa) / parti * 0.62);
      for (let k = 0; k < parti; k++) s += `<text class="${k ? "pic" : ""}" x="${xa + (xb - xa) * (2 * k + 1) / (2 * parti)}" y="${Y.mov + 31}" style="font-size:${k ? px * .9 : px}px">${o.contaTutto ? (b % m) * parti + k + 1 : k === 0 ? n : (o.sill ? o.sill[k] : "·")}</text>`;
      s += `</g>`;
    }
    if (Y.acc) {
      const xc = B.x(t) + 18;
      s += `<g class="acc acc-${l}" data-b="${bb}"><circle cx="${xc}" cy="${Y.acc + 24}" r="${RAGGIO[l]}"/><text x="${xc}" y="${Y.acc + 32}">${n}</text></g><text class="acc-l" x="${xc}" y="${Y.acc + 80}">${l}</text>`;
    }
    if (Y.sud) for (let k = 0; k < 2; k++) {
      const xc = B.x(t + ub * k / 2) + 18;
      s += `<g class="acc acc-${k ? "d" : "F"}" data-b="${bb}" data-k="${k}"><circle cx="${xc}" cy="${Y.sud + 22}" r="${k ? 15 : 22}"/><text x="${xc}" y="${Y.sud + 30}">${k ? "e" : n}</text></g>` +
        `<text class="acc-l" x="${xc}" y="${Y.sud + 74}">${k ? "d" : "F"}</text>`;
    }
  }
  s += o.extra || "";
  const g = q1(B.dove); if (o.aggiungi) g.insertAdjacentHTML("beforeend", s); else g.innerHTML = s;
  vfRiempi();
  return B;
}
/* ascolta una scena: legnetto con gli accenti, violino che tiene ogni nota per la sua durata (le note legate non si ribattono),
   note, caselle e cerchi che saltano, barre che si riempiono. o: sec (secondi per movimento), sudd (si sentono anche le suddivisioni), soloColpi, senzaColpi, da (ritardo), fine */
function suonaScena(B, o = {}) {
  if (!o.insieme) fermaTutto();
  const mov = o.sec || 60 / 72, sec = mov / B.ub, t0 = B.t0 || 0, att = 0.35 + (o.da || 0) - t0 * sec;   // con la battuta in levare si parte da lì
  const riempi = i => q1(`${B.dove} .barra[data-i="${i + B.i0}"] .riempi`);
  B.ev.forEach((e, i) => { const x = riempi(i); if (x) { x.style.transition = "none"; x.style.transform = "scaleX(0)"; } });
  void PALCO.getBoundingClientRect();
  for (let b = 0; b < B.nMov; b++) {
    const q = att + b * mov, l = B.acc[b % B.m], np = B.parti(b), bb = b + B.b0;
    if (b * B.ub < t0 - 1e-6 || b * B.ub > B.tot - 1e-6) continue;
    if (!o.senzaColpi) colpoLivello(l, q);
    if (o.sudd) for (let k = 1; k < np; k++) colpoLivello("s", q + k * mov / np);
    dopo(q * 1000, () => { [`.mov[data-b="${bb}"]`, `.acc[data-b="${bb}"]:not([data-k="1"])`].forEach(s => salta(q1(s))); });
    dopo((q + mov / 2) * 1000, () => salta(q1(`.acc[data-b="${bb}"][data-k="1"]`)));
  }
  let i = 0;
  while (i < B.ev.length) {
    const e = B.ev[i]; let d = e.d, j = i;
    while (B.ev[j].lega && B.ev[j + 1]) { j++; d += B.ev[j].d; }
    const sul = Math.abs(e.t / B.ub - Math.round(e.t / B.ub)) < 1e-6, l = sul ? B.acc[Math.round(e.t / B.ub) % B.m] : "d";
    if (!e.pausa && !o.soloColpi) suonaTenuto(e.midi || nota("violino", e.p).midi, att + e.t * sec, d * sec, e.accento || e.evi ? 1.1 : VOL[l]);
    for (let k = i; k <= j; k++) { const ek = B.ev[k], kk = k;
      dopo((att + ek.t * sec) * 1000, () => {
        if (kk === i && !o.soloColpi) salta(q1(`${B.dove} .ev[data-i="${kk + B.i0}"]`));
        const ri = riempi(kk); if (ri) { ri.style.transition = `transform ${ek.d * sec}s linear`; ri.style.transform = "scaleX(1)"; }
      }); }
    i = j + 1;
  }
  const tot = att + B.tot * sec;
  dopo((tot + 0.4) * 1000, () => { B.ev.forEach((e, k) => { const x = riempi(k); if (x) { x.style.transition = "transform .4s"; x.style.transform = "scaleX(0)"; } }); if (o.fine) o.fine(); });
  return tot;
}

/* un pentagramma con una melodia scritta in breve, per le lezioni con il pianoforte o senza conteggio */
const POS_LAT = s => { const m = s.match(/^([a-g])(#|b|n)?(\d)$/), n = { c: "do", d: "re", e: "mi", f: "fa", g: "sol", a: "la", b: "si" }[m[1]]; return { nome: n, a: m[2] || "", ott: +m[3], p: +m[3] * 7 + NOMI.indexOf(n) - 30, m: 12 * (+m[3] + 1) + SEMI[NOMI.indexOf(n)] + ({ "#": 1, b: -1 }[m[2]] || 0) }; };
/* «q:c4 8:d4t 8:e4 qr h:f#4» → eventi, con il suono vero in .midi (alterazioni in armatura: k = { f: 1 }) */
const MEL = (testo, k = {}) => testo.trim().split(/\s+/).map(v => {
  const m = v.match(/^([^:]+)(?::([a-g][#bn]?\d)([t~]*))?$/), nt = m[2], e = EV([[m[1] + (m[3] || ""), 0]])[0]; if (!nt) return e;
  const n = POS_LAT(nt); e.p = n.p; if (n.a) e.acc = n.a; e.midi = n.m + (n.a ? 0 : (k[nt[0]] || 0)); return e;
});

/* passo con esempi: ogni punto è una battuta (o più) da ascoltare, contare e copiare. E: [{ testo, ev, o (opzioni della scena), cart, sec }] */
function passoEsempi(o) {
  return {
    cap: o.cap, breve: o.breve || "Esempi in battuta", titolo: o.titolo || "Esempi in battuta",
    punti: o.esempi.map(e => e.testo + " " + ASCOLTA("ascolta", "▶ Ascolta")),
    quaderno: o.quaderno,
    crea() { svg(VB, `<g class="scena"></g>`); strumenti([{ t: "▶ Ascolta e conta", cls: "forte", fn: () => this.ascolta() }, { suggerimento: o.sugg || "Battete il tempo con la mano" }]); },
    ascolta() { const E = o.esempi[this.f]; suonaScena(this.B, { sec: E.sec, sudd: E.sudd }); },
    fase(f, anim) {
      fermaTutto(); this.f = f; const E = o.esempi[f];
      scena(this, typeof E.ev === "string" ? MEL(E.ev, E.k) : EV(E.ev), E.o);
      cart(`${E.cart || `<b>${E.o.tempo}</b>`} <span class="piccolo">· esempio ${f + 1} di ${o.esempi.length}</span>`, anim);
      ascoltaNelTesto(this);
    }
  };
}

/* passo con le domande: opzioni = [[testo, valore]]; nuova(q) prepara la domanda e dà la risposta giusta; disegna(q, risolta);
   giusto(q), sbagliato(q, v) = testi del cartellino; ascolta(q) facoltativo; tasti(q) = altri pulsanti */
function passoQuiz(o) {
  const id = "gQuiz" + PASSI.length;
  return {
    cap: o.cap, breve: o.breve, titolo: o.titolo, punti: o.punti, quaderno: o.quaderno || "",
    crea() {
      this.giuste = this.giuste || 0; this.fatte = this.fatte || 0;
      svg(o.vb || VB, `<g class="scena"></g>`);
      const el = [{ gruppo: o.opzioni.map(([t, v]) => ({ t, fn: b => this.rispondi(v, b) })), id }, { t: "↻ Un'altra", fn: () => this.nuova() }];
      if (o.ascolta) el.push({ t: o.tastoAscolta || "▶ Ascolta", cls: "forte", fn: () => o.ascolta(this) });
      strumenti(el);
      this.nuova(true);
    },
    conto() { return `<span class="piccolo">· giuste al primo colpo: ${this.giuste} su ${this.fatte}</span>`; },
    nuova(prima) {
      fermaTutto(); this.risolta = false; this.primo = true;
      let g, n = 0; do { g = o.nuova(this); } while (++n < 12 && this.chiave && this.chiave === this.ultima);   // mai due volte di fila la stessa domanda
      this.ultima = this.chiave; this.giusta = g;
      document.querySelectorAll(`#${id} .btn`).forEach(x => x.classList.remove("on", "giusto", "sbagliato"));
      o.disegna(this, false); this.domanda();
      if (!prima && o.ascolta && o.subito) dopo(250, () => o.ascolta(this));
    },
    domanda() { cart(`${o.domanda} ${this.conto()}`, false); },
    rispondi(v, el) {
      if (this.risolta) return;
      if (this.primo) this.fatte++;
      if (v === this.giusta) {
        if (this.primo) this.giuste++;
        fermaTutto(); this.risolta = true; el.classList.add("giusto"); o.disegna(this, true);
        cart(`<b>Giusto!</b> ${o.giusto(this)} ${this.conto()}`, false);
        if (o.ascolta && !o.zitto) dopo(500, () => o.ascolta(this));
      } else { el.classList.add("sbagliato"); this.primo = false; cart(o.sbagliato(this, v), false); if (o.aiuto) o.aiuto(this); }
    },
    fase() { if (!this.risolta) this.domanda(); }
  };
}
/* figura piccola per i pulsanti e i testi */
function miniFig(fig, pausa, h = 26) {
  if (pausa) {
    const rig = fig === "w" ? `<line x1="-10" x2="10" y1="0" y2="0" stroke="currentColor" stroke-width="1.6"/>` : fig === "h" ? `<line x1="-10" x2="10" y1="0" y2="0" stroke="currentColor" stroke-width="1.6"/>` : "";
    return `<svg class="mini-fig" viewBox="-12 -20 24 40" style="height:${h}px;width:${h * .6}px"><g transform="scale(1.15)"><path fill="currentColor" d="${GLIFI.r[fig]}"/></g>${rig}</svg>`;
  }
  const testa = GLIFI[{ w: "tonda", h: "bianca" }[fig] || "nera"], coda = GLIFI[{ 8: "coda8", 16: "coda16" }[fig]];
  return `<svg class="mini-fig" viewBox="-9 -39 26 46" style="height:${h}px;width:${h * .565}px"><path fill="currentColor" d="${testa}"/>` + (fig === "w" ? "" : `<line x1="5.25" x2="5.25" y1="-1" y2="-35" stroke="currentColor" stroke-width="1.7"/>`) +
    (coda ? `<path fill="currentColor" d="${coda}" transform="translate(5.25 -35)"/>` : "") + `</svg>`;
}
/* unisce con la trave crome e semicrome vicine dello stesso movimento (ub = valore del movimento) */
function conTravi(ev, ub = 1) {
  let t = 0; const T = ev.map(e => { const x = t; t += valore(e.fig, e.punti || 0); return x; });
  return ev.map((e, i) => { const n = ev[i + 1], corta = x => x && !x.pausa && (x.fig === "8" || x.fig === "16");
    return Object.assign({}, e, { trave: !!(corta(e) && corta(n) && Math.floor(T[i] / ub + 1e-6) === Math.floor(T[i + 1] / ub + 1e-6)) }); });
}
const caso = a => a[Math.floor(Math.random() * a.length)];

/* ultimo passo: le definizioni da copiare. D: [[numero del passo (da 1), titolo, testo]]; L: collegamenti [[pagina, testo]] */
function passoRipasso(D, L) {
  return {
    cap: CAPITOLI.length - 1, breve: "Sul quaderno", titolo: "Ricapitoliamo", soloTesto: true,
    punti: ["Le definizioni da copiare sul quaderno. Tocca una scheda per tornare al passo."],
    crea() {
      const box = document.createElement("div"); box.className = "ripasso ripasso-grande" + (D.length > 8 ? " fitto" : "");
      D.forEach(([n, t, d]) => {
        const p = n - 1, b = document.createElement("button"); b.className = "def"; b.style.setProperty("--colore", CAPITOLI[PASSI[p].cap].colore);
        b.innerHTML = `<span class="vai">${n} →</span><b>${t}</b>: ${d}`; b.addEventListener("click", () => vai(p, PASSI[p].punti.length - 1)); box.appendChild(b);
      });
      PALCO.innerHTML = ""; PALCO.appendChild(box);
      STRUM.innerHTML = `<div class="allenati"><span>Ora allenati:</span>` + L.map(([h, t]) => `<a class="btn" href="${h}">${t}</a>`).join("") + `<a class="btn" href="schede.html#${location.pathname.split("/").pop().replace(".html", "")}">🖨️ Scheda e verifica</a></div>`;
    },
    fase() { cart("📒 Da copiare sul quaderno", false); }
  };
}

/* =====================================================================
   schede-motore.js — schede riassuntive e verifiche delle lezioni, da stampare
   Usato da schede.html. I testi delle lezioni sono in schede-testi.js.
   La musica la disegna VexFlow (vexflow.js); si stampa con window.print().
   Le verifiche nascono da un codice di 4 lettere: con lo stesso codice
   escono sempre le stesse domande (e le stesse soluzioni).
   ===================================================================== */
const Schede = (() => {
  "use strict";
  const VF = Vex.Flow;
  const NOMI = ["do", "re", "mi", "fa", "sol", "la", "si"], LET = ["c", "d", "e", "f", "g", "a", "b"], SEMI = [0, 2, 4, 5, 7, 9, 11];
  const COL = { do: "#E21C48", re: "#F99D1C", mi: "#FFF428", fa: "#BED958", sol: "#009C95", la: "#5E50A1", si: "#CF3E96" };
  const MM = 0.22;                      // millimetri per unità di VexFlow: spazio fra due righe = 2,2 mm
  const ALT_V = { "": 0, "#": 1, b: -1, n: 0, "##": 2, bb: -2 };
  let COLORI = true;                    // note a colori nelle schede riassuntive

  /* ---------- note scritte in breve: «c4», «f#4», «bb3» ---------- */
  function N(s) { const m = s.match(/^([a-g])(##|bb|#|b|n)?(\d)$/); if (!m) throw new Error("nota? " + s); const i = LET.indexOf(m[1]), a = m[2] || "", o = +m[3]; return { l: m[1], i, nome: NOMI[i], a, o, d: o * 7 + i, m: 12 * (o + 1) + SEMI[i] + ALT_V[a], s }; }
  const daGrado = (d, a = "") => N(LET[((d % 7) + 7) % 7] + a + Math.floor(d / 7));       // d = gradi dal do0 (do centrale = 28)
  const conAlt = (d, midi) => { const n = daGrado(d), k = midi - n.m; return daGrado(d, { 0: "", 1: "#", "-1": "b", 2: "##", "-2": "bb" }[k]); };
  const altFacile = (d, a) => { const i = ((d % 7) + 7) % 7; return a === "#" && (i === 2 || i === 6) || a === "b" && (i === 0 || i === 3) ? "" : a; };
  const nomeN = (n, maiu) => (maiu ? n.nome.toUpperCase() : n.nome) + (n.a ? `{${n.a}}` : "");

  /* ---------- segni nel testo: {#} {b} {n} {q} {8} {h.} {qr} … diventano piccoli disegni ---------- */
  const CACHE = {};
  function lavagna() { const d = document.createElement("div"); d.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden"; document.body.appendChild(d); return d; }
  function glifo(nome, h, cls = "segno", dy = 0) {
    const k = nome + h; if (CACHE[k]) return CACHE[k];
    const d = lavagna(), r = new VF.Renderer(d, VF.Renderer.Backends.SVG); r.resize(300, 300); VF.Glyph.renderGlyph(r.getContext(), 150, 150, 39, nome);
    const p = d.querySelector("path"), b = p.getBBox(), out = `<svg class="${cls}" viewBox="${b.x - .5} ${b.y - .5} ${b.width + 1} ${b.height + 1}" style="height:${h}em;width:${(h * (b.width + 1) / (b.height + 1)).toFixed(3)}em;vertical-align:${dy}em"><path d="${p.getAttribute("d")}"/></svg>`;
    d.remove(); return CACHE[k] = out;
  }
  function figura(t) {
    if (CACHE["f" + t]) return CACHE["f" + t];
    const m = t.match(/^(16|8|w|h|q)(\.*)(r?)$/), d = lavagna(), r = new VF.Renderer(d, VF.Renderer.Backends.SVG); r.resize(200, 200); const c = r.getContext();
    const st = new VF.Stave(0, 20, 150); st.setConfigForLines([0, 1, 2, 3, 4].map(() => ({ visible: false }))); st.setBegBarType(VF.Barline.type.NONE); st.setEndBarType(VF.Barline.type.NONE); st.setContext(c).draw();
    const n = new VF.StaveNote({ keys: [m[3] ? (m[1] === "w" ? "d/5" : "b/4") : "g/4"], duration: m[1] + (m[3] ? "r" : ""), stem_direction: 1 }); for (let i = 0; i < m[2].length; i++) VF.Dot.buildAndAttach([n], { all: true });
    VF.Formatter.FormatAndDraw(c, st, [n]); const g = d.querySelector(".vf-stavenote"), b = g.getBBox();
    let extra = ""; if (m[3] && (m[1] === "w" || m[1] === "h")) { const y = m[1] === "w" ? b.y : b.y + b.height; extra = `<path d="M${b.x - 5} ${y}H${b.x + b.width + 5}" stroke="#000" stroke-width="1.2"/>`; b.x -= 5; b.width += 10; }
    const H = m[3] ? (m[1] === "w" || m[1] === "h" ? .5 : 1.15) : m[1] === "w" ? .5 : 1.35, kk = H / (b.height + 1);
    const out = `<svg class="figurina" viewBox="${b.x - .5} ${b.y - .5} ${b.width + 1} ${b.height + 1}" style="height:${H}em;width:${(kk * (b.width + 1)).toFixed(3)}em;vertical-align:${m[3] ? (H < 1 ? .15 : -.25) : m[1] === "w" ? .05 : -.18}em">${g.innerHTML}${extra}</svg>`; d.remove(); return CACHE["f" + t] = out;
  }
  const SEGNI = { "#": ["accidentalSharp", 1, -.2], b: ["accidentalFlat", .95, -.05], n: ["accidentalNatural", 1, -.2], "##": ["accidentalDoubleSharp", .5, .1], bb: ["accidentalDoubleFlat", .95, -.05], segno: ["segno", 1.3, -.25], coda: ["coda", 1.3, -.25], corona: ["fermataAbove", .7, .1] };
  const T = s => String(s).replace(/\{([^{}]+)\}/g, (_, k) => SEGNI[k] ? glifo(SEGNI[k][0], SEGNI[k][1], "segno", SEGNI[k][2]) : /^(16|8|w|h|q)\.*r?$/.test(k) ? figura(k) : `{${k}}`);

  /* ---------- pentagramma ----------
     o.m = battute separate da « | »: «q:c4 q:e4 | h:g4»; accordi «w:c4+e4+g4»; pause «qr»; ~ legatura, ( ) portamento, ' staccato, > accento, ^ corona
           terzina «3[ 8:c4 8:d4 8:e4 ]»; note solo da scrivere: «x» (posto vuoto)
     o.sotto / o.sopra = scritte sotto e sopra ogni segno («_» = riga da riempire) · o.largo (mm) · o.chiave · o.arm · o.tempo · o.aperto (senza doppia stanghetta) · o.nero */
  const DUR = { w: 4, h: 2, q: 1, 8: .5, 16: .25 };
  function leggiToken(v) {
    if (v === "x") return { vuoto: true, fig: "q", punti: 0 };
    const m = v.match(/^(16|8|w|h|q)(\.*)(r?)(?::([a-g0-9#bn+]+))?([~()'>^]*)$/); if (!m) throw new Error("segno? " + v);
    return { fig: m[1], punti: m[2].length, pausa: !!m[3], n: m[3] ? [] : (m[4] || "b4").split("+").map(N), seg: m[5] || "" };
  }
  const durata = e => DUR[e.fig] * (e.punti === 1 ? 1.5 : e.punti === 2 ? 1.75 : 1);
  function rigo(o) {
    const bat = (Array.isArray(o.m) ? o.m : o.m.split("|")).map(b => typeof b === "string" ? { ev: b } : b), chiave = o.chiave === "basso" ? "bass" : o.chiave || "treble", largo = (o.largo || 184) / MM;
    const d = lavagna(), ren = new VF.Renderer(d, VF.Renderer.Backends.SVG); ren.resize(largo + 40, 400); const c = ren.getContext();
    const BT = VF.Barline.type, FIN = { "|": BT.SINGLE, "||": BT.DOUBLE, ":|": BT.REPEAT_END, fine: BT.END, "": BT.NONE };
    const pesi = { w: 60, h: 50, q: 42, 8: 32, 16: 25 }; let segni = 0;
    const B = bat.map(b => { const L = [], gr = []; let g = null; b.ev.trim().split(/\s+/).filter(Boolean).forEach(t => { if (/^\d\[$/.test(t)) { g = { n: +t[0], da: L.length }; return; } if (t === "]") { g.a = L.length; gr.push(g); g = null; return; } L.push(leggiToken(t)); }); return { b, L, gr, peso: 24 + (b.largo || L.reduce((s, e) => s + (e.vuoto ? (o.posto || 42) : pesi[e.fig]) + (e.punti ? 8 : 0) + (e.n && e.n.some(x => x.a) ? 12 : 0), 0)) }; });
    const testaW = (o.senzaChiave ? 0 : 38) + (o.arm ? ({ G: 1, D: 2, A: 3, F: 1, Bb: 2, Eb: 3 }[o.arm] || 7) * 10 + 6 : 0) + (o.tempo ? 26 : 0), tot = B.reduce((s, x) => s + x.peso, 0), k = (largo - testaW - 4) / tot;
    let x = 1; const tutte = [], testi = [], y0 = o.alto || 40; let prec = null;
    B.forEach((q, i) => {
      const w = q.peso * k + (i ? 0 : testaW), st = new VF.Stave(x, y0, w, { space_above_staff_ln: 4 }); st.setBegBarType(q.b.ini === "|:" ? BT.REPEAT_BEGIN : BT.NONE);
      st.setEndBarType(FIN[q.b.fin !== undefined ? q.b.fin : i === B.length - 1 ? (o.aperto ? "|" : o.libero ? "" : "fine") : "|"]);
      if (!i) { if (!o.senzaChiave) st.addClef(chiave); if (o.arm) st.addKeySignature(o.arm); if (o.tempo) st.addTimeSignature(o.tempo); }
      if (q.b.volta) st.setVoltaType(q.b.volta === "1." ? VF.Volta.type.BEGIN_END : VF.Volta.type.BEGIN, q.b.volta, 14);
      st.setContext(c).draw();
      if (q.L.length) {
        const note = q.L.map(e => {
          if (e.vuoto) return new VF.GhostNote({ duration: "q" });
          const n = new VF.StaveNote({ keys: e.pausa ? [e.fig === "w" ? "d/5" : "b/4"] : e.n.map(z => z.l + "/" + z.o), duration: e.fig + (e.pausa ? "r" : ""), clef: e.pausa ? "treble" : chiave, auto_stem: true });
          if (e.n) e.n.forEach((z, j) => { if (z.a && !(o.arm && o.tace)) n.addModifier(new VF.Accidental(z.a), j); if (COLORI && !o.nero && !e.pausa) n.setKeyStyle(j, { fillStyle: COL[z.nome], strokeStyle: "#000" }); });
          for (let j = 0; j < e.punti; j++) VF.Dot.buildAndAttach([n], { all: true });
          const giu = !e.pausa && n.getStemDirection() === 1 ? VF.Modifier.Position.BELOW : VF.Modifier.Position.ABOVE;
          if (e.seg.includes("'")) n.addModifier(new VF.Articulation("a.").setPosition(giu), 0); if (e.seg.includes(">")) n.addModifier(new VF.Articulation("a>").setPosition(VF.Modifier.Position.ABOVE), 0); if (e.seg.includes("^")) n.addModifier(new VF.Articulation("a@a").setPosition(VF.Modifier.Position.ABOVE), 0);
          return n;
        });
        const gruppi = q.gr.map(g => new VF.Tuplet(note.slice(g.da, g.a), { num_notes: g.n, notes_occupied: { 3: 2, 6: 4, 2: 3 }[g.n], ratioed: false }));
        const comp = /\/8/.test(o.tempo || "") || o.composto, travi = o.senzaTravi ? [] : VF.Beam.generateBeams(note.filter(n => !(n instanceof VF.GhostNote)), { groups: [new VF.Fraction(comp ? 3 : 1, comp ? 8 : 4)], flat_beams: true, flat_beam_offset: undefined });
        const voce = new VF.Voice({ num_beats: 4, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT).addTickables(note); new VF.Formatter({ softmaxFactor: 6 }).joinVoices([voce]).format([voce], Math.max(20, st.getNoteEndX() - st.getNoteStartX() - 14)); voce.draw(c, st);
        travi.forEach(t => t.setContext(c).draw()); gruppi.forEach((t, j) => { t.setContext(c).draw(); });
        note.forEach((n, j) => { const e = q.L[j], cx = e.vuoto ? n.getAbsoluteX() + 6 : (n.getNoteHeadBeginX() + n.getNoteHeadEndX()) / 2; tutte.push({ n, e, x: cx });
          if (prec && prec.e.seg && prec.e.seg.includes("~") && !e.vuoto) new VF.StaveTie({ first_note: prec.n, last_note: n, first_indices: [0], last_indices: [0] }).setContext(c).draw(); prec = { n, e }; });
      } else tutte.push({ x: x + w / 2, e: { vuoto: true } });
      const xf = x + w; ["fineSu", "iniSu"].forEach(kk => { if (q.b[kk]) testi.push(`<text x="${kk === "fineSu" ? xf - 2 : x + (i ? 6 : 2)}" y="${y0 + 18}" text-anchor="${kk === "fineSu" ? "end" : "start"}" class="t-seg">${q.b[kk]}</text>`); });
      if (q.b.segno || q.b.coda) { const g = lavagna(), rr = new VF.Renderer(g, VF.Renderer.Backends.SVG); rr.resize(100, 100); VF.Glyph.renderGlyph(rr.getContext(), 50, 50, 34, q.b.segno ? "segno" : "coda"); const p = g.querySelector("path"), bb = p.getBBox(), gx = q.b.codaFine ? xf - 14 : x + (q.b.codaX || (i ? 12 : 14)); testi.push(`<path d="${p.getAttribute("d")}" fill="#000" transform="translate(${gx - bb.x - bb.width / 2} ${y0 + 14 - bb.y - bb.height / 2})"/>`); g.remove(); }
      if (q.b.sotto) { const xm = x + (i ? w / 2 : testaW + (w - testaW) / 2), lr = Math.min(w - (i ? 0 : testaW) - 14, 10 * q.b.sotto.length); testi.push(/^_+$/.test(q.b.sotto) ? `<path d="M${xm - lr / 2} ${y0 + 122}H${xm + lr / 2}" stroke="#000" stroke-width="1"/>` : `<text x="${xm}" y="${y0 + 118}" text-anchor="middle" class="t-n">${q.b.sotto}</text>`); }
      x = xf;
    });
    const svgE = d.querySelector("svg"); svgE.querySelectorAll(".vf-notehead").forEach(h => [...h.querySelectorAll("path")].slice(1).forEach(p => p.classList.add("nero")));   // alterazioni, punti, accenti: neri
    // legature di portamento: arco sotto le teste
    let da = null; tutte.forEach(t => { if (!t.e.seg) return; if (t.e.seg.includes("(")) da = t; if (t.e.seg.includes(")") && da) { const y1 = Math.max(da.n.getYs()[0], t.n.getYs()[0]) + 9; testi.push(`<path d="M${da.x} ${da.n.getYs()[0] + 9} Q${(da.x + t.x) / 2} ${y1 + 18} ${t.x} ${t.n.getYs()[0] + 9} Q${(da.x + t.x) / 2} ${y1 + 21} ${da.x} ${da.n.getYs()[0] + 9}Z" fill="#000"/>`); da = null; } });
    const g0 = svgE.getBBox(); let giu = Math.max(y0 + 82, g0.y + g0.height), su = Math.min(y0 + 36, g0.y, bat.some(b => b.fineSu || b.segno || b.coda) ? y0 - 2 : 999);
    const scrivi = (L, y, cls) => L.forEach((t, i) => { const p = tutte[i]; if (!p || t === "" || t === undefined || t === null) return; if (/^_+$/.test(t)) testi.push(`<path d="M${p.x - 11 * t.length - 5} ${y + 2}H${p.x + 11 * t.length + 5}" stroke="#000" stroke-width="1"/>`); else testi.push(testoSVG(p.x, y, t, cls)); });
    if (o.sopra) { scrivi(o.sopra, su - 8, "t-n"); su -= 26; }
    if (o.sotto) { scrivi(o.sotto, giu + 18, "t-n"); giu += 25; if (o.sotto2) { scrivi(o.sotto2, giu + 15, "t-p"); giu += 20; } }
    if (bat.some(b => b.sotto)) giu = Math.max(giu, y0 + 126);
    svgE.insertAdjacentHTML("beforeend", testi.join("")); const V = `0 ${su - 3} ${largo + 2} ${giu - su + 8}`, out = `<svg class="rigo${COLORI && !o.nero ? " colorato" : ""}" viewBox="${V}" style="width:${((largo + 2) * MM).toFixed(1)}mm;height:${((giu - su + 8) * MM).toFixed(1)}mm">${svgE.innerHTML}</svg>`; d.remove(); return out;
  }
  /* testo in SVG con le alterazioni vere: «fa{#}» */
  function testoSVG(x, y, t, cls) {
    const m = String(t).match(/^(.*?)\{(#|b|n|##|bb)\}(.*)$/); if (!m) return `<text x="${x}" y="${y}" text-anchor="middle" class="${cls}">${t}</text>`;
    const w = m[1].length * 9; return `<text x="${x - 4}" y="${y}" text-anchor="middle" class="${cls}">${m[1]}</text>` + altSVG(m[2], x - 4 + w / 2 + 2, y - 5, 18) + (m[3] ? `<text x="${x + w / 2 + 9}" y="${y}" class="${cls}">${m[3]}</text>` : "");
  }
  function altSVG(a, x, y, h = 15) { const s = glifo(SEGNI[a][0], 1), v = s.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number), p = s.match(/d="([^"]+)"/)[1], hh = a === "##" ? h * .5 : h, k = hh / v[3]; return `<path d="${p}" transform="translate(${x - v[0] * k} ${y - (a === "b" || a === "bb" ? .68 : .5) * hh - v[1] * k}) scale(${k})" fill="#000"/>`; }

  /* ---------- tastiera: num = { midi: "1" } mette un cerchietto sul tasto ---------- */
  function tasti(o = {}) {
    const da = o.da || 60, a = o.a || 72, ner = m => [1, 3, 6, 8, 10].includes(m % 12), B = []; for (let m = da; m <= a; m++) if (!ner(m)) B.push(m);
    const w = (o.largo || 120) / B.length, h = o.alto || 26, X = {}; B.forEach((m, i) => X[m] = i * w); let s = "";
    B.forEach(m => { const n = NOMI[SEMI.indexOf(m % 12)]; s += `<rect x="${X[m] + .2}" y=".3" width="${w}" height="${h}" rx="1" fill="${(o.acc || []).includes(m) ? (COLORI && !o.nero ? COL[n] + "66" : "#d4d4d4") : "#fff"}" stroke="#000" stroke-width=".35"/>`; if (o.nomi) s += `<text x="${X[m] + w / 2}" y="${h - 1.6}" text-anchor="middle" style="font:700 ${Math.min(3.1, w * .32)}px Manrope,sans-serif">${n.toUpperCase()}</text>`; });
    for (let m = da; m <= a; m++) if (ner(m)) { X[m] = X[m - 1] + w * .7 + .2; s += `<rect x="${X[m]}" y=".3" width="${w * .6}" height="${h * .62}" rx=".7" fill="${(o.acc || []).includes(m) ? "#9ca3af" : "#111"}" stroke="#000" stroke-width=".3"/>`; }
    Object.entries(o.num || {}).forEach(([m, t]) => { m = +m; const nr = ner(m), cx = nr ? X[m] + w * .3 : X[m] + w / 2, cy = nr ? h * .45 : h * .8, r = Math.min(2.6, w * .28); s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#000" stroke-width=".35"/><text x="${cx}" y="${cy + r * .5}" text-anchor="middle" style="font:800 ${r * 1.45}px Manrope,sans-serif">${t}</text>`; });
    (o.archi || []).forEach(([m1, m2, t]) => { const c = m => ner(m) ? X[m] + w * .3 : X[m] + w / 2, x1 = c(m1), x2 = c(m2); s += `<path d="M${x1} -.6 Q${(x1 + x2) / 2} ${-6} ${x2} -.6" fill="none" stroke="#000" stroke-width=".4"/><text x="${(x1 + x2) / 2}" y="-4.4" text-anchor="middle" style="font:800 3px Manrope,sans-serif">${t}</text>`; });
    const su = o.archi ? 8 : 0; return `<svg class="tasti" viewBox="0 ${-su} ${w * B.length + .5} ${h + su + .6}" style="width:${w * B.length}mm;height:${h + su}mm">${s}</svg>`;
  }

  /* ---------- numeri a caso ripetibili ---------- */
  function rngDa(testo) { let h = 1779033703; for (const ch of testo) { h = Math.imul(h ^ ch.charCodeAt(0), 3432918353); h = h << 13 | h >>> 19; } return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; let t = h += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function dado(testo) { const r = rngDa(testo), D = { r, n: k => Math.floor(r() * k), uno: L => L[Math.floor(r() * L.length)], mescola: L => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } }; D.prendi = (L, k) => D.mescola(L).slice(0, k);
    /* k elementi diversi usando fn (che dà null se il tentativo non va bene); chiave = cosa non deve ripetersi */
    D.diversi = (k, fn, chiave = JSON.stringify) => { const out = [], visti = new Set(); let g = 0; while (out.length < k && g++ < 3000) { const x = fn(); if (!x) continue; const c = chiave(x); if (!visti.has(c)) { visti.add(c); out.push(x); } } return out; }; return D; }

  /* ---------- pezzi delle schede ---------- */
  const quad = () => `<span class="quad"></span>`, riga = (mm = 22) => `<span class="riga" style="width:${mm}mm"></span>`, LT = "ABCDEFGHIJ";
  const griglia = (L, col) => `<div class="gr" style="grid-template-columns:repeat(${col},1fr)">${L.join("")}</div>`;
  /* ogni esercizio: (c, v) → { t: consegna, p: punti, h: testo, s: soluzione }. c = dado comune ad A e B, v = dado della versione */
  const E = {
    vf: (n, pool) => (c, v) => { const L = v.mescola(c.prendi(pool, n)); return { t: "Vero o falso? Segna V o F.", p: n, h: `<table class="vf-r">${L.map((x, i) => `<tr><td>${i + 1}</td><td>${T(x[0])}</td><td>V ${quad()}</td><td>F ${quad()}</td></tr>`).join("")}</table>`, s: L.map((x, i) => `${i + 1}. <b>${x[1] ? "V" : "F"}</b>${x[1] || !x[2] ? "" : ` (${T(x[2])})`}`).join(" · ") }; },
    frasi: (n, pool, distr = []) => (c, v) => { const S = c.prendi(pool, n), L = v.mescola(S), b = v.mescola([...S.flatMap(f => [...f.matchAll(/\[\[(.+?)\]\]/g)].map(m => m[1])), ...distr]), p = S.reduce((s, f) => s + f.split("[[").length - 1, 0);
      return { t: "Completa le frasi con le parole del riquadro." + (distr.length ? " Attenzione: qualcuna non serve." : ""), p, h: `<div class="banca">${[...new Set(b)].map(x => `<span>${T(x)}</span>`).join("")}</div><ol>${L.map(f => `<li>${T(f.replace(/\[\[(.+?)\]\]/g, "§§")).replace(/§§/g, riga(28))}</li>`).join("")}</ol>`, s: L.map((f, i) => `${i + 1}. ${[...f.matchAll(/\[\[(.+?)\]\]/g)].map(m => `<b>${T(m[1])}</b>`).join(", ")}`).join(" · ") }; },
    scelte: (n, pool) => (c, v) => { const L = v.mescola(c.prendi(pool, n)).map(([d, op]) => ({ d, o: v.mescola(op.map((t, i) => ({ t, ok: i === 0 }))) }));          // la prima risposta scritta è quella giusta
      return { t: "Scegli la risposta giusta.", p: n, h: `<ol class="sce">${L.map(q => `<li>${T(q.d)}<div>${q.o.map(o => `<span>${quad()}${T(o.t)}</span>`).join("")}</div></li>`).join("")}</ol>`, s: L.map((q, i) => `${i + 1}. <b>${T(q.o.find(o => o.ok).t)}</b>`).join(" · ") }; },
    coll: (n, pool, t = "Collega ogni parola al suo significato: scrivi la lettera giusta.") => (c, v) => { const L = v.mescola(c.prendi(pool, n)), dx = v.mescola(L.map((x, i) => i)); return { t, p: n, h: `<div class="col">${L.map((x, i) => `<div>${i + 1}. <b>${T(x[0])}</b> → ${riga(9)}</div><div><b>${LT[i]}.</b> ${T(L[dx[i]][1])}</div>`).join("")}</div>`, s: L.map((x, i) => `${i + 1} → <b>${LT[dx.indexOf(i)]}</b>`).join(" · ") }; },
    /* parole da mettere nella categoria giusta */
    classi: (n, cat, pool, t) => (c, v) => { const L = v.mescola(v.prendi(pool, n)); return { t, p: n, h: griglia(L.map((x, i) => `<div>${i + 1}. <b>${T(x[0])}</b> → ${riga(19)}</div>`), 3), s: L.map((x, i) => `${i + 1}. ${T(x[0])} → <b>${T(cat[x[1]] || x[1])}</b>`).join(" · ") }; },
    ordina: (L, t, n = L.length) => (c, v) => { const S = v.mescola(L.map((x, i) => [x, i + 1])); return { t, p: n, h: griglia(S.map(x => `<div>${riga(8)} <b>${T(x[0])}</b></div>`), L.length > 4 ? (String(L[0]).length > 5 && !/din/.test(L[0]) ? 3 : 6) : L.length), s: S.map(x => `${T(x[0])} = <b>${x[1]}</b>`).join(" · ") }; },
    aperta: (pool, p = 2, righe = 3) => (c, v) => { const q = c.uno(pool); return { t: T(q[0]), p, h: `<div class="linea"></div>`.repeat(righe), s: `Deve esserci: ${T(q[1])}` }; },

    /* ---- note ---- */
    leggi: (n, chiavi = ["treble"], o = {}) => (c, v) => { const per = Math.ceil(n / chiavi.length); let h = "", s = []; chiavi.forEach(k => { const [a, b] = o.campo ? o.campo[k] : k === "bass" ? [16, 28] : [28, 40], L = []; while (L.length < per) { const d = a + v.n(b - a + 1); if (L[L.length - 1] && L[L.length - 1].d === d) continue; L.push(daGrado(d, o.alt ? altFacile(d, v.uno(["#", "b", "", "#", "b"])) : "")); } h += rigo({ m: L.map(x => "w:" + x.s).join(" "), chiave: k, aperto: 1, nero: 1, sotto: L.map(() => o.alt ? "__" : "_"), largo: 184 }); s.push(L.map(x => T(nomeN(x))).join(", ")); });
      return { t: o.t || "Scrivi il nome delle note.", p: per * chiavi.length, h, s: s.map(x => `<b>${x}</b>`).join(" — ") }; },
    scrivi: (n, k = "treble", o = {}) => (c, v) => { const [a, b] = k === "bass" ? [18, 26] : [30, 38], L = v.diversi(n, () => { const d = a + v.n(b - a + 1); return daGrado(d, o.alt ? altFacile(d, v.uno(["#", "b"])) : ""); }, x => x.nome + x.a); return { t: `Scrivi le note sul pentagramma (chiave di ${k === "bass" ? "basso" : "violino"}).`, p: L.length, h: rigo({ m: L.map(() => "x").join(" "), chiave: k, aperto: 1, nero: 1, sotto: L.map(x => nomeN(x)), largo: 184 }), s: rigo({ m: L.map(x => "w:" + x.s).join(" "), chiave: k, aperto: 1, nero: 1, sotto: L.map(x => nomeN(x)), largo: 130 }) + "<i>(va bene anche in un'altra ottava)</i>" }; },
    tasti: (n, t = "Scrivi il nome dei tasti numerati. Per i tasti neri scrivi i due nomi.") => (c, v) => { const M = v.diversi(n, () => 60 + v.n(17)).sort((a, b) => a - b), nm = m => { const k = m % 12, i = SEMI.indexOf(k); return i >= 0 ? NOMI[i] : `${NOMI[SEMI.indexOf(k - 1)]}{#} / ${NOMI[SEMI.indexOf(k + 1)]}{b}`; }; return { t, p: n, h: `<div class="ctr">${tasti({ da: 60, a: 76, num: Object.fromEntries(M.map((m, i) => [m, i + 1])), largo: 130, nero: 1 })}</div>` + griglia(M.map((m, i) => `<div>${i + 1}. ${riga(24)}</div>`), 4), s: M.map((m, i) => `${i + 1}. <b>${T(nm(m))}</b>`).join(" · ") }; },
    toni: n => (c, v) => { const L = v.diversi(n, () => { const d = 28 + v.n(7), a = v.uno(["", "", "#", "b"]); const x = daGrado(d, altFacile(d, a)), y = daGrado(d + 1, altFacile(d + 1, v.uno(["", "", "#", "b"]))); return [1, 2].includes(y.m - x.m) ? [x, y] : null; }, x => x[0].nome + x[0].a + x[1].a); return { t: "Tono (T) o semitono (S)?", p: n, h: griglia(L.map(([x, y], i) => `<div>${i + 1}. ${T(nomeN(x))} – ${T(nomeN(y))}: ${riga(10)}</div>`), 4), s: L.map(([x, y], i) => `${i + 1}. <b>${y.m - x.m === 1 ? "S" : "T"}</b>`).join(" · ") }; },

    /* ---- figure e battute ---- */
    figure: (n, pool = ["w", "h", "q", "8", "16", "wr", "hr", "qr", "8r", "16r"]) => (c, v) => { const L = v.prendi(pool, n); return { t: T("Scrivi il nome di ogni segno e quanti movimenti vale, se {q} vale 1 movimento (come in 4/4)."), p: n * 2, h: griglia(L.map((f, i) => `<div class="fig-r"><span class="fg">${T(`{${f}}`)}</span> nome ${riga(38)} vale ${riga(11)}</div>`), 2), s: L.map((f, i) => `${i + 1}. <b>${NOMEF(f)}</b>, ${numero(durata(leggiToken(f.replace(/r$/, ""))))}`).join(" · ") }; },
    somme: (n, o = {}) => (c, v) => { const base = o.punti ? ["h.", "q.", "h", "q", "8", "8.", "16"] : o.lega ? ["h", "q", "8", "h.", "q."] : ["w", "h", "q", "8", "8", "hr", "qr"], som = F => F.reduce((a, f) => a + durata(leggiToken(f.replace(/r$/, ""))), 0); const L = v.diversi(n, () => { const F = Array.from({ length: o.lega ? 2 : 2 + v.n(2) }, () => v.uno(base)); return som(F) * 2 % 1 || (o.punti && !F.some(f => f.includes("."))) ? null : F; }, x => [...x].sort().join());
      return { t: T(o.lega ? "Le due note sono legate. Se {q} vale 1 movimento, quanti movimenti dura il suono?" : "Se {q} vale 1 movimento, quanti movimenti durano in tutto?"), p: n, h: griglia(L.map((F, i) => `<div class="som">${i + 1}. ${F.map(f => T(`{${f}}`)).join(o.lega ? ' <span class="lg">⌣</span> ' : " + ")} = ${riga(12)}</div>`), 3), s: L.map((F, i) => `${i + 1}. <b>${numero(som(F))}</b>`).join(" · ") }; },
    /* che tempo è? */
    tempo: (n, tempi = [2, 3, 4], o = {}) => (c, v) => { const L = []; v.mescola(Array.from({ length: n }, (_, i) => tempi[i % tempi.length])).forEach(t => L.push([t, ritmo(t, v, o)])); return { t: `Ogni battuta è completa. Somma i valori e scrivi davanti il tempo giusto, scegliendo fra ${o.composto ? "6/8 e 9/8" : [...new Set(tempi)].sort().map(x => x + "/4").join(", ").replace(/, ([^,]*)$/, " e $1")}.`, p: n, h: griglia(L.map(([t, r], i) => `<div class="tmp"><span class="cas">${i + 1}. ${riga(8)}</span>${rigo({ m: r, senzaChiave: 1, nero: 1, aperto: 1, largo: 68, composto: o.composto })}</div>`), 2), s: L.map(([t], i) => `${i + 1}. <b>${o.composto ? { 1.5: "3/8", 3: "6/8", 4.5: "9/8", 6: "12/8" }[t] : t + "/4"}</b>`).join(" · ") }; },
    dividi: (tempi = [4, 3], quante = 4, o = {}) => (c, v) => { const L = tempi.map(t => [t, Array.from({ length: quante }, () => ritmo(t, v, o))]), nt = t => o.composto ? { 3: "6/8", 4.5: "9/8" }[t] : t + "/4"; return { t: "Metti le stanghette al posto giusto.", p: tempi.length * (quante - 1), h: L.map(([t, R]) => rigo({ m: R.join(" "), tempo: nt(t), nero: 1, largo: 184 })).join(""), s: L.map(([t, R]) => rigo({ m: R.join(" | "), tempo: nt(t), nero: 1, largo: 130 })).join("") }; },
    completa: (n, tempi = [2, 3, 4], o = {}) => (c, v) => { const L = v.diversi(n, () => { const t = v.uno(tempi), f = v.uno(["q", "h", "8", "q"].filter(f => DUR[f] < t)), resto = t - DUR[f]; const r = ritmo(resto, v, Object.assign({ batt: t }, o)); return [t, r, f]; }, x => x.join()); return { t: "In ogni battuta manca una sola nota, alla fine: scrivi la figura giusta.", p: n, h: griglia(L.map(([t, r]) => rigo({ m: r + " x", tempo: t + "/4", senzaChiave: 1, nero: 1, aperto: 1, largo: 84 })), 2), s: L.map(([, , f], i) => `${i + 1}. ${T(`{${f}}`)} (${NOMEF(f)})`).join(" · ") }; },
    /* riconoscere un ritmo in un elenco: pool = [[battute, risposta, tempo]] */
    ritmi: (n, pool, t, etic, o = {}) => (c, v) => { const S = v.prendi(pool, n); return { t, p: n, h: griglia(S.map((x, i) => `<div class="tmp"><span class="cas">${i + 1}.</span><div>${rigo({ m: x[0], tempo: x[2] || "4/4", nero: 1, largo: 80, senzaChiave: o.senzaChiave, aperto: o.aperto })}<div class="ris">→ ${riga(34)}</div></div></div>`), 2), s: S.map((x, i) => `${i + 1}. <b>${etic[x[1]] || x[1]}</b>`).join(" · ") }; },

    /* ---- intervalli, scale, accordi ---- */
    intervalli: (n, qual) => (c, v) => { let vuoleMin = true; const L = v.diversi(n, () => { const d = 28 + v.n(7), k = qual ? 1 + v.n(2) : 1 + v.n(7), x = [daGrado(d), daGrado(d + k)], min = x[1].m - x[0].m === (k === 1 ? 1 : 3); if (qual && min !== vuoleMin) return null; vuoleMin = v.n(2) === 0 ? !min : v.n(2) === 0; return x; }, x => x[0].s + x[1].s); const nq = ([a, b]) => ORD[b.d - a.d] + (qual ? " " + (b.d - a.d === 1 ? (b.m - a.m === 2 ? "maggiore" : "minore") : (b.m - a.m === 4 ? "maggiore" : "minore")) : ""); return { t: qual ? "Scrivi il numero e la qualità (maggiore o minore) di ogni intervallo." : "Scrivi il numero di ogni intervallo (2ª, 3ª, 4ª…).", p: n * (qual ? 2 : 1), h: rigo({ m: L.map(([a, b]) => ({ ev: `q:${a.s} q:${b.s}`, fin: "|", sotto: "_".repeat(20) })), nero: 1, senzaTravi: 1, largo: 184 }), s: L.map((x, i) => `${i + 1}. <b>${nq(x)}</b>`).join(" · ") }; },
    /* scala: note naturali già scritte, si mettono le alterazioni */
    scala: (pool, o = {}) => (c, v) => { const L = v.prendi(pool, o.n || 1).map(([t, m]) => ({ t: N(t), m, S: scala(N(t), m) })); return { t: "Costruisci la scala: aggiungi le alterazioni che servono e scrivi T o S fra una nota e l'altra.", p: L.length * 4, h: L.map(x => `<div class="sot"><b>${T(nomeN(x.t))} ${x.m === "M" ? "maggiore" : "minore naturale"}</b></div>` + rigo({ m: x.S.map((n, i) => "w:" + (i % 7 === 0 ? n.s : n.l + n.o)).join(" "), nero: 1, aperto: 1, largo: 184 })).join(""), s: L.map(x => `<b>${T(nomeN(x.t))} ${x.m === "M" ? "maggiore" : "minore"}</b>: ${x.S.map(n => T(nomeN(n))).join(" ")} <i>(${x.m === "M" ? "T T S T T T S" : "T S T T S T T"})</i>`).join("<br>") }; },
    armature: n => (c, v) => { const L = v.prendi(ARM, n); return { t: "Scrivi la tonalità maggiore e la sua relativa minore.", p: n * 2, h: griglia(L.map(x => `<div style="text-align:center">${rigo({ m: [{ ev: "x", largo: 20 }], arm: x[0], nero: 1, aperto: 1, largo: 30 })}<div>${riga(24)} magg.</div><div style="margin-top:2mm">${riga(24)} min.</div></div>`), n), s: L.map((x, i) => `${i + 1}. <b>${T(x[1])} maggiore, ${T(x[2])} minore</b>`).join(" · ") }; },
    triadi: (n, specie = ["M", "m"], nome = true) => (c, v) => { const L = v.diversi(n, () => { const s = v.uno(specie), Q = triade(daGrado(28 + v.n(7)), s); return Q.every(z => z.a.length < 2) ? { T: Q, s } : null; }, x => x.T[0].nome + x.s); return { t: nome ? "Scrivi il nome della fondamentale e la specie di ogni triade." : "Che specie di triade è?", p: n * (nome ? 2 : 1), h: rigo({ m: L.map(x => ({ ev: "w:" + x.T.map(z => z.s).join("+"), sotto: "_".repeat(20) })), nero: 1, aperto: 1, largo: 184 }), s: L.map((x, i) => `${i + 1}. <b>${nome ? x.T[0].nome + " " : ""}${SPEC[x.s]}</b>`).join(" · ") }; },
    scriviTriadi: (n, specie = ["M", "m"]) => (c, v) => { const L = v.diversi(n, () => { const s = v.uno(specie), Q = triade(daGrado(28 + v.n(6)), s); return Q.every(z => z.a.length < 2) ? { T: Q, s } : null; }, x => x.T[0].nome + x.s); return { t: "Scrivi le triadi sul pentagramma. Conta i toni e metti le alterazioni che servono.", p: L.length * 2, h: rigo({ m: L.map(() => ({ ev: "x", largo: 80 })), nero: 1, aperto: 1, largo: 184, sotto: L.map(x => `${x.T[0].nome} ${SPEC[x.s]}`) }), s: L.map((x, i) => `${i + 1}. ${x.T[0].nome} ${SPEC[x.s]}: <b>${x.T.map(z => T(nomeN(z))).join(" ")}</b>`).join(" · ") }; },
    gradi: (n, ton = ["C", "G", "F"]) => (c, v) => { const t = v.uno(ton), base = { C: "c4", G: "g4", F: "f4" }[t], S = scala(N(base), "M"), L = v.prendi([0, 1, 2, 3, 4, 5, 6], n), ac = g => [0, 2, 4].map(k => { const z = S[(g + k) % 7]; return daGrado(S[0].d + g + k, z.a); }); return { t: `Siamo in ${{ C: "do", G: "sol", F: "fa" }[t]} maggiore. Scrivi il grado (I, II, III…) e la specie di ogni accordo.`, p: n * 2, h: rigo({ m: L.map(g => ({ ev: "w:" + ac(g).map(z => z.s).join("+"), sotto: "_".repeat(20) })), arm: t === "C" ? null : t, tace: 1, nero: 1, aperto: 1, largo: 184 }), s: L.map((g, i) => `${i + 1}. <b>${ROM[g]}, ${["maggiore", "minore", "minore", "maggiore", "maggiore", "minore", "diminuito"][g]}</b>`).join(" · ") }; },
    /* mappe con i segni di ripetizione */
    mappe: (n, pool) => (c, v) => { const L = v.prendi(pool, n); return { t: "In che ordine si suonano le battute? Scrivi i numeri.", p: n * 2, h: L.map((x, i) => `<div class="mappa-r"><b>${i + 1}.</b> ${rigo({ m: x[0], nero: 1, tempo: "4/4", largo: 150 })}<div>→ ${riga(120)}</div></div>`).join(""), s: L.map((x, i) => `${i + 1}. <b>${x[1].split("").join(" ")}</b>`).join(" · ") }; }
  };
  const ORD = ["unisono", "2ª", "3ª", "4ª", "5ª", "6ª", "7ª", "8ª"], ROM = ["I", "II", "III", "IV", "V", "VI", "VII"], SPEC = { M: "maggiore", m: "minore", dim: "diminuita", ecc: "eccedente" };
  const ARM = [[null, "do", "la"], ["G", "sol", "mi"], ["D", "re", "si"], ["F", "fa", "re"], ["Bb", "si{b}", "sol"]];
  const NOMEF = f => (/r$/.test(f) ? "pausa di " : "") + { w: "semibreve", h: "minima", q: "semiminima", 8: "croma", 16: "semicroma" }[f.replace(/[.r]/g, "")] + (f.includes(".") ? " col punto" : "");
  const numero = x => { const i = Math.floor(x), f = x - i, t = { 0: "", .25: "¼", .5: "½", .75: "¾" }[f]; return (i || !t ? i : "") + (t && i ? " " : "") + t; };
  const scala = (t, m) => { const sch = m === "M" ? [2, 2, 1, 2, 2, 2, 1] : [2, 1, 2, 2, 1, 2, 2]; let k = t.m; return [t, ...sch.map((x, i) => conAlt(t.d + i + 1, k += x))]; };
  const triade = (f, s) => [f, ...{ M: [4, 7], m: [3, 7], dim: [3, 6], ecc: [4, 8] }[s].map((x, i) => conAlt(f.d + 2 + i * 2, f.m + x))];
  /* una battuta a caso di t movimenti, con note diverse ma facili */
  function ritmo(t, v, o = {}) {
    const nota = f => /r$/.test(f) ? f : f + ":" + v.uno(["g4", "a4", "b4", "c5", "a4", "b4"]);
    if (o.composto) { const C = { 1.5: ["q.", "8 8 8", "q 8", "8 8 8"], 3: ["h."] }; let r = t, out = []; while (r > 0) { const d = r >= 3 && !(t > 3 && r === t && v.n(2)) && v.n(4) === 0 ? 3 : 1.5; out.push(v.uno(C[d])); r -= d; } return out.join(" ").split(" ").map(nota).join(" "); }
    const quattro = (o.batt || t) > 3, uno = ["q", "8 8", "q", "8 8", ...(o.sed ? ["16 16 16 16", "8 16 16", "16 16 8"] : [])], due = ["h", ...(o.punti === false ? [] : ["q. 8"])]; let pos = 0, r = Math.floor(t), out = [];
    while (r > 0) {
      const k = [1, 1]; if (r >= 2 && !(quattro && pos % 2) && !(r === 2 && t === 2 && v.n(2))) k.push(2); if (r >= 3 && t > 3 && o.punti !== false && v.n(3) === 0) k.push(3);
      const d = v.uno(k), pausa = d === 1 && o.pause !== false && out.length && !/r$/.test(out[out.length - 1]) && v.n(4) === 0;
      out.push(d === 3 ? "h." : d === 2 ? v.uno(due) : pausa ? "qr" : v.uno(uno)); pos += d; r -= d;
    }
    if (t % 1) out.push("8");                       // la croma spaiata sta in fondo: la completa la nota da scrivere
    return out.join(" ").split(" ").map(nota).join(" ");
  }


  /* ---------- fogli ---------- */
  const piede = (l, cod) => `<div class="piede">musicascuole.it — ${l.t}${cod ? ` — codice ${cod}` : ""}</div>`;
  const intesta = () => `<div class="intesta"><span>Nome ${riga(62)}</span><span>Classe ${riga(16)}</span><span>Data ${riga(26)}</span></div>`;
  function riassunto(l) { return `<div class="riass">` + `<h1>${l.t} <small>scheda riassuntiva</small></h1>` + l.riassunto().map(b => typeof b === "string" ? b : `<section${b.cls ? ` class="${b.cls}"` : ""}>${b.h ? `<h2>${T(b.h)}</h2>` : ""}${b.x}</section>`).join("") + piede(l) + `</div>`; }
  function prepara(l, cod) { const o = {}; ["A", "B"].forEach(k => o[k] = l.verifica.map((f, i) => f(dado(cod + l.id + i), dado(cod + l.id + i + k)))); return o; }
  function verifica(l, cod, k) { const Q = prepara(l, cod)[k], tot = Q.reduce((s, q) => s + q.p, 0); return `<div class="verif">${intesta()}<h1>${l.t} <small>verifica ${k}</small></h1>` + Q.map((q, i) => `<section><h2>${i + 1}. ${q.t} <span class="pt">(${q.p} ${q.p === 1 ? "punto" : "punti"})</span></h2>${q.h}</section>`).join("") + `<div class="fine-v">${piede(l, cod)}<div class="punteggio">Punteggio: ______ / ${tot}</div></div></div>`; }
  function decimi(tot) { const S = [[10, .95], [9, .85], [8, .75], [7, .65], [6, .55], [5, .45], [4, 0]]; let alto = tot; const R = S.map(([d, p]) => { const b = Math.ceil(tot * p), r = [d, b >= alto ? alto : b + "–" + alto]; alto = b - 1; return r; }); return `<table class="dec"><tr><th>Punti</th>${R.map(r => `<td>${r[1]}</td>`).join("")}</tr><tr><th>In decimi</th>${R.map(r => `<td>${r[0]}</td>`).join("")}</tr></table><p class="nota">Griglia indicativa: ognuno può adattarla ai propri criteri.</p>`; }
  function soluzioni(l, cod) { const P = prepara(l, cod), tot = P.A.reduce((s, q) => s + q.p, 0); return `<div class="solu"><h1>${l.t} <small>soluzioni — per l'insegnante</small></h1>` + ["A", "B"].map(k => `<h2 class="vers">Versione ${k}</h2>` + P[k].map((q, i) => `<section><b>${i + 1}.</b> <i>${q.t}</i> (${q.p})<div>${q.s}</div></section>`).join("")).join("") + `<h2 class="vers">Punteggio: ${tot} punti</h2>` + decimi(tot) + piede(l, cod) + `</div>`; }
  /* fogli = [html]; ognuno comincia su un foglio nuovo. o.fronteRetro: aggiunge una pagina bianca dove serve, così ogni scheda comincia sempre davanti */
  function stampa(fogli, o = {}) {
    let st = document.getElementById("stampaPagina"); if (!st) { st = document.createElement("style"); st.id = "stampaPagina"; st.textContent = "@page { size: A4 portrait; margin: 11mm 13mm 10mm; }"; document.head.appendChild(st); }
    let s = document.getElementById("stampa"); if (!s) { s = document.createElement("div"); s.id = "stampa"; document.body.appendChild(s); }
    s.innerHTML = fogli.map(f => `<div class="foglio">${f}</div>`).join("");
    // se nell'ultima pagina finiscono solo poche righe, si rimpicciolisce un poco per farle stare in quella prima
    s.style.cssText = "display:block;position:absolute;left:-9999px;width:184mm"; const mm = s.getBoundingClientRect().width / 184, H = 274;
    s.querySelectorAll(".foglio").forEach(f => { let h = f.getBoundingClientRect().height / mm, n = Math.ceil(h / H), avanzo = h - (n - 1) * H; if (n > 1 && avanzo < .08 * H) { f.style.zoom = Math.max(.92, (n - 1) * H * .975 / h).toFixed(3); n--; } if (o.fronteRetro && n % 2 && f.nextElementSibling) f.classList.add("dispari"); });
    s.querySelectorAll(".dispari").forEach(f => f.insertAdjacentHTML("afterend", `<div class="foglio bianca">&nbsp;</div>`));   /* pagina bianca: la scheda dopo comincia su un foglio nuovo */
    s.style.cssText = ""; const pronti = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(); const nome = document.title; if (o.nome) document.title = o.nome; const imm = [...s.querySelectorAll("img")].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }));
    return Promise.all([pronti, ...imm]).then(() => new Promise(r => setTimeout(() => { window.print(); document.title = nome; r(); }, 80)));
  }
  window.addEventListener("afterprint", () => { const s = document.getElementById("stampa"); if (s && !window.SCHEDE_PROVA) s.innerHTML = ""; });
  const codice = () => Array.from({ length: 4 }, () => "ABCDEFGHJKLMNPQRSTUVWXYZ"[Math.floor(Math.random() * 24)]).join("");
  const LEZIONI = [];
  return { T, N, rigo, tasti, figura, E, LEZIONI, riassunto, verifica, soluzioni, stampa, codice, colori: x => { if (x !== undefined) COLORI = x; return COLORI; }, quad, riga, griglia, prepara, prova: { ritmo, dado, durata, leggiToken } };
})();

/* =====================================================================
   carte-giochi.js — carte di Doppio e di Memory da stampare (PDF)
   Il PDF nasce nel browser, come per "Scarta la nota".
   Richiede: vexflow.js, jspdf.js, svg2pdf.js e, per Doppio, doppio.js.
   Usato da carte-doppio.html e carte-memory.html.
   ===================================================================== */
(function (global) {
  "use strict";
  const A4_W = 210, A4_H = 297, INCHIOSTRO = "#1e293b";
  const LETTERE = ["c", "d", "e", "f", "g", "a", "b"], NOMI = { c: "DO", d: "RE", e: "MI", f: "FA", g: "SOL", a: "LA", b: "SI" };
  const COLORE = { c: "#E21C48", d: "#F99D1C", e: "#FFF428", f: "#BED958", g: "#009C95", a: "#5E50A1", b: "#CF3E96" }, TESTO = { c: "#ffffff", d: "#3a2300", e: "#3a3500", f: "#22320a", g: "#ffffff", a: "#ffffff", b: "#ffffff" };
  const respira = () => new Promise(r => setTimeout(r, 0));
  const mescola = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

  let ospite = null;
  async function disegnaSVG(pdf, testo, x, y, w, h) {
    if (!ospite) { ospite = document.createElement("div"); ospite.style.cssText = "position:absolute;left:-9999px;top:-9999px"; document.body.appendChild(ospite); }
    const box = document.createElement("div"); box.innerHTML = testo; ospite.appendChild(box);
    const converti = typeof global.svg2pdf === "function" ? global.svg2pdf : global.svg2pdf.svg2pdf;
    await converti(box.querySelector("svg"), pdf, { x, y, width: w, height: h }); box.remove();
  }
  /* il contenuto di un <svg> rimesso, ruotato, al centro di (cx, cy) con lato l */
  function pezzo(svg, cx, cy, l, ang) {
    const d = document.createElement("div"); d.innerHTML = svg; const s = d.querySelector("svg"), v = (s.getAttribute("viewBox") || "0 0 100 100").split(/[\s,]+/).map(Number), k = l / Math.max(v[2], v[3]);
    return `<g transform="translate(${cx} ${cy}) rotate(${ang || 0}) scale(${k}) translate(${-(v[0] + v[2] / 2)} ${-(v[1] + v[3] / 2)})">${s.innerHTML}</g>`;
  }
  const nuovoPDF = () => new global.jspdf.jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });

  /* i posti sul foglio */
  function foglio(col, rig, lato) { const mx = (A4_W - col * lato) / 2, my = (A4_H - rig * lato) / 2; return { n: col * rig, lato, posto: i => [mx + (i % col) * lato, my + Math.floor(i / col) * lato], dietro: i => [mx + (col - 1 - i % col) * lato, my + Math.floor(i / col) * lato] }; }   // dietro = specchiato, per la stampa fronte-retro (lato lungo)
  function retroSVG(tondo, nome) {        // retro chiaro (poco inchiostro): cornice doppia e chiave di violino
    const forma = r => tondo ? `<circle cx="50" cy="50" r="${r}" fill="none" stroke="#94a3b8" stroke-width="1.1"/>` : `<rect x="${50 - r}" y="${50 - r}" width="${2 * r}" height="${2 * r}" rx="6" fill="none" stroke="#94a3b8" stroke-width="1.1"/>`;
    let righe = ""; for (let i = 0; i < 5; i++) righe += `<line x1="${tondo ? 14 : 12}" x2="${tondo ? 86 : 88}" y1="${39 + i * 5.5}" y2="${39 + i * 5.5}" stroke="#cbd5e1" stroke-width="0.8"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${forma(45)}${forma(42)}${righe}${pezzo(chiaveSVG(), 50, 50, 52, 0)}</svg>`;
  }
  let chiave = null;
  function chiaveSVG() {
    if (chiave) return chiave; const d = document.createElement("div"); d.style.cssText = "position:absolute;left:-9999px"; document.body.appendChild(d); const VF = global.Vex.Flow, r = new VF.Renderer(d, VF.Renderer.Backends.SVG); r.resize(200, 200);
    VF.Glyph.renderGlyph(r.getContext(), 80, 120, 40, "gClef"); const p = d.querySelector("path"), b = p.getBBox(); chiave = `<svg viewBox="${b.x} ${b.y} ${b.width} ${b.height}"><path d="${p.getAttribute("d")}" fill="#94a3b8"/></svg>`; d.remove(); return chiave;
  }
  async function retro(pdf, F, quante, tondo) { pdf.addPage(); const s = retroSVG(tondo); for (let i = 0; i < quante; i++) { const [x, y] = F.dietro(i); await disegnaSVG(pdf, s, x, y, F.lato, F.lato); } }

  /* ================= DOPPIO ================= */
  const FOGLI_D = { grandi: () => foglio(2, 3, 91), medie: () => foglio(3, 4, 65) };
  const quanteDoppio = n => n * n + n + 1;
  /* o: simboli ("segni", "note", "misto"), ordine (2, 3, 5, 7), chiavi, tagli, misura, colori, retro, legenda */
  async function pdfDoppio(o, file, avanza) {
    const U = global.Doppio, n = o.ordine, tot = quanteDoppio(n), S = U.simboliPerPartita(o.simboli, tot, { chiavi: o.chiavi, tagli: o.tagli }), M = U.costruisciMazzo(n), F = FOGLI_D[o.misura](), pdf = nuovoPDF();
    const col = s => o.colori ? s.colore : "#111827";
    for (let i = 0; i < tot; i++) {
      const q = i % F.n; if (i && q === 0) { if (o.retro) await retro(pdf, F, F.n, true); pdf.addPage(); }
      const geo = U.disposizione(i, M[i].length), [x, y] = F.posto(q);
      const g = M[i].map((id, k) => { const p = geo.posti[k]; return pezzo(U.simboloSVG(S[id].def, col(S[id]), 100), 50 + (p.x - .5) * 93, 50 + (p.y - .5) * 93, geo.misura * p.scala * 86, p.rotazione); }).join("");
      await disegnaSVG(pdf, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="48.6" fill="#ffffff" stroke="#64748b" stroke-width="0.5"/>${g}</svg>`, x, y, F.lato, F.lato);
      if (avanza && (i % 3 === 0)) { avanza(i / tot); await respira(); }
    }
    if (o.retro) await retro(pdf, F, (tot - 1) % F.n + 1, true);
    if (o.legenda) await legenda(pdf, S, col);
    pdf.save(file); return pdf;
  }
  async function legenda(pdf, S, col) {
    pdf.addPage(); const c = S.length > 31 ? 6 : 5, w = 184 / c, h = Math.min(34, 262 / Math.ceil(S.length / c)); pdf.setFont("helvetica", "bold"); pdf.setFontSize(15); pdf.setTextColor(INCHIOSTRO); pdf.text("Doppio: i simboli di questo mazzo", 13, 15);
    const L = S.slice().sort((a, b) => (a.famiglia || "").localeCompare(b.famiglia || "") || a.nome.localeCompare(b.nome));
    for (let i = 0; i < L.length; i++) {
      const x = 13 + (i % c) * w, y = 21 + Math.floor(i / c) * h, l = Math.min(h - 8, w - 6, 20); await disegnaSVG(pdf, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${pezzo(global.Doppio.simboloSVG(L[i].def, col(L[i]), 100), 50, 50, 92, 0)}</svg>`, x + (w - l) / 2, y, l, l);
      pdf.setFontSize(8); pdf.text(pdf.splitTextToSize(L[i].nome, w - 2).slice(0, 2), x + w / 2, y + l + 3, { align: "center" });
    }
  }

  /* ================= MEMORY ================= */
  const FOGLI_M = { grandi: () => foglio(3, 4, 64), piccole: () => foglio(4, 6, 46) };
  const STRUMENTI = [["violino", "Violino"], ["flauto", "Flauto"], ["tromba", "Tromba"], ["pianoforte", "Pianoforte"], ["violoncello", "Violoncello"], ["clarinetto", "Clarinetto"], ["trombone", "Trombone"], ["timpani", "Timpani"], ["arpa", "Arpa"], ["oboe", "Oboe"], ["corno", "Corno"], ["sassofono", "Sassofono"], ["contrabbasso", "Contrabbasso"], ["rullante", "Rullante"], ["fagotto", "Fagotto"], ["xilofono", "Xilofono"], ["piatti", "Piatti"], ["viola", "Viola"], ["glockenspiel", "Glockenspiel"], ["triangolo", "Triangolo"], ["tuba", "Tuba"]];
  const serie = (l, o, n) => { const out = []; let i = LETTERE.indexOf(l); for (let k = 0; k < n; k++) { out.push(LETTERE[i] + "/" + o); if (++i === 7) { i = 0; o++; } } return out; };
  const TASTI = { treble: serie("c", 4, 13), bass: serie("e", 2, 13) };      // le stesse note del gioco
  const posti = (cl, l) => TASTI[cl].filter(k => k[0] === l);
  /* elenco delle carte: a due a due formano le coppie. o: gioco ("note", "strumenti"), coppia, chiave, quante */
  function mazzoMemory(o) {
    const due = (L, k) => { const s = mescola(L); return [s[0], s[1 % s.length]][k]; };
    if (o.gioco === "strumenti") return STRUMENTI.slice(0, o.quante).flatMap(([id, n]) => [{ t: "foto", id }, o.coppia === "foto-foto" ? { t: "foto", id } : { t: "scritta", n }]);
    const giri = o.quante > 7 ? 2 : 1, out = [];
    LETTERE.forEach(l => {
      const cl = o.chiave === "entrambe" ? ["treble", "bass"] : [o.chiave], tutte = mescola(cl.flatMap(c => posti(c, l).map(k => [c, k])));
      const T = mescola(posti("treble", l)), B = mescola(posti("bass", l));
      for (let g = 0; g < giri; g++) {
        if (o.coppia === "due-chiavi") { out.push({ g, t: "nota", c: "treble", k: T[g % T.length], tag: 1 }, { g, t: "nota", c: "bass", k: B[g % B.length], tag: 1 }); continue; }
        const [c, k] = tutte[g % tutte.length], a = { g, t: "nota", c, k, tag: cl.length > 1 }; out.push(a, o.coppia === "nota-nota" ? a : { g, t: "nome", l });
      }
    });
    return out.sort((a, b) => a.g - b.g);
  }
  const PENTA = {};
  function pentagramma(clef, key) {       // come nel gioco: chiave e una semibreve
    if (PENTA[clef + key]) return PENTA[clef + key]; const d = document.createElement("div"); d.style.cssText = "position:absolute;left:-9999px"; document.body.appendChild(d);
    const VF = global.Vex.Flow, r = new VF.Renderer(d, VF.Renderer.Backends.SVG); r.resize(124, 160); const c = r.getContext(), st = new VF.Stave(0, 20, 100); st.addClef(clef); st.setContext(c).draw(); VF.Formatter.FormatAndDraw(c, st, [new VF.StaveNote({ clef, keys: [key], duration: "w" })]);
    const s = d.querySelector("svg"), b = s.getBBox(); const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${b.x + b.width / 2 - 58} ${b.y + b.height / 2 - 60} 116 120">${s.innerHTML}</svg>`; d.remove(); return PENTA[clef + key] = out;
  }
  const FOTO = {};
  async function foto(id) {               // webp → jpeg, che il PDF sa contenere
    if (FOTO[id]) return FOTO[id]; const im = new Image(); im.src = `media/strumenti/immagini/${id}.webp`; await im.decode();
    const k = Math.min(1, 700 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement("canvas"); c.width = im.naturalWidth * k; c.height = im.naturalHeight * k; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
    return FOTO[id] = { d: c.toDataURL("image/jpeg", .88), w: c.width, h: c.height };
  }
  async function cartaMemory(pdf, c, x, y, L, o) {
    const m = L * .025, l = L - 2 * m, testo = (t, col, pt, yy) => { pdf.setFont("helvetica", "bold"); pdf.setTextColor(col); pdf.setFontSize(pt); while (pdf.getTextWidth(t) > l * .86) pdf.setFontSize(--pt); pdf.text(t, x + L / 2, yy === undefined ? y + L / 2 + pt * .125 : yy, { align: "center" }); };
    pdf.setLineWidth(.25); pdf.setDrawColor("#64748b"); const pieno = c.t === "nome" && o.colori; pdf.setFillColor(pieno ? COLORE[c.l] : "#ffffff"); pdf.roundedRect(x + m, y + m, l, l, L * .06, L * .06, "FD");
    if (c.t === "nome") testo(NOMI[c.l], pieno ? TESTO[c.l] : INCHIOSTRO, L * .95);
    else if (c.t === "scritta") testo(c.n, INCHIOSTRO, L * .36);
    else if (c.t === "foto") { const f = await foto(c.id), k = Math.min(l * .88 / f.w, l * .88 / f.h); pdf.addImage(f.d, "JPEG", x + (L - f.w * k) / 2, y + (L - f.h * k) / 2, f.w * k, f.h * k, c.id, "FAST"); }
    else { const h = L * .92, w = h * 116 / 120; await disegnaSVG(pdf, pentagramma(c.c, c.k), x + (L - w) / 2, y + (L - h) / 2 - (c.tag ? L * .03 : 0), w, h); if (c.tag) testo(c.c === "treble" ? "chiave di violino" : "chiave di basso", "#64748b", L * .13, y + L - m - L * .045); }
  }
  async function pdfMemory(o, file, avanza) {
    const M = mazzoMemory(o), F = FOGLI_M[o.misura](), pdf = nuovoPDF();
    for (let i = 0; i < M.length; i++) {
      const q = i % F.n; if (i && q === 0) { if (o.retro) await retro(pdf, F, F.n, false); pdf.addPage(); }
      const [x, y] = F.posto(q); await cartaMemory(pdf, M[i], x, y, F.lato, o); if (avanza && i % 4 === 0) { avanza(i / M.length); await respira(); }
    }
    if (o.retro) await retro(pdf, F, (M.length - 1) % F.n + 1, false); pdf.save(file); return pdf;
  }
  global.CarteGiochi = { pdfDoppio, pdfMemory, mazzoMemory, quanteDoppio, perFoglio: (g, m) => (g === "doppio" ? FOGLI_D : FOGLI_M)[m]().n, STRUMENTI };
})(window);

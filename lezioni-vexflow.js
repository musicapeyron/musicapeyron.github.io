/* lezioni-vexflow.js — la musica di tutte le lezioni interattive, disegnata con VexFlow (vexflow.js va caricato prima).
   Sorgente: _sviluppo/lezioni/vexflow-palco.js: dopo una modifica si ricopia qui (lo fa costruisci.py) e si cambia il ?v= in tutte le pagine
   (note-sul-pentagramma e alterazioni a mano; le altre si rigenerano con costruisci.py). */
/* ================= VexFlow nel palco =================
   La musica scritta (chiavi, tempo, note, pause, punti, travature, legature, alterazioni, tagli) la disegna VexFlow.
   Le righe del pentagramma restano nostre (svgRigo), così si possono illuminare e toccare come prima:
   VexFlow disegna un pentagramma con le righe invisibili, esattamente sopra le nostre.
   Uso: nel markup del palco si mette vfRigo({...}) o vfFigura({...}); dopo svg() (o dopo un innerHTML)
   vfRiempi() li disegna davvero. Ogni nota diventa un gruppo <g class="ev nota c-sol" data-i="0">,
   i punti di valore hanno la classe .punto (con data-i = 0, 1). */
const VF = Vex.Flow;
const VFSPEC = {};
let VFN = 0;
const LETTERA = { do: "c", re: "d", mi: "e", fa: "f", sol: "g", la: "a", si: "b" };
/* i nomi delle chiavi in VexFlow (quelle di do e le altre servono alla lezione sulle voci) */
const CHIAVE_VF = { violino: "treble", basso: "bass", contralto: "alto", tenore: "tenor", soprano: "soprano", mezzosoprano: "mezzo-soprano", baritono: "baritone-f" };
/* chiave VexFlow di una posizione (0 = 1ª riga) in chiave di violino o di basso */
function vfKey(p, chiave = "violino") { const n = nota(chiave, p); return LETTERA[n.nome] + "/" + Math.floor(n.d / 7); }

function vfRigo(spec) { const id = "vf" + (++VFN); VFSPEC[id] = Object.assign({ tipo: "rigo" }, spec); return `<g class="vf-slot" id="${id}"></g>`; }
function vfFigura(spec) { const id = "vf" + (++VFN); VFSPEC[id] = Object.assign({ tipo: "fig" }, spec); return `<g class="vf-slot" id="${id}"></g>`; }
function vfRiempi(radice = PALCO) {
  radice.querySelectorAll(".vf-slot:not([data-fatto])").forEach(g => {
    g.dataset.fatto = 1; const s = VFSPEC[g.id]; if (!s) return;
    if (s.tipo === "nota" || s.tipo === "chiave" || s.tipo === "tempo") vfSingolo(g, s); else vfDisegna(g, s);
  });
}

/* una nota VexFlow da un evento { fig, punti, pausa, p, acc } */
function vfNota(e, chiave) {
  const pausa = !!e.pausa;
  const key = pausa ? (e.fig === "w" ? "d/5" : "b/4") : vfKey(e.p === undefined ? 2 : e.p, chiave);
  // accordi: e.pp = altre posizioni sopra p, ciascuna un numero o [posizione, alterazione]
  const altre = pausa ? [] : (e.pp || []).map(x => Array.isArray(x) ? x : [x, ""]);
  const opz = { keys: [key, ...altre.map(([q]) => vfKey(q, chiave))], duration: e.fig + (pausa ? "r" : ""), clef: CHIAVE_VF[chiave] || "treble" };
  if (pausa && opz.clef !== "treble") opz.clef = "treble";
  if (!pausa) { opz.auto_stem = false; opz.stem_direction = (e.p === undefined ? 2 : e.p) >= 4 ? -1 : 1; }
  if (e.gambo) opz.stem_direction = e.gambo;
  const n = new VF.StaveNote(opz);
  if (e.acc) n.addModifier(new VF.Accidental(e.acc), 0);
  for (let i = 0; i < (e.punti || 0); i++) VF.Dot.buildAndAttach([n], { all: true });
  altre.forEach(([, a], i) => { if (a) n.addModifier(new VF.Accidental(a), i + 1); });
  // articolazioni: a. staccato, a- tenuto, a> accento (dalla parte della testa), a@a corona (sopra)
  (e.art || []).forEach(a => n.addModifier(new VF.Articulation(a).setPosition(a === "a@a" || opz.stem_direction === -1 ? VF.Modifier.Position.ABOVE : VF.Modifier.Position.BELOW), 0));
  if (e.accento) n.addModifier(new VF.Articulation("a>").setPosition(VF.Modifier.Position.ABOVE), 0);
  return n;
}
function centroNota(n) { return (n.getNoteHeadBeginX() + n.getNoteHeadEndX()) / 2; }

function vfDisegna(g, spec) {
  const k = spec.k || K;
  const div = document.createElement("div"); div.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden";
  document.body.appendChild(div);
  const ren = new VF.Renderer(div, VF.Renderer.Backends.SVG); ren.resize(2000, 400);
  const ctx = ren.getContext();
  const larg = spec.tipo === "fig" ? 120 : (spec.x1 - spec.x0) / k;
  const st = new VF.Stave(0, 0, larg, { space_above_staff_ln: 4 });
  st.setConfigForLines([0, 1, 2, 3, 4].map(() => ({ visible: false })));
  st.setBegBarType(VF.Barline.type.NONE); st.setEndBarType(VF.Barline.type.NONE);
  const chiave = spec.chiave === undefined ? (spec.tipo === "fig" ? null : "violino") : spec.chiave;
  if (chiave) st.addClef(CHIAVE_VF[chiave] || "treble");
  if (spec.armatura) st.addKeySignature(spec.armatura);
  if (spec.tempo) st.addTimeSignature(spec.tempo);
  st.setContext(ctx).draw();
  const eventi = spec.tipo === "fig" ? [Object.assign({ p: spec.pausa ? undefined : 2 }, spec, { cls: "" })] : (spec.ev || []);
  const note = eventi.map(e => vfNota(e, chiave || "violino"));
  const out = { note: [] };
  if (note.length) {
    const travi = [];
    eventi.forEach((e, i) => { if (e.trave && note[i + 1] && (i === 0 || !eventi[i - 1].trave)) { let j = i; while (eventi[j].trave && note[j + 1]) j++; travi.push(new VF.Beam(note.slice(i, j + 1), true)); } });   // true: tutto il gruppo con i gambi dalla stessa parte
    // gruppi irregolari: grp = { n: quante note, di: al posto di quante, q: quanti segni nel gruppo (di base n) }; il numero sta sopra
    const gruppi = [];
    eventi.forEach((e, i) => { if (!e.grp) return; const q = e.grp.q || e.grp.n, dentro = eventi.slice(i, i + q);
      const conTrave = dentro.slice(0, -1).every(x => x.trave);
      gruppi.push(new VF.Tuplet(note.slice(i, i + q), { num_notes: e.grp.n, notes_occupied: e.grp.di, ratioed: false, location: 1, bracketed: !conTrave, y_offset: conTrave ? 9 : 4 })); });
    const voce = new VF.Voice({ num_beats: 4, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT); voce.addTickables(note);
    new VF.Formatter().joinVoices([voce]).format([voce], Math.max(40, larg - st.getNoteStartX() - 20));
    note.forEach(n => n.setStave(st));
    // posizioni volute (in coordinate del palco): ogni nota si sposta perché il centro della testa cada lì
    const tx = spec.tipo === "fig" ? 0 : spec.x0;
    if (spec.xs) note.forEach((n, i) => { if (spec.xs[i] === undefined) return; const voluto = (spec.xs[i] - tx) / k, tc = n.getTickContext(); tc.setX(tc.getX() + voluto - centroNota(n)); });
    voce.draw(ctx, st);
    travi.forEach(b => b.setContext(ctx).draw());
    gruppi.forEach(b => { ctx.openGroup("gruppo-irr", null); b.setContext(ctx).draw(); ctx.closeGroup(); });
    eventi.forEach((e, i) => { if (e.lega && note[i + 1]) new VF.StaveTie({ first_note: note[i], last_note: note[i + 1], first_indices: [0], last_indices: [0] }).setContext(ctx).draw(); });
    // legature di portamento: mezzaluna sotto le teste (la Curve di VexFlow fra note vicine viene storta)
    (spec.curve || []).forEach(([a, b]) => {
      const xa = centroNota(note[a]) + 2, xb = centroNota(note[b]) - 2, ya = note[a].getYs()[0] + 8, yb = note[b].getYs()[0] + 8;
      const giu = Math.max(ya, yb) + 5 + (xb - xa) * 0.12, xm = (xa + xb) / 2;
      ctx.openGroup("curve", null);
      ctx.beginPath(); ctx.moveTo(xa, ya); ctx.quadraticCurveTo(xm, giu, xb, yb); ctx.quadraticCurveTo(xm, giu + 3.2, xa, ya); ctx.closePath(); ctx.fill();
      ctx.closeGroup();
    });
    note.forEach((n, i) => out.note.push({ x: centroNota(n), id: n.getAttribute("id") }));
  }
  // si sposta il disegno nel palco
  const svgVF = div.querySelector("svg");
  let tx, ty;
  if (spec.tipo === "fig") {
    const yRif = spec.pausa ? 60 : 60;          // riga centrale del pentagramma invisibile
    tx = spec.x - k * out.note[0].x; ty = spec.y - k * yRif;
  } else { tx = spec.x0; ty = spec.yb - 80 * k; }
  // il gruppo esterno porta posizione e grandezza; quello interno (.vfr) si può far «saltare» senza spostare niente
  const fuori = document.createElementNS("http://www.w3.org/2000/svg", "g");
  fuori.setAttribute("transform", `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k})`);
  const dentro = document.createElementNS("http://www.w3.org/2000/svg", "g");
  dentro.setAttribute("class", "vfr" + (spec.cls ? " " + spec.cls : ""));
  while (svgVF.firstChild) dentro.appendChild(svgVF.firstChild);
  fuori.appendChild(dentro); g.appendChild(fuori); div.remove();
  // classi nostre: chiave, tempo, note (con il colore del nome), punti
  const ch = dentro.querySelector(".vf-clef"); if (ch) ch.classList.add("chiave-vf");
  const tm = dentro.querySelector(".vf-timesignature"); if (tm) { tm.classList.add("tempo-vf"); const p = tm.querySelectorAll("path"); if (p[0]) p[0].classList.add("cifra-su"); if (p[1]) p[1].classList.add("cifra-giu"); }
  out.note.forEach((o, i) => {
    const e = eventi[i], el = dentro.querySelector("#vf-" + o.id); if (!el) return;
    el.classList.add("ev"); el.dataset.i = (spec.i0 || 0) + i;
    if (!e.pausa && spec.tipo !== "fig") { const nm = nota(chiave || "violino", e.p === undefined ? 2 : e.p).nome; el.classList.add("nota", "c-" + nm); el.dataset.p = e.p === undefined ? 2 : e.p; }
    else el.classList.add("pausa");
    if (e.cls) e.cls.split(" ").forEach(c => c && el.classList.add(c));
    if (e.data) Object.entries(e.data).forEach(([kk, v]) => el.dataset[kk] = v);
    // i punti di valore: i tracciati piccoli e tondi dopo la testa
    const testa = el.querySelector(".vf-notehead") || el;
    [...testa.querySelectorAll("path")].filter(pa => { const b = pa.getBBox(); return b.width < 6 && b.height < 6; })
      .forEach((pa, j) => { pa.classList.add("punto"); pa.dataset.i = j; if (e.puntoCls) e.puntoCls.split(" ").forEach(c => pa.classList.add(c)); });
    // accenti e alterazioni: non prendono il colore della nota
    if (e.accento || e.acc || e.art || e.pp) [...testa.querySelectorAll("path")].filter(pa => !pa.classList.contains("punto")).slice(1 + (e.pp ? e.pp.length : 0)).forEach(pa => pa.classList.add("glifo-alt"));
    // puntini dello staccato: neri, e non sono punti di valore
    if (e.art) { const h = testa.querySelector("path"), hb = h && h.getBBox(); if (hb) el.querySelectorAll(".punto").forEach(pa => { const b = pa.getBBox(); if (b.x < hb.x + hb.width) pa.setAttribute("class", "glifo-alt"); }); }
    // accordi: ogni testa ha il colore della sua nota
    if (e.pp) { const nn = [e.p, ...e.pp.map(x => Array.isArray(x) ? x[0] : x)]; el.classList.add("accordo"); el.querySelectorAll(".vf-notehead").forEach((h, j) => { if (nn[j] !== undefined) h.classList.add("t-" + nota(chiave || "violino", nn[j]).nome); });
      el.querySelectorAll("path").forEach(pa => { if (pa.closest(".vf-stem, .vf-flag")) return; const b = pa.getBBox(); pa.classList.toggle("glifo-alt", b.height > 14); }); }
    o.x = tx + k * o.x;
  });
  dentro.querySelectorAll(".vf-stavetie").forEach(x => x.classList.add("legatura-vf"));
  dentro.querySelectorAll(".vf-curve").forEach(x => x.classList.add("legatura-vf", "portamento-vf"));
  spec.out = out;
  g.dispatchEvent(new CustomEvent("vf-pronto", { detail: out }));
}

/* ================= un solo elemento disegnato da VexFlow: una nota, una chiave, un'indicazione di tempo =================
   Per le lezioni dove ogni nota è un oggetto a sé (si tocca, si accende, compare, ha il suo nome):
   il contenitore resta della pagina (<g class="nota c-sol" data-p data-x> con l'area da toccare e i tagli),
   VexFlow disegna solo testa, gambo e alterazione. I tagli li disegna la pagina (si possono animare).
   spec: { tipo: "nota", x, p, yb, chiave, forma, gambo, acc } · { tipo: "chiave", x, yb, chiave } · { tipo: "tempo", x, yb, su, giu } */
function vfSlot(spec) { const id = "vf" + (++VFN); VFSPEC[id] = spec; return `<g class="vf-slot" id="${id}"></g>`; }
const DUR_FORMA = { nera: "q", bianca: "h", tonda: "w" };
function vfSingolo(g, spec) {
  const k = spec.k || K;
  const div = document.createElement("div"); div.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden";
  document.body.appendChild(div);
  const ren = new VF.Renderer(div, VF.Renderer.Backends.SVG); ren.resize(400, 300);
  const ctx = ren.getContext();
  const st = new VF.Stave(0, 0, 300, { space_above_staff_ln: 4 });
  st.setConfigForLines([0, 1, 2, 3, 4].map(() => ({ visible: false })));
  st.setBegBarType(VF.Barline.type.NONE); st.setEndBarType(VF.Barline.type.NONE);
  const chiave = CHIAVE_VF[spec.chiave] || "treble";
  if (spec.tipo === "chiave") st.addClef(chiave);
  if (spec.tipo === "tempo") st.addTimeSignature(spec.su + "/" + spec.giu);
  st.setContext(ctx).draw();
  let xRif = 0;                                   // il punto del disegno (in unità VexFlow) che va messo in spec.x
  if (spec.tipo === "nota") {
    const p = spec.p, opz = { keys: [vfKey(p, CHIAVE_VF[spec.chiave] ? spec.chiave : "violino")], duration: DUR_FORMA[spec.forma || "nera"], clef: chiave, auto_stem: false };
    opz.stem_direction = spec.gambo === undefined ? (p >= 4 ? -1 : 1) : (spec.gambo || 1);
    const n = new VF.StaveNote(opz);
    if (spec.acc) n.addModifier(new VF.Accidental(spec.acc), 0);
    const voce = new VF.Voice({ num_beats: 4, beat_value: 4 }).setMode(VF.Voice.Mode.SOFT); voce.addTickables([n]);
    new VF.Formatter().joinVoices([voce]).format([voce], 200);
    n.setStave(st); voce.draw(ctx, st); xRif = centroNota(n);
    const el = div.querySelector("#vf-" + n.getAttribute("id"));
    // i tagli di VexFlow si tolgono (li disegna la pagina); l'alterazione prende la sua classe
    [...el.children].filter(c => c.tagName === "path").forEach(c => c.remove());
    el.querySelectorAll(".vf-notehead path").forEach(pa => { const b = pa.getBBox(); if (b.height > 16) pa.classList.add("glifo-alt"); });
    if (spec.gambo === 0) el.querySelectorAll(".vf-stem").forEach(s => s.remove());
  }
  const grp = div.querySelector(spec.tipo === "chiave" ? ".vf-clef" : spec.tipo === "tempo" ? ".vf-timesignature" : ".vf-stavenote");
  if (spec.tipo !== "nota") xRif = grp.getBBox().x;  // chiave e tempo: si allinea il bordo sinistro
  grp.querySelectorAll("path").forEach((pa, i) => {
    if (spec.tipo === "chiave") pa.classList.add("glifo");
    if (spec.tipo === "tempo") pa.classList.add("glifo", "cifra", i === 0 ? "su" : "giu");
  });
  const fuori = document.createElementNS("http://www.w3.org/2000/svg", "g");
  fuori.setAttribute("transform", `translate(${(spec.x - k * xRif).toFixed(2)} ${(spec.yb - 80 * k).toFixed(2)}) scale(${k})`);
  const dentro = document.createElementNS("http://www.w3.org/2000/svg", "g");
  dentro.setAttribute("class", "vfr vf-" + spec.tipo);
  dentro.appendChild(grp); fuori.appendChild(dentro); g.appendChild(fuori); div.remove();
}

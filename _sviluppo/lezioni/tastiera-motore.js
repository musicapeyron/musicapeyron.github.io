/* ================= alterazioni: nomi, simboli, tastiera (copiato da alterazioni.html) ================= */
const ALT = { "": 0, "#": 1, "b": -1, "n": 0, "##": 2, "bb": -2 };
const ALT_NOME = { "": "", "#": "diesis", "b": "bemolle", "n": "bequadro", "##": "doppio diesis", "bb": "doppio bemolle" };
const ALT_LARGO = { "#": 10.08, "b": 9.13, "n": 6.8, "##": 10, "bb": 16.62 };
const NERI = new Set([1, 3, 6, 8, 10]);
const NATURALE = { 0: "do", 2: "re", 4: "mi", 5: "fa", 7: "sol", 9: "la", 11: "si" };
const GRADO = { do: 0, re: 1, mi: 2, fa: 3, sol: 4, la: 5, si: 6 };
const SEMI_N = { do: 0, re: 2, mi: 4, fa: 5, sol: 7, la: 9, si: 11 };
/* simbolo dentro un testo (HTML) */
function A(a, h = "1.15em") {
  const w = ALT_LARGO[a];
  return `<svg class="mini-alt" viewBox="-1 -19 ${w + 2} 30" style="height:${h};width:calc(${h} * ${((w + 2) / 30).toFixed(3)})" aria-label="${ALT_NOME[a]}"><path d="${GLIFI.alt[a]}"/></svg>`;
}
/* nome in un testo: «DO♯» con il simbolo vero */
function NA(nome, a = "", maiuscolo = true) { const n = maiuscolo ? MAIU(nome) : nome; return a ? `<span style="white-space:nowrap">${n}${A(a)}</span>` : n; }
/* midi di una nota scritta (nome + alterazione, ottava 4 = quella del do centrale) */
function midiDi(nome, ott, a = "") { return 12 * (ott + 1) + SEMI_N[nome] + ALT[a]; }
/* posizione sul pentagramma in chiave di violino (0 = 1ª riga) */
function posDi(nome, ott) { return ott * 7 + GRADO[nome] - 30; }
/* i due nomi di un tasto */
function nomiTasto(m) {
  const k = ((m % 12) + 12) % 12, ott = Math.floor(m / 12) - 1;
  if (!NERI.has(k)) return [{ nome: NATURALE[k], a: "", ott }];
  return [{ nome: NATURALE[k - 1], a: "#", ott }, { nome: NATURALE[k + 1], a: "b", ott }];
}
function nomeTastoHTML(m) { return nomiTasto(m).map(n => `<b style="color:${coloreTesto(n.nome)}">${NA(n.nome, n.a)}</b>`).join(" <span class=\"piccolo\">=</span> "); }

/* nota con alterazione sul pentagramma */
function svgNotaA(r, x, p, a, o = {}) { return svgNota(r, x, p, Object.assign({}, o, { acc: a || undefined })); }   // l'alterazione la mette VexFlow
const LARGO_LETTERA = { D: .74, O: .8, R: .67, E: .6, M: .92, I: .3, F: .57, A: .74, S: .64, L: .55 };   // larghezza delle lettere (Manrope 800), per mettere il segno subito dopo il nome
// versione semplice e affidabile: tutto il nome come testo + il simbolo disegnato subito dopo
function svgEtichetta(x, y, nome, a, cls = "", attr = "", px = 25) {
  const k = px / 25, wt = [...MAIU(nome)].reduce((s, c) => s + (LARGO_LETTERA[c] || .66), 0) * px, wa = a ? ALT_LARGO[a] * 1.5 * k + 3 : 0, x0 = x - (wt + wa) / 2;
  let s = `<g class="etichetta-n ${cls}"${attr}><text class="nome c-${nome}" x="${x0}" y="${y}" style="text-anchor:start;font-size:${px}px">${MAIU(nome)}</text>`;
  if (a) s += `<path class="glifo-alt c-${nome}" d="${GLIFI.alt[a]}" transform="translate(${x0 + wt + 3} ${y - px * 0.36}) scale(${1.5 * k})"/>`;
  return s + "</g>";
}

/* ---------- la tastiera ---------- */
function Tastiera(x0, y0, w, h, da, a) {
  const bianchi = []; for (let m = da; m <= a; m++) if (!NERI.has(m % 12)) bianchi.push(m);
  const kw = w / bianchi.length, kb = kw * 0.6, hb = h * 0.62;
  const T = { x0, y0, w, h, da, a, kw, kb, hb, bianchi, cx: {} };
  bianchi.forEach((m, i) => T.cx[m] = x0 + i * kw + kw / 2);
  for (let m = da; m <= a; m++) if (NERI.has(m % 12)) T.cx[m] = (T.cx[m - 1] + T.cx[m + 1]) / 2;
  return T;
}
function svgTastiera(T, o = {}) {
  let s = `<g class="tastiera">`;
  T.bianchi.forEach((m, i) => {
    const nm = NATURALE[m % 12];
    s += `<rect class="tasto bianco" data-m="${m}" x="${T.x0 + i * T.kw + 1.5}" y="${T.y0}" width="${T.kw - 3}" height="${T.h}" rx="7" style="--luce:${pastello(coloreTesto(nm))}"/>`;
    s += `<rect class="striscia c-${nm}" data-m="${m}" x="${T.x0 + i * T.kw + 8}" y="${T.y0 + T.h - 12}" width="${T.kw - 16}" height="6" rx="3"/>`;
    if (o.nomi !== false) s += `<text class="nome-tasto c-${nm}" data-m="${m}" x="${T.cx[m]}" y="${T.y0 + T.h - 24}" style="font-size:${Math.min(24, T.kw * 0.36)}px">${MAIU(nm)}</text>`;
  });
  for (let m = T.da; m <= T.a; m++) if (NERI.has(m % 12)) s += `<rect class="tasto nero" data-m="${m}" x="${T.cx[m] - T.kb / 2}" y="${T.y0}" width="${T.kb}" height="${T.hb}" rx="5"/>`;
  // nomi dei tasti neri (due nomi), nascosti finché non servono
  for (let m = T.da; m <= T.a; m++) if (NERI.has(m % 12)) {
    const [d, b] = nomiTasto(m), px = Math.min(18, T.kw * 0.27);
    s += `<g class="nomi-neri vela nascosto" data-m="${m}">` + svgEtichetta(T.cx[m], T.y0 - 36, d.nome, "#", "", "", px) + svgEtichetta(T.cx[m], T.y0 - 12, b.nome, "b", "", "", px) + `</g>`;
  }
  return s + `<g class="archi"></g></g>`;
}
const tasto = m => q1(`.tasto[data-m="${m}"]`);
/* sicurezza (fotosensibilità): il tasto premuto prende un colore chiaro, mescolato col bianco */
function pastello(c, k = 0.5) {
  const h = (c || "").trim(); if (!/^#[0-9a-f]{6}$/i.test(h)) return c;
  const v = [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), w = [241, 245, 249];
  return "#" + v.map((x, i) => Math.round(x * k + w[i] * (1 - k)).toString(16).padStart(2, "0")).join("");
}
function premi(m, on = true, colore) {
  const t = tasto(m); if (!t) return;
  if (colore) t.style.setProperty("--luce", pastello(colore));
  t.classList.toggle("premuto", on);
  if (!t.classList.contains("nero")) { const n = q1(`.nome-tasto[data-m="${m}"]`); if (n) n.classList.toggle("premuto", on); }
}
function lascia() { qa(".tasto.premuto, .nome-tasto.premuto").forEach(t => t.classList.remove("premuto")); }
function colpo(m, ms = 380) { premi(m, true); dopo(ms, () => premi(m, false)); }
function arco(T, m1, m2, testo, cls = "", alto = 0) {
  const x1 = T.cx[m1], x2 = T.cx[m2], y = T.y0 - 6, hh = 30 + Math.abs(x2 - x1) * 0.18 + alto;
  q1(".archi").insertAdjacentHTML("beforeend", `<g class="arco ${cls}"><path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y - hh * 2} ${x2} ${y}"/>` +
    `<text x="${(x1 + x2) / 2}" y="${y - hh - 10}">${testo}</text></g>`);
}
function togliArchi() { const g = q1(".archi"); if (g) g.innerHTML = ""; }
/* collega ogni tasto: si sente, si illumina, dice il suo nome */
function tastiInterattivi(fn) {
  qa(".tasto").forEach(t => t.addEventListener("pointerdown", e => { e.preventDefault(); fn(+t.dataset.m); }));
}


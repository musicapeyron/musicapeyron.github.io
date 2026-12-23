/* ================= scale: gradi, schemi, disegno e ascolto (usato da scala-maggiore-e-minore, tonalità, triade, gradi) ================= */
const ROM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const MAGG = [2, 2, 1, 2, 2, 2, 1], MIN = [2, 1, 2, 2, 1, 2, 2], ARM = [2, 1, 2, 2, 1, 3, 1], SCH_MEL = [2, 1, 2, 2, 2, 2, 1];
const NOTA = (nome, ott, a = "") => ({ nome, ott, a, p: posDi(nome, ott), m: midiDi(nome, ott, a) });
const TS = d => d === 1 ? "S" : d === 2 ? "T" : d === 3 ? "T+S" : d === 0 ? "0" : d;
/* gli 8 gradi dalla tonica, senza alterazioni (tranne quella della tonica) */
function gradi(nome, ott, a = "") { const i = NOMI.indexOf(nome); return Array.from({ length: 8 }, (_, k) => { const n = NOMI[(i + k) % 7]; return NOTA(n, ott + Math.floor((i + k) / 7), k % 7 === 0 ? a : ""); }); }
/* mette le alterazioni che servono per ottenere lo schema */
function conSchema(L, sch) { let m = L[0].m; return L.map((n, k) => { if (k) m += sch[k - 1]; const d = m - midiDi(n.nome, n.ott); return NOTA(n.nome, n.ott, { 0: "", 1: "#", "-1": "b", 2: "##", "-2": "bb" }[d]); }); }
const daGradi = (nome, ott, a, sch) => conSchema(gradi(nome, ott, a), sch);
const nomeS = n => `<b style="color:${coloreTesto(n.nome)}">${NA(n.nome, n.a)}</b>`;

/* la scala sul pentagramma: note, nomi, gradi (numeri romani) e distanze T / S fra una nota e l'altra.
   o: armatura (sigla VexFlow: le alterazioni non si scrivono più davanti alle note) · distanze · schema (per colorare giusto/sbagliato) · gradi · yb */
function scenaScala(L, o = {}) {
  const bassa = L.some(n => n.p < -2), r = R(25, 980, o.yb || (bassa ? 177 : 190), "violino"), yN = o.yb ? o.yb + 82 : bassa ? 280 : 272, x0 = o.armatura ? 222 : 185, dx = (935 - x0) / (L.length - 1), X = i => x0 + i * dx;
  let s = svgRigo(r) + vfRigo({ x0: r.x0, x1: r.x1, yb: r.yb, chiave: "violino", armatura: o.armatura, ev: [] });
  L.forEach((n, i) => {
    const est = o.semitoni && ((i && L[i].m - L[i - 1].m === 1) || (L[i + 1] && L[i + 1].m - L[i].m === 1));
    s += `<g class="nn vela" data-i="${i}" data-m="${n.m}" style="cursor:pointer"><rect class="colpo" x="${X(i) - dx / 2 + 2}" y="40" width="${dx - 4}" height="${yN - 20}"/>` + svgNotaA(r, X(i), n.p, o.armatura ? "" : n.a, {}) + svgEtichetta(X(i), yN, n.nome, n.a, "", "", 24) +
      (o.gradi !== false ? `<text class="grado${est ? " s" : ""}" x="${X(i)}" y="${yN + 118}">${ROM[i] || ""}</text>` : "") + `</g>`;
  });
  if (o.distanze !== false) for (let i = 0; i < L.length - 1; i++) {
    const d = Math.abs(L[i + 1].m - L[i].m), ok = !o.schema || o.schema[i] === d, xm = (X(i) + X(i + 1)) / 2, y = yN + 26;
    s += `<g class="dist vela ${d === 1 ? "se" : d === 2 ? "to" : "al"}${ok ? "" : " err"}" data-i="${i}"><path d="M${X(i) + 10} ${y} Q${xm} ${y + 34} ${X(i + 1) - 10} ${y}"/><circle cx="${xm}" cy="${y + 30}" r="19"/><text x="${xm}" y="${y + 38}"${d === 3 ? ' style="font-size:15px"' : ""}>${TS(d)}</text></g>`;
  }
  s += o.extra || "";
  q1(".scena").innerHTML = s; vfRiempi();
  qa(".nn").forEach(g => g.addEventListener("click", () => { if (o.tocca) o.tocca(+g.dataset.i, g); else { suona(+g.dataset.m, 0, 1); salta(g.querySelector(".vfr")); cart(nomeS(L[+g.dataset.i]) + (o.gradi !== false && ROM[+g.dataset.i] ? ` <span class="piccolo">· ${ROM[+g.dataset.i]} grado</span>` : ""), false); } }));
  return L;
}
/* fa sentire la scala (e, se giu, anche in discesa) */
function suonaScala(L, o = {}) {
  if (!o.insieme) fermaTutto(); const ms = o.ms || 480, da = o.da || 100, N = o.giu ? [...L.keys(), ...[...L.keys()].reverse().slice(1)] : [...L.keys()];
  N.forEach((i, k) => { suona(L[i].m, (da + k * ms) / 1000, ms / 1000 * (k === N.length - 1 ? 2.2 : 1.15)); dopo(da + k * ms, () => { const g = q1(`.nn[data-i="${i}"] .vfr`); if (g) salta(g); if (o.passo) o.passo(i, k); }); });
  return da + N.length * ms;
}
const DO_M = daGradi("do", 4, "", MAGG);
function suonaSenza(L, da = 0, ms = 420) { L.forEach((n, k) => suona(n.m, (da + k * ms) / 1000, ms / 1000 * (k === L.length - 1 ? 2.2 : 1.15))); return da + L.length * ms; }

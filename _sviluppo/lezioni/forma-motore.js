/* ================= pentagrammi piccoli (più battute in una riga), usati da segni-di-ripetizione e frase-e-forma ================= */
const PIC = 0.52;                                     // scala
/* nel palco serve <g class="sN" transform="translate(12 Y) scale(PIC)">; qui dentro si lavora in coordinate grandi (0-1880) */
const gruppoPic = (cls, y) => `<g class="${cls}" transform="translate(12 ${y}) scale(${PIC})"></g>`;
const scenaPic = (P, dove, ev, o = {}) => scena(P, typeof ev === "string" ? MEL(ev) : ev, Object.assign({ dove: "." + dove, r: R(10, 1870, 200, "violino"), x0: 200, x1: 1862, tempo: "4/4", m: 4, file: [] }, o));

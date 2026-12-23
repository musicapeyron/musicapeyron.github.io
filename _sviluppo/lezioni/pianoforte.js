/* ================= un pianoforte vero (Salamander, CC BY 3.0) al posto del suono sintetico =================
   I file sono nel sito e si caricano all'apertura; finché non sono pronti suona la voce sintetica di prima. */
const PIANO = [["A2", 45], ["C3", 48], ["Ds3", 51], ["Fs3", 54], ["A3", 57], ["C4", 60], ["Ds4", 63], ["Fs4", 66], ["A4", 69], ["C5", 72], ["Ds5", 75], ["Fs5", 78], ["A5", 81]].slice(4)
  .map(([n, m]) => ({ m, dati: fetch(`media/suoni/pianoforte/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).catch(() => null) }));
function preparaPiano() { const ac = audio(); if (!ac) return; PIANO.forEach(c => { if (c.fatto) return; c.fatto = true; c.dati.then(ab => { if (ab) ac.decodeAudioData(ab.slice(0), b => { c.buf = b; }, () => { }); }); }); }
document.addEventListener("pointerdown", preparaPiano, { once: true });
document.addEventListener("keydown", preparaPiano, { once: true });
const suonaSintetico = suona;
suona = function (midi, quando = 0, dur = 1.1, vol = 1) {
  const c = PIANO.reduce((a, b) => Math.abs(b.m - midi) < Math.abs(a.m - midi) ? b : a);
  if (!c.buf) { preparaPiano(); return suonaSintetico(midi, quando, dur); }
  const ac = audio(), t = ac.currentTime + 0.03 + quando, s = ac.createBufferSource(), g = ac.createGain();
  s.buffer = c.buf; s.playbackRate.value = Math.pow(2, (midi - c.m) / 12);
  g.gain.setValueAtTime(1.15 * vol, t); g.gain.setValueAtTime(1.15 * vol, t + dur * 0.85); g.gain.setTargetAtTime(0.0001, t + dur * 0.85, 0.12);
  s.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.6); VOCI.push({ g, os: [s] }); riposo(quando + dur + 0.6);
};

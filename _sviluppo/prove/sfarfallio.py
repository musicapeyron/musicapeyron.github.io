"""Prova del freno anti-sfarfallio di adatta-schermo.js (dicembre 2026).
Uso, dalla cartella del sito con il server acceso:  python3 _sviluppo/prove/sfarfallio.py pagina1.html pagina2.html ...
Mette nella schermata visibile una "trappola" che imita una riga che va a capo sopra una certa misura
dello zoom (la causa tipica dello sfarfallio sui portatili di scuola) e conta quante volte cambia lo zoom.
Con il freno: pochi cambi nei primi 3 s, poi 0. Senza freno: decine di cambi al secondo, senza fine."""
import sys
from playwright.sync_api import sync_playwright
TRAPPOLA = """(soglia) => { const g=[...document.querySelectorAll('#homeScreen,#gameContainer')].find(e=>e.offsetHeight>0);
  const f=document.createElement('div'); f.id='__trappola'; f.style.cssText='height:0;transition:none'; g.appendChild(f);
  // imita una riga che va a capo sopra una certa misura dello zoom
  new MutationObserver(()=>{ const z=parseFloat(document.body.style.zoom)||1; f.style.height = (z>soglia? 300:0)+'px'; })
    .observe(document.body,{attributes:true,attributeFilter:['style']});
  window.__n=0; new MutationObserver(()=>__n++).observe(document.body,{attributes:true,attributeFilter:['style']});
  const z=parseFloat(document.body.style.zoom); document.body.style.zoom = z; window.adattaSchermo(); }"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for pagina in (sys.argv[1:] or ["dettato-ritmico.html","dettato-melodico.html"]):
      for nome in ["attuale"]:
        pg=b.new_page(viewport={"width":1366,"height":657}); err=[]
        pg.on("pageerror",lambda e:err.append(str(e)[:80]))
        pg.goto("http://127.0.0.1:8765/"+pagina); pg.wait_for_timeout(600)
        z0=float(pg.evaluate("document.body.style.zoom"))
        pg.evaluate(TRAPPOLA, z0-0.03); pg.wait_for_timeout(3000)
        n=pg.evaluate("__n"); zf=pg.evaluate("document.body.style.zoom")
        pg.wait_for_timeout(2000); n2=pg.evaluate("__n")
        print(f"{pagina:24s} {nome:8s} zoom iniziale {z0:.3f}  cambi in 3 s: {n:4d}  nei 2 s dopo: {n2-n:4d}  zoom finale {zf}  {err}")
        pg.close()
    b.close()

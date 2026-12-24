# Rigenera tutte le lezioni interattive tranne note-sul-pentagramma.html (il modello) e alterazioni.html (fatta a mano):
# punto, legatura, tempi (ottobre 2026) e figure, battuta, sincope, gruppi, composti, intervalli, scale, strumenti, iniziali, tonalita, triade, gradi, voci, espressione, ripetizioni, forma (dicembre 2026).
# Le lezioni di dicembre usano anche comuni.js / comuni.css (scene, ascolto, domande, ripasso) e, se serve, la tastiera (tastiera-motore.js, tastiera.css, pianoforte.js).
# Copia anche vexflow-palco.js in lezioni-vexflow.js: se è cambiato, aggiornare VERSIONE_VF qui sotto e il ?v= in note-sul-pentagramma.html e alterazioni.html.
# Le pagine sono fatte con il motore di note-sul-pentagramma.html (stile, indice, passi, suono)
# + ritmo-motore.js (figure, battute, ascolto) + ritmo.css + i passi di ciascuna lezione.
# Uso (dalla cartella del sito): python3 _sviluppo/lezioni/costruisci.py            (tutte)
#                                python3 _sviluppo/lezioni/costruisci.py gruppi     (una sola)
import os
D = os.path.dirname(os.path.abspath(__file__)) + "/"
SITO = os.path.abspath(D + "../..") + "/"
import json,re
src=open(SITO+'note-sul-pentagramma.html',encoding='utf-8').read()
motore=open(D+'ritmo-motore.js',encoding='utf-8').read()   # VexFlow: vexflow.js e lezioni-vexflow.js, già caricati dalla pagina di partenza
rg=json.load(open(D+'ritmo-glifi.json'))
CSS=open(D+'ritmo.css',encoding='utf-8').read()
# lezioni-vexflow.js = intestazione + vexflow-palco.js
_v=open(SITO+'lezioni-vexflow.js',encoding='utf-8').read(); _t=_v[:_v.index('/* ================= VexFlow nel palco')]
_n=_t+open(D+'vexflow-palco.js',encoding='utf-8').read()
if _n!=_v: open(SITO+'lezioni-vexflow.js','w',encoding='utf-8').write(_n); print('lezioni-vexflow.js aggiornato: cambiare il ?v=')
def leggi(f): return open(D+f,encoding='utf-8').read()
def costruisci(passi_file, out, titolo, h1, desc, css_extra=None, prima=(), glifi_alt=False):
    t=src
    i=t.index("/* ===== le chiavi disegnate come a mano"); j=t.index("/* ================= disegno SVG"); t=t[:i]+t[j:]
    i=t.index("/* ================= metronomo"); j=t.index("/* ================= i passi ================= */")
    t=t[:i]+"const metro = { attivo: false, ferma() {} };\n\n"+motore+"\n"+t[j:]
    i=t.index("/* ================= i passi ================= */"); j=t.index("/* ================= navigazione ================= */")
    t=t[:i]+"".join(leggi(f)+"\n" for f in prima)+leggi(passi_file)+"\n"+t[j:]
    m=re.search(r'const GLIFI = (\{.*?\});\n',t); G=json.loads(m.group(1))
    G['r']={k[:-1]:rg[k] for k in ['wr','hr','qr','8r','16r']}; G['coda8']=rg['coda8']; G['coda16']=rg['coda16']; G.pop('coda',None)
    if glifi_alt: G['alt']=json.load(open(D+'alterazioni-glifi.json'))
    t=t[:m.start()]+'const GLIFI = '+json.dumps(G,separators=(',',':'))+';\n'+t[m.end():]
    def rep(a,b,n=1):
        nonlocal t
        assert t.count(a)==n,(out,a[:70],t.count(a)); t=t.replace(a,b)
    rep('<title>Gli elementi del pentagramma — musicascuole.it</title>',f'<title>{titolo} — musicascuole.it</title>')
    rep('<meta name="description" content="Lezione interattiva per la LIM: il pentagramma, la chiave di violino e di basso, i tagli addizionali, battute, pulsazione e indicazione di tempo, passo dopo passo.">',f'<meta name="description" content="{desc}">')
    rep('<h1>Gli elementi del pentagramma</h1>',f'<h1>{h1}</h1>')
    rep("   Gli elementi del pentagramma — lezione interattiva a passi.",f"   {h1} — lezione interattiva a passi (stesso motore di note-sul-pentagramma.html;\n   si rigenera con _sviluppo/lezioni/costruisci.py a partire dai file in _sviluppo/lezioni/).")
    rep("function fermaTutto() { TIMER.forEach(clearTimeout); TIMER = []; metro.ferma(); cancelAnimationFrame(ANIMA); }",
        "function fermaTutto() { TIMER.forEach(clearTimeout); TIMER = []; metro.ferma(); cancelAnimationFrame(ANIMA); if (typeof zittisci === \"function\") zittisci(); }")
    css = CSS + "".join("\n" + leggi(f) for f in ([css_extra] if isinstance(css_extra, str) else css_extra or []))
    rep("@media (prefers-reduced-motion: reduce) {", css+"\n@media (prefers-reduced-motion: reduce) {\n  .cresce { transition: none; }")
    open(SITO+out,'w',encoding='utf-8').write(t); print(out,len(t))
import sys
SOLO = sys.argv[1:]
if not SOLO or 'punto' in SOLO: costruisci('passi-punto.js','punto-di-valore.html','Il punto di valore','Il punto di valore',
  "Lezione interattiva per la LIM: il punto di valore e il doppio punto, sulle note e sulle pause, con le barre della durata, l'ascolto e le battute di esempio.")
if not SOLO or 'legatura' in SOLO: costruisci('passi-legatura.js','legatura-di-valore.html','La legatura di valore','La legatura di valore',
  "Lezione interattiva per la LIM: la legatura di valore, i valori che si sommano, la legatura oltre la stanghetta, legatura o punto, legatura di valore o di portamento.")
if not SOLO or 'tempi' in SOLO: costruisci('passi-tempi.js','tempi-semplici.html','I tempi semplici','I tempi semplici',
  "Lezione interattiva per la LIM: i tempi semplici 2/4, 3/4 e 4/4, movimenti forti e deboli, il gesto del direttore, quale tempo? e un primo sguardo ai tempi composti.", 'tempi.css')

def nuova(nome, out, titolo, desc, tastiera=False, extra_js=(), extra_css=()):
    if SOLO and nome not in SOLO: return
    costruisci(f'passi-{nome}.js', out, titolo, titolo, desc, ['comuni.css'] + (['tastiera.css'] if tastiera else []) + list(extra_css),
               ['comuni.js'] + (['tastiera-motore.js', 'pianoforte.js'] if tastiera else []) + list(extra_js), tastiera)
nuova('gruppi', 'gruppi-irregolari.html', 'I gruppi irregolari',
  "Lezione interattiva per la LIM: i gruppi irregolari. La terzina e la sestina spiegate passo dopo passo, da ascoltare, contare e copiare sul quaderno.")
nuova('sincope', 'sincope-e-contrattempo.html', 'Sincope e contrattempo',
  "Lezione interattiva per la LIM: tempi forti e deboli, la sincope, la sincope per legatura e il contrattempo, da ascoltare, battere e copiare sul quaderno.")
nuova('composti', 'tempi-composti.html', 'I tempi composti',
  "Lezione interattiva per la LIM: i tempi composti 6/8, 9/8 e 12/8, il movimento diviso in tre, la semiminima col punto, 3/4 o 6/8, la duina.")
nuova('figure', 'figure-e-pause.html', 'Figure, pause e valori',
  "Lezione interattiva per la LIM: le figure musicali, le pause e i loro valori. Testa, gambo e codetta, l'albero dei valori, le travi, definizioni da copiare sul quaderno.")
nuova('battuta', 'costruire-una-battuta.html', 'Costruire una battuta',
  "Lezione interattiva per la LIM: come si costruisce una battuta in 2/4, 3/4 e 4/4. La somma dei valori, completare con note e pause, le travi, esercizi.")
nuova('intervalli', 'gli-intervalli.html', 'Gli intervalli',
  "Lezione interattiva per la LIM: che cos'è un intervallo, come si conta, seconde e terze maggiori e minori, quarte, quinte e ottave giuste, con pentagramma e tastiera.", tastiera=True)
nuova('scale', 'scala-maggiore-e-minore.html', 'La scala maggiore e minore',
  "Lezione interattiva per la LIM: che cos'è una scala, toni e semitoni, costruire le scale maggiori e minori, l'armatura di chiave, le relative, la minore armonica e melodica.", tastiera=True, extra_js=['scale-motore.js'], extra_css=['scale.css'])
nuova('strumenti', 'gli-strumenti-musicali.html', 'Gli strumenti musicali',
  "Lezione interattiva per la LIM: la classificazione Hornbostel-Sachs (idiofoni, membranofoni, cordofoni, aerofoni, elettrofoni) e le sezioni dell'orchestra, con foto e ascolti.")
nuova('iniziali', 'ritmi-iniziali-e-finali.html', 'Ritmi iniziali e finali',
  "Lezione interattiva per la LIM: come comincia e come finisce una melodia. Inizio tetico, anacrusico e acefalo, finale tronco e piano, con melodie famose.")
nuova('tonalita', 'tonalita-e-armatura.html', 'La tonalità e le relative',
  "Lezione interattiva per la LIM: che cos'è la tonalità, l'armatura di chiave, come si riconosce la tonalità maggiore e la sua relativa minore, fino a due alterazioni.", tastiera=True, extra_js=['scale-motore.js'], extra_css=['scale.css'])
nuova('triade', 'la-triade.html', 'La triade',
  "Lezione interattiva per la LIM: che cos'è un accordo, la triade (fondamentale, terza e quinta), le quattro specie: maggiore, minore, diminuita, eccedente.", tastiera=True, extra_js=['scale-motore.js', 'accordi-motore.js'], extra_css=['scale.css', 'accordi.css'])
nuova('gradi', 'gradi-e-funzioni.html', 'I gradi e gli accordi',
  "Lezione interattiva per la LIM: gli accordi sui gradi della scala e le loro funzioni. Tonica, sottodominante e dominante: casa, partenza e tensione.", tastiera=True, extra_js=['scale-motore.js', 'accordi-motore.js'], extra_css=['scale.css', 'accordi.css'])
nuova('voci', 'voci-e-chiavi.html', 'Le voci e le chiavi',
  "Lezione interattiva per la LIM: come nasce la voce, i registri (soprano, mezzosoprano, contralto, tenore, baritono, basso), il coro, le chiavi di do e il setticlavio.", tastiera=True, extra_css=['voci.css'])
nuova('espressione', 'espressione.html', "L'espressione",
  "Lezione interattiva per la LIM: la dinamica (dal pianissimo al fortissimo), il crescendo e il diminuendo, l'andamento, il legato e lo staccato, gli accenti. Con ascolti e domande.", extra_css=['espressione.css'])
nuova('ripetizioni', 'segni-di-ripetizione.html', 'I segni di ripetizione',
  "Lezione interattiva per la LIM: il ritornello, la prima e la seconda volta, il da capo, il segno, la coda e la parola fine. La mappa della partitura, da seguire e ascoltare.", extra_js=['forma-motore.js'], extra_css=['espressione.css'])
nuova('forma', 'frase-e-forma.html', 'La frase e la forma',
  "Lezione interattiva per la LIM: la frase musicale, domanda e risposta, ripetizione, variazione e contrasto, le forme AB, ABA, il rondò, il tema con variazioni, strofa e ritornello, con brani veri da ascoltare.", tastiera=True, extra_js=['forma-motore.js'], extra_css=['espressione.css', 'forma.css'])

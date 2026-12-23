# Guida alle interfacce dei giochi

Come si progetta, si sistema e si prova l'aspetto di un gioco o di un'app del sito.
Raccoglie il metodo messo a punto con Cristiano nell'ottobre 2026 (branch `migliora-design`).
**Leggila prima di creare un gioco nuovo o di toccare l'impaginazione di uno esistente.**

---

## 1. Cosa vuole Cristiano

- **LIM prima di tutto.** Ogni schermata (menu, partita, risposta giusta e sbagliata, finestre, tutorial,
  riepilogo) deve stare **tutta in una pagina, senza scorrere**, sulla LIM e sul PC.
- **Usare davvero lo spazio.** Non basta "non scorre": se il gioco occupa un rettangolino in mezzo a uno
  schermo enorme è sbagliato. Pentagrammi, pulsanti e testi devono essere grandi e leggibili da lontano.
  (La prima passata, fatta solo per "non scorrere", è stata bocciata proprio per questo.)
- **Migliorare, non ridisegnare.** Stessi colori, caratteri, schede, stile del sito. Niente redesign.
- **Telefono in verticale: anche lì tutto in una schermata**, per quanto possibile (vedi punto 9).
  Il lavoro per PC/LIM non deve cambiare il telefono, e viceversa. **Telefono in orizzontale: si lascia com'è.**
- **Stabilità.** La schermata non deve cambiare dimensione mentre si gioca (fra una domanda e l'altra,
  fra un passo e l'altro del tutorial, quando si apre un'opzione).
- **Si lavora a piccoli passi**: vedi il punto 7.

Giochi che restano come sono, per scelta di Cristiano: **Imita il ritmo**, **Le note sul pianoforte**
(versione originale), **Scarta la nota**, **Memory note**, **Memory strumenti**.

---

## 2. Misure di riferimento

| Nome | Finestra del browser | Cosa rappresenta |
|---|---|---|
| `tuo` | 1920×915 | schermo di Cristiano / LIM |
| `pc` | 1366×657 | PC portatile piccolo |
| `portatile` | 1536×730 | portatile medio |
| `tel360` | 360×640 | Android piccolo (verticale) |
| `tel390` | 390×664 | iPhone **con le barre del browser** (verticale) |
| `tel412` | 412×780 | Android grande (verticale) |
| orizzontale | 932×430 | telefono girato: non si adatta, deve solo restare com'era |

Sono le misure **reali** della finestra (tolte barre del browser e di Windows). Sul telefono non usare
390×844: è lo schermo intero, ma nel browser le barre si mangiano circa 180 px.

---

## 3. La disposizione tipo (da copiare)

Su PC e LIM quasi tutti i giochi seguono lo stesso schema, in **orizzontale**:

```
┌──────────────── titolo + sottotitolo ────────────────┐
│ statistiche (5 caselle)  │  livello (barra)          │
├──────────────────────────┼───────────────────────────┤
│                          │  pulsante ascolto (se c'è)│
│   PENTAGRAMMA grande     │  RISPOSTE grandi,         │
│   (riquadro di misura    │  in griglia               │
│    fissa)                │  Invia / messaggio        │
├──────────────────────────┼───────────────────────────┤
│ Menu / Termina / Ricomincia │       volume / ⚙️       │
└──────────────────────────────────────────────────────┘
```

- Larghezza del gioco **fissa**: ~1100–1240 px (es. colonne `480px 680px` o `460px 680px`).
- Pulsanti di risposta: in **griglia** con larghezza fissa (es. `flex: 0 0 158px` per 4 per riga,
  `260px` per 2×2), carattere ~1–1.3rem, `padding` 15–28px. Mai una riga che va a capo a caso.
- Riquadro del pentagramma con **altezza fissa** (es. `height: 380–400px`), anche quando il pentagramma
  compare solo dopo la risposta: così il gioco non "salta".
- Pentagramma SVG con **larghezza fissa** (`width: 420px !important; height: auto !important`).
- Menu iniziali: titolo sopra e, se le opzioni sono tante, **due colonne** (opzioni a sinistra, modalità a destra).
- Tutorial: testo a sinistra, figure a destra; **altezza minima** della scheda uguale al passo più alto,
  così l'ingrandimento è lo stesso per tutti i passi (es. Identifica la tonalità: 31 passi, uno zoom solo).
- Schermate di scelta (spunte, gruppi): griglie da 4 colonne.

Esempi riusciti da guardare: `acuto-o-grave.html` (il primo, "pilota"), `nomina-intervalli.html`,
`ascolta-intervalli.html`, `identifica-tonalita.html` (anche tutorial e statistiche), `ascolta-accordi.html`,
`riconosci-lo-strumento.html`, `costruttore-di-battute.html`.

---

## 4. Come si fa (tecnica)

### 4.1 Le regole "larghe" e lo script che ingrandisce
1. Tutte le regole per PC/LIM stanno in **un solo blocco** in fondo allo `<style>`:
   ```css
   @media (min-width: 900px) and (min-height: 560px) { ... }
   ```
   La condizione `min-height: 560px` è **obbligatoria**: tiene fuori i telefoni girati in orizzontale
   (larghi ~930 px ma alti ~430). Un blocco con solo `min-width: 900px` cambia il telefono orizzontale.
   (Eccezione: se quel blocco c'era già nella versione originale del gioco, va lasciato com'è.)
2. Dentro il blocco si usano **misure fisse in px**, non `vh`/`vw`/`clamp(...vh...)`.
3. In fondo alla pagina, prima di `</body>`:
   ```html
   <script src="adatta-schermo.js" data-schermate="#homeScreen, #gameContainer"></script>
   ```
   `data-schermate` elenca le schermate principali (menu, scelta, gioco, tutorial...). Lo script prende
   quella visibile e ingrandisce tutta la pagina (zoom del body, tra 0.65 e 2.2) finché riempie la
   finestra senza scorrere. Si ricalcola da solo quando si cambia schermata o la schermata cambia misura.
   Sul telefono non fa nulla.

### 4.2 Attenzioni con lo zoom
- **`vh` crescono con lo zoom.** Finestre e pannelli con `max-height` in vh, nel blocco largo:
  `max-height: calc((100vh - 40px) / var(--zoom, 1));`
- **Spostamenti calcolati in JavaScript** (`getBoundingClientRect` usato per `transform`, `left`, `top`,
  coriandoli, carte che volano): dividere la differenza per `window.fattoreSchermo()`.
  Rapporti (posizione/altezza) invece vanno bene così.
- **Niente `min-height: 100vh`** su una schermata dentro il blocco largo: blocca lo zoom a ~1.
- **`display: contents`**: utile per mettere in griglia elementi di gruppi diversi, ma attenzione alla
  specificità (`#gameContainer .game-col` batte `#nomeSezione`): ripetere l'id del contenitore.
- Se lo zoom di uno stato è molto più basso degli altri, c'è un elemento troppo alto o troppo largo:
  trovarlo e ridurlo, non accettarlo.
- **Sfarfallio (dicembre 2026, Dettato ritmico e melodico sui portatili della scuola).** Lo zoom dipende
  dall'altezza della schermata; se l'altezza a sua volta dipende dallo zoom (una riga che va a capo solo a
  certi ingrandimenti, un disegno che si ridimensiona con la larghezza, un arrotondamento di un pixel), si crea
  un circolo: gli elementi "pulsano" senza fine. Succede su alcuni computer sì e su altri no (Windows, scala
  dello schermo al 125–150%, caratteri disegnati diversi), quindi **qui spesso non si vede**. Regole:
  1. In `adatta-schermo.js` c'è un **freno**: se lo zoom cambia direzione 3 volte in 2 s con la stessa
     finestra e schermata, si ferma sul valore più piccolo. **Non toglierlo** e non scavalcarlo
     (niente zoom impostati a mano dal gioco).
  2. Nelle schermate del blocco largo, **testi e contenitori con larghezza fissa** (es. `.game { width: 1000px }`):
     così l'impaginazione non cambia con lo zoom. Niente larghezze in `vw` o `%` della finestra dentro il blocco largo.
  3. Righe di testo che rischiano di andare a capo (istruzioni, etichette sotto i pulsanti): dare un'altezza
     minima pari a **due righe**, così andare a capo non cambia l'altezza della schermata.
  4. Disegni che si adattano alla larghezza (pentagrammi VexFlow): ridisegnare **solo** quando cambia davvero
     la larghezza della finestra, mai in risposta a un cambio di zoom o di altezza.
  5. Prova: `_sviluppo/prove/sfarfallio.py pagina.html` (crea apposta il circolo e controlla che il freno lo fermi).

### 4.3 Pulsanti: il problema del "bordo alto"
Mai `transform: translateY(...)` o `scale(...)` su `:hover`/`:active` dei pulsanti di gioco
(risposte, note, frecce, ascolto, Invia). Il pulsante si sposta sotto il dito/mouse e un clic vicino al
bordo **non conta**, anche se parte l'animazione. Usare:
```css
.answer:hover  { filter: brightness(1.1); }
.answer:active { filter: brightness(0.92); }
```
Le animazioni di risposta giusta/sbagliata (`@keyframes`) vanno bene: partono dopo il clic.

### 4.4 Sfondo
Non mettere `html { background: ... }`: copre lo sfondo sfumato comune (`comune.css`) e il gioco sembra
diverso dagli altri. Lo sfondo lo dà `comune.css`.

### 4.5 Altre regole del sito (da CLAUDE.md e LEGGIMI)
- Colori delle note: do `#E21C48`, re `#F99D1C`, mi `#FFF428`, fa `#BED958`, sol `#009C95`, la `#5E50A1`, si `#CF3E96`
  (in CSS `var(--do)` ecc. da `comune.css`). Se un gioco ha l'opzione "Colori", deve essere attiva di default.
- Niente microfono, fotocamera, raccolta dati, cookie, servizi esterni.
- Telefoni che non si scaldano: niente `background-attachment: fixed`, `backdrop-filter` su cose che
  scorrono, animazioni infinite; al resize si ridisegna solo se cambia la larghezza.
- Commenti nel CSS in italiano, brevi.
- I file dei giochi sono grandi (audio/immagini in base64, fino a 1,3 MB): non leggerli interi né
  riscriverli da un output letto; cercare con `grep -n` e fare sostituzioni mirate che verificano
  (con `assert`) che il testo da sostituire esista una volta sola.

### 4.6 Sicurezza per chi soffre di epilessia fotosensibile
Ottobre 2026, dopo il controllo delle lezioni «Gli elementi del pentagramma» e «Le alterazioni».
- **Mai più di 2 accensioni al secondo** nella stessa zona (il limite delle linee guida è 3: si sta sotto).
  Le file di note, scale, tasti che si accendono uno dopo l'altro: almeno **0,55 s** fra un'accensione e l'altra.
- **Niente lampi di rosso saturo su zone grandi** (un tasto intero, uno sfondo): i tasti premuti e le zone grandi
  prendono un colore **chiaro**, mescolato col bianco (funzione `pastello()` in `alterazioni.html`).
- **Ciò che va a tempo veloce** (metronomo, suddivisioni, crome) **non si accende: «salta»**, cioè si ingrandisce
  un poco e torna com'era (classe `.pop` in `note-sul-pentagramma.html`). Il movimento piccolo non è un lampo.
- Lampi di sfondo (es. il riquadro che si schiarisce quando cambia il testo): leggeri (al massimo +7% di bianco)
  e **non più di uno ogni 1,5 s**.
- Niente onde veloci di luce (tanti elementi che si accendono in rapida sequenza): meglio tutti insieme, una volta.
- Si misura: un `MutationObserver` sulle classi delle cose che si accendono, durante il caso peggiore
  (metronomo al massimo, sequenze più lunghe), conta le accensioni in ogni secondo (accensioni insieme = una).

### 4.7 Le lezioni interattive e VexFlow (ottobre 2026)
Le lezioni sono 21: `note-sul-pentagramma` (il modello) e `alterazioni` si modificano a mano; le altre 19 si generano con
`python3 _sviluppo/lezioni/costruisci.py [nome]` dai file `passi-*.js` (mai correggere a mano le pagine generate).
**Per fare una lezione nuova**: si copia un `passi-*.js` di dicembre 2026 e si aggiunge una riga `nuova(...)` in `costruisci.py`;
poi la sua scheda in `schede-testi.js` (e l'icona in `schede.html`), la card in `index.html` e il posto in `percorso.html`.
In `comuni.js` ci sono i pezzi pronti: `scena` (battute con file di barre, movimenti, accenti), `suonaScena`, `passoEsempi`,
`passoQuiz` (domande col punteggio), `passoRipasso` (definizioni finali); con `tastiera=True` anche la tastiera e il pianoforte vero.
Tutte disegnano la musica con
**VexFlow** attraverso `lezioni-vexflow.js` (sorgente in `_sviluppo/lezioni/vexflow-palco.js`; dopo una modifica si ricopia
e si cambia il `?v=` nelle quattro pagine). Regole:
- **Le righe del pentagramma restano della pagina** (`svgRigo`): VexFlow disegna con le righe invisibili esattamente sopra,
  così righe e spazi si possono illuminare e toccare.
- **Il contenitore di ogni nota è della pagina** (`<g class="nota c-sol" data-p data-x>` con l'area da toccare e i tagli):
  VexFlow disegna dentro solo testa, gambo e alterazione (`svgNota`, `svgChiave`, `svgTempo` hanno ancora quei nomi).
  I tagli addizionali di VexFlow si tolgono: li disegna la pagina, che li può animare.
- Le battute col ritmo (`vfRigo`) hanno note a distanza **proporzionale alla durata**, per allinearle alle barre della durata.
- Mai far «saltare» (`.pop`) un gruppo che ha l'attributo `transform`: si rompe. Il disegno sta in un gruppo interno `.vfr`.
- Ciò che VexFlow disegna male (curve di portamento fra note vicine) lo disegna la pagina, con la stessa forma.
- **Il palco è un foglio bianco con l'inchiostro nero**, come uno spartito (cartellino e pulsanti restano scuri).
  Sul bianco: teste colorate con un sottile bordo nero (il MI giallo si vede), nomi delle note con colori un po' più
  scuri, righe accese più spesse, luce delle note arancione; niente segni neri sul pentagramma che sembrino musica
  (es. un «=» fra due battute sembra una pausa: va sopra il pentagramma).
- **Note mai appiccicate**: due crome vicine devono stare ad almeno ~65 unità del palco (una testa e mezza abbondante).
  Se una battuta ha crome, meglio **una battuta larga** che due strette (nel «Quale tempo?» e nel 6/8 ne basta una).
- **Gambi dei gruppi con la trave tutti dalla stessa parte**: la direzione la decide VexFlow per tutto il gruppo
  (`new VF.Beam(note, true)`); la regola del SI (gambo giù dal SI in su) vale per le note sole.
- Prove pronte: `_sviluppo/prove/lezioni.py` (preme tutto, a ogni misura) e `lezioni-domande.py` (risposte dei quiz).
- Prove: oltre a `stati.py`, script che toccano ogni pulsante e controllano il risultato (suoni, valori, legature):
  le sole schermate non bastano.

---

## 5. Come si prova (sempre, prima di mostrare)

Server locale dalla cartella del sito: `python3 -m http.server 8765 --bind 127.0.0.1`
(se le prove dicono "connection refused", riaccenderlo). Gli strumenti sono in `_sviluppo/prove/`:

| Strumento | A cosa serve |
|---|---|
| `stati.py` | gioca il gioco secondo un file di azioni e, per ogni stato, alle tre misure: scorrimento (deve essere 0), zoom, riquadri interni che scorrono, errori JS, schermata. Esempio di azioni: `esempio-azioni.json` |
| `telefono.py` | confronta pixel per pixel il telefono (verticale e orizzontale) con un commit di riferimento; segnala errori e richieste esterne |
| `tutorial.py` | percorre tutti i passi di un tutorial e mostra altezza e zoom di ognuno |
| `bordo.py` | clicca e tocca a 1–20 px dal bordo alto di un pulsante e controlla che la risposta conti |
| `mosaico.py` | unisce 2–4 schermate in una sola immagine da guardare o mandare |

Passi:
1. **Prima**: schermate di tutti gli stati della versione attuale (per capire cosa c'è e cosa spreca spazio).
2. Modifica.
3. **Dopo**: `stati.py` su **tutti** gli stati che un ragazzo o l'insegnante vede: menu e sotto-menu,
   ogni modalità, partita appena iniziata, risposta sbagliata, risposta giusta, il caso con **più risposte
   possibili** (es. tutti gli accordi), finestre (opzioni ⚙️, aiuto ?, schema, conferma), riepilogo finale,
   tutorial passo per passo, statistiche del tutorial. Leggere il codice per scoprire tutte le schermate
   (e le funzioni da chiamare per arrivarci in fretta).
4. **Guardare davvero le schermate** (non solo i numeri): spazio vuoto, testi piccoli, pulsanti che vanno
   a capo, elementi sovrapposti, centratura.
5. `telefono.py <commit originale> <pagina>`: deve dire IDENTICO. Le sole differenze ammesse sono quelle
   volute (es. lo sfondo comune), da controllare a occhio.
6. Tutorial: `tutorial.py` → uno zoom solo (o differenze piccolissime).
7. Pulsanti: `bordo.py` → tutti "ok".
8. Nessun errore JavaScript, nessuna richiesta esterna.

---

## 6. Errori già fatti (da non ripetere)

- Far stare tutto "rimpicciolendo" con `vh` e `clamp`: non scorre, ma sulla LIM resta piccolo e vuoto.
- Assistenti in parallelo con il solo obiettivo "niente scorrimento": risultato bocciato. Meglio un gioco
  alla volta, con un modello da seguire (il "pilota").
- Media query solo `min-width: 900px` → telefono in orizzontale cambiato senza volerlo.
- Pulsanti che salgono/scendono con `transform` → clic sul bordo alto persi.
- `html { background }` → sfondo diverso dagli altri giochi.
- Zoom che cambia fra un passo e l'altro del tutorial o quando compare il pentagramma → mancavano
  altezze fisse/minime.
- Prove con il server spento: prima di dire "c'è un problema", controllare che il server risponda e
  che il gioco accetti risposte in quel momento (molti ignorano i clic mentre suona).
- Il servizio di anteprima `raw.githack.com` a volte risponde "429": è un limite di richieste, non un
  errore del sito; si aspetta e si preme F5.

---

## 7. Come lavorare con Cristiano

- Si lavora sull'unico **branch di prova `prova`** (mai branch nuovi), allineato a `main` prima di cominciare,
  mai direttamente su `main` per modifiche grosse; si porta su `main` solo dopo il suo ok esplicito,
  scrivendo l'aggiornamento in `updates.html`.
- **Due giochi alla volta**: si sistemano, si provano, si pubblicano sul branch, si mandano le schermate
  (misura `tuo`, 1920×915, meglio un mosaico) con un riassunto breve, e si **aspetta l'ok** prima di
  passare ai successivi (a meno che dica di procedere da soli).
- Anteprima da mandargli: `https://raw.githack.com/musicapeyron/musicapeyron.github.io/prova/<pagina>.html`
- Se interrompe, ci si ferma e si aspetta. Se nota un problema in un gioco già fatto, si sistema subito.
- Cose fuori dalla richiesta: segnalarle e chiedere, non cambiarle di propria iniziativa.
- Commit con descrizione in italiano che dice cosa cambia per chi usa il sito.

---

## 8. Lista di controllo per ogni gioco

- [ ] Blocco `@media (min-width: 900px) and (min-height: 560px)` con misure fisse, niente vh
- [ ] Disposizione orizzontale che usa lo spazio (pentagramma grande, risposte grandi)
- [ ] `adatta-schermo.js` con tutte le schermate in `data-schermate`
- [ ] Finestre con `max-height` divise per `var(--zoom, 1)`; spostamenti JS divisi per `fattoreSchermo()`
- [ ] Riquadri a misura fissa: lo zoom non cambia durante la partita né nel tutorial
- [ ] Pulsanti senza `transform` su hover/active (`bordo.py` tutto ok)
- [ ] Nessun `html { background }`
- [ ] `stati.py`: tutti gli stati a 0 scorrimento, schermate guardate a `tuo` e `pc`
- [ ] Telefono in verticale: `telefono.css` + ritocchi del gioco; `stati.py ... telefono` a 0 sui tre telefoni,
      tutorial passo per passo, pentagrammi ritagliati (`data-ritaglia-tel`)
- [ ] `telefono.py <commit prima>`: telefono in **orizzontale** IDENTICO
- [ ] Nessun errore JS, nessuna richiesta esterna
- [ ] Luci e lampi: al massimo 2 accensioni al secondo, niente rosso pieno su zone grandi, a tempo veloce si «salta» (punto 4.6)
- [ ] Commit in italiano sul branch, schermate a Cristiano, attesa dell'ok

---

## 9. Telefono in verticale (ottobre 2026, branch `telefono-una-schermata`)

Obiettivo: la partita (e il tutorial) stanno in una schermata su `tel360`, `tel390`, `tel412`, senza
pulsanti che escono dai lati. Modelli: `nomina-intervalli.html` (con tutorial), `identifica-accordi.html`, `leggi-la-nota.html`,
`triadi-tonali.html` (comandi per costruire), `dettato-melodico.html` (molti pulsanti).
`acuto-o-grave.html` e `figure-ritmiche.html` hanno le regole tutte nel loro CSS (fatte prima di `telefono.css`).

Restano più lunghe dello schermo (scelta consapevole): le schermate ricche di Qualità del suono
(Armoniche, Ricapitolando, ADSR, Doppler), le statistiche finali del tutorial di Identifica la tonalità,
la finestra dei crediti; Rappa le note consiglia di girare il telefono per vedere le carte grandi.

### Dove si scrive
1. **Regole comuni: `telefono.css`** (menu, statistiche in una riga, livello compatto, risposte, pulsanti
   di fondo, titolo su una riga, sottotitolo nascosto). Il gioco lo carica subito dopo il suo `</style>`.
2. **Ritocchi del singolo gioco**: un secondo `<style id="telefono-gioco">` subito dopo il link, con
   `@media (max-width: 620px) and (orientation: portrait) { ... }`. Si scrive (e si riscrive) con lo script
   `inserisci_tel.py` (vedi sotto) o a mano, sempre in quella posizione.
```html
</style>
<link rel="stylesheet" href="telefono.css?v=1">
<style id="telefono-gioco">
/* TELEFONO IN VERTICALE: ritocchi solo per questo gioco */
@media (max-width: 620px) and (orientation: portrait) { ... }
</style>
```
`orientation: portrait` lascia fuori il telefono girato (che resta com'è). Le regole vecchie
`@media (max-width: 640px)` del gioco restano: il blocco nuovo viene dopo e le corregge.
Se `telefono.css` cambia, aggiornare `?v=` in tutte le pagine.

### La disposizione tipo
- `body { padding: 6px 10px 8px; min-height: 0; }`; casetta più piccola in alto a sinistra
  (`top: 8px; left: 8px; 38×38`).
- **Statistiche: una riga di cinque caselline** (etichetta ~0.5rem, numero ~0.95rem), accanto alla casetta
  (`padding-left: 42px` se stanno in cima). Attenzione: se il contenitore aveva `flex: 0 0 190px` (colonna su
  PC), in verticale diventa un'**altezza** di 190 px: rimettere `flex: 0 0 auto`.
- **Titolo su una riga** (~1.2rem). **Sottotitolo nascosto** se ripete la consegna (Cristiano è d'accordo).
- **Livello compatto**: intestazione, barra di 8 px, scritte piccole.
- **Pentagramma/figura**: riquadro che segue l'altezza visibile del telefono, così sui telefoni lunghi è più grande:
  `height: clamp(130px, calc(100vh - 480px), 260px); height: clamp(130px, calc(100dvh - 480px), 260px);`
  (prima riga per i browser vecchi, `dvh` = altezza visibile vera, senza barre). Il numero (480) è
  "tutto il resto della schermata": si regola gioco per gioco.
- **Risposte**: mai una riga più larga dello schermo. Affiancate (`flex: 1 1 0`) se sono 2–3, altrimenti
  tre per riga (`flex: 1 1 calc(33.3% - 6px)`, `flex-wrap: wrap`, `white-space: normal`).
  Con quattro risposte, due per riga: `.answers:has(> .answer:nth-child(4):last-child) .answer { flex-basis: calc(50% - 6px); }`
- Pulsanti di fondo (Menu, Termina, Ricomincia) più piccoli (`padding: 8px 12px; font-size: 0.78rem`).
- Tutorial: titolo su una riga (`white-space: nowrap`, ~1rem), pannello della lezione compatto, "palco" con
  altezza minima che segue lo schermo; nei passi con lo schema sotto: domanda piccola, risposte tutte su
  una riga, schema basso (righe da ~30 px).
- Pannelli/tabelle opzionali (es. tabella di riferimento): accanto alla figura, non sotto
  (`.staff-row:has(.legend-card.show) .staff-card { flex: 0 0 34%; }`).

### Trucchi che funzionano
- **Pentagrammi ritagliati** (`data-ritaglia-tel="y altezza"` sul contenitore dove VexFlow disegna, es.
  `<div id="staffInner" data-ritaglia-tel="5 172">`): sul telefono `adatta-schermo.js` ritaglia ogni svg a
  quella fascia, così il riquadro mostra il pentagramma senza spazio vuoto e più grande. La fascia si misura
  una volta per tutte disegnando molte domande (note più alte e più basse) e leggendo `svg.getBBox()`;
  è fissa, così la scala non cambia fra una domanda e l'altra. Terzo valore opzionale `"36 124 220x200"`:
  ritaglia solo i disegni di quella misura (utile nei tutorial con altri disegni, es. la tastiera).
- **Altezza che segue lo schermo**: `height: clamp(MIN, calc(100dvh - RESTO), MAX)` (con la stessa riga
  in `vh` prima, per i browser vecchi). Il riquadro cresce sui telefoni lunghi, si stringe sui piccoli.
- **Spostare i pezzi sulla stessa riga**: frecce + alterazioni, Annulla + Invia + Termina, pulsanti di fondo
  + volume (`display: inline-flex` o un contenitore `flex-wrap: wrap`).
- **Nascondere ciò che compare solo a volte**: un pulsante "Avanti" disabilitato (`:disabled { display:none }`)
  o i comandi inutili mentre si chiede altro (`.game:has(.riga-qualita:not([style*="none"])) .frecce { display:none }`).
- **"Prima e dopo" affiancati** invece che uno sotto l'altro (frecce ruotate di 90°).
- **Menu lunghi**: icona + titolo in griglia da due, descrizioni nascoste; in schede con due pulsanti
  (es. Ascolta/Osserva) i pulsanti vanno accanto al titolo.
- **Doppioni**: se c'è già un pulsante fisso in alto (es. ↩), il "← Home" nella pagina si nasconde.

### Trappole
- **`flex: 0 0 190px` (o `flex: 0 1 640px`) pensato per una colonna su PC**: quando sul telefono il
  contenitore va in colonna, quel valore diventa un'**altezza** di 190/640 px. Rimettere `flex: 0 0 auto`.
- **Nomi di classe uguali con significati diversi**: `.play-button` è un cerchio in un gioco e un pulsante
  con scritta in un altro. In `telefono.css` vanno solo regole sicure per tutti; il resto nel gioco.
- Riquadri con `overflow-x: auto` (es. pentagramma della scala): sul telefono scorrevano di lato; meglio
  `width: 100%` sull'svg.
- Pulsante della casetta a destra in alcuni giochi (Recita, Rappa): ripristinare `left: auto; right: 8px`.

### La rete di sicurezza
`adatta-schermo.js` sul telefono in verticale: se la schermata sporge di poco la rimpicciolisce (mai sotto
l'85%); se sporge di più lascia scorrere a grandezza normale. Non è un modo per non fare il layout: serve
solo per i telefoni più piccoli e per qualche passo lungo del tutorial.

### Come si prova
- `python3 _sviluppo/prove/inserisci_tel.py pagina.html ritocchi.css` scrive/riscrive il blocco del gioco.
- `python3 _sviluppo/prove/stati.py <pagina> <cartella> <prefisso> <azioni.json> telefono` → tre telefoni veri
  (tocco, alta densità). Tutti gli stati a 0, schermate guardate.
- Tutorial: percorrere **tutti** i passi (se il gioco ha una funzione tipo `goToTutStep(i)` / `vaiA(i)`,
  chiamarla per ogni passo e misurare `document.documentElement.scrollHeight - innerHeight`).
- Provare anche le opzioni che aggiungono pannelli (tabella, schema) e le finestre.
- Su PC/LIM ricontrollare che non sia cambiato nulla (zoom e scorrimento come prima).

### Errori già visti sul telefono
- Righe di pulsanti con `flex-wrap: nowrap` e larghezze fisse: escono dallo schermo ai lati (Figure ritmiche).
- Caselle delle statistiche con etichetta e numero affiancati: il numero viene tagliato.
- Misurare con 390×844: sembra che stia tutto, poi sul telefono vero (barre del browser) non sta.


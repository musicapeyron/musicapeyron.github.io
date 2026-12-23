# Stampa in PDF riassunto, verifiche A e B e soluzioni di ogni lezione (in /tmp/schede), conta le pagine e segnala errori. Server acceso sulla porta 8765.
# Uso: python3 _sviluppo/prove/schede.py [lezione,lezione | -] [r,A,B,s] [CODICE]
import sys,os,subprocess
from playwright.sync_api import sync_playwright
solo=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='-' else None; cosa=sys.argv[2] if len(sys.argv)>2 else 'r,A,B,s'; cod=sys.argv[3] if len(sys.argv)>3 else 'PROV'
os.makedirs('/tmp/schede',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); err=[]; pg.on('pageerror',lambda e:err.append(str(e))); pg.on('console',lambda m:err.append(m.text) if m.type=='error' else None)
    pg.goto('http://127.0.0.1:8765/schede.html'); pg.evaluate('window.SCHEDE_PROVA=1;window.print=()=>{}'); pg.wait_for_timeout(500)
    ids=pg.evaluate('Schede.LEZIONI.map(l=>l.id)')
    for i in ids:
        if solo and i not in solo: continue
        r=[]
        for c in cosa.split(','):
            js={'r':'Schede.riassunto(l)','A':f'Schede.verifica(l,"{cod}","A")','B':f'Schede.verifica(l,"{cod}","B")','s':f'Schede.soluzioni(l,"{cod}")'}[c]
            try: pg.evaluate(f'(async()=>{{const l=Schede.LEZIONI.find(x=>x.id==="{i}");await Schede.stampa([{js}])}})()')
            except Exception as e: r.append(c+' ERR '+str(e)[:300]); continue
            pg.wait_for_timeout(120); f=f'/tmp/schede/{i}-{c}.pdf'; pg.pdf(path=f,prefer_css_page_size=True,print_background=False)
            n=int([x for x in subprocess.run(['pdfinfo',f],capture_output=True,text=True).stdout.split('\n') if x.startswith('Pages')][0].split()[1]); r.append(f'{c}:{n}')
        print(i,*r)
    print('ERR',err[:8]); b.close()

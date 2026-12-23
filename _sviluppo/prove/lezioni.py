# Prova tutte le lezioni: apre ogni passo, preme ogni pulsante, controlla errori, scritte fuori dal foglio, scorrimento e somme delle battute.
# Uso (con il server acceso sulla porta 8765): python3 _sviluppo/prove/lezioni.py lim|pc|tel|t360 [pagina,pagina]
import sys,json,re
from playwright.sync_api import sync_playwright
MIS={'lim':(1920,915),'pc':(1366,657),'tel':(390,664),'t360':(360,640)}
PAG=sys.argv[2].split(',') if len(sys.argv)>2 else ['figure-e-pause','costruire-una-battuta','sincope-e-contrattempo','gruppi-irregolari','tempi-composti','gli-intervalli','scala-maggiore-e-minore','gli-strumenti-musicali','note-sul-pentagramma','alterazioni','punto-di-valore','legatura-di-valore','tempi-semplici','ritmi-iniziali-e-finali','tonalita-e-armatura','la-triade','gradi-e-funzioni','voci-e-chiavi','espressione','segni-di-ripetizione','frase-e-forma']
mis=sys.argv[1]
CHK='''()=>{const d=document.documentElement,sp=document.querySelector(".spiega"),st=document.querySelector("#strumenti"),r=[];
 if(d.scrollHeight-innerHeight>1)r.push("scY"+(d.scrollHeight-innerHeight)); if(d.scrollWidth-innerWidth>1)r.push("scX"+(d.scrollWidth-innerWidth));
 const P=document.querySelector("#palco").getBoundingClientRect();
 document.querySelectorAll("#palco > svg text, #palco > svg .vfr path").forEach(t=>{ if(t.closest(".nascosto,.nascosta,.colpo"))return; let e=t,o=1;while(e&&e.id!=="palco"){o*=+getComputedStyle(e).opacity;if(getComputedStyle(e).display==="none")o=0;e=e.parentElement} if(o<.05)return; const b=t.getBoundingClientRect(); if(b.width&&(b.left<P.left-2||b.right>P.right+2||b.top<P.top-2||b.bottom>P.bottom+2))r.push("fuori:"+(t.textContent||t.tagName+"."+(t.parentElement.getAttribute("class")||"")).slice(0,30))});
 const B=PASSI[passo].B; if(B&&B.o&&typeof battutaLibera==="undefined"){ if(B.tot&&!B.o.fin&&Math.abs(B.tot/B.o.num-Math.round(B.tot/B.o.num))>1e-6)r.push("SOMMA "+B.tot+"/"+B.o.num); B.ev.forEach(e=>{if(Math.floor(e.t/B.o.num+1e-6)!==Math.floor((e.t+e.d-1e-6)/B.o.num))r.push("oltre stanghetta "+e.t)}) }
 return [...new Set(r)]}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); w,h=MIS[mis]
    for pag in PAG:
        c=b.new_context(viewport={'width':w,'height':h},has_touch=mis[0]=='t',is_mobile=mis[0]=='t'); pg=c.new_page(); err=[];est=[];bad=set()
        pg.on('pageerror',lambda e:err.append(str(e)[:200])); pg.on('console',lambda m:err.append('C:'+m.text[:200]) if m.type=='error' else None)
        pg.on('request',lambda r: est.append(r.url) if not r.url.startswith(('http://127.0.0.1','data:','blob:')) else None)
        pg.on('response',lambda r: err.append(f'{r.status} {r.url}') if r.status>=400 else None)
        pg.goto(f'http://127.0.0.1:8765/{pag}.html'); pg.wait_for_timeout(400); pg.mouse.click(5,h-5)
        S=pg.evaluate('PASSI.map(p=>p.punti.length)'); n=0
        for i,k in enumerate(S):
            for f in range(k):
                pg.evaluate(f'vai({i},{f},true)'); pg.wait_for_timeout(120)
                for x in pg.evaluate(CHK): bad.add((i+1,f+1,x))
                nb=pg.evaluate('document.querySelectorAll("#strumenti button, #punti li:not(.dopo) .ascolta-in").length') if (f==k-1 or mis=='lim') else 0
                for j in range(nb):
                    pg.evaluate(f'(()=>{{const b=document.querySelectorAll("#strumenti button, #punti li:not(.dopo) .ascolta-in")[{j}]; if(b&&!b.disabled)b.click()}})()'); n+=1; pg.wait_for_timeout(45)
                    for x in pg.evaluate(CHK): bad.add((i+1,f+1,f'btn{j} '+x))
                if f==k-1:
                    m=pg.evaluate('document.querySelectorAll("#palco [style*=pointer], #palco .colpo, #palco .tasto, #palco .ev").length')
                    for j in range(0,m,max(1,m//14)):
                        pg.evaluate(f'(()=>{{const e=document.querySelectorAll("#palco [style*=pointer], #palco .colpo, #palco .tasto, #palco .ev")[{j}]; if(e){{e.dispatchEvent(new PointerEvent("pointerdown",{{bubbles:true,clientX:400,clientY:300,pointerId:1}}));e.dispatchEvent(new PointerEvent("pointerup",{{bubbles:true,pointerId:1}}));e.dispatchEvent(new MouseEvent("click",{{bubbles:true}}))}}}})()'); n+=1; pg.wait_for_timeout(30)
                    for x in pg.evaluate(CHK): bad.add((i+1,f+1,'tocco '+x))
        print(pag,'azioni',n,'ERR',list(dict.fromkeys(err))[:6],'EST',est[:3]); [print('   ',x) for x in sorted(bad)[:25]]
        c.close()
    b.close()

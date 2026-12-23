# Controlla le domande delle lezioni con un conto indipendente (risposta giusta, somme, scale, intervalli). Server acceso sulla porta 8765.
from playwright.sync_api import sync_playwright
T={'sincope-e-contrattempo':'''()=>{const P=PASSI.findIndex(p=>p.rispondi);vai(P,0,false);const q=PASSI[P],out=new Set();let n=0;
 const w=(t,m)=>{const i=Math.round(t*4)/4;if(i%m===0)return 4;if(Number.isInteger(i))return m===4&&i%m===2?3:2;return i*2%1===0?1:0};
 for(let k=0;k<400;k++){q.nuova();const m=q.q[1];q.risolta=true;const ev=q.B.ev;const N=[];for(let i=0;i<ev.length;i++){const e=ev[i];if(i&&ev[i-1].lega){N[N.length-1].d+=e.d;continue}N.push({t:e.t,d:e.d,r:e.pausa})}
  let s=false,c=false;N.forEach((e,i)=>{if(!e.r)for(let x=e.t+.25;x<e.t+e.d-1e-6;x+=.25)if(w(x,m)>w(e.t,m))s=true;if(e.r&&N[i+1]&&!N[i+1].r&&w(N[i+1].t,m)<w(e.t,m))c=true});
  const v=s?"s":c?"c":"n";n++;if(v!==q.giusta||(s&&c))out.add(q.chiave+" atteso "+v+" "+q.giusta);
  q.risolta=false;const b=[...document.querySelectorAll("#strumenti .segmenti .btn")][["s","c","n"].indexOf(q.giusta)];b.click();
  if(q.giusta==="s"){const ne=q.B.ev.filter(e=>e.evi);if(!ne.length)out.add("evi manca "+q.chiave);let t=[];ne.forEach(e=>t.push(e.t));if(k<40)out.add("evi "+q.q[0].join(" ")+" @"+t)}}
 return [n,q.giuste,q.fatte,[...out]]}''',
'costruire-una-battuta':'''()=>{const P=PASSI.findIndex(p=>p.rispondi);vai(P,0,false);const q=PASSI[P],out=new Set();for(let k=0;k<400;k++){q.nuova();const V={w:4,h:2,q:1,"8":.5,"16":.25};let s=0;q.B.ev.forEach(e=>s+=V[e.fig]*(e.punti?1.5:1));const v=s<q.m?"c":s>q.m?"l":"g";if(v!==q.giusta)out.add(q.chiave)}
 const C=PASSI[2];MANCA.forEach((M,i)=>M.piu.forEach(x=>{const t=totale(EV([...M.ev,x]));if(t!==4)out.add("manca "+i+x)}));[...PASSI[0].MODI.map(m=>[m,4]),...Object.entries(PASSI[3].MODI).flatMap(([m,L])=>L.map(l=>[l,+m]))].forEach(([l,m])=>{if(totale(EV(l))!==m)out.add(l+"="+m)});return [...out]}''',
'gli-intervalli':'''()=>{const out=new Set();const Q=PASSI.map((p,i)=>i).filter(i=>PASSI[i].rispondi);vai(Q[0],0,false);let q=PASSI[Q[0]];const seen={};for(let k=0;k<400;k++){q.nuova();const n=[...document.querySelectorAll("#palco .nn .nota")].map(e=>+e.dataset.p);seen[q.giusta]=1;if(Math.abs(n[1]-n[0])+1!==q.giusta||Math.max(...n)>12||Math.min(...n)<-2)out.add(n+"/"+q.giusta)}
 vai(Q[1],0,false);q=PASSI[Q[1]];for(let k=0;k<200;k++){q.nuova();const d=q.b.m-q.a.m,t=q.b.p-q.a.p;const v=t===1?(d===2?"M":"m"):(d===4?"M":"m");if(v!==q.giusta)out.add(q.chiave)}
 TAB_INT.forEach(([n,st,es,m])=>{const [a,b]=es.toLowerCase().split("-"),A=SEMI_N[a],B=SEMI_N[b];let d=(B-A+12)%12||12;if(d!==st||(m%12)!==A)out.add("tab "+n);const g=(GRADO[b]-GRADO[a]+7)%7+1;if((g===1?8:g)!==parseInt(n))out.add("tabn "+n)});return [Object.keys(seen),[...out]]}''',
'scala-maggiore-e-minore':'''()=>{const f=L=>L.map(n=>n.nome+n.a).join(" ");const o={};TON_M.forEach(t=>o["M "+t[0]+t[2]]=f(daGradi(...t,MAGG)));TON_m.forEach(t=>o["m "+t[0]]=f(daGradi(...t,MIN)));o.arm=f(LA_ARM);o.mel=f(LA_MEL);o.dom=f(DO_m);
 const P=PASSI.findIndex(p=>p.altera);vai(P,0,false);const q=PASSI[P];const r=[];["M","m"].forEach(md=>{q.modo=md;for(let i=0;i<5;i++){q.i=i;q.nuova();const s=daGradi(...(md==="M"?TON_M:TON_m)[i],md==="M"?MAGG:MIN);for(let k=1;k<7;k++){let g=0;while(q.L[k].a!==s[k].a&&g++<4)q.altera(k)}r.push(q.fatta)}});o.costr=r.join();
 const Z=PASSI.findIndex(p=>p.rispondi);vai(Z,0,false);const z=PASSI[Z];let e=0;for(let k=0;k<200;k++){z.nuova();if((z.L[2].m-z.L[0].m===4?"M":"m")!==z.giusta)e++}o.quizErr=e;return o}''',
'gruppi-irregolari':'''()=>{const P=PASSI.findIndex(p=>p.rispondi);vai(P,0,false);const q=PASSI[P];let e=0;for(let k=0;k<200;k++){q.nuova();if(q.B.ev.filter(x=>x.t>.999).length!==q.giusta||Math.abs(q.B.tot-2)>1e-9)e++}return e}''',
'tempi-composti':'''()=>{const P=PASSI.findIndex(p=>p.rispondi);vai(P,0,false);const q=PASSI[P];let e=0,v=0;for(let k=0;k<200;k++){q.nuova();const n=q.B.ev.length/q.m;if((n===3?"c":"s")!==q.giusta)e++;const t=document.querySelector("#palco .numerone");if(t){v++;const s=+t.textContent.split("/")[0];if((s%3===0&&s>3?"c":"s")!==q.giusta)e++}}return [e,v]}''',
'figure-e-pause':'''()=>{const P=PASSI.findIndex(p=>p.rispondi);vai(P,0,false);const q=PASSI[P];const s=new Set();for(let k=0;k<200;k++){q.nuova();s.add(q.f+(q.pa?"r":"")+q.giusta)}return [...s]}'''}
with sync_playwright() as p:
    b=p.chromium.launch(); 
    for k,j in T.items():
        pg=b.new_page(viewport={'width':1920,'height':915}); pg.goto(f'http://127.0.0.1:8765/{k}.html'); pg.wait_for_timeout(300); print(k, pg.evaluate(j)); pg.close()

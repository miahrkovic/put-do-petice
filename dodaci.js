/* ===== Dodaci: Moje greške, Kartice, Sažeci, odbrojavanje, tamni način, offline ===== */
(function(){
const ML=()=>(window.LEKCIJE||[]).filter(L=>!window.predVis||window.predVis(L.id));
const day=()=>Math.floor(Date.now()/86400000);
function allQ(){ const o=[]; ML().forEach(L=>(L.quiz||[]).forEach((q,i)=>o.push({k:L.id+'|'+i,L,q}))); return o; }
function getQ(k){ const [id,i]=k.split('|'); const L=(window.LEKCIJE||[]).find(x=>x.id===id); return L&&L.quiz&&L.quiz[+i]?{k,L,q:L.quiz[+i]}:null; }
/* bilježi pogreške iz kviza lekcije */
const _la=window.lesAns;
window.lesAns=function(i,j,score){
  try{ const q=LS_.L.quiz[i]; S.lw=S.lw||{}; const k=LS_.L.id+'|'+i; if(j!==q.a) S.lw[k]=1; else delete S.lw[k]; save(); }catch(e){}
  return _la(i,j,score);
};
/* tamni način */
const css=document.createElement('style');
css.textContent='html.dark{--bg:#14161d;--card:#1f2330;--ink:#f1eee8;--muted:#b3b6c4;--line:#3a4056;--soft:#2a2f40;--soft2:#222737;--brand:#c75a70;--brand2:#f0b43c;--ok:#4cc79a;--bad:#ef6b76}'+
'html.dark .subj,html.dark .opt,html.dark .flash,html.dark .step .n,html.dark .ab,html.dark textarea,html.dark input,html.dark select{background:var(--card);color:var(--ink)}'+
'html.dark .subj.on,html.dark .btn,html.dark .top .pts{background:var(--brand);color:#fff}html.dark .btn.sec{background:var(--soft);color:var(--ink)}'+
'html.dark .card.warn,html.dark .today,html.dark .task,html.dark table.plan tr.cur{background:#3a3220;color:var(--ink);border-color:#6b5a2c}html.dark .task b{color:#f0b43c}'+
'html.dark .opt.right{background:#173d30}html.dark .opt.wrong{background:#442027}html.dark .toast{background:#f1eee8;color:#14161d}html.dark .ab.sel{background:var(--brand);color:#fff}'+
'html.dark h1,html.dark h2,html.dark h3,html.dark .sec-h{color:var(--ink)}html.dark .hero{background:linear-gradient(135deg,#7b2d3b,#a3485a)}html.dark a{color:#f0b43c}';
document.head.appendChild(css);
function applyDark(){ let d=false; try{d=localStorage.getItem('mp_dark')==='1';}catch(e){} document.documentElement.classList.toggle('dark',d); }
applyDark();
window.DD_dark=function(){ try{ localStorage.setItem('mp_dark',document.documentElement.classList.contains('dark')?'0':'1'); }catch(e){} applyDark(); go(V.v); };
/* vježba pitanja (greške i kartice dijele UI) */
const R={mode:'',list:[],i:0,show:false,ok:0};
function qHTML(){
  const c=R.list[R.i]; if(!c) return '';
  const q=c.q, head=R.mode==='fc'?'Kartica':'Greška', n=R.list.length;
  if(R.mode==='fc'){
    return `<div class="card"><p class="note">${head} ${R.i+1}/${n} · ${esc(c.L.t)}</p><p style="font-size:1.15rem;font-weight:700">${esc(q.q)}</p>${R.show?`<div class="card" style="background:var(--soft)"><p><b>${esc(q.o[q.a])}</b></p><p class="note">${esc(q.e||'')}</p></div><div class="row"><button class="btn sec" onclick="DD_rate(0)">Ne znam</button><button class="btn" onclick="DD_rate(1)">Znam</button></div>`:`<button class="btn full" onclick="R_show()">Prikaži odgovor</button>`}<button class="btn sec small mt" onclick="go('${R.back}')">Prekini</button></div>`;
  }
  return `<div class="card"><p class="note">${head} ${R.i+1}/${n} · ${esc(c.L.t)}</p><p style="font-size:1.1rem;font-weight:700">${esc(q.q)}</p>${q.o.map((o,j)=>`<button class="btn sec" style="display:block;width:100%;text-align:left;margin:6px 0" onclick="DD_ans(${j})">${esc(o)}</button>`).join('')}<div id="dfb"></div><button class="btn sec small mt" onclick="go('${R.back}')">Prekini</button></div>`;
}
window.R_show=function(){ R.show=true; draw(); };
function draw(){ const app=document.getElementById('app'); if(R.i>=R.list.length){ end(app); return; } app.innerHTML=qHTML(); }
function end(app){
  const n=R.list.length;
  app.innerHTML=`<div class="card"><h3>Gotovo</h3><p style="font-size:1.5rem;font-weight:800">${R.ok} / ${n}</p><p class="note">${R.mode==='fc'?'Kartice koje ne znaš vraćaju se sutra.':'Pogrešno ostaje na popisu dok ga jednom ne odgovoriš točno.'}</p><button class="btn" onclick="go('${R.back}')">Natrag</button></div>`;
  try{ if(R.ok>0) award('X:ponovi',Math.min(10,R.ok),'za ponavljanje'); }catch(e){}
}
window.DD_ans=function(j){
  const c=R.list[R.i], ok=j===c.q.a; S.lw=S.lw||{}; if(ok){ R.ok++; delete S.lw[c.k]; } else S.lw[c.k]=1; save();
  document.getElementById('dfb').innerHTML=`<p style="font-weight:800">${ok?'✅ Točno':'❌ Netočno'}</p><p class="note">${esc(c.q.e||'')}</p><button class="btn" onclick="DD_next()">Dalje →</button>`;
  document.querySelectorAll('.card button.btn.sec').forEach(b=>{ if(b.getAttribute('onclick')&&b.getAttribute('onclick').indexOf('DD_ans')===0) b.disabled=true; });
};
window.DD_next=function(){ R.i++; draw(); };
const IV=[0,1,3,7,21,60];
window.DD_rate=function(k){
  const c=R.list[R.i]; S.fc=S.fc||{}; const f=S.fc[c.k]||{b:0};
  f.b=k?Math.min(IV.length-1,f.b+1):0; f.due=day()+(k?IV[f.b]:1); S.fc[c.k]=f; if(k) R.ok++; save(); R.i++; R.show=false; draw();
};
/* prikazi */
VIEWS.greske2=function(app){
  const lw=S.lw||{}; const L=Object.keys(lw).map(getQ).filter(x=>x&&(!window.predVis||window.predVis(x.L.id)));
  const by={}; L.forEach(x=>{(by[x.L.t]=by[x.L.t]||[]).push(x);});
  app.innerHTML=`${subjTabs()}<div class="card"><h3>🧠 Moje greške</h3><p class="note">Ovdje se skupljaju pitanja koja si pogriješila u kvizovima lekcija. Točan odgovor je miče s popisa.</p>${L.length?`<p style="font-size:1.4rem;font-weight:800">${L.length} pitanja</p><button class="btn full" onclick="DD_start('gr')">Vježbaj greške</button><p class="note mt">Po lekcijama:</p>${Object.keys(by).map(t=>`<p>${esc(t)}: <b>${by[t].length}</b></p>`).join('')}`:'<p>Nema grešaka. Riješi kvizove lekcija pa se ovdje pojave pogrešna pitanja.</p>'}</div>`;
};
VIEWS.kartice=function(app){
  S.fc=S.fc||{}; const all=allQ(), t=day();
  const due=all.filter(x=>S.fc[x.k]&&S.fc[x.k].due<=t), fresh=all.filter(x=>!S.fc[x.k]);
  app.innerHTML=`${subjTabs()}<div class="card"><h3>🃏 Kartice za ponavljanje</h3><p class="note">Pitanja iz kvizova tvojih lekcija. Što ne znaš vraća se sutra, što znaš dolazi sve rjeđe (1, 3, 7, 21, 60 dana).</p><p>Za ponoviti danas: <b>${due.length}</b> · novih: <b>${fresh.length}</b> · ukupno: <b>${all.length}</b></p><div class="row"><button class="btn" onclick="DD_start('fc')" ${due.length+fresh.length?'':'disabled'}>Počni (do 20)</button></div></div>`;
};
VIEWS.sazeci=function(app){
  const id=V.id, L=ML();
  if(id){ const x=L.find(l=>l.id===id); if(x){
    app.innerHTML=`${subjTabs()}<div class="card"><h3>${esc(x.t)}</h3>${x.slides.map(s=>`<p style="margin:10px 0 2px"><b>${esc(s.h||'')}</b></p>${(s.b||[]).length?`<ul>${s.b.map(b=>`<li>${esc(b)}</li>`).join('')}</ul>`:''}`).join('')}<button class="btn sec" onclick="go('sazeci')">← Sve lekcije</button></div>`; return; } }
  app.innerHTML=`${subjTabs()}<div class="card"><h3>📚 Brzi sažeci</h3><p class="note">Samo naslovi i natuknice iz slajdova, za brzo ponavljanje uoči ispita.</p>${L.map(l=>`<button class="btn sec" style="display:block;width:100%;text-align:left;margin:4px 0" onclick="go('sazeci',{id:'${l.id}'})">${esc(l.t)}</button>`).join('')}</div>`;
};
window.DD_start=function(m){
  R.mode=m==='fc'?'fc':'gr'; R.i=0; R.ok=0; R.show=false; R.back=m==='fc'?'kartice':'greske2';
  if(m==='fc'){ const t=day(); S.fc=S.fc||{}; const all=allQ(); const due=all.filter(x=>S.fc[x.k]&&S.fc[x.k].due<=t); const fresh=all.filter(x=>!S.fc[x.k]).sort(()=>Math.random()-.5);
    R.list=due.concat(fresh).slice(0,20); }
  else R.list=Object.keys(S.lw||{}).map(getQ).filter(x=>x&&(!window.predVis||window.predVis(x.L.id))).sort(()=>Math.random()-.5).slice(0,20);
  draw();
};
/* odbrojavanje i izbornik */
function cd(){ const d=S.mdate||(window.DD_first?DD_first():'2027-06-14'); const n=Math.ceil((new Date(d)-new Date())/86400000); return n>0?`⏳ ${n} d`:''; }
const _st=subjTabs;
subjTabs=function(){ const n=Object.keys(S.lw||{}).length;
  return _st().replace(/<\/div>\s*$/,`<span class="subj" onclick="go('greske2')">🧠 Greške${n?' ('+n+')':''}</span><span class="subj" onclick="go('kartice')">🃏 Kartice</span><span class="subj" onclick="go('sazeci')">📚 Sažeci</span><span class="subj" onclick="DD_dark()">🌙</span>${cd()?`<span class="subj" onclick="go('mplan')">${cd()}</span>`:''}</div>`); };
/* offline */
try{ if('serviceWorker' in navigator && location.protocol.indexOf('http')===0) navigator.serviceWorker.register('sw.js'); }catch(e){}
})();
/* ===== Formule na jednom mjestu (iz skripti za matematiku) ===== */
(function(){
VIEWS.formule=function(app){
  const SK=window.SKRIPTE||[]; const lvl=(S.pred&&S.pred.mat)||'B';
  const base=SK.find(s=>s.id==='mat');
  const ext=lvl==='A'?['mata_1','mata_2','mata_3'].map(id=>SK.find(s=>s.id===id)).filter(Boolean):[];
  const sec=(s)=>(s.c||[]).filter(x=>!/^(Uvod|Izvori|Mješoviti)/.test(x.t)).map(x=>`<details class="card"><summary><b>${esc(x.t)}</b></summary>${x.h}</details>`).join('');
  app.innerHTML=`${subjTabs()}<div class="card"><h3>📐 Formule: Matematika ${lvl}</h3><p class="note">Sve formule iz skripti na jednom mjestu. Razinu mijenjaš u ⚙️ Predmeti. Na maturi provjeri u ispitnom katalogu (ncvvo.hr) što je dopušteno kao pomoć.</p></div>${base?sec(base):''}${ext.length?`<div class="card"><h3>Dodatno za A razinu</h3></div>${ext.map(s=>`<p class="note" style="margin:8px 4px 0"><b>${esc(s.t)}</b></p>${sec(s)}`).join('')}`:''}`;
};
const _s=subjTabs;
subjTabs=function(){ return _s().replace(/<span class="subj" onclick="DD_dark\(\)">/,`<span class="subj" onclick="go('formule')">📐 Formule</span><span class="subj" onclick="DD_dark()">`); };
})();
/* ===== Ispiti 2027.: podatci iz službenih kataloga NCVVO 2026./2027., kalendara i odluke o mjerilima ===== */
(function(){
const GR=(max,iv)=>`<table class="plan" style="width:100%"><tr><th>Ocjena</th><th>Bodovi (od ${max})</th></tr>${[['5 odličan',iv[4]],['4 vrlo dobar',iv[3]],['3 dobar',iv[2]],['2 dovoljan',iv[1]],['1 nedovoljan',iv[0]]].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</table>`;
const X=window.EXAM_X={
 psi:{n:'🧠 Psihologija',d:'petak, 11. 6. 2027., 9:00',h:'<p><b>90 min</b> bez stanke · <b>44 zadatka</b> · <b>54 boda</b></p><ul><li>27 višestrukog izbora = 27 b</li><li>12 kratkih odgovora = 12 b</li><li>5 produženih odgovora = 15 b (do 3 b po zadatku)</li></ul><p>Područja: A znanstveno-istraživački pristup 6 zad. (8 b) · B „ja“ 28 zad. (34 b) · C „ja i drugi“ 10 zad. (12 b).</p>',g:GR(54,['0 – 16,19','16,20 – 26,99','27,00 – 37,79','37,80 – 45,89','45,90 – 54,00'])},
 pig:{n:'🏛️ Politika i gospodarstvo',d:'ponedjeljak, 14. 6. 2027., 9:00',h:'<p><b>90 min</b> · najviše <b>53 boda</b>. Strukturu zadataka provjeri u katalogu na ncvvo.hr.</p>',g:GR(53,['0 – 15,89','15,90 – 26,49','26,50 – 37,09','37,10 – 45,04','45,05 – 53,00'])},
 hj:{n:'📘 Hrvatski jezik',d:'srijeda, 16. 6. 2027., 9:00 (test + sažetak) i četvrtak, 17. 6. 2027., 9:00 (esej)',h:'<p>1. dan: test <b>100 min</b> + sažetak <b>80 min</b>. 2. dan: esej <b>160 min</b>. Ukupno <b>110 bodova</b>.</p><ul><li>Test: 58 zadataka višestrukog izbora = 62 b (književni tekstovi 20, neknjiževni 10, teorija i povijest književnosti 12, ustroj jezika 15, primjena ustroja jezika 5)</li><li>Sažetak = 18 b</li><li>Interpretacijski školski esej = 30 b (najmanje 440 riječi; ne vrednuje se ako ima premalo riječi, nečitak je ili je pisan velikim tiskanim slovima)</li></ul><p>Ispit se ne može položiti ako ne pristupiš svim trima cjelinama. Prag: esej 26,67 %, test + sažetak 31,25 %.</p><p><b>Djela za esej 2027.:</b> Camus, <i>Stranac</i>; Dostojevski, <i>Zločin i kazna</i>; Držić, <i>Novela od Stanca</i>; Matoš, izbor iz novela (Camao, Cvijet sa raskršća, Kip domovine leta 188*); Shakespeare, <i>Hamlet</i>; Šimić, izbor iz poezije.</p>',g:GR(110,['0 – 32,99','33,00 – 54,99','55,00 – 76,99','77,00 – 93,49','93,50 – 110,00'])},
 engA:{n:'🇬🇧 Engleski jezik, viša razina (A)',d:'petak, 18. 6. 2027., 9:00',h:'<p><b>180 min</b> (čitanje 70 + slušanje oko 35 + pisanje 75) · <b>85 bodova</b></p><ul><li>Čitanje 40 b · Slušanje 25 b · Pisanje 20 b, svaka cjelina vrijedi 1/3 rezultata</li><li>Rezultat = (Č/40 + S/25 + P/20) × 85/3</li></ul><p>Esej se boduje po 4 kriterija: izvršenje zadatka, koherencija i kohezija, vokabular, gramatika. Za prekratak tekst oduzimaju se bodovi (170–199 riječi: −1, 140–169: −2, 110–139: −3, 70–109: −4; ispod 70 riječi 0 bodova). Tekst pisan velikim tiskanim slovima ili nečitak = 0 bodova.</p>',g:GR(85,['0 – 25,49','25,50 – 42,49','42,50 – 59,49','59,50 – 72,24','72,25 – 85,00'])},
 engB:{n:'🇬🇧 Engleski jezik, osnovna razina (B)',d:'petak, 18. 6. 2027., 9:00',h:'<p><b>105 min</b> (čitanje + pisanje 75, slušanje oko 30) · <b>60 bodova</b></p><ul><li>Čitanje 30 b (40 %) · Pisanje 10 b (30 %) · Slušanje 20 b (30 %)</li><li>Rezultat = [0,4·Č/30 + 0,3·P/10 + 0,3·S/20] × 60</li></ul><p>Pisanje (poruka) ima 2 kriterija: izvršenje zadatka i jezik. Ako jasno odgovoriš samo na dvije odrednice, najviše je 7 b, a na jednu najviše 4 b. Prekratak tekst: 65–79 riječi −1, 50–64 −2, 36–49 −3.</p>',g:GR(60,['0 – 17,99','18,00 – 29,99','30,00 – 41,94','42,00 – 50,99','51,00 – 60,00'])},
 matA:{n:'📐 Matematika, viša razina (A)',d:'četvrtak, 24. 6. 2027., 9:00',h:'<p><b>180 min</b> bez stanke · <b>45 zadataka</b> · <b>60 bodova</b></p><ul><li>20 višestrukog izbora = 20 b</li><li>19 kratkih odgovora = 24 b</li><li>6 produženih odgovora = 16 b</li></ul><p>Udjeli: brojevi 10 %, algebra i funkcije 50 %, oblik i prostor 15 %, mjerenje 20 %, podatci, statistika i vjerojatnost 5 %. Netočni odgovori ne donose negativne bodove. U produženim zadatcima boduju se svi ispravno provedeni koraci.</p>',g:GR(60,['0 – 14,99','15,00 – 29,99','30,00 – 41,99','42,00 – 50,99','51,00 – 60,00'])},
 matB:{n:'📐 Matematika, osnovna razina (B)',d:'četvrtak, 24. 6. 2027., 9:00',h:'<p><b>150 min</b> bez stanke · <b>35 zadataka</b> · <b>40 bodova</b></p><ul><li>20 višestrukog izbora = 20 b</li><li>15 kratkih odgovora = 20 b</li></ul><p>Udjeli: brojevi 20 %, algebra i funkcije 40 %, oblik i prostor 15 %, mjerenje 15 %, podatci, statistika i vjerojatnost 10 %. Netočni odgovori ne donose negativne bodove.</p>',g:GR(40,['0 – 9,99','10,00 – 19,99','20,00 – 27,99','28,00 – 33,99','34,00 – 40,00'])}
};
function mine(){ const p=S.pred||{hj:true,eng:'B',mat:'B',izb:[]}; const o=['hj']; o.push(p.eng==='A'?'engA':'engB'); o.push(p.mat==='A'?'matA':'matB'); (p.izb||[]).forEach(k=>{ if(X[k]) o.push(k); }); return o; }
window.DD_first=function(){ const D={psi:'2027-06-11',pig:'2027-06-14',hj:'2027-06-16',engA:'2027-06-18',engB:'2027-06-18',matA:'2027-06-24',matB:'2027-06-24'}; return mine().map(k=>D[k]||(X[k]&&X[k].iso)).filter(Boolean).sort()[0]||'2027-06-14'; };
VIEWS.ispit2027=function(app){
  app.innerHTML=`${subjTabs()}<div class="card"><h3>📅 Ispiti 2027.</h3><p class="note">Podatci iz službenih ispitnih kataloga NCVVO-a za 2026./2027., kalendara prvog roka i odluke o mjerilima ocjenjivanja.</p><p><b>Prijava ispita:</b> 1. 12. 2026. – 15. 2. 2027.<br><b>Objava rezultata:</b> 7. 7. 2027. · <b>rok za prigovore:</b> 9. 7. 2027.<br><b>Konačni rezultati i svjedodžbe:</b> 16. 7. 2027. · <b>podjela:</b> 19. 7. 2027.</p></div>${mine().map(k=>{const x=X[k];return `<details class="card"><summary><b>${x.n}</b><br><span class="note">${x.d}</span></summary>${x.h}<p><b>Ljestvica ocjena</b></p>${x.g}</details>`;}).join('')}<p class="note">Za pojedinosti uvijek provjeri katalog na ncvvo.hr.</p>`;
};
const _s2=subjTabs;
subjTabs=function(){ return _s2().replace(/<span class="subj" onclick="go\('formule'\)">/,`<span class="subj" onclick="go('ispit2027')">📅 Ispit 2027.</span><span class="subj" onclick="go('formule')">`); };
})();

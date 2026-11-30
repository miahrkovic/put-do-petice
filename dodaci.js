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
function cd(){ const d=S.mdate||'2027-06-14'; const n=Math.ceil((new Date(d)-new Date())/86400000); return n>0?`⏳ ${n} d`:''; }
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

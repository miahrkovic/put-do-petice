/* ===== GitHub verzija: profili, ispis, samoprocjena ===== */
"use strict";
function profiles(){ try{ return JSON.parse(localStorage.getItem('mp_profiles')||'[]'); }catch(e){ return []; } }
function setProfile(name){ try{ const p=profiles(); if(!p.includes(name)){ p.push(name); localStorage.setItem('mp_profiles',JSON.stringify(p)); } localStorage.setItem('mp_current',name); }catch(e){} location.reload(); }
function delProfile(name){ if(!confirm('Obrisati profil „'+name+'“ i sav njegov napredak?')) return; try{ localStorage.setItem('mp_profiles',JSON.stringify(profiles().filter(x=>x!==name))); localStorage.removeItem('maturaPetica_v1:'+name); if(localStorage.getItem('mp_current')===name) localStorage.removeItem('mp_current'); }catch(e){} location.reload(); }
VIEWS.profil=function(app){
  const p=profiles();
  app.innerHTML=`<div class="card hero"><h2>Put do petice 🎯</h2><div class="muted">Priprema za državnu maturu 2027.: Hrvatski, Matematika (B), Engleski (B)</div></div>
  <div class="card"><h2>Tko uči? 👋</h2><p class="muted">Svaka ima svoj profil, bodove i napredak. Sve se sprema na ovom uređaju.</p>
   ${p.map(n=>`<div class="step" onclick="setProfile('${esc(n).replace(/'/g,"\\'")}')"><div class="n">${esc(n[0]||'?').toUpperCase()}</div><div><b>${esc(n)}</b><small>Nastavi</small></div><span class="p" onclick="event.stopPropagation();delProfile('${esc(n).replace(/'/g,"\\'")}')">🗑️</span></div>`).join('')}
   <div class="row mt"><input type="text" id="pn" placeholder="Tvoje ime" maxlength="24" onkeydown="if(event.key==='Enter'&&this.value.trim())setProfile(this.value.trim())"><button class="btn" onclick="const v=document.getElementById('pn').value.trim();if(v)setProfile(v)">Kreni</button></div></div>`;
};
/* ispis: novi prozor + print, ili preuzimanje */
window.offerDownload=async function(html,filename){
  try{ const w=window.open('','_blank'); if(w){ w.document.open(); w.document.write(html.replace('</body>','<script>setTimeout(()=>window.print(),600)<\/script></body>')); w.document.close(); return true; } }catch(e){}
  try{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([html],{type:'text/html'})); a.download=filename; document.body.appendChild(a); a.click(); a.remove(); return true; }catch(e){ toast('Ispis nije uspio.'); return false; }
};
/* samoprocjena eseja po opisniku */
const RUB=[
 ["Središnja tvrdnja (teza)",["nema razvijene teze (esej se ne boduje)","vrlo općenita, moguće sadržajne pogreške","točna, ali općenita","jasna, točna, pokazuje razumijevanje cijelog djela"]],
 ["Argumentacija",["nema argumentacije","jedan razvijen ili slabi argumenti","općeniti argumenti, djelomično potkrijepljeni","2–3 dobro objašnjena argumenta s citatima i primjerima"]],
 ["Povezanost teksta",["nije u tri dijela","vrlo općenit uvod i zaključak","uvod, razrada i zaključak nisu sasvim jasno povezani","jasno povezani i logični uvod, razrada, zaključak"]],
 ["Upotreba rječnika",["neprimjeren","ograničen, uglavnom opći rječnik","primjeren","bogat, točni stručni pojmovi"]],
 ["Pravopis i gramatika",["netočno","djelomično točno","uglavnom točno","točno"]]
];
function selfgradeHTML(m,ti,key){
  const t=m.tasks[ti];
  return `${taskHTML(t)}<div class="row"><button class="btn sec" onclick="sgPrint()">🖨️ Ispiši knjižicu za esej</button></div>${timerHTML(160)}
  <div class="card mt"><h3>Samoprocjena po službenom opisniku</h3><p class="note">Kad napišeš esej, pročitaj ga kao ocjenjivač i iskreno odaberi razinu za svaku kategoriju. Još je bolje ako te ocijeni prijateljica!</p>
  <label class="rad"><input type="checkbox" id="wc440"><span>Esej ima najmanje 396 riječi (440 − 10 %)</span></label>
  ${RUB.map((r,i)=>`<h4 style="margin:12px 0 4px">${r[0]}</h4>${r[1].map((d,v)=>`<label class="rad"><input type="radio" name="r${i}" value="${v}"><span><b>${v}</b> – ${esc(d)}</span></label>`).join('')}`).join('')}
  <button class="btn full gold mt" onclick="sgScore('${key}')">Izračunaj bodove</button><div id="fb"></div></div>`;
}
window.sgPrint=function(){ const m=findModule(V.id); const fake={lit:[],nelit:[],teor:[],jez:[],z58:{text:'',items:[]},saz:{title:'',text:''},key:{},esej:{w:m.id,t:V.t||0}}; offerDownload(examHTML(fake,'esej'),'esej-'+m.id+'.html'); };
window.sgScore=function(key){
  const v=RUB.map((_,i)=>{const e=document.querySelector(`input[name=r${i}]:checked`);return e?+e.value:null;});
  if(v.some(x=>x===null)){ document.getElementById('fb').innerHTML='<p class="bad">Odaberi razinu za svih 5 kategorija.</p>'; return; }
  let raw=v.reduce((a,b)=>a+b,0); const okW=document.getElementById('wc440').checked; if(v[0]===0||!okW) raw=0; const tot=raw*2;
  award(key,tot,'za esej'); const weak=RUB.filter((_,i)=>v[i]<3).map(r=>r[0]);
  document.getElementById('fb').innerHTML=`<div class="card mt"><p class="grade">${tot}/30</p><p class="center">Procjena ocjene: <b>${toGrade30(tot)}</b></p>${!okW?'<p class="bad center">Premalo riječi: esej se na maturi ne bi bodovao.</p>':''}${weak.length?`<p><b>Poradi na:</b> ${esc(weak.join(', '))}. Pogledaj lekciju „Kako napisati esej za 5“.</p>`:'<p>Sve kategorije na najvišoj razini! 🎉</p>'}</div>`;
};
VIEWS.selfgrade=function(app){ const m=findModule(V.id), ti=V.t||0;
  app.innerHTML=`<div class="card"><h2>${m.em} Esej na papiru</h2><p class="muted">Najmanje 440 riječi, 160 minuta, kemijska olovka, bez bilješki.</p>${taskPicker(m,ti,'selfgrade')}${selfgradeHTML(m,ti,'E:'+m.id)}</div>`; };
VIEWS.probna=function(app){
  if(!V.id){const w=WORKS[Math.floor(Math.random()*WORKS.length)];V.id=w.id;V.t=Math.floor(Math.random()*w.tasks.length);}
  const m=findModule(V.id);
  app.innerHTML=`<div class="card"><h2>📝 Probni esej</h2><p class="muted">Nasumično djelo i zadatak, kao na ispitu.</p><div class="row"><button class="btn sec small" onclick="go('probna')">🎲 Drugi zadatak</button></div><h3>${m.em} ${esc(m.author)}: ${esc(m.title)}</h3>${selfgradeHTML(m,V.t,'PROBNA')}</div>`; };
/* velika probna bez AI-ja: III. i IV. dio testa + esej */
function buildLocalExam(){ const w=WORKS[Math.floor(Math.random()*WORKS.length)]; const ex={id:'l'+Date.now(),created:new Date().toLocaleDateString('hr-HR'),teor:bankTheory(),jez:bankJezik(),esej:{w:w.id,t:Math.floor(Math.random()*2)},answers:{}}; const key={}; let n=1; [...ex.teor,...ex.jez].forEach(q=>{key[n++]=LET[q.a];}); ex.key=key; return ex; }
function localExamHTML(ex){
  const w=WORKS.find(x=>x.id===ex.esej.w), t=w.tasks[ex.esej.t];
  const head=(sub,knj)=>`<div class="page cover"><div class="small">PROBNA MATURA ZA VJEŽBU · nije službeni ispit NCVVO-a</div><h2>DRŽAVNA MATURA</h2><h1>HRVATSKI JEZIK</h1><h2>${sub}</h2><h2><b>${knj}</b></h2><div class="stick">mjesto za identifikacijsku naljepnicu</div>`;
  const foot=`<div class="foot">Probna matura izrađena za vježbu · Put do petice</div></div>`;
  let n=1; let h=head('Čitanje, književnost i hrvatski jezik (III. i IV. dio)','Ispitna knjižica 1')+`<div class="box"><b>UPUTE</b><ol><li>Ova vježba sadrži dijelove III. (teorija i povijest književnosti) i IV. (hrvatski jezik): 27 zadataka, oko 45 minuta. Za dijelove s polaznim tekstovima rješavaj stare ispite s ncvvo.hr.</li><li>Odgovore označite znakom <b>X</b> na listu za odgovore. Točan je samo jedan odgovor.</li><li>Pišite kemijskom olovkom plave ili crne boje.</li><li><b>Ispravljanje:</b> pogrešan odgovor precrtajte i stavite u zagrade, upišite točan i parafirajte.</li></ol></div>${foot}<div class="page"><h3>III. TEORIJA I POVIJEST KNJIŽEVNOSTI</h3>`;
  ex.teor.forEach(q=>{h+=qBlock(q,n++);}); h+=`<h3>IV. HRVATSKI JEZIK</h3>`; ex.jez.forEach(q=>{h+=qBlock(q,n++);}); h+=`</div>`;
  const rows=Array.from({length:27},(_,i)=>String(i+1));
  const col=a=>`<table class="ans"><tr><td class="n"></td>${[...LET].map(l=>`<td class="n">${l}</td>`).join('')}</tr>${a.map(r=>`<tr><td class="n">${r}</td>${'<td></td>'.repeat(4)}</tr>`).join('')}</table>`;
  h+=`<div class="page"><h2 class="center">LIST ZA ODGOVORE</h2><div class="stick" style="height:18mm">naljepnica</div><div class="cols">${col(rows.slice(0,14))}${col(rows.slice(14))}</div></div>`;
  h+=essayBooklet(w,t,head,foot);
  h+=`<div class="page"><h2>KLJUČ</h2><table class="ans">${rows.map(r=>`<tr><td class="n">${r}</td><td>${ex.key[r]}</td></tr>`).join('')}</table><p class="small">Esej ocijeni samoprocjenom u aplikaciji.</p></div>`;
  return `<!DOCTYPE html><html lang="hr"><head><meta charset="utf-8"><title>Probna matura – Hrvatski</title><style>${PRINT_CSS}</style></head><body>${h}</body></html>`;
}
let LEX=null;
VIEWS.velika=function(app){
  const list=S.localExams||[];
  if(V.id){ LEX=list.find(e=>e.id===V.id); }
  if(V.id&&LEX){ const ex=LEX, w=WORKS.find(x=>x.id===ex.esej.w);
    app.innerHTML=`<div class="card"><h2>📄 Probna od ${esc(ex.created)}</h2><button class="btn full" onclick="offerDownload(localExamHTML(LEX),'probna-HJ.html')">🖨️ Ispiši</button></div>
    <div class="card"><h3>Test: upiši odgovore</h3><div class="anssheet">${Object.keys(ex.key).map(k=>`<div class="ar"><b>${k}</b>${[...LET].map(l=>`<span class="ab ${ex.answers[k]===l?'sel':''} ${ex.score!=null?(ex.key[k]===l?'ok':(ex.answers[k]===l?'no':'')):''}" onclick="LEX.answers['${k}']=LEX.answers['${k}']==='${l}'?undefined:'${l}';save();render()">${l}</span>`).join('')}</div>`).join('')}</div>
    <button class="btn full mt" onclick="let s=0;Object.keys(LEX.key).forEach(k=>{if(LEX.answers[k]===LEX.key[k])s++;});LEX.score=s;award('X:velika',Math.round(s/27*100),'za test');save();render()">Izračunaj</button>${ex.score!=null?`<p class="grade">${ex.score}/27</p>`:''}</div>
    <div class="card"><h3>Esej: ${esc(w.author)}, ${esc(w.title)}</h3><button class="btn" onclick="go('selfgrade',{id:'${w.id}',t:${ex.esej.t}})">Samoprocjena eseja</button></div>`; return; }
  app.innerHTML=`<div class="card"><h2>🖨️ Probna matura za ispis</h2><p>Naslovnica s uputama, teorija i povijest književnosti, hrvatski jezik (27 zadataka), list za odgovore, knjižica za esej sa stranicama s crtama i ključ.</p>
   <div class="box">Za dijelove s polaznim tekstovima i za sažetak rješavaj <b>prave stare ispite</b> s <a href="https://www.ncvvo.hr" target="_blank">ncvvo.hr</a>: isprintaj ih i rješavaj na isti način.</div>
   <button class="btn full gold" onclick="const e=buildLocalExam();S.localExams=(S.localExams||[]);S.localExams.push(e);if(S.localExams.length>10)S.localExams=S.localExams.slice(-10);save();go('velika',{id:e.id})">✨ Napravi novu probnu</button>
   ${list.length?`<h3>Tvoje probne</h3>${list.slice().reverse().map(e=>`<div class="step" onclick="go('velika',{id:'${e.id}'})"><div class="n">📄</div><div><b>Probna od ${esc(e.created)}</b><small>${e.score!=null?e.score+'/27':'Nije ocijenjena'}</small></div></div>`).join('')}`:''}</div>`;
};
/* gate */
const _home=VIEWS.home;
VIEWS.home=function(app){ if(!window.PROFILE) return VIEWS.profil(app); _home(app); app.insertAdjacentHTML('beforeend',`<p class="note center">Profil: <b>${esc(window.PROFILE)}</b> · <a href="#" onclick="event.preventDefault();localStorage.removeItem('mp_current');location.reload()">promijeni</a></p>`); };

document.head.insertAdjacentHTML('beforeend','<style>.rad{display:flex;gap:10px;align-items:flex-start;margin:6px 0;cursor:pointer}.rad input{margin-top:5px}</style>');

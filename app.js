/* ===== Put do petice – logika ===== */
"use strict";
const STANDALONE=!!window.STANDALONE;
const LS_KEY="maturaPetica_v1"+(window.PROFILE?":"+window.PROFILE:"");
const AIT=h=>STANDALONE?"":h;
let S={done:{},best:{},essays:{},errs:[],wrong:[],days:{},exams:[],pig:"ne",calc:{},ver:0};
try{const l=JSON.parse(localStorage.getItem(LS_KEY)||"null");if(l)S=Object.assign(S,l);}catch(e){}
let db=null,uid=null,sample=null,downloads=null,saveBusy=false,saveAgain=false;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const words=t=>(String(t||'').trim().match(/[A-Za-zÀ-žČčĆćŠšĐđŽž0-9'-]+/g)||[]).length;
const LET="ABCD";
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=(a,n)=>shuffle(a).slice(0,n);
const todayStr=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,'0')+"-"+String(d.getDate()).padStart(2,'0');};

/* ---------- capabilities ---------- */
async function initCaps(){
  if(STANDALONE) return;
  try{ if(!(window.claude&&claude.use)) return;
    const [s,u,d,dl]=await Promise.all([claude.use("sample"),claude.use("user"),claude.use("db"),claude.use("downloads")]);
    sample=s; db=d; downloads=dl;
    if(u&&d){ try{uid=await u.id();}catch(e){} }
    if(db&&uid){
      const snap=await db.doc("data/users/"+uid+"/progress").get();
      if(snap.exists){const dd=snap.data(); if(dd&&(dd.ver||0)>(S.ver||0)){S=Object.assign({done:{},best:{},essays:{},errs:[],wrong:[],days:{},exams:[],calc:{}},JSON.parse(JSON.stringify(dd)));saveLocal();}}
      try{ const ex=await db.doc("data/users/"+uid+"/probne").collection("list").get(); EXAMS_REMOTE=ex.docs.map(x=>x.data()); }catch(e){}
    }
    render();
  }catch(e){console.log("caps",e);}
}
let EXAMS_REMOTE=[];
function saveLocal(){try{localStorage.setItem(LS_KEY,JSON.stringify(S));}catch(e){}}
async function save(){
  S.ver=Date.now(); saveLocal();
  if(!(db&&uid)) return;
  if(saveBusy){saveAgain=true;return;}
  saveBusy=true;
  try{await db.doc("data/users/"+uid+"/progress").set(JSON.parse(JSON.stringify(S)));}catch(e){console.log("save",e);}
  saveBusy=false; if(saveAgain){saveAgain=false;save();}
}
async function ensureSample(){ if(sample) return sample; try{ if(window.claude&&claude.use) sample=await claude.use("sample"); }catch(e){} return sample; }

/* ---------- bodovi ---------- */
const MULT={Q:5,T:2,P:3,E:5,PROBNA:10,"X:sazetak":5,"X:citanje":5,"X:jezik":5,"X:lektira":3,"X:greske":3,"X:brzi":2,"X:intervju":20,"X:biljeznica":3,"X:velika":3,"X:ponovi":3,"X:veze":5,MT:4,"X:matmix":4,"X:matfoto":10,"X:matprobna":3,"X:enggram":3,"X:engread":5,"X:englisten":5,"X:engwrite":5,"X:engprobna":3};
function points(){
  let p=0;
  for(const k in S.done) if(k.startsWith("L:")) p+=10;
  for(const [k,v] of Object.entries(S.best)){
    const pre=k.split(":")[0];
    if(MULT[k]!=null) p+=v*MULT[k]; else if(MULT[pre]!=null) p+=v*MULT[pre];
  }
  return Math.round(p);
}
function rank(p){let i=0;RANKS.forEach((x,j)=>{if(p>=x[0])i=j;});return {name:RANKS[i][1],from:RANKS[i][0],next:RANKS[i+1]};}
function streak(){let n=0;let d=new Date();for(;;){const s=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,'0')+"-"+String(d.getDate()).padStart(2,'0');if(S.days[s]){n++;d.setDate(d.getDate()-1);}else{if(n===0&&s===todayStr()){d.setDate(d.getDate()-1);continue;}break;}}return n;}
function award(key,val,label){
  const before=points();
  S.days[todayStr()]=true;
  if(key.startsWith("L:")) S.done[key]=true; else if(!(S.best[key]>=val)) S.best[key]=val;
  save(); const g=points()-before; if(g>0) toast(`+${g} bodova ${label||''}`); updPts();
}
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('show'),2400);}
function updPts(){document.getElementById('pts').textContent=points()+" 🔸 "+streak()+"🔥";}
function addErrs(list,src){ (list||[]).filter(x=>x&&x.original).forEach(x=>S.errs.push({o:x.original,f:x.fixed,w:x.why,src,d:todayStr()})); if(S.errs.length>200) S.errs=S.errs.slice(-200); save(); }
function addWrong(q){ if(!S.wrong.some(w=>w.q===q.q)) S.wrong.push({q:q.q,o:q.o,a:q.a,e:q.e||''}); if(S.wrong.length>120) S.wrong=S.wrong.slice(-120); }
function removeWrong(q){ S.wrong=S.wrong.filter(w=>w.q!==q.q); }

/* ---------- nav ---------- */
let V={v:"home"};
function go(v,extra){ stopTimer(); if(v!=='citq') QZ=null; V=Object.assign({v},extra||{}); render(); window.scrollTo(0,0); }
function findModule(id){ return THEORY.find(t=>t.id===id)||(ESSAY_LESSON.id===id?ESSAY_LESSON:null)||(VEZE.id===id?VEZE:null)||WORKS.find(w=>w.id===id); }
const VIEWS={};
function render(){
  updPts();
  document.getElementById('back').style.visibility=V.v==="home"?"hidden":"visible";
  (VIEWS[V.v]||VIEWS.home)(document.getElementById('app'));
}

/* ---------- timer ---------- */
let TM=null;
function stopTimer(){ if(TM){clearInterval(TM.i);TM=null;} }
function timerHTML(min){ return `<div class="row"><span class="timer" id="tm">${min}:00</span><button class="btn sec" id="tbtn" onclick="startTimer(${min})">▶ Pokreni sat</button></div>`; }
function startTimer(min){
  if(TM) return; let left=min*60; const b=document.getElementById('tbtn'); if(b) b.disabled=true;
  TM={i:setInterval(()=>{ left--; const el=document.getElementById('tm'); if(!el){stopTimer();return;}
    el.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;
    if(left===15*60) toast('Još 15 minuta! Prebroji riječi i provjeri pravopis.');
    if(left===5*60) toast('Još 5 minuta!');
    if(left<=0){ stopTimer(); el.textContent='⏰ Vrijeme je isteklo!'; toast('Vrijeme je isteklo!'); } },1000)};
}

/* ---------- slike ---------- */
async function resizeImg(file){
  return new Promise((res)=>{ const img=new Image(); const url=URL.createObjectURL(file);
    img.onload=()=>{ const m=1700; let w=img.width,h=img.height; const r=Math.min(1,m/Math.max(w,h)); w=Math.round(w*r); h=Math.round(h*r);
      const c=document.createElement('canvas'); c.width=w; c.height=h; c.getContext('2d').drawImage(img,0,0,w,h);
      c.toBlob(b=>{URL.revokeObjectURL(url);res(b||file);},'image/jpeg',0.85); };
    img.onerror=()=>{URL.revokeObjectURL(url);res(file);}; img.src=url; });
}
async function getImages(inputId){ const inp=document.getElementById(inputId); if(!inp||!inp.files||!inp.files.length) return []; const out=[]; for(const f of inp.files) out.push(await resizeImg(f)); return out; }
function photoHTML(id,label){ return `<div class="photo"><label class="btn sec" for="${id}">📷 ${label||'Učitaj slike (možeš više stranica)'}</label><input type="file" id="${id}" accept="image/*" multiple style="display:none" onchange="document.getElementById('${id}_n').textContent=this.files.length?this.files.length+' slika odabrano':''"><span class="note" id="${id}_n"></span></div>`; }
async function aiJSON(prompt,opts){ const s=await ensureSample(); if(!s) throw {code:'no_ai'}; return await s.json(prompt,Object.assign({modelTier:"default"},opts||{})); }
async function imagesOK(){ const s=await ensureSample(); if(!s) return false; try{ const l=await s.limits(); return !!(l&&l.images); }catch(e){ return false; } }
function aiErr(e){ const c=e&&e.code; return `<div class="card warn">${c==='no_ai'?'Claude trenutno nije dostupan. Provjeri jesi li prijavljena i dopusti stranici da koristi Claudea kad te pita.':c==='rate_limited'?'Claude je trenutno zauzet. Pričekaj minutu pa pokušaj opet.':c==='not_granted'?'Stranica nema dopuštenje za Claudea. Dopusti ga kad te pita.':'Nije uspjelo. Tvoj tekst je spremljen, pokušaj ponovno.'}</div>`; }
function corrHTML(c){ c=(c||[]).filter(x=>x&&x.original); if(!c.length) return ''; return `<h3>✏️ Ispravci</h3>`+c.map(x=>`<div class="corr"><s>${esc(x.original)}</s> → <span class="fix">${esc(x.fixed)}</span><div class="note">${esc(x.why)}</div></div>`).join(''); }
const draftKey=k=>"draft:"+(window.PROFILE?window.PROFILE+":":"")+k;
function getDraft(k){try{return localStorage.getItem(draftKey(k))||'';}catch(e){return '';}}
function setDraft(k,v){try{localStorage.setItem(draftKey(k),v);}catch(e){}}
function wcHTML(id,min,max){ return `<div class="wc" id="${id}"></div>`; }
function setWC(id,v,min,max){ const n=words(v),el=document.getElementById(id); if(!el) return; const ok=n>=min&&(!max||n<=max); el.innerHTML=`Riječi: <b style="color:${ok?'var(--ok)':'var(--bad)'}">${n}</b> ${max?`(${min}–${max})`:`/ ${min}`}`; }

/* =========================================================
   PLANER: isti raspored kao „Moj tjedni planer“
   ========================================================= */
const P_BLAG=['2026-12-24','2026-12-25','2026-12-26','2026-12-31','2027-01-01','2027-01-06','2027-05-27'];
const P_MAT=['2027-06-14','2027-06-16','2027-06-17','2027-06-18','2027-06-24'];
const P_ODMORI=[['2026-11-18','2026-11-18'],['2026-12-24','2027-01-06'],['2027-02-22','2027-02-26'],['2027-03-25','2027-04-02'],['2027-05-27','2027-05-27'],['2027-05-22','2027-08-31']];
const pParse=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);};
const pYmd=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,'0')+"-"+String(d.getDate()).padStart(2,'0');
const pDow=d=>(d.getDay()+6)%7;
const pAdd=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
function pPrevDay2(dt,n){let x=pParse(dt),c=0;while(c<n){x=pAdd(x,-1);if(pDow(x)<5)c++;}return pYmd(x);}
function pMaturaPlan(d){
  const ds=pYmd(d),w=pDow(d); if(w>4||P_BLAG.includes(ds)||P_MAT.includes(ds)) return null;
  const P=['Hrvatski jezik','Matematika (B)','Engleski jezik (B)',...(S.pig==='da'?['Politika i gospodarstvo']:[])];
  const k=Math.round((d-pParse('2026-12-28'))/864e5), subj=P[((k%P.length)+P.length)%P.length];
  const odmor=P_ODMORI.some(([a,b])=>ds>=a&&ds<=b);
  if(ds<'2027-01-07') return (ds>='2027-01-02'&&(w===0||w===1))?{subj,dur:30}:null;
  if(ds<'2027-05-03'){ if(odmor) return (w===0||w===2)?{subj,dur:45}:null; return (w===0||w===2||w===3)?{subj,dur:45}:null; }
  if(ds<='2027-05-21') return {subj,dur:60};
  if(P_MAT.some(m=>m>ds)){ const next=P_MAT.find(m=>m>ds); const nm={'2027-06-14':'Politika i gospodarstvo','2027-06-16':'Hrvatski jezik','2027-06-17':'Hrvatski jezik (esej)','2027-06-18':'Engleski jezik (B)','2027-06-24':'Matematika (B)'}[next];
    return {subj:(next==='2027-06-14'&&S.pig!=='da')?subj:(ds>=pPrevDay2(next,3)?nm:subj),dur:120}; }
  return null;
}
function hjSessions(){
  const out=[]; for(let d=pParse('2027-01-02');pYmd(d)<='2027-06-16';d=pAdd(d,1)){ const p=pMaturaPlan(d); if(p&&p.subj.startsWith('Hrvatski')) out.push({date:pYmd(d),dur:p.dur,label:p.subj}); }
  const REV=[{t:"Probna matura: esej na papiru",go:["probna"],keys:["PROBNA"]},{t:"Bilježnica grešaka + ponovi promašena pitanja",go:["biljeznica"],keys:["X:biljeznica"]},{t:"Lektira kartice + jezik",go:["lektira"],keys:["X:lektira"]},{t:"Velika probna matura (ispis)",go:["velika"],keys:["X:velika"]},{t:"Sažetak na vrijeme",go:["sazetak"],keys:["X:sazetak"]}];
  return out.map((s,i)=>{ let u=UNITS[i]||REV[(i-UNITS.length)%REV.length];
    if(s.label==='Hrvatski jezik (esej)') u={t:"Zadnje ponavljanje: fraze, struktura, bilježnica grešaka (bez novog gradiva)",go:["biljeznica"],keys:[]};
    else if(i>=UNITS.length&&s.date>=pPrevDay2('2027-06-16',3)) u={t:"Ponavljanje za test: lektira kartice, jezik, promašena pitanja",go:["lektira"],keys:[]};
    return Object.assign({},s,{u}); });
}
function unitDone(u){ return u.keys.length>0 && u.keys.every(k=>S.done[k]||S.best[k]!=null); }
const fmtD=ds=>{const d=pParse(ds);return ['ned','pon','uto','sri','čet','pet','sub'][d.getDay()]+", "+d.getDate()+". "+(d.getMonth()+1)+".";};


/* ---------- predmeti ---------- */
function subjTabs(){ const t=[['hj','📘 Hrvatski'],['mat','📐 Matematika'],['eng','🇬🇧 Engleski']]; const p=points(),r=rank(p);
  return `<div class="subjects">${t.map(([k,l])=>`<span class="subj ${ (S.subj||'hj')===k?'on':''}" onclick="S.subj='${k}';save();go('home')">${l}</span>`).join('')}<span class="subj" onclick="go('calc')">🎓 Upis</span><span class="subj" onclick="go('plan')">🗓️ Plan</span></div>`; }
const SUBJ_NAME={hj:'Hrvatski',mat:'Matematika',eng:'Engleski'};
function subjSessions(subj){
  if(subj==='hj') return hjSessions();
  const out=[]; for(let d=pParse('2027-01-02');pYmd(d)<='2027-06-23';d=pAdd(d,1)){ const p=pMaturaPlan(d); if(p&&p.subj.startsWith(SUBJ_NAME[subj])) out.push({date:pYmd(d),dur:p.dur,label:p.subj}); }
  return out.map((s,i)=>{ let u;
    if(subj==='mat'){ const ids=MAT_UNITS[i]||(i%2?['PROBNA_MAT']:['MIX']);
      if(ids[0]==='PROBNA_MAT') u={t:"Probna matura iz Matematike (150 min, ispis)",go:["mat_probna"],keys:["X:matprobna"]};
      else if(ids[0]==='MIX') u={t:"Miješani trening + slabije teme",go:["mat_mix"],keys:["X:matmix"]};
      else u={t:ids.map(id=>matTopic(id).title).join(' + '),go:["mat_topic",{id:ids[0]}],keys:ids.map(id=>'MT:'+id)}; }
    else { u=ENG_UNITS[i]||(i%3===0?ENG_UNITS[12]:ENG_UNITS[9+(i%3)]); }
    return Object.assign({},s,{u}); });
}
function subjTodayCard(subj){
  const ss=subjSessions(subj), td=todayStr(); const cur=ss.find(s=>s.date===td), nx=ss.find(s=>s.date>td); const s=cur||nx; if(!s) return '';
  return `<div class="card today"><b>${cur?`📌 Danas ${STANDALONE?'po planu':'u planeru'}: ${SUBJ_NAME[subj]} (${cur.dur} min)`:`🗓️ Sljedeći termin ${STANDALONE?'po planu':'u planeru'}: ${fmtD(nx.date)}`}</b><p>${esc(s.u.t)} ${unitDone(s.u)?'✅':''}</p><button class="btn" onclick="go('${s.u.go[0]}',${JSON.stringify(s.u.go[1]||{}).replace(/"/g,"'")})">Otvori</button> <button class="btn sec" onclick="go('plan')">Cijeli plan</button></div>`;
}

/* =========================================================
   HOME
   ========================================================= */
function modProgress(m){ const isW=!!m.tasks; let t=isW?5:2,d=0; if(S.done["L:"+m.id])d++; if(S.best["Q:"+m.id]!=null)d++; if(isW){["T","P","E"].forEach(p=>{if(S.best[p+":"+m.id]!=null)d++;});} return [d,t]; }
function tile(m,onclick){ const [d,t]=m.id?modProgress(m):[0,0]; return `<div class="tile" onclick="${onclick||`go('mod',{id:'${m.id}'})`}"><div class="em">${m.em}</div><h4>${esc(m.author?m.author+': ':'')}${esc(m.title)}</h4><p>${esc(m.sub)}</p>${m.id?`<div class="prog">${d===t?'✅ Gotovo':`${d}/${t} koraka`}</div>`:''}</div>`; }
function todayCard(){
  const ss=hjSessions(), td=todayStr();
  const cur=ss.find(s=>s.date===td), nx=ss.find(s=>s.date>td);
  const first=ss.find(s=>!unitDone(s.u)&&s.u.keys.length);
  if(td<'2027-01-02'){ return `<div class="card today"><b>🗓️ ${STANDALONE?'Plan učenja':'Usklađeno s tvojim planerom'}</b><p>Termini za maturu počinju u siječnju. Prvi termin Hrvatskog: <b>${ss[0]?fmtD(ss[0].date):'-'}</b>. Do tada možeš krenuti s osnovama kad god želiš.</p><button class="btn" onclick="go('${first?first.u.go[0]:'plan'}',${first?JSON.stringify(first.u.go[1]||{}).replace(/"/g,"'"):'{}'})">Kreni: ${esc(first?first.u.t:'Plan')}</button></div>`; }
  const s=cur||nx; if(!s) return '';
  return `<div class="card today"><b>${cur?'📌 Danas po planu: Hrvatski ('+cur.dur+' min)':'🗓️ Sljedeći termin za Hrvatski: '+fmtD(nx.date)}</b><p>${esc(s.u.t)} ${unitDone(s.u)?'✅':''}</p><button class="btn" onclick="go('${s.u.go[0]}',${JSON.stringify(s.u.go[1]||{}).replace(/"/g,"'")})">Otvori</button> <button class="btn sec" onclick="go('plan')">Cijeli plan</button></div>`;
}
VIEWS.home=function(app){
  if(S.subj==='mat'){ VIEWS.mat_home(app); app.insertAdjacentHTML('afterbegin',subjTabs()); return; }
  if(S.subj==='eng'){ VIEWS.eng_home(app); app.insertAdjacentHTML('afterbegin',subjTabs()); return; }
  const p=points(),r=rank(p),pct=r.next?Math.round((p-r.from)/(r.next[0]-r.from)*100):100;
  app.innerHTML=subjTabs()+`
  <div class="card hero"><h2>Put do petice 🎯</h2><div class="muted">Hrvatski jezik · državna matura 2027.</div>
   <div class="rank">${r.name} · ${streak()} 🔥 dana zaredom</div><div class="bar"><div style="width:${pct}%"></div></div>
   <div class="muted small">${r.next?`Još ${r.next[0]-p} bodova do ranga „${r.next[1]}“`:'Najviši rang!'}</div></div>
  ${todayCard()}

  <div class="sec-h">⏱️ Probne mature</div>
  <div class="grid">
   ${tile({em:"🖨️",title:"Velika probna matura za ispis",sub:"Sve 3 knjižice, list za odgovore, upute, kao na pravoj maturi"},"go('velika')")}
   ${tile({em:"📝",title:"Probni esej",sub:"160 minuta, na papiru, slikaj i predaj"},"go('probna')")}
  </div>
  <div class="sec-h">1. Osnove književnosti</div><div class="grid">${THEORY.map(m=>tile(m)).join('')}</div>
  <div class="sec-h">2. Esej</div><div class="grid">${tile(ESSAY_LESSON)}${tile(VEZE)}
   ${AIT(tile({em:"🔎",title:"Pronađi greške u eseju",sub:"Ocijeni tuđi esej očima ocjenjivača"},"go('greske')"))}
   ${AIT(tile({em:"⚡",title:"Brzi trening (10 min)",sub:"Uvod, zaključak ili tri teze"},"go('brzi')"))}
   ${AIT(tile({em:"🎙️",title:"Intervju s likom",sub:"Pitaj Hamleta, Raskoljnikova, Meursaulta…"},"go('intervju')"))}</div>
  <div class="sec-h">3. Djela za esej 2027.</div><div class="grid">${WORKS.map(m=>tile(m)).join('')}</div>
  <div class="sec-h">4. Sažetak i test</div><div class="grid">
   ${AIT(tile({em:"🗜️",title:"Sažetak",sub:"Tekst kao na maturi, 80 min, 200–250 riječi"},"go('sazetak')"))}
   ${tile({em:"🔤",title:"Jezik",sub:"Pravopis, gramatika, rečenice"},"go('jezik')")}
   ${tile({em:"🃏",title:"Lektira kartice",sub:"Svih 21 obvezatno djelo za test"},"go('lektira')")}
   ${AIT(tile({em:"👓",title:"Čitanje s razumijevanjem",sub:"Tekst i pitanja kao u testu"},"go('citanje')"))}
   ${tile({em:"🔁",title:"Ponovi promašena pitanja",sub:`${S.wrong.length} pitanja čeka`},"go('ponovi')")}
   ${AIT(tile({em:"📒",title:"Bilježnica grešaka",sub:`${S.errs.length} spremljenih ispravaka`},"go('biljeznica')"))}</div>
  <p class="note">${db&&uid?'Napredak se sprema na tvoj račun i vidiš ga na svakom uređaju.':'Napredak se sprema u ovom pregledniku.'}</p>`;
};

/* ---------- PLAN ---------- */
VIEWS.plan=function(app){
  const subj=S.subj||'hj', ss=subjSessions(subj), td=todayStr();
  app.innerHTML=subjTabs()+`<div class="card"><h2>🗓️ Plan: ${SUBJ_NAME[subj]}${STANDALONE?'':', usklađen s planerom'}</h2>
   <p class="muted">${STANDALONE?'Predloženi raspored: od siječnja tri termina tjedno za maturu (pon, sri, čet), a predmeti se izmjenjuju. Ako preskočiš termin, samo nastavi sa sljedećom jedinicom.':'Termine računam isto kao „Moj tjedni planer“: svaki predmet dolazi otprilike svaki treći termin za maturu. Ako u planeru nešto pomakneš ili dodaš izostanak, termin se ovdje ne pomiče, pa samo nastavi sa sljedećom jedinicom.'}</p>
   <label class="row" style="${STANDALONE?'display:none':''}"><input type="checkbox" ${S.pig==='da'?'checked':''} onchange="S.pig=this.checked?'da':'ne';save();render()"> U planeru učim i Politiku i gospodarstvo</label>
   <table class="plan">${ss.map(s=>`<tr class="${s.date===td?'cur':''}"><td>${fmtD(s.date)}<br><span class="note">${s.dur} min</span></td><td>${esc(s.u.t)}</td><td>${unitDone(s.u)?'✅':`<button class="btn sec small" onclick="go('${s.u.go[0]}',${JSON.stringify(s.u.go[1]||{}).replace(/"/g,"'")})">Otvori</button>`}</td></tr>`).join('')}</table>
   <p class="note">Datumi mature: Hrvatski 16. i 17. 6., Engleski 18. 6., Matematika 24. 6. 2027.</p></div>`;
};

/* ---------- KALKULATOR ---------- */
VIEWS.calc=function(app){
  const c=Object.assign({pros:4.0,hj:60,mat:50,eng:70,dod:0},S.calc||{});
  app.innerHTML=`<div class="card"><h2>🎓 Kalkulator bodova za upis</h2>
   <p class="muted">Rani i predškolski odgoj i obrazovanje, Učiteljski fakultet Zagreb. Udjeli prema neslužbenom izvoru (gradivo.hr): prosjek 25 %, Hrvatski 30 %, Matematika B 25 %, Engleski B 10 %, a ostatak je vjerojatno dodatna provjera. <b>Provjeri na postani-student.hr.</b></p>
   <div class="calc">
    <label>Prosjek ocjena (sva 4 razreda)<input type="number" step="0.01" min="2" max="5" id="c_pros" value="${c.pros}"></label>
    <label>Hrvatski, % na maturi<input type="number" min="0" max="100" id="c_hj" value="${c.hj}"></label>
    <label>Matematika B, % na maturi<input type="number" min="0" max="100" id="c_mat" value="${c.mat}"></label>
    <label>Engleski B, % na maturi<input type="number" min="0" max="100" id="c_eng" value="${c.eng}"></label>
    <label>Dodatna provjera, % (ako postoji)<input type="number" min="0" max="100" id="c_dod" value="${c.dod}"></label>
   </div><button class="btn full" onclick="calcRun()">Izračunaj</button><div id="cres"></div></div>`;
  calcRun(true);
};
window.calcRun=function(silent){
  const g=id=>+document.getElementById(id).value||0;
  const c={pros:g('c_pros'),hj:g('c_hj'),mat:g('c_mat'),eng:g('c_eng'),dod:g('c_dod')}; S.calc=c; if(!silent) save();
  const prosB=Math.max(0,Math.min(1,c.pros/5))*250, hj=c.hj/100*300, mat=c.mat/100*250, eng=c.eng/100*100, dod=c.dod/100*100;
  const tot=prosB+hj+mat+eng+dod;
  document.getElementById('cres').innerHTML=`<div class="card" style="margin-top:12px"><p class="grade">${Math.round(tot)}<span style="font-size:1.2rem"> / 1000</span></p>
   <table><tr><td>Prosjek ocjena</td><td>${Math.round(prosB)} / 250</td></tr><tr><td>Hrvatski</td><td>${Math.round(hj)} / 300</td></tr><tr><td>Matematika B</td><td>${Math.round(mat)} / 250</td></tr><tr><td>Engleski B</td><td>${Math.round(eng)} / 100</td></tr><tr><td>Dodatna provjera</td><td>${Math.round(dod)} / 100</td></tr></table>
   <p class="note">Okvirni izračun: sustav na postani-student.hr točno preračunava prosjek i rezultate mature, pa se brojke mogu malo razlikovati. Svakih +10 % iz Hrvatskog donosi oko 30 bodova, a iz Matematike oko 25.</p></div>`;
};

/* =========================================================
   MODULI (lekcija, kviz, teza, odlomak, esej)
   ========================================================= */
VIEWS.mod=function(app){
  const m=findModule(V.id), isW=!!m.tasks, st=c=>c?'done':'';
  let h=`<div class="card"><div style="font-size:2rem">${m.em}</div><h2>${esc(m.author?m.author+': ':'')}${esc(m.title)}</h2><div class="muted">${esc(m.sub)}</div></div><div class="steps">
   <div class="step ${st(S.done['L:'+m.id])}" onclick="go('lesson',{id:'${m.id}'})"><div class="n">1</div><div><b>Lekcija</b><small>${isW?'Djelo, likovi, teme, mapa, citati':'Pročitaj i zapamti'}</small></div><span class="p">+10</span></div>
   <div class="step ${st(S.best['Q:'+m.id]!=null)}" onclick="go('quiz',{id:'${m.id}'})"><div class="n">2</div><div><b>Kviz</b><small>${S.best['Q:'+m.id]!=null?`Najbolje: ${S.best['Q:'+m.id]}/${m.quiz.length}`:`${m.quiz.length} pitanja`}</small></div><span class="p">do +${m.quiz.length*5}</span></div>`;
  if(isW&&STANDALONE) h+=`<div class="step ${st(S.best['E:'+m.id]!=null)}" onclick="go('selfgrade',{id:'${m.id}'})"><div class="n">3</div><div><b>Esej na papiru + samoprocjena</b><small>${S.best['E:'+m.id]!=null?`Najbolje: ${S.best['E:'+m.id]}/30`:'Ispiši knjižicu, napiši esej, ocijeni se po opisniku'}</small></div><span class="p">do +150</span></div>`;
  if(isW&&!STANDALONE) h+=`
   <div class="step ${st(S.best['T:'+m.id]!=null)}" onclick="go('thesis',{id:'${m.id}'})"><div class="n">3</div><div><b>Napiši tezu</b><small>${S.best['T:'+m.id]!=null?`Najbolje: ${S.best['T:'+m.id]}/10`:'Jedna rečenica, Claude je ocijeni'}</small></div><span class="p">do +20</span></div>
   <div class="step ${st(S.best['P:'+m.id]!=null)}" onclick="go('para',{id:'${m.id}'})"><div class="n">4</div><div><b>Napiši jedan odlomak</b><small>${S.best['P:'+m.id]!=null?`Najbolje: ${S.best['P:'+m.id]}/10`:'Tvrdnja – dokaz – objašnjenje'}</small></div><span class="p">do +30</span></div>
   <div class="step ${st(S.best['E:'+m.id]!=null)}" onclick="go('essay',{id:'${m.id}'})"><div class="n">5</div><div><b>Cijeli esej</b><small>${S.best['E:'+m.id]!=null?`Najbolje: ${S.best['E:'+m.id]}/30`:'Na papiru ili ovdje, ocjena kao na maturi'}</small></div><span class="p">do +150</span></div>`;
  app.innerHTML=h+`</div>`;
};
function mapSVG(map){
  if(!map) return ''; const n=map.n.length, W=620, H=n>5?440:340, cx=W/2, cy=H/2, RX=W/2-72, RY=H/2-34;
  let lines='',nodes='';
  map.n.forEach((x,i)=>{ const a=-Math.PI/2+i*2*Math.PI/n, x2=cx+RX*Math.cos(a), y2=cy+RY*Math.sin(a);
    lines+=`<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#d9cdbd" stroke-width="2"/>`;
    nodes+=`<g><rect x="${x2-62}" y="${y2-22}" width="124" height="44" rx="10" fill="#fff" stroke="#7b2d3b" stroke-width="1.5"/><text x="${x2}" y="${y2-5}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1f2433">${esc(x[0])}</text><text x="${x2}" y="${y2+11}" text-anchor="middle" font-size="9.5" fill="#6d6f7d">${esc(x[1].length>26?x[1].slice(0,25)+'…':x[1])}</text></g>`; });
  return `<h3>🕸️ Mapa likova</h3><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">${lines}<circle cx="${cx}" cy="${cy}" r="46" fill="#7b2d3b"/><text x="${cx}" y="${cy+5}" text-anchor="middle" font-size="14" font-weight="800" fill="#fff">${esc(map.c)}</text>${nodes}</svg><ul class="note">${map.n.map(x=>`<li><b>${esc(x[0])}</b>: ${esc(x[1])}</li>`).join('')}</ul>`;
}
function quotesHTML(q){ if(!q) return ''; return `<h3>💬 Ključni citati i trenutci za pamćenje</h3>`+q.map(x=>`<div class="qcard"><div class="qt">„${esc(x.t)}“</div><div class="note">${esc(x.e)}</div></div>`).join('')+`<p class="note">Citati su navedeni prema smislu; na ispitu citiraj iz polaznog teksta koji dobiješ.</p>`; }
VIEWS.lesson=function(app){
  const m=findModule(V.id);
  app.innerHTML=`<div class="card lesson"><h2>${m.em} ${esc(m.title)}</h2>${m.lesson}${mapSVG(m.map)}${quotesHTML(m.quotes)}</div>
   <button class="btn full" onclick="award('L:${m.id}',1,'za lekciju');go('quiz',{id:'${m.id}'})">Pročitala sam → kviz</button>`;
};
/* ---- generic quiz ---- */
let QZ=null;
function startQuiz(id,list,key,title,onDone){ QZ={id,list:shuffle(list),key,title,i:0,score:0,ans:false,onDone}; }
VIEWS.quiz=function(app){
  const m=findModule(V.id);
  if(!QZ||QZ.id!==m.id) startQuiz(m.id,m.quiz,'Q:'+m.id,m.title,()=>go('mod',{id:m.id}));
  quizRender(app);
};
function quizRender(app){
  if(QZ.i>=QZ.list.length){
    const sc=QZ.score; if(QZ.key) award(QZ.key,sc,'za kviz'); save();
    app.innerHTML=`<div class="card" style="text-align:center"><h2>Gotovo!</h2><p class="grade">${sc}/${QZ.list.length}</p>
     <p>${sc===QZ.list.length?'Savršeno! 🎉':sc>=QZ.list.length*0.7?'Odlično! 💪':'Pogledaj lekciju i probaj opet. 🙂'}</p>
     <div class="row" style="justify-content:center"><button class="btn sec" onclick="QZ.i=0;QZ.score=0;QZ.list=shuffle(QZ.list);render()">Ponovi</button><button class="btn" onclick="const d=QZ.onDone;QZ=null;d?d():go('home')">Dalje</button></div></div>`;
    return;
  }
  const it=QZ.list[QZ.i];
  app.innerHTML=`<div class="card"><div class="muted">${esc(QZ.title)} · ${QZ.i+1}/${QZ.list.length}</div><div class="bar"><div style="width:${QZ.i/QZ.list.length*100}%"></div></div>
   <h2>${esc(it.q)}</h2><div id="opts">${it.o.map((o,k)=>`<button class="opt" onclick="ansQ(${k})">${esc(o)}</button>`).join('')}</div><div id="ex"></div></div>`;
  QZ.ans=false;
}
window.ansQ=function(k){
  if(QZ.ans) return; QZ.ans=true; const it=QZ.list[QZ.i], bs=document.querySelectorAll('#opts .opt');
  bs[it.a].classList.add('right'); if(k!==it.a){bs[k].classList.add('wrong');addWrong(it);} else {QZ.score++; if(QZ.key==='X:ponovi') removeWrong(it);}
  document.getElementById('ex').innerHTML=`<div class="expl">${k===it.a?'✅ Točno! ':'❌ Nije točno. '}${esc(it.e||'')}</div><div style="text-align:right;margin-top:10px"><button class="btn" onclick="QZ.i++;quizRender(document.getElementById('app'))">Dalje →</button></div>`;
};

function taskHTML(t){ return `<div class="task"><b>Polazno pitanje:</b> ${esc(t.q)}<br><b>Polazni ulomak:</b> ${esc(t.ul)}<br><b>Smjernice:</b><ul>${t.sm.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></div>`; }
function taskPicker(m,cur,view){ return `<div class="row">${m.tasks.map((t,i)=>`<button class="btn ${i===cur?'':'sec'} small" onclick="go('${view}',{id:'${m.id}',t:${i}})">Zadatak ${i+1}</button>`).join('')}</div>`; }

/* ---- teza ---- */
VIEWS.thesis=function(app){
  const m=findModule(V.id),ti=V.t||0,t=m.tasks[ti],k=`T:${m.id}:${ti}`;
  app.innerHTML=`<div class="card"><h2>Napiši tezu</h2><p class="muted">Jedna rečenica koja jasno odgovara na polazno pitanje i koju možeš dokazati.</p>${taskPicker(m,ti,'thesis')}${taskHTML(t)}
   <textarea id="tx" style="min-height:90px" placeholder="Teza je ovoga eseja da…" oninput="setDraft('${k}',this.value)">${esc(getDraft(k))}</textarea>
   <details><summary>💡 Pomoć</summary><p>Formula: <i>[lik/pojava] je/nije [tvrdnja], jer [glavni razlog].</i></p></details>
   <button class="btn full" onclick="gradeThesis()">Provjeri tezu</button><div id="fb"></div></div>`;
};
window.gradeThesis=async function(){
  const m=findModule(V.id),ti=V.t||0,t=m.tasks[ti],text=document.getElementById('tx').value.trim(),fb=document.getElementById('fb');
  if(words(text)<6){fb.innerHTML=`<p class="bad">Napiši cijelu rečenicu.</p>`;return;}
  fb.innerHTML=`<p><span class="spin"></span>Claude čita tvoju tezu…</p>`;
  try{ const r=await aiJSON(`Ti si iskusan profesor hrvatskog jezika koji priprema učenicu za interpretacijski školski esej na državnoj maturi. Ocijeni samo TEZU.
Djelo: ${m.author}, ${m.title}. Polazno pitanje: ${t.q}. Polazni ulomak: ${t.ul}
Teza: """${text}"""
Kriteriji (kao na maturi, središnja tvrdnja): jasna, točna, odgovara na pitanje, pokazuje razumijevanje cijelog djela, može se dokazati; jezična ispravnost.
Vrati SAMO JSON: {"score":0-10,"feedback":"2-3 rečenice na hrvatskom, prijateljski, s 'ti'","better":"bolja verzija njezine teze (jedna rečenica)"}`);
    const sc=Math.max(0,Math.min(10,Math.round(+r.score||0))); award('T:'+m.id,sc,'za tezu');
    fb.innerHTML=`<div class="card mt"><p class="grade">${sc}/10</p><p>${esc(r.feedback)}</p><div class="box"><b>Prijedlog:</b> ${esc(r.better)}</div><button class="btn" onclick="go('para',{id:'${m.id}',t:${ti}})">Dalje: odlomak →</button></div>`;
  }catch(e){fb.innerHTML=aiErr(e);}
};
/* ---- odlomak ---- */
VIEWS.para=function(app){
  const m=findModule(V.id),ti=V.t||0,t=m.tasks[ti],k=`P:${m.id}:${ti}`;
  app.innerHTML=`<div class="card"><h2>Napiši jedan odlomak razrade</h2><p class="muted">Tvrdnja → dokaz (kratki citat ili događaj) → objašnjenje. 90–140 riječi.</p>${taskPicker(m,ti,'para')}${taskHTML(t)}
   <textarea id="tx" placeholder="Prvi dokaz za to nalazimo u…" oninput="setDraft('${k}',this.value);setWC('wc',this.value,90,140)">${esc(getDraft(k))}</textarea>${wcHTML('wc')}
   <button class="btn full" onclick="gradePara()">Provjeri odlomak</button><div id="fb"></div></div>`;
  setWC('wc',getDraft(k),90,140);
};
window.gradePara=async function(){
  const m=findModule(V.id),ti=V.t||0,t=m.tasks[ti],text=document.getElementById('tx').value.trim(),fb=document.getElementById('fb');
  if(words(text)<40){fb.innerHTML=`<p class="bad">Napiši barem 40 riječi.</p>`;return;}
  fb.innerHTML=`<p><span class="spin"></span>Claude čita odlomak…</p>`;
  try{ const r=await aiJSON(`Ti si iskusan profesor hrvatskog jezika. Ocijeni JEDAN ODLOMAK RAZRADE interpretacijskog eseja za državnu maturu.
Djelo: ${m.author}, ${m.title}. Polazno pitanje: ${t.q}. Polazni ulomak: ${t.ul}
Odlomak: """${text}"""
Kriteriji: tvrdnja (T), dokaz iz ulomka ili djela (D), objašnjenje (O); točnost o djelu; bez prepričavanja; stručni pojmovi; pravopis i gramatika (Hrvatski pravopis IHJJ).
Vrati SAMO JSON: {"score":0-10,"t":true,"d":true,"o":true,"feedback":"2-4 rečenice, hrvatski, s 'ti'","corrections":[{"original":"","fixed":"","why":""}]} (do 4 stvarna ispravka)`);
    const sc=Math.max(0,Math.min(10,Math.round(+r.score||0))); award('P:'+m.id,sc,'za odlomak'); addErrs(r.corrections,'odlomak');
    const yn=b=>b?'✅':'❌';
    fb.innerHTML=`<div class="card mt"><p class="grade">${sc}/10</p><div class="scores"><div>Tvrdnja<b>${yn(r.t)}</b></div><div>Dokaz<b>${yn(r.d)}</b></div><div>Objašnjenje<b>${yn(r.o)}</b></div></div><p>${esc(r.feedback)}</p>${corrHTML(r.corrections)}<button class="btn" onclick="go('essay',{id:'${m.id}',t:${ti}})">Dalje: cijeli esej →</button></div>`;
  }catch(e){fb.innerHTML=aiErr(e);}
};

/* ---- ESEJ (tipkano ili slike) ---- */
function essayInputHTML(k){
  return `<div class="tabs"><button class="btn small ${V.mode==='photo'?'sec':''}" onclick="V.mode='type';render()">⌨️ Pišem ovdje</button><button class="btn small ${V.mode==='photo'?'':'sec'}" onclick="V.mode='photo';render()">📷 Pisala sam na papiru</button></div>
  ${V.mode==='photo'?`<p class="note">Slikaj svaku stranicu ravno, uz dobro svjetlo. Claude će pročitati rukopis, prebrojiti riječi i reći ti je li rukopis čitljiv.</p>${photoHTML('ph')}`:
  `<textarea class="big" id="tx" placeholder="Uvod…" oninput="setDraft('${k}',this.value);setWC('wc',this.value,440)">${esc(getDraft(k))}</textarea>${wcHTML('wc')}`}`;
}
VIEWS.essay=function(app){
  const m=findModule(V.id),ti=V.t||0,t=m.tasks[ti],k=`E:${m.id}:${ti}`;
  const hist=(S.essays[m.id]||[]).slice(-3).reverse();
  app.innerHTML=`<div class="card"><h2>Cijeli esej</h2><p class="muted">Kao na maturi: uvod s tezom, 3 odlomka, zaključak. Najmanje 440 riječi. Bez gledanja u lekciju!</p>${taskPicker(m,ti,'essay')}${taskHTML(t)}
   ${timerHTML(160)}${essayInputHTML(k)}
   <button class="btn full gold" onclick="submitEssay(false)">Predaj esej</button><div id="fb"></div></div>
   ${hist.length?`<div class="card"><b>Prethodni eseji</b>${hist.map(h=>`<p class="small">${esc(h.date)} · zadatak ${h.t+1} · <b>${h.total}/30</b> (ocjena ${h.grade})</p>`).join('')}</div>`:''}`;
  if(V.mode!=='photo') setWC('wc',getDraft(k),440);
};
const ESSAY_RUBRIC=`Pet kategorija, svaka 0-3 boda (zbroj 0-15, na maturi se udvostručuje na 30):
1. središnja tvrdnja: 3 = jasna, točna, pokazuje temeljito razumijevanje cijelog djela; 2 = točna, ali općenita; 1 = vrlo općenita, moguće sadržajne pogreške; 0 = nema razvijene teze (tada se esej ne boduje).
2. argumentacija: 3 = dva ili tri dobro objašnjena argumenta potkrijepljena citatima, parafrazama ili primjerima, na temelju analize ulomka; 2 = općeniti, djelomično potkrijepljeni; 1 = jedan razvijen ili slabi argumenti; 0 = nema.
3. povezanost teksta: 3 = uvod, razrada i zaključak jasno povezani i logični; 2 = ne sasvim jasno; 1 = vrlo općenit uvod i zaključak; 0 = nije u tri dijela.
4. upotreba rječnika: 3 = bogat, primjeren stil, dosljedna i točna uporaba stručnih pojmova; 2 = primjeren; 1 = ograničen; 0 = neprimjeren.
5. pravopisna i gramatička točnost (Hrvatski pravopis IHJJ): 3 = točno; 2 = uglavnom; 1 = djelomično; 0 = netočno.
Esej se ne boduje i ako ima manje od 396 riječi, ako je potpuno nečitak ili napisan velikim tiskanim slovima.`;
async function gradeEssayCore(m,t,text,images){
  const isImg=images&&images.length;
  if(isImg && !(await imagesOK())) throw {code:'no_img'};
  const prompt=`Ti si iskusan ocjenjivač školskih eseja na hrvatskoj državnoj maturi iz Hrvatskoga jezika (interpretacijski školski esej, najmanje 440 riječi). Ocijeni strogo, ali pravedno, točno prema opisniku:
${ESSAY_RUBRIC}

Djelo: ${m.author}, ${m.title}
Polazno pitanje: ${t.q}
Polazni ulomak (opis): ${t.ul}
Smjernice: ${t.sm.join(' | ')}

${isImg?'Esej je napisan rukom i nalazi se na priloženim slikama (redom stranice). Najprije ga vjerno prepiši (transcript), prebroji riječi i procijeni čitljivost rukopisa.':'ESEJ:\n"""\n'+text+'\n"""'}

Vrati SAMO JSON (sve na hrvatskom, prijateljski, obraćaj se s 'ti'):
{${isImg?'"transcript":"prijepis eseja","legible":"čitljivo / djelomično čitljivo / nečitljivo","legible_note":"kratko o rukopisu",':''}"word_count":broj,
"teza":0-3,"argumentacija":0-3,"povezanost":0-3,"rjecnik":0-3,"pravopis":0-3,
"summary":"2 rečenice","good":["do 3"],"improve":["do 4 konkretna savjeta do petice"],"content_errors":["netočnosti o djelu ako ih ima"],
"corrections":[{"original":"","fixed":"","why":""}]}  (do 8 najvažnijih jezičnih ispravaka)`;
  return await aiJSON(prompt,Object.assign({modelTier:"complex"},isImg?{images}:{}));
}
function essayResultHTML(r,n,total,g,isImg){
  const li=a=>(a||[]).filter(Boolean).map(x=>`<li>${esc(x)}</li>`).join('');
  const c=x=>Math.max(0,Math.min(3,Math.round(+x||0)));
  return `<div class="card mt"><h2>Rezultat</h2><p class="grade">${total}/30</p><p class="center">Procjena ocjene iz eseja: <b>${g}</b> · ${n} riječi</p>
   ${n<396?`<p class="bad center">Premalo riječi: na maturi se ovaj esej ne bi bodovao!</p>`:''}
   ${isImg?`<p class="center small">Rukopis: <b>${esc(r.legible||'')}</b>. ${esc(r.legible_note||'')}</p>`:''}
   <p class="muted center">${esc(r.summary||'')}</p>
   <div class="scores"><div>Teza<b>${c(r.teza)}/3</b></div><div>Argumentacija<b>${c(r.argumentacija)}/3</b></div><div>Povezanost<b>${c(r.povezanost)}/3</b></div><div>Rječnik<b>${c(r.rjecnik)}/3</b></div><div>Pravopis<b>${c(r.pravopis)}/3</b></div></div>
   ${(r.good||[]).length?`<h3>👍 Što je dobro</h3><ul>${li(r.good)}</ul>`:''}${(r.improve||[]).length?`<h3>🎯 Do petice</h3><ul>${li(r.improve)}</ul>`:''}
   ${(r.content_errors||[]).filter(Boolean).length?`<h3>⚠️ Netočnosti o djelu</h3><ul>${li(r.content_errors)}</ul>`:''}${corrHTML(r.corrections)}
   ${isImg&&r.transcript?`<details><summary>Prijepis tvog eseja</summary><div class="essayview">${esc(r.transcript)}</div></details>`:''}
   <button class="btn full" onclick="fixEssay()">✨ Pokaži mi kako bi izgledao na 5</button><div id="fix"></div>
   <p class="note">Ocjena je procjena prema opisniku mature, a ne službeni rezultat.</p></div>`;
}
const toGrade30=t=>{const p=t/30;return p>=.87?5:p>=.72?4:p>=.55?3:p>=.27?2:1;};
let LAST_ESSAY=null;
window.submitEssay=async function(isProbna){
  const m=findModule(V.id),ti=V.t||0,t=m.tasks[ti],fb=document.getElementById('fb');
  const isImg=V.mode==='photo'; let text='',images=[];
  if(isImg){ images=await getImages('ph'); if(!images.length){fb.innerHTML=`<p class="bad">Odaberi barem jednu sliku.</p>`;return;} }
  else { text=(document.getElementById('tx').value||'').trim(); if(words(text)<150){fb.innerHTML=`<p class="bad">Esej je prekratak (${words(text)} riječi).</p>`;return;} }
  stopTimer();
  fb.innerHTML=`<div class="card mt"><span class="spin"></span>Claude ${isImg?'čita tvoj rukopis i ':''}ocjenjuje esej… (do minute)</div>`;
  try{
    const r=await gradeEssayCore(m,t,text,images);
    const c=x=>Math.max(0,Math.min(3,Math.round(+x||0)));
    const n=isImg?(+r.word_count||words(r.transcript||'')):words(text);
    let raw=c(r.teza)+c(r.argumentacija)+c(r.povezanost)+c(r.rjecnik)+c(r.pravopis);
    if(c(r.teza)===0||n<396||r.legible==='nečitljivo') raw=0;
    const total=raw*2,g=toGrade30(total);
    award(isProbna?'PROBNA':'E:'+m.id,total,isProbna?'za probni esej':'za esej'); addErrs(r.corrections,'esej');
    (S.essays[m.id]=S.essays[m.id]||[]).push({date:new Date().toLocaleDateString('hr-HR'),t:ti,total,grade:g,probna:!!isProbna}); if(S.essays[m.id].length>10) S.essays[m.id]=S.essays[m.id].slice(-10); save();
    LAST_ESSAY={m,t,text:isImg?(r.transcript||''):text};
    fb.innerHTML=essayResultHTML(r,n,total,g,isImg);
  }catch(e){ fb.innerHTML=e&&e.code==='no_img'?`<div class="card warn">Slanje slika ovdje trenutno nije podržano. Prepiši esej u polje za tekst.</div>`:aiErr(e); }
  fb.scrollIntoView({behavior:'smooth'});
};
window.fixEssay=async function(){
  const el=document.getElementById('fix'); if(!LAST_ESSAY||!LAST_ESSAY.text){el.innerHTML='<p class="note">Nema teksta za popravak.</p>';return;}
  el.innerHTML=`<p><span class="spin"></span>Claude prepravlja tvoj esej do petice…</p>`;
  try{ const r=await aiJSON(`Ti si profesor hrvatskog jezika. Prepravi učeničin interpretacijski esej tako da bi na državnoj maturi dobio najviše bodova, ali ZADRŽI njezine ideje, strukturu i glas koliko god je moguće; popravi tezu, argumente, prijelaze, stručne pojmove i jezik. Minimalno 450 riječi.
Djelo: ${LAST_ESSAY.m.author}, ${LAST_ESSAY.m.title}. Polazno pitanje: ${LAST_ESSAY.t.q}
Esej: """${LAST_ESSAY.text}"""
Vrati SAMO JSON: {"essay":"prepravljeni esej, odlomci odvojeni s \\n\\n","changes":["do 5 najvažnijih promjena i zašto, na hrvatskom"]}`,{modelTier:"complex"});
    el.innerHTML=`<h3>Tvoj esej na razini petice</h3><div class="essayview">${esc(r.essay)}</div><h3>Što je promijenjeno</h3><ul>${(r.changes||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
  }catch(e){ el.innerHTML=aiErr(e); }
};

/* ---------- probni esej ---------- */
VIEWS.probna=function(app){
  if(!V.id){const w=WORKS[Math.floor(Math.random()*WORKS.length)];V.id=w.id;V.t=Math.floor(Math.random()*w.tasks.length);V.mode='photo';}
  const m=findModule(V.id),t=m.tasks[V.t],k=`PROBNA:${m.id}:${V.t}`;
  app.innerHTML=`<div class="card"><h2>📝 Probni esej</h2><p class="muted">Nasumično djelo i zadatak, kao na ispitu: 160 minuta, najmanje 440 riječi, kemijska olovka, bez bilješki. Kad završiš, slikaj stranice.</p>
   <div class="row"><button class="btn sec small" onclick="go('probna')">🎲 Drugi zadatak</button><button class="btn sec small" onclick="printEssayOnly()">🖨️ Preuzmi knjižicu za ispis</button></div>
   <h3>${m.em} ${esc(m.author)}: ${esc(m.title)}</h3>${taskHTML(t)}${timerHTML(160)}${essayInputHTML(k)}
   <button class="btn full gold" onclick="submitEssay(true)">Predaj probni esej</button><div id="fb"></div></div>`;
  if(V.mode!=='photo') setWC('wc',getDraft(k),440);
};

/* =========================================================
   SAŽETAK
   ========================================================= */
const SAZ_RUBRIC=`Tri kategorije, svaka 0-3 (zbroj 0-9, udvostručuje se na 18):
sadržaj: 3 = prepoznati opća obavijest, tema, svrha i autorov stav; glavne ideje i ključni detalji vlastitim riječima; 2 = samo neke glavne ideje, neke suvišne; 1 = prepričavanje bez sažimanja; 0 = ništa od toga (tada se ne boduje).
organizacija teksta i stil: 3 = jasan uvod, razrada i zaključak, logično povezani, objektivno; 2 = uvod ili zaključak nisu potpuno povezani s razradom; 1 = nedostaje uvod ili zaključak; 0 = nije u tri dijela.
jezična točnost: 3 = točno; 2 = uglavnom; 1 = djelomično; 0 = netočno.
Ne boduje se ako je duljina izvan 200-250 riječi uz dopušteno odstupanje 10 % (180-275), ako je nečitljiv ili sve velikim tiskanim slovima. Sažetak je objektivan: bez vlastitog mišljenja.`;
async function genSazText(){ return await aiJSON(`Napiši izvorni neknjiževni tekst na hrvatskom standardnom jeziku za vježbu sažetka na državnoj maturi: 650-780 riječi, znanstvenopopularni ili publicistički tekst na zanimljivu temu (npr. znanost, društvo, kultura, tehnologija, jezik, okoliš), s jasnim uvodom, razradom i zaključkom, autorovim stavom i nekoliko konkretnih podataka. Ne kopiraj postojeće tekstove. Vrati SAMO JSON: {"title":"naslov","author":"izmišljeni autor i izvor, npr. 'prema: Ana Horvat, za vježbu'","text":"tekst, odlomci odvojeni s \\n\\n"}`); }
VIEWS.sazetak=function(app){
  const cur=S.sazCur;
  app.innerHTML=`<div class="card"><h2>🗜️ Sažetak</h2><p class="muted">Na maturi: polazni tekst od 600–800 riječi, sažetak <b>200–250 riječi</b>, <b>80 minuta</b>, 18 bodova. Uvod (tema i svrha teksta), razrada (glavne ideje), zaključak (autorov stav). Objektivno i vlastitim riječima.</p>
   ${cur?`<div class="polazni"><h3>${esc(cur.title)}</h3><p class="note">${esc(cur.author||'')}</p>${cur.text.split(/\n\n+/).map(p=>`<p>${esc(p)}</p>`).join('')}</div>
    ${timerHTML(80)}
    <div class="tabs"><button class="btn small ${V.mode==='photo'?'sec':''}" onclick="V.mode='type';render()">⌨️ Pišem ovdje</button><button class="btn small ${V.mode==='photo'?'':'sec'}" onclick="V.mode='photo';render()">📷 Na papiru</button></div>
    ${V.mode==='photo'?photoHTML('ph'):`<textarea id="tx" style="min-height:220px" oninput="setDraft('saz',this.value);setWC('wc',this.value,200,250)">${esc(getDraft('saz'))}</textarea>${wcHTML('wc')}`}
    <button class="btn full gold" onclick="gradeSaz()">Predaj sažetak</button>`:''}
   <button class="btn full ${cur?'sec':''} mt" onclick="newSaz()">${cur?'🔄 Novi tekst':'Daj mi tekst za sažimanje'}</button><div id="fb"></div></div>`;
  if(cur&&V.mode!=='photo') setWC('wc',getDraft('saz'),200,250);
};
window.newSaz=async function(){ const fb=document.getElementById('fb'); fb.innerHTML=`<p><span class="spin"></span>Claude piše tekst…</p>`; try{ S.sazCur=await genSazText(); setDraft('saz',''); save(); render(); }catch(e){fb.innerHTML=aiErr(e);} };
async function gradeSazCore(src,text,images){
  const isImg=images&&images.length; if(isImg&&!(await imagesOK())) throw {code:'no_img'};
  return await aiJSON(`Ti si ocjenjivač sažetaka na hrvatskoj državnoj maturi. Ocijeni sažetak strogo prema opisniku:
${SAZ_RUBRIC}
POLAZNI TEKST: """${src.title}\n${src.text}"""
${isImg?'Sažetak je napisan rukom na priloženim slikama: najprije ga vjerno prepiši i prebroji riječi.':'SAŽETAK: """'+text+'"""'}
Vrati SAMO JSON (hrvatski, s 'ti'): {${isImg?'"transcript":"","legible":"čitljivo/djelomično/nečitljivo",':''}"word_count":broj,"sadrzaj":0-3,"organizacija":0-3,"jezik":0-3,"missed":["glavne ideje koje nedostaju"],"copied":["rečenice prepisane iz polaznog teksta, ako ih ima"],"opinion":"je li uneseno vlastito mišljenje","feedback":"2-3 rečenice","corrections":[{"original":"","fixed":"","why":""}]}`,isImg?{images}:{});
}
function sazResultHTML(r,n,isImg){
  const c=x=>Math.max(0,Math.min(3,Math.round(+x||0))); let raw=c(r.sadrzaj)+c(r.organizacija)+c(r.jezik);
  const okLen=n>=180&&n<=275; if(c(r.sadrzaj)===0||!okLen||r.legible==='nečitljivo') raw=0; const tot=raw*2;
  return {tot,html:`<div class="card mt"><p class="grade">${tot}/18</p><p class="center">${n} riječi ${okLen?'✅':'❌ (dopušteno 180–275)'}</p>
   <div class="scores"><div>Sadržaj<b>${c(r.sadrzaj)}/3</b></div><div>Organizacija i stil<b>${c(r.organizacija)}/3</b></div><div>Jezik<b>${c(r.jezik)}/3</b></div></div>
   <p>${esc(r.feedback||'')}</p>${(r.missed||[]).length?`<h3>Nedostaje</h3><ul>${r.missed.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   ${(r.copied||[]).filter(Boolean).length?`<h3>Prepisano iz teksta (izbjegavaj)</h3><ul>${r.copied.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   ${r.opinion?`<p class="small"><b>Objektivnost:</b> ${esc(r.opinion)}</p>`:''}${corrHTML(r.corrections)}
   ${isImg&&r.transcript?`<details><summary>Prijepis</summary><div class="essayview">${esc(r.transcript)}</div></details>`:''}</div>`};
}
window.gradeSaz=async function(){
  const fb=document.getElementById('fb'),isImg=V.mode==='photo'; let text='',images=[];
  if(isImg){images=await getImages('ph'); if(!images.length){fb.innerHTML=`<p class="bad">Odaberi sliku.</p>`;return;}}
  else{text=(document.getElementById('tx').value||'').trim(); if(words(text)<100){fb.innerHTML=`<p class="bad">Prekratko.</p>`;return;}}
  stopTimer(); fb.innerHTML=`<div class="card mt"><span class="spin"></span>Claude ocjenjuje sažetak…</div>`;
  try{ const r=await gradeSazCore(S.sazCur,text,images); const n=isImg?(+r.word_count||words(r.transcript)):words(text); const o=sazResultHTML(r,n,isImg);
    award('X:sazetak',o.tot,'za sažetak'); addErrs(r.corrections,'sažetak'); fb.innerHTML=o.html; }catch(e){ fb.innerHTML=e&&e.code==='no_img'?`<div class="card warn">Slike trenutno nisu podržane; prepiši sažetak u polje.</div>`:aiErr(e); }
};

/* =========================================================
   TEST: jezik, lektira, čitanje, ponovi
   ========================================================= */
VIEWS.jezik=function(app){ if(!QZ||QZ.id!=='jezik') startQuiz('jezik',pick(JEZIK,10),'X:jezik','Jezik'); quizRender(app); };
function lektiraQs(n){
  const qs=[]; const L=LEKTIRA;
  L.forEach(w=>{
    const wrongA=pick(L.filter(x=>x.a!==w.a).map(x=>x.a),3); const oa=shuffle([w.a,...wrongA]); qs.push({q:`Tko je autor djela „${w.t}“?`,o:oa,a:oa.indexOf(w.a),e:`${w.a}, ${w.r}.`});
    const rs=[...new Set(L.map(x=>x.r))].filter(r=>r!==w.r); const or=shuffle([w.r,...pick(rs,3)]); qs.push({q:`Kojem razdoblju/pravcu pripada „${w.t}“ (${w.a})?`,o:or,a:or.indexOf(w.r),e:w.k});
    const ot=shuffle([w.t,...pick(L.filter(x=>x.t!==w.t).map(x=>x.t),3)]); qs.push({q:`U kojem djelu nalazimo: ${w.l}?`,o:ot,a:ot.indexOf(w.t),e:`${w.a}, „${w.t}“.`});
  });
  return pick(qs,n);
}
VIEWS.lektira=function(app){
  if(V.quiz){ if(!QZ||QZ.id!=='lektira') startQuiz('lektira',lektiraQs(10),'X:lektira','Lektira',()=>go('lektira')); return quizRender(app); }
  const i=V.i||0, w=LEKTIRA[i], flip=V.flip;
  app.innerHTML=`<div class="card"><h2>🃏 Lektira za test (${i+1}/${LEKTIRA.length})</h2><p class="muted">Jedan od četiri književna teksta u testu dolazi s ovog popisa. Klikni karticu da je okreneš.</p>
   <div class="flash" onclick="V.flip=!V.flip;render()">${flip?`<div><b>${esc(w.a)}</b>, <i>${esc(w.t)}</i></div><table><tr><th>Razdoblje</th><td>${esc(w.r)}</td></tr><tr><th>Vrsta</th><td>${esc(w.v)}</td></tr><tr><th>Likovi</th><td>${esc(w.l)}</td></tr><tr><th>Ukratko</th><td>${esc(w.k)}</td></tr></table>`:`<div class="big-t">${esc(w.t)}</div><div class="note">${esc(w.a)}<br>(dodirni za odgovor)</div>`}</div>
   <div class="row" style="justify-content:space-between"><button class="btn sec" onclick="V.i=(${i}-1+LEKTIRA.length)%LEKTIRA.length;V.flip=false;render()">←</button><button class="btn" onclick="QZ=null;V.quiz=true;render()">Kviz iz lektire</button><button class="btn sec" onclick="V.i=(${i}+1)%LEKTIRA.length;V.flip=false;render()">→</button></div></div>`;
};
VIEWS.citanje=function(app){
  const c=S.citCur;
  app.innerHTML=`<div class="card"><h2>👓 Čitanje s razumijevanjem</h2><p class="muted">U testu su 4 književna i 2 neknjiževna teksta, uz svaki 5 pitanja.</p>
   ${c?`<div class="polazni"><h3>${esc(c.title)}</h3><p class="note">${esc(c.kind||'')}</p>${c.text.split(/\n\n+/).map(p=>`<p>${esc(p)}</p>`).join('')}</div><button class="btn full" onclick="QZ=null;V.qz=true;startQuiz('cit',S.citCur.questions,'X:citanje','Čitanje',()=>go('citanje'));go('citq')">Odgovori na pitanja</button>`:''}
   <div class="row mt"><button class="btn ${c?'sec':''}" onclick="newCit('knjizevni')">Književni tekst</button><button class="btn ${c?'sec':''}" onclick="newCit('neknjizevni')">Neknjiževni tekst</button></div><div id="fb"></div></div>`;
};
VIEWS.citq=function(app){ if(!QZ) return go('citanje'); quizRender(app); };
window.newCit=async function(kind){ const fb=document.getElementById('fb'); fb.innerHTML=`<p><span class="spin"></span>Claude priprema tekst i pitanja…</p>`;
  try{ const r=await aiJSON(kind==='knjizevni'?`Napiši izvorni KRATKI KNJIŽEVNI tekst na hrvatskom za vježbu čitanja na državnoj maturi (izmjenjuj: pjesma u slobodnom ili vezanom stihu 14-24 stiha, ili prozni ulomak 250-380 riječi, ili kratki dramski prizor). Ne kopiraj postojeća djela. Zatim 5 pitanja višestrukog izbora (A-D) kao na maturi: tema, stilska sredstva, pripovjedač/lirski subjekt, značenje izraza, kompozicija. Vrati SAMO JSON: {"title":"","kind":"pjesma/prozni ulomak/dramski prizor, napisan za vježbu","text":"tekst, odlomci ili strofe odvojeni s \\n\\n, stihovi s \\n","questions":[{"q":"","o":["","","",""],"a":0-3,"e":"kratko objašnjenje"}]}`:
   `Napiši izvorni NEKNJIŽEVNI tekst na hrvatskom (publicistički, znanstvenopopularni, oglas ili upute) od 300-450 riječi za vježbu čitanja na državnoj maturi. Ne kopiraj postojeće tekstove. Zatim 5 pitanja višestrukog izbora (A-D) kao na maturi: glavna misao, svrha teksta, podatak iz teksta, zaključivanje, značenje riječi u kontekstu. Vrati SAMO JSON: {"title":"","kind":"vrsta teksta, napisan za vježbu","text":"","questions":[{"q":"","o":["","","",""],"a":0-3,"e":""}]}`);
    S.citCur=r; save(); render(); }catch(e){fb.innerHTML=aiErr(e);} };
VIEWS.ponovi=function(app){
  if(!S.wrong.length){ app.innerHTML=`<div class="card"><h2>🔁 Promašena pitanja</h2><p>Nema promašenih pitanja. Bravo! 🎉 Sve što pogriješiš u kvizovima pojavit će se ovdje dok to ne savladaš.</p></div>`; return; }
  if(!QZ||QZ.id!=='ponovi') startQuiz('ponovi',pick(S.wrong,Math.min(10,S.wrong.length)),'X:ponovi','Ponavljanje',()=>go('ponovi'));
  quizRender(app);
};

/* ---------- BILJEŽNICA GREŠAKA ---------- */
VIEWS.biljeznica=function(app){
  const E=S.errs.slice().reverse();
  app.innerHTML=`<div class="card"><h2>📒 Bilježnica grešaka</h2><p class="muted">Sve što ti je Claude ispravio u esejima, odlomcima i sažecima. Iz toga se dobiju vježbe baš za tebe.</p>
   <button class="btn full" onclick="errDrill()" ${E.length<3?'disabled':''}>🎯 Vježbaj moje greške</button>${E.length<3?'<p class="note">Treba barem 3 spremljena ispravka.</p>':''}
   <div id="fb"></div>
   ${S.wrong.length?`<button class="btn sec full mt" onclick="go('ponovi')">🔁 Ponovi ${S.wrong.length} promašenih pitanja iz kvizova</button>`:''}
   <h3>Spremljeni ispravci (${E.length})</h3>${E.slice(0,60).map(x=>`<div class="corr"><s>${esc(x.o)}</s> → <span class="fix">${esc(x.f)}</span><div class="note">${esc(x.w)} · ${esc(x.src)} · ${esc(x.d)}</div></div>`).join('')||'<p class="note">Još nema ispravaka.</p>'}</div>`;
};
window.errDrill=async function(){
  const fb=document.getElementById('fb'); fb.innerHTML=`<p><span class="spin"></span>Claude slaže vježbu od tvojih grešaka…</p>`;
  try{ const r=await aiJSON(`Ovo su učeničine stvarne jezične greške iz eseja i sažetaka (original → ispravak, objašnjenje):
${S.errs.slice(-40).map(x=>`- ${x.o} → ${x.f} (${x.w})`).join('\n')}
Prepoznaj 3-4 vrste grešaka koje se ponavljaju i napravi 8 NOVIH pitanja višestrukog izbora (A-D) na hrvatskom koja vježbaju baš te vrste grešaka, prema Hrvatskom pravopisu IHJJ. Vrati SAMO JSON: {"types":["kratki naziv vrste greške"],"questions":[{"q":"","o":["","","",""],"a":0-3,"e":"objašnjenje pravila"}]}`);
    fb.innerHTML=`<div class="box">Tvoje najčešće greške: <b>${esc((r.types||[]).join(', '))}</b></div>`;
    startQuiz('drill',r.questions,'X:biljeznica','Moje greške',()=>go('biljeznica')); setTimeout(()=>go('citq'),900);
  }catch(e){fb.innerHTML=aiErr(e);}
};

/* ---------- PRONAĐI GREŠKE ---------- */
VIEWS.greske=function(app){
  const g=S.grCur;
  app.innerHTML=`<div class="card"><h2>🔎 Pronađi greške u eseju</h2><p class="muted">Claude napiše esej s tipičnim greškama (prepričavanje, slaba teza, netočnosti, jezične greške). Ti ga ocijeni kao ocjenjivač: napiši sve greške koje vidiš.</p>
   ${g?`<div class="task"><b>${esc(g.work)}</b><br>Polazno pitanje: ${esc(g.q)}</div><div class="essayview">${esc(g.essay)}</div>
    <textarea id="tx" placeholder="1. Teza je… 2. U drugom odlomku… 3. Pravopis: …">${esc(getDraft('gr'))}</textarea>
    <button class="btn full gold" onclick="checkGr()">Provjeri moje uočene greške</button>`:''}
   <button class="btn full ${g?'sec':''} mt" onclick="newGr()">${g?'🔄 Novi esej':'Daj mi esej s greškama'}</button><div id="fb"></div></div>`;
};
window.newGr=async function(){ const fb=document.getElementById('fb'); fb.innerHTML=`<p><span class="spin"></span>Claude piše esej s greškama…</p>`;
  const w=WORKS[Math.floor(Math.random()*WORKS.length)], t=w.tasks[Math.floor(Math.random()*w.tasks.length)];
  try{ const r=await aiJSON(`Napiši interpretacijski školski esej (oko 450 riječi) na hrvatskom o djelu ${w.author}, ${w.title}, polazno pitanje: "${t.q}", kakav bi napisao prosječan maturant koji bi dobio oko 15/30. Namjerno ubaci 8-10 tipičnih grešaka: slaba ili općenita teza, prepričavanje umjesto analize, jedna sadržajna netočnost o djelu, nedostatak prijelaza, ponavljanje riječi, 3-4 pravopisne ili gramatičke greške (č/ć, ije/je, zarez, veliko slovo). Vrati SAMO JSON: {"essay":"esej, odlomci odvojeni s \\n\\n","errors":[{"type":"teza/argumentacija/povezanost/rječnik/pravopis/sadržaj","where":"citat iz eseja","why":"objašnjenje"}]}`,{modelTier:"complex"});
    S.grCur={work:w.author+': '+w.title,q:t.q,essay:r.essay,errors:r.errors}; setDraft('gr',''); save(); render(); }catch(e){fb.innerHTML=aiErr(e);} };
window.checkGr=async function(){ const fb=document.getElementById('fb'), txt=document.getElementById('tx').value.trim(); setDraft('gr',txt);
  if(words(txt)<5){fb.innerHTML=`<p class="bad">Napiši greške koje si uočila.</p>`;return;}
  fb.innerHTML=`<p><span class="spin"></span>Uspoređujem…</p>`;
  try{ const r=await aiJSON(`Ovo su stvarne greške u eseju: ${JSON.stringify(S.grCur.errors)}
Učenica je uočila: """${txt}"""
Usporedi. Vrati SAMO JSON (hrvatski, s 'ti'): {"score":0-10,"found":["koje je točno uočila"],"missed":["koje je propustila, s objašnjenjem"],"feedback":"2 rečenice"}`);
    const sc=Math.max(0,Math.min(10,Math.round(+r.score||0))); award('X:greske',sc,'za pronađene greške');
    fb.innerHTML=`<div class="card mt"><p class="grade">${sc}/10</p><p>${esc(r.feedback)}</p><h3>✅ Uočila si</h3><ul>${(r.found||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>👀 Propustila si</h3><ul>${(r.missed||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
  }catch(e){fb.innerHTML=aiErr(e);} };

/* ---------- BRZI TRENING ---------- */
VIEWS.brzi=function(app){
  if(V.w==null){V.w=Math.floor(Math.random()*WORKS.length);V.t=Math.floor(Math.random()*2);V.kind=V.kind||'uvod';}
  const w=WORKS[V.w],t=w.tasks[V.t]; const K={uvod:"Napiši UVOD (60–90 riječi): autor, djelo, pravac, smještaj ulomka i teza.",zakljucak:"Napiši ZAKLJUČAK (50–80 riječi): potvrdi tezu drugim riječima, sažmi argumente, aktualnost.",teze:"Napiši TRI RAZLIČITE TEZE za ovo pitanje, svaku u jednoj rečenici."};
  app.innerHTML=`<div class="card"><h2>⚡ Brzi trening (10 min)</h2><div class="row">${Object.keys(K).map(k=>`<button class="btn small ${V.kind===k?'':'sec'}" onclick="V.kind='${k}';render()">${{uvod:'Uvod',zakljucak:'Zaključak',teze:'3 teze'}[k]}</button>`).join('')}<button class="btn small sec" onclick="V.w=null;render()">🎲</button></div>
   <h3>${w.em} ${esc(w.author)}: ${esc(w.title)}</h3>${taskHTML(t)}<p><b>${K[V.kind]}</b></p>${timerHTML(10)}
   <textarea id="tx"></textarea><button class="btn full" onclick="gradeBrzi()">Provjeri</button><div id="fb"></div></div>`;
};
window.gradeBrzi=async function(){ const w=WORKS[V.w],t=w.tasks[V.t],txt=document.getElementById('tx').value.trim(),fb=document.getElementById('fb'); if(words(txt)<10){fb.innerHTML='<p class="bad">Napiši malo više.</p>';return;}
  stopTimer(); fb.innerHTML=`<p><span class="spin"></span>Claude čita…</p>`;
  try{ const r=await aiJSON(`Profesor hrvatskog ocjenjuje dio interpretacijskog eseja za maturu (${V.kind}). Djelo: ${w.author}, ${w.title}. Polazno pitanje: ${t.q}. Tekst: """${txt}"""
Vrati SAMO JSON (hrvatski, s 'ti'): {"score":0-10,"feedback":"2-3 rečenice","better":"primjer kako bi to izgledalo na razini petice","corrections":[{"original":"","fixed":"","why":""}]}`);
    const sc=Math.max(0,Math.min(10,Math.round(+r.score||0))); award('X:brzi',sc,'za brzi trening'); addErrs(r.corrections,'brzi trening');
    fb.innerHTML=`<div class="card mt"><p class="grade">${sc}/10</p><p>${esc(r.feedback)}</p><div class="box">${esc(r.better)}</div>${corrHTML(r.corrections)}</div>`;
  }catch(e){fb.innerHTML=aiErr(e);} };

/* ---------- INTERVJU S LIKOM ---------- */
const CHARS=[{n:"Hamlet",w:"hamlet",d:"danski princ iz Shakespeareova Hamleta"},{n:"Ofelija",w:"hamlet",d:"Polonijeva kći iz Hamleta"},{n:"Raskoljnikov",w:"zik",d:"glavni lik Zločina i kazne"},{n:"Sonja Marmeladova",w:"zik",d:"iz Zločina i kazne"},{n:"Meursault",w:"stranac",d:"pripovjedač Camusova Stranca"},{n:"Stanac",w:"stanac",d:"stari seljak iz Držićeve Novele od Stanca"},{n:"Dživo Pešica",w:"stanac",d:"dubrovački mladić iz Novele od Stanca"},{n:"Solus",w:"matos",d:"pripovjedač Matoševe novele Cvijet sa raskršća"}];
let CHAT=null;
VIEWS.intervju=function(app){
  if(!CHAT){ app.innerHTML=`<div class="card"><h2>🎙️ Intervju s likom</h2><p class="muted">Postavljaj pitanja liku, a Claude odgovara kao on, vjerno djelu. Pitaj ga zašto je nešto napravio: tako dobivaš argumente za esej.</p><div class="grid">${CHARS.map((c,i)=>`<div class="tile" onclick="CHAT={c:${i},msgs:[]};render()"><h4>${esc(c.n)}</h4><p>${esc(c.d)}</p></div>`).join('')}</div></div>`; return; }
  const c=CHARS[CHAT.c];
  app.innerHTML=`<div class="card"><h2>🎙️ ${esc(c.n)}</h2><div class="chat" id="chat">${CHAT.msgs.map(m=>`<div class="msg ${m.role}">${esc(m.content)}</div>`).join('')||'<p class="note">Npr. „Zašto oklijevaš?“, „Što osjećaš prema…?“, „Žališ li zbog…?“</p>'}</div>
   <div class="row"><input type="text" id="ci" placeholder="Tvoje pitanje…" onkeydown="if(event.key==='Enter')sendChat()"><button class="btn" onclick="sendChat()">Pošalji</button></div>
   <button class="btn sec small mt" onclick="CHAT=null;render()">Drugi lik</button></div>`;
  const ch=document.getElementById('chat'); ch.scrollTop=ch.scrollHeight;
};
window.sendChat=async function(){
  const inp=document.getElementById('ci'), q=inp.value.trim(); if(!q) return; const s=await ensureSample(); if(!s){toast('Claude nije dostupan');return;}
  const c=CHARS[CHAT.c]; CHAT.msgs.push({role:'user',content:q}); CHAT.msgs.push({role:'assistant',content:'…'}); render();
  const sys=`Ti si ${c.n}, ${c.d}. Odgovaraj u prvom licu kao taj lik, na hrvatskom, kratko (do 90 riječi), vjerno događajima i karakteru iz djela, bez izmišljanja događaja kojih nema u djelu. Ako te pitaju nešto izvan djela, odgovori u karakteru, ali se drži onoga što lik zna. Na kraju povremeno dodaj u zagradi kratku napomenu za maturanticu: koji je to motiv ili tema u djelu.`;
  const hist=CHAT.msgs.slice(0,-1).map((m,i)=>({role:m.role,content:i===0?sys+"\n\nPitanje: "+m.content:m.content}));
  try{ const r=await s(hist,{modelTier:"default",cache:false,onText:({text})=>{CHAT.msgs[CHAT.msgs.length-1].content=text; const el=document.querySelector('.msg.assistant:last-child'); if(el) el.textContent=text;}});
    CHAT.msgs[CHAT.msgs.length-1].content=r.text; if(CHAT.msgs.length>=6) award('X:intervju',1,'za intervju'); render();
  }catch(e){ CHAT.msgs[CHAT.msgs.length-1].content='(Nije uspjelo, pokušaj ponovno.)'; render(); }
};

const PRINT_CSS=`@page{size:A4;margin:16mm}*{box-sizing:border-box}body{font-family:Georgia,'Times New Roman',serif;color:#111;font-size:11.5pt;line-height:1.45;margin:0}
  .page{page-break-after:always;min-height:260mm;position:relative}.cover{text-align:center;padding-top:20mm}.cover h1{font-size:22pt;margin:6mm 0}.cover h2{font-size:15pt;font-weight:normal;margin:2mm 0}
  .box{border:1.5px solid #111;padding:6mm;margin:8mm 0;text-align:left}.box li{margin:2mm 0}.stick{border:1.5px dashed #555;width:90mm;height:28mm;margin:6mm auto;display:flex;align-items:center;justify-content:center;color:#666;font-size:9pt}
  .q{margin:3mm 0;page-break-inside:avoid}.opts{display:grid;grid-template-columns:1fr 1fr;gap:1mm 6mm;margin:1mm 0 0 6mm}.txt{border-left:3px solid #999;padding:2mm 5mm;margin:4mm 0;white-space:pre-wrap;font-size:11pt}
  h3{font-size:12.5pt;margin:6mm 0 2mm}.ph{font-size:9pt;color:#555;margin-bottom:4mm}.ln{border-bottom:1px solid #999;height:8.2mm}
  table.ans{border-collapse:collapse;margin:2mm auto}table.ans td{border:1px solid #333;width:9mm;height:7mm;text-align:center;font-size:9.5pt}table.ans td.n{width:12mm;font-weight:bold;background:#eee}
  .cols{display:flex;gap:6mm;justify-content:center}.foot{position:absolute;bottom:0;left:0;right:0;text-align:center;font-size:8.5pt;color:#666}.small{font-size:9.5pt;color:#444}`;
/* =========================================================
   VELIKA PROBNA MATURA ZA ISPIS
   ========================================================= */
function bankTheory(){ const all=[...THEORY.flatMap(t=>t.quiz),...ESSAY_LESSON.quiz.slice(0,0),...lektiraQs(30)]; return pick(all,12); }
function bankJezik(){ return pick(JEZIK,15); }
async function buildExam(progress){
  const ex={id:"p"+Date.now(),created:new Date().toLocaleDateString('hr-HR'),answers:{},res:{}};
  progress('Pišem 4 književna teksta s pitanjima… (1/3)');
  const lit=await aiJSON(`Izradi DIO PROBNOG ISPITA iz Hrvatskoga jezika za državnu maturu: 4 IZVORNA kratka književna teksta različitih vrsta i razdoblja po stilu (1 pjesma, 1 prozni ulomak, 1 dramski prizor, 1 po izboru), svaki 150-350 riječi, napisani za vježbu (ne kopiraj postojeća djela). Uz svaki tekst 5 zadataka višestrukog izbora s 4 ponuđena odgovora (A-D), jedan točan, kao na maturi: tema i motivi, stilska sredstva, lirski subjekt/pripovjedač, kompozicija, značenje izraza, književna vrsta. Vrati SAMO JSON: {"texts":[{"title":"","kind":"","text":"stihovi s \\n, odlomci s \\n\\n","q":[{"q":"","o":["","","",""],"a":0-3}]}]}`,{modelTier:"complex"});
  progress('Pišem 2 neknjiževna teksta… (2/3)');
  const nelit=await aiJSON(`Izradi DIO PROBNOG ISPITA iz Hrvatskoga jezika za državnu maturu: 2 IZVORNA neknjiževna teksta (jedan znanstvenopopularni, jedan publicistički), svaki 300-450 riječi, na hrvatskom standardnom jeziku, napisani za vježbu. Uz svaki 5 zadataka višestrukog izbora (A-D): glavna misao, svrha, podatak, zaključivanje, značenje riječi u kontekstu. Vrati SAMO JSON: {"texts":[{"title":"","kind":"","text":"","q":[{"q":"","o":["","","",""],"a":0-3}]}]}`,{modelTier:"complex"});
  progress('Pišem zadatak 58 i tekst za sažetak… (3/3)');
  const rest=await aiJSON(`Izradi za probni ispit iz Hrvatskoga jezika (državna matura):
1) ZADATAK 58 (primjena jezičnoga sustava u kontekstu, 5 bodova): kratki izvorni tekst (100-160 riječi) u kojem je 5 mjesta označeno brojevima (1) do (5); za svako mjesto ponudi 4 oblika (A-D) od kojih je samo jedan pravopisno ili gramatički točan prema Hrvatskom pravopisu IHJJ (npr. č/ć, ije/je, padež, glagolski oblik, veliko slovo, sastavljeno/rastavljeno pisanje).
2) POLAZNI TEKST ZA SAŽETAK: izvorni neknjiževni tekst od 650-780 riječi, s uvodom, razradom, zaključkom i autorovim stavom.
Vrati SAMO JSON: {"z58":{"text":"tekst s oznakama (1)...(5)","items":[{"o":["","","",""],"a":0-3}]},"saz":{"title":"","author":"izmišljeni autor, za vježbu","text":"odlomci s \\n\\n"}}`,{modelTier:"complex"});
  const w=WORKS[Math.floor(Math.random()*WORKS.length)], ti=Math.floor(Math.random()*w.tasks.length);
  ex.lit=(lit.texts||[]).slice(0,4); ex.nelit=(nelit.texts||[]).slice(0,2); ex.teor=bankTheory(); ex.jez=bankJezik(); ex.z58=rest.z58; ex.saz=rest.saz; ex.esej={w:w.id,t:ti};
  // ključ
  const key={}; let n=1;
  ex.lit.forEach(t=>t.q.slice(0,5).forEach(q=>{key[n++]=LET[q.a];}));
  ex.nelit.forEach(t=>t.q.slice(0,5).forEach(q=>{key[n++]=LET[q.a];}));
  ex.teor.forEach(q=>{key[n++]=LET[q.a];}); ex.jez.forEach(q=>{key[n++]=LET[q.a];});
  (ex.z58.items||[]).slice(0,5).forEach((it,i)=>{key["58."+(i+1)]=LET[it.a];});
  ex.key=key; ex.nQ=n-1;
  return ex;
}
function qBlock(q,n){ return `<div class="q"><b>${n}.</b> ${esc(q.q)}<div class="opts">${q.o.map((o,i)=>`<div>${LET[i]}. ${esc(o)}</div>`).join('')}</div></div>`; }
function lines(nPages,label){ let h=''; for(let p=0;p<nPages;p++){ h+=`<div class="page lined"><div class="ph">${label} – stranica ${p+1}</div>${'<div class="ln"></div>'.repeat(30)}</div>`; } return h; }
function examHTML(ex,which){
  const w=WORKS.find(x=>x.id===ex.esej.w), t=w.tasks[ex.esej.t];
  const css=PRINT_CSS;
  const head=(sub,knj)=>`<div class="page cover"><div class="small">PROBNA MATURA ZA VJEŽBU · nije službeni ispit NCVVO-a</div><h2>DRŽAVNA MATURA</h2><h1>HRVATSKI JEZIK</h1><h2>${sub}</h2><h2><b>${knj}</b></h2><div class="stick">mjesto za identifikacijsku naljepnicu</div>`;
  const foot=`<div class="foot">Probna matura izrađena za vježbu prema ispitnom katalogu · Put do petice</div></div>`;
  let n=1, body='';
  // KNJIŽICA 1
  let k1=head('Čitanje, književnost i hrvatski jezik','Ispitna knjižica 1')+`<div class="box"><b>OPĆE UPUTE</b><ol>
   <li>Pozorno pročitajte sve upute i slijedite ih.</li><li>Ne okrećite stranicu i ne rješavajte zadatke dok to ne odobri dežurni nastavnik.</li>
   <li>Ispit traje <b>100 minuta</b> i sadrži <b>58 zadataka</b> (ukupno 62 boda).</li>
   <li>Odgovore označite znakom <b>X</b> na <b>listu za odgovore</b>. Boduju se samo odgovori označeni na listu za odgovore.</li>
   <li>Točan je samo jedan odgovor. Zadatak s više označenih odgovora boduje se s 0 bodova, kao i neoznačen zadatak.</li>
   <li>Pišite <b>kemijskom olovkom plave ili crne boje</b>. Po knjižici smijete pisati i podcrtavati.</li>
   <li>Zadatak 58 ima pet dijelova (58.1–58.5), svaki nosi 1 bod.</li><li><b>Ispravljanje:</b> pogrešan odgovor precrtajte i stavite u zagrade, upišite točan odgovor i parafirajte (skraćeni potpis).</li></ol></div>${foot}`;
  let q1=`<div class="page"><h3>I. ČITANJE KNJIŽEVNOGA TEKSTA</h3><p class="small">Pročitajte tekstove i riješite zadatke 1.–20.</p>`;
  ex.lit.forEach((tx,ti)=>{ q1+=`<h3>Polazni tekst ${ti+1}: ${esc(tx.title)}</h3><div class="small">${esc(tx.kind||'')} (tekst napisan za vježbu)</div><div class="txt">${esc(tx.text)}</div>`; tx.q.slice(0,5).forEach(q=>{q1+=qBlock(q,n++);}); });
  q1+=`<h3>II. ČITANJE NEKNJIŽEVNOGA TEKSTA</h3><p class="small">Zadatci 21.–30.</p>`;
  ex.nelit.forEach((tx,ti)=>{ q1+=`<h3>Polazni tekst ${ti+5}: ${esc(tx.title)}</h3><div class="txt">${esc(tx.text)}</div>`; tx.q.slice(0,5).forEach(q=>{q1+=qBlock(q,n++);}); });
  q1+=`<h3>III. TEORIJA I POVIJEST KNJIŽEVNOSTI</h3><p class="small">Zadatci 31.–42.</p>`; ex.teor.forEach(q=>{q1+=qBlock(q,n++);});
  q1+=`<h3>IV. HRVATSKI JEZIK</h3><p class="small">Zadatci 43.–57.</p>`; ex.jez.forEach(q=>{q1+=qBlock(q,n++);});
  q1+=`<h3>V. PRIMJENA JEZIČNOGA SUSTAVA</h3><p class="small">Zadatak 58. U tekstu su označena mjesta (1)–(5). Za svako mjesto odaberite pravilan oblik.</p><div class="txt">${esc(ex.z58.text)}</div>`;
  (ex.z58.items||[]).slice(0,5).forEach((it,i)=>{ q1+=`<div class="q"><b>58.${i+1}</b> (${i+1})<div class="opts">${it.o.map((o,j)=>`<div>${LET[j]}. ${esc(o)}</div>`).join('')}</div></div>`; });
  q1+=`</div>`;
  // list za odgovore
  const rows=[]; for(let i=1;i<=57;i++) rows.push(String(i)); for(let i=1;i<=5;i++) rows.push("58."+i);
  const col=a=>`<table class="ans"><tr><td class="n"></td>${[...LET].map(l=>`<td class="n">${l}</td>`).join('')}</tr>${a.map(r=>`<tr><td class="n">${r}</td>${'<td></td>'.repeat(4)}</tr>`).join('')}</table>`;
  const ls=`<div class="page"><h2 style="text-align:center">LIST ZA ODGOVORE</h2><p class="small" style="text-align:center">Hrvatski jezik · Čitanje, književnost i hrvatski jezik · Označite točan odgovor znakom X</p><div class="stick" style="height:18mm">naljepnica</div><div class="cols">${col(rows.slice(0,21))}${col(rows.slice(21,42))}${col(rows.slice(42))}</div></div>`;
  // KNJIŽICA 2
  let k2=head('Sažetak','Ispitna knjižica 2')+`<div class="box"><b>UPUTE</b><ol><li>Ispit traje <b>80 minuta</b>.</li><li>Pročitajte polazni tekst i napišite njegov sažetak od <b>200 do 250 riječi</b>.</li><li>Sažetak treba imati uvod, razradu i zaključak; pišite objektivno i vlastitim riječima.</li><li>Za pisanje koncepta možete upotrijebiti list za koncept, ali konačni tekst čitko napišite u knjižicu.</li><li>Sažetak se ne boduje ako duljina odstupa za više od 10 %, ako je nečitak ili napisan velikim tiskanim slovima.</li><li>Pišite kemijskom olovkom plave ili crne boje.</li></ol></div>${foot}
   <div class="page"><h3>Polazni tekst: ${esc(ex.saz.title)}</h3><div class="small">${esc(ex.saz.author||'')}</div><div class="txt">${esc(ex.saz.text)}</div></div>
   <div class="page lined"><div class="ph">LIST ZA KONCEPT (ne boduje se)</div>${'<div class="ln"></div>'.repeat(30)}</div>${lines(2,'Sažetak')}<p>Broj riječi: ________</p>`;
  // KNJIŽICA 3
  let k3=essayBooklet(w,t,head,foot);
  // KLJUČ
  const keyP=`<div class="page"><h2>KLJUČ ZA ODGOVORE (ne gledaj prije rješavanja!)</h2><div class="cols">${[rows.slice(0,21),rows.slice(21,42),rows.slice(42)].map(a=>`<table class="ans">${a.map(r=>`<tr><td class="n">${r}</td><td>${ex.key[r]||''}</td></tr>`).join('')}</table>`).join('')}</div><p class="small">Bodovanje: zadatci 1.–57. po 1 bod, 58.1–58.5 po 1 bod (ukupno 62). Sažetak i esej predaj u aplikaciji (slikaj) za ocjenu po opisniku.</p></div>`;
  if(which==='esej') body=k3; else body=k1+q1+ls+k2+k3+keyP;
  return `<!DOCTYPE html><html lang="hr"><head><meta charset="utf-8"><title>Probna matura – Hrvatski jezik</title><style>${css}</style></head><body>${body}</body></html>`;
}
function essayBooklet(w,t,head,foot){
  return head('Školski esej','Ispitna knjižica 3')+`<div class="box"><b>UPUTE</b><ol><li>Ispit traje <b>160 minuta</b>.</li><li>Napišite interpretacijski školski esej od <b>najmanje 440 riječi</b> prema zadanim smjernicama.</li><li>Esej se ne boduje ako ne odgovara na smjernice, ako ima premalo riječi (dopušteno odstupanje 10 %), ako je nečitak ili napisan velikim tiskanim slovima.</li><li>Za koncept možete upotrijebiti list za koncept, ali konačni tekst čitko napišite u knjižicu.</li><li>Pišite kemijskom olovkom plave ili crne boje.</li></ol></div>${foot}
  <div class="page"><h3>ZADATAK</h3><p><b>${esc(w.author)}, <i>${esc(w.title)}</i></b></p><p><b>Polazni tekst:</b> ${esc(t.ul)}</p><p class="small">(Na pravoj maturi ulomak je otisnut u knjižici. Za vježbu otvori svoju knjigu na tom mjestu.)</p>
  <p><b>Polazno pitanje:</b> ${esc(t.q)}</p><p><b>Smjernice:</b></p><ul>${t.sm.map(s=>`<li>${esc(s)}</li>`).join('')}</ul><p>Napišite esej od najmanje 440 riječi.</p></div>
  <div class="page lined"><div class="ph">LIST ZA KONCEPT (ne boduje se)</div>${'<div class="ln"></div>'.repeat(30)}</div>${lines(4,'Esej')}<p>Broj riječi: ________</p>`;
}
async function offerDownload(html,filename){
  if(!downloads){ try{ downloads=await claude.use("downloads"); }catch(e){} }
  if(!downloads){ toast('Preuzimanje ovdje nije dostupno.'); return false; }
  try{ await downloads.save({filename,data:new Blob([html],{type:'text/html'})}); return true; }
  catch(e){ try{ await downloads.save({filename,data:html}); return true; }catch(e2){ toast('Preuzimanje nije uspjelo.'); return false; } }
}
window.printEssayOnly=async function(){
  const m=findModule(V.id),t=m.tasks[V.t];
  const head=(sub,knj)=>`<div class="page cover"><div class="small">PROBNA MATURA ZA VJEŽBU · nije službeni ispit NCVVO-a</div><h2>DRŽAVNA MATURA</h2><h1>HRVATSKI JEZIK</h1><h2>${sub}</h2><h2><b>${knj}</b></h2><div class="stick">mjesto za identifikacijsku naljepnicu</div>`;
  const foot=`<div class="foot">Probna matura izrađena za vježbu · Put do petice</div></div>`;
  const fake={esej:{w:m.id,t:V.t}}; let html=examHTML(Object.assign({lit:[],nelit:[],teor:[],jez:[],z58:{text:'',items:[]},saz:{title:'',text:''},key:{}},fake),'esej');
  await offerDownload(html,`esej-${m.id}.html`);
};
function examList(){ const all=[...(S.exams||[])]; EXAMS_REMOTE.forEach(e=>{ if(!all.some(x=>x.id===e.id)) all.push(e); }); return all; }
async function storeExam(ex){
  try{ localStorage.setItem("exam:"+ex.id,JSON.stringify(ex)); }catch(e){}
  S.exams=(S.exams||[]).filter(x=>x.id!==ex.id); S.exams.push({id:ex.id,created:ex.created,res:ex.res||{}}); save();
  if(db&&uid){ try{ await db.doc("data/users/"+uid+"/probne").collection("list").doc(ex.id).set(JSON.parse(JSON.stringify(ex))); }catch(e){console.log(e);} }
}
async function loadExam(id){
  try{ const l=localStorage.getItem("exam:"+id); if(l) return JSON.parse(l); }catch(e){}
  const r=EXAMS_REMOTE.find(x=>x.id===id); if(r) return r;
  if(db&&uid){ try{ const s=await db.doc("data/users/"+uid+"/probne").collection("list").doc(id).get(); if(s.exists) return s.data(); }catch(e){} }
  return null;
}
let EX=null;
VIEWS.velika=function(app){
  if(V.id && (!EX||EX.id!==V.id)){ app.innerHTML=`<div class="card"><span class="spin"></span>Učitavam…</div>`; loadExam(V.id).then(e=>{ if(!e){toast('Probna nije pronađena.');go('velika');return;} EX=e;render();}); return; }
  if(V.id&&EX) return examView(app);
  const list=examList();
  app.innerHTML=`<div class="card"><h2>🖨️ Velika probna matura</h2>
   <p>Napravi cijeli ispit iz Hrvatskog <b>kao na pravoj maturi</b> i isprintaj ga:</p>
   <ul><li><b>Ispitna knjižica 1</b>: čitanje, književnost i jezik, 58 zadataka, 100 min, s naslovnicom i uputama</li><li><b>List za odgovore</b> za označavanje znakom X</li><li><b>Ispitna knjižica 2</b>: sažetak, 80 min, s polaznim tekstom, listom za koncept i stranicama s crtama</li><li><b>Ispitna knjižica 3</b>: esej, 160 min, sa zadatkom, smjernicama i stranicama s crtama</li><li><b>Ključ za odgovore</b> na zadnjoj stranici (ne gledaj prije!)</li></ul>
   <div class="box">Kao na maturi: 1. dan test (100 min) i sažetak (80 min), 2. dan esej (160 min). Počni u 9:00 i piši kemijskom olovkom. Kad završiš, ovdje upiši ili slikaj odgovore, a Claude ti ocijeni sažetak i esej.</div>
   <button class="btn full gold" onclick="makeExam()">✨ Napravi novu probnu maturu</button><div id="fb"></div>
   <div class="box">💡 Najbolja vježba su i <b>pravi stari ispiti</b>: NCVVO na <a href="https://www.ncvvo.hr" target="_blank">ncvvo.hr</a> objavljuje ispite i rješenja s prošlih matura. Isprintaj ih i rješavaj na isti način.</div>
   ${list.length?`<h3>Tvoje probne mature</h3>${list.slice().reverse().map(e=>`<div class="step" onclick="EX=null;go('velika',{id:'${e.id}'})"><div class="n">📄</div><div><b>Probna od ${esc(e.created)}</b><small>${e.res&&e.res.total!=null?`Rezultat: ${e.res.total}/110`:'Još nije ocijenjena'}</small></div></div>`).join('')}`:''}</div>`;
};
window.makeExam=async function(){
  const fb=document.getElementById('fb'); const s=await ensureSample(); if(!s){fb.innerHTML=aiErr({code:'no_ai'});return;}
  try{ const ex=await buildExam(t=>{fb.innerHTML=`<div class="card mt"><span class="spin"></span>${esc(t)}<br><span class="note">Ovo traje 1–3 minute. Ne zatvaraj stranicu.</span></div>`;});
    await storeExam(ex); EX=ex; go('velika',{id:ex.id});
  }catch(e){ fb.innerHTML=aiErr(e); }
};
function examView(app){
  const ex=EX, r=ex.res||{}, w=WORKS.find(x=>x.id===ex.esej.w);
  const rows=[]; for(let i=1;i<=57;i++) rows.push(String(i)); for(let i=1;i<=5;i++) rows.push("58."+i);
  app.innerHTML=`<div class="card"><h2>📄 Probna matura od ${esc(ex.created)}</h2>
   <button class="btn full" onclick="dlExam()">🖨️ Preuzmi za ispis (sve knjižice + list za odgovore)</button>
   <p class="note">Datoteku otvori u pregledniku na računalu ili mobitelu i odaberi Ispis (ili Spremi kao PDF). Ključ je na zadnjoj stranici: kod ispisa ga možeš izostaviti.</p></div>
  <div class="card"><h3>1️⃣ Test: upiši odgovore s lista za odgovore</h3><p class="note">Klikni slovo koje si označila. Ili slikaj list za odgovore pa ih Claude upiše umjesto tebe.</p>
   ${photoHTML('phA','Slikaj list za odgovore')}<button class="btn sec small" onclick="scanAnswers()">Pročitaj sa slike</button><div id="scanfb"></div>
   <div class="anssheet">${rows.map(q=>`<div class="ar"><b>${q}</b>${[...LET].map(l=>`<span class="ab ${ex.answers[q]===l?'sel':''} ${r.test!=null?(ex.key[q]===l?'ok':(ex.answers[q]===l?'no':'')):''}" onclick="setAns('${q}','${l}')">${l}</span>`).join('')}</div>`).join('')}</div>
   <button class="btn full mt" onclick="scoreTest()">Izračunaj bodove testa</button>${r.test!=null?`<p class="grade">${r.test}/62</p>`:''}</div>
  <div class="card"><h3>2️⃣ Sažetak (${esc(ex.saz.title)})</h3>${photoHTML('phS','Slikaj sažetak')}<button class="btn" onclick="gradeExamSaz()">Ocijeni sažetak</button><div id="sfb">${r.saz!=null?`<p class="grade">${r.saz}/18</p>`:''}</div></div>
  <div class="card"><h3>3️⃣ Esej (${esc(w.author)}: ${esc(w.title)})</h3>${photoHTML('phE','Slikaj esej (sve stranice)')}<button class="btn" onclick="gradeExamEssay()">Ocijeni esej</button><div id="efb">${r.esej!=null?`<p class="grade">${r.esej}/30</p>`:''}</div></div>
  ${r.test!=null&&r.saz!=null&&r.esej!=null?examSummary(r):''}`;
}
function examSummary(r){ const tot=r.test+r.saz+r.esej, pct=Math.round(tot/110*100); const g=pct<30?1:pct<50?2:pct<65?3:pct<80?4:5;
  return `<div class="card hero"><h2>Ukupno: ${tot}/110 (${pct} %)</h2><p>Okvirna ocjena: <b>${g}</b></p><p class="small">Test ${r.test}/62 · Sažetak ${r.saz}/18 · Esej ${r.esej}/30. Prag za prolaz je oko 30 %, a esej ima i svoj prag. Granice za ostale ocjene NCVVO određuje svake godine, pa je ovo samo procjena.</p></div>`; }
window.dlExam=async function(){ await offerDownload(examHTML(EX,'all'),`probna-matura-HJ-${EX.created.replace(/\W+/g,'-')}.html`); };
window.setAns=function(q,l){ EX.answers[q]=EX.answers[q]===l?undefined:l; storeExamDebounced(); render(); };
let stT=null; function storeExamDebounced(){ clearTimeout(stT); stT=setTimeout(()=>storeExam(EX),1500); }
window.scoreTest=function(){ let s=0; Object.keys(EX.key).forEach(q=>{ if(EX.answers[q]&&EX.answers[q]===EX.key[q]) s++; }); EX.res=EX.res||{}; EX.res.test=s; finishExamPart(); render(); };
function finishExamPart(){ const r=EX.res; if(r.test!=null&&r.saz!=null&&r.esej!=null){ r.total=r.test+r.saz+r.esej; award('X:velika',Math.round(r.total/110*100),'za probnu maturu'); } storeExam(EX); }
window.scanAnswers=async function(){ const fb=document.getElementById('scanfb'); const imgs=await getImages('phA'); if(!imgs.length){fb.innerHTML='<p class="bad">Odaberi sliku.</p>';return;}
  if(!(await imagesOK())){fb.innerHTML='<p class="bad">Slike ovdje nisu podržane; upiši odgovore ručno.</p>';return;}
  fb.innerHTML=`<p><span class="spin"></span>Čitam list za odgovore…</p>`;
  try{ const r=await aiJSON(`Na slici je list za odgovore s retcima 1-57 i 58.1-58.5 i stupcima A, B, C, D. Učenica je odgovore označila znakom X. Za svaki redak očitaj označeno slovo; ako je prazno ili je označeno više slova, vrati "". Vrati SAMO JSON: {"answers":{"1":"A","2":"",...,"58.5":"C"}}`,{images:imgs});
    const a=r.answers||{}; Object.keys(a).forEach(k=>{ if(/^[ABCD]$/.test(a[k])) EX.answers[k]=a[k]; }); storeExam(EX); render(); toast('Odgovori upisani, provjeri ih!');
  }catch(e){fb.innerHTML=aiErr(e);} };
window.gradeExamSaz=async function(){ const fb=document.getElementById('sfb'); const imgs=await getImages('phS'); if(!imgs.length){fb.innerHTML='<p class="bad">Odaberi slike.</p>';return;}
  fb.innerHTML=`<p><span class="spin"></span>Ocjenjujem sažetak…</p>`;
  try{ const r=await gradeSazCore(EX.saz,'',imgs); const n=+r.word_count||words(r.transcript); const o=sazResultHTML(r,n,true); EX.res.saz=o.tot; addErrs(r.corrections,'probna: sažetak'); finishExamPart(); fb.innerHTML=o.html; }
  catch(e){fb.innerHTML=e&&e.code==='no_img'?'<p class="bad">Slike ovdje nisu podržane.</p>':aiErr(e);} };
window.gradeExamEssay=async function(){ const fb=document.getElementById('efb'); const imgs=await getImages('phE'); if(!imgs.length){fb.innerHTML='<p class="bad">Odaberi slike.</p>';return;}
  const w=WORKS.find(x=>x.id===EX.esej.w), t=w.tasks[EX.esej.t]; fb.innerHTML=`<p><span class="spin"></span>Ocjenjujem esej…</p>`;
  try{ const r=await gradeEssayCore(w,t,'',imgs); const c=x=>Math.max(0,Math.min(3,Math.round(+x||0))); const n=+r.word_count||words(r.transcript||'');
    let raw=c(r.teza)+c(r.argumentacija)+c(r.povezanost)+c(r.rjecnik)+c(r.pravopis); if(c(r.teza)===0||n<396||r.legible==='nečitljivo') raw=0; const tot=raw*2;
    EX.res.esej=tot; addErrs(r.corrections,'probna: esej'); LAST_ESSAY={m:w,t,text:r.transcript||''}; finishExamPart(); fb.innerHTML=essayResultHTML(r,n,tot,toGrade30(tot),true); }
  catch(e){fb.innerHTML=e&&e.code==='no_img'?'<p class="bad">Slike ovdje nisu podržane.</p>':aiErr(e);} };



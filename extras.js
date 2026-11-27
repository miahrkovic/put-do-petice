/* ===== Skripte, prijava s PIN-om, sigurnosna kopija, računalni prikaz ===== */
"use strict";

/* ---------- računalni prikaz ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.sk{display:block}
.sk .side{margin-bottom:12px}
.sk .side select{width:100%;font:inherit;padding:10px;border:2px solid var(--line);border-radius:12px;background:#fff}
.sk .side .list{display:none}
.sk .doc{overflow-x:auto}
.sk .doc h2{margin-top:6px}.sk .doc h3{color:var(--brand)}
.sk .doc table{min-width:480px}
.sk .doc li{margin:4px 0}
.sres{padding:8px 0;border-bottom:1px solid var(--line);cursor:pointer}.sres:hover b{color:var(--brand)}
.pin{letter-spacing:.3em;text-align:center}
@media (min-width:1000px){
  body{font-size:17px}
  .wrap{max-width:1240px;padding:0 28px 80px}
  .top{padding:14px 0 12px}.top .title{font-size:1.25rem}
  .grid{grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:16px}
  .card{padding:24px 28px}
  .hero h2{font-size:1.7rem}
  .sk{display:grid;grid-template-columns:310px 1fr;gap:22px;align-items:start}
  .sk .side{position:sticky;top:74px;max-height:calc(100vh - 100px);overflow:auto;margin:0}
  .sk .side select{display:none}
  .sk .side .list{display:block}
  .sk .side .ch{padding:8px 10px;border-radius:10px;cursor:pointer;font-size:.93rem;display:flex;gap:8px;align-items:center}
  .sk .side .ch:hover{background:var(--soft)}.sk .side .ch.on{background:var(--brand);color:#fff}
  .sk .doc{font-size:1.02rem;line-height:1.7}
  .calc{grid-template-columns:repeat(3,1fr)}
}
</style>`);

/* ---------- prijava (ime + PIN) ---------- */
function accounts(){ try{ return JSON.parse(localStorage.getItem('mp_accounts')||'{}'); }catch(e){ return {}; } }
function saveAccounts(a){ try{ localStorage.setItem('mp_accounts',JSON.stringify(a)); }catch(e){} }
async function pinHash(name,pin){
  const s='mp|'+name.toLowerCase()+'|'+pin;
  try{ const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(x=>x.toString(16).padStart(2,'0')).join(''); }
  catch(e){ let h=5381; for(const c of s) h=((h<<5)+h+c.charCodeAt(0))|0; return 'f'+h; }
}
function enterProfile(name){
  try{ const p=profiles(); if(!p.includes(name)){ p.push(name); localStorage.setItem('mp_profiles',JSON.stringify(p)); } localStorage.setItem('mp_current',name); }catch(e){}
  location.reload();
}
const jq=s=>String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'");
window.loginAs=async function(name){
  const pin=(document.getElementById('lp_'+btoa(unescape(encodeURIComponent(name))).replace(/=/g,''))||{}).value||'';
  const acc=accounts(), h=await pinHash(name,pin);
  if(acc[name]&&acc[name].h===h){ enterProfile(name); return; }
  if(!acc[name]){ // stari profil bez PIN-a: postavi PIN
    if(!/^\d{4,8}$/.test(pin)){ toast('PIN treba imati 4 do 8 znamenki.'); return; }
    acc[name]={h}; saveAccounts(acc); enterProfile(name); return;
  }
  toast('Krivi PIN. Pokušaj ponovno.');
};
window.registerAcc=async function(){
  const name=(document.getElementById('rn').value||'').trim(), pin=(document.getElementById('rp').value||'').trim();
  if(!name){ toast('Upiši ime.'); return; }
  if(!/^\d{4,8}$/.test(pin)){ toast('PIN treba imati 4 do 8 znamenki.'); return; }
  const acc=accounts();
  if(acc[name]||profiles().includes(name)){ toast('Taj račun već postoji. Prijavi se gore.'); return; }
  acc[name]={h:await pinHash(name,pin)}; saveAccounts(acc); enterProfile(name);
};
window.delProfile=async function(name){
  const pin=prompt('Za brisanje računa „'+name+'“ i sveg napretka upiši PIN (prazno ako ga nema):'); if(pin===null) return;
  const acc=accounts(); if(acc[name]&&acc[name].h!==await pinHash(name,pin)){ toast('Krivi PIN.'); return; }
  if(!confirm('Sigurno obrisati račun i napredak?')) return;
  try{ localStorage.setItem('mp_profiles',JSON.stringify(profiles().filter(x=>x!==name))); localStorage.removeItem('maturaPetica_v1:'+name); delete acc[name]; saveAccounts(acc); if(localStorage.getItem('mp_current')===name) localStorage.removeItem('mp_current'); }catch(e){}
  location.reload();
};
VIEWS.profil=function(app){
  const names=[...new Set([...profiles(),...Object.keys(accounts())])];
  app.innerHTML=`<div class="card hero"><h2>Put do petice 🎯</h2><div class="muted">Priprema za državnu maturu 2027.: Hrvatski, Psihologija, Engleski, Matematika</div></div>
  <div class="card"><h2>Prijava 👋</h2><p class="muted">Svaki račun ima svoje bodove, rezultate i napredak. Sprema se u ovom pregledniku; za drugi uređaj koristi „Sigurnosna kopija“ nakon prijave.</p>
   ${names.map(n=>{const id=btoa(unescape(encodeURIComponent(n))).replace(/=/g,'');return `<div class="step" style="cursor:default"><div class="n">${esc(n[0]||'?').toUpperCase()}</div><div style="flex:1"><b>${esc(n)}</b><div class="row" style="margin:4px 0 0"><input type="password" inputmode="numeric" class="pin" id="lp_${id}" placeholder="PIN" maxlength="8" style="max-width:130px" onkeydown="if(event.key==='Enter')loginAs('${jq(n)}')"><button class="btn small" onclick="loginAs('${jq(n)}')">Prijava</button></div></div><span class="p" style="cursor:pointer" onclick="delProfile('${jq(n)}')">🗑️</span></div>`;}).join('')}
  </div>
  <div class="card"><h3>Novi račun</h3><div class="calc"><label>Ime<input type="text" id="rn" maxlength="24" placeholder="Tvoje ime"></label><label>PIN (4 do 8 znamenki)<input type="password" inputmode="numeric" class="pin" id="rp" maxlength="8" placeholder="••••" onkeydown="if(event.key==='Enter')registerAcc()"></label></div><button class="btn full" onclick="registerAcc()">Napravi račun</button><p class="note">PIN štiti profil na ovom uređaju. Ne koristi bankovni PIN.</p></div>`;
};
window.logout=function(){ try{ localStorage.removeItem('mp_current'); }catch(e){} location.reload(); };

/* ---------- sigurnosna kopija ---------- */
window.exportCode=function(){ return btoa(unescape(encodeURIComponent(JSON.stringify({p:window.PROFILE,s:S,t:Date.now()})))); };
VIEWS.backup=function(app){
  const code=exportCode();
  app.innerHTML=`<div class="card"><h2>💾 Sigurnosna kopija</h2><p class="muted">Napredak se sprema u ovom pregledniku. Kopiraj kôd ili preuzmi datoteku, pa ga zalijepi na drugom uređaju (Prijava, pa „Učitaj kopiju“).</p>
   <textarea id="bk" readonly style="min-height:90px;font-size:.75rem">${code}</textarea>
   <div class="row"><button class="btn" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById('bk').value).then(()=>toast('Kopirano'))">Kopiraj kôd</button><button class="btn sec" onclick="dlBackup()">Preuzmi datoteku</button></div>
   <h3>Učitaj kopiju</h3><textarea id="bi" placeholder="Zalijepi kôd kopije ovdje"></textarea>
   <button class="btn full gold mt" onclick="importCode()">Učitaj u ovaj račun</button>
   <p class="note">Učitavanje zamjenjuje trenutni napredak ovog računa.</p></div>`;
};
window.dlBackup=function(){ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([exportCode()],{type:'text/plain'})); a.download='put-do-petice-'+(window.PROFILE||'kopija')+'.txt'; document.body.appendChild(a); a.click(); a.remove(); };
window.importCode=function(){
  try{ const o=JSON.parse(decodeURIComponent(escape(atob(document.getElementById('bi').value.trim())))); if(!o||!o.s) throw 0;
    if(!confirm('Zamijeniti napredak računa „'+window.PROFILE+'“ podacima iz kopije?')) return;
    S=Object.assign({done:{},best:{},essays:{},errs:[],wrong:[],days:{},exams:[],calc:{},ver:0},o.s); save(); toast('Učitano'); go('home');
  }catch(e){ toast('Kôd nije valjan.'); }
};

/* ---------- skripte ---------- */
const SKR_SUBJ={psi:'🧠 Psihologija',hj:'📘 Hrvatski',eng:'🇬🇧 Engleski',mat:'📐 Matematika'};
function skrRead(id){ return Object.keys((S.skr||{})[id]||{}).length; }
VIEWS.skripte=function(app){
  const q=(V.q||'').trim().toLowerCase();
  let res='';
  if(q.length>=3){
    const hits=[];
    SKRIPTE.forEach(sk=>sk.c.forEach((c,i)=>{
      const txt=c.h.replace(/<[^>]+>/g,' '); const k=txt.toLowerCase().indexOf(q);
      if(k>=0||c.t.toLowerCase().includes(q)) hits.push({sk,i,c,snip:k>=0?txt.slice(Math.max(0,k-50),k+110).replace(/\s+/g,' '):''});
    }));
    res=`<div class="card"><h3>Rezultati (${hits.length})</h3>${hits.slice(0,30).map(h=>`<div class="sres" onclick="go('skripta',{id:'${h.sk.id}',c:${h.i}})"><b>${esc(h.sk.t)}</b> › ${esc(h.c.t)}<div class="note">…${esc(h.snip)}…</div></div>`).join('')||'<p class="note">Nema rezultata.</p>'}</div>`;
  }
  app.innerHTML=`<div class="card hero"><h2>📚 Skripte</h2><div class="muted">Sve gradivo na jednom mjestu. Označi poglavlja kao pročitana za bodove.</div></div>
   <div class="card"><div class="row"><input type="text" id="sq" placeholder="Traži u svim skriptama (npr. Milgram, jat, kondicional)" value="${esc(V.q||'')}" onkeydown="if(event.key==='Enter')go('skripte',{q:this.value})"><button class="btn" onclick="go('skripte',{q:document.getElementById('sq').value})">Traži</button></div></div>${res}
   ${Object.keys(SKR_SUBJ).map(s=>`<div class="sec-h">${SKR_SUBJ[s]}</div><div class="grid">${SKRIPTE.filter(x=>x.s===s).map(x=>{const r=skrRead(x.id);return `<div class="tile" onclick="go('skripta',{id:'${x.id}',c:0})"><div class="em">📄</div><h4>${esc(x.t)}</h4><p>${x.c.length} poglavlja</p><div class="prog">${r>=x.c.length?'✅ Pročitano':r+'/'+x.c.length+' poglavlja'}</div></div>`;}).join('')}</div>`).join('')}`;
};
VIEWS.skripta=function(app){
  const sk=SKRIPTE.find(x=>x.id===V.id), i=Math.min(V.c||0,sk.c.length-1), c=sk.c[i];
  const done=!!((S.skr||{})[sk.id]||{})[i];
  const list=sk.c.map((x,j)=>`<div class="ch ${j===i?'on':''}" onclick="go('skripta',{id:'${sk.id}',c:${j}})"><span>${((S.skr||{})[sk.id]||{})[j]?'✅':'•'}</span><span>${esc(x.t)}</span></div>`).join('');
  app.innerHTML=`<div class="sk"><div class="side card"><b>${esc(sk.t)}</b>
    <select onchange="go('skripta',{id:'${sk.id}',c:+this.value})">${sk.c.map((x,j)=>`<option value="${j}" ${j===i?'selected':''}>${esc(x.t)}</option>`).join('')}</select>
    <div class="list">${list}</div><button class="btn sec small mt" onclick="go('skripte')">← Sve skripte</button></div>
   <div><div class="card lesson doc"><h2>${esc(c.t)}</h2>${c.h}</div>
   <div class="row"><button class="btn sec" ${i===0?'disabled':''} onclick="go('skripta',{id:'${sk.id}',c:${i-1}})">← Prethodno</button>
   <button class="btn ${done?'sec':'gold'}" onclick="skrMark('${sk.id}',${i})">${done?'✅ Pročitano (makni oznaku)':'Označi kao pročitano'}</button>
   <button class="btn" ${i===sk.c.length-1?'disabled':''} onclick="go('skripta',{id:'${sk.id}',c:${i+1}})">Sljedeće →</button></div></div></div>`;
};
window.skrMark=function(id,i){
  S.skr=S.skr||{}; S.skr[id]=S.skr[id]||{};
  const sk=SKRIPTE.find(x=>x.id===id);
  if(S.skr[id][i]){ delete S.skr[id][i]; save(); render(); return; }
  S.skr[id][i]=true; save();
  if(Object.keys(S.skr[id]).length>=sk.c.length) award('L:skr:'+id,1,'za pročitanu skriptu');
  const nxt=i+1<sk.c.length?i+1:i; go('skripta',{id,c:nxt});
};
/* kartica Skripte u tabovima predmeta */
const _subjTabs=subjTabs;
subjTabs=function(){ return _subjTabs().replace(/<\/div>\s*$/,`<span class="subj" onclick="go('skripte')">📚 Skripte</span><span class="subj" onclick="go('backup')">💾 Kopija</span></div>`); };
/* odjava */
const _home2=VIEWS.home;
VIEWS.home=function(app){ _home2(app); app.insertAdjacentHTML('beforeend',`<p class="note center"><a href="#" onclick="event.preventDefault();logout()">Odjava</a></p>`); };

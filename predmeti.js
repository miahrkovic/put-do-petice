/* ===== Odabir predmeta i razina (za više korisnica) ===== */
const PRED_INFO={
 hj:{n:'📘 Hrvatski jezik',lv:null},
 eng:{n:'🇬🇧 Engleski jezik',lv:['A','B']},
 mat:{n:'📐 Matematika',lv:['A','B']},
 psi:{n:'🧠 Psihologija',izb:1},
 pig:{n:'🏛️ Politika i gospodarstvo',izb:1}
};
/* što je od sadržaja trenutno gotovo */
const PRED_READY={'eng:A':1,'eng:B':1,'mat:A':1,'mat:B':1,'hj':1,'psi':1,'pig':1};
function predSel(){ return S.pred||null; }
function predHas(subj,lv){
  const p=predSel(); if(!p) return true;
  if(subj==='hj') return !!p.hj;
  if(subj==='eng'||subj==='mat') return p[subj]===lv || (lv==null && !!p[subj]);
  return (p.izb||[]).includes(subj);
}
function predReady(subj,lv){ const k=lv?subj+':'+lv:subj; return !!PRED_READY[k]; }
function skMeta(id){
  if(id.startsWith('hrv')) return ['hj',null];
  if(id==='mata_dop') return ['mat','A'];
  if(id==='mat_dop') return ['mat','B'];
  if(id==='engb_4') return ['eng','B'];
  if(id==='enga_dop') return ['eng','A'];
  if(id.startsWith('psi')) return ['psi',null];
  if(id.startsWith('pig')) return ['pig',null];
  if(id==='eng'||id.startsWith('eng_p')||id.startsWith('enga')) return ['eng','A'];
  if(id.startsWith('engb')) return ['eng','B'];
  if(id==='mat'||id.startsWith('mat_p')||/^mat\d/.test(id)) return ['mat','B'];
  if(id.startsWith('mata')) return ['mat','A'];
  const mi=id.match(/^(bio|kem|fiz|pov|geo|soc|fil|log|inf|liu|glu|vje|eti)/); if(mi) return [mi[1],null];
  return [null,null];
}
const _ALL_SK=window.SKRIPTE, _ALL_LE=window.LEKCIJE;
function _vis(id){ const [s,l]=skMeta(id); if(s===null) return true; if(s==='mat'&&l==='B'&&predSel()&&predSel().mat==='A') return true; return predHas(s,l); }
window.predVis=_vis;
function withFilter(fn){ return function(app){
  window.SKRIPTE=_ALL_SK.filter(x=>_vis(x.id)); window.LEKCIJE=_ALL_LE.filter(x=>_vis(x.id));
  try{ fn(app); } finally { window.SKRIPTE=_ALL_SK; window.LEKCIJE=_ALL_LE; } }; }
VIEWS.skripte=withFilter(VIEWS.skripte);
VIEWS.lekcije=withFilter(VIEWS.lekcije);
SKR_SUBJ.pig='🏛️ Politika i gospodarstvo';
LES_SUBJ.pig='🏛️ Politika i gospodarstvo';
/* tabovi predmeta: pokaži samo odabrane */
const _subjTabs4=subjTabs;
subjTabs=function(){
  let h=_subjTabs4();
  const hide=[['Hrvatski',predHas('hj')],['Matematika',!!(predSel()&&predSel().mat)||!predSel()],['Engleski',!!(predSel()&&predSel().eng)||!predSel()],['Psihologija',predHas('psi')]];
  hide.forEach(([name,show])=>{ if(!show) h=h.replace(new RegExp('<span class="subj[^"]*"[^>]*>[^<]*'+name+'[^<]*</span>'),''); });
  if(predSel()&&predHas('pig')) h=h.replace(/<\/div>\s*$/,`<span class="subj ${S.subj==='pig'?'on':''}" onclick="S.subj='pig';save();go('pig_home')">🏛️ Politika i gospodarstvo</span></div>`);
  return h.replace(/<\/div>\s*$/,`<span class="subj" onclick="go('odabir')">⚙️ Predmeti</span></div>`);
};
/* ekran odabira */
VIEWS.odabir=function(app){
  const p=S.pred||{hj:true,eng:'A',mat:'B',izb:[]};
  window._pp=JSON.parse(JSON.stringify(p));
  predDraw(app);
};
function predDraw(app){
  app=app||document.getElementById('app'); const p=window._pp;
  const lvBtn=(s,l)=>`<button class="btn ${p[s]===l?'':'sec'} small" onclick="predSet('${s}','${l}')">${l} razina${predReady(s,l)?'':' (u izradi)'}</button>`;
  app.innerHTML=`<div class="card hero"><h2>Odaberi svoje predmete</h2><div class="muted">Stranica će ti pokazati samo ono što učiš. Možeš ih promijeniti kasnije (⚙️ Predmeti).</div></div>
  <div class="card"><h3>Obvezni</h3>
   <div class="row"><b>📘 Hrvatski jezik</b></div>
   <div class="row"><b>🇬🇧 Engleski</b>${lvBtn('eng','A')}${lvBtn('eng','B')}</div>
   <div class="row"><b>📐 Matematika</b>${lvBtn('mat','A')}${lvBtn('mat','B')}</div></div>
  <div class="card"><h3>Izborni (možeš odabrati više)</h3>
   ${['psi','pig'].map(k=>`<div class="row"><button class="btn ${(p.izb||[]).includes(k)?'':'sec'} small" onclick="predIzb('${k}')">${(p.izb||[]).includes(k)?'✅':'➕'} ${PRED_INFO[k].n}${predReady(k)?'':' (u izradi)'}</button></div>`).join('')}</div>
  <button class="btn full" onclick="predSave()">Spremi i kreni</button>
  <p class="note center">„U izradi” znači da skripta i lekcije za taj predmet još nisu gotove.</p>`;
}
window.predSet=function(s,l){ window._pp[s]=l; predDraw(); };
window.predIzb=function(k){ const a=window._pp.izb=window._pp.izb||[]; const i=a.indexOf(k); if(i>=0) a.splice(i,1); else a.push(k); predDraw(); };
window.predSave=function(){
  const p=window._pp; p.hj=true; S.pred=p;
  const order=['hj','eng','mat',...(p.izb||[])]; if(!order.includes(S.subj)) S.subj=order[0];
  save(); go('home'); };
/* Politika i gospodarstvo: početna dok nema sadržaja */
VIEWS.pig_home=function(app){
  app.innerHTML=subjTabs()+`<div class="card hero"><h2>🏛️ Politika i gospodarstvo</h2><div class="muted">Izborni predmet</div></div>
  ${_ALL_SK.some(x=>x.id.startsWith('pig'))?'':`<div class="card"><p>Skripta i lekcije za ovaj predmet su u izradi.</p></div>`}
  <div class="row"><button class="btn" onclick="go('skripte')">📚 Skripte</button><button class="btn" onclick="go('lekcije')">🎬 Lekcije</button></div>`;
};
/* ulazna vrata: bez odabira idi na odabir */
const _home5=VIEWS.home;
VIEWS.home=function(app){
  if(window.PROFILE && !S.pred){ VIEWS.odabir(app); return; }
  if(!window.PROFILE){ _home5(app); return; }
  if(S.subj==='pig'){ VIEWS.pig_home(app); return; }
  _home5(app);
};

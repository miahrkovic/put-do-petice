/* ===== Dizajn i navigacija: donja traka, središta (Učenje, Vježba, Ispit, Više), kartica „Danas” ===== */
(function(){
const css=document.createElement('style');
css.textContent=`
.wrap{padding-bottom:96px}
.top{backdrop-filter:blur(8px);background:color-mix(in srgb,var(--bg) 88%,transparent)}
.subjects{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:2px 0 8px;margin-bottom:8px}
.subjects::-webkit-scrollbar{display:none}
.subj{white-space:nowrap;flex:0 0 auto;box-shadow:0 1px 0 rgba(0,0,0,.04)}
.card{border-radius:20px;box-shadow:0 1px 2px rgba(0,0,0,.03)}
.btn{border-radius:14px;padding:12px 20px;box-shadow:0 2px 0 rgba(0,0,0,.12)}
.btn:active{transform:translateY(1px);box-shadow:none}
.tile{border-radius:18px}
.hub{display:grid;gap:10px}
.hub .it{display:flex;gap:14px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px;cursor:pointer}
.hub .it:active{transform:scale(.99)}
.hub .em{font-size:1.7rem;width:44px;height:44px;border-radius:14px;background:var(--soft);display:grid;place-items:center;flex:0 0 44px}
.hub b{display:block;font-size:1.02rem}.hub small{color:var(--muted);font-size:.85rem}
.hub .bd{margin-left:auto;background:var(--brand);color:#fff;border-radius:99px;padding:2px 10px;font-weight:800;font-size:.82rem}
.today2{background:linear-gradient(135deg,var(--brand),#a3485a);color:#fff;border:0}
.today2 h3{color:#fff;margin:0 0 6px;font-family:Fraunces,serif}
.today2 .stats{display:flex;gap:10px;margin:10px 0}
.today2 .st{flex:1;background:rgba(255,255,255,.16);border-radius:14px;padding:8px 6px;text-align:center}
.today2 .st b{display:block;font-size:1.25rem;line-height:1.2}.today2 .st span{font-size:.72rem;opacity:.9}
.today2 .btn{background:#fff;color:var(--brand);width:100%;box-shadow:none}
.today2 .bar{background:rgba(255,255,255,.25)}.today2 .bar>div{background:#fff}
#bnav{position:fixed;left:0;right:0;bottom:0;z-index:30;display:flex;justify-content:space-around;background:var(--card);border-top:1px solid var(--line);padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
#bnav button{flex:1;background:none;border:0;font:inherit;display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 0;color:var(--muted);cursor:pointer;font-size:.68rem;font-weight:800;position:relative}
#bnav button span{font-size:1.35rem;line-height:1.2;filter:grayscale(.6);opacity:.75}
#bnav button.on{color:var(--brand)}#bnav button.on span{filter:none;opacity:1}
#bnav button.on::before{content:"";position:absolute;top:-7px;width:28px;height:3px;border-radius:3px;background:var(--brand)}
#bnav i{position:absolute;top:0;margin-left:20px;background:var(--bad);color:#fff;border-radius:99px;font-style:normal;font-size:.62rem;padding:0 5px;min-width:16px}
.toast{bottom:90px!important}
html.dark #bnav{background:var(--card)}
`;
document.head.appendChild(css);

/* gornja traka: samo predmeti */
const _prev=subjTabs;
subjTabs=function(){ const h=_prev(); const sp=h.match(/<span class="subj[^"]*" onclick="S\.subj=[^>]*>[^<]*<\/span>/g)||[]; return `<div class="subjects">${sp.join('')}</div>`; };

const nz=n=>n>0?n:0;
function counts(){ const lw=Object.keys(S.lw||{}).length; const t=Math.floor(Date.now()/86400000); const fc=S.fc||{}; const due=Object.keys(fc).filter(k=>fc[k].due<=t).length; return {lw,due}; }
function hub(title,sub,items){ return (app)=>{ app.innerHTML=`${subjTabs()}<div class="card" style="background:none;border:0;padding:4px 2px 0"><h2>${title}</h2><p class="muted" style="margin:0 0 6px">${sub}</p></div><div class="hub">${items().map(i=>`<div class="it" onclick="${i[3]}"><div class="em">${i[0]}</div><div><b>${i[1]}</b><small>${i[2]}</small></div>${i[4]?`<span class="bd">${i[4]}</span>`:''}</div>`).join('')}</div>`; }; }
VIEWS.hub_uci=hub('📚 Učenje','Lekcije, skripte i brzi sažeci',()=>[['🎬','Lekcije','Slajdovi s objašnjenjima i kviz na kraju',"go('lekcije')"],['📚','Skripte','Cijelo gradivo za čitanje',"go('skripte')"],['⚡','Brzi sažeci','Samo natuknice iz lekcija',"go('sazeci')"],['📐','Formule','Matematika na jednom mjestu',"go('formule')"]]);
VIEWS.hub_vjezba=hub('🎯 Vježba','Ponavljaj pametno i provjeri znanje',()=>{const c=counts();return [['🃏','Kartice','Ponavljanje u sve rjeđim razmacima',"go('kartice')",c.due||''],['🧠','Moje greške','Pitanja koja si pogriješila',"go('greske2')",c.lw||''],['📝','Probni ispit','Pitanja iz svih lekcija, s mjerenjem vremena',"go('probni')"],['✍️','Provjera eseja i sažetka','Ocijeni tekst po kriterijima',"go('esej')"]];});
VIEWS.hub_ispit=hub('📅 Ispit','Datumi, bodovi i plan do mature',()=>[['📅','Ispiti 2027.','Datumi, struktura i ljestvica ocjena',"go('ispit2027')"],['📅','Moj plan učenja','Skripte redom, dan po dan, do mature',"go('dm_plan')"],['📈','Moj napredak','Rezultati probnih i matura u PDF-u',"go('dm_napredak')"],['🎯','Bodovi u ocjenu','Pragovi NCVVO-a za 2027.',"go('dm_ocj')"],['🎯','Ciljevi','Tvoji ciljevi po predmetima',"go('ciljevi')"]]);
VIEWS.hub_vise=function(app){
  const dark=document.documentElement.classList.contains('dark');
  app.innerHTML=`${subjTabs()}<div class="card" style="background:none;border:0;padding:4px 2px 0"><h2>⚙️ Više</h2></div><div class="hub">${[['🎒','Predmeti i razine','Promijeni A/B razinu i izborne predmete',"go('odabir')"],['💾','Kopija napretka','Spremi ili vrati napredak',"go('backup')"],[dark?'☀️':'🌙',dark?'Svijetli način':'Tamni način','Prebaci izgled stranice',"DD_dark()"],['👤','Promijeni profil','Drugi korisnik na ovom uređaju',"localStorage.removeItem('mp_current');location.reload()"]].map(i=>`<div class="it" onclick="${i[3]}"><div class="em">${i[0]}</div><div><b>${i[1]}</b><small>${i[2]}</small></div></div>`).join('')}</div><p class="note center mt">Profil: <b>${esc(window.PROFILE||'')}</b></p>`;
};
/* kartica Danas na početnoj */
function myL(){ return (window.LEKCIJE||[]).filter(L=>!window.predVis||window.predVis(L.id)); }
function todayCard(){
  const L=myL(), done=L.filter(x=>(S.les||{})[x.id]!=null).length, nxt=L.find(x=>(S.les||{})[x.id]==null), c=counts();
  const d0=S.mdate||(window.DD_first?DD_first():'2027-06-14'); const days=Math.max(0,Math.ceil((new Date(d0)-new Date())/86400000));
  const st=(typeof streak==='function')?streak():0;
  return `<div class="card today2"><h3>Danas</h3><div class="stats"><div class="st"><b>${days}</b><span>dana do ispita</span></div><div class="st"><b>${st}🔥</b><span>dana zaredom</span></div><div class="st"><b>${c.due+c.lw}</b><span>za ponoviti</span></div></div>
  <div class="bar"><div style="width:${L.length?Math.round(done/L.length*100):0}%"></div></div><p style="margin:2px 0 10px;font-size:.85rem">Lekcije: ${done} / ${L.length}</p>
  ${nxt?`<button class="btn" onclick="go('lekcija',{id:'${nxt.id}'})">▶ Nastavi: ${esc(nxt.t)}</button>`:'<p>Sve lekcije su prođene. Ponavljaj kartice i greške.</p>'}
  ${(c.due+c.lw)?`<button class="btn" style="margin-top:8px;background:rgba(255,255,255,.2);color:#fff" onclick="go('${c.due?'kartice':'greske2'}')">Ponovi ${c.due?'kartice':'greške'} (${c.due||c.lw})</button>`:''}</div>`;
}
const _h=VIEWS.home;
VIEWS.home=function(app){ _h(app); if(!window.PROFILE) return; const sj=app.querySelector('.subjects'); const h=todayCard(); if(sj) sj.insertAdjacentHTML('afterend',h); else app.insertAdjacentHTML('afterbegin',h); };
/* donja traka */
const NAV=[['home','🏠','Početna',['home']],['hub_uci','📚','Učenje',['hub_uci','lekcije','lekcija','skripte','skripta','sazeci','formule']],['hub_vjezba','🎯','Vježba',['hub_vjezba','kartice','greske2','probni','probni_q','esej']],['hub_ispit','📅','Ispit',['hub_ispit','ispit2027','mplan','plan','calc','ciljevi']],['hub_vise','⚙️','Više',['hub_vise','odabir','backup']]];
function mk(){ let n=document.getElementById('bnav'); if(!n){ n=document.createElement('div'); n.id='bnav'; document.body.appendChild(n); } return n; }
function upd(){
  const n=mk(); const hide=!window.PROFILE||['profil','odabir'].includes(V.v)&&!(S.pred&&S.pred.done);
  const c=counts();
  n.style.display=(!window.PROFILE||V.v==='profil')?'none':'flex';
  n.innerHTML=NAV.map(([v,e,l,m])=>`<button class="${m.includes(V.v)?'on':''}" onclick="go('${v}')"><span>${e}</span>${l}${v==='hub_vjezba'&&(c.due+c.lw)?`<i>${c.due+c.lw}</i>`:''}</button>`).join('');
}
const _r=render; render=function(){ _r(); upd(); };
upd();
})();

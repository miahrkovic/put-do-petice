/* ===== Probni ispit: nasumična pitanja iz svih lekcija jednog predmeta ===== */
(function(){
const PB={};
function pool(subj){
  const out=[]; (window.LEKCIJE||[]).forEach(L=>{ if(L.s!==subj) return; if(window.predVis&&!window.predVis(L.id)) return; L.quiz.forEach(q=>out.push({q:q.q,o:q.o,a:q.a,e:q.e,id:L.id,t:L.t})); });
  (window.EXTRA_Q||[]).forEach(x=>{ if(x.s!==subj) return; if(window.predVis&&!window.predVis(x.id)) return; out.push(x); });
  return out;
}
function shuffle(a){ for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }
VIEWS.probni=function(app){
  const names=(typeof LES_SUBJ!=='undefined')?LES_SUBJ:{};
  const tiles=Object.keys(names).map(s=>{const n=pool(s).length; if(!n) return ''; const b=((S.probni||{})[s]||{});
    return `<div class="tile" onclick="pbStart('${s}')"><div class="em">📝</div><h4>${esc(names[s])}</h4><p>${Math.min(20,n)} pitanja (od ${n})</p><div class="prog">${b.n?'Najbolje: '+b.best+'%, pokušaja: '+b.n:'Još nisi pokušala'}</div></div>`;}).join('');
  app.innerHTML=`${typeof subjTabs==='function'?subjTabs():''}<div class="card"><h3>📝 Probni ispit</h3><p class="note">Nasumična pitanja iz svih lekcija predmeta. Na kraju vidiš koje lekcije ponoviti. Za pravi osjećaj ispita riješi i stare mature (vidi skripte „priprema uz stare mature”).</p></div><div class="grid">${tiles}</div>`;
};
window.pbStart=function(s){
  const q=shuffle(pool(s)).slice(0,20).map(x=>{const idx=x.o.map((_,i)=>i); shuffle(idx); return {q:x.q,o:idx.map(i=>x.o[i]),a:idx.indexOf(x.a),e:x.e,id:x.id,t:x.t};});
  PB.s=s; PB.q=q; PB.i=0; PB.score=0; PB.wrong={}; PB.t0=Date.now(); go('probni_q');
};
VIEWS.probni_q=function(app){ if(!PB.q){go('probni');return;} pbDraw(app); };
function pbDraw(app){
  app=app||document.getElementById('app'); const q=PB.q[PB.i];
  if(!q){ return pbEnd(app); }
  app.innerHTML=`<div class="card"><h3>Pitanje ${PB.i+1} / ${PB.q.length}</h3><p style="font-size:1.1rem;font-weight:700">${esc(q.q)}</p>${q.o.map((o,j)=>`<button class="btn sec" style="display:block;width:100%;text-align:left;margin:6px 0" onclick="pbAns(${j})">${esc(o)}</button>`).join('')}<div id="pfb"></div><button class="btn sec small mt" onclick="go('probni')">Prekini</button></div>`;
}
window.pbAns=function(j){
  const q=PB.q[PB.i],ok=j===q.a; if(ok) PB.score++; else PB.wrong[q.id]=q.t;
  document.getElementById('pfb').innerHTML=`<p style="font-weight:800">${ok?'✅ Točno':'❌ Netočno'}</p><p class="note">${esc(q.e)}</p><button class="btn" onclick="PBnext()">Dalje →</button>`;
  document.querySelectorAll('.card button.btn.sec').forEach(b=>b.disabled=true);
};
window.PBnext=function(){ PB.i++; pbDraw(); };
function pbEnd(app){
  const n=PB.q.length,pct=Math.round(PB.score/n*100),sec=Math.round((Date.now()-PB.t0)/1000);
  S.probni=S.probni||{}; const b=S.probni[PB.s]||{n:0,best:0}; b.n++; b.best=Math.max(b.best,pct); b.last=pct; S.probni[PB.s]=b; save(); award('P:'+PB.s+':'+b.n,2,'za probni ispit');
  const w=Object.keys(PB.wrong);
  app.innerHTML=`<div class="card"><h3>Probni ispit gotov</h3><p style="font-size:1.6rem;font-weight:800">${PB.score} / ${n} (${pct} %)</p><p class="note">Vrijeme: ${Math.floor(sec/60)} min ${sec%60} s</p>${w.length?`<p><b>Ponovi ove lekcije:</b></p>${w.map(id=>`<button class="btn sec" style="display:block;width:100%;text-align:left;margin:4px 0" onclick="go('lekcija',{id:'${id}'})">${esc(PB.wrong[id])}</button>`).join('')}`:'<p>Bez pogreške. Odlično!</p>'}<div class="row mt"><button class="btn" onclick="pbStart('${PB.s}')">Novi probni</button><button class="btn sec" onclick="go('probni')">Svi predmeti</button></div></div>`;
}
const _st=subjTabs;
subjTabs=function(){ return _st().replace(/<\/div>\s*$/,`<span class="subj" onclick="go('probni')">📝 Probni</span></div>`); };
})();

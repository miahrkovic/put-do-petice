/* ===== Alati: plan do mature i provjera eseja/sažetka ===== */
(function(){
function myLessons(){ return (window.LEKCIJE||[]).filter(L=>!window.predVis||window.predVis(L.id)); }
VIEWS.mplan=function(app){
  const d=S.mdate||''; const L=myLessons(); const done=L.filter(x=>(S.les||{})[x.id]!=null).length;
  let body='<p class="note">Upiši datum prvog ispita kojeg polažeš (točne datume objavljuje NCVVO na ncvvo.hr).</p>';
  if(d){
    const days=Math.ceil((new Date(d)-new Date())/86400000), weeks=Math.floor(days/7);
    if(days<=0){ body+='<p>Taj datum je prošao ili je danas.</p>'; }
    else{
      const learn=Math.max(1,weeks-6), rem=L.length-done, per=Math.ceil(rem/learn);
      const pr=S.probni||{}; const np=Object.values(pr).reduce((a,b)=>a+(b.n||0),0);
      body+=`<div class="card"><p style="font-size:1.3rem;font-weight:800">Do ispita: ${days} dana (${weeks} tjedana)</p>
      <p>Lekcije gotove: <b>${done} / ${L.length}</b> · probnih ispita riješeno: <b>${np}</b></p></div>
      <div class="card"><h3>Tjedni plan</h3><ul>
      <li><b>Sada do ${Math.max(0,weeks-6)}. tjedna prije ispita (učenje):</b> ${per} lekcija tjedno (kviz na kraju svake), po jedan probni ispit iz svakog predmeta tjedno.</li>
      <li><b>Zadnjih 6 tjedana:</b> bez novog gradiva. Svaki tjedan jedan stari ispit u zadanom vremenu iz svakog predmeta (vidi skripte „priprema uz stare mature”) i ispravljanje pogrešaka.</li>
      <li><b>Hrvatski:</b> jedan esej (160 min) ili sažetak (80 min) svaki tjedan; ocijeni ga alatom ✍️ Esej.</li>
      <li><b>Engleski:</b> svaki dan 10 minuta slušanja, svaki tjedan jedna poruka (B) ili esej (A).</li>
      <li><b>Dan prije ispita:</b> samo kratko ponavljanje i san.</li></ul></div>`;
    }
  }
  app.innerHTML=`${subjTabs()}<div class="card"><h3>🎯 Plan do mature</h3><label>Datum ispita <input type="date" id="mdate" value="${d}" onchange="S.mdate=this.value;save();go('mplan')"></label>${body.indexOf('card')<0?body:''}</div>${body.indexOf('card')>=0?body:''}`;
};
const ES={mode:'esej'};
const CR={esej:[['Središnja tvrdnja','Jasno odgovara na pitanje, točno poznavanje djela'],['Argumentacija','Najmanje dva razrađena argumenta + analiza ulomka'],['Povezanost teksta','Uvod, razrada, zaključak, jasni odlomci'],['Rječnik','Raspon i točni književni pojmovi'],['Pravopis i gramatika','Malo pogrešaka (jat, č/ć, ne uz glagole, veliko slovo)']],
 saz:[['Sadržaj','Opći podatci, tema, autorov stav, osnovne misli'],['Organizacija i stil','Uvod, razrada, zaključak, objektivan ton, vlastite riječi'],['Jezična točnost','Pravopis i gramatika']]};
function words(t){ return (t.trim().match(/\S+/g)||[]).length; }
VIEWS.esej=function(app){
  const m=ES.mode, c=CR[m], hist=(S.esej||[]).slice(-5).reverse();
  app.innerHTML=`${subjTabs()}<div class="card"><h3>✍️ Provjera eseja i sažetka</h3>
  <div class="row"><button class="btn ${m==='esej'?'':'sec'}" onclick="ES_mode('esej')">Esej</button><button class="btn ${m==='saz'?'':'sec'}" onclick="ES_mode('saz')">Sažetak</button></div>
  <p class="note">${m==='esej'?'Esej: najmanje 440 riječi (ispod 396 se ne boduje). Pet sastavnica po 3 boda, zbroj × 2 = 30.':'Sažetak: 200 do 250 riječi (ispod 180 ili iznad 275 se ne boduje). Tri sastavnice po 3 boda, zbroj × 2 = 18.'}</p>
  <textarea id="estxt" rows="10" style="width:100%;font-size:1rem" placeholder="Zalijepi ili napiši tekst ovdje" oninput="ES_count()">${esc(ES.txt||'')}</textarea>
  <p id="escnt" style="font-weight:800"></p>
  <h4>Ocijeni se po kriterijima (0 do 3)</h4>
  ${c.map((x,i)=>`<div style="margin:8px 0"><b>${x[0]}</b><div class="note">${x[1]}</div><select id="cr${i}" onchange="ES_sum()"><option>0</option><option>1</option><option>2</option><option>3</option></select></div>`).join('')}
  <p id="essum" style="font-size:1.2rem;font-weight:800"></p>
  <button class="btn gold" onclick="ES_save()">Spremi rezultat</button>
  ${hist.length?`<h4>Zadnji rezultati</h4>${hist.map(h=>`<p class="note">${h.d} · ${h.m==='esej'?'esej':'sažetak'} · ${h.w} riječi · ${h.p}/${h.mx} bodova</p>`).join('')}`:''}
  <p class="note">Samoocjena je okvirna; ocjenjivači NCVVO-a koriste detaljne opisnike. Usporedi svoj tekst s modelom u skripti „Hrvatski, dio 4”.</p></div>`;
  ES_count(); ES_sum();
};
window.ES_mode=function(m){ ES.mode=m; ES.txt=(document.getElementById('estxt')||{}).value||ES.txt; go('esej'); };
window.ES_count=function(){
  const t=document.getElementById('estxt').value; ES.txt=t; const w=words(t), m=ES.mode; let s='';
  if(m==='esej') s=w>=440?'✅ Duljina u redu':(w>=396?'⚠️ Ispod 440, ali još se boduje (granica 396)':'❌ Ispod 396 riječi, esej se ne boduje');
  else s=(w>=200&&w<=250)?'✅ Duljina u redu':((w>=180&&w<=275)?'⚠️ Izvan 200 do 250, ali se još boduje':'❌ Izvan 180 do 275 riječi, sažetak se ne boduje');
  const par=t.split(/\n\s*\n/).filter(x=>x.trim()).length;
  document.getElementById('escnt').innerHTML=`Riječi: ${w} · odlomaka: ${par}<br>${s}${m==='esej'&&par&&par<4?'<br>⚠️ Preporuka: uvod, najmanje 2 odlomka razrade i zaključak.':''}`;
};
window.ES_sum=function(){
  const c=CR[ES.mode]; let s=0; c.forEach((_,i)=>s+=+document.getElementById('cr'+i).value);
  const mx=ES.mode==='esej'?30:18; document.getElementById('essum').textContent='Okvirno: '+(s*2)+' / '+mx+' bodova';
};
window.ES_save=function(){
  const c=CR[ES.mode]; let s=0; c.forEach((_,i)=>s+=+document.getElementById('cr'+i).value);
  S.esej=S.esej||[]; S.esej.push({d:new Date().toLocaleDateString('hr-HR'),m:ES.mode,w:words(ES.txt||''),p:s*2,mx:ES.mode==='esej'?30:18}); save();
  award('E:'+S.esej.length,2,'za provjeru teksta'); toast('Spremljeno'); go('esej');
};
const _st=subjTabs;
subjTabs=function(){ return _st().replace(/<\/div>\s*$/,`<span class="subj" onclick="go('mplan')">🎯 Do mature</span><span class="subj" onclick="go('esej')">✍️ Esej</span></div>`); };
})();

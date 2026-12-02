/* ===== MATEMATIKA (B) ===== */
"use strict";
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const RNZ=(a,b)=>{let x=0;while(x===0)x=R(a,b);return x;};
const rnd=(x,d=2)=>Math.round(x*10**d)/10**d;
const fmt=x=>{ if(typeof x!=='number') return String(x); const r=rnd(x,2); return String(r).replace('.',','); };
const cx=(a,v,first)=>{ const m=Math.abs(a)===1?v:Math.abs(a)+v; return a<0?(first?'−'+m:' − '+m):(first?m:' + '+m); };
const sgn=(x,first)=>x<0?(first?`−${-x}`:` − ${-x}`):(first?`${x}`:` + ${x}`);
function mcFrom(ans,cands){ // ans number, cands = distractor numbers
  const set=[ans]; for(const c of cands){ if(set.length>=4) break; if(!set.some(s=>Math.abs(s-c)<1e-9)) set.push(c); }
  let k=1; while(set.length<4){ const c=ans+k*(k%2?1:-1)*(Math.abs(ans)>10?Math.round(Math.abs(ans)/5):1); if(!set.some(s=>Math.abs(s-c)<1e-9)) set.push(c); k++; }
  const o=shuffle(set); return {o:o.map(fmt),a:o.findIndex(v=>Math.abs(v-ans)<1e-9)};
}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}

const MAT_TOPICS=[
 {id:"m_pot",area:"Brojevi",em:"🔢",title:"Potencije i korijeni",
  lesson:`<p><b>Pravila:</b> a<sup>m</sup>·a<sup>n</sup>=a<sup>m+n</sup> · a<sup>m</sup>:a<sup>n</sup>=a<sup>m−n</sup> · (a<sup>m</sup>)<sup>n</sup>=a<sup>m·n</sup> · a<sup>0</sup>=1 · a<sup>−n</sup>=1/a<sup>n</sup> · a<sup>m/n</sup>=ⁿ√(a<sup>m</sup>)</p>
  <div class="box"><b>Primjer:</b> 27<sup>2/3</sup> = (∛27)<sup>2</sup> = 3<sup>2</sup> = 9. &nbsp; 2<sup>5</sup>·2<sup>3</sup>:2<sup>6</sup> = 2<sup>5+3−6</sup> = 2<sup>2</sup> = 4.</div>
  <p class="note">Na kalkulatoru: tipka x<sup>y</sup> ili ^; za 27<sup>2/3</sup> upiši 27^(2/3) sa zagradama.</p>`,
  gen(){ if(Math.random()<.5){ const a=R(2,3),m=R(2,7),n=R(1,6),k=R(1,m+n-1); const e=m+n-k; return {q:`Izračunaj: ${a}<sup>${m}</sup> · ${a}<sup>${n}</sup> : ${a}<sup>${k}</sup>`,ans:a**e,sol:`${a}<sup>${m}+${n}−${k}</sup> = ${a}<sup>${e}</sup> = ${a**e}`}; }
   const L=[[8,1,3],[27,1,3],[16,1,4],[16,3,4],[27,2,3],[64,2,3],[81,3,4],[32,2,5],[125,2,3],[4,3,2],[9,3,2],[8,-1,3],[16,-1,2]]; const [b,p,q]=L[R(0,L.length-1)]; const v=Math.round(Math.pow(b,p/q)*1e6)/1e6;
   return {q:`Izračunaj: ${b}<sup>${p}/${q}</sup>`,ans:v,sol:`${b}<sup>${p}/${q}</sup> = (${q===2?'√':q===3?'∛':q+'. korijen iz '}${b})<sup>${p}</sup> = ${fmt(v)}`}; }},
 {id:"m_skup",area:"Brojevi",em:"🧮",title:"Skupovi brojeva i intervali",
  lesson:`<p><b>N</b> ⊂ <b>Z</b> ⊂ <b>Q</b> ⊂ <b>R</b>. Iracionalni brojevi (npr. √2, π) nisu razlomci. Interval [a, b⟩ uključuje a, ne uključuje b.</p>
  <div class="box"><b>Primjer:</b> [−2, 5⟩ ∩ [1, 7] = [1, 5⟩. Rješenje nejednadžbe x ≥ 3 je [3, +∞⟩.</div>`,
  gen(){ const a=R(-6,2),b=R(3,9),c=R(a+1,b-1),d=b+R(1,5); const o=shuffle([`[${c}, ${b}⟩`,`[${a}, ${d}]`,`[${c}, ${d}]`,`[${a}, ${b}⟩`]);
   return {q:`Koliko je [${a}, ${b}⟩ ∩ [${c}, ${d}]?`,mc:{o,a:o.indexOf(`[${c}, ${b}⟩`)},sol:`Presjek su brojevi koji su u oba intervala: od ${c} (uključen) do ${b} (nije uključen): [${c}, ${b}⟩.`}; }},
 {id:"m_post",area:"Algebra i funkcije",em:"💯",title:"Postotci i proporcionalnost",
  lesson:`<p><b>p % od x</b> = x·p/100. Poskupljenje za p %: x·(1 + p/100). Pojeftinjenje za p %: x·(1 − p/100).</p><p><b>Upravno razmjerne</b> veličine: y = k·x (više → više). <b>Obrnuto razmjerne</b>: x·y = k (više radnika → manje dana).</p>
  <div class="box"><b>Primjer:</b> Cijena 80 € snizi se 15 %: 80·0,85 = 68 €. 6 radnika završi posao za 10 dana; 4 radnika za 6·10/4 = 15 dana.</div>`,
  gen(){ const t=R(0,2); if(t===0){ const x=R(4,40)*10,p=[5,10,15,20,25,30,40][R(0,6)],up=Math.random()<.5; const v=x*(1+(up?p:-p)/100); return {q:`Cijena proizvoda je ${x} €. ${up?'Poskupi':'Pojeftini'} za ${p} %. Kolika je nova cijena (u €)?`,ans:v,sol:`${x} · ${up?'(1 + ':'(1 − '}${p}/100) = ${fmt(v)} €`}; }
   if(t===1){ const w=R(3,8),d=R(4,12)*2,w2=R(2,12); const v=w*d/w2; return {q:`${w} radnika obavi posao za ${d} dana. Za koliko dana isti posao obavi ${w2} radnika (jednako brzo)? Zaokruži na dvije decimale.`,ans:v,sol:`Obrnuta razmjernost: ${w}·${d} = ${w2}·x ⇒ x = ${fmt(v)}`}; }
   const a=R(2,9)*10,b=R(1,a/10-1)*5; const v=b/a*100; return {q:`Koliko je posto broj ${b} od broja ${a}? (zaokruži na dvije decimale)`,ans:v,sol:`${b}/${a} · 100 = ${fmt(v)} %`}; }},
 {id:"m_lin",area:"Algebra i funkcije",em:"⚖️",title:"Linearne jednadžbe i nejednadžbe",
  lesson:`<p>Nepoznanice prebaci na jednu stranu, brojeve na drugu (mijenjaj predznak), pa podijeli koeficijentom. Kod nejednadžbe: ako dijeliš <b>negativnim</b> brojem, znak se okreće!</p>
  <div class="box"><b>Primjer:</b> 3x − 5 = x + 7 ⇒ 2x = 12 ⇒ x = 6. &nbsp; −2x + 4 &lt; 10 ⇒ −2x &lt; 6 ⇒ x &gt; −3.</div>`,
  gen(){ if(Math.random()<.6){ const x=R(-9,9),a=RNZ(-6,9),c=RNZ(-6,9); if(a===c) return this.gen(); const b=R(-15,15),d=a*x+b-c*x; return {q:`Riješi jednadžbu: ${cx(a,'x',1)}${sgn(b)} = ${cx(c,'x',1)}${sgn(d)}`,ans:x,sol:`${a}x − ${c}x = ${d} − ${b} ⇒ ${a-c}x = ${d-b} ⇒ x = ${x}`}; }
   const a=RNZ(-5,5),b=R(-10,10),c=R(-10,10); const bound=(c-b)/a; const ans=a>0?Math.floor(bound-1e-9):Math.ceil(bound+1e-9); return {q:`Koji je ${a>0?'najveći':'najmanji'} cijeli broj koji zadovoljava nejednadžbu ${cx(a,'x',1)}${sgn(b)} &lt; ${c}?`,ans,sol:`${a}x &lt; ${c-b} ⇒ x ${a>0?'&lt;':'&gt;'} ${fmt(bound)} (${a<0?'dijeliš negativnim, znak se okreće':'dijeliš pozitivnim'}) ⇒ ${ans}`}; }},
 {id:"m_sus",area:"Algebra i funkcije",em:"🔗",title:"Sustavi linearnih jednadžbi",
  lesson:`<p><b>Metoda suprotnih koeficijenata:</b> pomnoži jednadžbe tako da se jedna nepoznanica poništi zbrajanjem. <b>Metoda supstitucije:</b> iz jedne izrazi x i uvrsti u drugu.</p>
  <div class="box"><b>Primjer:</b> x + y = 7, x − y = 1 ⇒ zbrajanjem 2x = 8 ⇒ x = 4, y = 3.</div>`,
  gen(){ const x=R(-6,8),y=R(-6,8),a=RNZ(-4,5),b=RNZ(-4,5),c=RNZ(-4,5),d=RNZ(-4,5); if(a*d-b*c===0) return this.gen(); const ask=Math.random()<.5?'x':'y';
   return {q:`Riješi sustav: ${cx(a,'x',1)}${cx(b,'y')} = ${a*x+b*y}, &nbsp; ${cx(c,'x',1)}${cx(d,'y')} = ${c*x+d*y}. Koliko je ${ask}?`,ans:ask==='x'?x:y,sol:`Rješenje: x = ${x}, y = ${y}. (Provjeri uvrštavanjem u obje jednadžbe.)`}; }},
 {id:"m_kv",area:"Algebra i funkcije",em:"🟰",title:"Kvadratne jednadžbe, diskriminanta, Vièteove formule",
  lesson:`<p>ax² + bx + c = 0 ⇒ <b>x₁,₂ = (−b ± √D) / (2a)</b>, D = b² − 4ac. D &gt; 0: dva realna rješenja; D = 0: jedno (dvostruko); D &lt; 0: nema realnih.</p><p><b>Vièteove formule:</b> x₁ + x₂ = −b/a, x₁·x₂ = c/a.</p>
  <div class="box"><b>Primjer:</b> x² − 5x + 6 = 0: D = 25 − 24 = 1, x = (5 ± 1)/2 ⇒ x₁ = 3, x₂ = 2. Provjera: 3 + 2 = 5 = −(−5)/1, 3·2 = 6.</div>`,
  gen(){ const p=R(-7,7),q=R(-7,7),a=[1,1,1,2,-1][R(0,4)]; const b=-a*(p+q),c=a*p*q; const t=R(0,2); const eq=`${a===1?'':a===-1?'−':a}x²${b?sgn(b)+'x':''}${c?sgn(c):''} = 0`;
   if(t===0) return {q:`Koje je veće rješenje jednadžbe ${eq}?`,ans:Math.max(p,q),sol:`D = ${b}² − 4·${a}·${c} = ${b*b-4*a*c}; rješenja ${p} i ${q}.`};
   if(t===1) return {q:`Kolika je diskriminanta jednadžbe ${eq}?`,ans:b*b-4*a*c,sol:`D = b² − 4ac = ${b}² − 4·${a}·${c} = ${b*b-4*a*c}`};
   return {q:`Za jednadžbu ${eq} izračunaj x₁ + x₂ + x₁·x₂ (Vièteove formule).`,ans:-b/a+c/a,sol:`x₁+x₂ = −b/a = ${fmt(-b/a)}, x₁·x₂ = c/a = ${fmt(c/a)}, zbroj ${fmt(-b/a+c/a)}`}; }},
 {id:"m_exp",area:"Algebra i funkcije",em:"📈",title:"Eksponencijalne i logaritamske jednadžbe",
  lesson:`<p>a<sup>x</sup> = a<sup>y</sup> ⇒ x = y. log<sub>a</sub> x = y ⇔ a<sup>y</sup> = x. Na kalkulatoru: log (baza 10), ln (baza e); log<sub>a</sub> x = log x / log a.</p><p><b>Rast/pad:</b> N(t) = N₀·(1 + p/100)<sup>t</sup>.</p>
  <div class="box"><b>Primjer:</b> 2<sup>x+1</sup> = 32 = 2<sup>5</sup> ⇒ x = 4. log₃ x = 4 ⇒ x = 81. Štednja 1000 € uz 3 % godišnje nakon 5 god.: 1000·1,03⁵ ≈ 1159,27 €.</div>`,
  gen(){ const t=R(0,2); if(t===0){ const a=[2,3,5][R(0,2)],x=R(-1,4),k=R(-2,3); const v=a**(x+k); const vs=v<1?'1/'+Math.round(1/v):v; return {q:`Riješi: ${a}<sup>x${sgn(k)}</sup> = ${vs}`,ans:x,sol:`${vs} = ${a}<sup>${x+k}</sup> ⇒ x${sgn(k)} = ${x+k} ⇒ x = ${x}`}; }
   if(t===1){ const a=[2,3,10][R(0,2)],y=R(1,4); return {q:`Riješi: log<sub>${a}</sub> x = ${y}`,ans:a**y,sol:`x = ${a}<sup>${y}</sup> = ${a**y}`}; }
   const N=R(5,30)*100,p=[2,3,4,5][R(0,3)],n=R(2,8); const v=N*Math.pow(1+p/100,n); return {q:`Na štednju se uloži ${N} € uz ${p} % godišnjih kamata (složeni kamatni račun). Koliko je novca nakon ${n} godina? (dvije decimale)`,ans:v,sol:`${N} · ${fmt(1+p/100)}<sup>${n}</sup> = ${fmt(v)} €`}; }},
 {id:"m_lf",area:"Algebra i funkcije",em:"📉",title:"Linearna funkcija i pravac",
  lesson:`<p>f(x) = ax + b: a je <b>koeficijent smjera</b> (nagib), b je <b>odsječak na osi y</b>. Kroz točke (x₁, y₁), (x₂, y₂): a = (y₂ − y₁)/(x₂ − x₁). Nultočka: x = −b/a. Paralelni pravci imaju isti a.</p>
  <div class="box"><b>Primjer:</b> Pravac kroz (1, 3) i (3, 7): a = (7 − 3)/(3 − 1) = 2, b = 3 − 2·1 = 1 ⇒ y = 2x + 1.</div>`,
  gen(){ const a=RNZ(-4,4),b=R(-8,8),x1=R(-5,3),x2=x1+R(1,4); const t=R(0,2);
   if(t===0) return {q:`Pravac prolazi točkama (${x1}, ${a*x1+b}) i (${x2}, ${a*x2+b}). Koliki je koeficijent smjera?`,ans:a,sol:`a = (${a*x2+b} − ${a*x1+b}) / (${x2} − ${x1}) = ${a}`};
   if(t===1) return {q:`Pravac prolazi točkama (${x1}, ${a*x1+b}) i (${x2}, ${a*x2+b}). Gdje siječe os y (koliki je b)?`,ans:b,sol:`a = ${a}; b = y₁ − a·x₁ = ${a*x1+b} − ${a}·${x1} = ${b}`};
   return {q:`Kolika je nultočka funkcije f(x) = ${cx(a,'x',1)}${sgn(b)}? (dvije decimale)`,ans:-b/a,sol:`${a}x${sgn(b)} = 0 ⇒ x = ${fmt(-b/a)}`}; }},
 {id:"m_qf",area:"Algebra i funkcije",em:"⛰️",title:"Kvadratna funkcija",
  lesson:`<p>f(x) = ax² + bx + c. <b>Tjeme</b> T(x₀, y₀): x₀ = −b/(2a), y₀ = f(x₀). a &gt; 0: parabola otvorena prema gore, tjeme je <b>minimum</b>; a &lt; 0: maksimum. Nultočke su rješenja f(x) = 0. Sjecište s osi y: (0, c).</p>
  <div class="box"><b>Primjer:</b> f(x) = x² − 4x + 1: x₀ = 4/2 = 2, y₀ = 4 − 8 + 1 = −3 ⇒ T(2, −3), minimum je −3.</div>`,
  gen(){ const a=[1,-1,2,-2][R(0,3)],x0=R(-4,4),y0=R(-9,9); const b=-2*a*x0,c=a*x0*x0+y0; const f=`${a===1?'':a===-1?'−':a}x²${b?sgn(b)+'x':''}${c?sgn(c):''}`;
   return Math.random()<.5?{q:`Kolika je ${a>0?'najmanja':'najveća'} vrijednost funkcije f(x) = ${f}?`,ans:y0,sol:`x₀ = −b/(2a) = ${x0}; y₀ = f(${x0}) = ${y0}`}:{q:`Kolika je prva koordinata tjemena parabole f(x) = ${f}?`,ans:x0,sol:`x₀ = −b/(2a) = −(${b})/(2·${a}) = ${x0}`}; }},
 {id:"m_niz",area:"Algebra i funkcije",em:"🪜",title:"Aritmetički i geometrijski niz",
  lesson:`<p><b>Aritmetički:</b> aₙ = a₁ + (n − 1)d, Sₙ = n/2·(a₁ + aₙ). <b>Geometrijski:</b> aₙ = a₁·q<sup>n−1</sup>, Sₙ = a₁·(qⁿ − 1)/(q − 1).</p>
  <div class="box"><b>Primjer:</b> 3, 7, 11, … : d = 4, a₁₀ = 3 + 9·4 = 39, S₁₀ = 10/2·(3 + 39) = 210. &nbsp; 2, 6, 18, …: q = 3, a₅ = 2·3⁴ = 162.</div>`,
  gen(){ const t=R(0,2); if(t<2){ const a1=R(-5,10),d=RNZ(-4,6),n=R(6,20); const an=a1+(n-1)*d; return t===0?{q:`Aritmetički niz: ${a1}, ${a1+d}, ${a1+2*d}, … Koliki je ${n}. član?`,ans:an,sol:`a${n} = ${a1} + ${n-1}·${d} = ${an}`}:{q:`Koliki je zbroj prvih ${n} članova niza ${a1}, ${a1+d}, ${a1+2*d}, …?`,ans:n*(a1+an)/2,sol:`a${n} = ${an}; S = ${n}/2·(${a1} + ${an}) = ${n*(a1+an)/2}`}; }
   const a1=R(1,5),q=[2,3,-2][R(0,2)],n=R(4,7); return {q:`Geometrijski niz: ${a1}, ${a1*q}, ${a1*q*q}, … Koliki je ${n}. član?`,ans:a1*q**(n-1),sol:`a${n} = ${a1}·(${q})<sup>${n-1}</sup> = ${a1*q**(n-1)}`}; }},
 {id:"m_fun",area:"Algebra i funkcije",em:"🧩",title:"Svojstva funkcija i algebarski izrazi",
  lesson:`<p>Vrijednost funkcije: uvrsti broj umjesto x. Kompozicija (f∘g)(x) = f(g(x)). Kvadrat binoma: (a ± b)² = a² ± 2ab + b²; razlika kvadrata: a² − b² = (a − b)(a + b).</p>
  <div class="box"><b>Primjer:</b> f(x) = 2x − 1, g(x) = x²: f(g(3)) = f(9) = 17. (x + 3)² = x² + 6x + 9.</div>`,
  gen(){ if(Math.random()<.5){ const a=RNZ(-3,4),b=R(-5,5),c=R(-4,4),x=R(-3,4); const g=x*x+c, v=a*g+b; return {q:`f(x) = ${cx(a,'x',1)}${sgn(b)}, g(x) = x²${sgn(c)}. Izračunaj f(g(${x})).`,ans:v,sol:`g(${x}) = ${g}; f(${g}) = ${a}·${g}${sgn(b)} = ${v}`}; }
   const k=RNZ(-7,7); return {q:`Koliki je koeficijent uz x u izrazu (x${sgn(k)})²?`,ans:2*k,sol:`(x${sgn(k)})² = x² ${2*k<0?'−':'+'} ${Math.abs(2*k)}x + ${k*k}`}; }},
 {id:"m_trok",area:"Oblik i prostor",em:"📐",title:"Trokut: Talesov poučak, sličnost, Pitagora",
  lesson:`<p><b>Pitagorin poučak:</b> c² = a² + b² (pravokutni trokut, c je hipotenuza). <b>Sličnost:</b> omjeri odgovarajućih stranica su jednaki. <b>Talesov poučak o proporcionalnosti</b>: paralelni pravci dijele krakove kuta u istom omjeru.</p>
  <div class="box"><b>Primjer:</b> Katete 6 i 8 ⇒ c = √(36 + 64) = 10. Trokuti su slični s omjerom 2 : 3; stranica 10 u manjem odgovara stranici 15 u većem.</div>`,
  gen(){ if(Math.random()<.5){ const T=[[3,4,5],[5,12,13],[8,15,17],[6,8,10],[7,24,25],[9,12,15]]; const [a,b,c]=T[R(0,T.length-1)]; return Math.random()<.5?{q:`Katete pravokutnog trokuta su ${a} cm i ${b} cm. Kolika je hipotenuza (cm)?`,ans:c,sol:`c = √(${a}² + ${b}²) = √${a*a+b*b} = ${c}`}:{q:`Hipotenuza pravokutnog trokuta je ${c} cm, a jedna kateta ${a} cm. Kolika je druga kateta (cm)?`,ans:b,sol:`b = √(${c}² − ${a}²) = ${b}`}; }
   const a=R(2,9),k=R(2,4),b=R(3,12); return {q:`Trokuti ABC i A'B'C' su slični. |AB| = ${a}, |A'B'| = ${a*k}, |BC| = ${b}. Kolika je |B'C'|?`,ans:b*k,sol:`Omjer sličnosti k = ${a*k}/${a} = ${k}; |B'C'| = ${b}·${k} = ${b*k}`}; }},
 {id:"m_krug",area:"Oblik i prostor",em:"⭕",title:"Kružnica i krug",
  lesson:`<p>Opseg O = 2rπ, površina P = r²π. Duljina luka l = rπα/180°, površina kružnog isječka P = r²πα/360°. Obodni kut je pola središnjeg nad istim lukom; obodni kut nad promjerom je 90° (Talesov poučak o kutu nad promjerom).</p>
  <div class="box"><b>Primjer:</b> r = 5: O = 10π ≈ 31,42, P = 25π ≈ 78,54. Središnji kut 72° ⇒ obodni kut nad istim lukom je 36°.</div>`,
  gen(){ const r=R(2,15),t=R(0,3); if(t===0) return {q:`Kolika je površina kruga polumjera ${r} cm? (cm², dvije decimale)`,ans:r*r*Math.PI,sol:`P = ${r}²·π = ${fmt(r*r*Math.PI)}`};
   if(t===1) return {q:`Koliki je opseg kružnice polumjera ${r} cm? (dvije decimale)`,ans:2*r*Math.PI,sol:`O = 2·${r}·π = ${fmt(2*r*Math.PI)}`};
   if(t===2){ const a=[30,45,60,72,90,120,150][R(0,6)]; return {q:`Kolika je duljina luka kružnice polumjera ${r} cm kojemu pripada središnji kut ${a}°? (dvije decimale)`,ans:r*Math.PI*a/180,sol:`l = ${r}·π·${a}/180 = ${fmt(r*Math.PI*a/180)}`}; }
   const s=R(20,170)*2; return {q:`Središnji kut nad lukom iznosi ${s}°. Koliki je obodni kut nad istim lukom (°)?`,ans:s/2,sol:`Obodni = središnji/2 = ${s/2}°`}; }},
 {id:"m_vek",area:"Oblik i prostor",em:"➡️",title:"Vektori i jednadžba pravca",
  lesson:`<p><b>a</b> = (x, y): duljina |<b>a</b>| = √(x² + y²). Zbroj po koordinatama. Skalarni umnožak <b>a</b>·<b>b</b> = x₁x₂ + y₁y₂; okomiti vektori imaju umnožak 0. Udaljenost točaka: d = √((x₂ − x₁)² + (y₂ − y₁)²).</p>
  <div class="box"><b>Primjer:</b> <b>a</b> = (3, −4): |<b>a</b>| = 5. (1, 2)·(4, −2) = 4 − 4 = 0 ⇒ okomiti.</div>`,
  gen(){ const t=R(0,2); if(t===0){ const T=[[3,4],[6,8],[5,12],[8,15],[1,1],[2,3]]; const [x,y]=T[R(0,5)]; const sx=Math.random()<.5?-1:1; return {q:`Kolika je duljina vektora <b>a</b> = (${sx*x}, ${y})? (dvije decimale)`,ans:Math.hypot(x,y),sol:`|<b>a</b>| = √(${x*x} + ${y*y}) = ${fmt(Math.hypot(x,y))}`}; }
   if(t===1){ const a=[R(-5,5),R(-5,5)],b=[R(-5,5),R(-5,5)]; return {q:`Izračunaj skalarni umnožak vektora (${a[0]}, ${a[1]}) i (${b[0]}, ${b[1]}).`,ans:a[0]*b[0]+a[1]*b[1],sol:`${a[0]}·${b[0]} + ${a[1]}·${b[1]} = ${a[0]*b[0]+a[1]*b[1]}`}; }
   const x1=R(-5,5),y1=R(-5,5),dx=R(-6,6),dy=R(-6,6); return {q:`Kolika je udaljenost točaka A(${x1}, ${y1}) i B(${x1+dx}, ${y1+dy})? (dvije decimale)`,ans:Math.hypot(dx,dy),sol:`d = √(${dx}² + ${dy}²) = ${fmt(Math.hypot(dx,dy))}`}; }},
 {id:"m_trig",area:"Mjerenje",em:"📏",title:"Trigonometrija pravokutnog trokuta",
  lesson:`<p>sin α = nasuprotna/hipotenuza, cos α = priležeća/hipotenuza, tg α = nasuprotna/priležeća. Kalkulator mora biti u načinu <b>DEG</b>! Kut iz omjera: α = sin⁻¹(…), tan⁻¹(…).</p>
  <div class="box"><b>Primjer:</b> Hipotenuza 10, α = 30° ⇒ nasuprotna kateta = 10·sin 30° = 5. Katete 3 i 4 ⇒ α = tan⁻¹(3/4) ≈ 36,87°.</div>`,
  gen(){ if(Math.random()<.5){ const c=R(5,20),a=[20,25,30,35,40,50,55,60][R(0,7)]; return {q:`U pravokutnom trokutu hipotenuza je ${c} cm, a kut α = ${a}°. Kolika je kateta nasuprot kutu α? (dvije decimale)`,ans:c*Math.sin(a*Math.PI/180),sol:`a = ${c}·sin ${a}° = ${fmt(c*Math.sin(a*Math.PI/180))}`}; }
   const a=R(2,12),b=R(2,12); return {q:`Katete pravokutnog trokuta su a = ${a} i b = ${b}. Koliki je kut α nasuprot kateti a (u stupnjevima, dvije decimale)?`,ans:Math.atan(a/b)*180/Math.PI,sol:`tg α = ${a}/${b} ⇒ α = ${fmt(Math.atan(a/b)*180/Math.PI)}°`}; }},
 {id:"m_sk",area:"Mjerenje",em:"🔺",title:"Poučak o sinusima i kosinusima",
  lesson:`<p><b>Poučak o sinusima:</b> a/sin α = b/sin β = c/sin γ. <b>Poučak o kosinusima:</b> c² = a² + b² − 2ab·cos γ. Zbroj kutova u trokutu je 180°. Površina: P = ½·a·b·sin γ.</p>
  <div class="box"><b>Primjer:</b> a = 5, b = 7, γ = 60° ⇒ c² = 25 + 49 − 70·0,5 = 39 ⇒ c ≈ 6,24.</div>`,
  gen(){ const t=R(0,2), a=R(3,12), b=R(3,12), g=[30,45,60,75,100,120][R(0,5)]; const G=g*Math.PI/180;
   if(t===0) return {q:`U trokutu su a = ${a}, b = ${b}, γ = ${g}°. Kolika je stranica c? (dvije decimale)`,ans:Math.sqrt(a*a+b*b-2*a*b*Math.cos(G)),sol:`c² = ${a}² + ${b}² − 2·${a}·${b}·cos ${g}° ⇒ c = ${fmt(Math.sqrt(a*a+b*b-2*a*b*Math.cos(G)))}`};
   if(t===1) return {q:`Kolika je površina trokuta sa stranicama a = ${a}, b = ${b} i kutom između njih ${g}°? (dvije decimale)`,ans:.5*a*b*Math.sin(G),sol:`P = ½·${a}·${b}·sin ${g}° = ${fmt(.5*a*b*Math.sin(G))}`};
   const al=[30,40,45,50][R(0,3)],be=[60,65,70,80][R(0,3)]; return {q:`U trokutu je a = ${a}, α = ${al}°, β = ${be}°. Kolika je stranica b? (dvije decimale)`,ans:a*Math.sin(be*Math.PI/180)/Math.sin(al*Math.PI/180),sol:`b = a·sin β / sin α = ${fmt(a*Math.sin(be*Math.PI/180)/Math.sin(al*Math.PI/180))}`}; }},
 {id:"m_tij",area:"Mjerenje",em:"🧊",title:"Obujam i oplošje tijela",
  lesson:`<table><tr><th>Tijelo</th><th>Obujam V</th><th>Oplošje O</th></tr><tr><td>Kocka</td><td>a³</td><td>6a²</td></tr><tr><td>Kvadar</td><td>abc</td><td>2(ab + bc + ac)</td></tr><tr><td>Valjak</td><td>r²πh</td><td>2r²π + 2rπh</td></tr><tr><td>Stožac</td><td>⅓r²πh</td><td>r²π + rπs</td></tr><tr><td>Kugla</td><td>4/3·r³π</td><td>4r²π</td></tr><tr><td>Piramida</td><td>⅓·B·h</td><td>B + pobočje</td></tr></table>
  <div class="box"><b>Primjer:</b> Valjak r = 3, h = 10: V = 9π·10 ≈ 282,74.</div>`,
  gen(){ const r=R(2,10),h=R(3,15),t=R(0,3); const L=[["valjka",r*r*Math.PI*h,`r²πh = ${r}²·π·${h}`],["stošca",r*r*Math.PI*h/3,`⅓r²πh = ⅓·${r}²·π·${h}`],["kugle",4/3*Math.PI*r**3,`4/3·${r}³·π`],["kvadra",r*h*(r+1),`${r}·${h}·${r+1}`]][t];
   return {q:`Izračunaj obujam ${L[0]}${t===2?` polumjera ${r} cm`:t===3?` s bridovima ${r}, ${h} i ${r+1} cm`:` polumjera osnovke ${r} cm i visine ${h} cm`}. (cm³, dvije decimale)`,ans:L[1],sol:`V = ${L[2]} = ${fmt(L[1])}`}; }},
 {id:"m_stat",area:"Podatci i vjerojatnost",em:"📊",title:"Statistika",
  lesson:`<p><b>Aritmetička sredina</b> = zbroj/broj podataka. <b>Medijan</b> = srednji podatak u poredanom nizu (kod parnog broja: prosjek dvaju srednjih). <b>Mod</b> = najčešći podatak.</p>
  <div class="box"><b>Primjer:</b> 2, 5, 5, 7, 11: sredina = 30/5 = 6, medijan = 5, mod = 5.</div>`,
  gen(){ const n=[5,6,7,8][R(0,3)], L=Array.from({length:n},()=>R(1,20)); const s=[...L].sort((a,b)=>a-b); const t=R(0,1);
   if(t===0) return {q:`Kolika je aritmetička sredina podataka: ${L.join(', ')}? (dvije decimale)`,ans:L.reduce((a,b)=>a+b,0)/n,sol:`Zbroj ${L.reduce((a,b)=>a+b,0)} / ${n} = ${fmt(L.reduce((a,b)=>a+b,0)/n)}`};
   const med=n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2; return {q:`Koliki je medijan podataka: ${L.join(', ')}?`,ans:med,sol:`Poredano: ${s.join(', ')} ⇒ medijan ${fmt(med)}`}; }},
 {id:"m_vjer",area:"Podatci i vjerojatnost",em:"🎲",title:"Vjerojatnost",
  lesson:`<p>P(A) = broj povoljnih / broj mogućih ishoda. 0 ≤ P ≤ 1. Suprotni događaj: P(Ā) = 1 − P(A). Nezavisni događaji: P(A i B) = P(A)·P(B).</p>
  <div class="box"><b>Primjer:</b> Kocka: P(paran broj) = 3/6 = 0,5. Dvije kocke: P(zbroj 7) = 6/36 = 1/6.</div><p class="note">Odgovor možeš upisati kao razlomak (npr. 3/10) ili decimalni broj.</p>`,
  gen(){ const t=R(0,2); if(t===0){ const r=R(2,8),b=R(2,8),g=R(1,6); return {q:`U kutiji je ${r} crvenih, ${b} plavih i ${g} zelenih kuglica. Kolika je vjerojatnost da nasumično izvučena kuglica bude plava?`,ans:b/(r+b+g),sol:`${b}/${r+b+g} ≈ ${fmt(b/(r+b+g))}`}; }
   if(t===1){ const s=R(4,10); let c=0; for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j===s)c++; return {q:`Bacamo dvije kocke. Kolika je vjerojatnost da zbroj bude ${s}?`,ans:c/36,sol:`Povoljnih parova ${c} od 36 ⇒ ${c}/36 ≈ ${fmt(c/36)}`}; }
   const p=R(1,9)/10; return {q:`Vjerojatnost da Ana pogodi koš je ${fmt(p)}. Kolika je vjerojatnost da u dva nezavisna bacanja pogodi oba puta?`,ans:p*p,sol:`${fmt(p)}·${fmt(p)} = ${fmt(p*p)}`}; }}
];

/* ---------- unos i provjera ---------- */
function parseNum(s){ s=String(s||'').trim().replace(/\s/g,'').replace(',','.').replace('−','-'); if(!s) return NaN; const m=s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/); if(m) return +m[1]/+m[2]; return +s; }
function numOK(user,ans){ const u=parseNum(user); if(!isFinite(u)) return false; return Math.abs(u-ans)<=Math.max(0.011,Math.abs(ans)*0.001); }

/* ---------- formule ---------- */
const MAT_FORMULE=`<p class="note">Na maturi dobivaš službenu knjižicu s formulama, pa provjeri njezin sadržaj na ncvvo.hr. Ovdje su formule koje se najčešće koriste na B razini.</p>
<table><tr><th>Područje</th><th>Formule</th></tr>
<tr><td>Potencije</td><td>aᵐ·aⁿ = aᵐ⁺ⁿ, aᵐ:aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁻ⁿ = 1/aⁿ, a^(m/n) = ⁿ√aᵐ</td></tr>
<tr><td>Binomi</td><td>(a ± b)² = a² ± 2ab + b², a² − b² = (a − b)(a + b)</td></tr>
<tr><td>Kvadratna jednadžba</td><td>x₁,₂ = (−b ± √(b² − 4ac))/(2a); x₁ + x₂ = −b/a, x₁x₂ = c/a; tjeme x₀ = −b/(2a)</td></tr>
<tr><td>Logaritmi</td><td>logₐx = y ⇔ aʸ = x; log(xy) = log x + log y; log(x/y) = log x − log y; log xⁿ = n log x</td></tr>
<tr><td>Nizovi</td><td>aₙ = a₁ + (n − 1)d, Sₙ = n(a₁ + aₙ)/2; aₙ = a₁qⁿ⁻¹, Sₙ = a₁(qⁿ − 1)/(q − 1)</td></tr>
<tr><td>Pravac</td><td>y = ax + b, a = (y₂ − y₁)/(x₂ − x₁); y − y₁ = a(x − x₁)</td></tr>
<tr><td>Vektori, udaljenost</td><td>|<b>a</b>| = √(x² + y²), <b>a</b>·<b>b</b> = x₁x₂ + y₁y₂, d = √((x₂ − x₁)² + (y₂ − y₁)²)</td></tr>
<tr><td>Trigonometrija</td><td>sin = nas./hip., cos = pril./hip., tg = nas./pril.; a/sin α = b/sin β; c² = a² + b² − 2ab cos γ; P = ½ab sin γ</td></tr>
<tr><td>Krug</td><td>O = 2rπ, P = r²π, l = rπα/180°, P_isj = r²πα/360°</td></tr>
<tr><td>Tijela</td><td>kocka a³, kvadar abc, valjak r²πh, stožac ⅓r²πh, kugla 4/3 r³π, piramida ⅓Bh; oplošje kugle 4r²π</td></tr>
<tr><td>Postotci, kamate</td><td>p % od x = px/100; Kₙ = K₀(1 + p/100)ⁿ</td></tr>
<tr><td>Statistika, vjerojatnost</td><td>sredina = Σx/n; P(A) = povoljni/mogući; P(Ā) = 1 − P(A)</td></tr></table>`;

/* ---------- jedinice za planer (Matematika) ---------- */
const MAT_UNITS=[
 ["m_pot","m_skup"],["m_post"],["m_lin"],["m_sus"],["m_kv"],["m_kv","m_fun"],["m_exp"],["m_lf"],["m_qf"],["m_niz"],
 ["m_trok"],["m_krug"],["m_vek"],["m_trig"],["m_sk"],["m_tij"],["m_stat","m_vjer"],["PROBNA_MAT"],["MIX"],["PROBNA_MAT"],["MIX"],["PROBNA_MAT"],["MIX"],["PROBNA_MAT"],["MIX"],["PROBNA_MAT"]
];
function matTopic(id){ return MAT_TOPICS.find(t=>t.id===id); }

/* ---------- prikaz ---------- */
VIEWS.mat_home=function(app){
  const areas=[...new Set(MAT_TOPICS.map(t=>t.area))];
  const A=(S.pred&&S.pred.mat)==='A';
  app.innerHTML=`<div class="card hero"><h2>📐 Matematika (${A?'A':'B'})</h2><div class="muted">${A?'180 minuta · znanstveni kalkulator, ravnalo, knjižica s formulama':'35 zadataka · 40 bodova · 150 minuta · znanstveni kalkulator, ravnalo, knjižica s formulama'}</div></div>
  ${subjTodayCard('mat')}
  <div class="grid">${A?'':tile({em:"🖨️",title:"Dodatna probna za ispis",sub:"Nova svaki put: 20 višestrukih + 15 kratkih odgovora"},"go('mat_probna')")}
   ${tile({em:"🎯",title:"Miješani trening",sub:"10 zadataka iz svih područja"},"go('mat_mix')")}
   ${tile({em:"📋",title:"Formule",sub:"Sve na jednom mjestu"},"go('mat_formule')")}
   ${AIT(tile({em:"📷",title:"Provjeri moj postupak",sub:"Slikaj rješenje, Claude nađe grešku"},"go('mat_foto')"))}</div>
  ${areas.map(a=>`<div class="sec-h">${a}</div><div class="grid">${MAT_TOPICS.filter(t=>t.area===a).map(t=>{const b=S.best['MT:'+t.id];return `<div class="tile" onclick="go('mat_topic',{id:'${t.id}'})"><div class="em">${t.em}</div><h4>${esc(t.title)}</h4><div class="prog">${b!=null?`Najbolje: ${b}/5 ${b>=4?'✅':''}`:'Nije još vježbano'}</div></div>`;}).join('')}</div>`).join('')}`;
};
VIEWS.mat_formule=function(app){ app.innerHTML=`<div class="card lesson"><h2>📋 Formule</h2>${MAT_FORMULE}</div>`; };
let MQ=null;
function startMatQuiz(ids,n,key,title){ const list=[]; for(let i=0;i<n;i++){ const t=matTopic(ids[i%ids.length]); const g=t.gen(); g.topic=t.id; list.push(g); } MQ={list:shuffle(list),i:0,score:0,key,title,done:false}; }
VIEWS.mat_topic=function(app){
  const t=matTopic(V.id);
  app.innerHTML=`<div class="card lesson"><h2>${t.em} ${esc(t.title)}</h2>${t.lesson}</div><button class="btn full" onclick="startMatQuiz(['${t.id}'],5,'MT:${t.id}','${esc(t.title)}');go('mat_quiz')">Vježbaj 5 zadataka →</button>`;
};
VIEWS.mat_mix=function(app){ startMatQuiz(shuffle(MAT_TOPICS.map(t=>t.id)),10,'X:matmix','Miješani trening'); go('mat_quiz'); };
VIEWS.mat_quiz=function(app){
  if(!MQ) return go('mat_home');
  if(MQ.i>=MQ.list.length){ award(MQ.key,MQ.score,'za matematiku'); app.innerHTML=`<div class="card center"><h2>Gotovo!</h2><p class="grade">${MQ.score}/${MQ.list.length}</p><div class="row" style="justify-content:center"><button class="btn sec" onclick="go('mat_home')">Matematika</button></div></div>`; return; }
  const q=MQ.list[MQ.i];
  app.innerHTML=`<div class="card"><div class="muted">${esc(MQ.title)} · ${MQ.i+1}/${MQ.list.length}</div><div class="bar"><div style="width:${MQ.i/MQ.list.length*100}%"></div></div>
   <h2 style="font-family:Nunito">${q.q}</h2>
   ${q.mc?`<div id="opts">${q.mc.o.map((o,k)=>`<button class="opt" onclick="matAns(${k})">${esc(o)}</button>`).join('')}</div>`:
   `<div class="row"><input type="text" id="ma" inputmode="decimal" placeholder="Tvoj odgovor (npr. 12,5 ili 3/4)" onkeydown="if(event.key==='Enter')matAns()"><button class="btn" onclick="matAns()">Provjeri</button></div>`}
   <div id="ex"></div></div>`;
};
window.matAns=function(k){
  const q=MQ.list[MQ.i]; if(q._done) return; let ok;
  if(q.mc){ ok=k===q.mc.a; const bs=document.querySelectorAll('#opts .opt'); bs[q.mc.a].classList.add('right'); if(!ok) bs[k].classList.add('wrong'); }
  else { const v=document.getElementById('ma').value; if(!v.trim()) return; ok=numOK(v,q.ans); }
  q._done=true; if(ok) MQ.score++;
  document.getElementById('ex').innerHTML=`<div class="expl">${ok?'✅ Točno!':'❌ Nije točno.'+(q.mc?'':` Točan odgovor: <b>${fmt(q.ans)}</b>`)}<br><b>Postupak:</b> ${q.sol}</div><div style="text-align:right;margin-top:10px"><button class="btn" onclick="MQ.i++;render()">Dalje →</button></div>`;
};
VIEWS.mat_foto=function(app){
  app.innerHTML=`<div class="card"><h2>📷 Provjeri moj postupak</h2><p class="muted">Napiši zadatak (ili ga uslikaj zajedno s rješenjem), a Claude provjeri postupak korak po korak i pokaže gdje je greška.</p>
   <textarea id="tx" style="min-height:80px" placeholder="Tekst zadatka (ako nije na slici)"></textarea>${photoHTML('ph','Slikaj svoje rješenje')}
   <button class="btn full" onclick="matCheck()">Provjeri</button><div id="fb"></div></div>`;
};
window.matCheck=async function(){ const fb=document.getElementById('fb'); const imgs=await getImages('ph'); const txt=document.getElementById('tx').value.trim();
  if(!imgs.length){fb.innerHTML='<p class="bad">Slikaj svoje rješenje.</p>';return;} if(!(await imagesOK())){fb.innerHTML='<p class="bad">Slike ovdje nisu podržane.</p>';return;}
  fb.innerHTML=`<p><span class="spin"></span>Claude provjerava postupak…</p>`;
  try{ const r=await aiJSON(`Ti si strpljiv profesor matematike koji priprema učenicu za državnu maturu iz Matematike na osnovnoj razini. Na slici je njezino rješenje zadatka (rukom). ${txt?'Tekst zadatka: '+txt:''}
Pročitaj rješenje, sam riješi zadatak, provjeri svaki korak i pronađi prvu grešku ako postoji. Objasni jednostavno, na hrvatskom, s 'ti'. Vrati SAMO JSON: {"task":"kako si razumio zadatak","correct":true/false,"answer":"točan konačni odgovor","first_error":"gdje je prva greška i zašto (ili prazno)","steps":["točan postupak korak po korak"],"tip":"jedan savjet za ubuduće"}`,{images:imgs,modelTier:"complex"});
    award('X:matfoto',1,'za provjeru postupka');
    fb.innerHTML=`<div class="card mt"><h3>${r.correct?'✅ Točno riješeno!':'❌ Ima greška'}</h3><p class="small"><b>Zadatak:</b> ${esc(r.task)}</p>${r.first_error?`<div class="box"><b>Greška:</b> ${esc(r.first_error)}</div>`:''}<h3>Točan postupak</h3><ol>${(r.steps||[]).map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p><b>Rješenje:</b> ${esc(r.answer)}</p><p class="note">💡 ${esc(r.tip||'')}</p></div>`;
  }catch(e){fb.innerHTML=aiErr(e);} };

/* ---------- probna matura MAT (ispis) ---------- */
function buildMatExam(){
  // težine: Brojevi 20 %, Algebra i funkcije 40 %, Oblik i prostor 15 %, Mjerenje 15 %, Podatci 10 %
  const byArea=a=>MAT_TOPICS.filter(t=>t.area===a).map(t=>t.id);
  const plan=[...Array(7).fill('Brojevi'),...Array(14).fill('Algebra i funkcije'),...Array(5).fill('Oblik i prostor'),...Array(5).fill('Mjerenje'),...Array(4).fill('Podatci i vjerojatnost')];
  const items=shuffle(plan).map(a=>{ const ids=byArea(a); const t=matTopic(ids[R(0,ids.length-1)]); const g=t.gen(); g.topic=t.id; return g; });
  const mc=[],sa=[]; items.forEach(g=>{ if(mc.length<20&&(g.mc||Math.random()<.6)) mc.push(g); else sa.push(g); });
  while(mc.length<20&&sa.length>15) mc.push(sa.pop()); while(sa.length<15){ const t=MAT_TOPICS[R(0,MAT_TOPICS.length-1)]; const g=t.gen(); if(!g.mc) sa.push(g); }
  const MC=mc.slice(0,20).map(g=>{ if(g.mc) return {q:g.q,o:g.mc.o,a:g.mc.a,sol:g.sol}; const d=[g.ans*-1,g.ans+1,g.ans-1,g.ans*2,g.ans/2,g.ans+10]; const m=mcFrom(g.ans,shuffle(d)); return {q:g.q,o:m.o,a:m.a,sol:g.sol}; });
  const SA=sa.slice(0,15).map((g,i)=>({q:g.q,ans:g.ans,sol:g.sol,pts:i>=10?2:1}));
  return {id:"m"+Date.now(),created:new Date().toLocaleDateString('hr-HR'),MC,SA,answers:{},sa:{},res:{}};
}
function matExamHTML(ex){
  const css=PRINT_CSS;
  let h=`<div class="page cover"><div class="small">PROBNA MATURA ZA VJEŽBU · nije službeni ispit NCVVO-a</div><h2>DRŽAVNA MATURA</h2><h1>MATEMATIKA</h1><h2>osnovna razina</h2><div class="stick">mjesto za identifikacijsku naljepnicu</div>
  <div class="box"><b>OPĆE UPUTE</b><ol><li>Pozorno pročitajte sve upute i slijedite ih.</li><li>Ne okrećite stranicu i ne rješavajte zadatke dok to ne odobri dežurni nastavnik.</li>
  <li>Ispit traje <b>150 minuta</b> bez stanke. Ispit sadrži <b>35 zadataka</b> (ukupno 40 bodova).</li>
  <li>Zadatci 1.–20. su zadatci višestrukoga izbora: odgovore označite znakom <b>X</b> na <b>listu za odgovore</b>. Zadatak s više označenih odgovora boduje se s 0 bodova.</li>
  <li>Zadatci 21.–35. su zadatci kratkoga odgovora: odgovor upišite u predviđeno mjesto u ovoj knjižici. Zadatci 21.–30. nose po 1 bod, 31.–35. po 2 boda.</li>
  <li>Za račun upotrebljavajte list za koncept; on se ne boduje. Rezultat zapišite do kraja sređen.</li>
  <li>Pišite <b>kemijskom olovkom plave ili crne boje</b>. Dopušteni su znanstveni kalkulator i ravnalo ili trokut. Knjižica s formulama dio je ispitnog materijala (za vježbu upotrijebi popis formula iz aplikacije).</li>
  <li><b>Ispravljanje:</b> pogrešan odgovor precrtajte i stavite u zagrade, upišite točan odgovor i parafirajte (skraćeni potpis).</li></ol></div><div class="foot">Probna matura izrađena za vježbu · Put do petice</div></div>`;
  h+=`<div class="page"><h3>Zadatci višestrukoga izbora (1.–20.)</h3>${ex.MC.map((q,i)=>`<div class="q"><b>${i+1}.</b> ${q.q}<div class="opts">${q.o.map((o,j)=>`<div>${LET[j]}. ${esc(o)}</div>`).join('')}</div></div>`).join('')}</div>`;
  h+=`<div class="page"><h3>Zadatci kratkoga odgovora (21.–35.)</h3>${ex.SA.map((q,i)=>`<div class="q" style="margin-bottom:9mm"><b>${i+21}.</b> ${q.q} <span class="small">(${q.pts} ${q.pts===1?'bod':'boda'})</span><div style="margin-top:5mm">Odgovor: ______________________</div></div>`).join('')}</div>`;
  h+=`<div class="page lined"><div class="ph">LIST ZA KONCEPT (ne boduje se)</div>${'<div class="ln"></div>'.repeat(30)}</div>`;
  const rows=Array.from({length:20},(_,i)=>String(i+1));
  const col=a=>`<table class="ans"><tr><td class="n"></td>${[...LET].map(l=>`<td class="n">${l}</td>`).join('')}</tr>${a.map(r=>`<tr><td class="n">${r}</td>${'<td></td>'.repeat(4)}</tr>`).join('')}</table>`;
  h+=`<div class="page"><h2 style="text-align:center">LIST ZA ODGOVORE</h2><p class="small center">Matematika – osnovna razina · zadatci 1.–20. · označite znakom X</p><div class="stick" style="height:18mm">naljepnica</div><div class="cols">${col(rows.slice(0,10))}${col(rows.slice(10))}</div></div>`;
  h+=`<div class="page"><h2>KLJUČ (ne gledaj prije rješavanja!)</h2><table class="ans">${ex.MC.map((q,i)=>`<tr><td class="n">${i+1}</td><td>${LET[q.a]}</td></tr>`).join('')}</table><h3>Kratki odgovori</h3><ol start="21">${ex.SA.map(q=>`<li>${fmt(q.ans)} <span class="small">(${q.sol})</span></li>`).join('')}</ol></div>`;
  return `<!DOCTYPE html><html lang="hr"><head><meta charset="utf-8"><title>Probna matura – Matematika B</title><style>${css}</style></head><body>${h}</body></html>`;
}
let MEX=null;
VIEWS.mat_probna=function(app){
  const list=(S.matExams||[]);
  if(V.id){ MEX=list.find(e=>e.id===V.id); if(!MEX){ try{MEX=JSON.parse(localStorage.getItem('mexam:'+V.id)||'null');}catch(e){} } }
  if(V.id&&MEX) return matExamView(app);
  app.innerHTML=`<div class="card"><h2>🖨️ Probna matura iz Matematike (B)</h2>
   <p>Kao na pravoj maturi: naslovnica s uputama, 20 zadataka višestrukoga izbora, 15 zadataka kratkoga odgovora, list za koncept, list za odgovore i ključ. Zadatci su raspoređeni po područjima kao u katalogu.</p>
   <div class="box">Rješavaj 150 minuta, kemijskom olovkom, sa znanstvenim kalkulatorom i popisom formula. Poslije ovdje upiši odgovore za bodove.</div>
   <button class="btn full gold" onclick="newMatExam()">✨ Napravi novu probnu maturu</button>
   <div class="box">💡 Rješavaj i <b>prave stare ispite</b> s <a href="https://www.ncvvo.hr" target="_blank">ncvvo.hr</a>, jer su najbolja priprema.</div>
   ${list.length?`<h3>Tvoje probne</h3>${list.slice().reverse().map(e=>`<div class="step" onclick="go('mat_probna',{id:'${e.id}'})"><div class="n">📄</div><div><b>Probna od ${esc(e.created)}</b><small>${e.res&&e.res.total!=null?`Rezultat: ${e.res.total}/40`:'Nije ocijenjena'}</small></div></div>`).join('')}`:''}</div>`;
};
window.newMatExam=function(){ const ex=buildMatExam(); S.matExams=(S.matExams||[]); S.matExams.push(ex); if(S.matExams.length>8) S.matExams=S.matExams.slice(-8); save(); go('mat_probna',{id:ex.id}); };
function matExamView(app){
  const ex=MEX, r=ex.res||{};
  app.innerHTML=`<div class="card"><h2>📄 Probna od ${esc(ex.created)}</h2><button class="btn full" onclick="offerDownload(matExamHTML(MEX),'probna-matura-MAT-B.html')">🖨️ Preuzmi za ispis</button>${timerHTML(150)}</div>
  <div class="card"><h3>Zadatci 1.–20. (list za odgovore)</h3><div class="anssheet">${ex.MC.map((q,i)=>{const k=String(i+1);return `<div class="ar"><b>${k}</b>${[...LET].map(l=>`<span class="ab ${ex.answers[k]===l?'sel':''} ${r.total!=null?(LET[q.a]===l?'ok':(ex.answers[k]===l?'no':'')):''}" onclick="MEX.answers['${k}']=MEX.answers['${k}']===('${l}')?undefined:'${l}';save();render()">${l}</span>`).join('')}</div>`;}).join('')}</div>
  <h3>Zadatci 21.–35. (upiši svoje odgovore)</h3>${ex.SA.map((q,i)=>{const k=String(i+21);const ok=r.total!=null?numOK(ex.sa[k],q.ans):null;return `<div class="row"><b style="width:34px">${k}.</b><input type="text" style="max-width:160px" value="${esc(ex.sa[k]||'')}" oninput="MEX.sa['${k}']=this.value;save()">${ok===null?'':ok?'✅':`❌ <span class="small">točno: ${fmt(q.ans)}</span>`}</div>`;}).join('')}
  <button class="btn full mt" onclick="scoreMat()">Izračunaj bodove</button>${r.total!=null?`<p class="grade">${r.total}/40</p><p class="center">${Math.round(r.total/40*100)} %</p>`:''}</div>`;
}
window.scoreMat=function(){ const ex=MEX; let s=0; ex.MC.forEach((q,i)=>{ if(ex.answers[String(i+1)]===LET[q.a]) s++; }); ex.SA.forEach((q,i)=>{ if(numOK(ex.sa[String(i+21)],q.ans)) s+=q.pts; }); ex.res={total:s}; award('X:matprobna',Math.round(s/40*100),'za probnu iz matematike'); save(); render(); };

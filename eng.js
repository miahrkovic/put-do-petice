/* ===== ENGLESKI (B) ===== */
"use strict";
const ENG_GRAM=[
 {q:"She ___ to school every day.",o:["go","goes","is going"],a:1,e:"Present simple, 3rd person: goes."},
 {q:"Look! It ___ .",o:["rains","is raining","rained"],a:1,e:"Something happening now: present continuous."},
 {q:"I ___ my homework yet.",o:["didn't finish","haven't finished","don't finish"],a:1,e:"yet → present perfect."},
 {q:"We ___ to Paris last summer.",o:["have gone","went","go"],a:1,e:"Finished time (last summer) → past simple."},
 {q:"While I ___ TV, the phone rang.",o:["watched","was watching","am watching"],a:1,e:"Longer action interrupted → past continuous."},
 {q:"If it rains tomorrow, we ___ at home.",o:["stay","will stay","would stay"],a:1,e:"First conditional: if + present, will + verb."},
 {q:"If I ___ rich, I would travel the world.",o:["am","were","will be"],a:1,e:"Second conditional: if + past (were)."},
 {q:"This book ___ by a famous writer.",o:["wrote","was written","has write"],a:1,e:"Passive: was + past participle."},
 {q:"He is ___ than his brother.",o:["more tall","taller","tallest"],a:1,e:"Short adjective comparative: -er."},
 {q:"It's the ___ film I've ever seen.",o:["most interesting","more interesting","interestingest"],a:0,e:"Long adjective superlative: the most…"},
 {q:"I'm interested ___ music.",o:["on","in","at"],a:1,e:"interested in"},
 {q:"We'll meet ___ Monday.",o:["in","on","at"],a:1,e:"on + days"},
 {q:"The film starts ___ 8 o'clock.",o:["at","on","in"],a:0,e:"at + clock time"},
 {q:"I was born ___ 2008.",o:["on","in","at"],a:1,e:"in + years, months"},
 {q:"There isn't ___ milk left.",o:["some","any","many"],a:1,e:"negative → any"},
 {q:"How ___ money do you have?",o:["many","much","lot"],a:1,e:"uncountable → much"},
 {q:"She can play ___ piano.",o:["a","the","—"],a:1,e:"musical instruments → the"},
 {q:"I've lived here ___ 2020.",o:["for","since","from"],a:1,e:"since + point in time"},
 {q:"I've lived here ___ five years.",o:["for","since","ago"],a:0,e:"for + period"},
 {q:"You ___ wear a seatbelt. It's the law.",o:["must","might","could"],a:0,e:"obligation → must"},
 {q:"You ___ smoke here. It's forbidden.",o:["don't have to","mustn't","needn't"],a:1,e:"prohibition → mustn't"},
 {q:"I'm looking forward to ___ you.",o:["see","seeing","saw"],a:1,e:"look forward to + -ing"},
 {q:"She enjoys ___ books.",o:["to read","reading","read"],a:1,e:"enjoy + -ing"},
 {q:"I decided ___ a new phone.",o:["buying","to buy","buy"],a:1,e:"decide + to"},
 {q:"The man ___ lives next door is a doctor.",o:["which","who","whose"],a:1,e:"people → who"},
 {q:"Can you turn ___ the music? It's too loud.",o:["up","down","off on"],a:1,e:"turn down = make quieter"},
 {q:"I need to look ___ my little sister tonight.",o:["after","for","up"],a:0,e:"look after = take care of"},
 {q:"He gave ___ smoking last year.",o:["up","in","out"],a:0,e:"give up = stop"},
 {q:"We ___ dinner when you called.",o:["had","were having","have"],a:1,e:"past continuous"},
 {q:"By the time we arrived, the train ___ .",o:["left","had left","has left"],a:1,e:"past perfect: earlier past action"},
 {q:"She said she ___ tired.",o:["is","was","be"],a:1,e:"reported speech: backshift is → was"},
 {q:"Neither Tom ___ Ann came.",o:["or","nor","and"],a:1,e:"neither … nor"},
 {q:"I'm not used to ___ up early.",o:["get","getting","got"],a:1,e:"be used to + -ing"},
 {q:"Hardly ___ arrived when it started to rain.",o:["we had","had we","we have"],a:1,e:"inversion after Hardly (rarer at B level)"},
 {q:"It's cold. You'd better ___ a jacket.",o:["take","to take","taking"],a:0,e:"had better + infinitive without to"}
];
const ENG_PHRASES=`<h3>Poruka / e-mail (80–100 riječi)</h3><p>Na B razini pišeš <b>poruku</b> u neutralnom ili neformalnom stilu i moraš odgovoriti na <b>sve tri točke</b> iz zadatka. Ako jedna fali, gubiš bodove za sadržaj!</p>
<table><tr><th>Dio</th><th>Fraze</th></tr>
<tr><td>Početak</td><td>Hi Sam, / Dear Mrs Smith, · Thanks for your message. · I'm writing to tell you about… · Sorry I haven't written for ages.</td></tr>
<tr><td>Točka 1, 2, 3</td><td>First of all, … · Also, … · Another thing is that… · By the way, … · As for…, …</td></tr>
<tr><td>Prijedlog / poziv</td><td>Why don't we…? · How about…ing? · Would you like to…? · Let's…</td></tr>
<tr><td>Isprika / razlog</td><td>I'm really sorry, but… · Unfortunately, I can't… because…</td></tr>
<tr><td>Kraj</td><td>Hope to hear from you soon. · Write back soon! · See you on Saturday! · Love, / Best wishes, / Regards,</td></tr></table>
<div class="box"><b>Pravila:</b> 1) odgovori na sve 3 točke, 2) 80–100 riječi, 3) pozdrav na početku i kraju, 4) kratke, točne rečenice, 5) bez kratica u formalnoj poruci (u neformalnoj su u redu: I'm, don't).</div>`;
const ENG_INFO=`<p>Ispit na B razini ima tri dijela: <b>Čitanje</b> (30 zadataka u 6 skupina: povezivanje, višestruki izbor s 3 ponuđena odgovora, dopunjavanje), <b>Pisanje</b> (poruka od 80–100 riječi s tri zadane točke) i <b>Slušanje</b> (4 skupine zadataka na kratkim svakodnevnim tekstovima). Čitanje i pisanje traju zajedno 75 minuta, a slušanje 30 minuta.</p>`;
const ENG_INFO_A=`<p>Ispit na A razini (viša, B2) traje <b>180 minuta</b> i ima tri dijela: <b>Čitanje</b> (70 min, 5 zadataka, 40 pitanja: povezivanje, višestruki izbor A – D, tekst s prazninama za rečenice, cloze A – D i cloze s ponuđenim riječima), <b>Slušanje</b> (oko 35 min, 4 zadatka) i <b>Pisanje</b> (75 min, esej od 200 do 250 riječi: obje strane i tvoje mišljenje). Čitanje nosi 40, slušanje 25, a pisanje 20 bodova; svaki dio vrijedi trećinu rezultata.</p>`;
function engLv(){ return (S.pred&&S.pred.eng)==='A'?'A':'B'; }
const ENG_TASKS_A=[
 "Some people think that teenagers should have a part-time job while still at school, while others believe school should be their only responsibility. Discuss both views and give your own opinion.",
 "Some people believe that students should be allowed to use mobile phones in class, while others think phones should be banned in schools. Discuss both views and give your own opinion.",
 "Some people think that it is better to study in your own country, while others believe that studying abroad offers more opportunities. Discuss both views and give your own opinion.",
 "Some people argue that social media brings people closer together, while others think it makes people lonelier. Discuss both views and give your own opinion.",
 "Some people believe that tourism brings more benefits than problems to a local community, while others disagree. Discuss both views and give your own opinion.",
 "Some people think that famous athletes and celebrities should be role models for young people, while others believe this is not their responsibility. Discuss both views and give your own opinion."
];
const ENG_UNITS=[
 {t:"Gramatika: vremena (present, past)",go:["eng_gram"],keys:["X:enggram"]},{t:"Čitanje: tekst i 5 pitanja",go:["eng_read"],keys:["X:engread"]},{t:"Pisanje: fraze za poruku + prva poruka",go:["eng_write"],keys:["X:engwrite"]},
 {t:"Slušanje: kratki razgovori",go:["eng_listen"],keys:["X:englisten"]},{t:"Gramatika: kondicionali, pasiv",go:["eng_gram"],keys:["X:enggram"]},{t:"Čitanje: povezivanje i dopunjavanje",go:["eng_read"],keys:["X:engread"]},
 {t:"Pisanje: poruka (isprika ili poziv)",go:["eng_write"],keys:["X:engwrite"]},{t:"Slušanje: najave i poruke",go:["eng_listen"],keys:["X:englisten"]},{t:"Gramatika: prijedlozi, phrasal verbs",go:["eng_gram"],keys:["X:enggram"]},
 {t:"Čitanje na vrijeme",go:["eng_read"],keys:["X:engread"]},{t:"Pisanje na vrijeme (20 min)",go:["eng_write"],keys:["X:engwrite"]},{t:"Slušanje: priča",go:["eng_listen"],keys:["X:englisten"]},
 {t:"Probna matura iz Engleskog (ispis)",go:["eng_probna"],keys:["X:engprobna"]},{t:"Ponovi greške + gramatika",go:["eng_gram"],keys:["X:enggram"]}
];

/* ---- views ---- */
VIEWS.eng_home=function(app){
  const A=engLv()==='A';
  app.innerHTML=`<div class="card hero"><h2>🇬🇧 Engleski (${A?'A':'B'})</h2><div class="muted">${A?'Čitanje 70 min · Slušanje oko 35 min · Pisanje 75 min':'Čitanje i pisanje 75 min · Slušanje 30 min'}</div></div>${subjTodayCard('eng')}
  <div class="card small">${A?ENG_INFO_A:ENG_INFO}</div>
  <div class="sec-h">Dodatna vježba (Claude složi nove zadatke)</div>
  <div class="grid">
   ${A?'':AIT(tile({em:"🖨️",title:"Dodatna probna za ispis",sub:"Nova svaki put, u obliku B mature"},"go('eng_probna')"))}
   ${AIT(tile({em:"📖",title:"Reading",sub:A?"Tekst razine B2 + 5 zadataka":"Tekst + 5 zadataka"},"go('eng_read')"))}
   ${AIT(tile({em:"🎧",title:"Listening",sub:"Slušaj dvaput, odgovori"},"go('eng_listen')"))}
   ${AIT(tile({em:"✉️",title:"Writing",sub:A?"Esej 200–250 riječi, Claude ocijeni":"Poruka 80–100 riječi, Claude ocijeni"},"go('eng_write')"))}
   ${tile({em:"🧱",title:"Grammar",sub:"10 pitanja"},"go('eng_gram')")}
   ${tile({em:"💬",title:"Fraze za poruku",sub:"Početak, točke, kraj"},"go('eng_phr')")}</div>`;
};
VIEWS.eng_phr=function(app){ app.innerHTML=`<div class="card lesson"><h2>💬 Fraze za pisanje</h2>${ENG_PHRASES}</div>`; };
VIEWS.eng_gram=function(app){ if(!QZ||QZ.id!=='enggram') startQuiz('enggram',pick(ENG_GRAM,10),'X:enggram','Grammar',()=>go('eng_home')); quizRender(app); };
VIEWS.eng_read=function(app){
  const c=S.engRead;
  app.innerHTML=`<div class="card"><h2>📖 Reading</h2>${c?`<div class="polazni"><h3>${esc(c.title)}</h3>${c.text.split(/\n\n+/).map(p=>`<p>${esc(p)}</p>`).join('')}</div><button class="btn full" onclick="startQuiz('engr',S.engRead.questions,'X:engread','Reading',()=>go('eng_read'));go('citq')">Answer the questions</button>`:''}
   <button class="btn full ${c?'sec':''} mt" onclick="newEngRead()">${c?'🔄 New text':'Give me a text'}</button><div id="fb"></div></div>`;
};
window.newEngRead=async function(){ const fb=document.getElementById('fb'); fb.innerHTML=`<p><span class="spin"></span>Claude is writing…</p>`;
  try{ S.engRead=await aiJSON(`Write an ORIGINAL English reading text for the Croatian state matura, ${engLv()==='A'?'English HIGHER level (A, B2): an article or opinion text of 450-550 words on a topic of general interest (society, science, education, work, culture, environment). Then 5 multiple-choice questions with 4 options (A-D)':'English BASIC level (B, about A2/B1): an informational or narrative text of 220-320 words on an everyday topic (travel, school, sports, technology, people, environment). Then 5 multiple-choice questions with 3 options (A-C)'}, like the real exam (main idea, details, inference, vocabulary in context). Return ONLY JSON: {"title":"","text":"paragraphs separated by \\n\\n","questions":[{"q":"","o":["","",""],"a":0,"e":"short explanation in Croatian"}]} (one option per answer choice; a is the index of the correct option)`); save(); render(); }catch(e){fb.innerHTML=aiErr(e);} };
/* listening: speechSynthesis */
function speak(text,onend){ try{ const ss=window.speechSynthesis; if(!ss){toast('Tvoj preglednik ne podržava čitanje naglas.');return;} ss.cancel();
  const lines=text.split(/\n+/).filter(Boolean); const voices=ss.getVoices(); const en=voices.filter(v=>/^en(-|_)/i.test(v.lang)); let i=0;
  const next=()=>{ if(i>=lines.length){ onend&&onend(); return; } let L=lines[i++]; let who=0; const m=L.match(/^([A-Z][a-z]+|[AB]):\s*(.*)$/); if(m){ who=m[1].charCodeAt(0)%2; L=m[2]; }
    const u=new SpeechSynthesisUtterance(L); u.lang='en-GB'; u.rate=0.92; if(en.length) u.voice=en[who%en.length]; u.onend=next; u.onerror=next; ss.speak(u); };
  next(); }catch(e){ toast('Čitanje naglas nije uspjelo.'); } }
VIEWS.eng_listen=function(app){
  const c=S.engListen;
  app.innerHTML=`<div class="card"><h2>🎧 Listening</h2><p class="muted">Kao na maturi: snimku slušaš dvaput. Pitanja možeš pročitati prije slušanja. Glas čita tvoj uređaj, pa uključi zvuk.</p>
   ${c?`<div class="row"><button class="btn" onclick="speak(S.engListen.script,()=>toast('Kraj snimke'))">▶ Play</button><button class="btn sec" onclick="speechSynthesis.cancel()">⏹ Stop</button><span class="note">Slušanja: ${V.plays||0}/2</span></div>
    <button class="btn full" onclick="startQuiz('engl',S.engListen.questions,'X:englisten','Listening',()=>go('eng_listen'));go('citq')">Answer the questions</button>
    <details><summary>Show transcript (tek nakon rješavanja!)</summary><div class="essayview">${esc(c.script)}</div></details>`:''}
   <button class="btn full ${c?'sec':''} mt" onclick="newEngListen()">${c?'🔄 New recording':'Give me a recording'}</button><div id="fb"></div></div>`;
};
window.newEngListen=async function(){ const fb=document.getElementById('fb'); fb.innerHTML=`<p><span class="spin"></span>Claude is preparing…</p>`;
  try{ S.engListen=await aiJSON(`Write an ORIGINAL short listening script for the Croatian state matura, ${engLv()==='A'?'English higher level (A, B2): an interview or discussion between two people (lines start with "A:" and "B:") or a talk, 300-400 words, topic of general interest.':'English basic level (A2/B1): either a conversation between two people (lines start with "A:" and "B:") or an announcement/message/short story, 150-230 words, everyday topic.'} Then 5 questions: multiple choice with 3 options (A-C) or true/false (options ["True","False"]). Return ONLY JSON: {"script":"lines separated by \\n","questions":[{"q":"","o":["",""...],"a":0,"e":"short explanation in Croatian"}]}`); save(); render(); }catch(e){fb.innerHTML=aiErr(e);} };
const ENG_TASKS=[
 "Your English friend Alex wants to visit Croatia next summer. Write a message to Alex. Tell Alex: when is the best time to come, what you can do together, what Alex should bring.",
 "You can't go to your friend Emma's birthday party on Saturday. Write a message to Emma. Apologise, explain why you can't come, suggest meeting another day.",
 "You have just come back from a school trip. Write a message to your friend Tom. Tell him: where you went, what you liked most, what you didn't like.",
 "Your friend Kate asked you about your plans after school. Write a message to Kate. Tell her: what you want to study, why, where you would like to live.",
 "You borrowed a book from your friend Ben and lost it. Write a message to Ben. Apologise, explain what happened, offer a solution.",
 "Your cousin is coming to your town for a weekend. Write a message to your cousin. Suggest a place to visit, what to eat, what to wear."
];
VIEWS.eng_write=function(app){
  const A=engLv()==='A', TT=A?ENG_TASKS_A:ENG_TASKS, lo=A?200:80, hi=A?250:100;
  if(V.t==null||V.t>=TT.length) V.t=Math.floor(Math.random()*TT.length);
  const t=TT[V.t];
  app.innerHTML=`<div class="card"><h2>✉️ Writing${A?': essay':''}</h2><div class="task"><b>Task:</b> ${esc(t)}<br><span class="note">Write ${lo}–${hi} words.${A?' Uvod, odlomak za, odlomak protiv, zaključak s tvojim mišljenjem.':''}</span></div>
   <div class="row"><button class="btn sec small" onclick="V.t=(V.t+1)%${A?'ENG_TASKS_A':'ENG_TASKS'}.length;render()">🎲 Drugi zadatak</button>${A?'':`<button class="btn sec small" onclick="go('eng_phr')">💬 Fraze</button>`}</div>
   ${timerHTML(A?75:20)}
   <div class="tabs"><button class="btn small ${V.mode==='photo'?'sec':''}" onclick="V.mode='type';render()">⌨️ Tipkam</button><button class="btn small ${V.mode==='photo'?'':'sec'}" onclick="V.mode='photo';render()">📷 Na papiru</button></div>
   ${V.mode==='photo'?photoHTML('ph'):`<textarea id="tx" style="min-height:180px" oninput="setDraft('engw',this.value);setWC('wc',this.value,${lo},${hi})">${esc(getDraft('engw'))}</textarea>${wcHTML('wc')}`}
   <button class="btn full gold" onclick="gradeEngWrite(${A?'ENG_TASKS_A':'ENG_TASKS'}[V.t],'fb')">Submit</button><div id="fb"></div></div>`;
  if(V.mode!=='photo') setWC('wc',getDraft('engw'),lo,hi);
};
async function gradeEngCore(task,text,images){
  const isImg=images&&images.length; if(isImg&&!(await imagesOK())) throw {code:'no_img'};
  if(engLv()==='A') return await aiJSON(`You are an experienced examiner for the Croatian state matura in English, HIGHER level (A, B2). The task is a discursive essay of 200-250 words (both views + own opinion). Score each of 4 criteria 0-5 as in the official rubric: task completion (all parts of the task, both views and a clear opinion, relevant ideas), coherence and cohesion (paragraphs, logical order, linking devices), vocabulary (range and accuracy), grammar (range and accuracy). Word-count penalties on the total: 170-199 words -1, 140-169 -2, 110-139 -3, 70-109 -4, under 70 words total 0.
TASK: ${task}
${isImg?'The essay is handwritten on the attached image(s): transcribe it first and count words.':'ESSAY: +text+'}
Return ONLY JSON, feedback in Croatian, friendly ('ti'): {${isImg?'"transcript":"",':''}"word_count":0,"task":0-5,"coherence":0-5,"vocabulary":0-5,"grammar":0-5,"penalty":0,"feedback":"2-3 sentences","better":"an improved version of her essay (200-250 words)","corrections":[{"original":"","fixed":"","why":"in Croatian"}]}`,isImg?{images}:{});
  return await aiJSON(`You are an experienced examiner for the Croatian state matura in English, BASIC level (B). The writing task is a message of 80-100 words answering three content points. Score it 0-10 using these criteria (approximate the official rubric): content/task completion 0-3 (all 3 points answered and developed), organisation and coherence 0-2 (greeting, logical order, linking, closing), vocabulary 0-2, grammar and spelling 0-3. Too short/long by more than 10% or off-topic must be penalised.
TASK: ${task}
${isImg?'The message is handwritten on the attached image(s): transcribe it first and count words.':'MESSAGE: """'+text+'"""'}
Return ONLY JSON, feedback in Croatian, friendly ('ti'): {${isImg?'"transcript":"",':''}"word_count":0,"content":0-3,"points_covered":["which of the 3 points are covered"],"organisation":0-2,"vocabulary":0-2,"grammar":0-3,"feedback":"2-3 sentences","better":"an improved version of her message (80-100 words)","corrections":[{"original":"","fixed":"","why":"in Croatian"}]}`,isImg?{images}:{});
}
window.gradeEngWrite=async function(task,fbId,onScore){
  const fb=document.getElementById(fbId); const isImg=V.mode==='photo'; let text='',images=[];
  if(isImg){images=await getImages('ph'); if(!images.length){fb.innerHTML='<p class="bad">Odaberi sliku.</p>';return;}}
  else { text=(document.getElementById('tx').value||'').trim(); if(words(text)<30){fb.innerHTML='<p class="bad">Prekratko.</p>';return;} }
  stopTimer(); fb.innerHTML=`<p><span class="spin"></span>Claude ocjenjuje…</p>`;
  try{ const r=await gradeEngCore(task,text,images); const cl=(x,m)=>Math.max(0,Math.min(m,Math.round(+x||0)));
    if(engLv()==='A'){ const n=isImg?(+r.word_count||words(r.transcript)):words(text); const pen=n<70?99:n<110?4:n<140?3:n<170?2:n<200?1:0;
      const raw=cl(r.task,5)+cl(r.coherence,5)+cl(r.vocabulary,5)+cl(r.grammar,5); const tot=Math.max(0,pen===99?0:raw-pen);
      award('X:engwrite',Math.round(tot/2),'za pisanje'); addErrs(r.corrections,'engleski'); if(onScore) onScore(tot);
      fb.innerHTML=`<div class="card mt"><p class="grade">${tot}/20</p><p class="center">${n} riječi ${n>=200&&n<=250?'✅':'⚠️ (200–250)'}${pen&&pen!==99?` · −${pen} b. za duljinu`:''}</p>
     <div class="scores"><div>Zadatak<b>${cl(r.task,5)}/5</b></div><div>Koherencija<b>${cl(r.coherence,5)}/5</b></div><div>Vokabular<b>${cl(r.vocabulary,5)}/5</b></div><div>Gramatika<b>${cl(r.grammar,5)}/5</b></div></div>
     <p>${esc(r.feedback)}</p>${corrHTML(r.corrections)}
     <details><summary>Bolja verzija</summary><div class="essayview">${esc(r.better)}</div></details><p class="note">Bodovi su procjena prema kriterijima iz ispitnog kataloga NCVVO-a.</p></div>`; return; }
    const tot=cl(r.content,3)+cl(r.organisation,2)+cl(r.vocabulary,2)+cl(r.grammar,3); const n=isImg?(+r.word_count||words(r.transcript)):words(text);
    award('X:engwrite',tot,'za pisanje'); addErrs(r.corrections,'engleski'); if(onScore) onScore(tot);
    fb.innerHTML=`<div class="card mt"><p class="grade">${tot}/10</p><p class="center">${n} riječi ${n>=72&&n<=110?'✅':'⚠️ (80–100)'}</p>
     <div class="scores"><div>Sadržaj<b>${cl(r.content,3)}/3</b></div><div>Organizacija<b>${cl(r.organisation,2)}/2</b></div><div>Vokabular<b>${cl(r.vocabulary,2)}/2</b></div><div>Gramatika<b>${cl(r.grammar,3)}/3</b></div></div>
     <p class="small"><b>Pokrivene točke:</b> ${esc((r.points_covered||[]).join(', '))}</p><p>${esc(r.feedback)}</p>${corrHTML(r.corrections)}
     <details><summary>Bolja verzija</summary><div class="essayview">${esc(r.better)}</div></details><p class="note">Bodovi su procjena prema kriterijima sličnima službenima.</p></div>`;
  }catch(e){ fb.innerHTML=e&&e.code==='no_img'?'<p class="bad">Slike ovdje nisu podržane.</p>':aiErr(e); }
};

/* ---- probna ENG (ispis) ---- */
async function buildEngExam(progress){
  progress('Pišem tekstove za čitanje (1/2)…');
  const rd=await aiJSON(`Create a READING paper for a practice Croatian state matura in English, BASIC level (A2/B1). ORIGINAL texts only. 6 task groups, 5 items each (30 items, numbered 1-30), total text length about 1300 words:
G1 matching: 5 very short notices/signs/ads (texts A-H, 8 short texts) and 5 statements; for each statement choose the text (A-H).
G2 multiple choice (A-C): 5 very short texts (messages, short dialogues), one question each.
G3 multiple choice (A-C): one medium text (~300 words), 5 questions.
G4 gap fill with sentences: a short text with 5 gaps (1)-(5) and 8 sentences A-H to choose from.
G5 multiple choice gap fill (A-C): a short text with 5 gaps, 3 options for each gap.
G6 gap fill with words: a short text with 5 gaps and 8 words A-H.
Return ONLY JSON: {"groups":[{"instr":"instruction in English","text":"all text material for this group, with labels like A, B... and gaps (1)...","items":[{"q":"statement or question or gap number","o":["option texts (or empty if choosing from letters in the text)"],"letters":"ABCDEFGH or ABC","a":"correct letter"}]}]}`,{modelTier:"complex"});
  progress('Pišem pisanje i slušanje (2/2)…');
  const ls=await aiJSON(`Create for a practice Croatian state matura in English, BASIC level (A2/B1):
1) a WRITING task: a message of 80-100 words to a friend with 3 content points.
2) a LISTENING paper: 4 task groups, 5 items each (20 items numbered 1-20). G1: 5 very short dialogues (A:/B: lines), one 3-option question each. G2: one announcement or message (~150 words), 5 True/False statements. G3: one conversation (~200 words), 5 three-option questions. G4: one short story/monologue (~200 words), 5 three-option questions. ORIGINAL scripts.
Return ONLY JSON: {"writing":"task text","listening":[{"instr":"","script":"lines separated by \\n","items":[{"q":"","o":["","",""] or ["True","False"],"a":"A/B/C"}]}]}`,{modelTier:"complex"});
  return {id:"e"+Date.now(),created:new Date().toLocaleDateString('hr-HR'),read:rd.groups||[],writing:ls.writing,listen:ls.listening||[],answers:{},res:{}};
}
function engExamHTML(ex){
  let n=1, h=`<div class="page cover"><div class="small">PROBNA MATURA ZA VJEŽBU · nije službeni ispit NCVVO-a</div><h2>DRŽAVNA MATURA</h2><h1>ENGLESKI JEZIK</h1><h2>osnovna razina</h2><h2><b>Ispit čitanja i pisanja</b><br>(Reading and Writing Paper)</h2><div class="stick">mjesto za identifikacijsku naljepnicu</div>
  <div class="box"><b>OPĆE UPUTE</b><ol><li>Pozorno pročitajte sve upute i slijedite ih.</li><li>Ispit čitanja i pisanja traje <b>75 minuta</b>, a ispit slušanja <b>30 minuta</b>.</li><li>Odgovore u zadatcima čitanja i slušanja označite znakom <b>X</b> na <b>listu za odgovore</b>. Više označenih odgovora boduje se s 0 bodova.</li><li>Tekst pisanja napišite čitko u predviđeno mjesto; za koncept upotrijebite list za koncept.</li><li>Pišite <b>kemijskom olovkom plave ili crne boje</b>. Nije dopušteno upotrebljavati korektor ni rječnik.</li><li><b>Ispravljanje:</b> pogrešan odgovor precrtajte i stavite u zagrade, upišite točan i parafirajte (skraćeni potpis).</li></ol></div><div class="foot">Probna matura izrađena za vježbu · Put do petice</div></div><div class="page"><h2>READING</h2>`;
  const key={};
  ex.read.forEach((g,gi)=>{ h+=`<h3>Task ${gi+1}</h3><p><i>${esc(g.instr)}</i></p><div class="txt">${esc(g.text)}</div>`; (g.items||[]).slice(0,5).forEach(it=>{ h+=`<div class="q"><b>${n}.</b> ${esc(it.q)}${(it.o||[]).filter(Boolean).length?`<div class="opts">${it.o.map((o,j)=>`<div>${LET[j]||''}. ${esc(o)}</div>`).join('')}</div>`:''}</div>`; key[n]=String(it.a||'').trim().toUpperCase().slice(0,1); n++; }); });
  h+=`</div><div class="page"><h2>WRITING</h2><div class="box">${esc(ex.writing)}<br><br>Write <b>80–100 words</b>.</div>${'<div class="ln"></div>'.repeat(22)}<p>Number of words: ______</p></div>`;
  h+=`<div class="page lined"><div class="ph">LIST ZA KONCEPT (ne boduje se)</div>${'<div class="ln"></div>'.repeat(30)}</div>`;
  h+=`<div class="page"><h2>LISTENING</h2><p class="small">Ispit slušanja: snimke pusti u aplikaciji (Probna matura → Slušanje). Svaku snimku slušaš dvaput.</p>`;
  let m=1; const lkey={};
  ex.listen.forEach((g,gi)=>{ h+=`<h3>Task ${gi+1}</h3><p><i>${esc(g.instr)}</i></p>`; (g.items||[]).slice(0,5).forEach(it=>{ h+=`<div class="q"><b>${m}.</b> ${esc(it.q)}<div class="opts">${(it.o||[]).map((o,j)=>`<div>${LET[j]}. ${esc(o)}</div>`).join('')}</div></div>`; lkey[m]=String(it.a||'').trim().toUpperCase().slice(0,1); m++; }); });
  h+=`</div>`;
  const L8="ABCDEFGH";
  const col=(a,lets)=>`<table class="ans"><tr><td class="n"></td>${[...lets].map(l=>`<td class="n">${l}</td>`).join('')}</tr>${a.map(r=>`<tr><td class="n">${r}</td>${'<td></td>'.repeat(lets.length)}</tr>`).join('')}</table>`;
  const R30=Array.from({length:30},(_,i)=>i+1), R20=Array.from({length:20},(_,i)=>i+1);
  h+=`<div class="page"><h2 class="center">LIST ZA ODGOVORE – ČITANJE</h2><div class="stick" style="height:16mm">naljepnica</div><div class="cols">${col(R30.slice(0,15),L8)}${col(R30.slice(15),L8)}</div></div>`;
  h+=`<div class="page"><h2 class="center">LIST ZA ODGOVORE – SLUŠANJE</h2><div class="stick" style="height:16mm">naljepnica</div><div class="cols">${col(R20.slice(0,10),"ABC")}${col(R20.slice(10),"ABC")}</div></div>`;
  h+=`<div class="page"><h2>KLJUČ (ne gledaj prije!)</h2><div class="cols"><table class="ans">${R30.map(r=>`<tr><td class="n">Č${r}</td><td>${key[r]||''}</td></tr>`).join('')}</table><table class="ans">${R20.map(r=>`<tr><td class="n">S${r}</td><td>${lkey[r]||''}</td></tr>`).join('')}</table></div></div>`;
  ex.key=key; ex.lkey=lkey;
  return `<!DOCTYPE html><html lang="hr"><head><meta charset="utf-8"><title>Probna matura – Engleski B</title><style>${PRINT_CSS}</style></head><body>${h}</body></html>`;
}
let EEX=null;
VIEWS.eng_probna=function(app){
  if(engLv()==='A'&&!V.id){ app.innerHTML=`<div class="card"><h2>📝 Probne mature iz Engleskog (A)</h2><p>Za A razinu probne mature složene su prema pravim maturama: ulazni test, probna po ponavljanjima i nova probna svaki put.</p><button class="btn full gold" onclick="go('mature')">Otvori mature i probne mature</button></div>`; return; }
  const list=S.engExams||[];
  if(V.id){ EEX=list.find(e=>e.id===V.id)||null; if(EEX){ if(!EEX.key) engExamHTML(EEX); return engExamView(app);} }
  app.innerHTML=`<div class="card"><h2>🖨️ Probna matura iz Engleskog (B)</h2><p>Kao na pravoj maturi: knjižica čitanja i pisanja s uputama, 30 zadataka čitanja u 6 skupina, zadatak pisanja, 20 zadataka slušanja, listovi za odgovore i ključ. Slušanje puštaš u aplikaciji.</p>
   <button class="btn full gold" onclick="newEngExam()">✨ Napravi novu probnu maturu</button><div id="fb"></div>
   <div class="box">💡 Rješavaj i <b>prave stare ispite</b> s <a href="https://www.ncvvo.hr" target="_blank">ncvvo.hr</a> (uz njih su objavljene i snimke za slušanje).</div>
   ${list.length?`<h3>Tvoje probne</h3>${list.slice().reverse().map(e=>`<div class="step" onclick="go('eng_probna',{id:'${e.id}'})"><div class="n">📄</div><div><b>Probna od ${esc(e.created)}</b><small>${e.res&&e.res.total!=null?`Rezultat: ${e.res.total}/60`:'Nije ocijenjena'}</small></div></div>`).join('')}`:''}</div>`;
};
window.newEngExam=async function(){ const fb=document.getElementById('fb'); if(!(await ensureSample())){fb.innerHTML=aiErr({code:'no_ai'});return;}
  try{ const ex=await buildEngExam(t=>{fb.innerHTML=`<div class="card mt"><span class="spin"></span>${esc(t)}<br><span class="note">Traje 1–2 minute.</span></div>`;}); engExamHTML(ex); S.engExams=(S.engExams||[]); S.engExams.push(ex); if(S.engExams.length>6) S.engExams=S.engExams.slice(-6); save(); go('eng_probna',{id:ex.id}); }catch(e){fb.innerHTML=aiErr(e);} };
function engExamView(app){
  const ex=EEX, r=ex.res||{}; const L8="ABCDEFGH";
  const grid=(pre,n,lets,key)=>`<div class="anssheet">${Array.from({length:n},(_,i)=>{const k=pre+(i+1);return `<div class="ar"><b>${i+1}</b>${[...lets].map(l=>`<span class="ab ${ex.answers[k]===l?'sel':''} ${r.total!=null?(key[i+1]===l?'ok':(ex.answers[k]===l?'no':'')):''}" onclick="EEX.answers['${k}']=EEX.answers['${k}']==='${l}'?undefined:'${l}';save();render()">${l}</span>`).join('')}</div>`;}).join('')}</div>`;
  app.innerHTML=`<div class="card"><h2>📄 Probna od ${esc(ex.created)}</h2><button class="btn full" onclick="offerDownload(engExamHTML(EEX),'probna-matura-ENG-B.html')">🖨️ Preuzmi za ispis</button>${timerHTML(75)}</div>
  <div class="card"><h3>🎧 Slušanje (30 min)</h3><p class="note">Pusti svaku snimku dvaput, a odgovore označi na listu za odgovore.</p>${ex.listen.map((g,i)=>`<div class="row"><b>Task ${i+1}</b><button class="btn small" onclick="speak(EEX.listen[${i}].script)">▶ Play</button><button class="btn sec small" onclick="speechSynthesis.cancel()">⏹</button></div>`).join('')}</div>
  <div class="card"><h3>Čitanje: upiši odgovore</h3>${grid('R',30,L8,ex.key)}<h3>Slušanje: upiši odgovore</h3>${grid('L',20,'ABC',ex.lkey)}
   <h3>Pisanje</h3><div class="task">${esc(ex.writing)}</div>${photoHTML('ph','Slikaj svoju poruku')}<button class="btn sec" onclick="V.mode='photo';gradeEngWrite(EEX.writing,'wfb',t=>{EEX.res.w=t;save();})">Ocijeni pisanje</button><div id="wfb">${r.w!=null?`<p class="grade">${r.w}/10</p>`:''}</div>
   <button class="btn full mt" onclick="scoreEng()">Izračunaj bodove</button>${r.total!=null?`<p class="grade">${r.total}/60</p><p class="center small">Čitanje ${r.r}/30 · Slušanje ${r.l}/20 · Pisanje ${r.w!=null?r.w:'?'}/10 (procjena)</p>`:''}</div>`;
}
window.scoreEng=function(){ const ex=EEX; let rs=0,lsc=0; for(let i=1;i<=30;i++) if(ex.answers['R'+i]&&ex.answers['R'+i]===ex.key[i]) rs++; for(let i=1;i<=20;i++) if(ex.answers['L'+i]&&ex.answers['L'+i]===ex.lkey[i]) lsc++;
  ex.res=Object.assign(ex.res||{},{r:rs,l:lsc}); ex.res.total=rs+lsc+(ex.res.w||0); award('X:engprobna',Math.round(ex.res.total/60*100),'za probnu iz engleskog'); save(); render(); };

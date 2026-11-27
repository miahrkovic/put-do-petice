/* ===== PSIHOLOGIJA + CILJEVI ===== */
"use strict";
SUBJ_NAME.psi='Psihologija';

const PSI_AREAS=[
{id:'a',em:'🔬',title:'A. Znanstveno-istraživački pristup',sub:'Što je psihologija, metode, istraživanje',
notes:`<ul>
<li><b>Psihologija</b> je znanost o psihičkim procesima i ponašanju. Prvi laboratorij za eksperimentalnu psihologiju osnovao je <b>Wundt</b> (Leipzig, 1879.).</li>
<li><b>Eksperiment</b>: istraživač mijenja <b>nezavisnu varijablu</b>, mjeri <b>zavisnu</b>, a ostalo kontrolira. Postoji <b>pokusna</b> i <b>kontrolna</b> skupina. Jedina metoda koja dokazuje <b>uzrok i posljedicu</b>.</li>
<li><b>Korelacijsko istraživanje</b>: povezanost od −1 do +1. Predznak je smjer, a apsolutna vrijednost jačina. <b>Korelacija nije uzročnost.</b></li>
<li>Ostale metode: promatranje, anketa i upitnik, intervju, studija slučaja, testovi.</li>
<li><b>Uzorak</b> mora biti <b>reprezentativan</b> (odražava populaciju). Veličina sama nije dovoljna.</li>
<li><b>Pouzdanost</b> = dosljednost mjerenja. <b>Valjanost</b> = mjeri li ono što treba mjeriti.</li>
<li><b>Etika</b>: informirani pristanak, dobrovoljnost, pravo na odustajanje, anonimnost i povjerljivost, zaštita od štete.</li>
<li>Pri opisu istraživanja uvijek navedi: <b>hipotezu, varijable, uzorak, postupak, što bi se moglo pokvariti</b> (pristranost).</li></ul>`,
quiz:[
{q:"Što je zavisna varijabla u eksperimentu?",o:["Varijabla koju istraživač namjerno mijenja","Varijabla koju mjerimo kao ishod","Varijabla koja se drži stalnom","Varijabla koja nema utjecaja"],a:1,e:"Nezavisnu varijablu mijenja istraživač, a zavisnu mjeri kako bi vidio je li se promijenila."},
{q:"Koja metoda omogućuje zaključak o uzroku i posljedici?",o:["Promatranje","Korelacijsko istraživanje","Eksperiment","Anketa"],a:2,e:"Samo kontrolirani eksperiment, jer istraživač mijenja jednu varijablu, a ostale drži pod kontrolom."},
{q:"Korelacija r = −0,80 znači da je povezanost…",o:["jaka i negativna","slaba i negativna","jaka i pozitivna","nema povezanosti"],a:0,e:"Minus znači da kad jedna varijabla raste, druga pada. Blizu ±1 je jaka veza. Korelacija ne dokazuje uzrok."},
{q:"Tko je 1879. u Leipzigu osnovao prvi laboratorij za eksperimentalnu psihologiju?",o:["Freud","Wundt","Pavlov","Skinner"],a:1,e:"Wilhelm Wundt, 1879. godine."},
{q:"Uzorak je reprezentativan ako…",o:["je što veći","čine ga samo dobrovoljci","odražava svojstva populacije iz koje je izabran","čine ga poznanici istraživača"],a:2,e:"Velik uzorak ne pomaže ako je pristran."},
{q:"Kontrolna skupina u eksperimentu služi…",o:["da dobije najjači tretman","za usporedbu s pokusnom skupinom koja dobiva tretman","da zamijeni uzorak","da se ne mjeri zavisna varijabla"],a:1,e:"Bez usporedbe ne znamo je li promjenu uzrokovao tretman."},
{q:"Koji je osnovni etički zahtjev za istraživanja s ljudima?",o:["Sudionici ne smiju ništa znati do kraja","Informirani pristanak i pravo na odustajanje","Rezultati se objavljuju s imenima","Sudionici moraju biti plaćeni"],a:1,e:"Sudionik mora znati u čemu sudjeluje, sudjelovati dobrovoljno i moći odustati."},
{q:"Test je pouzdan ako…",o:["mjeri upravo ono što treba mjeriti","daje dosljedne rezultate pri ponovljenom mjerenju","je jednostavan","ima puno pitanja"],a:1,e:"Pouzdanost = dosljednost. Valjanost = mjeri li ono što treba."}
]},
{id:'b',em:'🧩',title:'B1. Kognitivni procesi',sub:'Percepcija, pamćenje, učenje, mišljenje',
notes:`<ul>
<li><b>Percepcija</b>: osjeti se organiziraju u smislene cjeline. <b>Konstantnost percepcije</b> (veličina, oblik, boja ostaju iste unatoč promjeni uvjeta). Gestalt zakoni. Selektivna <b>pažnja</b>.</li>
<li><b>Pamćenje</b>: senzorno → kratkoročno (oko 7 ± 2 jedinice, oko pola minute bez ponavljanja) → dugoročno. Vrste dugoročnog: <b>epizodičko</b> (događaji iz života), <b>semantičko</b> (opće znanje), <b>proceduralno</b> (vještine).</li>
<li><b>Zaboravljanje</b>: Ebbinghausova krivulja (najviše odmah nakon učenja). Interferencija: <b>proaktivna</b> (staro ometa novo), <b>retroaktivna</b> (novo ometa staro).</li>
<li><b>Strategije pamćenja</b>: raspoređeno učenje, ponavljanje, organizacija gradiva, mnemotehnike, aktivno dosjećanje (testiranje samoga sebe).</li>
<li><b>Klasično uvjetovanje</b> (Pavlov): bezuvjetni podražaj (hrana) → bezuvjetna reakcija (slinjenje). Zvono + hrana → zvono postaje <b>uvjetovani podražaj</b>.</li>
<li><b>Operantno uvjetovanje</b> (Thorndike, Skinner): <b>pozitivno potkrepljenje</b> (dodaje se ugodno), <b>negativno potkrepljenje</b> (uklanja se neugodno), obje <i>povećavaju</i> ponašanje. <b>Kazna</b> ga smanjuje.</li>
<li><b>Učenje opažanjem</b> (Bandura, Bobo lutka). <b>Učenje uvidom</b> (Köhler).</li></ul>`,
quiz:[
{q:"Kapacitet kratkoročnog pamćenja iznosi otprilike…",o:["2 jedinice","7 ± 2 jedinice","20 jedinica","neograničen je"],a:1,e:"Miller: 7 ± 2 jedinice informacije."},
{q:"U Pavlovljevu pokusu zvono prije hrane postaje…",o:["bezuvjetni podražaj","uvjetovani podražaj","bezuvjetna reakcija","potkrepljenje"],a:1,e:"Neutralni podražaj uparen s hranom postaje uvjetovani."},
{q:"Učenik dobije pohvalu pa se češće javlja. To je…",o:["pozitivno potkrepljenje","negativno potkrepljenje","kazna","gašenje"],a:0,e:"Dodavanje ugodnog podražaja povećava vjerojatnost ponašanja."},
{q:"Negativno potkrepljenje je…",o:["kažnjavanje neželjenog ponašanja","uklanjanje neugodnog podražaja nakon ponašanja, što to ponašanje povećava","dodavanje nagrade","slabljenje ponašanja"],a:1,e:"Primjer: zvuk upozorenja prestaje kad vežeš pojas, pa pojas vežeš češće. Nije kazna."},
{q:"Bandurin pokus s Bobo lutkom pokazuje…",o:["klasično uvjetovanje","učenje opažanjem","učenje uvidom","operantno uvjetovanje"],a:1,e:"Djeca oponašaju ponašanje modela."},
{q:"Sjećanje na vlastiti prvi školski dan je…",o:["proceduralno pamćenje","semantičko pamćenje","epizodičko pamćenje","senzorno pamćenje"],a:2,e:"Epizodičko = osobni događaji."},
{q:"Vožnja bicikla koju izvodiš bez razmišljanja o koracima pripada…",o:["proceduralnom pamćenju","epizodičkom pamćenju","semantičkom pamćenju","ikoničkom pamćenju"],a:0,e:"Proceduralno = vještine i navike."},
{q:"Kad novo gradivo ometa prisjećanje prethodno naučenog, to je…",o:["proaktivna interferencija","retroaktivna interferencija","spontano nestajanje tragova","potiskivanje"],a:1,e:"Retroaktivna: novo djeluje unatrag. Proaktivna: staro ometa novo."},
{q:"Ebbinghausova krivulja pokazuje da se najviše zaboravlja…",o:["odmah nakon učenja","nakon godinu dana","tek nakon mjesec dana","podjednako tijekom vremena"],a:0,e:"Pad je najstrmiji prvih sati i dana, zato ponavljaj rano."},
{q:"Učenje raspoređeno u više kraćih termina u odnosu na učenje „sve odjednom“…",o:["je lošije za dugoročno pamćenje","je bolje za dugoročno pamćenje","nema razlike","je bolje samo za matematiku"],a:1,e:"Raspoređeno ponavljanje najbolje djeluje na dugoročno pamćenje."},
{q:"Predmet nam izgleda iste veličine iako je dalje (slika na mrežnici se smanjuje). To je…",o:["konstantnost percepcije","iluzija","adaptacija","selektivna pažnja"],a:0,e:"Percepcija ostaje stalna unatoč promjeni uvjeta."}
]},
{id:'c',em:'❤️',title:'B2. Afektivni i konativni procesi',sub:'Emocije, motivacija, stres',
notes:`<ul>
<li><b>Emocije</b>: subjektivni doživljaj + tjelesna reakcija + izražavanje. Osnovne emocije (Ekman): sreća, tuga, strah, ljutnja, gađenje, iznenađenje.</li>
<li><b>James–Lange</b>: prvo tjelesna reakcija, pa emocija. <b>Cannon–Bard</b>: istodobno. <b>Schachter–Singer</b>: fiziološka pobuđenost + kognitivno tumačenje.</li>
<li><b>Motivacija</b>: unutarnja (<b>intrinzična</b>, zanima me) i vanjska (<b>ekstrinzična</b>, nagrada ili kazna). <b>Maslow</b> od dna: fiziološke → sigurnost → pripadanje i ljubav → poštovanje → samoaktualizacija.</li>
<li><b>Yerkes–Dodson</b>: za složene zadatke najbolja je srednja pobuđenost (previše i premalo kvari uspjeh).</li>
<li><b>Konflikti motiva</b>: pristup–pristup, izbjegavanje–izbjegavanje, pristup–izbjegavanje.</li>
<li><b>Frustracija</b>: zapreka ostvarenju cilja.</li>
<li><b>Stres</b> (Selye, opći adaptacijski sindrom): alarm → otpor → iscrpljenost. Suočavanje: usmjereno na <b>problem</b> (plan, akcija) ili na <b>emocije</b> (smirivanje, traženje podrške).</li></ul>`,
quiz:[
{q:"Prema teoriji James–Lange, emocija nastaje…",o:["prije tjelesnih reakcija","kao posljedica prepoznavanja tjelesnih reakcija","istodobno s tjelesnom reakcijom, neovisno o njoj","bez tjelesnih reakcija"],a:1,e:"Prvo tjelesna reakcija (srce lupa), onda doživljaj emocije (strah)."},
{q:"Prema teoriji Schachter–Singer, emocija je rezultat…",o:["samo fiziološke pobuđenosti","fiziološke pobuđenosti i kognitivnog tumačenja situacije","samo misli","nasljednog obrasca"],a:1,e:"Dvofaktorska teorija: pobuđenost + tumačenje."},
{q:"Na vrhu Maslowljeve hijerarhije potreba nalazi se…",o:["sigurnost","poštovanje","samoaktualizacija","pripadanje"],a:2,e:"Fiziološke → sigurnost → pripadanje → poštovanje → samoaktualizacija."},
{q:"Redoslijed faza općeg adaptacijskog sindroma (Selye) je…",o:["alarm – otpor – iscrpljenost","otpor – alarm – iscrpljenost","iscrpljenost – alarm – otpor","alarm – iscrpljenost – otpor"],a:0,e:"Alarm, otpor, iscrpljenost."},
{q:"Učiš jer te gradivo zanima. To je…",o:["ekstrinzična motivacija","intrinzična motivacija","frustracija","konflikt motiva"],a:1,e:"Intrinzična dolazi iznutra (zanimanje, užitak)."},
{q:"Prema Yerkes–Dodsonovu zakonu, za uspješno rješavanje složenog zadatka najbolja je…",o:["vrlo niska pobuđenost","srednja (optimalna) pobuđenost","vrlo visoka pobuđenost","pobuđenost nije važna"],a:1,e:"Obrnuti U: premalo i previše pobuđenosti kvare uspjeh."},
{q:"Moraš izabrati između dvije neugodne mogućnosti. To je sukob…",o:["pristup–pristup","izbjegavanje–izbjegavanje","pristup–izbjegavanje","dvostruki pristup"],a:1,e:"Obje opcije želiš izbjeći."},
{q:"Suočavanje sa stresom usmjereno na problem je npr.…",o:["napraviti plan učenja za ispit koji te stresira","izbjegavati razmišljanje o ispitu","ljutiti se na profesora","nadati se da ispita neće biti"],a:0,e:"Rješavaš uzrok stresa, ne samo osjećaj."}
]},
{id:'d',em:'🧬',title:'B3. Individualne razlike',sub:'Inteligencija, stvaralaštvo, ličnost',
notes:`<ul>
<li><b>Inteligencija</b>: Spearman (<b>g faktor</b>), Thurstone (primarne sposobnosti), Cattell (<b>fluidna</b> = novi problemi, <b>kristalizirana</b> = naučeno znanje), Gardner (<b>višestruke inteligencije</b>), Sternberg (trijarhijska), emocionalna inteligencija (Salovey, Mayer, Goleman).</li>
<li><b>Mjerenje</b>: Binet–Simon, Stern (IQ = mentalna dob ÷ kronološka dob × 100), Wechsler (prosjek 100, SD 15; oko 68 % ljudi ima IQ 85–115).</li>
<li><b>Čimbenici</b>: nasljeđe + okolina djeluju zajedno (studije blizanaca i posvojene djece).</li>
<li><b>Stvaralaštvo</b>: <b>divergentno mišljenje</b> (Guilford): fluentnost, fleksibilnost, originalnost; faze (priprema, inkubacija, uvid, provjera).</li>
<li><b>Ličnost</b>: relativno stalan obrazac osobina. <b>Petofaktorski model</b>: otvorenost, savjesnost, ekstraverzija, ugodnost, neuroticizam. Temperament je biološka osnova ličnosti.</li></ul>`,
quiz:[
{q:"Prosječni kvocijent inteligencije na Wechslerovim ljestvicama iznosi…",o:["50","85","100","130"],a:2,e:"M = 100, SD = 15."},
{q:"Otprilike koliko posto populacije ima IQ između 85 i 115?",o:["34 %","68 %","95 %","99 %"],a:1,e:"U rasponu ±1 SD je oko 68 %."},
{q:"Gardnerova teorija tvrdi da…",o:["postoji jedan opći faktor g","postoji više relativno neovisnih inteligencija","je inteligencija samo nasljedna","je inteligencija samo naučena"],a:1,e:"Višestruke inteligencije (jezična, logičko-matematička, prostorna, glazbena…)."},
{q:"Spearman je predložio…",o:["g faktor (opću inteligenciju)","osam inteligencija","trijarhijsku teoriju","emocionalnu inteligenciju"],a:0,e:"Opći faktor g koji stoji iza svih sposobnosti."},
{q:"Fluidna inteligencija (Cattell) je sposobnost…",o:["korištenja naučenog znanja","rješavanja novih problema neovisno o prethodnom znanju","pamćenja datuma","verbalnog izražavanja"],a:1,e:"Kristalizirana = naučeno znanje, fluidna = novi problemi."},
{q:"Divergentno mišljenje, važno za stvaralaštvo, znači…",o:["traženje jednog točnog odgovora","stvaranje mnogo različitih ideja","ponavljanje naučenog","logičko zaključivanje korak po korak"],a:1,e:"Fluentnost, fleksibilnost i originalnost ideja."},
{q:"Koja od navedenih osobina NIJE dio petofaktorskog modela ličnosti?",o:["otvorenost","savjesnost","ekstraverzija","inteligencija"],a:3,e:"Pet faktora: otvorenost, savjesnost, ekstraverzija, ugodnost, neuroticizam."},
{q:"Studije jednojajčanih blizanaca odgojenih odvojeno koriste se za…",o:["procjenu udjela nasljeđa i okoline","mjerenje pamćenja","ispitivanje stavova","proučavanje stereotipa"],a:0,e:"Isti geni, različita okolina."},
{q:"IQ prema Sternu računa se kao…",o:["mentalna dob ÷ kronološka dob × 100","kronološka dob ÷ mentalna dob × 100","mentalna dob × kronološka dob","broj točnih odgovora"],a:0,e:"IQ = (MD ÷ KD) × 100."}
]},
{id:'e',em:'👥',title:'C. Ja i drugi: socijalna psihologija',sub:'Atribucije, stavovi, konformizam, predrasude',
notes:`<ul>
<li><b>Atribucije</b>: tumačenje uzroka ponašanja. <b>Temeljna atribucijska pogreška</b>: tuđe ponašanje pripisujemo osobinama, a podcjenjujemo situaciju.</li>
<li><b>Stavovi</b>: spoznajna, emocionalna i ponašajna sastavnica. <b>Kognitivna disonanca</b> (Festinger): napetost zbog proturječja stavova i ponašanja, pa mijenjamo stav ili ponašanje.</li>
<li><b>Stereotip</b> (uvjerenje), <b>predrasuda</b> (stav), <b>diskriminacija</b> (ponašanje).</li>
<li><b>Konformizam</b>: Asch (crte). <b>Poslušnost</b>: Milgram (šokovi). <b>Uloge i situacija</b>: Zimbardo (Stanfordski zatvor).</li>
<li><b>Efekt promatrača</b> (Latané, Darley): što je više svjedoka, to je manja vjerojatnost da će pojedinac pomoći (raspršena odgovornost). <b>Socijalno zapostavljanje</b>: u grupi pojedinac ulaže manje truda.</li>
<li><b>Samoispunjavajuće proročanstvo</b> (Rosenthal, Pygmalion): očekivanja utječu na ponašanje, pa se ostvare.</li>
<li><b>Agresivnost</b>: teorija frustracije–agresije, učenje opažanjem (Bandura). <b>Privlačnost</b>: blizina, sličnost, učestala izloženost, vanjski izgled.</li></ul>`,
quiz:[
{q:"Temeljna atribucijska pogreška je sklonost da tuđe ponašanje…",o:["pripišemo unutarnjim osobinama, a podcijenimo utjecaj situacije","pripišemo samo situaciji","pripišemo slučaju","uopće ne objašnjavamo"],a:0,e:"Za sebe češće tražimo situacijska objašnjenja."},
{q:"Aschov eksperiment s duljinama crta istraživao je…",o:["poslušnost autoritetu","konformizam","agresiju","atribuciju"],a:1,e:"Sudionici su pod pritiskom grupe davali očito netočne odgovore."},
{q:"Milgramov eksperiment istraživao je…",o:["konformizam prema grupi","poslušnost autoritetu","predrasude","zaboravljanje"],a:1,e:"Većina sudionika slijedila je naredbe eksperimentatora."},
{q:"Efekt promatrača znači da što je više svjedoka…",o:["to je veća vjerojatnost da će pojedinac pomoći","to je manja vjerojatnost da će pojedinac pomoći (raspršena odgovornost)","to svi pomažu jednako","nema učinka na pomaganje"],a:1,e:"Svatko misli da će netko drugi pomoći."},
{q:"Socijalno zapostavljanje (lijenost) znači da u grupi pojedinac…",o:["ulaže manje truda nego kad radi sam","ulaže više truda","uvijek preuzima vodstvo","izbjegava grupu"],a:0,e:"Individualni doprinos nije vidljiv, pa trud pada."},
{q:"Kognitivna disonanca (Festinger) je…",o:["ugodno stanje kad se slažemo s drugima","neugodna napetost zbog proturječnosti između stavova i ponašanja","vrsta pamćenja","oblik zaboravljanja"],a:1,e:"Smanjujemo je promjenom stava ili ponašanja."},
{q:"Predrasuda je…",o:["ponašanje prema skupini","unaprijed formiran, najčešće negativan stav prema skupini ili njezinim članovima","znanje o skupini","statistički podatak"],a:1,e:"Ponašanje je diskriminacija, a uvjerenje je stereotip."},
{q:"Samoispunjavajuće proročanstvo (Pygmalion u razredu) znači da…",o:["očekivanja utječu na ponašanje pa se očekivano ostvari","je buduće moguće predvidjeti","pogrešno pamtimo prošlost","se prilagođavamo grupi"],a:0,e:"Učitelj koji vjeruje da će učenik napredovati nesvjesno mu to omogućuje."},
{q:"Što prema istraživanjima pojačava privlačnost prema osobi?",o:["fizička blizina i sličnost","potpuna različitost","fizička udaljenost","nepoznavanje osobe"],a:0,e:"Blizina, sličnost i učestalo viđanje."},
{q:"Stanfordski zatvorski eksperiment (Zimbardo) pokazuje utjecaj…",o:["nasljeđa","društvenih uloga i situacije na ponašanje","pamćenja","IQ-a"],a:1,e:"Ljudi se prilagode ulozi koju dobiju."}
]}
];
PSI_AREAS.forEach(a=>{ MULT['X:psi_'+a.id]=5; });
MULT['X:psi_mix']=2; MULT['X:psiprod']=8;
const psiArea=id=>PSI_AREAS.find(a=>a.id===id);

const PSI_LINKS=[
 ['Ispitni katalog (područja, struktura ispita, bodovanje)','https://srednja.hr/app/uploads/2024/10/PSI-2025.pdf'],
 ['Državna matura 2023./2024., ispit (s uputama i listom za odgovore)','https://srednja.hr/app/uploads/2024/06/PSI-D-S059_merged.pdf'],
 ['Državna matura 2020., ispit','https://srednja.hr/app/uploads/2020/06/matura-Psihologija-2020.pdf'],
 ['Probni ispit 2023./2024., rješenja (NCVVO)','https://www.ncvvo.hr/wp-content/uploads/2024/02/PSIHOLOGIJA-probni-ispit-2023.-2024.-rjesenja-ispita.pdf'],
 ['Ogledni ispit (NCVVO)','https://www.ncvvo.hr/wp-content/uploads/2021/09/FONT-14-PSI-–-OGLEDNI-ISPIT.pdf'],
 ['Svi provedeni ispiti i rješenja (NCVVO)','https://www.ncvvo.hr/kategorija/drzavna-matura/provedeni-ispiti/'],
 ['Ispitni katalozi na NCVVO-u (traži katalog za 2026./2027.)','https://www.ncvvo.hr/ispitni-katalozi-za-drzavnu-maturu-2025-2026/']
];

/* ---- tabovi: dodaj Psihologiju i Ciljeve ---- */
function subjTabs(){
  const t=[['hj','📘 Hrvatski'],['mat','📐 Matematika'],['eng','🇬🇧 Engleski'],['psi','🧠 Psihologija']];
  return `<div class="subjects">${t.map(([k,l])=>`<span class="subj ${(S.subj||'hj')===k?'on':''}" onclick="S.subj='${k}';save();go('home')">${l}</span>`).join('')}<span class="subj" onclick="go('ciljevi')">🎯 Ciljevi</span><span class="subj" onclick="go('calc')">🎓 Upis</span><span class="subj" onclick="go('plan')">🗓️ Plan</span></div>`;
}
const _homeOrig=VIEWS.home;
VIEWS.home=function(app){
  if(S.subj==='psi'){ VIEWS.psi_home(app); app.insertAdjacentHTML('afterbegin',subjTabs()); return; }
  _homeOrig(app);
};
const _planOrig=VIEWS.plan;
VIEWS.plan=function(app){
  if(S.subj==='psi'){
    app.innerHTML=subjTabs()+`<div class="card"><h2>🗓️ Plan: Psihologija</h2><p class="muted">Psihologija nije u tvom tjednom planeru, pa predlažem ovaj ritam: <b>2 puta tjedno po 30 do 45 minuta</b>. Od siječnja: jedno područje tjedno (gradivo + kviz), a nakon toga stare mature na vrijeme (90 min). Svaku probnu upiši u „Ciljevi“.</p></div>`;
    return;
  }
  _planOrig(app);
};

/* ---- Psihologija: početna ---- */
VIEWS.psi_home=function(app){
  app.innerHTML=`<div class="card hero"><h2>🧠 Psihologija</h2><div class="muted">Izborni ispit · 90 min bez stanke · 44 zadatka · 54 boda</div>
   <div class="rank">Cilj: 90 % = najmanje 49 od 54 bodova</div></div>
  <div class="card small"><b>Kako izgleda ispit</b> (prema katalogu 2024./25., provjeri katalog za 2026./27.):
   <ul><li>27 zadataka višestrukog izbora = 27 bodova</li><li>12 kratkih odgovora = 12 bodova</li><li>5 zadataka produženog odgovora = 15 bodova (do 3 boda po zadatku)</li></ul>
   Za 90 % smiješ izgubiti najviše 5 bodova, pa su <b>produženi odgovori najvažniji dio vježbe</b>. Pribor: plava ili crna kemijska olovka.</div>
  <div class="sec-h">Gradivo i kvizovi po područjima</div>
  <div class="grid">${PSI_AREAS.map(a=>{const b=S.best['X:psi_'+a.id];return tile({em:a.em,title:a.title,sub:a.sub+(b!=null?` · najbolje ${b}/${a.quiz.length}`:'')},`go('psi_area',{id:'${a.id}'})`);}).join('')}</div>
  <div class="sec-h">Vježba za 90 %</div>
  <div class="grid">
   ${tile({em:"🎲",title:"Miješani kviz",sub:"15 pitanja iz svih područja"},"go('psi_quiz',{id:'mix'})")}
   ${AIT(tile({em:"✍️",title:"Produženi odgovor",sub:"Zadatak od 3 boda, Claude ocijeni"},"go('psi_prod')"))}
   ${tile({em:"📄",title:"Stare mature i rješenja",sub:"Službeni ispiti za rješavanje na vrijeme"},"go('psi_ispiti')")}
   ${tile({em:"🎯",title:"Ciljevi",sub:"Upiši rezultate i prati put do 90 %"},"go('ciljevi')")}
  </div>`;
};
VIEWS.psi_area=function(app){
  const a=psiArea(V.id);
  app.innerHTML=`<div class="card lesson"><div style="font-size:2rem">${a.em}</div><h2>${esc(a.title)}</h2>${a.notes}
   <p class="note">Ovo je sažetak za ponavljanje. Za potpuno gradivo koristi udžbenik i katalog ispita.</p></div>
   <button class="btn full" onclick="go('psi_quiz',{id:'${a.id}'})">Kviz (${a.quiz.length} pitanja)</button>`;
};
VIEWS.psi_quiz=function(app){
  const id=V.id, mix=id==='mix', a=mix?null:psiArea(id);
  if(!QZ||QZ.id!=='psi_'+id){
    const list=mix?pick(PSI_AREAS.flatMap(x=>x.quiz),15):a.quiz;
    startQuiz('psi_'+id,list,'X:psi_'+id,mix?'Psihologija: miješani kviz':a.title,()=>go(mix?'home':'psi_area',mix?{}:{id}));
  }
  quizRender(app);
};
VIEWS.psi_ispiti=function(app){
  app.innerHTML=`<div class="card"><h2>📄 Stare mature i rješenja</h2>
   <p class="muted">Najbolja vježba za 90 %: riješi cijeli stari ispit <b>na papiru, 90 minuta bez stanke, plavom ili crnom kemijskom olovkom</b>, zatim provjeri rješenja i upiši postotak u „Ciljevi“.</p>
   <ul>${PSI_LINKS.map(l=>`<li><a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])}</a></li>`).join('')}</ul>
   <p class="note">Rješenja zadataka produženog odgovora nalaze se u službenim rješenjima (NCVVO). Poveznice vode na vanjske stranice. Uz to postoji i radni priručnik iz psihologije za državnu maturu (prof. Jutriša) koji se spominje u maturalnim priručnicima, pa pitaj u školi ima li ga u knjižnici.</p>
   <button class="btn full" onclick="go('ciljevi')">Upiši rezultat u Ciljeve</button></div>`;
};

/* ---- Psihologija: produženi odgovor (Claude) ---- */
VIEWS.psi_prod=function(app){
  const c=S.psiProd;
  app.innerHTML=`<div class="card"><h2>✍️ Zadatak produženog odgovora</h2>
   <p class="muted">Na maturi nosi do 3 boda: odgovor mora biti logičan, sadržajan i usmjeren na pitanje (duljina nije presudna).</p>
   <div class="row">${PSI_AREAS.map(a=>`<button class="btn sec small" onclick="newPsiProd('${a.id}')">${a.em} ${a.id==='a'?'A':a.id==='b'?'B1':a.id==='c'?'B2':a.id==='d'?'B3':'C'}</button>`).join('')}</div>
   ${c?`<div class="task"><b>Zadatak:</b> ${esc(c.q)}</div>
   <textarea id="tx" placeholder="Tvoj odgovor…" oninput="setDraft('psiprod',this.value)">${esc(getDraft('psiprod'))}</textarea>
   <button class="btn full gold" onclick="gradePsiProd()">Provjeri odgovor</button>`:'<p class="note">Odaberi područje za novi zadatak.</p>'}
   <div id="fb"></div></div>`;
};
window.newPsiProd=async function(id){
  const a=psiArea(id), fb=document.getElementById('fb'); fb.innerHTML=`<p><span class="spin"></span>Claude smišlja zadatak…</p>`;
  try{
    const r=await aiJSON(`Ti si autor ispita iz Psihologije za hrvatsku državnu maturu. Napiši JEDAN zadatak produženog odgovora (do 3 boda) iz područja: ${a.title}. Zadatak može sadržavati kratki polazni opis istraživanja ili situacije (2-4 rečenice) i zahtijeva npr. objašnjenje, usporedbu, primjenu pojma na primjer ili procjenu istraživanja. Vrati SAMO JSON: {"q":"tekst zadatka na hrvatskom","key":"ključ odgovora: 3-5 bitnih elemenata točnog odgovora"}`);
    S.psiProd={area:id,q:r.q,key:r.key}; setDraft('psiprod',''); save(); render();
  }catch(e){fb.innerHTML=aiErr(e);}
};
window.gradePsiProd=async function(){
  const c=S.psiProd, text=document.getElementById('tx').value.trim(), fb=document.getElementById('fb');
  if(words(text)<8){fb.innerHTML=`<p class="bad">Napiši barem nekoliko rečenica.</p>`;return;}
  fb.innerHTML=`<p><span class="spin"></span>Claude ocjenjuje…</p>`;
  try{
    const r=await aiJSON(`Ocijeni odgovor učenice na zadatak produženog odgovora iz Psihologije (državna matura RH).
Zadatak: ${c.q}
Ključ (bitni elementi): ${c.key}
Odgovor učenice: """${text}"""
Bodovanje: 3 = udovoljava zahtjevu, logično strukturiran, sadržajan, usmjeren na pitanje; 2 = djelomično odgovoreno, s nedostatcima ili djelomično točnim informacijama; 1 = djelomično odgovoreno uz znatnije nedostatke; 0 = netočno, izostalo ili ne zadovoljava kriterije. Duljina nije presudna.
Vrati SAMO JSON: {"score":0-3,"feedback":"2-3 rečenice na hrvatskom, prijateljski, s 'ti'","missing":["što je nedostajalo, kratko"],"model":"kratak uzorni odgovor (2-4 rečenice)"}`);
    const sc=Math.max(0,Math.min(3,Math.round(+r.score||0))); award('X:psiprod',sc,'za odgovor');
    fb.innerHTML=`<div class="card mt"><p class="grade">${sc}/3</p><p>${esc(r.feedback)}</p>${(r.missing&&r.missing.length)?`<div class="box"><b>Nedostajalo:</b><ul>${r.missing.map(m=>`<li>${esc(m)}</li>`).join('')}</ul></div>`:''}<details><summary>Uzorni odgovor</summary><p>${esc(r.model)}</p></details><button class="btn" onclick="go('psi_prod')">Novi zadatak</button></div>`;
  }catch(e){fb.innerHTML=aiErr(e);}
};

/* =========================================================
   CILJEVI: 90 % za Hrvatski, Engleski, Psihologiju; Matematika samo prolaz
   ========================================================= */
const GOALS={hj:{n:'Hrvatski',em:'📘',t:90},eng:{n:'Engleski',em:'🇬🇧',t:90},psi:{n:'Psihologija',em:'🧠',t:90},mat:{n:'Matematika',em:'📐',t:null}};
const goalList=s=>(S.goals||[]).filter(x=>x.s===s);
function goalAvg(s,n){ const l=goalList(s).slice(-(n||3)); return l.length?Math.round(l.reduce((a,x)=>a+x.pct,0)/l.length):null; }
VIEWS.ciljevi=function(app){
  const cards=Object.entries(GOALS).map(([k,g])=>{
    const l=goalList(k), av=goalAvg(k), best=l.length?Math.max(...l.map(x=>x.pct)):null, last=l.length?l[l.length-1].pct:null;
    const bar=g.t?Math.min(100,Math.round((av||0)/g.t*100)):0;
    const body=g.t
      ?`<div class="bar"><div style="width:${bar}%"></div></div><div class="small">${av==null?'Još nema unosa.':`Prosjek zadnja 3 unosa: <b>${av} %</b> · najbolje: ${best} % · zadnje: ${last} % · ${av>=g.t?'🎯 na cilju!':`fali još ${g.t-av} postotnih bodova`}`}</div>`
      :`<div class="small">${l.length?`Zadnje: <b>${last} %</b> · najbolje: ${best} %. Cilj ti je samo proći, ali drži sigurnu rezervu iznad praga prolaza (točan prag provjeri u katalogu NCVVO).`:'Matematiku radiš samo da prođeš. Upiši rezultate probnih ispita da vidiš imaš li dovoljno rezerve.'}</div>`;
    const tbl=l.length?`<table>${l.slice(-5).reverse().map(x=>`<tr><td>${esc(x.d)}</td><td>${esc(x.src||'')}</td><td><b>${x.pct} %</b></td></tr>`).join('')}</table><button class="btn sec small" onclick="undoGoal('${k}')">Poništi zadnji unos</button>`:'';
    return `<div class="card"><h3 style="margin-top:0">${g.em} ${g.n} <span class="muted small">· cilj: ${g.t?g.t+' %':'samo prolaz'}</span></h3>${body}${tbl}</div>`;
  }).join('');
  app.innerHTML=subjTabs()+`<div class="card hero"><h2>🎯 Ciljevi za maturu</h2><div class="muted">Hrvatski, Engleski i Psihologija: najmanje 90 %. Matematika: samo proći.</div></div>
  <div class="card"><b>Upiši rezultat probe</b>
   <div class="calc">
    <label>Predmet<select id="g_s" style="width:100%;font:inherit;border:2px solid var(--line);border-radius:12px;padding:10px 12px;background:#fff">${Object.entries(GOALS).map(([k,g])=>`<option value="${k}">${g.n}</option>`).join('')}</select></label>
    <label>Rezultat u %<input type="number" min="0" max="100" id="g_p" placeholder="npr. 82"></label>
    <label>Što si rješavala<input type="text" id="g_src" placeholder="npr. matura 2024., ljetni rok"></label>
   </div>
   <button class="btn full" onclick="addGoal()">Spremi</button>
   <p class="note">Psihologija: 49 od 54 boda je oko 90 %. Računa se prosjek zadnja tri unosa, da jedna loša ili dobra proba ne zavara.</p></div>
  ${cards}`;
};
window.addGoal=function(){
  const s=document.getElementById('g_s').value, p=parseFloat(document.getElementById('g_p').value), src=document.getElementById('g_src').value.trim();
  if(!(p>=0&&p<=100)){ toast('Upiši postotak od 0 do 100'); return; }
  if(!S.goals) S.goals=[]; S.goals.push({s,pct:Math.round(p),src,d:todayStr()}); if(S.goals.length>300) S.goals=S.goals.slice(-300);
  S.days[todayStr()]=true; save(); toast('Spremljeno'); render();
};
window.undoGoal=function(s){
  if(!S.goals) return; for(let i=S.goals.length-1;i>=0;i--){ if(S.goals[i].s===s){ S.goals.splice(i,1); break; } }
  save(); render();
};

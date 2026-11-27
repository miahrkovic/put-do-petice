/* ===== SADRŽAJ: Put do petice – Hrvatski jezik, matura 2027. ===== */

const THEORY = [
 {id:"t1", em:"📚", title:"Rodovi, vrste i pripovjedač", sub:"Lirika, epika, drama · tko priča priču",
  lesson:`
<p>Svako djelo pripada jednom <b>književnom rodu</b> i jednoj <b>vrsti</b>. To spominješ već u uvodu eseja.</p>
<table><tr><th>Rod</th><th>Što je</th><th>Vrste (s popisa za esej)</th></tr>
<tr><td>Lirika</td><td>izražava osjećaje i doživljaje lirskog subjekta</td><td>pjesma (Šimić)</td></tr>
<tr><td>Epika (proza)</td><td>pripovijeda događaje, ima pripovjedača</td><td>roman (Dostojevski, Camus), novela (Matoš)</td></tr>
<tr><td>Drama</td><td>radnja kroz dijalog i monolog, namijenjena izvedbi</td><td>tragedija (Hamlet), komedija (Novela od Stanca)</td></tr></table>
<h3>Roman i novela</h3>
<ul><li><b>Roman</b> – dulja prozna vrsta, više likova i radnji. <i>Zločin i kazna</i> je <b>psihološki roman</b> jer prati misli i osjećaje lika.</li>
<li><b>Novela</b> – kraća prozna vrsta, jedan glavni događaj, sažeta radnja, često obrat.</li></ul>
<h3>Pripovjedač</h3>
<ul><li><b>Pripovjedač u 1. licu</b> – lik priča svoju priču (Meursault, Solus). Vidimo samo ono što on vidi i misli.</li>
<li><b>Sveznajući pripovjedač u 3. licu</b> – zna misli svih likova (<i>Zločin i kazna</i>).</li>
<li><b>Unutarnji monolog</b> – lik razgovara sam sa sobom u mislima.</li>
<li><b>Lirski subjekt</b> – „glas“ u pjesmi. Pišeš „lirski subjekt osjeća…“, ne „Šimić osjeća…“.</li></ul>
<h3>Drama</h3>
<ul><li><b>Monolog</b> – lik govori sam („Biti ili ne biti“). <b>Dijalog</b> – razgovor likova.</li>
<li><b>Kompozicija:</b> uvod (ekspozicija) → zaplet → vrhunac → obrat (peripetija) → rasplet.</li>
<li><b>Tragedija</b> završava propašću junaka; <b>tragična krivnja</b> je njegova pogreška ili slabost.</li>
<li><b>Komedija</b> izaziva smijeh; <b>farsa</b> je komedija grubih šala i prijevara.</li></ul>
<div class="box">U eseju: „<i>Hamlet</i> je Shakespeareova tragedija u pet činova…“, „Roman je ispripovijedan u prvom licu, pa svijet vidimo Meursaultovim očima…“</div>`,
  quiz:[
   {q:"Kojem rodu pripada Hamlet?",o:["lirici","epici","drami"],a:2,e:"Hamlet je drama, točnije tragedija."},
   {q:"Tko „govori“ u pjesmi?",o:["pisac","lirski subjekt","pripovjedač"],a:1,e:"U pjesmi govori lirski subjekt."},
   {q:"Kako je ispripovijedan Stranac?",o:["u 1. licu, Meursault priča","sveznajući pripovjedač","kroz dijalog"],a:0,e:"Meursault je pripovjedač u 1. licu."},
   {q:"Što je novela?",o:["dugačak roman","kraća prozna vrsta s jednim glavnim događajem","vrsta pjesme"],a:1,e:"Novela je sažeta, s jednim glavnim događajem."},
   {q:"Monolog je…",o:["razgovor dvaju likova","govor jednog lika samog sa sobom","opis prirode"],a:1,e:"Npr. „Biti ili ne biti“."},
   {q:"Zašto je Zločin i kazna psihološki roman?",o:["jer ima puno likova","jer prati misli i osjećaje glavnog lika","jer se zbiva u Rusiji"],a:1,e:"U središtu je unutarnji svijet Raskoljnikova."},
   {q:"Koji je redoslijed kompozicije drame?",o:["zaplet, uvod, rasplet, vrhunac","uvod, zaplet, vrhunac, obrat, rasplet","vrhunac, uvod, zaplet, rasplet"],a:1,e:"Uvod → zaplet → vrhunac → obrat → rasplet."},
   {q:"Novela od Stanca je…",o:["tragedija","komedija (farsa)","roman"],a:1,e:"Komedija, točnije farsa."},
   {q:"Tragična krivnja je…",o:["junakova pogreška ili slabost koja ga vodi u propast","kazna na sudu","sretan završetak"],a:0,e:"Npr. Hamletovo oklijevanje."},
   {q:"Sveznajući pripovjedač…",o:["zna samo svoje misli","zna misli i osjećaje svih likova","je uvijek glavni lik"],a:1,e:"Može ući u glavu svakog lika."}
  ]},
 {id:"t2", em:"🎭", title:"Stilska sredstva i pojmovi", sub:"Metafora, simbol, ironija, kontrast…",
  lesson:`
<p>Stručni pojmovi su <b>razlika između 3 i 5</b>. Imenuj postupak, citiraj i objasni učinak.</p>
<table><tr><th>Pojam</th><th>Što je</th><th>Primjer s popisa</th></tr>
<tr><td>Motiv</td><td>najmanja sadržajna jedinica</td><td>sunce u <i>Strancu</i>, brada u <i>Noveli od Stanca</i></td></tr>
<tr><td>Simbol</td><td>predmet ili lik koji predstavlja nešto apstraktno</td><td>raskršće = izbor (Matoš), Lazar = uskrsnuće</td></tr>
<tr><td>Metafora</td><td>preneseno značenje bez „kao“</td><td>„Pjesnici su čuđenje u svijetu“</td></tr>
<tr><td>Usporedba</td><td>uspoređuje pomoću „kao“, „poput“</td><td>smrt kao san (Hamlet)</td></tr>
<tr><td>Personifikacija</td><td>neživo dobiva ljudska svojstva</td><td>domovina kao ponižena žena (Matoš)</td></tr>
<tr><td>Kontrast</td><td>suprotstavljanje suprotnosti</td><td>ubojica i bludnica čitaju Evanđelje; grad i selo</td></tr>
<tr><td>Ironija</td><td>kaže se jedno, a misli suprotno; ili ishod suprotan očekivanom</td><td>Meursaulta sude zbog sprovoda, a ne zbog ubojstva</td></tr>
<tr><td>Groteska</td><td>spoj smiješnog i strašnog</td><td>poniženje Stanca</td></tr>
<tr><td>Hiperbola</td><td>pretjerivanje</td><td>oči koje „rastu pored stvari“</td></tr>
<tr><td>Slobodni stih</td><td>bez stalnog broja slogova i rime</td><td>Šimić</td></tr>
<tr><td>Dvostruko rimovani dvanaesterac</td><td>12 slogova, rima u sredini i na kraju</td><td><i>Novela od Stanca</i></td></tr></table>
<div class="box"><b>Formula:</b> imenuj → citiraj → objasni učinak. „Metaforom ‘pjesnici su čuđenje u svijetu’ lirski subjekt pjesnika ne opisuje kao osobu, nego kao samo stanje čuđenja, čime naglašava…“</div>`,
  quiz:[
   {q:"„Pjesnici su čuđenje u svijetu“ je primjer…",o:["metafore","usporedbe","rime"],a:0,e:"Metafora: preneseno značenje bez „kao“."},
   {q:"Simbol je…",o:["svaka riječ u pjesmi","predmet ili lik koji predstavlja nešto apstraktno","vrsta rime"],a:1,e:"Npr. raskršće kao simbol izbora."},
   {q:"Meursaulta osude više zbog sprovoda nego zbog ubojstva. To je…",o:["hiperbola","ironija","rima"],a:1,e:"Situacijska ironija."},
   {q:"Suprotstavljanje grada i sela je…",o:["kontrast","personifikacija","onomatopeja"],a:0,e:"Kontrast suprotstavlja suprotnosti."},
   {q:"Kakav stih koristi Šimić?",o:["dvanaesterac","slobodni stih","sonet"],a:1,e:"Slobodni stih, bez interpunkcije."},
   {q:"Motiv je…",o:["glavna ideja djela","najmanja sadržajna jedinica djela","pisac"],a:1,e:"Npr. sunce, brada, sjekira."},
   {q:"Domovina prikazana kao žena je…",o:["personifikacija","hiperbola","rima"],a:0,e:"Apstraktni pojam dobiva ljudska svojstva."},
   {q:"Groteska spaja…",o:["smiješno i strašno","rimu i ritam","lirsko i epsko"],a:0,e:"Spoj smiješnog, nakaznog i strašnog."},
   {q:"Novela od Stanca pisana je u…",o:["slobodnom stihu","dvostruko rimovanom dvanaestercu","prozi"],a:1,e:"Stih dubrovačke renesansne drame."},
   {q:"Što je najvažnije kad u eseju spomeneš stilsko sredstvo?",o:["samo ga imenovati","imenovati, citirati i objasniti učinak","napisati definiciju"],a:1,e:"Bodove nosi objašnjenje učinka."}
  ]},
 {id:"t3", em:"🏛️", title:"Razdoblja i pravci", sub:"Od antike do egzistencijalizma",
  lesson:`
<p>U uvodu smjesti djelo u razdoblje i <b>poveži obilježja pravca s djelom</b>. Ova tablica pokriva i djela za test.</p>
<table><tr><th>Razdoblje</th><th>Vrijeme</th><th>Obilježja</th><th>Djela s popisa</th></tr>
<tr><td>Antika</td><td>stara Grčka</td><td>tragedija, sudbina, sukob pojedinca i zakona</td><td>Sofoklo, <i>Antigona</i></td></tr>
<tr><td>Humanizam i renesansa</td><td>14.–16. st.</td><td>čovjek u središtu, ugledanje na antiku, ljubavna lirika, komedija</td><td>Petrarca; Shakespeare, <i>Hamlet</i>; Držić, <i>Novela od Stanca</i></td></tr>
<tr><td>Barok</td><td>17. st.</td><td>kontrasti, prolaznost, vjera, raskošan stil</td><td>Gundulić, <i>Dubravka</i>; Calderón, <i>Život je san</i></td></tr>
<tr><td>Predromantizam</td><td>kraj 18. st.</td><td>osjećaj iznad razuma, priroda, pobuna</td><td>Goethe, <i>Patnje mladog Werthera</i></td></tr>
<tr><td>Romantizam / ilirizam</td><td>1. pol. 19. st.</td><td>sloboda, domoljublje, junaštvo</td><td>Mažuranić, <i>Smrt Smail-age Čengića</i></td></tr>
<tr><td>Realizam</td><td>2. pol. 19. st.</td><td>vjeran prikaz stvarnosti, društvo, psihologija likova</td><td>Dostojevski; Šenoa, <i>Prijan Lovro</i>; Novak; Kranjčević</td></tr>
<tr><td>Moderna</td><td>u Hrv. 1892.–1914.</td><td>larpurlartizam, impresionizam, simbolizam, umjetnik lutalica</td><td>Baudelaire; Matoš; Nazor</td></tr>
<tr><td>Avangarda / ekspresionizam</td><td>oko 1914.–1928.</td><td>unutarnji doživljaj, krik, bunt, slobodni stih</td><td>Šimić; Kafka; Ujević; Krleža</td></tr>
<tr><td>Egzistencijalizam / moderni roman</td><td>sredina 20. st.</td><td>smisao postojanja, apsurd, otuđenost, strah</td><td>Camus; Marinković, <i>Kiklop</i></td></tr></table>
<h3>Ključne riječi</h3>
<ul><li><b>Humanizam</b> – vjera u čovjeka, njegov razum i dostojanstvo.</li>
<li><b>Apsurd</b> – sukob čovjekove potrebe za smislom i svijeta bez zadanog smisla.</li>
<li><b>Larpurlartizam</b> – umjetnost radi umjetnosti.</li>
<li><b>Impresionizam</b> – trenutačni dojmovi, boje, zvukovi. <b>Simbolizam</b> – skrivena značenja, simboli.</li></ul>`,
  quiz:[
   {q:"Kojem razdoblju pripadaju Hamlet i Novela od Stanca?",o:["realizmu","renesansi","moderni"],a:1,e:"Oba su renesansna djela."},
   {q:"Camus i Stranac povezuju se s…",o:["egzistencijalizmom i apsurdom","romantizmom","realizmom"],a:0,e:"Filozofija apsurda."},
   {q:"Hrvatska moderna traje otprilike…",o:["1500.–1600.","1892.–1914.","1945.–1990."],a:1,e:"Od Matoševe „Moći savjesti“ do 1914."},
   {q:"Šimić je predstavnik…",o:["ekspresionizma","renesanse","realizma"],a:0,e:"Zbirka Preobraženja (1920.)."},
   {q:"Dubravka i Život je san pripadaju…",o:["baroku","realizmu","moderni"],a:0,e:"Gundulić i Calderón, 17. st."},
   {q:"Apsurd je…",o:["vrsta stiha","sukob potrebe za smislom i svijeta bez zadanog smisla","komična scena"],a:1,e:"Camusov ključni pojam."},
   {q:"Larpurlartizam znači…",o:["umjetnost radi umjetnosti","umjetnost za narod","umjetnost bez rime"],a:0,e:"L'art pour l'art."},
   {q:"Patnje mladog Werthera pripadaju…",o:["predromantizmu","baroku","egzistencijalizmu"],a:0,e:"Sturm und Drang, osjećaj iznad razuma."},
   {q:"Realizam se odlikuje…",o:["vjernim prikazom stvarnosti i psihologijom likova","slobodnim stihom","bajkovitošću"],a:0,e:"Dostojevski, Novak, Šenoa."},
   {q:"Antigona je…",o:["antička grčka tragedija","renesansna komedija","roman"],a:0,e:"Sofoklo."}
  ]}
];

const ESSAY_LESSON = {id:"e1", em:"✍️", title:"Kako napisati esej za 5", sub:"Teza, struktura, kriteriji",
 lesson:`
<p>Na maturi pišeš <b>interpretacijski školski esej</b>: dobiješ <b>polazni ulomak</b> iz djela s popisa i <b>smjernice</b>. Najmanje <b>440 riječi</b>, <b>160 minuta</b>, <b>30 bodova</b>. Esej se piše rukom, pa pazi na čitljivost (sve velikim tiskanim slovima se ne boduje).</p>
<h3>Što se ocjenjuje</h3>
<table><tr><th>Kriterij</th><th>Što ocjenjivač gleda</th></tr>
<tr><td>Središnja tvrdnja (teza)</td><td>Je li jasna i odgovara li na polazno pitanje? Bez barem 1 boda ovdje esej se ne boduje!</td></tr>
<tr><td>Argumentacija</td><td>Dokazuješ li tezu analizom ulomka i znanjem o cijelom djelu?</td></tr>
<tr><td>Povezanost teksta</td><td>Logični odlomci, prijelazi, uvod–razrada–zaključak.</td></tr>
<tr><td>Rječnik</td><td>Stručni pojmovi, raznolike riječi.</td></tr>
<tr><td>Pravopis i gramatika</td><td>č/ć, ije/je, zarezi, velika slova.</td></tr></table>
<h3>Teza = odgovor na pitanje u jednoj rečenici</h3>
<ul><li>❌ „U ovom eseju pisat ću o Hamletu.“</li><li>❌ „Hamlet je zanimljiv lik.“</li>
<li>✅ „Hamletovo oklijevanje nije slabost, nego posljedica savjesti čovjeka koji previše duboko misli o posljedicama svojih postupaka.“</li></ul>
<h3>Struktura (5 odlomaka, oko 500 riječi)</h3>
<table><tr><th>Dio</th><th>Sadržaj</th></tr>
<tr><td>Uvod</td><td>autor, djelo, pravac, gdje se nalazi ulomak, <b>teza</b></td></tr>
<tr><td>Razrada 1–3</td><td>svaki odlomak = jedan argument: <b>T</b>vrdnja → <b>D</b>okaz (citat ili događaj) → <b>O</b>bjašnjenje</td></tr>
<tr><td>Zaključak</td><td>potvrdi tezu drugim riječima, sažmi, aktualnost djela</td></tr></table>
<h3>5 pravila za 5</h3>
<ul><li>Ne prepričavaj! Objašnjavanje nosi bodove.</li><li>Svaka smjernica mora dobiti odgovor.</li><li>Poveži ulomak s cijelim djelom.</li><li>Kratki citati u navodnicima, uvijek s objašnjenjem.</li><li>Zadnjih 15 minuta: prebroji riječi i provjeri pravopis.</li></ul>
<h3>Fraze</h3>
<p><i>Teza je ovoga eseja da… · Prvi dokaz za to nalazimo u… · To potvrđuju riječi „…“ · Time autor pokazuje da… · S druge strane, može se tvrditi da…, no… · Isti se motiv ponavlja i kasnije, kada… · Na temelju svega navedenoga može se zaključiti da…</i></p>`,
 quiz:[
  {q:"Koliko riječi najmanje mora imati esej?",o:["250","440","1000"],a:1,e:"Najmanje 440."},
  {q:"Koliko vremena imaš za esej?",o:["90 minuta","160 minuta","3 sata i pol"],a:1,e:"160 minuta."},
  {q:"Što je teza?",o:["sažetak radnje","jasan odgovor na polazno pitanje u jednoj rečenici","citat iz djela"],a:1,e:"Središnja tvrdnja koju dokazuješ."},
  {q:"Koja je rečenica dobra teza?",o:["U eseju ću pisati o Strancu.","Meursault je stranac jer odbija glumiti osjećaje koje mu društvo nameće.","Stranac je roman."],a:1,e:"Odgovara na pitanje i može se dokazati."},
  {q:"Što znači TDO?",o:["tema, djelo, opis","tvrdnja, dokaz, objašnjenje","teza, dijalog, odlomak"],a:1,e:"Formula odlomka razrade."},
  {q:"Što ako esej ne odgovara na smjernice?",o:["pola bodova","esej se ne boduje","ništa"],a:1,e:"Treba barem 1 bod za tezu."},
  {q:"Što ne nosi bodove?",o:["objašnjenje citata","prepričavanje radnje","povezivanje s djelom"],a:1,e:"Prepričavanje ne dokazuje tezu."},
  {q:"Gdje dolazi teza?",o:["u uvodu","tek u zaključku","nigdje"],a:0,e:"Na kraju uvoda."}
 ]};

const WORKS = [
 {id:"hamlet", em:"💀", author:"William Shakespeare", title:"Hamlet", short:"Hamlet", sub:"renesansa · tragedija",
  lesson:`
<table><tr><th>Autor</th><td>William Shakespeare (1564.–1616.), engleski dramatičar, najveći pisac renesanse</td></tr>
<tr><th>Nastanak</th><td>oko 1600.</td></tr><tr><th>Vrsta</th><td>tragedija u pet činova</td></tr><tr><th>Mjesto</th><td>Danska, dvorac Elsinore</td></tr></table>
<h3>Radnja ukratko</h3>
<p>Hamletu umire otac, a majka Gertruda uda se za njegova strica Klaudija, novog kralja. Duh oca otkriva da ga je Klaudije otrovao i traži osvetu. Hamlet glumi ludilo i oklijeva. Predstavom <i>Mišolovka</i> provjeri Klaudijevu krivnju. Ne ubije ga dok se moli, a zatim probode Polonija skrivenog iza zastora. Klaudije ga šalje u Englesku da ga ondje ubiju, ali Hamlet se vraća. Ofelija poludi i utopi se. Laert i Klaudije smišljaju dvoboj s otrovanim mačem i vinom. Umiru Gertruda, Laert, Klaudije i Hamlet. Vlast preuzima Fortinbras, a Horacije ostaje ispričati priču.</p>
<h3>Teme i motivi</h3>
<ul><li>osveta i pravda · oklijevanje (misao nasuprot djelovanju) · privid i stvarnost (gluma, ludilo, predstava u predstavi) · smrt i prolaznost (lubanja, groblje) · iskvarenost vlasti</li></ul>
<div class="box"><b>Česti ulomci:</b> „Biti ili ne biti“, razgovor s duhom, <i>Mišolovka</i>, Hamlet i Ofelija, groblje i lubanja, dvoboj.</div>`,
  map:{c:"Hamlet",n:[["Klaudije","stric, ubojica oca"],["Gertruda","majka"],["Duh","otac, traži osvetu"],["Ofelija","ljubav"],["Polonije","Ofelijin otac; Hamlet ga ubija"],["Laert","Ofelijin brat; dvoboj"],["Horacije","vjeran prijatelj"],["Fortinbras","preuzima vlast"]]},
  quotes:[
   {t:"Biti ili ne biti, pitanje je sad.",e:"Hamletova dvojba o životu, smrti i smislu djelovanja (3. čin)."},
   {t:"Nešto je trulo u državi Danskoj.",e:"Marcel: iskvarenost vlasti i moralni raspad dvora."},
   {t:"Slabosti, ime ti je žena!",e:"Hamletovo razočaranje majkom koja se brzo preudala."},
   {t:"Ostalo je šutnja.",e:"Hamletove posljednje riječi: kraj sukoba i života."},
   {t:"Jao, jadni Yorick!",e:"Scena na groblju: lubanja dvorske lude, motiv prolaznosti."}
  ],
  quiz:[
   {q:"Tko je ubio Hamletova oca?",o:["Polonije","Klaudije","Laert"],a:1,e:"Stric Klaudije ga je otrovao."},
   {q:"Kako Hamlet provjerava duha?",o:["pita majku","organizira predstavu Mišolovka","čita pismo"],a:1,e:"Predstava u predstavi."},
   {q:"Koga Hamlet ubija iza zastora?",o:["Klaudija","Polonija","Horacija"],a:1,e:"Polonije prisluškuje."},
   {q:"Kako umire Ofelija?",o:["otrovom","utopi se","u dvoboju"],a:1,e:"Nakon što poludi, utopi se."},
   {q:"Zašto ne ubije Klaudija dok se moli?",o:["boji se straže","ne želi da mu duša ode u raj","ne vidi ga"],a:1,e:"Želi potpunu osvetu."},
   {q:"Tko je kontrast Hamletu jer odmah djeluje?",o:["Laert","Horacije","Polonije"],a:0,e:"Laert odmah traži osvetu."},
   {q:"Tko preuzima vlast na kraju?",o:["Horacije","Fortinbras","Gertruda"],a:1,e:"Norveški princ."},
   {q:"„Biti ili ne biti“ govori o…",o:["ljubavi prema Ofeliji","životu, smrti i smislu djelovanja","politici"],a:1,e:"Dvojba trpjeti ili se suprotstaviti."}
  ],
  tasks:[
   {q:"Je li Hamletovo oklijevanje znak slabosti ili mudrosti?", ul:"Monolog „Biti ili ne biti“ (3. čin): Hamlet razmišlja o životu i smrti, je li plemenitije trpjeti ili se suprotstaviti, i o savjesti koja nas čini neodlučnima.", sm:["Interpretirajte monolog.","Objasnite uzroke Hamletova oklijevanja.","Povežite ulomak s događajima u cijeloj drami."]},
   {q:"Na koji je način Ofelija žrtva dvora i Hamletove osvete?", ul:"Razgovor Hamleta i Ofelije (3. čin): Hamlet je grubo odbija i šalje u samostan, dok Polonije i Klaudije potajno prisluškuju.", sm:["Interpretirajte ulomak i odnos Hamleta i Ofelije.","Objasnite ulogu Polonija i Klaudija.","Povežite ulomak s Ofelijinom sudbinom."]}
  ]},
 {id:"zik", em:"🪓", author:"Fjodor Mihajlovič Dostojevski", title:"Zločin i kazna", short:"Zločin i kazna", sub:"realizam · psihološki roman",
  lesson:`
<table><tr><th>Autor</th><td>F. M. Dostojevski (1821.–1881.), ruski realist</td></tr><tr><th>Nastanak</th><td>1866.</td></tr><tr><th>Vrsta</th><td>psihološki roman, šest dijelova i epilog</td></tr><tr><th>Mjesto</th><td>Petrograd, ljeto, sparina, siromašne četvrti</td></tr></table>
<h3>Radnja ukratko</h3>
<p>Bivši student Raskoljnikov živi u bijedi i razvija teoriju da „izvanredni“ ljudi (poput Napoleona) smiju prekoračiti zakon. Sjekirom ubija lihvarku Aljonu Ivanovnu i njezinu sestru Lizavetu. Nakon zločina obolijeva, muče ga grozница, snovi i savjest. Upoznaje Marmeladova i njegovu kćer Sonju, koja se prodaje da prehrani obitelj. Istražitelj Porfirij Petrovič psihološki ga pritišće. Sonja mu čita priču o Lazaru. Raskoljnikov joj priznaje zločin, ona ga šalje da se pokloni zemlji i preda. Svidrigajlov se ubije. Raskoljnikov se preda i osuđen je na osam godina robije u Sibiru. Sonja ide za njim, a u epilogu on shvaća da je voli: počinje preporod.</p>
<h3>Teme i motivi</h3>
<ul><li>zločin i savjest · teorija nasuprot životu · patnja i iskupljenje · siromaštvo · vjera · grozница, snovi, sjekira, Lazar, Sibir</li></ul>
<div class="box"><b>Česti ulomci:</b> san o konjiću, ubojstvo, razgovori s Porfirijem, Marmeladovljeva ispovijest, Lazar, priznanje Sonji, epilog.</div>`,
  map:{c:"Raskoljnikov",n:[["Sonja","ljubav, vjera, iskupljenje"],["Porfirij","istražitelj"],["Aljona i Lizaveta","žrtve"],["Razumihin","prijatelj"],["Dunja","sestra"],["Svidrigajlov","mračni dvojnik"],["Marmeladov","Sonjin otac"],["Lužin","Dunjin zaručnik"]]},
  quotes:[
   {t:"Jesam li ja uš ili čovjek?",e:"Raskoljnikovljeva dvojba: je li „izvanredan“ ili običan."},
   {t:"Nisam ja ubio babu, ja sam ubio sebe!",e:"Priznanje Sonji: zločin je uništio njega samoga."},
   {t:"Pokloni se zemlji koju si oskvrnuo.",e:"Sonjin poziv na pokajanje (prema smislu teksta)."},
   {t:"Uskrsnula ih je ljubav.",e:"Epilog: preporod Raskoljnikova i Sonje."}
  ],
  quiz:[
   {q:"Koga Raskoljnikov ubija?",o:["Porfirija","lihvarku Aljonu Ivanovnu i njezinu sestru Lizavetu","Marmeladova"],a:1,e:"Lizaveta ga je zatekla."},
   {q:"Što tvrdi njegova teorija?",o:["da su svi jednaki","da izvanredni ljudi smiju prekoračiti zakon","da je novac zlo"],a:1,e:"Uzor mu je Napoleon."},
   {q:"Tko je Sonja?",o:["sestra","Marmeladovljeva kći koja se prodaje za obitelj","istražiteljica"],a:1,e:"Simbol žrtve i ljubavi."},
   {q:"Tko je istražitelj?",o:["Razumihin","Porfirij Petrovič","Svidrigajlov"],a:1,e:"Psihološki ga pritišće."},
   {q:"Koju priču Sonja čita?",o:["o Lazarovu uskrsnuću","o Adamu i Evi","o Noi"],a:0,e:"Simbol duhovnog uskrsnuća."},
   {q:"Kako završava roman?",o:["pobjegne","robija u Sibiru i početak preporoda kroz ljubav","ubije se"],a:1,e:"Epilog."},
   {q:"Gdje se zbiva radnja?",o:["u Moskvi","u Petrogradu","u Kijevu"],a:1,e:"Petrograd."},
   {q:"Što znači ime Raskoljnikov?",o:["od „raskol“, rascjep","od „rast“","ništa"],a:0,e:"Rascijepljen lik."}
  ],
  tasks:[
   {q:"Može li čovjek kroz patnju i ljubav pronaći iskupljenje?", ul:"Sonja Raskoljnikovu pri svijeći čita evanđeosku priču o Lazarovu uskrsnuću (4. dio).", sm:["Interpretirajte ulomak.","Objasnite odnos Sonje i Raskoljnikova.","Povežite motiv uskrsnuća sa završetkom romana."]},
   {q:"Može li neka ideja opravdati zločin?", ul:"Razgovor Raskoljnikova i Porfirija o Raskoljnikovljevu članku i teoriji o „običnim“ i „izvanrednim“ ljudima (3. dio).", sm:["Interpretirajte ulomak i objasnite teoriju.","Objasnite kako se teorija pokazuje u ponašanju nakon zločina.","Zauzmite stav o polaznom pitanju."]}
  ]},
 {id:"stranac", em:"☀️", author:"Albert Camus", title:"Stranac", short:"Stranac", sub:"egzistencijalizam · roman",
  lesson:`
<table><tr><th>Autor</th><td>Albert Camus (1913.–1960.), francuski pisac i filozof, nobelovac 1957.</td></tr><tr><th>Nastanak</th><td>1942.</td></tr><tr><th>Vrsta</th><td>roman u dva dijela, pripovjedač u 1. licu</td></tr><tr><th>Mjesto</th><td>Alžir</td></tr></table>
<h3>Radnja ukratko</h3>
<p><b>1. dio:</b> Meursault dobiva vijest da mu je umrla majka u staračkom domu. Na sprovodu ne plače. Sutradan se kupa s Marie i ide u kino. Sprijatelji se sa susjedom Raymondom, koji je u sukobu s Arapima. Na plaži, pod užarenim suncem, zaslijepljen bljeskom noža, puca u Arapina jednom, pa još četiri puta.</p>
<p><b>2. dio:</b> Zatvor i suđenje. Tužitelj više govori o sprovodu nego o ubojstvu. Meursault kaže da je ubio zbog sunca. Osuđen je na smrt. U ćeliji odbija svećenika, viče na njega, a zatim osjeća mir i prihvaća ravnodušnost svijeta.</p>
<h3>Teme i motivi</h3>
<ul><li>apsurd · ravnodušnost · iskrenost nasuprot društvenim pravilima · smrt · sunce, more, majka, nož, ćelija</li></ul>
<div class="box"><b>Česti ulomci:</b> početak, sprovod, ubojstvo na plaži, suđenje, razgovor sa svećenikom. Na ispitu citiraj iz polaznog teksta koji dobiješ.</div>`,
  map:{c:"Meursault",n:[["majka","umire na početku"],["Marie","djevojka"],["Raymond","susjed, uvlači ga u sukob"],["Arapin","žrtva na plaži"],["Salamano","susjed s psom"],["tužitelj","„čovjek bez duše“"],["svećenik","nudi utjehu vjere"],["Céleste","prijatelj, svjedok"]]},
  quotes:[
   {t:"Roman počinje viješću o majčinoj smrti, izrečenom hladno i usput.",e:"Ravnodušan ton otkriva Meursaulta od prve rečenice."},
   {t:"Na pitanje o motivu kaže da je ubio zbog sunca.",e:"Apsurd: čin bez razumnog razloga."},
   {t:"Na kraju se otvara „nježnoj ravnodušnosti svijeta“.",e:"Prihvaćanje apsurda i mir pred smrt."}
  ],
  quiz:[
   {q:"Čime počinje roman?",o:["ubojstvom","viješću o smrti majke","suđenjem"],a:1,e:"Majka umire u staračkom domu."},
   {q:"Koga Meursault ubija?",o:["Raymonda","Arapina na plaži","svećenika"],a:1,e:"Kraj 1. dijela."},
   {q:"Što navodi kao razlog?",o:["novac","sunce","ljubomoru"],a:1,e:"Apsurdan razlog."},
   {q:"Zbog čega ga sud najviše osuđuje?",o:["zbog oružja","zbog ponašanja na majčinu sprovodu","zbog Marie"],a:1,e:"Ironija."},
   {q:"S kojom je filozofijom povezan?",o:["apsurd i egzistencijalizam","humanizam","romantizam"],a:0,e:"Camusova filozofija."},
   {q:"Kako je ispripovijedan?",o:["1. lice, Meursault","3. lice","dijalog"],a:0,e:"Hladan stil u 1. licu."},
   {q:"S kim razgovara u ćeliji na kraju?",o:["s Marie","sa svećenikom","s Raymondom"],a:1,e:"Odbija utjehu vjere."},
   {q:"Koliko dijelova ima roman?",o:["dva","tri","pet"],a:0,e:"Prije i poslije ubojstva."}
  ],
  tasks:[
   {q:"Zašto je Meursault stranac u svijetu u kojem živi?", ul:"Završetak: Meursault u ćeliji odbija svećenikovu utjehu, buni se, a zatim se smiruje i otvara ravnodušnosti svijeta.", sm:["Interpretirajte ulomak.","Objasnite pojam apsurda.","Povežite završetak s Meursaultovim ponašanjem u cijelom romanu."]},
   {q:"Je li Meursault kriv za ubojstvo ili je žrtva okolnosti?", ul:"Ubojstvo na plaži (kraj 1. dijela): vrućina, sunce koje zasljepljuje, bljesak noža i pucanj.", sm:["Interpretirajte ulomak i ulogu prirode.","Objasnite kako sud tumači njegov čin.","Zauzmite stav o polaznom pitanju."]}
  ]},
 {id:"stanac", em:"🎭", author:"Marin Držić", title:"Novela od Stanca", short:"Novela od Stanca", sub:"renesansa · komedija (farsa)",
  lesson:`
<table><tr><th>Autor</th><td>Marin Držić (1508.–1567.), najveći hrvatski renesansni komediograf, Dubrovnik</td></tr><tr><th>Nastanak</th><td>izvedena 1550.</td></tr><tr><th>Vrsta</th><td>kratka komedija (farsa)</td></tr><tr><th>Stih</th><td>dvostruko rimovani dvanaesterac</td></tr><tr><th>Mjesto i vrijeme</th><td>Dubrovnik, pokladna noć</td></tr></table>
<h3>Radnja ukratko</h3>
<p>Stari seljak Stanac dolazi u Dubrovnik za vrijeme poklada. Dživo Pešica s prijateljima odluči zbiti šalu. Mladići se preruše u vile, plešu i pjevaju te mu obećaju da će ga pomladiti i dati mu mladu ženu. Lakovjerni Stanac povjeruje. Vile mu obriju bradu i odnesu ono što je donio. Stanac shvati da je prevaren i ostaje ljut i ponižen.</p>
<h3>Teme, motivi i komika</h3>
<ul><li>grad i selo · starost i mladost · šala i prijevara · poklade i maske · noć, vile, pomlađivanje, brada (dostojanstvo)</li>
<li>Komika karaktera (lakovjernost, taština), situacije (prijevara) i jezika (vlaški govor nasuprot gradskom).</li></ul>
<div class="box"><b>Česti ulomci:</b> Dživov plan šale, ples i obećanja vila, Stančeva tužaljka na kraju.</div>`,
  map:{c:"Stanac",n:[["Dživo Pešica","smišlja šalu"],["mladići-vile","obećavaju pomlađivanje"],["Dubrovnik","grad nasuprot selu"],["poklade","vrijeme maski"]]},
  quotes:[
   {t:"Stanac želi ponovno biti mlad i oženiti se.",e:"Kontrast starosti i mladenačkih želja: izvor komike."},
   {t:"Vile mu obriju bradu.",e:"Gubitak brade = gubitak dostojanstva, vrhunac poniženja."},
   {t:"Stanac na kraju kune grad i mladiće.",e:"Šala se pretvara u stvarnu nepravdu."}
  ],
  quiz:[
   {q:"Kada se zbiva radnja?",o:["na Božić","u pokladnoj noći","ljeti"],a:1,e:"Poklade."},
   {q:"Tko je Stanac?",o:["plemić","stari seljak iz zaleđa","student"],a:1,e:"Vlah koji dolazi u grad."},
   {q:"Tko smišlja šalu?",o:["Dživo Pešica","Pomet","Stanac"],a:0,e:"Dubrovački mladić."},
   {q:"Što obećavaju vile?",o:["novac","da će ga pomladiti","posao"],a:1,e:"Mladost i mladu ženu."},
   {q:"Što se dogodi Stancu?",o:["oženi se","obriju mu bradu i pokradu ga","postane mlad"],a:1,e:"Ostaje osramoćen."},
   {q:"Kojim je stihom pisana?",o:["slobodnim","dvostruko rimovanim dvanaestercem","desetercem"],a:1,e:"Renesansni dubrovački stih."},
   {q:"Kada je izvedena?",o:["1550.","1650.","1850."],a:0,e:"1550."},
   {q:"Što simbolizira brada?",o:["dostojanstvo","bogatstvo","mladost"],a:0,e:"Brijanje = poniženje."}
  ],
  tasks:[
   {q:"Komu se Držić zapravo smije – seljaku ili gradu?", ul:"Preobučeni mladići kao „vile“ plešu oko Stanca i obećavaju da će ga pomladiti.", sm:["Interpretirajte ulomak.","Objasnite izvore komike.","Povežite ulomak s pokladnim ozračjem i krajem djela."]},
   {q:"Je li šala u Noveli od Stanca bezazlena zabava ili okrutno poniženje?", ul:"Kraj djela: Stanac shvaća da je prevaren, bez brade i bez svojih stvari kune grad i mladiće.", sm:["Interpretirajte ulomak.","Objasnite odnos grada i sela.","Zauzmite stav o polaznom pitanju."]}
  ]},
 {id:"matos", em:"🌹", author:"Antun Gustav Matoš", title:"Novele", short:"Matoš, novele", sub:"moderna · Camao, Cvijet sa raskršća, Kip domovine leta 188*",
  lesson:`
<table><tr><th>Autor</th><td>A. G. Matoš (1873.–1914.), najvažniji pisac hrvatske moderne; novelist, pjesnik, putopisac, kritičar, boem</td></tr><tr><th>Razdoblje</th><td>moderna; njegovom novelom <i>Moć savjesti</i> (1892.) moderna počinje</td></tr><tr><th>Stil</th><td>impresionističke i simbolističke novele</td></tr></table>
<h3>Cvijet sa raskršća (1902.)</h3>
<p>Pripovjedač u 1. licu, putnik <b>Solus</b> (lat. „sam“), umoran stiže u južni francuski gradić i upoznaje <b>Izabelu</b>, „djevičansku bajku“. Zaljubljuje se i boravi u njezinu svijetu mira (vrt). Ipak ga zove put, oličen u liku <b>Avantire</b>. Na raskršću između ljubavi i slobode bira put. Priču doživljava kao bajku.</p>
<ul><li>Simboli: raskršće (izbor), put (sloboda), vrt (mir), Izabela (idealna ljubav), Avantira (pustolovina) → <b>simbolizam</b>.</li></ul>
<h3>Camao</h3>
<p>Nesretna ljubav <b>Kamenskog</b>. Camao je, prema staroj španjolskoj vjeri, ptica koja ugine kad žena prevari muža: simbol izdaje i smrti ljubavi.</p>
<h3>Kip domovine leta 188*</h3>
<p>Zagreb u vrijeme bana Khuena Hédervárya. Domovina je simbolizirana <b>u liku ponižene žene</b>. Matoš kritizira nacionalno poniženje i malodušnost.</p>
<div class="box">Ovo je skraćeni pregled: prije mature još jednom pročitaj sve tri novele.</div>`,
  map:{c:"Solus",n:[["Izabela","idealna ljubav, mir"],["Avantira","pustolovina, put"],["Izabelin otac","svijet doma"],["raskršće","izbor"]]},
  quotes:[
   {t:"Izabela je „djevičanska bajka“.",e:"Idealizirana ljubav koja postoji kao san."},
   {t:"„A zašto putujete ovako sami i samotni?“",e:"Izabelino pitanje otkriva značenje imena Solus."},
   {t:"Camao ugine kad žena prevari muža.",e:"Ptica kao simbol izdaje u noveli Camao."}
  ],
  quiz:[
   {q:"Kojem razdoblju pripada Matoš?",o:["realizmu","moderni","renesansi"],a:1,e:"Hrvatska moderna."},
   {q:"Što znači ime Solus?",o:["sunce","sam","sretan"],a:1,e:"Latinski „sam“."},
   {q:"Što simbolizira Avantira?",o:["pustolovinu i put","domovinu","smrt"],a:0,e:"Poziv na put."},
   {q:"Što je camao?",o:["cvijet","ptica koja ugine kad žena prevari muža","grad"],a:1,e:"Simbol izdaje."},
   {q:"Kako je prikazana domovina u Kipu domovine?",o:["kao junak","kao ponižena žena","kao ptica"],a:1,e:"Personifikacija."},
   {q:"U koje je vrijeme smješten Kip domovine?",o:["u Khuenovo doba","u renesansu","u 2. svjetski rat"],a:0,e:"1880-e."},
   {q:"Cvijet sa raskršća je…",o:["simbolistička novela","realistički roman","komedija"],a:0,e:"Likovi su simboli."},
   {q:"Čime počinje hrvatska moderna?",o:["Moći savjesti (1892.)","Preobraženjima","Hamletom"],a:0,e:"Matoševa novela."}
  ],
  tasks:[
   {q:"Može li umjetnik pronaći sreću u mirnom životu?", ul:"Cvijet sa raskršća: Solus bira između mirnog života uz Izabelu i puta u nepoznato.", sm:["Interpretirajte ulomak.","Objasnite simboliku likova i prostora.","Smjestite novelu u Matošev opus i modernu."]},
   {q:"Kako Matoš prikazuje domovinu i njezinu sudbinu?", ul:"Kip domovine leta 188*: domovina se pojavljuje u liku ponižene žene u Zagrebu Khuenova doba.", sm:["Interpretirajte ulomak.","Objasnite simbol domovine kao žene.","Povežite novelu s povijesnim kontekstom."]}
  ]},
 {id:"simic", em:"✨", author:"Antun Branko Šimić", title:"Izbor iz poezije", short:"Šimić, poezija", sub:"ekspresionizam · lirika",
  lesson:`
<table><tr><th>Autor</th><td>A. B. Šimić (1898.–1925.), Drinovci (Hercegovina), umro mlad od tuberkuloze</td></tr><tr><th>Zbirka</th><td><i>Preobraženja</i> (1920.)</td></tr><tr><th>Razdoblje</th><td>ekspresionizam; časopisi <i>Vijavica</i> i <i>Juriš</i></td></tr></table>
<h3>Obilježja</h3>
<ul><li>slobodni stih, bez rime · bez interpunkcije · stihovi poravnani po sredini (likovni izgled) · jednostavan jezik, duboke egzistencijalne teme · kasnije socijalne teme, siromasi, tijelo, smrt</li></ul>
<h3>Važne pjesme</h3>
<table><tr><th>Pjesma</th><th>O čemu govori</th></tr>
<tr><td><i>Pjesnici</i></td><td>pjesnici su „čuđenje u svijetu“, osluškuju tišinu, „vječno treptanje u svijetu“</td></tr>
<tr><td><i>Opomena</i></td><td>poziv čovjeku da ne ide „malen ispod zvijezda“</td></tr>
<tr><td><i>Moja preobraženja</i></td><td>lirski subjekt se mijenja i traži sebe</td></tr>
<tr><td><i>Smrt i ja</i></td><td>smrt je u čovjeku i raste u njemu; spokojno prihvaćanje</td></tr>
<tr><td><i>Siromasi</i>, <i>Ručak siromaha</i></td><td>socijalna tema, suosjećanje</td></tr>
<tr><td><i>Povratak</i>, <i>Hercegovina</i></td><td>zavičaj i sjećanje</td></tr></table>
<div class="box">Katalog ne navodi točne pjesme: <b>provjeri s profesoricom</b> koje ste radili.</div>`,
  map:null,
  quotes:[
   {t:"Pjesnici su čuđenje u svijetu",e:"Metafora: pjesnik kao samo stanje čuđenja (Pjesnici)."},
   {t:"pjesnici su vječno treptanje u svijetu",e:"Zaključni stih: krhkost i živost pjesničkog bića."},
   {t:"Čovječe pazi / da ne ideš malen / ispod zvijezda!",e:"Opomena: poziv na svjestan, uzvišen život."}
  ],
  quiz:[
   {q:"Kojem pravcu pripada Šimić?",o:["ekspresionizmu","realizmu","renesansi"],a:0,e:"Hrvatski ekspresionizam."},
   {q:"Zbirka iz 1920.?",o:["Preobraženja","Cvijet sa raskršća","Iverje"],a:0,e:"Preobraženja."},
   {q:"„Pjesnici su ___ u svijetu“",o:["čuđenje","tuga","ljubav"],a:0,e:"Prvi stih pjesme Pjesnici."},
   {q:"Koja pjesma kaže da ne idemo „malen ispod zvijezda“?",o:["Opomena","Smrt i ja","Hercegovina"],a:0,e:"Opomena."},
   {q:"Obilježje njegova stiha?",o:["sonet s rimom","slobodni stih bez interpunkcije, poravnan po sredini","dvanaesterac"],a:1,e:"Likovni izgled."},
   {q:"Koje je časopise pokrenuo?",o:["Vijavica i Juriš","Danica i Vienac","Mladost"],a:0,e:"Ekspresionistički časopisi."},
   {q:"U pjesmi Smrt i ja smrt je…",o:["daleko","u samom čovjeku, raste u njemu","neprijatelj"],a:1,e:"Dio života."},
   {q:"Kako je Šimić umro?",o:["mlad, od tuberkuloze, 1925.","u ratu","u starosti"],a:0,e:"S 26 godina."}
  ],
  tasks:[
   {q:"Kakvu ulogu Šimić daje pjesniku u svijetu?", ul:"Pjesma Pjesnici: pjesnici su „čuđenje u svijetu“, idu zemljom velikih nijemih očiju, osluškuju šutnju koja ih okružuje i muči, oni su „vječno treptanje u svijetu“.", sm:["Interpretirajte pjesmu.","Objasnite obilježja ekspresionizma.","Povežite pjesmu s drugim Šimićevim pjesmama."]},
   {q:"Kakav je odnos lirskog subjekta prema smrti u Šimićevoj poeziji?", ul:"Pjesma Smrt i ja: smrt nije izvan svijeta, ona je u lirskom subjektu i raste u njemu, a on je spokojno prihvaća.", sm:["Interpretirajte pjesmu.","Objasnite oblikovna obilježja.","Povežite motiv smrti s drugim pjesmama (npr. Opomena)."]}
  ]}
];

const VEZE = {id:"veze", em:"🔗", title:"Veze među djelima", sub:"Usporedbe za bogatije argumente",
 lesson:`
<p>Esej postaje jači kad pokažeš da djelo vidiš u širem kontekstu. Jedna rečenica usporedbe u razradi ili zaključku pokazuje znanje i zrelost. Ali pazi: usporedba smije biti samo dodatak, a fokus ostaje na zadanom djelu.</p>
<table><tr><th>Tema</th><th>Djela</th><th>Kako ih povezati</th></tr>
<tr><td>Krivnja i savjest</td><td>Hamlet · Zločin i kazna</td><td>Hamletu savjest koči djelovanje, Raskoljnikova savjest muči nakon djela.</td></tr>
<tr><td>Pojedinac protiv društva</td><td>Stranac · Hamlet · Antigona</td><td>Meursault odbija glumiti; Hamlet je sam protiv iskvarenog dvora; Antigona krši Kreontov zakon.</td></tr>
<tr><td>Usamljeni lutalica</td><td>Cvijet sa raskršća · Stranac</td><td>Solus bira samoću i put; Meursault je otuđen od svih.</td></tr>
<tr><td>Smrt</td><td>Hamlet · Šimić · Stranac</td><td>Hamlet je se boji („san“), Šimić je prihvaća kao dio sebe, Meursault je dočekuje mirno.</td></tr>
<tr><td>Šala, maska, gluma</td><td>Novela od Stanca · Hamlet</td><td>Maske vila prevare Stanca; Hamletovo glumljeno ludilo i predstava u predstavi.</td></tr>
<tr><td>Iskupljenje</td><td>Zločin i kazna</td><td>Sonjina ljubav i vjera; nasuprot tome Meursault odbija utjehu vjere.</td></tr>
<tr><td>Uloga umjetnika</td><td>Šimić · Matoš · Šenoa (Prijan Lovro)</td><td>Pjesnik kao čuđenje; umjetnik lutalica; propali talent.</td></tr>
<tr><td>Domovina</td><td>Matoš (Kip domovine) · Kranjčević · Mažuranić</td><td>Ponižena domovina; domoljubna lirika; borba za slobodu.</td></tr></table>
<div class="box"><b>Fraza:</b> „Slično kao i Raskoljnikov u <i>Zločinu i kazni</i>, i Hamlet je razapet između misli i djela, no dok Raskoljnikov…“</div>`,
 quiz:[
  {q:"Koja dva lika povezuje tema savjesti?",o:["Hamlet i Raskoljnikov","Stanac i Solus","Meursault i Dživo"],a:0,e:"Savjest koči ili muči."},
  {q:"Tko odbija utjehu vjere, za razliku od Raskoljnikova?",o:["Meursault","Sonja","Ofelija"],a:0,e:"Razgovor sa svećenikom."},
  {q:"Gdje su maska i gluma važan motiv?",o:["Novela od Stanca i Hamlet","Stranac i Šimić","Zločin i kazna i Matoš"],a:0,e:"Vile i glumljeno ludilo."},
  {q:"Koliko prostora u eseju daješ usporedbi s drugim djelom?",o:["pola eseja","kratko, kao dodatak","ništa, zabranjeno je"],a:1,e:"Fokus ostaje na zadanom djelu."}
 ]};

/* ===== LEKTIRA ZA TEST (21 obvezatno djelo) ===== */
const LEKTIRA = [
 {a:"Sofoklo",t:"Antigona",r:"antika",v:"tragedija",l:"Antigona, Kreont, Ismena, Hemon, Tiresija",k:"Antigona pokapa brata Polinika protiv Kreontove zabrane; sukob božanskog i ljudskog zakona, savjesti i države."},
 {a:"Francesco Petrarca",t:"izbor iz poezije (Kanconijer)",r:"humanizam / renesansa",v:"ljubavna lirika, sonet",l:"Laura (lirski subjekt je voli)",k:"idealizirana, nedostižna ljubav; proturječni osjećaji; uzor petrarkizmu."},
 {a:"William Shakespeare",t:"Hamlet",r:"renesansa",v:"tragedija",l:"Hamlet, Klaudije, Gertruda, Ofelija, Polonije, Laert",k:"osveta za ubijenog oca, oklijevanje, „Biti ili ne biti“."},
 {a:"Marin Držić",t:"Novela od Stanca",r:"renesansa",v:"komedija (farsa)",l:"Stanac, Dživo Pešica",k:"pokladna šala dubrovačkih mladića sa starim seljakom."},
 {a:"Ivan Gundulić",t:"Dubravka",r:"barok",v:"pastirska (alegorijska) drama",l:"Dubravka, Miljenko, Grdan",k:"alegorija slobode Dubrovnika; bogataš Grdan ne može kupiti Dubravku; himna slobodi."},
 {a:"Pedro Calderón de la Barca",t:"Život je san",r:"barok",v:"drama",l:"Segismundo, kralj Basilio, Rosaura",k:"princ zatočen zbog proročanstva; život kao san, slobodna volja nasuprot sudbini."},
 {a:"Johann Wolfgang Goethe",t:"Patnje mladog Werthera",r:"predromantizam (Sturm und Drang)",v:"roman u pismima",l:"Werther, Lotte, Albert",k:"nesretna ljubav prema zaručenoj Lotte završava Wertherovim samoubojstvom; osjećaj iznad razuma."},
 {a:"Ivan Mažuranić",t:"Smrt Smail-age Čengića",r:"romantizam (ilirizam)",v:"ep (spjev) u pet pjevanja",l:"Smail-aga, Novica, Durak, Crnogorci",k:"okrutni aga strada od crnogorske čete; tiranija i kazna, borba za slobodu."},
 {a:"August Šenoa",t:"Prijan Lovro",r:"predrealizam / realizam",v:"pripovijest",l:"Lovro, pripovjedač (prijatelj)",k:"nadareni slikar propada zbog siromaštva i nesretnih okolnosti; sudbina umjetnika."},
 {a:"Fjodor M. Dostojevski",t:"Zločin i kazna",r:"realizam",v:"psihološki roman",l:"Raskoljnikov, Sonja, Porfirij, Svidrigajlov",k:"ubojstvo lihvarke, savjest, iskupljenje kroz ljubav."},
 {a:"Vjenceslav Novak",t:"Posljednji Stipančići",r:"realizam",v:"roman",l:"Ante Stipančić, Valerija, Lucija, Juraj",k:"propast senjske patricijske obitelji; despotski otac, nesretna Lucija, razmaženi Juraj."},
 {a:"Silvije Strahimir Kranjčević",t:"izbor iz poezije",r:"realizam (prijelaz prema moderni)",v:"misaona, domoljubna i socijalna lirika",l:"lirski subjekt",k:"pjesme poput Mojsije, Moj dom, Iseljenik, Eli! Eli! lama azavtani?!: bunt, domovina, nepravda."},
 {a:"Charles Baudelaire",t:"izbor iz poezije (Cvjetovi zla)",r:"simbolizam / moderna",v:"lirika",l:"lirski subjekt",k:"Albatros, Suglasja, Strvina: pjesnik kao ukleti, sinestezija, ljepota zla."},
 {a:"Antun Gustav Matoš",t:"Camao, Cvijet sa raskršća, Kip domovine leta 188*",r:"moderna",v:"novele",l:"Solus, Izabela, Kamenski",k:"idealna ljubav, umjetnik lutalica, ponižena domovina."},
 {a:"Vladimir Nazor",t:"izbor iz poezije",r:"moderna",v:"lirika",l:"lirski subjekt",k:"vitalizam i optimizam, mediteranski motivi (Cvrčak, Maslina, Galeb), slavenski i hrvatski mitovi."},
 {a:"Franz Kafka",t:"Preobražaj",r:"modernizam (ekspresionizam)",v:"pripovijetka / novela",l:"Gregor Samsa, sestra Grete, roditelji",k:"Gregor se probudi pretvoren u kukca; otuđenje, obitelj ga odbacuje."},
 {a:"Antun Branko Šimić",t:"izbor iz poezije",r:"ekspresionizam",v:"lirika",l:"lirski subjekt",k:"Pjesnici, Opomena, Smrt i ja; slobodni stih bez interpunkcije."},
 {a:"Tin Ujević",t:"izbor iz poezije",r:"moderna / avangarda",v:"lirika",l:"lirski subjekt",k:"Lelek sebra, Kolajna: Svakidašnja jadikovka, Notturno, Pobratimstvo lica u svemiru; samoća i kozmičko zajedništvo."},
 {a:"Miroslav Krleža",t:"Gospoda Glembajevi",r:"međuratna književnost",v:"drama",l:"Leone, Ignjat Glembay, barunica Castelli, sestra Angelika",k:"moralni raspad bogate zagrebačke obitelji; Leone na kraju ubija barunicu."},
 {a:"Albert Camus",t:"Stranac",r:"egzistencijalizam",v:"roman",l:"Meursault, Marie, Raymond",k:"ravnodušni Meursault ubija Arapina i osuđen je; apsurd."},
 {a:"Ranko Marinković",t:"Kiklop",r:"modernizam (roman struje svijesti)",v:"roman",l:"Melkior Tresić, Maestro, Ugo, Viviana, Enka",k:"Zagreb uoči 2. svjetskog rata; strah od rata (Kiklopa) i raspad ličnosti."}
];

/* ===== JEZIK ZA TEST ===== */
const JEZIK = [
 {q:"Koji je oblik pravilan?",o:["zadatci","zadaci"],a:0,e:"Prema Hrvatskom pravopisu IHJJ (prema kojem su pisani ispiti) piše se zadatci."},
 {q:"Pravilno je:",o:["noćni","nočni"],a:0,e:"noć → noćni (ć)."},
 {q:"Pravilno je:",o:["mlađi","mlaći","mladji"],a:0,e:"mlad → mlađi (jotacija)."},
 {q:"Pravilno je:",o:["djeca","dijeca"],a:0,e:"dijete, ali djeca (kratki slog → je)."},
 {q:"Pravilno je:",o:["pjesma","pijesma"],a:0,e:"pjesma (kratki slog)."},
 {q:"Pravilno je:",o:["lijep, ljepota","ljep, lijepota"],a:0,e:"lijep (dugi slog), ljepota (kratki)."},
 {q:"Pravilno je:",o:["Ja bih došla.","Ja bi došla."],a:0,e:"1. lice jednine: bih."},
 {q:"Pravilno je:",o:["Oni bi došli.","Oni bih došli."],a:0,e:"3. lice množine: bi."},
 {q:"Gdje je zarez pravilno postavljen?",o:["Mislim, da je u pravu.","Mislim da je u pravu."],a:1,e:"Ispred „da“ u izričnoj rečenici nema zareza."},
 {q:"Gdje je zarez pravilno postavljen?",o:["Kad dođeš nazovi me.","Kad dođeš, nazovi me."],a:1,e:"Zavisna rečenica ispred glavne odvaja se zarezom."},
 {q:"Gdje je zarez pravilno postavljen?",o:["Nazovi me kad dođeš.","Nazovi me, kad dođeš."],a:0,e:"Zavisna rečenica iza glavne obično se ne odvaja zarezom."},
 {q:"Pravilno je:",o:["Pišem s olovkom.","Pišem olovkom."],a:1,e:"Instrumental sredstva je bez prijedloga s."},
 {q:"Pravilno je:",o:["Idem s prijateljicom.","Idem prijateljicom."],a:0,e:"Instrumental društva je s prijedlogom s."},
 {q:"Pravilno je:",o:["sa sestrom","s sestrom"],a:0,e:"Ispred riječi koje počinju sa s, z, š, ž piše se sa."},
 {q:"Pravilno je:",o:["Idem u Zagreb.","Idem u Zagrebu."],a:0,e:"Smjer (kamo?) → akuzativ."},
 {q:"Pravilno je:",o:["Ivan voli svoju sestru.","Ivan voli njegovu sestru."],a:0,e:"Kad se odnosi na subjekt, koristi se povratno-posvojna zamjenica svoj."},
 {q:"Pravilno je:",o:["neću","ne ću"],a:0,e:"Prema IHJJ pravopisu piše se neću."},
 {q:"Pravilno je:",o:["također","takođe","tako đer"],a:0,e:"također."},
 {q:"„Zašto si došla?“ ili „Za što ti treba novac?“ – što je točno?",o:["obje su rečenice točne","obje su netočne"],a:0,e:"zašto = iz kojeg razloga; za što = za koju stvar."},
 {q:"Pravilno je:",o:["dvije djevojke","dva djevojke","dvije djevojaka"],a:0,e:"dvije + ženski rod, dvojina na -e."},
 {q:"Pravilno veliko slovo:",o:["Republika Hrvatska","republika Hrvatska","Republika hrvatska"],a:0,e:"Službeni naziv države: obje riječi velikim."},
 {q:"Pravilno veliko slovo:",o:["Hrvatsko zagorje","Hrvatsko Zagorje"],a:0,e:"U imenima regija samo prva riječ velikim (osim imena)."},
 {q:"Pravilno veliko slovo:",o:["Sveučilište u Zagrebu","sveučilište u Zagrebu","Sveučilište U Zagrebu"],a:0,e:"Ime ustanove: prva riječ velikim."},
 {q:"Koja je riječ prilog u rečenici „On brzo trči.“?",o:["on","brzo","trči"],a:1,e:"brzo odgovara na pitanje kako → prilog."},
 {q:"„Kad je pala kiša, ostali smo kod kuće.“ je…",o:["zavisnosložena vremenska rečenica","nezavisnosložena rečenica","jednostavna rečenica"],a:0,e:"Zavisna surečenica odgovara na pitanje kada."},
 {q:"„Učila je, ali nije prošla.“ je…",o:["suprotna nezavisnosložena rečenica","uzročna rečenica","namjerna rečenica"],a:0,e:"Veznik ali → suprotna."},
 {q:"„Pročitavši knjigu“ je…",o:["glagolski prilog prošli","glagolski prilog sadašnji","glagolski pridjev trpni"],a:0,e:"Nastavak -vši."},
 {q:"„Čitajući knjigu“ je…",o:["glagolski prilog sadašnji","glagolski prilog prošli","infinitiv"],a:0,e:"Nastavak -ći."},
 {q:"Koja je glasovna promjena u junak → junače?",o:["palatalizacija","sibilarizacija","jotacija"],a:0,e:"k → č ispred e (vokativ)."},
 {q:"Koja je glasovna promjena u majka → majci?",o:["sibilarizacija","palatalizacija","jednačenje po zvučnosti"],a:0,e:"k → c ispred i."},
 {q:"Koja je glasovna promjena u vrabac → vrapca?",o:["jednačenje po zvučnosti","sibilarizacija","jotacija"],a:0,e:"b → p ispred bezvučnog c (uz nepostojano a)."},
 {q:"Riječ „kosa“ (na glavi i alat) je…",o:["homonim","sinonim","antonim"],a:0,e:"Isti oblik, različito značenje."},
 {q:"„Lijep“ i „ružan“ su…",o:["antonimi","sinonimi","homonimi"],a:0,e:"Suprotnog značenja."},
 {q:"Zakoni, molbe i rješenja pripadaju…",o:["administrativnom stilu","razgovornom stilu","književnoumjetničkom stilu"],a:0,e:"Administrativno-poslovni stil."},
 {q:"Novinski članak pripada…",o:["publicističkom stilu","znanstvenom stilu","administrativnom stilu"],a:0,e:"Publicistički (novinarski) stil."},
 {q:"Pravilno je:",o:["Budem li imala vremena, doći ću.","Biti ću imala vremena, doći ću."],a:0,e:"Futur II: budem + glagolski pridjev radni."},
 {q:"Pravilno je:",o:["bit ću","biti ću"],a:0,e:"Kad infinitiv na -ti stoji ispred ću, otpada -i: bit ću."},
 {q:"Pravilno je:",o:["pomozi","pomogni"],a:0,e:"Imperativ od pomoći: pomozi."},
 {q:"Pravilno je:",o:["Tko je to rekao?","Ko je to rekao?"],a:0,e:"U standardnom jeziku: tko."},
 {q:"Pravilno je:",o:["uopće","u opće"],a:0,e:"Piše se zajedno: uopće."}
];

/* ===== PLAN: jedinice za termine Hrvatskog u planeru ===== */
const UNITS = [
 {t:"Osnove: rodovi, vrste i pripovjedač", go:["mod",{id:"t1"}], keys:["L:t1","Q:t1"]},
 {t:"Osnove: stilska sredstva", go:["mod",{id:"t2"}], keys:["L:t2","Q:t2"]},
 {t:"Osnove: razdoblja i pravci", go:["mod",{id:"t3"}], keys:["L:t3","Q:t3"]},
 {t:"Kako napisati esej za 5", go:["mod",{id:"e1"}], keys:["L:e1","Q:e1"]},
 {t:"Hamlet: lekcija, mapa likova, citati, kviz", go:["mod",{id:"hamlet"}], keys:["L:hamlet","Q:hamlet"]},
 {t:"Hamlet: teza i odlomak", go:["mod",{id:"hamlet"}], keys:["T:hamlet","P:hamlet"]},
 {t:"Hamlet: cijeli esej (na papiru, slikaj)", go:["mod",{id:"hamlet"}], keys:["E:hamlet"]},
 {t:"Novela od Stanca: lekcija i kviz", go:["mod",{id:"stanac"}], keys:["L:stanac","Q:stanac"]},
 {t:"Novela od Stanca: teza, odlomak, esej", go:["mod",{id:"stanac"}], keys:["T:stanac","P:stanac","E:stanac"]},
 {t:"Zločin i kazna: lekcija, mapa, kviz", go:["mod",{id:"zik"}], keys:["L:zik","Q:zik"]},
 {t:"Zločin i kazna: teza i odlomak", go:["mod",{id:"zik"}], keys:["T:zik","P:zik"]},
 {t:"Zločin i kazna: cijeli esej", go:["mod",{id:"zik"}], keys:["E:zik"]},
 {t:"Stranac: lekcija i kviz", go:["mod",{id:"stranac"}], keys:["L:stranac","Q:stranac"]},
 {t:"Stranac: teza, odlomak, esej", go:["mod",{id:"stranac"}], keys:["T:stranac","P:stranac","E:stranac"]},
 {t:"Matoš: lekcija i kviz", go:["mod",{id:"matos"}], keys:["L:matos","Q:matos"]},
 {t:"Matoš: teza, odlomak, esej", go:["mod",{id:"matos"}], keys:["T:matos","P:matos","E:matos"]},
 {t:"Šimić: lekcija i kviz", go:["mod",{id:"simic"}], keys:["L:simic","Q:simic"]},
 {t:"Šimić: teza, odlomak, esej", go:["mod",{id:"simic"}], keys:["T:simic","P:simic","E:simic"]},
 {t:"Veze među djelima + Pronađi greške u eseju", go:["mod",{id:"veze"}], keys:["L:veze","Q:veze","X:greske"]},
 {t:"Velika probna matura, 1. dan: test (100 min) + provjera ključa", go:["velika"], keys:["X:velika"]},
 {t:"Sažetak na vrijeme (80 min) + čitanje s razumijevanjem", go:["sazetak"], keys:["X:sazetak","X:citanje"]},
 {t:"Probni esej: 160 min na papiru, slikaj i predaj", go:["probna"], keys:["PROBNA"]},
 {t:"Test: lektira kartice, jezik, promašena pitanja", go:["lektira"], keys:["X:lektira","X:jezik"]},
 {t:"Bilježnica grešaka i fraze za esej (bez novog gradiva)", go:["biljeznica"], keys:["X:biljeznica"]}
];
const RANKS = [[0,"Početnica 🌱"],[150,"Čitateljica 📖"],[400,"Poznavateljica lektire 🔍"],[800,"Analitičarka 🧠"],[1300,"Esejistica ✒️"],[1900,"Spremna za 5 🏆"]];

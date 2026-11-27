/* ===== Lekcije: Hrvatski jezik i Psihologija (nastavak) ===== */
(function(){
const C=['#FFD166','#06D6A0','#EF476F','#118AB2','#FFD166','#06D6A0','#EF476F','#118AB2'];
function L(id,s,t,sl,quiz){ LEKCIJE.push({id:id,s:s,t:t,min:30,slides:sl.map((x,i)=>({c:C[i%C.length],h:x[0],b:x[1],cap:x[2]})),quiz:quiz.map(q=>({q:q[0],o:q[1],a:q[2],e:q[3]}))}); }

/* ---------------- HRVATSKI ---------------- */
L('hrv1','hj','Školski esej i sažetak',[
['Školski esej',['interpretacijski esej','najmanje 440 riječi','uvod, razrada, zaključak','30 bodova'],['Na maturi se piše interpretacijski školski esej. Zadatak sadrži polazno pitanje ili tvrdnju, ulomak iz obvezatnog djela i smjernice za pisanje. Esej traje 160 minuta i nosi 30 bodova.','Treba napisati najmanje 440 riječi, a esej s manje od 396 riječi se ne boduje.','U uvodu predstavi autora i djelo te iznesi središnju tvrdnju kojom odgovaraš na pitanje. U razradi tvrdnju argumentiraš analizom ulomka i poznavanjem cijelog djela te je povezuješ s razdobljem. Zaključak sažeto ističe najvažnije.','Bodovanje: pet sastavnica po najviše 3 boda (središnja tvrdnja, argumentacija, povezanost teksta, rječnik, pravopis i gramatika), a zbroj se udvostručuje.']],
['Kako pristupiti zadatku',['pročitaj temu 2 puta','napravi plan','odgovori na temu'],['Prvo dvaput pročitaj zadatak i podcrtaj ključne riječi. Esej mora odgovarati upravo na zadanu temu.','Napravi kratki plan: teza, tri argumenta, primjeri iz djela, zaključak.','Pazi na jezik: pravopis, jasne rečenice i povezivanje odlomaka.','Ostavi vrijeme da tekst pročitaš i ispraviš pogreške.']],
['Korisni izrazi',['Na prvi pogled…','S jedne strane…, s druge strane…','Može se zaključiti da…'],['Povezuj misli izrazima poput: prije svega, osim toga, naprotiv, dakle, stoga, na kraju.','Uvodi primjere izrazima: primjerice, kao što je vidljivo u…, to potvrđuje prizor u kojem…','Izbjegavaj kolokvijalne izraze i ponavljanje iste riječi.']],
['Sažetak',['kratko i svojim riječima','glavne misli','bez osobnog mišljenja'],['Sažetak je kratak i jasan prikaz glavnih misli teksta vlastitim riječima. Na maturi piše se 200 do 250 riječi na temelju neknjiževnog teksta od oko 600 do 800 riječi, a traje 80 minuta i nosi 18 bodova.','Ne prepisuješ rečenice, ne dodaješ osobno mišljenje i ne navodiš primjere ni nebitne pojedinosti.','Postupak: pročitaj tekst, podcrtaj ključne misli, spoji ih u cjelovite rečenice i provjeri duljinu.']],
['Čitanje s razumijevanjem',['glavna ideja','argumenti','pojmovi iz konteksta'],['U zadacima razumijevanja traži glavnu ideju, argumente i veze među dijelovima teksta.','Značenje nepoznatih riječi zaključuj iz konteksta.','Kod zadataka višestrukog izbora precrtaj odgovore koji nisu u tekstu.']]
],[
['Koliko riječi najmanje mora imati esej na maturi?',['200','300','440','600'],2,'Najmanje 440 riječi.'],
['Sažetak smije sadržavati:',['osobno mišljenje','glavne misli svojim riječima','prepisane rečenice','sve primjere'],1,'Sažetak je kratak prikaz glavnih misli.'],
['Esej na maturi piše se o:',['bilo kojoj knjizi','djelu s popisa obveznih djela','vlastitom životu','vijestima'],1,'Ispitna djela određuje katalog.'],
['Prvi korak u pristupu eseju je:',['pisanje zaključka','čitanje i razumijevanje teme','prepisivanje','prebrojavanje riječi'],1,'Najprije razumij temu.'],
['Zaključak eseja:',['donosi novu temu','sažima i potvrđuje tezu','je nepotreban','sadrži samo citate'],1,'Zaključak zaokružuje esej.']
]);

L('hrv2','hj','Teorija književnosti: lirika, epika, drama',[
['Književni rodovi',['lirika','epika','drama'],['Književna djela dijelimo na tri roda: liriku, epiku i dramu.','Lirika izražava osjećaje i misli lirskog subjekta, epika pripovijeda o događajima, a drama se izvodi na pozornici kroz dijalog i radnju.','Postoje i književne vrste unutar svakog roda, na primjer pjesma, roman i komedija.']],
['Lirika',['lirski subjekt','stih i strofa','ritam i rima','motivi i tema'],['Lirsku pjesmu čine lirski subjekt, motivi, tema i raspoloženje. Pjesma je podijeljena na stihove i strofe.','Rima je glasovno podudaranje na kraju stihova, a ritam je pravilno izmjenjivanje naglašenih i nenaglašenih slogova.','Vrste lirike: ljubavna, domoljubna, misaona, pejzažna, socijalna.','Oblici: sonet, oda, elegija, balada i druge.']],
['Stilske figure',['metafora','usporedba','personifikacija','epitet','hiperbola'],['Metafora je prenošenje značenja bez veznika kao, a usporedba izravno uspoređuje s veznikom.','Personifikacija pridaje ljudska svojstva neživom, epitet je ukrasni pridjev, a hiperbola je pretjerivanje.','Na ispitu se traži prepoznati figuru i objasniti njezinu ulogu u pjesmi.']],
['Epika',['pripovjedač','fabula i sižej','likovi','vrijeme i mjesto'],['U epskom djelu pripovjedač prenosi radnju, a likovi su nositelji događaja.','Fabula je kronološki slijed događaja, a sižej je način na koji je radnja ispripovijedana.','Epske vrste: pripovijetka, novela, roman, ep, basna, bajka. Pripovjedač može biti u prvom ili trećem licu.']],
['Drama',['dijalog i monolog','didaskalije','čin, prizor, scena','tragedija, komedija'],['U drami likovi razgovaraju dijalogom, a govor jednog lika je monolog.','Didaskalije su autorove upute o izgledu pozornice i ponašanju likova.','Dramska radnja ima uvod, zaplet, vrhunac, preokret i rasplet.','Vrste: tragedija, komedija i drama.']]
],[
['Koji su književni rodovi?',['lirika, epika, drama','roman, ep, novela','sonet, oda, elegija','proza, poezija'],0,'Tri roda.'],
['Metafora je:',['usporedba s kao','prenošenje značenja bez veznika','pretjerivanje','ponavljanje glasova'],1,'Metafora je skraćena usporedba.'],
['Didaskalije su:',['dijelovi dijaloga','upute autora za izvedbu','stihovi','naslovi'],1,'Piše ih autor.'],
['Fabula je:',['način pripovijedanja','kronološki slijed događaja','lik','mjesto'],1,'Sižej je način pripovijedanja.'],
['Ritam je:',['rima','izmjena naglašenih i nenaglašenih slogova','strofa','ton'],1,'Pravilnost u izmjeni slogova.']
]);

L('hrv3','hj','Povijest književnosti: pregled razdoblja',[
['Antika i srednji vijek',['Homer: Ilijada, Odiseja','Sofoklo: Antigona','srednji vijek: crkvena književnost'],['Antička književnost temelj je europske kulture. Homerovi epovi su Ilijada i Odiseja, a tragičar Sofoklo napisao je Antigonu.','Srednjovjekovna književnost većinom je vjerska i pisana latinskim ili staroslavenskim jezikom.','Hrvatski srednji vijek donosi glagoljaške spomenike, od kojih je najpoznatija Bašćanska ploča.']],
['Renesansa',['humanizam, čovjek u središtu','Petrarca, sonet','Marulić: Judita','Držić: Dundo Maroje'],['Renesansa i humanizam stavljaju čovjeka u središte i obnavljaju antičke ideale.','Petrarca je razvio sonet. Hrvatska renesansa: Marko Marulić (Judita, prvi ep na hrvatskom jeziku), Marin Držić (komedija Dundo Maroje) i Petar Hektorović.','Dubrovnik i Split su središta književnosti.']],
['Barok, klasicizam, prosvjetiteljstvo',['Gundulić: Osman','racionalizam','Molière, Voltaire'],['Barok donosi kontraste i dramatičnost. Ivan Gundulić napisao je ep Osman.','Klasicizam traži red, mjeru i razum, a prosvjetiteljstvo vjeruje u razum i obrazovanje.','Poznati autori: Molière (klasicizam) i Voltaire (prosvjetiteljstvo).']],
['Romantizam i realizam',['ilirizam: Gaj, Mažuranić','Šenoa: Zlatarovo zlato','Kovačić, Kumičić'],['Romantizam ističe osjećaje, narod i slobodu. U Hrvatskoj je povezan s ilirskim pokretom, a Ivan Mažuranić napisao je Smrt Smail-age Čengića.','Realizam vjerno prikazuje društvo. August Šenoa pisao je povijesne romane i pripovijetke, među njima Zlatarovo zlato.','Naturalizam naglašava utjecaj nasljeđa i okoline.']],
['Moderna i 20. stoljeće',['Matoš','Krleža','avangarda, ekspresionizam'],['Hrvatska moderna (oko 1892. do 1914.) okrenuta je umjetnosti radi umjetnosti. Središnja ličnost je Antun Gustav Matoš.','Miroslav Krleža najvažniji je hrvatski pisac 20. stoljeća (Gospoda Glembajevi, Balade Petrice Kerempuha).','Razdoblja se uče po obilježjima, autorima i djelima. Za ispit pogledaj popis obveznih djela u katalogu.']]
],[
['Prvi hrvatski ep na narodnom jeziku:',['Osman','Judita','Smrt Smail-age Čengića','Zlatarovo zlato'],1,'Marulićeva Judita.'],
['Autor djela Dundo Maroje je:',['Gundulić','Marulić','Držić','Šenoa'],2,'Marin Držić.'],
['Antun Gustav Matoš pripada:',['renesansi','baroku','hrvatskoj modernoj','realizmu'],2,'Hrvatska moderna.'],
['Ivan Gundulić napisao je:',['Juditu','Osman','Ilijadu','Antigonu'],1,'Barokni ep.'],
['Krležino djelo je:',['Gospoda Glembajevi','Judita','Osman','Zlatarovo zlato'],0,'Drama Gospoda Glembajevi.']
]);

L('hrv4','hj','Jezik i pravopis',[
['Glasovi i naglasak',['samoglasnici, suglasnici','zvučni i bezvučni','jotacija, sibilarizacija','nepostojano a'],['U hrvatskom jeziku glasove dijelimo na samoglasnike i suglasnike, a suglasnike na zvučne i bezvučne.','Glasovne promjene su, među ostalima, jednačenje po zvučnosti (sudbina, ali svadba), nepostojano a, sibilarizacija i jotacija.','Naglasak dijelimo na kratkosilazni, dugosilazni, kratkouzlazni i dugouzlazni.']],
['Veliko i malo početno slovo',['imena, zemljopisna imena','blagdani','ustanove'],['Velikim slovom pišemo vlastita imena, imena država i gradova te prve riječi u rečenici.','Kod višečlanih imena ustanova pravila su različita pa ih provjeri u pravopisu.','Imena stanovnika pišu se velikim slovom (Splićanin, Hrvat), a nazivi jezika malim (hrvatski, engleski).']],
['Pisanje jata i č/ć',['ije, je, e, i','č i ć','đ i dž','ne uz glagole odvojeno'],['Jat se u hrvatskom piše kao ije u dugim slogovima (lijep, vrijeme), a kao je u kratkim (pjesma, mjesto). Provjeri tako da riječ promijeniš (lijep, lipo).','Č i ć razlikuju se po glasu: č je tvrđi, ć mekši (mačka, kuća). Pravopis se uči kroz primjere.','Niječnu česticu ne uz glagole pišemo odvojeno (ne znam, ne mogu), a zajedno uz glagole biti i htjeti te u oblicima nemoj i nemam: nisam, neću, nemoj.']],
['Vrste riječi i rečenica',['imenica, pridjev, glagol','subjekt i predikat','zavisne rečenice'],['Deset vrsta riječi: imenice, pridjevi, zamjenice, brojevi, glagoli, prilozi, prijedlozi, veznici, usklici i čestice.','Rečenični članovi: predikat, subjekt, objekt, priložne oznake i atribut.','Zavisnosložene rečenice dijelimo na: subjektne, objektne, atributne, mjesne, vremenske, uzročne, posljedične, namjerne, pogodbene i dopusne.']],
['Interpunkcija i stilovi',['zarez','točka sa zarezom','funkcionalni stilovi'],['Zarez razdvaja nabrajanje, apoziciju i zavisne rečenice u nekim slučajevima. Ispred veznika a, ali, nego, već i no zarez pišemo.','Funkcionalni stilovi su znanstveni, administrativni, publicistički, književnoumjetnički i razgovorni.','Za ispit je važno prepoznati stil prema obilježjima: rječnik, rečenična struktura i svrha.']]
],[
['Jat u riječi "vrijeme" je:',['je','ije','e','i'],1,'Dugi slog: ije.'],
['Pišemo:',['ne znam','neznam','ne-znam','ne_znam'],0,'Ne uz glagole odvojeno.'],
['Koji je glas zvučni?',['p','t','b','k'],2,'B je zvučni parnjak glasa p.'],
['Koliko vrsta riječi ima hrvatski jezik?',['7','8','10','12'],2,'Deset vrsta riječi.'],
['Znanstveni stil obilježava:',['razgovorni izrazi','stručni nazivi i objektivnost','stihovi','dijalekt'],1,'Objektivnost i terminologija.']
]);

/* ---------------- PSIHOLOGIJA ---------------- */
L('psi2','psi','Emocije, motivacija i stres',[
['Emocije',['osjećaj, tjelesna reakcija, ponašanje','osnovne: radost, tuga, strah, ljutnja','teorije emocija'],['Emocija je složeno stanje koje uključuje subjektivni doživljaj, tjelesne promjene i izražavanje.','Osnovne emocije, kao radost, tuga, strah i ljutnja, prepoznaju se kroz kulture.','Teorije: James–Lange (tjelesna promjena prethodi emociji), Cannon–Bard (istodobno) i Schachter–Singer (tjelesno uzbuđenje i kognitivna procjena).','Emocionalna inteligencija je sposobnost prepoznavanja, razumijevanja i upravljanja emocijama.']],
['Motivacija',['intrinzična i ekstrinzična','Maslowljeva hijerarhija','motiv za postignućem'],['Motivacija je skup procesa koji pokreću, usmjeravaju i održavaju ponašanje.','Intrinzična motivacija dolazi iznutra (zanima me), a ekstrinzična izvana (nagrada, ocjena).','Maslowljeva hijerarhija: fiziološke potrebe, sigurnost, pripadanje, poštovanje i samoostvarenje.']],
['Frustracija i obrambeni mehanizmi',['frustracija','agresija','potiskivanje, racionalizacija'],['Frustracija nastaje kad je zapriječeno postizanje cilja, a može dovesti do agresije.','Obrambeni mehanizmi štite od neugodnih osjećaja: potiskivanje, poricanje, racionalizacija, projekcija i regresija.']],
['Stres',['stresor','opći adaptacijski sindrom','suočavanje'],['Stres je reakcija organizma na zahtjeve koje procjenjujemo kao opterećujuće. Uzročnik je stresor.','Hans Selye opisao je opći adaptacijski sindrom u tri faze: alarm, otpor i iscrpljenost.','Strategije suočavanja usmjerene su na problem ili na emocije. Psihološka otpornost pomaže u oporavku.']],
['Inteligencija',['Spearman: g-faktor','Gardner: višestruke','IQ']
,['Inteligencija je sposobnost učenja, razumijevanja i prilagodbe.','Spearman je govorio o općem faktoru inteligencije (g), a Gardner o višestrukim inteligencijama.','Kvocijent inteligencije (IQ) dobiva se testovima, a prosjek je 100.']]
],[
['Tri faze općeg adaptacijskog sindroma su:',['alarm, otpor, iscrpljenost','strah, bijes, tuga','potiskivanje, poricanje, regresija','akcija, reakcija, pasivnost'],0,'Selye.'],
['Najviša razina u Maslowljevoj hijerarhiji je:',['sigurnost','pripadanje','samoostvarenje','fiziološke potrebe'],2,'Samoostvarenje.'],
['Intrinzična motivacija dolazi:',['iz nagrade','iznutra','iz kazne','od drugih'],1,'Iz zanimanja i zadovoljstva.'],
['Autor opće teorije inteligencije g-faktora je:',['Gardner','Spearman','Piaget','Freud'],1,'Spearman.'],
['Obrambeni mehanizam je:',['racionalizacija','intrinzična motivacija','stresor','IQ'],0,'Racionalizacija je obrambeni mehanizam.']
]);

L('psi3','psi','Razvoj, mentalno zdravlje i poremećaji',[
['Čimbenici razvoja',['nasljeđe','okolina','zrenje i učenje'],['Na razvoj utječu nasljeđe, okolina, zrenje i učenje, a ti čimbenici djeluju zajedno.','Razvoj dijelimo na prenatalni, djetinjstvo, adolescenciju, odraslu dob i starost.']],
['Piaget',['senzomotoričko','predoperacijsko','konkretne operacije','formalne operacije'],['Piaget je opisao četiri stadija kognitivnog razvoja: senzomotoričko, predoperacijsko, stadij konkretnih i stadij formalnih operacija.','Ključni pojmovi su shema, asimilacija i akomodacija te trajnost objekta u prvom stadiju.','Vygotski ističe ulogu društvenog okruženja i zonu proksimalnog razvoja.']],
['Erikson i privrženost',['psihosocijalni stadiji','privrženost (Bowlby, Ainsworth)','roditeljski stilovi'],['Erikson je opisao osam psihosocijalnih stadija, u svakome je razvojna kriza, na primjer povjerenje naspram nepovjerenja.','Privrženost je emocionalna veza djeteta s osobom koja skrbi. Ainsworth je opisala sigurnu i nesigurne privrženosti.','Roditeljski stilovi: autoritativni, autoritarni, popustljivi i zanemarujući.']],
['Mentalno zdravlje',['dobrobit','čimbenici zaštite','briga o sebi'],['Mentalno zdravlje je stanje dobrobiti u kojem osoba ostvaruje svoje sposobnosti, nosi se sa životnim stresom i doprinosi zajednici.','Zaštitni čimbenici su podrška, dobri odnosi, spavanje, kretanje i traženje pomoći.']],
['Psihički poremećaji',['anksiozni','poremećaji raspoloženja','shizofrenija','liječenje'],['Psihički poremećaj uključuje značajne promjene mišljenja, osjećanja i ponašanja koje narušavaju funkcioniranje.','Vrste: anksiozni poremećaji, poremećaji raspoloženja (depresija, bipolarni), shizofrenija i poremećaji ličnosti.','Liječe se psihoterapijom, lijekovima ili kombinacijom. Ako sumnjaš da netko treba pomoć, potrebno je javiti se stručnjaku.']]
],[
['Koliko ima Piagetovih stadija?',['2','3','4','5'],2,'Četiri.'],
['Asimilacija i akomodacija su pojmovi iz teorije:',['Eriksona','Piageta','Freuda','Maslowa'],1,'Piaget.'],
['Eriksonovi stadiji su:',['kognitivni','psihosocijalni','moralni','tjelesni'],1,'Psihosocijalni.'],
['Autoritativni roditeljski stil je:',['strog bez topline','topao uz jasna pravila','bez pravila','zanemarujući'],1,'Toplina i granice.'],
['Poremećaj raspoloženja je:',['depresija','fobija','shizofrenija','panika'],0,'Depresija.']
]);

L('psi4','psi','Socijalna psihologija',[
['Socijalna percepcija i atribucija',['prvi dojam','neverbalna komunikacija','atribucija'],['Socijalna percepcija je način na koji doživljavamo druge ljude. Prvi dojam oblikuje se vrlo brzo.','Neverbalna komunikacija uključuje izraz lica, pogled, geste i držanje tijela.','Atribucija je pripisivanje uzroka ponašanju. Temeljna pogreška atribucije je sklonost objašnjavanju tuđeg ponašanja osobinama, a ne situacijom.']],
['Stereotipi i predrasude',['stereotip','predrasuda','diskriminacija'],['Stereotip je pojednostavljeno uvjerenje o skupini, predrasuda je (obično negativan) stav, a diskriminacija je ponašanje.','Samoispunjavajuće proročanstvo događa se kad očekivanja utječu na ponašanje tako da se ispune.','Stereotipi se smanjuju kontaktom, obrazovanjem i empatijom.']],
['Stavovi i uvjeravanje',['komponente stava','kognitivna disonanca','persuazija'],['Stav ima kognitivnu, emocionalnu i ponašajnu komponentu.','Kognitivna disonanca je neugodno stanje zbog nesklada među vjerovanjima ili ponašanjem. Autor teorije je Festinger.','Persuazija je uvjeravanje, a na nju utječu izvor, poruka i primatelj.']],
['Socijalni utjecaj',['konformizam: Asch','poslušnost: Milgram','Stanford: Zimbardo'],['Asch je istraživao konformizam: sudionici su se prilagođavali pogrešnom mišljenju grupe.','Milgram je istraživao poslušnost autoritetu, a Zimbardo u Stanfordskom zatvorskom pokusu pokazao je snagu uloga.','Efekt promatrača: što je više svjedoka, manja je vjerojatnost da će netko pomoći.']],
['Grupe i vodstvo',['socijalna facilitacija','socijalno linjenje','stilovi vodstva'],['Prisutnost drugih može poboljšati izvedbu jednostavnih zadataka (socijalna facilitacija).','Socijalno linjenje znači da pojedinci u grupi ulažu manje truda.','Stilovi vodstva: autoritarni, demokratski i laissez-faire.']]
],[
['Tko je proveo pokuse o poslušnosti autoritetu?',['Asch','Milgram','Festinger','Piaget'],1,'Milgram.'],
['Kognitivna disonanca je:',['nesklad vjerovanja i ponašanja','vrsta pamćenja','obrambeni mehanizam','stil vodstva'],0,'Festingerova teorija.'],
['Stereotip je:',['ponašanje','pojednostavljeno uvjerenje o skupini','stav prema sebi','emocija'],1,'Kognitivna komponenta.'],
['Socijalno linjenje znači:',['više truda u grupi','manje truda u grupi','bolji uspjeh','sukob'],1,'Manje truda.'],
['Aschov pokus odnosi se na:',['konformizam','agresiju','pamćenje','učenje'],0,'Konformizam.']
]);
})();

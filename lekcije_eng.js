/* ===== Lekcije: Engleski (B i A razina) ===== */
(function(){
const C=['#FFD166','#06D6A0','#EF476F','#118AB2','#FFD166','#06D6A0','#EF476F','#118AB2'];
function L(id,t,sl,quiz){ LEKCIJE.push({id:id,s:'eng',t:t,min:30,slides:sl.map((x,i)=>({c:C[i%C.length],h:x[0],b:x[1],cap:x[2]})),quiz:quiz.map(q=>({q:q[0],o:q[1],a:q[2],e:q[3]}))}); }

/* ---------- B razina ---------- */
L('engb1','B: Ispit, imenice, zamjenice i pridjevi',[
['Ispit osnovne razine',['60 bodova, 105 minuta','Čitanje 30 b','Pisanje 10 b','Slušanje 20 b'],['Ispit na osnovnoj razini ima 60 bodova i traje 105 minuta. Razina odgovara A2+.','Čitanje nosi 30 bodova, pisanje 10, a slušanje 20.','Pisanje je jedna neformalna poruka od 80 do 100 riječi s tri sadržajne odrednice.','Cilj je naučiti i gradivo i tehniku: čitati upute, odgovoriti na sve odrednice i ništa ne ostaviti prazno.']],
['Množina i nebrojive imenice',['bus → buses, city → cities','man → men, child → children','nebrojive: advice, news, money, homework'],['Množina se obično tvori nastavkom -s, a iza s, x, ch, sh i o nastavkom -es. Suglasnik plus y daje -ies.','Nepravilne množine treba naučiti napamet: men, women, children, feet, teeth, mice, people.','Nebrojive imenice nemaju množinu i uz njih ne stoji a ili an: advice, news, information, money, homework.','Uz brojive koristimo many i a few, uz nebrojive much i a little.']],
['Zamjenice',['I – me – my – mine – myself','who = osobe, which = stvari','some / any'],['Svaka osoba ima pet oblika: subjekt, objekt, posvojni pridjev, posvojnu zamjenicu i povratni oblik. Na primjer: she, her, her, hers, herself.','Odnosne zamjenice: who za osobe, which za stvari, that za oboje, whose za posjed.','Some koristimo u potvrdnim rečenicama, a any u niječnim i upitnim.','Povratnu zamjenicu koristimo kad su subjekt i objekt ista osoba: She hurt herself.']],
['Pridjevi i stupnjevanje',['tall → taller → tallest','beautiful → more → most','good → better → best'],['Kratki pridjevi tvore komparativ nastavkom -er, a superlativ nastavkom -est.','Dugi pridjevi koriste more i most. Nepravilni su good, better, best i bad, worse, worst.','Usporedba jednakosti je as ... as. Dvostruka usporedba: The more you practise, the better you get.','Participi: -ing opisuje što izaziva osjećaj (boring film), a -ed kako se osoba osjeća (I am bored).']],
['Prilozi, članovi, prijedlozi',['often ispred glagola, iza be','a / an / the / –','at, on, in'],['Prilozi učestalosti idu ispred glavnog glagola, ali iza glagola be: She often goes out. He is always late.','Neodređeni član a ili an koristimo za prvi spomen, a određeni the za već spomenuto i jedinstveno. Bez člana su opće množine, jezici, sportovi i obroci.','Prijedlozi vremena: at uz sat, on uz dane i datume, in uz mjesece, godine i dijelove dana.','Prijedlozi mjesta: at za točku, in za unutrašnjost, on za površinu.']]
],[
['Koliko traje ispit osnovne razine engleskoga?',['60 min','90 min','105 min','180 min'],2,'Ispit traje 105 minuta i nosi 60 bodova.'],
['Koji je točan oblik: "I need some ___."',['advices','advice','an advice','advise'],1,'Advice je nebrojiva imenica.'],
['She is ___ than her sister.',['more tall','taller','tallest','most tall'],1,'Kratki pridjev: taller than.'],
['I\'m ___ in the film. It is very interesting.',['interesting','interested','interest','interests'],1,'-ed opisuje osjećaj osobe.'],
['We met ___ Friday ___ 6 p.m.',['in, at','on, at','at, on','on, in'],1,'On uz dan, at uz sat.']
]);

L('engb2','B: Glagolska vremena i modali',[
['Present Simple i Continuous',['She works (navika)','She is working (sada)','stative: know, like, want'],['Present Simple koristimo za navike i činjenice, a Present Continuous za radnju koja se događa sada.','Glagoli stanja, kao know, like, want i need, ne koriste se u continuous obliku.','Niječno i pitanje u Present Simple grade se pomoćnim glagolom do ili does, a nakon njega ide infinitiv bez -s.','Pokazatelji: always, usually, every day, odnosno now, at the moment, today.']],
['Past Simple i Continuous',['worked, went, saw','was working','When the phone rang…'],['Past Simple je dovršena radnja u prošlosti, često uz yesterday, last week ili ago.','Pravilni glagoli dobivaju -ed, a nepravilne treba naučiti: go, went, buy, bought, see, saw.','Past Continuous je radnja koja je trajala u određenom trenutku ili je bila prekinuta drugom: I was watching TV when the phone rang.','U pitanju i niječnoj rečenici koristimo did i infinitiv: Did you see him?']],
['Present Perfect',['have / has + particip','for + razdoblje, since + početak','nikad s yesterday, ago'],['Present Perfect gradimo od have ili has i participa prošlog.','Koristimo ga za radnju koja traje do sada, iskustvo (Have you ever been to London?) i nedavnu radnju s posljedicom.','For ide uz razdoblje (for three years), a since uz početni trenutak (since 2020).','Ako je naveden točan prošli trenutak, koristi se Past Simple: I saw him yesterday.']],
['Budućnost',['will: odluka, predviđanje','be going to: plan','Present Continuous: dogovor'],['Will koristimo za odluku u trenutku govora, obećanje i predviđanje.','Be going to koristimo za plan ili namjeru i za predviđanje na temelju dokaza.','Present Continuous koristimo za dogovorenu radnju u bližoj budućnosti: I am meeting Ana at 5.','U vremenskim rečenicama iza when, if i as soon as ne ide will: I will call you when I arrive.']],
['Modalni glagoli',['can, could','must, mustn\'t','have to / don\'t have to','should'],['Modalni glagoli nemaju -s u 3. licu, a iza njih ide infinitiv bez to.','Must i have to izražavaju obvezu. Mustn\'t znači zabrana, a don\'t have to znači da nije nužno.','Should koristimo za savjet, a can i could za sposobnost, dopuštenje i molbu.','Tipična zamka na ispitu je razlika između mustn\'t i don\'t have to.']]
],[
['I ___ here since 2018.',['live','lived','have lived','am living'],2,'Since traži Present Perfect.'],
['When I arrived, they ___ dinner.',['have','were having','will have','has'],1,'Prekinuta radnja: Past Continuous.'],
['If it rains, we ___ at home.',['stay','stayed','will stay','would stay'],2,'Tip 1: if + Present, will + infinitiv.'],
['You ___ park here. It is forbidden.',['don\'t have to','mustn\'t','needn\'t','should'],1,'Mustn\'t izražava zabranu.'],
['I\'ll call you when I ___.',['will arrive','arrive','arrived','would arrive'],1,'Iza when ne ide will.']
]);

L('engb3','B: Pasiv, neupravni govor, uvjeti i vještine',[
['Pasiv',['be + particip prošli','Cars are made here','The window was broken'],['Pasiv gradimo od glagola be u traženom vremenu i participa prošlog.','Present Simple: Cars are made here. Past Simple: The window was broken.','Izvršitelja radnje uvodimo prijedlogom by: The book was written by Andrić.','Pasiv koristimo kad izvršitelj nije poznat ili nije važan.']],
['Neupravni govor',['vrijeme korak unatrag','am → was, will → would','tomorrow → the next day'],['U neupravnom govoru vrijeme ide korak unatrag: Present Simple postaje Past Simple, will postaje would, can postaje could.','Mijenjaju se i prilozi: now u then, tomorrow u the next day, yesterday u the day before.','Pitanja idu redoslijedom izjavne rečenice: He asked where I lived.','Naredbe: He told me to sit down.']],
['Uvjetne rečenice',['0: if + Present, Present','1: if + Present, will','2: if + Past, would'],['Tip 0 izriče opće istine: If you heat ice, it melts.','Tip 1 izriče stvarnu mogućnost: If it rains, we will stay home.','Tip 2 izriče nestvarno ili malo vjerojatno: If I won the lottery, I would travel. Uz I, he, she, it može biti were.']],
['Pisanje: poruka',['80 do 100 riječi','sve tri odrednice','pozdrav, uvod, dio, kraj'],['Poruka mora imati pozdrav, uvod, glavni dio i završetak s potpisom.','Najvažnije je obraditi sve tri sadržajne odrednice, svaku u jednoj do dvije rečenice s pojedinošću.','Piši neformalno: skraćeni oblici, jednostavni veznici, usklici.','Prebroji riječi i piši čitko.']],
['Slušanje i čitanje',['pročitaj pitanja unaprijed','distraktori','skim i scan'],['Prije slušanja pročitaj pitanja i odgovore, a snimka se sluša dvaput.','Pazi na distraktore: govornik spomene sve opcije, a točna je samo jedna. Riječi but, actually i however često mijenjaju mišljenje.','U čitanju prvo pročitaj zadatke, zatim preleti tekst da dobiješ ideju (skim) i traži podatke (scan).','Nikad ne ostavljaj odgovor prazan.']]
],[
['The book ___ by Ivo Andrić.',['wrote','was written','is writing','has wrote'],1,'Pasiv: was + particip.'],
['"I am tired," he said. → He said he ___ tired.',['is','was','will be','has been'],1,'Present postaje Past.'],
['If I ___ rich, I would buy a house.',['am','was/were','will be','have been'],1,'Tip 2: Past Simple (were).'],
['Koliko riječi treba imati poruka na osnovnoj razini?',['40 do 60','80 do 100','150 do 200','200 do 250'],1,'Poruka ima 80 do 100 riječi.'],
['Što je distraktor u zadatku slušanja?',['točan odgovor','netočan odgovor koji se također spomene','pitanje','pauza'],1,'Distraktor je spomenut, ali nije točan.']
]);

/* ---------- A razina ---------- */
L('enga1','A: Ispit i glagolska vremena',[
['Ispit više razine',['razina B2','85 bodova','180 minuta','esej 200 do 250 riječi'],['Viša razina odgovara razini B2 i nosi 85 bodova, a ispit traje 180 minuta.','Pisanje je argumentativni esej od 200 do 250 riječi.','Osim čitanja i slušanja, ispit provjerava i jezik u uporabi: dopunjavanje, tvorbu riječi i preoblike rečenica.']],
['Present Perfect Simple i Continuous',['have done: rezultat','have been doing: trajanje','for / since'],['Present Perfect Simple naglašava rezultat: I have written three essays.','Present Perfect Continuous naglašava trajanje radnje: I have been writing for two hours.','Uz oba se koriste for i since.','Neki glagoli stanja nemaju continuous oblik: I have known her for years.']],
['Past Perfect',['had + particip','prije druge radnje','Past Perfect Continuous'],['Past Perfect izražava radnju koja se dogodila prije druge radnje u prošlosti: When I arrived, the film had started.','Past Perfect Continuous naglašava trajanje prije prošle radnje: She was tired because she had been running.','Koristi se i u neupravnom govoru i u trećem uvjetnom tipu.']],
['Budućnost u dubini',['will / going to','Future Continuous','Future Perfect'],['Future Continuous (will be doing) opisuje radnju u tijeku u budućem trenutku: This time tomorrow I will be flying.','Future Perfect (will have done) opisuje radnju koja će biti gotova do nekog trenutka: By June I will have finished school.','Budućnost se izriče i izrazima be about to, be due to i be to.']],
['Pripovijedanje',['Past Simple za radnju','Past Continuous za pozadinu','Past Perfect za prije'],['U pripovijedanju Past Simple niže glavne događaje, Past Continuous daje pozadinu, a Past Perfect radnje koje su se dogodile prije.','Koristi se i used to i would za prošle navike.','Na eseju i priči pokazuje se raspon struktura, pa miješaj vremena svjesno i točno.']]
],[
['Koliko traje ispit više razine?',['105 min','150 min','180 min','240 min'],2,'Viša razina: 180 minuta.'],
['She was tired because she ___ all day.',['ran','had been running','has run','runs'],1,'Past Perfect Continuous.'],
['By June I ___ school.',['finish','will finish','will have finished','am finishing'],2,'Future Perfect.'],
['I ___ for two hours.',['write','am writing','have been writing','wrote'],2,'Naglašeno trajanje.'],
['Koliko riječi ima esej na višoj razini?',['80 do 100','120 do 150','200 do 250','300 do 350'],2,'Esej: 200 do 250 riječi.']
]);

L('enga2','A: Pasiv, pogodbe, modali i neupravni govor',[
['Napredni pasiv',['it is said that…','have something done','pasiv s modalima'],['Pasivne konstrukcije uključuju: It is said that he is rich, odnosno He is said to be rich.','Uzročni pasiv have something done znači da netko drugi radi za nas: I had my hair cut.','Modali u pasivu: The work must be finished.']],
['Treći uvjetni tip i mješoviti',['if + Past Perfect, would have','mixed conditionals','unless, provided that'],['Treći tip izriče nestvarnu prošlost: If I had studied, I would have passed.','Mješoviti tip povezuje prošli uvjet i sadašnju posljedicu: If I had taken the job, I would be rich now.','Uvjetni veznici: unless, provided that, as long as, in case.']],
['Želje i žaljenje',['I wish + Past Simple','I wish + Past Perfect','If only'],['Za sadašnjost: I wish I had a car. Za prošlost: I wish I had studied.','Za buduću promjenu: I wish you would stop.','Izraz If only jači je od wish.']],
['Modali za zaključivanje',['must have done','can\'t have done','might have done'],['Must have + particip znači da smo gotovo sigurni da se nešto dogodilo: He must have missed the bus.','Can\'t have znači da je nemoguće, a might have ili may have znači da je moguće.','Should have + particip izražava kritiku ili žaljenje: You should have called.']],
['Neupravni govor u dubini',['reporting verbs','suggest, admit, deny','tenses back-shift'],['Uz say i tell postoje i glagoli prenošenja: suggest, admit, deny, promise, warn, advise.','Za svaki glagol uči se uzorak: He admitted breaking the window, She suggested going out, They promised to come.','Vremena se pomiču unatrag, osim kad je tvrdnja i dalje istinita.']]
],[
['If I had studied, I ___ the exam.',['will pass','would pass','would have passed','passed'],2,'Treći tip.'],
['I wish I ___ a car (sad).',['have','had','would have','will have'],1,'Za sadašnjost wish + Past Simple.'],
['He ___ the bus. He is not here.',['must miss','must have missed','can\'t miss','should miss'],1,'Zaključivanje o prošlosti.'],
['I had my hair ___.',['cut','cutting','to cut','cuts'],0,'have + objekt + particip.'],
['She admitted ___ the window.',['to break','breaking','break','broke'],1,'Admit + gerund.']
]);

L('enga3','A: Pisanje eseja i jezik',[
['Argumentativni esej',['uvod s tezom','2 do 3 odlomka','zaključak','200 do 250 riječi'],['Esej ima uvod s jasnom tezom, dva do tri odlomka s argumentima i zaključak.','Svaki odlomak ima glavnu rečenicu, obrazloženje i primjer.','Povezuj ideje veznicima: however, moreover, in addition, therefore, on the other hand.','Piši formalnije: bez skraćenih oblika i kolokvijalizama.']],
['Formalno pismo i izvještaj',['Dear Sir or Madam','Yours faithfully','report: naslovi'],['Formalno pismo počinje s Dear Sir or Madam i završava s Yours faithfully. Ako znamo ime, Dear Mr Smith i Yours sincerely.','Izvještaj ima naslov, uvod, odjeljke s podnaslovima i zaključak ili preporuke.','Ton je neutralan i objektivan.']],
['Tvorba riječi',['prefiksi','sufiksi','imenica, pridjev, prilog'],['U zadatku tvorbe riječi zadan je korijen koji treba pretvoriti u pravu vrstu riječi.','Provjeri što gramatički fali: imenica, pridjev, prilog ili glagol. Pazi i na negaciju (un-, in-, im-, dis-).','Primjeri: decide, decision, decisive, decisively.']],
['Preoblika rečenica',['key word transformation','2 do 5 riječi','ista struktura'],['U preobliki rečenice treba koristiti zadanu riječ bez promjene, a rečenica mora imati isto značenje.','Najčešće se provjeravaju pasiv, neupravni govor, uvjeti, modali i usporedbe.','Pazi da broj riječi odgovara.']],
['Kolokacije i frazalni glagoli',['make / do','take / have','get up, give up'],['Kolokacije treba učiti u paru: make a decision, do homework, take a photo, have a shower.','Frazalni glagoli imaju novo značenje: give up znači odustati, look forward to znači veseliti se.','Uči ih uz rečenicu, ne izolirano.']]
],[
['Kako završava formalno pismo kad ne znamo ime?',['Yours sincerely','Yours faithfully','Best wishes','Love'],1,'Dear Sir or Madam → Yours faithfully.'],
['Koji veznik izražava kontrast?',['moreover','however','therefore','in addition'],1,'However znači međutim.'],
['Tvorba riječi: She is a very ___ person. (create)',['create','creative','creation','creatively'],1,'Treba pridjev.'],
['Koliko ima esej na višoj razini?',['100 do 120','150 do 180','200 do 250','400'],2,'Esej: 200 do 250 riječi.'],
['Gdje u uvodu eseja treba biti teza?',['na kraju uvoda','uopće ne treba','u zaključku','u naslovu'],0,'Uvod završava jasnom tezom.']
]);
})();

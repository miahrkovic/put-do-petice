/* ===== Lekcije: Matematika (B i A razina) ===== */
(function(){
const C=['#FFD166','#06D6A0','#EF476F','#118AB2','#FFD166','#06D6A0','#EF476F','#118AB2'];
function L(id,t,sl,quiz){ LEKCIJE.push({id:id,s:'mat',t:t,min:30,slides:sl.map((x,i)=>({c:C[i%C.length],h:x[0],b:x[1],cap:x[2]})),quiz:quiz.map(q=>({q:q[0],o:q[1],a:q[2],e:q[3]}))}); }

L('mat1','B1: Algebra, jednadžbe i funkcije',[
['Potencije i algebarski izrazi',['aᵐ · aⁿ = aᵐ⁺ⁿ','(aᵐ)ⁿ = aᵐⁿ','a² − b² = (a−b)(a+b)','(a±b)² = a² ± 2ab + b²'],['Potencije istih baza množimo zbrajanjem eksponenata, a potenciju potenciramo množenjem eksponenata.','Razlika kvadrata rastavlja se kao a² − b² = (a − b)(a + b).','Kvadrat binoma: (a + b)² = a² + 2ab + b² i (a − b)² = a² − 2ab + b².','Prije računanja uvijek pokušaj izlučiti zajednički faktor ili rastaviti izraz.']],
['Linearne jednadžbe i nejednadžbe',['ax + b = 0 → x = −b/a','množenje negativnim brojem okreće znak nejednakosti'],['Linearnu jednadžbu rješavamo tako da članove s x prebacimo na jednu stranu, a brojeve na drugu.','Kod nejednadžbi vrijedi pravilo: kad množimo ili dijelimo negativnim brojem, znak nejednakosti se okreće.','Rješenje nejednadžbe zapisujemo kao interval, na primjer x ∈ ⟨2, +∞⟩.','Provjeri rješenje uvrštavanjem.']],
['Sustavi jednadžbi',['metoda supstitucije','metoda suprotnih koeficijenata'],['Sustav dviju linearnih jednadžbi rješavamo supstitucijom: iz jedne jednadžbe izrazimo jednu nepoznanicu i uvrstimo je u drugu.','Metoda suprotnih koeficijenata: jednadžbe pomnožimo tako da se jedna nepoznanica poništi zbrajanjem.','Sustav ima jedno rješenje, nijedno ili beskonačno mnogo, ovisno o položaju pravaca.']],
['Kvadratna jednadžba',['ax² + bx + c = 0','D = b² − 4ac','x₁,₂ = (−b ± √D) / 2a','Vieteove formule'],['Diskriminanta D = b² − 4ac određuje broj rješenja: D > 0 daje dva realna, D = 0 jedno, a D < 0 nijedno realno rješenje.','Rješenja su x₁,₂ = (−b ± √D) / (2a).','Vieteove formule: x₁ + x₂ = −b/a i x₁ · x₂ = c/a.','Tjeme parabole je u točki x = −b/(2a).']],
['Eksponencijalna i logaritamska funkcija',['y = aˣ','y = logₐ x','logₐ(xy) = logₐ x + logₐ y'],['Eksponencijalna funkcija y = aˣ raste za a > 1, a pada za 0 < a < 1.','Logaritam je inverzna funkcija: logₐ x = y ako i samo ako aʸ = x.','Pravila: log(xy) = log x + log y, log(x/y) = log x − log y, log xⁿ = n log x.','Argument logaritma mora biti pozitivan, pa uvijek provjeri uvjete.']]
],[
['Rastavi: x² − 9',['(x−3)²','(x−3)(x+3)','(x+3)²','x(x−9)'],1,'Razlika kvadrata.'],
['Rješenje nejednadžbe −2x > 6 je:',['x > −3','x < −3','x > 3','x < 3'],1,'Dijelimo s −2, znak se okreće.'],
['Koliko realnih rješenja ima x² + 2x + 5 = 0?',['0','1','2','3'],0,'D = 4 − 20 < 0.'],
['Zbroj rješenja jednadžbe x² − 5x + 6 = 0 je:',['−5','5','6','−6'],1,'Vieteove formule: −b/a = 5.'],
['log₂ 8 =',['2','3','4','8'],1,'2³ = 8.']
]);

L('mat2','B2: Geometrija i trigonometrija',[
['Trokut',['P = a·v / 2','Pitagorin poučak a² + b² = c²','zbroj kutova 180°'],['Površina trokuta je P = a · v / 2, a zbroj unutarnjih kutova je 180°.','Pitagorin poučak vrijedi u pravokutnom trokutu: a² + b² = c², gdje je c hipotenuza.','Za sličnost trokuta omjeri odgovarajućih stranica su jednaki.']],
['Trigonometrija pravokutnog trokuta',['sin α = nasuprotna / hipotenuza','cos α = priležeća / hipotenuza','tg α = nasuprotna / priležeća'],['Sinus je omjer nasuprotne katete i hipotenuze, kosinus omjer priležeće katete i hipotenuze, a tangens omjer nasuprotne i priležeće katete.','Temeljni identitet: sin² α + cos² α = 1.','Za opći trokut koristimo poučak o sinusima i kosinusima: c² = a² + b² − 2ab cos γ.']],
['Krug, četverokuti, stereometrija',['O = 2rπ, P = r²π','V = B · v','V = ⅓ B · v'],['Opseg kruga je O = 2rπ, a površina P = r²π.','Obujam prizme i valjka je V = B · v, gdje je B površina baze.','Obujam piramide i stošca je V = ⅓ B · v, a kugle V = 4/3 r³π.','Površina kugle je 4r²π.']],
['Analitička geometrija',['y = kx + l','d = √((x₂−x₁)² + (y₂−y₁)²)','k = (y₂−y₁)/(x₂−x₁)'],['Jednadžba pravca u eksplicitnom obliku je y = kx + l, gdje je k koeficijent smjera.','Udaljenost dviju točaka računa se po formuli d = √((x₂−x₁)² + (y₂−y₁)²).','Pravci su paralelni ako imaju isti k, a okomiti ako je k₁ · k₂ = −1.','Kružnica sa središtem (p, q): (x−p)² + (y−q)² = r².']],
['Zadaci s riječima',['nacrtaj skicu','zapiši što je zadano','provjeri jedinice'],['U zadacima s riječima uvijek nacrtaj skicu i označi zadane i tražene veličine.','Zapiši formulu, uvrsti brojeve i izračunaj.','Provjeri jedinice i smislenost rezultata. Stranica ne može biti negativna.']]
],[
['Pravokutni trokut ima katete 3 i 4. Hipotenuza je:',['5','6','7','√7'],0,'3² + 4² = 25.'],
['sin² α + cos² α =',['0','1','2','tg α'],1,'Temeljni identitet.'],
['Obujam stošca je:',['B·v','⅓ B·v','2B·v','B/v'],1,'V = ⅓ B v.'],
['Pravci y = 2x + 1 i y = ax − 3 su okomiti ako je a =',['2','−2','½','−½'],3,'k₁ · k₂ = −1.'],
['Površina kruga polumjera 3 je:',['6π','9π','3π','18π'],1,'P = r²π = 9π.']
]);

L('mat3','B3: Kombinatorika, vjerojatnost, statistika',[
['Kombinatorika',['n! = 1·2·…·n','permutacije: n!','kombinacije: C(n,k) = n!/(k!(n−k)!)'],['Faktorijel n! je umnožak svih prirodnih brojeva do n. Na primjer, 5! = 120.','Permutacije su razmještaji n različitih elemenata: n! načina.','Kombinacije su odabiri k elemenata od n bez obzira na redoslijed: C(n,k) = n! / (k! (n − k)!). Kod varijacija je bitan redoslijed.']],
['Vjerojatnost',['P(A) = povoljni / mogući','0 ≤ P ≤ 1','P(A) + P(A̅) = 1'],['Klasična vjerojatnost događaja je omjer broja povoljnih i broja svih jednako mogućih ishoda.','Vjerojatnost je uvijek između 0 i 1, a vjerojatnost suprotnog događaja je 1 − P(A).','Za neovisne događaje vrijedi P(A i B) = P(A) · P(B).','Za međusobno isključive događaje vrijedi P(A ili B) = P(A) + P(B).']],
['Statistika',['aritmetička sredina','medijan','mod','standardna devijacija'],['Aritmetička sredina je zbroj svih vrijednosti podijeljen njihovim brojem.','Medijan je srednja vrijednost uređenog niza, a mod je najčešća vrijednost.','Standardna devijacija mjeri raspršenost podataka oko sredine.','Dijagrame čitaj pažljivo: provjeri osi i mjerne jedinice.']],
['Skupovi i logika',['A ∪ B, A ∩ B','razlika A \\ B','implikacija'],['Unija A ∪ B sadrži elemente koji pripadaju barem jednom skupu, a presjek A ∩ B one koji pripadaju oba.','Razlika A \\ B sadrži elemente iz A koji nisu u B.','Pazi na zapis intervala i na zatvorene i otvorene zagrade.']],
['Tehnika rješavanja',['pročitaj zadatak dvaput','riješi lakše prvo','ne ostavljaj prazno'],['Pročitaj zadatak dvaput i podcrtaj što se traži.','Prvo riješi zadatke koje sigurno znaš, a zahtjevnije ostavi za kraj.','Pišući korake, osiguravaš djelomične bodove u zadacima s postupkom.','Ostavi vrijeme za provjeru.']]
],[
['5! =',['25','60','120','720'],2,'1·2·3·4·5.'],
['Kocka se baci jednom. P(paran broj) =',['1/6','1/3','1/2','2/3'],2,'3 od 6 ishoda.'],
['Medijan niza 2, 3, 7, 9, 12 je:',['3','7','9','6.6'],1,'Srednja vrijednost.'],
['C(5,2) =',['5','10','20','25'],1,'5!/(2!·3!) = 10.'],
['Ako je P(A) = 0.3, onda je P(suprotnog događaja)',['0.3','0.7','1.3','0'],1,'1 − 0.3.']
]);

L('mata1','A1: Kompleksni brojevi, trigonometrija, eksponencijalna i logaritamska funkcija',[
['Kompleksni brojevi',['z = a + bi, i² = −1','|z| = √(a²+b²)','konjugat: a − bi'],['Kompleksni broj ima oblik z = a + bi, gdje je i imaginarna jedinica i vrijedi i² = −1.','Modul je |z| = √(a² + b²), a konjugirani broj je z̄ = a − bi.','Umnožak z · z̄ = a² + b² = |z|².','Dijeljenje kompleksnih brojeva radi se množenjem brojnika i nazivnika konjugatom nazivnika.']],
['Trigonometrijski oblik',['z = r(cos φ + i sin φ)','množenje: r₁r₂, φ₁+φ₂','Moivreova formula'],['U trigonometrijskom obliku z = r (cos φ + i sin φ), gdje je r modul, a φ argument.','Pri množenju moduli se množe, a argumenti zbrajaju.','Moivreova formula: zⁿ = rⁿ (cos nφ + i sin nφ).']],
['Trigonometrijske funkcije',['sin(α+β) = sin α cos β + cos α sin β','sin 2α = 2 sin α cos α','cos 2α = cos²α − sin²α'],['Adicijski teoremi i formule dvostrukog kuta temelj su za transformacije trigonometrijskih izraza.','Funkcije sin i cos imaju period 2π, a tg period π.','U jednadžbama ne zaboravi sva rješenja unutar zadanog intervala i period.']],
['Eksponencijalne i logaritamske jednadžbe',['aˣ = aʸ ⇒ x = y','log uvjet: argument > 0','promjena baze'],['Eksponencijalne jednadžbe rješavamo svođenjem na istu bazu ili logaritmiranjem.','Kod logaritamskih jednadžbi provjeri uvjet da je argument pozitivan i da je baza pozitivna i različita od 1.','Promjena baze: logₐ b = ln b / ln a.']],
['Zadaci u A razini',['kombiniraj gradivo','obrazloži korake','provjeri rješenje'],['Zadaci na višoj razini često spajaju više tema, pa zadatak rastavi na korake.','Obrazloži korake, jer se boduje i postupak.','Uvijek provjeri rješenje u početnoj jednadžbi.']]
],[
['i² =',['1','−1','i','0'],1,'Definicija imaginarne jedinice.'],
['|3 + 4i| =',['3','4','5','7'],2,'√(9+16)=5.'],
['sin 2α =',['2 sin α','sin² α','2 sin α cos α','cos 2α'],2,'Formula dvostrukog kuta.'],
['Period funkcije tg x je:',['π','2π','π/2','4π'],0,'Tangens ima period π.'],
['log₂(x−1) je definiran za:',['x > 0','x > 1','x < 1','svi x'],1,'Argument mora biti pozitivan.']
]);

L('mata2','A2: Nizovi, limesi i derivacije',[
['Nizovi',['aritmetički: aₙ = a₁ + (n−1)d','geometrijski: aₙ = a₁ qⁿ⁻¹','suma Sₙ'],['Aritmetički niz ima stalnu razliku d: aₙ = a₁ + (n − 1) d, a suma je Sₙ = n (a₁ + aₙ) / 2.','Geometrijski niz ima stalni kvocijent q: aₙ = a₁ qⁿ⁻¹, a suma je Sₙ = a₁ (qⁿ − 1) / (q − 1).','Geometrijski red konvergira za |q| < 1 i ima sumu a₁ / (1 − q).']],
['Limes',['lim 1/n = 0','lim (1+1/n)ⁿ = e','neodređeni oblici'],['Limes niza je vrijednost kojoj se članovi približavaju kad n teži u beskonačnost.','Poznati limes: (1 + 1/n)ⁿ teži broju e.','Neodređene oblike, kao 0/0 i ∞/∞, rješavamo skraćivanjem ili dijeljenjem najvećom potencijom.']],
['Derivacija',['(xⁿ)′ = n xⁿ⁻¹','(uv)′ = u′v + uv′','(f(g))′ = f′(g)·g′'],['Derivacija funkcije u točki jednaka je koeficijentu smjera tangente u toj točki.','Pravila: derivacija zbroja, umnoška (u v)′ = u′ v + u v′, kvocijenta i složene funkcije.','Derivacije osnovnih funkcija: (eˣ)′ = eˣ, (ln x)′ = 1/x, (sin x)′ = cos x, (cos x)′ = −sin x.']],
['Tijek funkcije',['f′ > 0: raste','f′ < 0: pada','f′ = 0: stacionarna točka','f″: zakrivljenost'],['Gdje je prva derivacija pozitivna funkcija raste, a gdje je negativna pada.','U stacionarnim točkama (f′ = 0) provjeri je li to minimum ili maksimum pomoću predznaka f′ ili f″.','Druga derivacija određuje zakrivljenost: f″ > 0 konveksna, f″ < 0 konkavna.']],
['Optimizacija',['zapiši funkciju cilja','derivirati','provjeriti rubove'],['Optimizacija: izrazi veličinu koju tražiš kao funkciju jedne varijable.','Derivirati, izjednačiti s nulom, odrediti ekstrem i provjeriti da je to doista traženi minimum ili maksimum.','Odgovori riječima u kontekstu zadatka.']]
],[
['Aritmetički niz 2, 5, 8, … ima d =',['2','3','5','−3'],1,'Razlika uzastopnih članova.'],
['(x³)′ =',['x²','3x²','3x','x³/3'],1,'n xⁿ⁻¹.'],
['(ln x)′ =',['x','1/x','ln x','eˣ'],1,'Osnovna derivacija.'],
['Ako je f′(x) > 0 na intervalu, funkcija na njemu:',['pada','raste','je konstantna','ima maksimum'],1,'Pozitivna derivacija znači rast.'],
['Suma geometrijskog reda a₁=1, q=½ je:',['1','2','½','∞'],1,'1/(1−½) = 2.']
]);

L('mata3','A3: Kružnica, vektori, prostor, vjerojatnost',[
['Kružnica',['(x−p)² + (y−q)² = r²','tangenta','sjecište s pravcem'],['Kružnica sa središtem u (p, q) i polumjerom r ima jednadžbu (x − p)² + (y − q)² = r².','Položaj pravca i kružnice određuje se rješavanjem sustava ili usporedbom udaljenosti središta od pravca s polumjerom.','Tangenta je okomita na polumjer u diralištu.']],
['Vektori',['a⃗ · b⃗ = |a||b| cos φ','a⃗ · b⃗ = a₁b₁ + a₂b₂','okomiti ako je skalarni umnožak 0'],['Skalarni umnožak vektora u koordinatama je a₁b₁ + a₂b₂ (+ a₃b₃ u prostoru).','Vektori su okomiti ako im je skalarni umnožak 0.','Kut među vektorima: cos φ = (a · b) / (|a| |b|).']],
['Pravci i ravnine u prostoru',['Ax + By + Cz + D = 0','normala n⃗ = (A, B, C)','udaljenost točke od ravnine'],['Ravnina ima jednadžbu Ax + By + Cz + D = 0, a vektor (A, B, C) je njezin normalni vektor.','Pravac u prostoru zadajemo parametarski ili kanonski.','Udaljenost točke od ravnine: |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²).']],
['Kombinatorika i vjerojatnost',['varijacije, kombinacije','uvjetna vjerojatnost','binomna raspodjela'],['Varijacije koriste kad je redoslijed bitan, a kombinacije kad nije.','Uvjetna vjerojatnost P(A|B) = P(A ∩ B) / P(B).','Binomna vjerojatnost k uspjeha u n pokušaja: C(n,k) pᵏ (1−p)ⁿ⁻ᵏ.']],
['Priprema za A razinu',['rješavaj stare ispite','vrijeme: 180 min','obrazloži postupak'],['Ispit A razine traje 180 minuta i ima 45 zadataka, ukupno 60 bodova.','Rješavaj objavljene ispite s ključem za ocjenjivanje na ncvvo.hr.','Svaki dan riješi nekoliko zadataka, a pogreške zapiši i ponovi.']]
],[
['Središte kružnice (x−2)²+(y+1)²=9 je:',['(2, 1)','(−2, 1)','(2, −1)','(−2, −1)'],2,'Središte (p, q) = (2, −1).'],
['Vektori (1,2) i (2,−1) su:',['paralelni','okomiti','jednaki','suprotni'],1,'Skalarni umnožak je 0.'],
['Normalni vektor ravnine 2x − y + 3z = 5 je:',['(2,1,3)','(2,−1,3)','(1,1,1)','(5,0,0)'],1,'Koeficijenti uz x, y, z.'],
['P(A|B) =',['P(A)·P(B)','P(A∩B)/P(B)','P(A)+P(B)','P(B)/P(A)'],1,'Definicija uvjetne vjerojatnosti.'],
['Koliko zadataka ima ispit iz matematike A razine?',['30','45','50','60'],1,'45 zadataka, 60 bodova.']
]);
})();

// Matematyka poszczególnych rozdziałów: skąd biorą się wzory, na liczbach z przykładów, i jak to wygląda w podręcznikach.
// Zasada K-14: używa tylko matematyki z rozdziałów wcześniejszych albo wyprowadza nową na miejscu.
// Trzeci argument: pojęcia, które ta część dokłada do słowniczka.
Ksiazka.matematyka('prosta', `
<h3>Funkcja</h3>
<p>Przepis, który każdej liczbie x przypisuje dokładnie jedną liczbę y, nazywa się <b>funkcją</b>. Zapis f(x) czyta się „f od x”. Dla taksówki f(x) = 3 · x + 8, więc f(5) = 23. Cała sieć i cały model językowy to też funkcja, tylko z większą liczbą składników.</p>
<h3>Skąd wzór na a</h3>
<p>Dwa paragony to dwa równania z dwiema niewiadomymi:</p>
<p class="r">23 = 5a + b<br>14 = 2a + b</p>
<p>Odejmij dolne od górnego. Opłata b znika, bo jest w obu: 9 = 3a, czyli a = 3. Potem b = 14 − 2 · 3 = 8. Ogólnie:</p>
<p class="r">a = (y₂ − y₁) : (x₂ − x₁)</p>
<p>Trzeci paragon nie jest już potrzebny do obliczeń. Służy do sprawdzenia: 3 · 8 + 8 = 32, zgadza się.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>f(x) = wx + b</b>: to samo, z wagą nazwaną w</li><li><b>f(x; θ)</b>: grecka litera theta to skrót na wszystkie parametry naraz, tutaj a i b</li></ul>`,
[['Funkcja', 'Przepis, który każdemu wejściu przypisuje dokładnie jeden wynik. Zapis: f(x).', 'function']]);

Ksiazka.matematyka('blad', `
<h3>Znak sumy i daszek</h3>
<p>Wzór na błąd zapisuje się krócej dwoma znakami. <b>Σ</b> (duża sigma) znaczy „dodaj po kolei wszystkie”. <b>ŷ</b>, czyli y z daszkiem, to odpowiedź modelu, a samo y to prawda.</p>
<p class="r">L = 1/n · Σ (ŷᵢ − yᵢ)²</p>
<p>Mały indeks i to numer paragonu. Dla a = 2,8 i b = 9 model mówi 14,6, 20,2, 25,8 i 31,4, więc:</p>
<p class="r">L = 1/4 · (0,16 + 1,44 + 1,44 + 0,16) = 3,2 : 4 = 0,8</p>
<h3>Dlaczego kwadrat lubi średnią, a odległość środek</h3>
<p>Weź tylko dwie liczby, 4 i 10, i szukaj jednej liczby p, która najlepiej je zastępuje.</p>
<table class="licz"><tr><th>p</th><th>suma kwadratów</th><th>suma odległości</th></tr><tr><td>6</td><td>4 + 16 = 20</td><td>2 + 4 = 6</td></tr><tr><td>7</td><td>9 + 9 = <b>18</b></td><td>3 + 3 = 6</td></tr><tr><td>8</td><td>16 + 4 = 20</td><td>4 + 2 = 6</td></tr></table>
<p>Kwadrat wskazuje jedno miejsce: średnią, czyli 7. Odległości jest wszystko jedno, byle być pomiędzy. Przy większej liczbie danych wygrywa <b>mediana</b>, czyli liczba środkowa. Stąd 53 i 45 w piekarni.</p>
<h3>Błąd też jest funkcją</h3>
<p>Jej wejściem nie są kilometry, lecz pokrętła: L(a, b). Dla prostej i kwadratów ma kształt miski z jednym dnem. W większych sieciach miska zamienia się w górski krajobraz z wieloma dolinami.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>L(θ)</b> albo <b>J(θ)</b>: błąd jako funkcja wszystkich parametrów</li><li><b>MSE</b> i <b>MAE</b>: średnia z kwadratów i średnia z odległości</li></ul>`,
[['Średnia i mediana', 'Średnia: suma podzielona przez liczbę składników. Mediana: liczba środkowa po ustawieniu od najmniejszej do największej.', 'mean, median']]);

Ksiazka.matematyka('krok', `
<h3>Skąd 2 · różnica · x</h3>
<p>Jedna trasa: x = 3, prawda 9, a = 2. Różnica wynosi d = 2 · 3 − 9 = −3, a błąd d² = 9. Zwiększ a o małe h. Różnica urośnie o h · x, więc nowy błąd to:</p>
<p class="r">(d + hx)² = d² + 2dhx + h²x²</p>
<p>Odejmij stary błąd i podziel przez h. Zostaje <b>2dx + hx²</b>. Drugi składnik znika, gdy h maleje do zera, i zostaje samo 2dx:</p>
<p class="r">2 · (−3) · 3 = −18</p>
<p>Trącenie o h = 0,01 dałoby −18 + 0,01 · 9 = −17,91. Prawie to samo. Ta wartość graniczna to <b>pochodna</b>.</p>
<h3>Dwa pokrętła naraz</h3>
<p>Każde pokrętło ma własne nachylenie, liczone tak, jakby drugie stało w miejscu. Dla b wystarczy zastąpić x jedynką, bo opłata wchodzi do każdej ceny po równo:</p>
<p class="r">dla a: średnia z 2 · d · x<br>dla b: średnia z 2 · d</p>
<p>Paragony z korków, start a = 1, b = 12, tempo 0,01. Błąd wynosi 53, a nachylenia −78 i −12. Jeden krok:</p>
<p class="r">a = 1 + 0,78 = 1,78<br>b = 12 + 0,12 = 12,12</p>
<p>Błąd spada z 53 do 9,9. Zestaw obu nachyleń, (−78; −12), to <b>gradient</b>. Na mapie błędu z rozdziału 2 jest to strzałka pokazująca najostrzej pod górę, a krok idzie dokładnie w przeciwną stronę.</p>
<h3>Dlaczego za duże tempo wybucha</h3>
<p>W dolinie y = a · x każdy krok mnoży odległość od dna przez tę samą liczbę: 1 − tempo · S, gdzie S = 2 · średnia z x². Dla tras 1, 2 i 3 km S wynosi 9,33.</p>
<table class="licz"><tr><th>tempo</th><th>mnożnik</th><th>co się dzieje</th></tr><tr><td>0,02</td><td>0,81</td><td>powoli do celu</td></tr><tr><td>0,1</td><td>0,07</td><td>prawie od razu</td></tr><tr><td>0,25</td><td>−1,33</td><td>przeskok i coraz dalej</td></tr></table>
<p>Granica leży przy 2 : S, czyli tutaj przy 0,21. W dużej sieci nikt jej z góry nie zna, więc tempo dobiera się próbami.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>∂L/∂a</b>: nachylenie błędu względem a, gdy reszta stoi</li><li><b>∇L</b>: gradient, czyli wszystkie nachylenia razem</li><li><b>θ ← θ − η∇L</b>: nasz krok nauki. η (eta) to tempo, a strzałka znaczy „podstaw nową wartość”</li></ul>`,
[['Gradient', 'Zestaw nachyleń błędu dla wszystkich wag. Pokazuje kierunek, w którym błąd rośnie najszybciej, więc krok idzie w przeciwną stronę.', 'gradient'], ['Pochodna cząstkowa', 'Nachylenie względem jednego pokrętła, gdy pozostałe stoją w miejscu.', 'partial derivative']]);

Ksiazka.matematyka('kolano', `
<h3>Nachylenie kolana</h3>
<p>Funkcja max(0; z) ma tylko dwa nachylenia: <b>0</b> na lewo od zera i <b>1</b> na prawo. W samym zerze nachylenia nie ma, bo linia ma tam kant. Programy przyjmują po prostu 0 i nic złego się nie dzieje, bo suma prawie nigdy nie wypada dokładnie w zerze.</p>
<h3>Dlaczego max(p₁; p₂) = p₁ + max(0; p₂ − p₁)</h3>
<p>Są tylko dwie możliwości i wystarczy sprawdzić obie:</p>
<ul><li>p₂ jest większe: różnica jest dodatnia, więc wychodzi p₁ + p₂ − p₁ = p₂</li><li>p₂ jest mniejsze lub równe: różnica zamienia się w 0 i zostaje p₁</li></ul>
<p>W obu wypadkach wygrywa większa. Taki dowód „przez przypadki” przydaje się przy kolanach stale.</p>
<h3>Prosta w prostej</h3>
<p>Wynik jednej prostej, a · x + b, wstaw do drugiej, c · (…) + d:</p>
<p class="r">c · (ax + b) + d = (ca) · x + (cb + d)</p>
<p>W nawiasach są zwykłe liczby, więc to znowu prosta. Dla 2x + 1, c = 3 i d = 4 wychodzi 6x + 7. Bez zgięcia dowolnie długi łańcuch zwija się do jednego kroku.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>ReLU(z)</b> albo <b>(z)₊</b>: nasze max(0; z)</li><li><b>φ(z)</b> (fi): dowolna funkcja aktywacji, gdy nie jest ważne która</li></ul>`, []);

Ksiazka.matematyka('suma', `
<h3>Nachylenie sumy to suma nachyleń</h3>
<p>Parking z limitem to 5 · max(0; x − 2) − 5 · max(0; x − 6). Na każdym odcinku patrzymy tylko, które neurony już działają:</p>
<table class="licz"><tr><th>godziny</th><th>neuron 1</th><th>neuron 2</th><th>razem</th></tr><tr><td>do 2</td><td>0</td><td>0</td><td>0</td></tr><tr><td>od 2 do 6</td><td>5</td><td>0</td><td>5</td></tr><tr><td>po 6</td><td>5</td><td>−5</td><td>0</td></tr></table>
<h3>Od kształtu do wag</h3>
<p>To działa też w drugą stronę. Narysuj łamaną, odczytaj nachylenia i zapisz ich <b>zmiany</b>. Daszek ma nachylenia 0, 5 i −5, więc wagi to 5 − 0 = 5 i −5 − 5 = −10. Każda łamana, która zaczyna się płasko, zamienia się w ten sposób w sieć bez żadnej nauki.</p>
<h3>Ile neuronów na gładką krzywą</h3>
<p>Zastąpmy krzywą y = x² między 0 a 4 odcinkami. Odcinek o szerokości h myli się najwyżej o h² : 4.</p>
<table class="licz"><tr><th>odcinków</th><th>szerokość h</th><th>największa pomyłka</th></tr><tr><td>4</td><td>1</td><td>0,25</td></tr><tr><td>8</td><td>0,5</td><td>0,0625</td></tr><tr><td>16</td><td>0,25</td><td>0,0156</td></tr></table>
<p>Dwa razy więcej neuronów to cztery razy mniejsza pomyłka. Tak wygląda to twierdzenie o uniwersalnej aproksymacji na liczbach, dla jednego wejścia.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>ŷ = Σⱼ vⱼ φ(wⱼx + bⱼ) + c</b>: sieć z jedną warstwą ukrytą. Indeks j to numer neuronu</li></ul>`, []);

Ksiazka.matematyka('lancuch', `
<h3>Uwaga na literę a</h3>
<p>W rozdziałach 1–4 litera a oznaczała wagę. Od teraz waga to w, a <b>a to wynik neuronu po zgięciu</b>, jak w podręcznikach (od słowa aktywacja).</p>
<h3>Reguła łańcuchowa na trąceniu</h3>
<p>Dla x = 4, w = 1, b = −2, v = 3 i celu 10 błąd wynosi 16. Zmień w na 1,01 i przejdź całą drogę:</p>
<p class="r">z = 2,04 → a = 2,04 → ŷ = 6,12 → błąd = 15,05</p>
<p>Zmiana −0,946 podzielona przez 0,01 daje −94,6. Iloczyn ogniw dał −96. Różnica bierze się tylko z tego, że trącenie nie było nieskończenie małe.</p>
<h3>Gdy dróg jest kilka</h3>
<p>Wzdłuż jednej drogi nachylenia się <b>mnoży</b>. Jeśli waga wpływa na wynik kilkoma drogami, wyniki dróg się <b>dodaje</b>. Jedna daje −12, druga +5, więc waga dostaje −7. Te dwie zasady wystarczą dla sieci każdej wielkości.</p>
<h3>Długi łańcuch: zanik i wybuch</h3>
<p>Mnożenie wielu liczb jest zdradliwe. Dziesięć ogniw po 0,5 daje 0,001, a dziesięć ogniw po 2 daje 1024. W pierwszym wypadku początek sieci prawie się nie uczy, w drugim krok wylatuje w kosmos. Kolano ma nachylenie dokładnie 1, więc samo niczego nie zmniejsza. To jeden z powodów jego popularności.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>∂L/∂w = ∂L/∂ŷ · ∂ŷ/∂a · ∂a/∂z · ∂z/∂w</b>: nasze cztery ogniwa</li><li><b>[z > 0]</b>: 1, gdy warunek jest spełniony, 0, gdy nie. Tak zapisuje się nachylenie kolana</li><li><b>δ</b> (delta): wspólny początek łańcucha, liczony raz i używany dla wielu wag</li></ul>`,
[['Zanikanie i wybuchanie nachyleń', 'W długim łańcuchu iloczyn wielu małych liczb zbliża się do zera, a wielu dużych rośnie bez granic.', 'vanishing and exploding gradients']]);

Ksiazka.matematyka('dwie-cechy', `
<h3>Iloczyn skalarny</h3>
<p>Listę liczb opisującą jeden przypadek nazywa się <b>wektorem</b>. Dzień to wektor (8; 7), a wagi to wektor (1; 1). Pomnóż parami i dodaj:</p>
<p class="r">(1; 1) · (8; 7) = 1 · 8 + 1 · 7 = 15</p>
<p>To <b>iloczyn skalarny</b>. Suma neuronu to iloczyn skalarny plus przesunięcie: 15 − 12 = 3. W modelach językowych to działanie wykonuje się najczęściej ze wszystkich.</p>
<h3>Dlaczego kreska jest prosta i stoi w poprzek wag</h3>
<p>Stań na granicy w punkcie (7; 5) i przejdź do (6; 6), też na granicy. Krok to (−1; 1), a suma się nie zmieniła, bo 1 · (−1) + 1 · 1 = 0. Każdy ruch wzdłuż kreski ma z wagami iloczyn 0, czyli jest do nich <b>prostopadły</b>. Strzałka (w₁; w₂) pokazuje więc kierunek, w którym suma rośnie najszybciej, a kreska leży w poprzek.</p>
<h3>Jak daleko od granicy</h3>
<p>Długość strzałki liczy się z twierdzenia Pitagorasa: √(1² + 1²) = 1,41. Odległość punktu od kreski to suma podzielona przez tę długość. Dla dnia (8; 7) jest to 3 : 1,41 = 2,1.</p>
<h3>Więcej cech</h3>
<p>Wzór się nie zmienia, zmienia się tylko nazwa granicy: przy dwóch cechach prosta, przy trzech płaszczyzna, przy większej liczbie <b>hiperpłaszczyzna</b>. Narysować się jej nie da, ale policzyć tak.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>z = w · x + b</b> albo <b>wᵀx + b</b>: w i x to całe listy liczb. Małe T to techniczny zapis tego samego mnożenia</li></ul>`,
[['Wektor', 'Uporządkowana lista liczb, na przykład cechy jednego przypadku. Można go rysować jako punkt albo strzałkę.', 'vector'], ['Iloczyn skalarny', 'Mnożenie dwóch list parami i dodanie wyników. Suma ważona neuronu bez przesunięcia.', 'dot product'], ['Hiperpłaszczyzna', 'Granica jednego neuronu przy dowolnej liczbie cech: przy dwóch prosta, przy trzech płaszczyzna.', 'hyperplane']]);

Ksiazka.matematyka('procenty', `
<h3>e do potęgi i logarytm</h3>
<p><b>eᶻ</b> to około 2,72 pomnożone przez siebie z razy. Zawsze wychodzi liczba dodatnia: e⁰ = 1, e² = 7,39, e⁻² = 0,135. Tę podstawę wybrano dlatego, że nachylenie krzywej eᶻ jest w każdym miejscu równe jej wysokości, co upraszcza liczenie nachyleń.</p>
<p><b>Logarytm</b> ln działa odwrotnie i pyta: do jakiej potęgi podnieść e? ln(7,39) = 2, ln(1) = 0, ln(0,5) = −0,69. Ma jedną cenną własność: <b>zamienia mnożenie w dodawanie</b>.</p>
<h3>Skąd kształt litery S</h3>
<p>Zakładający się mówią „88 do 12”. To <b>stosunek szans</b>: 88 : 12 = 7,39, czyli dokładnie e². Suma neuronu jest logarytmem tego stosunku:</p>
<p class="r">z = ln( p : (1 − p) )</p>
<p>Wyznacz z tego p, a dostaniesz krzywą S: p = 1 : (1 + e⁻ᶻ). Każdy dodatkowy punkt w sumie mnoży stosunek szans przez 2,72, niezależnie od tego, od czego zaczynasz.</p>
<h3>Dlaczego w karze jest logarytm</h3>
<p>Model dał trzem prawdziwym odpowiedziom szanse 0,9, 0,8 i 0,5. Jeśli te przypadki nie zależą od siebie, szansa, że trafi wszystkie, to iloczyn:</p>
<p class="r">0,9 · 0,8 · 0,5 = 0,36</p>
<p>Dobre wagi mają ten iloczyn jak największy. Przy tysiącach przykładów wyszłaby jednak liczba zbyt mała dla komputera, więc bierzemy −ln i dodajemy: 0,11 + 0,22 + 0,69 = 1,02. To to samo co −ln(0,36). Najmniejsza kara oznacza największą szansę na dane, które naprawdę zaszły.</p>
<h3>Dlaczego nachylenie to szansa − prawda</h3>
<p>Dwa ogniwa z rozdziału Łańcuch, gdy prawda wynosi 1:</p>
<ul><li>kara → p: nachylenie −ln(p) to −1 : p</li><li>p → z: nachylenie krzywej S to p · (1 − p)</li></ul>
<p class="r">−1/p · p · (1 − p) = −(1 − p) = p − 1</p>
<p>Ułamek się skrócił i została sama pomyłka. Przy prawdzie 0 tak samo wychodzi p − 0.</p>
<h3>Wspólna skala cech</h3>
<p>Długość dzioba to około 44 mm, a wysokość 17 mm. Przed nauką od każdej cechy odejmujemy środek i dzielimy przez typowy rozrzut: (49,5 − 44) : 5,5 = 1. Bez tego dolina na mapie błędu robi się długa i wąska, i jedno tempo nie pasuje obu wagom naraz.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>σ(z)</b>: krzywa S. Sama suma z nazywa się <b>logit</b></li><li><b>−[y ln p + (1 − y) ln(1 − p)]</b>: nasza kara w jednym wzorze. Przy y = 1 zostaje pierwszy składnik, przy y = 0 drugi</li></ul>`,
[['Logarytm (ln)', 'Odpowiada na pytanie, do jakiej potęgi podnieść e ≈ 2,72. Zamienia mnożenie w dodawanie.', 'natural logarithm'], ['Stosunek szans', 'Szansa na „tak” podzielona przez szansę na „nie”. Suma neuronu z krzywą S to jego logarytm.', 'odds'], ['Logit', 'Suma neuronu przed zamianą na procenty.', 'logit'], ['Skalowanie cech', 'Odjęcie środka i podzielenie przez rozrzut, żeby wszystkie cechy miały podobną wielkość.', 'feature scaling, normalization']]);

Ksiazka.matematyka('warstwy', `
<h3>Warstwa to tabela wag</h3>
<p>Wagi warstwy układa się w tabelę zwaną <b>macierzą</b>: jeden wiersz na neuron, jedna kolumna na wejście. Mnożenie macierzy przez wektor to iloczyn skalarny każdego wiersza z wejściem. Schody, oba włączniki w górze:</p>
<table class="licz"><tr><th>neuron</th><th>wiersz wag</th><th>· (1; 1)</th><th>+ b</th><th>po zgięciu</th></tr><tr><td>1</td><td>(1; 1)</td><td>2</td><td>0</td><td>2</td></tr><tr><td>2</td><td>(1; 1)</td><td>2</td><td>−1</td><td>1</td></tr></table>
<p>Ostatni neuron ma wagi (1; −2), więc wychodzi 1 · 2 − 2 · 1 = 0. Ciemno.</p>
<h3>Rozmiary muszą pasować</h3>
<p>Macierz 3 × 2 zamienia listę 2 liczb w listę 3 liczb. Następna warstwa musi mieć dokładnie 3 kolumny. Najczęstszy błąd w kodzie sieci to właśnie niezgodne rozmiary.</p>
<h3>Ile jest wag</h3>
<p>Każdy neuron ma po jednej wadze na wejście i jedno przesunięcie. Sieć z ostatniego przykładu ma 2 wejścia, 4 neurony i 1 wynik:</p>
<p class="r">4 · (2 + 1) + 1 · (4 + 1) = 17</p>
<h3>Dlaczego start musi być losowy</h3>
<p>Gdyby dwa neurony zaczęły od tych samych wag, dostałyby te same nachylenia, zrobiły ten sam krok i zostały bliźniakami na zawsze. Losowe wagi rozdzielają je na początku, a nauka daje każdemu inne zadanie.</p>
<h3>Dlaczego bez zgięcia warstwy nic nie dają</h3>
<p>To samo, co z prostą w prostej w rozdziale Kolano: dwie macierze pomnożone po kolei to jedna macierz. Dopiero zgięcie pomiędzy nimi sprawia, że druga warstwa coś wnosi.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>a = φ(Wx + b)</b>: cała warstwa w jednym zapisie. Wielkie W to macierz</li><li><b>wⱼᵢ</b>: waga z wiersza j i kolumny i, czyli od wejścia i do neuronu j</li><li><b>W⁽¹⁾, W⁽²⁾</b>: numer warstwy w nawiasie, żeby nie mylić go z potęgą</li></ul>`,
[['Macierz', 'Prostokątna tabela liczb. W sieci: wagi jednej warstwy, wiersz na neuron, kolumna na wejście.', 'matrix'], ['Losowy start', 'Przypadkowe wagi na początku nauki. Bez nich neurony w warstwie uczyłyby się tego samego.', 'random initialization']]);

Ksiazka.matematyka('wiele-odpowiedzi', `
<h3>Przy dwóch odpowiedziach softmax to krzywa S</h3>
<p>Sumy 5 i 3. Podziel licznik i mianownik przez e⁵:</p>
<p class="r">e⁵ : (e⁵ + e³) = 1 : (1 + e⁻²) = 88%</p>
<p>To krzywa S od różnicy 5 − 3 = 2. Liczą się więc tylko <b>różnice</b> między sumami. Dodaj 100 do każdej, a procenty się nie zmienią.</p>
<h3>Kara i jej nachylenie</h3>
<p>Kara wygląda jak w rozdziale 8: −ln z szansy, którą dostała prawdziwa odpowiedź. Nachylenie względem każdej sumy to znowu szansa − prawda. Sieć dała (0,54; 0,06; 0,40), a prawdą był parasol:</p>
<p class="r">(0,54; 0,06; 0,40) − (0; 0; 1) = (0,54; 0,06; −0,60)</p>
<p>Dwie pierwsze sumy pójdą w dół, trzecia w górę. Nachylenia dodają się do zera: ile stracą jedne odpowiedzi, tyle zyska druga.</p>
<h3>Ile wynosi kara za „nie wiem”</h3>
<p>Przy n odpowiedziach i równych szansach kara wynosi ln(n). Dla trzech gatunków to 1,10 i dokładnie od tej wysokości startuje wykres w przykładzie z pingwinami. Dla stu tysięcy słów byłoby to 11,5. Świeżo utworzony model językowy zaczyna właśnie w tych okolicach.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>−Σₖ yₖ ln pₖ</b>: kara. Tylko prawdziwa odpowiedź ma yₖ = 1, więc z sumy zostaje jeden składnik</li><li><b>one-hot</b>: lista (0; 0; 1), czyli prawda zapisana jedną jedynką</li></ul>`,
[['Zapis one-hot', 'Odpowiedź zapisana jako lista zer z jedną jedynką we właściwym miejscu.', 'one-hot encoding']]);

Ksiazka.matematyka('grupowanie', `
<h3>Odległość z twierdzenia Pitagorasa</h3>
<p>Od (1; 2) do (4; 6) jest 3 w poziomie i 4 w pionie:</p>
<p class="r">√(3² + 4²) = √25 = 5</p>
<p>Przy większej liczbie cech pod pierwiastkiem przybywa składników, a reszta się nie zmienia. Cechy trzeba wcześniej sprowadzić do wspólnej skali, jak w rozdziale 8. Inaczej masa w gramach zagłuszy milimetry.</p>
<h3>Dlaczego środek idzie w średnią</h3>
<p>Z rozdziału 2 wiadomo, że suma kwadratów odległości jest najmniejsza właśnie dla średniej. K-średnich to więc też szukanie najmniejszego błędu, tylko bez podpisów:</p>
<p class="r">błąd = suma kwadratów odległości od własnych środków</p>
<h3>Dlaczego to się zawsze kończy</h3>
<ul><li><b>Przypisz</b> nie może zwiększyć błędu, bo każdy punkt idzie do bliższego środka</li><li><b>Przesuń</b> nie może go zwiększyć, bo średnia jest najlepszym środkiem</li><li>sposobów podziału punktów jest skończenie wiele, więc błąd nie może maleć bez końca</li></ul>
<p>Koniec nie oznacza jednak najlepszego podziału, tylko taki, którego te dwa kroki już nie poprawią. Dlatego w przykładzie jest „Inny start”.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>J = Σᵢ ‖xᵢ − μₖ‖²</b>: nasz błąd. μ (mi) to środek grupy, a podwójne kreski to długość</li></ul>`,
[['Odległość', 'Długość odcinka między dwoma punktami na mapie cech, liczona z twierdzenia Pitagorasa.', 'Euclidean distance']]);

Ksiazka.matematyka('rodzaje', `
<h3>Poprawka z nagrody to krok nauki</h3>
<p>Weź błąd połowa z (ocena − nagroda)². Jego nachylenie to ocena − nagroda. Krok z rozdziału 3 z tempem 0,2 daje:</p>
<p class="r">ocena − 0,2 · (ocena − nagroda)</p>
<p>To dokładnie wzór z barami. Inne jest tylko źródło liczby, z którą porównujemy.</p>
<h3>Wartość oczekiwana</h3>
<p>To średni wynik, gdyby powtarzać coś bardzo wiele razy. Znasz już najlepszy bar (średnio 8) i w 20% dni próbujesz w ciemno (średnia trzech barów to 6):</p>
<p class="r">0,8 · 8 + 0,2 · 6 = 7,6</p>
<p>Ciekawość kosztuje więc 0,4 punktu dziennie. Bez niej można jednak na zawsze zostać przy 6.</p>
<h3>Dlaczego liczenie słów i nauka dają to samo</h3>
<p>Po „kot” dwa razy na trzy stoi „śpi”. Jaką szansę p ma mu dać model, żeby średnia kara była najmniejsza?</p>
<table class="licz"><tr><th>p</th><th>średnia kara</th></tr><tr><td>0,5</td><td>0,69</td></tr><tr><td>0,67</td><td><b>0,64</b></td></tr><tr><td>0,9</td><td>0,84</td></tr></table>
<p>Najmniejsza wychodzi dla p równego częstości w danych. Kara logarytmiczna sama ciągnie model do prawdziwych proporcji i dlatego nadaje się do nauki języka.</p>
<h3>W podręczniku zobaczysz</h3>
<ul><li><b>Q ← Q + α(r − Q)</b>: poprawka z nagrody r, z tempem α</li><li><b>ε-zachłanny</b>: z szansą ε (epsilon) próbuj w ciemno, w pozostałych przypadkach wybieraj najlepsze</li><li><b>P(słowo | poprzednie słowa)</b>: szansa słowa pod warunkiem tego, co było wcześniej. Pionowa kreska znaczy „gdy wiemy, że”</li></ul>`,
[['Wartość oczekiwana', 'Średni wynik przy bardzo wielu powtórzeniach: każdy wynik razy jego szansa, wszystko dodane.', 'expected value'], ['Szansa warunkowa', 'Szansa czegoś, gdy już coś wiemy. Model językowy liczy szansę następnego słowa pod warunkiem poprzednich.', 'conditional probability']]);

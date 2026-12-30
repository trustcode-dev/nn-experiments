{
// [rok, tytuł, kto, opis, tor, rozdział]. Tory: mat = matematyka i uczenie, siec = sieci, jezyk = język, swiat = świat wokół
const TORY = { mat: ['Matematyka i uczenie', N.KOL[0]], siec: ['Budowa sieci', N.KOL[2]], jezyk: ['Język', N.KOL[3]], swiat: ['Świat wokół', N.KOL[1]] };
const OS = [
  [1805, 'Najmniejsze kwadraty', 'Adrien-Marie Legendre', 'Sposób na dopasowanie wzoru do niedokładnych pomiarów. Cztery lata później Carl Friedrich Gauss ogłosił, że używał go już od 1795 roku, i zaczął się słynny spór o pierwszeństwo.', 'mat', 'blad'],
  [1847, 'Schodzenie po nachyleniu', 'Augustin-Louis Cauchy', 'Krok w stronę przeciwną do nachylenia, tak jak kulka w dolinie. Cauchy miał na myśli obliczenia astronomiczne.', 'mat', 'krok'],
  [1943, 'Neuron na papierze', 'Warren McCulloch, Walter Pitts', 'Neurolog i samouk logik opisali neuron jako sumę z progiem. Pokazali, że sieć takich elementów potrafi policzyć dowolną formułę logiczną. Wagi trzeba było jednak ustawić ręcznie.', 'siec', 'kolano'],
  [1948, 'Teoria informacji', 'Claude Shannon', 'Informację da się mierzyć logarytmem szansy. Shannon sam zgadywał kolejne litery tekstu, żeby zmierzyć, jak przewidywalny jest język.', 'jezyk', 'procenty'],
  [1950, '„Czy maszyny mogą myśleć?”', 'Alan Turing', 'Artykuł, od którego pochodzi test Turinga. Jest w nim też pomysł, żeby zamiast programować maszynę, uczyć ją jak dziecko.', 'swiat', null],
  [1956, 'Warsztaty w Dartmouth', 'John McCarthy i inni', 'Letnie spotkanie, na którym przyjęła się nazwa „sztuczna inteligencja”. Uczestnicy liczyli na szybkie wyniki.', 'swiat', null],
  [1956, 'Grupowanie w skupiska', 'Hugo Steinhaus', 'Lwowski i wrocławski matematyk opisał podział ciał na części wokół środków, czyli pomysł stojący za k-średnich. Nazwę nadał dopiero James MacQueen w 1967 roku.', 'mat', 'grupowanie'],
  [1958, 'Perceptron', 'Frank Rosenblatt', 'Pierwszy głośny neuron, który sam poprawiał swoje wagi na przykładach. Powstała też maszyna Mark I, z wagami ustawianymi silnikami.', 'siec', 'dwie-cechy'],
  [1969, 'Książka „Perceptrons”', 'Marvin Minsky, Seymour Papert', 'Dowód, że jedna warstwa nie poradzi sobie między innymi z zadaniem XOR. Zainteresowanie sieciami mocno spadło, choć wiele warstw ten problem rozwiązuje.', 'siec', 'warstwy'],
  [1969, 'Kolano w sieci', 'Kunihiko Fukushima', 'Funkcja max(0; z) w sieci rozpoznającej kształty. Jeszcze wcześniej, w 1941 roku, użył jej Alston Householder. Na dobre wróciła około 2010 roku.', 'siec', 'kolano'],
  [1970, 'Nachylenia liczone wstecz', 'Seppo Linnainmaa', 'Praca magisterska z Helsinek z przepisem na nachylenia jednym przebiegiem wstecz. O sieciach nie było w niej ani słowa. Zastosowanie do sieci rozważał w 1974 roku Paul Werbos.', 'mat', 'lancuch'],
  [1973, 'Raport Lighthilla i pierwsza zima', 'James Lighthill', 'Krytyczna ocena badań dla brytyjskiego rządu. Finansowanie sztucznej inteligencji mocno ograniczono na lata. Takie okresy nazwano zimami.', 'swiat', null],
  [1980, 'Neocognitron', 'Kunihiko Fukushima', 'Warstwowa sieć do obrazów wzorowana na wzroku. Przodek sieci splotowych.', 'siec', 'warstwy'],
  [1982, 'Sieć Hopfielda', 'John Hopfield', 'Fizyk pokazał sieć, która odtwarza zapamiętany wzór z jego fragmentu, i sprowadził do tej dziedziny innych fizyków.', 'siec', null],
  [1986, 'Propagacja wsteczna staje się znana', 'David Rumelhart, Geoffrey Hinton, Ronald Williams', 'Sam pomysł był starszy. Ta praca pokazała, że neurony w środku sieci same uczą się użytecznych pomiarów, i przekonała innych.', 'siec', 'lancuch'],
  [1989, 'Odręczne cyfry', 'Yann LeCun i zespół', 'Sieć splotowa uczona propagacją wsteczną czyta kody pocztowe z kopert. Jedno z pierwszych naprawdę praktycznych zastosowań.', 'siec', 'wiele-odpowiedzi'],
  [1989, 'Każdy kształt jest możliwy', 'George Cybenko', 'Dowód, że jedna warstwa ukryta wystarczy do przybliżenia dowolnej ciągłej funkcji. Nie mówi, ile neuronów trzeba ani jak je nauczyć.', 'mat', 'suma'],
  [1990, 'Softmax', 'John Bridle', 'Nazwa i użycie w sieciach. Sam wzór fizycy znali od XIX wieku.', 'mat', 'wiele-odpowiedzi'],
  [1997, 'LSTM', 'Sepp Hochreiter, Jürgen Schmidhuber', 'Sieć z pamięcią, w której nachylenia nie zanikają po kilku słowach. Przez lata podstawa tłumaczenia i rozpoznawania mowy.', 'jezyk', null],
  [1998, 'Podręcznik uczenia z nagrodami', 'Richard Sutton, Andrew Barto', 'Zebranie prac prowadzonych od początku lat 80. Za te prace dostali później Nagrodę Turinga.', 'mat', 'rodzaje'],
  [2003, 'Neuronowy model języka', 'Yoshua Bengio i zespół', 'Sieć przewiduje następne słowo, a przy okazji układa słowa na mapie według podobieństwa.', 'jezyk', 'wektory'],
  [2009, 'ImageNet', 'Fei-Fei Li i zespół', 'Miliony zdjęć podpisanych przez ludzi. Okazało się, że brakowało nie tylko lepszych sieci, ale i danych.', 'swiat', 'rodzaje'],
  [2012, 'AlexNet', 'Alex Krizhevsky, Ilya Sutskever, Geoffrey Hinton', 'Głęboka sieć z kolanami, uczona na dwóch kartach graficznych, wygrywa konkurs ImageNet z ogromną przewagą. Od tego momentu liczy się boom.', 'siec', 'warstwy'],
  [2013, 'word2vec', 'Tomáš Mikolov i zespół', 'Szybki sposób na wektory słów. Słynny przykład: król − mężczyzna + kobieta ląduje blisko słowa królowa.', 'jezyk', 'wektory'],
  [2014, 'Uwaga', 'Dzmitry Bahdanau, Kyunghyun Cho, Yoshua Bengio', 'Przy tłumaczeniu sieć uczy się, na które słowa zdania patrzeć w danej chwili.', 'jezyk', 'uwaga'],
  [2015, 'Obejścia w sieci', 'Kaiming He i zespół', 'Dodanie wejścia do wyniku pozwoliło uczyć sieci mające ponad sto warstw.', 'siec', 'blok'],
  [2016, 'AlphaGo wygrywa z Lee Sedolem', 'David Silver, Demis Hassabis i zespół', 'Połączenie głębokich sieci, przeszukiwania i nauki z nagrodami. W go miało to nastąpić dopiero za wiele lat.', 'swiat', 'rodzaje'],
  [2017, 'Transformer', 'Ashish Vaswani i siedmioro współautorów', 'Praca „Attention Is All You Need”: sama uwaga, bez czytania słowo po słowie. Wśród autorów jest Łukasz Kaiser, absolwent Uniwersytetu Wrocławskiego.', 'jezyk', 'blok'],
  [2018, 'GPT i BERT', 'Alec Radford i zespół, Jacob Devlin i zespół', 'Najpierw nauka na zwykłym tekście bez podpisów, potem dostrojenie do zadania. Ten przepis obowiązuje do dziś.', 'jezyk', 'nastepne-slowo'],
  [2020, 'Prawa skali i GPT-3', 'Jared Kaplan, Tom Brown i zespoły', 'Kara modelu maleje przewidywalnie wraz ze skalą. GPT-3 ma 175 mld wag i wykonuje zadania, do których nikt go osobno nie uczył.', 'jezyk', 'mini-llm'],
  [2020, 'AlphaFold 2', 'John Jumper, Demis Hassabis i zespół', 'Przewidywanie kształtu białek z dokładnością bliską pomiarom w laboratorium.', 'swiat', null],
  [2022, 'ChatGPT', 'zespół OpenAI', 'Model językowy douczony na ocenach ludzi i podany w zwykłym oknie rozmowy. Premiera 30 listopada 2022.', 'jezyk', 'rodzaje'],
  [2024, 'Bielik', 'SpeakLeash i Cyfronet AGH', 'Otwarty polski model językowy tworzony przez społeczność. Pierwsza wersja ukazała się w kwietniu.', 'jezyk', null],
  [2024, 'Dwa Noble', 'John Hopfield i Geoffrey Hinton (fizyka); David Baker, Demis Hassabis i John Jumper (chemia)', 'Fizyka za podstawy sieci neuronowych, chemia za projektowanie białek i przewidywanie ich kształtu.', 'swiat', null],
  [2024, 'Unijny Akt o sztucznej inteligencji', 'Unia Europejska', 'Wchodzi w życie w sierpniu 2024. Obowiązki zależą od ryzyka, jakie niesie zastosowanie.', 'swiat', null],
  [2025, 'Modele, które najpierw rozważają', 'między innymi OpenAI i DeepSeek', 'Nauka z nagrodami za poprawny wynik skłania model do dłuższego rozpisywania rozwiązania przed odpowiedzią.', 'jezyk', 'rodzaje'],
  [2026, 'Agenci przy pracy', 'wiele firm', 'Modele wykonują zadania z wielu kroków, najwięcej w programowaniu. Unia przesuwa część obowiązków z Aktu o sztucznej inteligencji na koniec 2027 roku.', 'swiat', null]];
const widoczne = s => OS.map((z, i) => i).filter(i => s.tor === 'all' || OS[i][4] === s.tor);
// H.2: reguła Rosenblatta
const ZEST = { grupy: [[.15, .2, 0], [.3, .15, 0], [.2, .45, 0], [.4, .35, 0], [.1, .65, 0], [.45, .1, 0], [.85, .8, 1], [.7, .9, 1], [.9, .55, 1], [.6, .7, 1], [.75, .6, 1], [.5, .9, 1]], xor: [[0, 0, 0], [1, 0, 1], [0, 1, 1], [1, 1, 0]].map(q => [.15 + .7 * q[0], .15 + .7 * q[1], q[2]]) };
const zP = (s, d) => s.w1 * d[0] + s.w2 * d[1] + s.b, trafP = s => ZEST[s.zb].filter(d => (zP(s, d) > 0 ? 1 : 0) === d[2]).length;
const zero = zb => ({ zb, w1: 0, w2: 0, b: 0, n: 0, popr: 0, ost: -1 });
const krokP = ({ s }) => { const D = ZEST[s.zb], i = (s.n * 5) % D.length, d = D[i], e = d[2] - (zP(s, d) > 0 ? 1 : 0); s.ost = i; s.n++; if (e) { s.popr++; s.w1 += e * d[0]; s.w2 += e * d[1]; s.b += e * .5; } };
const odn = (id, t) => `<a href="#rozdzial-${id}">${t}</a>`;
Ksiazka.dodatek('historia', {
  nr: 'H', nazwa: 'Historia i ludzie',
  wstep: 'Prawie żaden pomysł z tej książki nie jest nowy. Niektóre czekały na swoją chwilę dwieście lat, inne wymyślono kilka razy.',
  tresc: [
    `<p>Ta historia nie jest prostą drogą w górę. Dwa razy wydawało się, że sieci neuronowe to ślepa uliczka, a ludzie, którzy przy nich zostali, przez lata mieli mało pieniędzy i jeszcze mniej słuchaczy. Przesuwaj oś i zobacz, kiedy powstały klocki, które już znasz.</p>`,
    { przyklad: {
      id: 'os-czasu', etap: 'opowiesc', nazwa: 'Oś czasu', rysunek: 'Oś czasu od 1805 do 2026 roku z czterema torami wydarzeń', naglowek: 'Wybrane wydarzenie',
      pytanie: 'Co jest starsze: schodzenie po nachyleniu, którym uczy się sieci, czy żarówka Edisona?',
      odpowiedz: 'Schodzenie po nachyleniu. Cauchy opisał je w 1847 roku, a Edison pokazał żarówkę w 1879.',
      stan: { i: 7, tor: 'all', byly: [] },
      suwaki: [['i', 'wydarzenie po kolei', 0, OS.length - 1, 1]],
      poZmianie(c) { const w = widoczne(c.s); if (!w.includes(c.s.i)) c.s.i = w.reduce((a, b) => Math.abs(b - c.s.i) < Math.abs(a - c.s.i) ? b : a); },
      przyciski: [{ napis: 'Wszystko', klik: c => { c.s.tor = 'all'; }, wcisniety: c => c.s.tor === 'all' }, ...Object.keys(TORY).map(t => ({ napis: TORY[t][0], klik: c => { c.s.tor = t; c.s.i = widoczne(c.s)[0]; }, wcisniety: c => c.s.tor === t })), { napis: '‹ Wcześniej', klik: ({ s }) => { const w = widoczne(s); s.i = w[Math.max(0, w.indexOf(s.i) - 1)]; } }, { napis: 'Później ›', klik: ({ s }) => { const w = widoczne(s); s.i = w[Math.min(w.length - 1, w.indexOf(s.i) + 1)]; } }],
      dotyk({ s }, i) { s.i = i; },
      rysuj({ s, svg }) {
        if (!s.byly.includes(s.i)) s.byly.push(s.i);
        const H = 300, W = N.rozmiar(svg, H), L = 26, T = Object.keys(TORY), X = r => r < 1940 ? 6 + (r - 1800) / 60 * (L + 22) : L + 44 + (r - 1940) / 88 * (W - L - 56), Y = t => 62 + T.indexOf(t) * 56;
        let t = T.map(k => N.linia(0, Y(k), W, Y(k), 'var(--line)', 1.5) + N.napis(W, Y(k) - 15, TORY[k][0], 'end', `font-weight:600;font-size:12px;fill:${TORY[k][1]}`)).join('') + N.linia(L + 36, 28, L + 36, H - 42, 'var(--soft)', 1.5, 'stroke-dasharray="3 5"');
        t += `<rect x="${X(1974).toFixed(1)}" y="36" width="${(X(1980) - X(1974)).toFixed(1)}" height="${H - 80}" fill="var(--yes)" fill-opacity=".12"/>` + `<rect x="${X(1987).toFixed(1)}" y="36" width="${(X(1993) - X(1987)).toFixed(1)}" height="${H - 80}" fill="var(--yes)" fill-opacity=".12"/>` + N.napis(X(1977), 28, 'zima', 'middle', 'font-size:12px;fill:var(--soft)') + N.napis(X(1990), 28, 'zima', 'middle', 'font-size:12px;fill:var(--soft)');
        for (const r of [1950, 1970, 1990, 2010]) t += N.napis(X(r), H - 22, String(r), 'middle'); t += N.napis(2, H - 22, 'XIX w.', 'start');
        const pkt = OS.map((z, i) => { const razem = OS.filter((q, j) => j < i && q[4] === z[4] && Math.abs(X(q[0]) - X(z[0])) < 6).length; return [X(z[0]), Y(z[4]) + razem * 11]; });
        t += OS.map((z, i) => { const on = i === s.i, w = s.tor === 'all' || z[4] === s.tor; return on ? '' : N.kropka(pkt[i][0], pkt[i][1], 5.5, TORY[z[4]][1], `fill-opacity="${w ? .9 : .18}" stroke="var(--card)" stroke-width="1"`); }).join('');
        const z = OS[s.i], p = pkt[s.i]; t += N.linia(p[0], 40, p[0], H - 40, 'var(--ink)', 1.5) + N.kropka(p[0], p[1], 10, TORY[z[4]][1], 'stroke="var(--ink)" stroke-width="2.5"') + `<rect x="${Math.max(0, Math.min(W - 52, p[0] - 26)).toFixed(1)}" y="${H - 18}" width="52" height="18" rx="5" fill="var(--ink)"/>` + N.napis(Math.max(26, Math.min(W - 26, p[0])), H - 4, String(z[0]), 'middle', 'font-weight:600;fill:var(--inv)');
        svg.innerHTML = t;
        svg._odwroc = ev => { const r = svg.getBoundingClientRect(), x = (ev.clientX - r.left) * W / r.width, y = (ev.clientY - r.top) * H / r.height; let m = 30, k = null; widoczne(s).forEach(i => { const d = Math.hypot(pkt[i][0] - x, pkt[i][1] - y); if (d < m) { m = d; k = i; } }); return k === null ? null : [k, 0]; };
      },
      rachunek({ s }) { const z = OS[s.i]; return `<p class="duzy">${z[0]}: ${z[1]}</p><p><b>${z[2]}</b></p><p>${z[3]}</p>${z[5] ? `<p>W książce: ${odn(z[5], 'rozdział o tym')}</p>` : ''}<p>Obejrzane: ${s.byly.length} z ${OS.length}. Lata przed 1940 są ściśnięte.</p>`; },
      zadania: [
        { tresc: 'Znajdź rok, w którym udowodniono, że jedna warstwa nie wystarczy na schody z dwoma włącznikami.', podpowiedz: 'Tor „Budowa sieci”, koniec lat 60.', wniosek: 'Minsky i Papert mieli rację co do jednej warstwy. Świat usłyszał: „sieci nie działają”.', gotowe: ({ s }) => OS[s.i][1].includes('Perceptrons') },
        { tresc: 'Znajdź Polaka, który opisał grupowanie, zanim dostało nazwę.', podpowiedz: 'Tor „Matematyka i uczenie”, lata 50.', wniosek: 'Steinhaus pisał o podziale ciał materialnych, a nie o danych. Wzór jest ten sam.', gotowe: ({ s }) => OS[s.i][2] === 'Hugo Steinhaus' },
        { tresc: 'Obejrzyj co najmniej 12 wydarzeń.', podpowiedz: 'Przycisk „Później” albo dotykanie kropek.', wniosek: 'Zwróć uwagę na przerwy między pomysłem a chwilą, w której zaczął działać.', gotowe: ({ s }) => s.byly.length >= 12 }],
    } },
    `<h2>Dlaczego pomysły czekają</h2>
<table><tr><th>pomysł</th><th>powstał</th><th>rozpowszechnił się</th><th>czego brakowało</th></tr>
<tr><td>kolano (ReLU)</td><td>1941, 1969</td><td>około 2010</td><td>głębokich sieci, w których widać jego zaletę</td></tr>
<tr><td>nachylenia wstecz</td><td>1970</td><td>1986</td><td>pokazania, że sieć uczy się dzięki nim czegoś ciekawego</td></tr>
<tr><td>sieci splotowe</td><td>1980, 1989</td><td>2012</td><td>danych i kart graficznych</td></tr>
<tr><td>uwaga</td><td>2014</td><td>2017</td><td>odwagi, żeby usunąć całą resztę</td></tr></table>
<p>Potrzebne są trzy rzeczy naraz: <b>pomysł, dane i moc obliczeniowa</b>. W 2012 roku spotkały się po raz pierwszy: propagacja wsteczna z lat 80., zdjęcia ze zbioru ImageNet i karty graficzne do gier.</p>
<h2>Pierwszy zachwyt i pierwsza zima</h2>
<p>Perceptron z 1958 roku miał prostszy przepis na naukę niż nasz. Nie znał nachylenia ani błędu z ułamkami. Patrzył na jeden przykład i jeśli się pomylił, dodawał ten przykład do wag albo go odejmował. Na dwóch rozdzielnych grupach działa świetnie. Sprawdź, co robi na schodach z rozdziału 9.</p>`,
    { przyklad: {
      id: 'perceptron', etap: 'uczy', nazwa: 'Perceptron z 1958 roku', rysunek: 'Mapa z punktami dwóch grup i kreską perceptronu',
      pytanie: 'Perceptron uczy się tylko na pomyłkach. Czy na schodach z dwoma włącznikami kiedyś przestanie się mylić?',
      odpowiedz: 'Nigdy. Po każdej poprawce myli się na innym punkcie i kreska krąży w kółko. Dla grup, które da się rozdzielić prostą, nauka zawsze się kończy, i na to też jest dowód.',
      stan: zero('grupy'),
      suwaki: [], przyciski: [{ napis: 'Dwie grupy', klik: c => { c.stop(); Object.assign(c.s, zero('grupy')); }, wcisniety: c => c.s.zb === 'grupy' }, { napis: 'Schody (XOR)', klik: c => { c.stop(); Object.assign(c.s, zero('xor')); }, wcisniety: c => c.s.zb === 'xor' }, { napis: 'Jeden przykład', klik: krokP }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { krokP(c); return trafP(c.s) < ZEST[c.s.zb].length && c.s.n < 400; }, 90) }],
      rysuj({ s, svg }) {
        const D = ZEST[s.zb];
        N.mapa(svg, { h: 330, x: [0, 1, .5], y: [0, 1, .5], xl: s.zb === 'xor' ? 'włącznik na dole' : 'cecha 1', yl: s.zb === 'xor' ? 'włącznik na górze' : 'cecha 2', tlo: (x, y) => s.n ? [zP(s, [x, y]) > 0 ? 0 : 1, .16] : [0, 0], rysuj: q => q.prosta(s.w1, s.w2, s.b, 'var(--hot)', 4) + D.map((d, i) => (i === s.ost ? N.kropka(q.X(d[0]), q.Y(d[1]), 15, 'none', 'stroke="var(--ink)" stroke-width="2.5"') : '') + N.znak(d[2] ? 0 : 1, q.X(d[0]), q.Y(d[1]), 8)).join('') });
      },
      rachunek: ({ s }) => `<p>Jeśli powinno być „tak”, a wyszło „nie”: dodaj przykład do wag. W odwrotnej sytuacji odejmij. Jeśli trafił, nic nie rób.</p><p class="f">w = (${N.f(s.w1)}; ${N.f(s.w2)}), b = ${N.f(s.b)}</p><p class="duzy">Trafione: ${s.n ? trafP(s) : 0} z ${ZEST[s.zb].length}</p><p>Obejrzane przykłady: ${s.n}, poprawki: ${s.popr}. Czarne kółko to ostatni przykład.</p>`,
      zadania: [
        { tresc: 'Naucz perceptron bezbłędnie rozdzielać dwie grupy.', podpowiedz: 'Naciśnij Run.', wniosek: 'Tyle umiał w 1958 roku i to wystarczyło, żeby zapowiadać myślące maszyny.', gotowe: ({ s }) => s.zb === 'grupy' && s.n > 0 && trafP(s) === 12 },
        { tresc: 'Daj mu schody i co najmniej 100 przykładów.', podpowiedz: 'Przycisk „Schody (XOR)”, potem Run.', wniosek: 'Krąży bez końca. Rozwiązanie, czyli druga warstwa, było znane, ale nikt nie umiał jej dobrze uczyć.', gotowe: ({ s }) => s.zb === 'xor' && s.n >= 100 }],
    } },
    `<h2>Ludzie</h2>
<p>Za każdym z tych nazwisk stoją zespoły i poprzednicy, a o pierwszeństwo wciąż toczą się spory. Lista pokazuje, kto kojarzy się z klockami tej książki.</p>
<table><tr><th>kto</th><th>z czym się kojarzy</th></tr>
<tr><td><b>Warren McCulloch, Walter Pitts</b></td><td>neuron jako suma z progiem (${odn('kolano', '4')})</td></tr>
<tr><td><b>Claude Shannon</b></td><td>miara informacji i zgadywanie następnej litery (${odn('procenty', '8')}, ${odn('rodzaje', '13')})</td></tr>
<tr><td><b>Frank Rosenblatt</b></td><td>perceptron, czyli neuron, który się uczy (${odn('dwie-cechy', '7')})</td></tr>
<tr><td><b>Marvin Minsky, Seymour Papert</b></td><td>granice jednej warstwy (${odn('warstwy', '9')})</td></tr>
<tr><td><b>Kunihiko Fukushima</b></td><td>kolano w sieci i pierwsza sieć splotowa (${odn('kolano', '4')})</td></tr>
<tr><td><b>Seppo Linnainmaa, Paul Werbos</b></td><td>nachylenia liczone wstecz, zanim stały się modne (${odn('lancuch', '6')})</td></tr>
<tr><td><b>Geoffrey Hinton</b></td><td>propagacja wsteczna, głębokie sieci, Nobel z fizyki 2024. Dziś głośno ostrzega przed zagrożeniami (${odn('lancuch', '6')})</td></tr>
<tr><td><b>Yann LeCun</b></td><td>sieci splotowe i odręczne cyfry. Do katastroficznych prognoz odnosi się sceptycznie (${odn('wiele-odpowiedzi', '11')})</td></tr>
<tr><td><b>Yoshua Bengio</b></td><td>neuronowy model języka i uwaga. Kieruje międzynarodowym raportem o bezpieczeństwie (${odn('wektory', '14')}, ${odn('uwaga', '16')})</td></tr>
<tr><td><b>Sepp Hochreiter, Jürgen Schmidhuber</b></td><td>zanikające nachylenia i sieć z pamięcią LSTM (${odn('lancuch', '6')})</td></tr>
<tr><td><b>Richard Sutton, Andrew Barto</b></td><td>uczenie z nagrodami, Nagroda Turinga ogłoszona w 2025 roku (${odn('rodzaje', '13')})</td></tr>
<tr><td><b>Fei-Fei Li</b></td><td>ImageNet, czyli dowód, że dane są równie ważne jak model (${odn('rodzaje', '13')})</td></tr>
<tr><td><b>Demis Hassabis, John Jumper</b></td><td>AlphaGo i AlphaFold, Nobel z chemii 2024 (razem z Davidem Bakerem)</td></tr>
<tr><td><b>Ashish Vaswani i współautorzy</b></td><td>Transformer, podstawa dzisiejszych modeli językowych (${odn('blok', '17')})</td></tr>
<tr><td><b>Joy Buolamwini, Timnit Gebru</b></td><td>pomiar, jak nierówno mylą się systemy rozpoznające twarze (<a href="#perspektywy">Problemy i perspektywy</a>)</td></tr></table>
<p>Hinton, LeCun i Bengio dostali razem Nagrodę Turinga za rok 2018. Dziś różnią się w ocenie zagrożeń. Warto o tym pamiętać, gdy ktoś mówi „eksperci uważają”.</p>
<h2>Polskie wątki</h2>
<ul><li><b>Hugo Steinhaus</b> opisał ideę k-średnich w 1956 roku, w biuletynie Polskiej Akademii Nauk</li>
<li><b>Ryszard Tadeusiewicz</b> z AGH napisał „Sieci neuronowe” (1993), książkę, na której uczyły się u nas roczniki informatyków</li>
<li><b>Łukasz Kaiser</b> jest współautorem pracy o Transformerze</li>
<li><b>Wojciech Zaremba</b> współzakładał OpenAI</li>
<li><b>Bielik</b> powstał z oddolnego projektu SpeakLeash we współpracy z Cyfronetem AGH, a <b>PLLuM</b> to polski model rozwijany przez uczelnie i instytuty na zlecenie państwa</li></ul>
<h2>Trzy lekcje z tej historii</h2>
<ul><li><b>Prawdziwe ograniczenie i koniec drogi to nie to samo.</b> XOR obalił jedną warstwę, a nie sieci.</li>
<li><b>Obietnice szkodzą.</b> Obie zimy przyszły po zapowiedziach, których nie dało się spełnić.</li>
<li><b>Proste pomysły wygrywają, gdy rośnie skala.</b> Krok, łańcuch i kolano mają po kilkadziesiąt lat i nadal pracują.</li></ul>
<h2>Cała oś na liście</h2>
<table><tr><th>rok</th><th>co</th><th>kto</th></tr>${OS.map(z => `<tr><td>${z[0]}</td><td>${z[5] ? odn(z[5], z[1]) : z[1]}</td><td>${z[2]}</td></tr>`).join('')}</table>
<h2>Źródła</h2>
<ul class="zrodla"><li>J. Schmidhuber, <a href="https://arxiv.org/abs/1404.7828">Deep Learning in Neural Networks: An Overview</a> (2014)</li><li>C. Lemaréchal, <a href="https://ems.press/books/dms/251/4938">Cauchy and the Gradient Method</a> (2012)</li><li>Komitet Noblowski, <a href="https://www.nobelprize.org/prizes/physics/2024/summary/">Nagroda Nobla z fizyki 2024</a></li><li>ACM, <a href="https://www.acm.org/media-center/2025/march/turing-award-2024">Nagroda Turinga 2024</a> oraz <a href="https://www.acm.org/articles/bulletins/2024/october/geoffrey-hinton-nobel-prize">Nagroda Turinga 2018</a></li><li>Wikipedia: <a href="https://en.wikipedia.org/wiki/K-means_clustering">k-means</a>, <a href="https://en.wikipedia.org/wiki/Rectified_linear_unit">ReLU</a></li></ul>
<p class="zrodlo">Wybór jest subiektywny i pomija wiele ważnych prac. Część dat i nazwisk podajemy z wiedzy ogólnej, bez osobnego przypisu.</p>`],
});
// Krótkie tło w rozdziałach
Ksiazka.tlo({
  prosta: 'Dopasowywanie prostej do danych nosi nazwę regresji. Słowo pochodzi od Francisa Galtona, który w latach 80. XIX wieku badał wzrost rodziców i dzieci i zauważył „cofanie się” do średniej.',
  blad: 'Średnią z kwadratów zawdzięczamy astronomom i geodetom. Legendre opisał ją w 1805 roku, a Gauss twierdził, że znał ją dziesięć lat wcześniej.',
  krok: 'Krok przeciwny do nachylenia opisał Cauchy w 1847 roku. Dzisiejsze modele uczą się ulepszoną wersją tego samego pomysłu.',
  kolano: 'Pierwszy matematyczny neuron z 1943 roku miał próg zamiast kolana. Funkcję max(0; z) stosowano już w latach 40. i 60., ale na dobre przyjęła się dopiero około 2010 roku.',
  suma: 'Dowód, że z odpowiednio wielu neuronów da się złożyć dowolny ciągły kształt, podał w 1989 roku George Cybenko, dla innej funkcji aktywacji niż kolano.',
  lancuch: 'Liczenie nachyleń wstecz opisał w 1970 roku fiński student Seppo Linnainmaa, bez związku z sieciami. Rozgłos dała temu praca Rumelharta, Hintona i Williamsa z 1986 roku.',
  'dwie-cechy': 'Taki neuron, i to uczący się sam, pokazał w 1958 roku Frank Rosenblatt. Nazwał go perceptronem. Możesz go uruchomić na stronie z historią.',
  procenty: 'Krzywą S wymyślił w XIX wieku Pierre-François Verhulst, żeby opisać wzrost ludności. Mierzenie niespodzianki logarytmem to pomysł Claude’a Shannona z 1948 roku.',
  warstwy: 'Zadanie ze schodami, czyli XOR, stało się sławne dzięki książce Minsky’ego i Paperta z 1969 roku. Uznano je za dowód słabości sieci, choć druga warstwa je rozwiązuje.',
  'nowe-dane': 'Sprawdzanie modelu na odłożonych danych uporządkował w 1974 roku statystyk Mervyn Stone. O tym, kiedy dokładnie przerwać naukę sieci, Lutz Prechelt napisał w 1998 roku pracę „Early Stopping, But When?”.',
  'wiele-odpowiedzi': 'Nazwę softmax wprowadził około 1990 roku John Bridle. W tym samym czasie zespół Yanna LeCuna uczył sieć czytać odręczne cyfry.',
  grupowanie: 'Ideę opisał w 1956 roku Hugo Steinhaus. Rok później niezależnie zrobił to Stuart Lloyd w firmie telefonicznej, ale opublikował pracę dopiero w 1982 roku.',
  rodzaje: 'Uczenie z nagrodami rozwinęli od lat 80. Richard Sutton i Andrew Barto. Zgadywanie następnej litery to z kolei stara zabawa Claude’a Shannona, który mierzył nią przewidywalność języka.',
});
}

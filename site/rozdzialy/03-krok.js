{
const DANE = [[1, 3], [2, 6], [3, 9]];
const blad = a => DANE.reduce((s, q) => s + (a * q[0] - q[1]) ** 2, 0) / 3, nachylenie = a => DANE.reduce((s, q) => s + 2 * (a * q[0] - q[1]) * q[0], 0) / 3;
const krok = c => { const s = c.s; s.slad.push(s.a); s.a -= s.tempo * nachylenie(s.a); s.n++; };
// 3.2: sześć paragonów do nauki, dwa odłożone na sprawdzian
const NAUKA = [[1, 4], [2, 5], [4, 13], [5, 14], [7, 22], [8, 23]], TEST = [[3, 10], [6, 17]];
const eD = (D, a) => D.reduce((s, q) => s + (a * q[0] - q[1]) ** 2, 0) / D.length, krokE = ({ s }) => { s.a -= .01 * NAUKA.reduce((x, q) => x + 2 * (s.a * q[0] - q[1]) * q[0], 0) / 6; s.n++; };
const ETAPY = [['Nauka', 'ksiazka', 'wagi się', 'zmieniają'], ['Sprawdzian', 'linijka', 'wagi stoją,', 'liczymy błąd'], ['Praca', 'zarowka', 'wagi stoją,', 'prawdy brak']];
Ksiazka.rozdzial('krok', {
  wstep: 'Komputer nie widzi wykresu i nie ma wyczucia. Umie za to sprawdzić, co stanie się z błędem, gdy odrobinę poruszy pokrętłem. To wystarczy, żeby się uczyć.',
  tresc: [
    `<p>Dla jasności zostawmy jedno pokrętło: taksówka bez opłaty startowej, więc <b>y = a · x</b>. Trzy przejazdy kosztowały po 3 zł za kilometr, ale model o tym nie wie.</p>
<p>Policzmy błąd dla każdego możliwego a i narysujmy go. Wychodzi dolina. Na dnie leży dobra odpowiedź, a po obu stronach błąd rośnie. Obecne ustawienie modelu to kulka na zboczu.</p>
<p>Kulka nie widzi dna. Wyczuwa tylko, jak pochylone jest zbocze dokładnie pod nią. I na tej podstawie robi krok.</p>`,
    { przyklad: {
      id: 'kulka', etap: 'uczy', nazwa: 'Kulka w dolinie błędu', rysunek: 'Dolina błędu, kulka i styczna pokazująca nachylenie',
      pytanie: 'Kulka czuje tylko pochylenie zbocza pod sobą. Skąd ma wiedzieć, w którą stronę i jak daleko pójść?',
      odpowiedz: 'Idzie przeciwnie do nachylenia, bo nachylenie wskazuje pod górę. Długość kroku to tempo razy nachylenie, więc na stromym zboczu krok jest długi, a przy dnie sam się skraca.',
      stan: { a: .5, tempo: .02, n: 0, slad: [] },
      suwaki: [['a', 'a: zł za kilometr (start)', 0, 6, .1], ['tempo', 'tempo nauki', .01, .25, .01]],
      poZmianie(c, k) { if (k === 'a') { c.stop(); c.s.n = 0; c.s.slad = []; } },
      przyciski: [{ napis: 'Jeden krok', klik: krok }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { krok(c); return !(blad(c.s.a) < .001 || c.s.n >= 60 || Math.abs(c.s.a) > 50); }, 300) }],
      rysuj({ s, svg }) {
        const e = blad(s.a), g = nachylenie(s.a);
        N.wykres(svg, { x: [0, 6, 1], y: [0, 45, 15], xl: 'a', yl: 'błąd', rysuj: q => q.krzywa(blad, 'var(--soft)', 3) + N.linia(q.X(s.a - .8), q.Y(e - .8 * g), q.X(s.a + .8), q.Y(e + .8 * g), 'var(--knee)', 3) + s.slad.slice(-15).map(a => N.kropka(q.X(a), q.Y(blad(a)), 4, 'var(--line)')).join('') + N.kropka(q.X(s.a), q.Y(e), 9, 'var(--hot)') });
      },
      rachunek({ s }) {
        const g = nachylenie(s.a), h = .01, e = blad(s.a), e2 = blad(s.a + h);
        return `<p>Trąć pokrętło a o 0,01: błąd zmieni się z ${N.f(e, 3)} na ${N.f(e2, 3)}.</p><p class="f">nachylenie ≈ ${N.f(e2 - e, 4)} : 0,01 = ${N.f((e2 - e) / h, 1)}</p><p>Wzór daje to bez trącania: <b>${N.f(g, 1)}</b></p><p class="f">nowe a = ${N.f(s.a)} − ${N.f(s.tempo)} · ${N.p(+g.toFixed(1))} = ${N.f(s.a - s.tempo * g)}</p><p>Zrobione kroki: ${s.n}. Błąd teraz: ${N.f(e, 3)}.</p>`;
      },
      zadania: [
        { tresc: 'Zejdź z błędem poniżej 0,01 w najwyżej 5 krokach.', podpowiedz: 'Naciśnij „Od nowa” i zwiększ tempo, ale nie do końca.', wniosek: 'Dobre tempo robi różnicę między kilkoma a kilkudziesięcioma krokami.', gotowe: ({ s }) => s.n > 0 && s.n <= 5 && blad(s.a) < .01 },
        { tresc: 'Doprowadź do wybuchu: niech błąd rośnie z kroku na krok.', podpowiedz: 'Ustaw największe tempo i klikaj „Jeden krok”.', wniosek: 'Kierunek jest dobry, ale kulka za każdym razem przeskakuje dolinę i ląduje wyżej.', gotowe: ({ s }) => s.n >= 3 && blad(s.a) > 50 }],
    } },
    `<h2>Nachylenie, czyli co się stanie, gdy trącę</h2>
<p>Zwiększ a o 0,01 i zobacz, o ile zmienił się błąd. Podziel jedno przez drugie. To jest <b>nachylenie</b>:</p>
<ul><li><b>ujemne:</b> większe a zmniejsza błąd, więc trzeba iść w prawo</li><li><b>dodatnie:</b> większe a zwiększa błąd, więc trzeba iść w lewo</li><li><b>bliskie zera:</b> jesteś na płaskim, zwykle przy dnie</li></ul>
<p>W szkole nazywa się to pochodną. Trącanie działa zawsze, ale jest wolne: przy miliardzie wag trzeba by miliard razy przeliczyć cały model. Dlatego używa się wzoru, który daje ten sam wynik od razu. Dla naszego błędu to średnia z 2 · różnica · x.</p>
<p>Fioletowa linia w przykładzie to <b>styczna</b>: prosta o tym samym nachyleniu co krzywa w tym punkcie. Jak długo można jej wierzyć i skąd wiadomo, że dno jest blisko, sprawdzisz w <a href="#krajobraz">Krajobrazie błędu</a>.</p>
<h2>Krok nauki</h2>
<p class="wzor">nowa waga = stara waga − tempo · nachylenie</p>
<p>Minus bierze się stąd, że nachylenie pokazuje pod górę, a my chcemy w dół. <b>Tempo</b> to jedyna liczba, którą wybiera człowiek:</p>
<ul><li>za małe: kulka drepcze i nauka trwa wieki</li><li>dobre: kilka długich kroków, potem coraz krótsze</li><li>za duże: kulka przeskakuje dolinę i błąd wybucha</li></ul>
<h2>Trzy etapy życia modelu</h2>
<p>Do tej pory model tylko się uczył. W prawdziwym zastosowaniu to dopiero początek, a dalsze etapy rządzą się innymi prawami:</p>
<table><tr><th></th><th>nauka</th><th>sprawdzian</th><th>praca</th></tr><tr><td>co dostaje</td><td>paragony z ceną</td><td>inne paragony z ceną</td><td>same kilometry</td></tr><tr><td>czy liczymy błąd</td><td>tak</td><td>tak</td><td>nie, prawdy nie znamy</td></tr><tr><td>czy wagi się zmieniają</td><td><b>tak</b></td><td>nie</td><td>nie</td></tr><tr><td>jak często</td><td>tysiące kroków</td><td>co jakiś czas</td><td>przy każdym pytaniu</td></tr></table>
<p>Najważniejszy jest trzeci wiersz. Poza nauką wagi są <b>zamknięte na kłódkę</b>. Model, który pracuje, tylko podstawia liczby do gotowego wzoru.</p>
<p>Na sprawdzian trzeba odłożyć osobne paragony. Gdyby pytać o te same, na których model się uczył, nie wiedzielibyśmy, czy zrozumiał cennik, czy po prostu zapamiętał kwoty.</p>
<p>Skąd wiadomo, kiedy skończyć naukę, i co dzieje się przed nią i po niej, pokazuje na jednym przykładzie rozdział <a href="#rozdzial-nowe-dane">Od problemu do decyzji</a>.</p>`,
    { przyklad: {
      id: 'trzy-etapy', etap: 'wszystkie', nazwa: 'Nauka, sprawdzian, praca', rysunek: 'Prosta modelu z paragonami widocznymi na danym etapie',
      pytanie: 'Model pracuje już od miesiąca i wycenił tysiąc kursów. O ile zmieniła się przez ten czas jego waga?',
      odpowiedz: 'O nic. Używanie nie uczy. Żeby model skorzystał z nowych paragonów, trzeba wrócić do etapu nauki i wykonać kolejne kroki.',
      stan: { e: 0, a: .5, n: 0, x: 5 },
      suwaki: [['x', 'pytanie: ile kosztuje tyle kilometrów?', 1, 30, 1, s => s.e === 2]],
      przyciski: [...ETAPY.map((t, i) => ({ napis: `${i + 1}. ${t[0]}`, klik: c => { c.stop(); c.s.e = i; }, wcisniety: c => c.s.e === i })), { napis: 'Jeden krok', widac: s => s.e === 0, klik: krokE }, { napis: c => c.biegnie ? 'Pauza' : 'Run', widac: s => s.e === 0, klik: c => c.biegnij(() => { krokE(c); return c.s.n < 200 && Math.abs(c.s.a - 474 / 159) > .002; }, 350) }],
      obrazy: [['droga', 'Gdzie jesteś', 'Trzy etapy z kłódkami: nauka, sprawdzian, praca', 'caly']],
      rysuj({ s, svg, o }) {
        const D = s.e === 0 ? NAUKA : s.e === 1 ? TEST : [], M = s.e === 2 ? 30 : 10, k = s.e === 1 ? 2 : 0;
        N.wykres(svg, { h: 290, x: [0, M, M / 5], y: [0, M * 3.5 > 40 ? 100 : 40, M > 10 ? 25 : 10], xl: 'kilometry', yl: 'zł', rysuj: q => (s.e === 2 ? `<rect x="${q.X(1).toFixed(1)}" y="${q.Y(100).toFixed(1)}" width="${(q.X(8) - q.X(1)).toFixed(1)}" height="${(q.Y(0) - q.Y(100)).toFixed(1)}" fill="var(--yes)" fill-opacity=".14"/>` : '') + q.krzywa(x => s.a * x, 'var(--hot)', 4) + D.map(r => N.linia(q.X(r[0]), q.Y(r[1]), q.X(r[0]), q.Y(s.a * r[0]), 'var(--neg)', 3) + N.znak(k, q.X(r[0]), q.Y(r[1]), 7)).join('') + (s.e === 2 ? N.linia(q.X(s.x), q.Y(0), q.X(s.x), q.Y(s.a * s.x), 'var(--ink)', 2, N.kreski) + N.kropka(q.X(s.x), q.Y(s.a * s.x), 9, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') : '') });
        const W = N.rozmiar(o.droga, 150), g = 16, b = (W - 2 * g) / 3;
        o.droga.innerHTML = ETAPY.map((t, i) => { const x = i * (b + g), tu = s.e === i, m = x + b / 2, ot = i === 0; return `<rect x="${(x + 1.5).toFixed(1)}" y="2" width="${(b - 3).toFixed(1)}" height="144" rx="12" fill="${tu ? 'var(--pole)' : 'none'}" stroke="${tu ? 'var(--hot)' : 'var(--line)'}" stroke-width="${tu ? 3 : 1.5}"/>` + N.ikona(t[1], m - 32, 12, 28) + `<g transform="translate(${(m + 6).toFixed(1)} 12)" fill="none" stroke="${ot ? 'var(--knee)' : 'var(--ink)'}" stroke-width="2.2" stroke-linecap="round"><path d="${ot ? 'M6 13V8a6 6 0 0 1 11.5-2.4' : 'M6 13V8a6 6 0 0 1 12 0v5'}"/><rect x="3" y="13" width="18" height="13" rx="3" fill="${ot ? 'none' : 'var(--ink)'}"/></g>` + N.napis(m, 64, t[0], 'middle', 'font-weight:600;font-size:14px') + N.napis(m, 84, t[2], 'middle', 'font-size:12px;fill:var(--soft)') + N.napis(m, 99, t[3], 'middle', 'font-size:12px;fill:var(--soft)') + N.napis(m, 130, `a = ${N.f(s.a)}`, 'middle', 'font-weight:600;font-size:14px') + (i < 2 ? N.napis(x + b + g / 2, 80, '›', 'middle', 'font-size:22px;fill:var(--soft)') : ''); }).join('');
      },
      rachunek({ s }) {
        if (s.e === 2) return `<p>Pytanie: ${s.x} km.</p><p class="f">cena = ${N.f(s.a)} · ${s.x} = ${N.f(s.a * s.x, 1)} zł</p><p>Paragonu za ten kurs nie ma, więc błędu nie policzysz. Waga stoi.</p><p>${s.x > 8 ? '<b>Uwaga:</b> model uczył się tylko na trasach od 1 do 8 km (niebieski pas). Dalej zgaduje, a sprawdzian tego nie obejmował.' : 'Niebieski pas to trasy, na których model się uczył.'}</p>`;
        const D = s.e ? TEST : NAUKA;
        return `<table class="licz"><tr><th>km</th><th>model</th><th>prawda</th><th>różnica</th></tr>${D.map(r => `<tr><td>${r[0]}</td><td>${N.f(s.a * r[0], 1)}</td><td>${r[1]}</td><td>${N.f(s.a * r[0] - r[1], 1)}</td></tr>`).join('')}</table><p class="f">Błąd ${s.e ? 'na sprawdzianie' : 'w nauce'} = ${N.f(eD(D, s.a))}</p>${s.e ? `<p>Tych dwóch paragonów model nigdy nie widział. W nauce miał błąd ${N.f(eD(NAUKA, s.a))}. Porównaj obie liczby.</p>` : `<p>Zrobione kroki: ${s.n}. Dwa paragony leżą odłożone na sprawdzian.</p>`}`;
      },
      zadania: [
        { tresc: 'Nauka: zejdź z błędem poniżej 1,05.', podpowiedz: 'Naciśnij Run. Lepiej niż 0,99 się nie da.', wniosek: 'Waga doszła mniej więcej do 3 zł za kilometr.', gotowe: ({ s }) => s.e === 0 && eD(NAUKA, s.a) < 1.05 },
        { tresc: 'Sprawdzian: po nauce sprawdź model na odłożonych paragonach.', podpowiedz: 'Kliknij „2. Sprawdzian” i porównaj błąd z tym z nauki.', wniosek: 'Podobny błąd w nauce i na sprawdzianie to dobry znak: model złapał cennik, a nie konkretne kwoty.', gotowe: ({ s }) => s.e === 1 && eD(NAUKA, s.a) < 1.05 },
        { tresc: 'Praca: zapytaj wyuczony model o trasę dłuższą niż 15 km.', podpowiedz: 'Kliknij „3. Praca” i przesuń suwak.', wniosek: 'Odpowiedział bez wahania, choć takich tras nie widział. Model sam nie ostrzeże, że wychodzi poza to, co zna.', gotowe: ({ s }) => s.e === 2 && s.x > 15 && eD(NAUKA, s.a) < 1.05 },
        { tresc: 'Wyślij do pracy model, który nie zrobił ani jednego kroku nauki.', podpowiedz: '„Od nowa”, a potem od razu „3. Praca”.', wniosek: 'On też odpowiada, tylko głupio. Dlatego sprawdzian jest osobnym etapem, a nie ozdobą.', gotowe: ({ s }) => s.e === 2 && s.n === 0 }],
    } },
    `<h2>Jak to czytać w tej książce</h2>
<p>Pod tytułem każdego przykładu jest napis <b>Etap</b>. Mówi, co się w nim dzieje z wagami: ustawiasz je Ty, ustawia je komputer albo są już gotowe i tylko ich używasz.</p>
<h2>To samo w Javie</h2>
<pre>double nachylenie(double[][] dane, double a) {
    double suma = 0;
    for (double[] d : dane) {
        suma += 2 * (a * d[0] - d[1]) * d[0];
    }
    return suma / dane.length;
}

double ucz(double[][] dane, double a, double tempo, int kroki) {
    for (int i = 0; i &lt; kroki; i++) {
        a -= tempo * nachylenie(dane, a);
    }
    return a;
}

// po nauce waga jest zapisana na stałe: rekordu nie da się zmienić
record Taksowka(double a) {
    double cena(double km) {
        return a * km;
    }
}</pre>
<p>Metoda <code>ucz</code> działa raz i zwraca wagę. Obiekt <code>Taksowka</code> tylko z niej korzysta. W dużych systemach to zwykle dwa osobne programy, a między nimi leży plik z wagami.</p>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Większe tempo to szybsza nauka”. Tylko do pewnej granicy. Za nią nauka nie zwalnia, lecz się rozpada.</p></div>`],
  zabierasz: '<p><b>Nachylenie</b> mówi, w którą stronę i jak mocno zmienia się błąd, gdy ruszysz jedno pokrętło. <b>Krok nauki</b>: stara waga minus tempo razy nachylenie.</p><p>Umiesz już nauczyć komputer prostej. Ale parking z darmowymi godzinami prostą nie jest.</p>',
  pojecia: [['Nachylenie (pochodna)', 'O ile zmieni się błąd, gdy odrobinę zwiększysz jedną wagę, w przeliczeniu na jednostkę.'], ['Tempo nauki', 'Liczba, przez którą mnożymy nachylenie, żeby ustalić długość kroku. Po angielsku learning rate.'], ['Krok nauki', 'Jedna poprawka wag. Powtarzana wiele razy sprowadza błąd w dół. Cała metoda to spadek gradientu.'], ['Etap nauki', 'Jedyny etap, w którym wagi się zmieniają. Po angielsku training.'], ['Sprawdzian', 'Ocena gotowego modelu na przykładach, których nie widział w nauce. Wagi się nie zmieniają. Po angielsku test.'], ['Praca modelu', 'Odpowiadanie na nowe pytania przy stałych wagach. Po angielsku inference.']],
  wzory: [['Nachylenie z trącenia', 'nachylenie ≈ (błąd(a + 0,01) − błąd(a)) : 0,01'], ['Krok nauki', 'nowa waga = stara waga − tempo · nachylenie']],
});
}

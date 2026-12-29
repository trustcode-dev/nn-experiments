{
const DANE = [[1, 3], [2, 6], [3, 9]];
const blad = a => DANE.reduce((s, q) => s + (a * q[0] - q[1]) ** 2, 0) / 3, nachylenie = a => DANE.reduce((s, q) => s + 2 * (a * q[0] - q[1]) * q[0], 0) / 3;
const krok = c => { const s = c.s; s.slad.push(s.a); s.a -= s.tempo * nachylenie(s.a); s.n++; };
Ksiazka.rozdzial('krok', {
  wstep: 'Komputer nie widzi wykresu i nie ma wyczucia. Umie za to sprawdzić, co stanie się z błędem, gdy odrobinę poruszy pokrętłem. To wystarczy, żeby się uczyć.',
  tresc: [
    `<p>Dla jasności zostawmy jedno pokrętło: taksówka bez opłaty startowej, więc <b>y = a · x</b>. Trzy przejazdy kosztowały po 3 zł za kilometr, ale model o tym nie wie.</p>
<p>Policzmy błąd dla każdego możliwego a i narysujmy go. Wychodzi dolina. Na dnie leży dobra odpowiedź, a po obu stronach błąd rośnie. Obecne ustawienie modelu to kulka na zboczu.</p>
<p>Kulka nie widzi dna. Wyczuwa tylko, jak pochylone jest zbocze dokładnie pod nią. I na tej podstawie robi krok.</p>`,
    { przyklad: {
      id: 'kulka', nazwa: 'Kulka w dolinie błędu', rysunek: 'Dolina błędu, kulka i styczna pokazująca nachylenie',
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
<h2>Krok nauki</h2>
<p class="wzor">nowa waga = stara waga − tempo · nachylenie</p>
<p>Minus bierze się stąd, że nachylenie pokazuje pod górę, a my chcemy w dół. <b>Tempo</b> to jedyna liczba, którą wybiera człowiek:</p>
<ul><li>za małe: kulka drepcze i nauka trwa wieki</li><li>dobre: kilka długich kroków, potem coraz krótsze</li><li>za duże: kulka przeskakuje dolinę i błąd wybucha</li></ul>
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
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Większe tempo to szybsza nauka”. Tylko do pewnej granicy. Za nią nauka nie zwalnia, lecz się rozpada.</p></div>`],
  zabierasz: '<p><b>Nachylenie</b> mówi, w którą stronę i jak mocno zmienia się błąd, gdy ruszysz jedno pokrętło. <b>Krok nauki</b>: stara waga minus tempo razy nachylenie.</p><p>Umiesz już nauczyć komputer prostej. Ale parking z darmowymi godzinami prostą nie jest.</p>',
  pojecia: [['Nachylenie (pochodna, gradient)', 'O ile zmieni się błąd, gdy odrobinę zwiększysz jedną wagę. Zestaw nachyleń dla wszystkich wag to gradient.'], ['Tempo nauki', 'Liczba, przez którą mnożymy nachylenie, żeby ustalić długość kroku. Po angielsku learning rate.'], ['Krok nauki', 'Jedna poprawka wag. Powtarzana wiele razy sprowadza błąd w dół. Cała metoda to spadek gradientu.']],
  wzory: [['Nachylenie z trącenia', 'nachylenie ≈ (błąd(a + 0,01) − błąd(a)) : 0,01'], ['Krok nauki', 'nowa waga = stara waga − tempo · nachylenie']],
});
}

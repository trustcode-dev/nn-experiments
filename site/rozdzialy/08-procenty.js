{
const EGZ = [[.5, 0], [1, 0], [1.5, 0], [2.5, 0], [3, 0], [3.5, 1], [4.5, 0], [5, 1], [5.5, 1], [6, 1], [7, 1], [8, 1], [9, 1]];
const sr = [44, 17], sk = [5.5, 2]; // środek i skala: dziób długość, wysokość
const PT = PINGWINY.filter(p => p[0] < 2).map(p => [p[1], p[2], p[0], (p[1] - sr[0]) / sk[0], (p[2] - sr[1]) / sk[1]]);
const zS = (s, d, w) => s.w1 * (d - sr[0]) / sk[0] + s.w2 * (w - sr[1]) / sk[1] + s.b, traf = s => PT.filter(p => (zS(s, p[0], p[1]) > 0 ? 1 : 0) === p[2]).length;
const strata = s => PT.reduce((a, p) => { const q = N.esy(s.w1 * p[3] + s.w2 * p[4] + s.b); return a - Math.log(Math.max(1e-9, p[2] ? q : 1 - q)); }, 0) / PT.length;
const krok = ({ s }) => { let a = 0, b = 0, c = 0; for (const p of PT) { const e = (N.esy(s.w1 * p[3] + s.w2 * p[4] + s.b) - p[2]) / PT.length; a += e * p[3]; b += e * p[4]; c += e; } s.w1 -= s.tempo * a; s.w2 -= s.tempo * b; s.b -= s.tempo * c; s.n++; s.hist.push([s.n, strata(s)]); };
Ksiazka.rozdzial('procenty', {
  wstep: '„Na pewno” i „chyba” to nie to samo. Zamienimy sumę neuronu na procent pewności, nauczymy się karać za pewność nie na miejscu i rozróżnimy dwa gatunki prawdziwych pingwinów.',
  tresc: [
    `<p>Ile godzin trzeba się uczyć, żeby zdać? Ktoś zdał po 3,5 godziny, ktoś inny oblał po 4,5. Uczciwa odpowiedź to nie „tak” albo „nie”, tylko szansa.</p>
<p>Suma neuronu może być dowolna: −30, 0, 250. Potrzebujemy czegoś, co wciśnie ją między 0 a 100%. Robi to <b>krzywa S</b>, po angielsku sigmoid:</p>
<ul><li>suma 0 daje równo 50%, czyli „nie wiem”</li><li>suma 2 daje około 88%, a suma −2 około 12%</li><li>dalej krzywa się kładzie: do 100% zbliża się, ale nigdy go nie osiąga</li></ul>`,
    { przyklad: {
      id: 'egzamin', etap: 'reka', nazwa: 'Godziny nauki i szansa na zdanie', rysunek: 'Krzywa S: szansa zdania w zależności od godzin nauki',
      pytanie: 'Która liczba decyduje o tym, przy ilu godzinach jest pół na pół, a która o tym, jak gwałtownie rośnie szansa?',
      odpowiedz: 'Pół na pół jest tam, gdzie suma wynosi 0, czyli w −b : w. Stromość ustala waga w: im większa, tym bliżej do twardego progu.',
      stan: { a: .5, b: -1, x: 4 },
      suwaki: [['a', 'w: waga godzin', 0, 4, .1], ['b', 'b: przesunięcie', -20, 5, .5], ['x', 'godziny nauki', 0, 10, .5]],
      obrazy: [['siec', 'Neuron z krzywą S na końcu', 'Godziny, suma, procent'], ['s', 'Od sumy do procentu', 'Krzywa S w zależności od sumy']],
      rysuj({ s, svg, o }) {
        const z = s.a * s.x + s.b, y = N.esy(z);
        N.wykres(svg, { x: [0, 10, 2], y: [0, 100, 25], xl: 'godziny nauki', yl: 'szansa, %', rysuj: q => (s.a ? N.linia(q.X(-s.b / s.a), q.Y(0), q.X(-s.b / s.a), q.Y(100), 'var(--knee)', 2, N.kreski) : '') + q.krzywa(x => 100 * N.esy(s.a * x + s.b), 'var(--hot)', 4) + EGZ.map(e => N.znak(e[1] ? 0 : 1, q.X(e[0]), q.Y(e[1] * 100), 6)).join('') + N.linia(q.X(s.x), q.Y(0), q.X(s.x), q.Y(100 * y), 'var(--ink)', 2, N.kreski) + N.kropka(q.X(s.x), q.Y(100 * y), 8, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
        N.siec(o.siec, { podpisy: true, h: 180, max: 4, kolumny: [[{ n: 'godziny', v: s.x, ikona: 'zegar' }], [{ v: z, n: 'suma' }], [{ n: 'zda?', v: N.procent(y), wygrywa: y > .5 }]], wagi: [[[s.a]], [[1]]] });
        N.wykres(o.s, { h: 180, x: [-8, 8, 4], y: [0, 100, 50], xl: 'suma', yl: '%', rysuj: q => q.krzywa(v => 100 * N.esy(v), 'var(--knee)', 3) + N.kropka(q.X(Math.max(-8, Math.min(8, z))), q.Y(100 * y), 7, 'var(--ink)') });
      },
      rachunek({ s }) { const z = s.a * s.x + s.b; return `<p class="f">suma = ${N.f(s.a)} · ${N.f(s.x)}${N.pm(s.b)} = ${N.f(z)}</p><p class="f">szansa = 1 : (1 + e<sup>${N.f(-z)}</sup>) = ${N.f(100 * N.esy(z), 1)}%</p><p>e to stała, około 2,72. Pół na pół wypada przy ${s.a ? `<b>${N.f(-s.b / s.a)} h</b>` : 'żadnej liczbie godzin, bo waga wynosi 0'}.</p><p>Kółka u góry zdały, kwadraty na dole oblały.</p>`; },
      zadania: [
        { tresc: 'Ustaw krzywą tak, żeby 4 godziny dawały 50%, a 6 godzin ponad 95%.', podpowiedz: 'Pół na pół jest przy −b : w = 4. Potem zwiększaj w i oddalaj b od zera.', wniosek: 'Miejsce i stromość to dwa osobne pokrętła, tak jak przy kolanie.', gotowe: ({ s }) => Math.abs(4 * s.a + s.b) < .01 && N.esy(6 * s.a + s.b) > .95 },
        { tresc: 'Zrób neuron, który nic nie wie: 50% dla każdej liczby godzin.', podpowiedz: 'Suma musi zawsze wynosić 0.', wniosek: 'Same zera to stan sprzed nauki: czyste „nie wiem”.', gotowe: ({ s }) => s.a === 0 && s.b === 0 }],
    } },
    `<h2>Trzy zakończenia tej samej sumy</h2>
<p>Neuron zawsze liczy tę samą sumę. Różni się tylko tym, co z nią robi na końcu:</p>
<table><tr><th>zakończenie</th><th>wynik</th><th>gdzie się przydaje</th></tr><tr><td><b>kolano</b>, max(0; z)</td><td>zero albo dowolnie dużo</td><td>w środku sieci (rozdziały 4–6)</td></tr><tr><td><b>próg</b>, czy z > 0</td><td>tak albo nie</td><td>gdy trzeba zdecydować (rozdział 7)</td></tr><tr><td><b>krzywa S</b></td><td>od 0 do 100%</td><td>na końcu sieci, gdy liczy się pewność</td></tr></table>
<h2>Jak karać za procenty</h2>
<p>W rozdziale 2 mierzyliśmy błąd kwadratem różnicy. Przy procentach lepiej działa inna miara, bo pomyłka „jestem pewien na 99%” powinna boleć dużo mocniej niż pomyłka „chyba, na 55%”.</p>
<p>Patrzymy tylko na jedno: <b>jaką szansę model dał temu, co się naprawdę stało</b>. Dał 90%? Mała kara. Dał 1%? Ogromna. Wzór używa logarytmu (na kalkulatorze klawisz ln). Skąd się tam wziął, tłumaczy <a href="#matematyka-procenty">matematyka tego rozdziału</a>, a jego sens widać na wykresie.</p>`,
    { przyklad: {
      id: 'kara', etap: 'miara', nazwa: 'Kara za pewność siebie', rysunek: 'Krzywa kary w zależności od szansy danej prawdziwej odpowiedzi',
      pytanie: 'Prognoza mówi: 99% szans na deszcz. Jest sucho. Ile razy większa kara niż przy prognozie 55%?',
      odpowiedz: 'Około 6 razy. Przy 99% prawdziwa odpowiedź dostała tylko 1%, więc kara to 4,61. Przy 55% dostała 45%, a kara to 0,80.',
      stan: { p: 60, padalo: 1 },
      suwaki: [['p', 'prognoza: szansa deszczu, %', 1, 99, 1]],
      przyciski: [{ napis: 'Padało', klik: c => { c.s.padalo = 1; }, wcisniety: c => c.s.padalo }, { napis: 'Było sucho', klik: c => { c.s.padalo = 0; }, wcisniety: c => !c.s.padalo }],
      rysuj({ s, svg }) {
        const q0 = (s.padalo ? s.p : 100 - s.p), k = -Math.log(q0 / 100);
        N.wykres(svg, { x: [0, 100, 20], y: [0, 5, 1], xl: 'prognoza deszczu, %', yl: 'kara', rysuj: q => q.krzywa(x => -Math.log(Math.max(.001, (s.padalo ? x : 100 - x) / 100)), s.padalo ? N.KOL[0] : N.KOL[1], 4) + N.linia(q.X(s.p), q.Y(0), q.X(s.p), q.Y(k), 'var(--ink)', 2, N.kreski) + N.kropka(q.X(s.p), q.Y(k), 9, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') + N.ikona(s.padalo ? 'kropla' : 'slonce', q.X(50) - 22, q.Y(4.6), 44, s.padalo ? N.KOL[0] : N.KOL[1]) });
      },
      rachunek({ s }) { const q = s.padalo ? s.p : 100 - s.p; return `<p>Prognoza dała prawdziwej odpowiedzi („${s.padalo ? 'padało' : 'sucho'}”) szansę <b>${q}%</b>.</p><p class="f">kara = −ln(${N.f(q / 100)}) = ${N.f(-Math.log(q / 100))}</p><table><tr><th>szansa dana prawdzie</th><th>kara</th></tr>${[99, 90, 55, 10, 1].map(v => `<tr><td>${v}%</td><td>${N.f(-Math.log(v / 100))}</td></tr>`).join('')}</table>`; },
      zadania: [
        { tresc: 'Uzyskaj karę mniejszą niż 0,1.', podpowiedz: 'Bądź pewny i miej rację.', wniosek: 'Zero jest nieosiągalne, bo nigdy nie dasz pełnych 100%.', gotowe: ({ s }) => -Math.log((s.padalo ? s.p : 100 - s.p) / 100) < .1 },
        { tresc: 'Uzyskaj karę większą niż 4.', podpowiedz: 'Bądź pewny i się pomyl.', wniosek: 'Jedna taka pomyłka kosztuje tyle co kilkadziesiąt trafnych prognoz na 90%.', gotowe: ({ s }) => -Math.log((s.padalo ? s.p : 100 - s.p) / 100) > 4 }],
    } },
    `<h2>Prawdziwe dane: dwa gatunki pingwinów</h2>
<p>Na wyspach archipelagu Palmera na Antarktydzie badacze zmierzyli setki pingwinów. Weźmy dwa gatunki: 151 pingwinów Adeli i 68 maskowych. Z daleka są podobnej wielkości, ale różnią się dziobem.</p>
<p>Tym razem niczego nie ustawiasz ręcznie. Neuron zaczyna od samych zer, liczy karę dla wszystkich 219 ptaków i robi znany krok: stara waga minus tempo razy nachylenie. Naciśnij Run i patrz, jak kreska znajduje swoje miejsce.</p>`,
    { przyklad: {
      id: 'dwa-gatunki', etap: 'uczy', nazwa: 'Adeli czy maskowy?', rysunek: 'Mapa pingwinów: długość i wysokość dzioba, kolor to przewidywany gatunek',
      pytanie: 'Który pomiar dzioba bardziej zdradza gatunek: długość czy wysokość? Zgadnij, zanim neuron sam to odkryje.',
      odpowiedz: 'Długość. Pingwiny maskowe mają dziób średnio o centymetr dłuższy, a wysokość prawie taką samą. Po nauce waga długości jest wyraźnie większa.',
      stan: { w1: 0, w2: 0, b: 0, n: 0, tempo: 1, d: 44, w: 18, hist: [[0, .693]] },
      suwaki: [['tempo', 'tempo nauki', .1, 5, .1], ['d', 'Twój ptak: długość dzioba, mm', 32, 60, .5], ['w', 'Twój ptak: wysokość dzioba, mm', 13, 22, .5]],
      przyciski: [{ napis: 'Jeden krok', klik: krok }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { for (let i = 0; i < (c.s.n > 40 ? 4 : 1); i++) krok(c); return c.s.n < 300; }, 60) }],
      obrazy: [['siec', 'Neuron i jego wagi', 'Dwa pomiary dzioba, suma i pewność'], ['blad', 'Średnia kara w czasie nauki', 'Wykres kary']],
      dotyk({ s }, x, y) { s.d = Math.round(x * 2) / 2; s.w = Math.round(y * 2) / 2; },
      rysuj({ s, svg, o }) {
        const z = zS(s, s.d, s.w), p = N.esy(z);
        N.mapa(svg, { h: 350, x: [32, 60, 4], y: [13, 22, 3], xl: 'długość dzioba, mm', yl: 'wysokość dzioba, mm', tlo: (x, y) => { const q = N.esy(zS(s, x, y)); return [q > .5 ? 1 : 0, Math.abs(q - .5) * .7]; }, rysuj: q => PT.map(r => N.znak(r[2], q.X(r[0]), q.Y(r[1]), 4)).join('') + q.prosta(s.w1 / sk[0], s.w2 / sk[1], s.b - s.w1 * sr[0] / sk[0] - s.w2 * sr[1] / sk[1], 'var(--hot)', 4) + N.kropka(q.X(s.d), q.Y(s.w), 8, 'var(--ink)', 'stroke="var(--card)" stroke-width="2.5"') });
        N.siec(o.siec, { podpisy: true, h: 190, kolumny: [[{ n: 'długość', v: s.d, ikona: 'linijka' }, { n: 'wysokość', v: s.w, ikona: 'linijka' }], [{ v: z, n: 'suma' }], [{ n: 'maskowy', v: N.procent(p), wygrywa: p > .5, kolor: N.KOL[1] }]], wagi: [[[s.w1, s.w2]], [[1]]], max: Math.max(2, Math.abs(s.w1), Math.abs(s.w2)), szerWynik: 92 });
        N.historia(o.blad, s.hist);
      },
      rachunek({ s }) { const p = N.esy(zS(s, s.d, s.w)); return `<p>Twój ptak: dziób ${N.f(s.d)} na ${N.f(s.w)} mm.</p><p class="duzy">${p > .5 ? 'maskowy' : p < .5 ? 'Adeli' : 'nie wiem'}, ${N.procent(Math.max(p, 1 - p))}</p><p>Kółka to pingwiny Adeli, kwadraty to maskowe. Im mocniejszy kolor tła, tym większa pewność.</p><p class="f">Trafione: ${traf(s)} z ${PT.length}</p><p>Kroki: ${s.n}. Średnia kara: ${N.f(strata(s), 3)}. Oba pomiary są w środku sprowadzone do podobnej skali.</p>`; },
      zadania: [
        { tresc: 'Naucz neuron trafiać co najmniej 210 z 219 ptaków.', podpowiedz: 'Naciśnij Run i daj mu chwilę.', wniosek: 'Jeden neuron i trzy liczby. Kilku ptaków nie złapie żadna prosta, bo gatunki się tam mieszają.', gotowe: ({ s }) => traf(s) >= 210 },
        { tresc: 'Po co najmniej 20 krokach znajdź ptaka, przy którym neuron się waha: między 45 a 55%.', podpowiedz: 'Dotknij mapy tuż przy różowej kresce.', wniosek: 'Przy kresce suma jest bliska 0, więc wychodzi około 50%. Pewność to odległość od granicy.', gotowe: ({ s }) => s.n >= 20 && Math.abs(N.esy(zS(s, s.d, s.w)) - .5) < .05 }],
    } },
    `<p class="zrodlo">Dane: zbiór palmerpenguins (Horst, Hill, Gorman 2020), pomiary z pracy Gorman, Williams, Fraser (2014), licencja CC0. Dwóm ptakom z 344 brakuje pomiarów, więc używamy 342.</p>
<h2>To samo w Javie</h2>
<pre>double szansa(double suma) {
    return 1 / (1 + Math.exp(-suma));
}

double kara(double szansa, boolean prawda) {
    return -Math.log(prawda ? szansa : 1 - szansa);
}</pre>
<p>Ta para ma miłą własność: nachylenie kary względem sumy to po prostu <b>szansa − prawda</b>, gdzie prawda to 1 albo 0. Model dał 80%, a powinno być 100%? Nachylenie wynosi −0,2. Dlatego krok nauki wygląda tu prawie tak samo jak w taksówce.</p>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „90% pewności znaczy, że model się nie myli”. Znaczy tyle, że wśród podobnych przypadków myli się mniej więcej w jednym na dziesięć, i to tylko jeśli jest dobrze nauczony.</p></div>`],
  zabierasz: '<p><b>Krzywa S</b> zamienia sumę na pewność, a <b>kara logarytmiczna</b> uczy, żeby nie być pewnym bez powodu.</p><p>Granica jest jednak nadal prostą kreską. A co, gdy grupa leży w środku mapy, otoczona drugą ze wszystkich stron?</p>',
  pojecia: [['Krzywa S (sigmoid)', 'Funkcja, która zamienia dowolną liczbę na wartość między 0 a 1. Dla 0 daje 0,5.'], ['Pewność', 'Procent, który model daje swojej odpowiedzi. Rośnie wraz z odległością od granicy.'], ['Kara logarytmiczna', 'Błąd dla klasyfikacji: minus logarytm szansy danej prawdziwej odpowiedzi. Fachowo entropia krzyżowa.']],
  wzory: [['Krzywa S', 'szansa = 1 : (1 + e⁻ᶻ)'], ['Kara logarytmiczna', 'kara = −ln(szansa dana prawdziwej odpowiedzi)'], ['Nachylenie kary', 'szansa − prawda']],
});
}

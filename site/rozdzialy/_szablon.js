// Szablon rozdziału. Skopiuj jako NN-nazwa.js, dopisz <script> w index.html, a id weź ze spis.js.
// Plik szablonu nie jest nigdzie ładowany.
Ksiazka.rozdzial('id-ze-spisu', {
  wstep: 'Dwa zdania: jaki problem rozwiązujemy.',
  tresc: [                                   // na zmianę: tekst HTML i przykłady, w dowolnej liczbie
    `<p>Sytuacja z życia i prosty wzór.</p><p class="wzor">y = 2 · x</p>`,
    { przyklad: {
      id: 'moj-przyklad',                    // unikalne w całej książce, trafia do adresu
      etap: 'reka',                          // co się dzieje z wagami: reka, uczy, praca, miara, wszystkie, quiz (opisy w js/ksiazka.js)
      nazwa: 'Nazwa w spisie treści',
      pytanie: 'Co czytelnik ma najpierw zgadnąć?',
      odpowiedz: 'Ukryta, dopóki czytelnik jej nie odsłoni.',
      rysunek: 'Opis rysunku dla czytników ekranu',
      stan: { x: 1 },                        // wartości początkowe, przywraca je „Od nowa”
      suwaki: [['x', 'x: opis', 0, 10, 1]],  // [nazwa w stanie, opis, od, do, krok, kiedy widać: s => …]
      przyciski: [{ napis: 'Jeden krok', klik: c => { c.s.x += 1; } }], // można pominąć; c.biegnij(fn, ms) = Run
      rysuj: ({ s, svg }) => N.wykres(svg, { x: [0, 10, 2], y: [0, 20, 5], xl: 'x', yl: 'y', rysuj: q => q.krzywa(x => 2 * x, 'var(--hot)', 4) + N.kropka(q.X(s.x), q.Y(2 * s.x), 8, 'var(--ink)') }),
      // obrazy: [['siec', 'Tytuł', 'opis dla czytnika', 'caly']] = dodatkowe karty z rysunkami, w rysuj dostępne jako c.o.siec
      // dotyk: ({ s }, x, y) => { … } = reakcja na dotknięcie mapy N.mapa
      // klocki: N.wykres, N.mapa, N.siec (schemat), N.szala (za i przeciw), N.historia (błąd), N.ikona
      rachunek: ({ s }) => `<p class="f">2 · ${N.f(s.x)} = ${N.f(2 * s.x)}</p>`,
      zadania: [{ tresc: 'Ustaw wynik 10.', podpowiedz: 'Ile to 10 : 2?', wniosek: 'Co z tego wynika.', gotowe: ({ s }) => s.x === 5 }],
    } },
    `<h2>Wyjaśnienie</h2><p>Dlaczego tak jest, kod w Javie, częsta pomyłka.</p>`],
  zabierasz: '<p>Co zostaje i dlaczego potrzebny jest następny rozdział.</p>',
  pojecia: [['Pojęcie', 'Definicja do słowniczka.']],
  wzory: [['Nazwa wzoru', 'y = 2 · x']],
});

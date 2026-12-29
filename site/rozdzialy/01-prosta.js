Ksiazka.rozdzial('prosta', {
  wstep: 'Model to przepis: dajesz mu liczbę, a on oddaje liczbę. Zaczniemy od najprostszego, jaki istnieje, bo z jego kopii zbudujemy później całą sieć neuronową.',
  tresc: [
    `<p>Wsiadasz do taksówki. Zanim ruszy, licznik już coś pokazuje: to opłata startowa. Potem każdy kilometr dokłada tyle samo. Żeby przewidzieć cenę, wystarczą dwie liczby i jeden wzór:</p>
<p class="wzor">y = a · x + b</p>
<p>Czytaj go tak: cena <b>y</b> to stawka <b>a</b> razy kilometry <b>x</b>, plus opłata startowa <b>b</b>. Na wykresie taki wzór zawsze jest prostą.</p>
<p>W przykładzie poniżej masz trzy paragony, ale nikt nie powiedział Ci stawki ani opłaty. Najpierw spróbuj zgadnąć, potem ustaw suwaki.</p>`,
    { przyklad: {
      id: 'taksowka', etap: 'reka', nazwa: 'Trzy paragony z taksówki', rysunek: 'Prosta ceny i trzy paragony',
      pytanie: 'Paragony: 2 km za 14 zł, 5 km za 23 zł, 8 km za 32 zł. Jaka jest cena za kilometr, a jaka opłata startowa?',
      odpowiedz: 'Między 2 a 5 km cena rośnie o 9 zł, czyli o 3 zł na kilometr. Skoro 2 km kosztują 14 zł, a same kilometry to 6 zł, opłata startowa wynosi 8 zł.',
      stan: { a: 1, b: 3, x: 5 },
      suwaki: [['a', 'a: zł za kilometr', 0, 6, .5], ['b', 'b: opłata startowa, zł', 0, 15, 1], ['x', 'x: kilometry', 0, 10, .5]],
      rysuj({ s, svg }) {
        const y = s.a * s.x + s.b;
        N.wykres(svg, { x: [0, 10, 2], y: [0, 40, 10], xl: 'kilometry', yl: 'zł', rysuj: q => q.krzywa(x => s.a * x + s.b, 'var(--hot)', 4) + N.linia(q.X(s.x), q.Y(0), q.X(s.x), q.Y(y), 'var(--ink)', 2, N.kreski) + [[2, 14], [5, 23], [8, 32]].map(r => N.kropka(q.X(r[0]), q.Y(r[1]), 6, 'var(--yes)')).join('') + N.kropka(q.X(s.x), q.Y(y), 8, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
      },
      rachunek: ({ s }) => `<p class="f">y = a · x + b</p><p class="f">${N.f(s.a)} · ${N.f(s.x)} + ${N.f(s.b)} = ${N.f(s.a * s.x + s.b)} zł</p><p>Różowa linia to ceny dla wszystkich odległości naraz. Czarna kropka to jeden przejazd: ${N.f(s.x)} km.</p>`,
      zadania: [
        { tresc: 'Poprowadź prostą przez trzy niebieskie paragony.', podpowiedz: 'Zacznij od a. O ile rośnie cena, gdy dojdą 3 kilometry?', wniosek: 'a = 3, b = 8. Dwie liczby opisują każdy możliwy przejazd.', gotowe: ({ s }) => s.a === 3 && s.b === 8 },
        { tresc: 'Ustaw tak, żeby cena w ogóle nie zależała od kilometrów i wynosiła 10 zł.', podpowiedz: 'Która liczba mówi, jak ważne są kilometry?', wniosek: 'Waga 0 oznacza: to wejście się nie liczy. Sieci też czasem tak robią.', gotowe: ({ s }) => s.a === 0 && s.b === 10 }],
    } },
    `<h2>Co robi a, a co robi b</h2>
<p><b>a to nachylenie.</b> Mówi, o ile zmieni się wynik, gdy x wzrośnie o 1. Przy a = 3 każdy kilometr kosztuje 3 zł, obojętnie czy pierwszy, czy dziesiąty.</p>
<p><b>b to punkt startu.</b> Tyle wynosi wynik, gdy x = 0. Zmiana b podnosi albo opuszcza całą prostą, ale jej nie obraca.</p>
<p>Z dwóch paragonów da się odczytać obie liczby. Stawka to różnica cen podzielona przez różnicę kilometrów: (23 − 14) : (5 − 2) = 3. Opłata to to, co zostaje po odjęciu kilometrów: 14 − 3 · 2 = 8.</p>
<h2>Dane i pokrętła</h2>
<p>We wzorze są litery dwóch rodzajów i warto je od początku rozróżniać:</p>
<table><tr><th>litera</th><th>skąd się bierze</th><th>jak ją nazywamy</th></tr><tr><td>x</td><td>ze świata: licznik kilometrów</td><td>wejście albo cecha</td></tr><tr><td>a, b</td><td>dobieramy je my, a później komputer</td><td>parametry: waga i przesunięcie</td></tr><tr><td>y</td><td>wychodzi z rachunku</td><td>wynik modelu</td></tr></table>
<p>Kiedy ktoś mówi, że model ma miliard parametrów, ma na myśli miliard takich pokręteł jak a i b. Uczenie to szukanie ich dobrych ustawień.</p>
<h2>To samo w Javie</h2>
<pre>double a = 3, b = 8;

double cena(double x) {
    return a * x + b;
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Większe b to droższy kilometr”. Nie: b dolicza się raz, bez względu na trasę. Droższy kilometr to większe a.</p></div>`],
  zabierasz: '<p><b>Waga a</b> mówi, jak mocno liczy się wejście. <b>Przesunięcie b</b> mówi, od czego zaczynasz.</p><p>Prostą dopasowałeś na oko. Brakuje miary: skąd komputer ma wiedzieć, że jedna prosta jest lepsza od drugiej?</p>',
  pojecia: [['Model', 'Przepis, który z danych wejściowych liczy wynik.'], ['Wejście (cecha)', 'Liczba opisująca przypadek, na przykład kilometry. Przychodzi ze świata, nie zmieniamy jej.'], ['Parametr', 'Pokrętło modelu: waga albo przesunięcie. To parametry zmieniają się podczas nauki.'], ['Waga', 'Liczba, przez którą mnożymy wejście. Mówi, jak bardzo i w którą stronę wejście wpływa na wynik.'], ['Przesunięcie (bias)', 'Liczba dodawana na końcu. Wynik modelu, gdy wszystkie wejścia są równe 0.']],
  wzory: [['Prosta', 'y = a · x + b']],
});

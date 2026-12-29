{
const DANE = [[2, 15], [4, 19], [6, 27], [8, 31]];
const roznice = s => DANE.map(r => s.a * r[0] + s.b - r[1]), suma = s => roznice(s).reduce((x, y) => x + y, 0), blad = s => roznice(s).reduce((x, y) => x + y * y, 0) / DANE.length;
Ksiazka.rozdzial('blad', {
  wstep: 'W prawdziwym świecie punkty rzadko leżą na jednej prostej. Zanim zaczniemy szukać najlepszej, musimy umieć powiedzieć, co znaczy „lepsza”.',
  tresc: [
    `<p>Taksówka stała w korkach, więc cena raz wyszła trochę wyższa, a raz trochę niższa, niż wynikałoby z kilometrów. Żadna prosta nie przejdzie przez wszystkie cztery paragony. Każda trochę się pomyli, a my chcemy tej, która myli się najmniej.</p>
<p>Dla każdego paragonu liczymy <b>różnicę</b>: ile powiedział model, minus ile było naprawdę. Plus oznacza, że model przesadził, a minus, że zaniżył. Na rysunku różnice to pomarańczowe odcinki.</p>
<p>Z czterech różnic trzeba zrobić jedną liczbę. Najprościej byłoby je dodać. Sprawdź w pierwszym zadaniu, dlaczego to zły pomysł.</p>`,
    { przyklad: {
      id: 'korki', nazwa: 'Paragony z korków', rysunek: 'Prosta, cztery paragony i różnice między nimi',
      pytanie: 'Paragony nie leżą na jednej prostej. Która prosta jest najlepsza i jaką liczbą to zmierzyć?',
      odpowiedz: 'Każdą różnicę podnosimy do kwadratu i liczymy średnią. Najlepsza prosta ma najmniejszą taką średnią: tutaj a = 2,8 i b = 9, a błąd wynosi 0,8.',
      stan: { a: 1, b: 12 },
      suwaki: [['a', 'a: zł za kilometr', 0, 6, .1], ['b', 'b: opłata startowa, zł', 0, 25, .5]],
      rysuj({ s, svg }) {
        N.wykres(svg, { x: [0, 10, 2], y: [0, 40, 10], xl: 'kilometry', yl: 'zł', rysuj: q => q.krzywa(x => s.a * x + s.b, 'var(--hot)', 4) + DANE.map(r => N.linia(q.X(r[0]), q.Y(r[1]), q.X(r[0]), q.Y(s.a * r[0] + s.b), 'var(--neg)', 4) + N.kropka(q.X(r[0]), q.Y(r[1]), 6, 'var(--yes)')).join('') });
      },
      rachunek({ s }) {
        const d = roznice(s);
        return `<table class="licz"><tr><th>km</th><th>model</th><th>prawda</th><th>różnica</th><th>kwadrat</th></tr>${DANE.map((r, i) => `<tr><td>${r[0]}</td><td>${N.f(s.a * r[0] + s.b, 1)}</td><td>${r[1]}</td><td>${N.f(d[i], 1)}</td><td>${N.f(d[i] ** 2, 1)}</td></tr>`).join('')}</table><p>Suma różnic: <b>${N.f(suma(s), 1)}</b></p><p class="f">Błąd = średnia kwadratów = ${N.f(blad(s))}</p>`;
      },
      zadania: [
        { tresc: 'Znajdź kiepską prostą, dla której suma różnic wynosi 0.', podpowiedz: 'Ustaw a na 0 i dobierz b tak, żeby plusy zniosły się z minusami.', wniosek: 'Suma 0, a model jest zły. Plusy i minusy się zniosły, więc zwykła suma kłamie.', gotowe: ({ s }) => Math.abs(suma(s)) < .05 && blad(s) > 5 },
        { tresc: 'Zejdź z błędem poniżej 1.', podpowiedz: 'Ruszaj na zmianę a i b, za każdym razem o trochę, i patrz tylko na błąd.', wniosek: 'Zera nie osiągniesz, bo paragony nie leżą na prostej. Najmniejszy możliwy błąd to 0,8.', gotowe: ({ s }) => blad(s) < 1 }],
    } },
    `<h2>Dlaczego kwadrat</h2>
<p>Kwadrat załatwia dwie sprawy naraz:</p>
<ul><li><b>Znika znak.</b> (−3)² i 3² to tak samo 9, więc pomyłki w górę i w dół nie mogą się znieść.</li><li><b>Duże pomyłki bolą bardziej.</b> Pomyłka o 1 zł kosztuje 1, ale o 10 zł kosztuje już 100. Model woli kilka małych potknięć niż jedno wielkie.</li></ul>
<p>Na końcu dzielimy przez liczbę paragonów, czyli bierzemy średnią. Dzięki temu błąd dla czterech i dla czterech tysięcy przejazdów można porównać.</p>
<p class="wzor">błąd = średnia z (model − prawda)²</p>
<h2>Od czego zależy błąd</h2>
<p>Zwróć uwagę na zmianę perspektywy. Paragony są dane raz na zawsze, więc podczas nauki błąd zależy już tylko od pokręteł a i b. Każde ich ustawienie ma swój błąd, a uczenie polega na szukaniu najniższego.</p>
<h2>To samo w Javie</h2>
<pre>double blad(double[][] paragony, double a, double b) {
    double suma = 0;
    for (double[] p : paragony) {
        double roznica = a * p[0] + b - p[1];
        suma += roznica * roznica;
    }
    return suma / paragony.length;
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Dobry model ma błąd 0”. Przy prawdziwych danych zero bywa wręcz podejrzane: może oznaczać, że model wykuł przykłady na pamięć. Wrócimy do tego w rozdziale <a href="#rozdzial-nowe-dane">Nowe dane</a>.</p></div>`],
  zabierasz: '<p><b>Błąd</b> to jedna liczba, która mówi, jak bardzo model się myli. Mniej znaczy lepiej.</p><p>Najmniejszy błąd znalazłeś ręcznie, na wyczucie. Teraz zrobimy z tego przepis, który wykona komputer.</p>',
  pojecia: [['Różnica', 'Wynik modelu minus prawdziwa wartość, osobno dla każdego przykładu.'], ['Błąd (strata)', 'Jedna liczba mówiąca, jak bardzo model się myli na wszystkich przykładach razem. Po angielsku loss.'], ['Błąd średniokwadratowy', 'Średnia z kwadratów różnic. Najczęstszy błąd, gdy przewidujemy liczbę. Skrót MSE.']],
  wzory: [['Błąd średniokwadratowy', 'błąd = średnia z (model − prawda)²']],
});
}

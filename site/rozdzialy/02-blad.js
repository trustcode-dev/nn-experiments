{
const DANE = [[2, 15], [4, 19], [6, 27], [8, 31]];
const roznice = s => DANE.map(r => s.a * r[0] + s.b - r[1]), suma = s => roznice(s).reduce((x, y) => x + y, 0), blad = s => roznice(s).reduce((x, y) => x + y * y, 0) / DANE.length;
// 2.2: błąd od pokręteł a i b
const err = (a, b) => blad({ a, b });
// 2.3: sześć dobrych paragonów i jeden zepsuty
const DOBRE = [[1, 11], [2, 15], [4, 19], [6, 27], [8, 31], [9, 35]], zZepsutym = s => [...DOBRE, [7, s.p]];
const kwadraty = D => { const n = D.length, S = f => D.reduce((x, d) => x + f(d), 0), sx = S(d => d[0]), sy = S(d => d[1]), a = (n * S(d => d[0] * d[1]) - sx * sy) / (n * S(d => d[0] ** 2) - sx * sx); return [a, (sy - a * sx) / n]; };
// najlepsza prosta dla zwykłych odległości zawsze przechodzi przez dwa punkty, więc wystarczy sprawdzić wszystkie pary
const odleglosci = D => { let w = null, m = Infinity; for (const p of D) for (const q of D) if (p[0] < q[0]) { const a = (q[1] - p[1]) / (q[0] - p[0]), b = p[1] - a * p[0], e = D.reduce((x, d) => x + Math.abs(a * d[0] + b - d[1]), 0); if (e < m - 1e-9) { m = e; w = [a, b]; } } return w; };
// 2.4: piekarnia
const BULKI = [['pon', 40], ['wt', 42], ['śr', 45], ['czw', 45], ['pt', 58], ['sob', 90], ['ndz', 50]];
const MIARY = { kwadrat: ['Kwadrat', r => r * r, 'średnia z kwadratów'], odl: ['Odległość', r => Math.abs(r), 'średnia różnica bez znaku'], zl: ['Pieniądze', r => r > 0 ? r : -3 * r, 'średnia strata, zł'] };
const eB = (m, p) => BULKI.reduce((x, d) => x + MIARY[m][1](p - d[1]), 0) / 7, NAJ = { kwadrat: 53, odl: 45, zl: 58 };
Ksiazka.rozdzial('blad', {
  wstep: 'W prawdziwym świecie punkty rzadko leżą na jednej prostej. Zanim zaczniemy szukać najlepszej, musimy umieć powiedzieć, co znaczy „lepsza”. Zmierzysz pomyłkę na trzy sposoby i zobaczysz, że wybór miary zmienia odpowiedź.',
  tresc: [
    `<p>Taksówka stała w korkach, więc cena raz wyszła trochę wyższa, a raz trochę niższa, niż wynikałoby z kilometrów. Żadna prosta nie przejdzie przez wszystkie cztery paragony. Każda trochę się pomyli, a my chcemy tej, która myli się najmniej.</p>
<p>Dla każdego paragonu liczymy <b>różnicę</b>: ile powiedział model, minus ile było naprawdę. Plus oznacza, że model przesadził, a minus, że zaniżył. Na rysunku różnice to pomarańczowe odcinki.</p>
<p>Z czterech różnic trzeba zrobić jedną liczbę. Najprościej byłoby je dodać. Sprawdź w pierwszym zadaniu, dlaczego to zły pomysł.</p>`,
    { przyklad: {
      id: 'korki', etap: 'reka', nazwa: 'Paragony z korków', rysunek: 'Prosta, cztery paragony i różnice między nimi',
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
<p>Zwróć uwagę na zmianę perspektywy. Paragony są dane raz na zawsze, więc podczas nauki błąd zależy już tylko od pokręteł a i b. Każde ich ustawienie ma swój błąd.</p>
<p>Możemy więc narysować <b>mapę wszystkich modeli naraz</b>. Jeden punkt na tej mapie to nie paragon, lecz cała prosta: a czytasz w poziomie, b w pionie. Kolor mówi, jak bardzo ta prosta się myli. Uczenie to szukanie najniższego miejsca.</p>`,
    { przyklad: {
      id: 'mapa-bledu', etap: 'reka', nazwa: 'Mapa błędu', rysunek: 'Mapa: a w poziomie, b w pionie, kolor pokazuje błąd prostej o tych liczbach',
      pytanie: 'Zmniejszasz opłatę startową b. Czy da się to częściowo naprawić, kręcąc tylko pokrętłem a?',
      odpowiedz: 'Tak. Niższy start można nadrobić droższym kilometrem, dlatego niebieska dolina na mapie leży na ukos. Dno jest jedno: a = 2,8 i b = 9.',
      stan: { a: 1, b: 20 },
      suwaki: [['a', 'a: zł za kilometr', 0, 6, .1], ['b', 'b: opłata startowa, zł', 0, 25, .5]],
      obrazy: [['prosta', 'Prosta, którą wskazuje punkt', 'Paragony i prosta o wybranych a i b', 'caly']],
      dotyk({ s }, x, y) { s.a = Math.round(x * 10) / 10; s.b = Math.round(y * 2) / 2; },
      rysuj({ s, svg, o }) {
        N.mapa(svg, { x: [0, 6, 1], y: [0, 25, 5], xl: 'a', yl: 'b', tlo: (x, y) => { const e = err(x, y); return e < 15 ? [0, .75 - e / 22] : [1, Math.min(.75, Math.log(e / 15) / 5)]; }, rysuj: q => [2, 15, 60, 200].map(v => q.kontur((x, y) => err(x, y) - v, 'var(--soft)', 1.2)).join('') + N.kropka(q.X(s.a), q.Y(s.b), 9, 'var(--ink)', 'stroke="var(--card)" stroke-width="2.5"') });
        N.wykres(o.prosta, { h: 230, x: [0, 10, 2], y: [0, 40, 10], xl: 'kilometry', yl: 'zł', rysuj: q => q.krzywa(x => s.a * x + s.b, 'var(--hot)', 4) + DANE.map(r => N.linia(q.X(r[0]), q.Y(r[1]), q.X(r[0]), q.Y(s.a * r[0] + s.b), 'var(--neg)', 4) + N.kropka(q.X(r[0]), q.Y(r[1]), 6, 'var(--yes)')).join('') });
      },
      rachunek: ({ s }) => `<p>Punkt (${N.f(s.a)}; ${N.f(s.b)}) to prosta <b>y = ${N.f(s.a)} · x + ${N.f(s.b)}</b>.</p><p class="f">Błąd = ${N.f(blad(s))}</p><p>Niebieski to mały błąd, pomarańczowy duży. Na każdej cienkiej linii błąd jest wszędzie taki sam, jak wysokość na poziomicy w górach.</p><p>Dotknij mapy, żeby wybrać inną prostą.</p>`,
      zadania: [
        { tresc: 'Znajdź dno: błąd poniżej 1.', podpowiedz: 'Dotykaj mapy coraz bliżej środka najmniejszej pętli, a na końcu popraw suwakami.', wniosek: 'Jedno miejsce na mapie to najlepszy model. W rozdziale 3 komputer sam do niego zejdzie.', gotowe: ({ s }) => blad(s) < 1 },
        { tresc: 'Zabierz opłatę startową (b = 0) i mimo to zejdź z błędem poniżej 15.', podpowiedz: 'Ustaw b na 0, a potem kręć samym a, aż błąd przestanie maleć.', wniosek: 'Jedno pokrętło nadrabia za drugie, ale nie w całości. Dlatego wagi uczy się razem, a nie po kolei.', gotowe: ({ s }) => s.b === 0 && blad(s) < 15 }],
    } },
    `<p>Skąd bierze się kształt tej doliny i czy zawsze jest jedna, pokazuje strona <a href="#krajobraz">Krajobraz błędu</a>. Dlaczego misek bywa kilka i czemu jedne są głębsze, a inne szersze, sprawdzisz w <a href="#miski">Miskach błędu</a>.</p>
<h2>Ciemna strona kwadratu</h2>
<p>Duże pomyłki bolą bardziej. To zaleta, dopóki dane są w porządku. A jeśli kierowca źle wbił kwotę i na jednym paragonie zamiast 29 zł jest 90? Kwadrat uzna ten jeden punkt za najważniejszy ze wszystkich.</p>
<p>Można mierzyć inaczej: wziąć <b>zwykłą odległość</b>, czyli różnicę bez znaku. Pomyłka o 10 zł kosztuje wtedy 10 razy tyle co pomyłka o 1 zł, a nie 100 razy. Porównaj, jaką prostą każda z tych miar uzna za najlepszą.</p>`,
    { przyklad: {
      id: 'zly-paragon', etap: 'miara', nazwa: 'Jeden zepsuty paragon', rysunek: 'Siedem paragonów, z których jeden można przesuwać, i dwie najlepsze proste',
      pytanie: 'Sześć paragonów jest dobrych, siódmy pokazuje bzdurną kwotę. Która miara błędu da się nabrać?',
      odpowiedz: 'Kwadrat. Różowa prosta wyraźnie skręca w stronę zepsutego paragonu. Zwykła odległość prawie go nie słucha, bo fioletowa prosta trzyma się większości.',
      stan: { p: 60 },
      suwaki: [['p', 'kwota na siódmym paragonie (7 km), zł', 0, 100, 1]],
      rysuj({ s, svg }) {
        const D = zZepsutym(s), k = kwadraty(D), l = odleglosci(D);
        N.wykres(svg, { h: 330, x: [0, 10, 2], y: [0, 100, 20], xl: 'kilometry', yl: 'zł', rysuj: q => q.krzywa(x => l[0] * x + l[1], 'var(--knee)', 4) + q.krzywa(x => k[0] * x + k[1], 'var(--hot)', 4, 'stroke-dasharray="10 5"') + DOBRE.map(r => N.kropka(q.X(r[0]), q.Y(r[1]), 6, 'var(--yes)')).join('') + N.znak(3, q.X(7), q.Y(s.p), 9, 'var(--neg)') });
      },
      rachunek({ s }) {
        const D = zZepsutym(s), k = kwadraty(D), l = odleglosci(D), r = D.map(d => k[0] * d[0] + k[1] - d[1]), c = r.reduce((x, y) => x + y * y, 0), o = D.map(d => Math.abs(l[0] * d[0] + l[1] - d[1])), co = o.reduce((x, y) => x + y, 0);
        return `<table class="licz"><tr><th>najlepsza prosta</th><th>a</th><th>b</th><th>za 10 km</th></tr><tr><td><b style="color:var(--hot)">dla kwadratów</b></td><td>${N.f(k[0], 1)}</td><td>${N.f(k[1], 1)}</td><td>${N.f(10 * k[0] + k[1], 0)} zł</td></tr><tr><td><b style="color:var(--knee)">dla odległości</b></td><td>${N.f(l[0], 1)}</td><td>${N.f(l[1], 1)}</td><td>${N.f(10 * l[0] + l[1], 0)} zł</td></tr></table><p>Romb to siódmy paragon. Różowa, przerywana prosta myli się na nim o ${N.f(Math.abs(r[6]), 1)} zł. Ten jeden paragon odpowiada za <b>${N.f(100 * r[6] ** 2 / c, 0)}%</b> całego jej błędu.</p><p>Obie proste komputer dobiera tu od razu, żebyś mógł je porównać.</p>`;
      },
      zadania: [
        { tresc: 'Ustaw kwotę tak, żeby obie proste prawie się pokryły.', podpowiedz: 'Ile powinno kosztować 7 km, sądząc po pozostałych paragonach?', wniosek: 'Przy zdrowych danych wybór miary prawie nic nie zmienia.', gotowe: ({ s }) => { const D = zZepsutym(s), k = kwadraty(D), l = odleglosci(D); return Math.max(Math.abs(k[1] - l[1]), Math.abs(10 * (k[0] - l[0]) + k[1] - l[1])) < .6; } },
        { tresc: 'Jednym paragonem zepsuj różową prostą tak, by za 10 km żądała co najmniej 15 zł więcej niż fioletowa.', podpowiedz: 'Przesuń kwotę daleko w górę.', wniosek: 'Fioletowa ani drgnęła. Jedna literówka w danych wystarczyła, żeby kwadrat zmienił cennik.', gotowe: ({ s }) => { const D = zZepsutym(s), k = kwadraty(D), l = odleglosci(D); return 10 * (k[0] - l[0]) + k[1] - l[1] >= 15; } }],
    } },
    `<h2>Pomyłka w górę to nie to samo co w dół</h2>
<p>Obie miary traktują „za dużo” i „za mało” jednakowo. Życie nie zawsze. Piekarz musi wieczorem zdecydować, ile bułek upiec na jutro:</p>
<ul><li>bułka, która zostanie, to <b>1 zł</b> straty</li><li>bułka, której zabraknie, to <b>3 zł</b> straconego zarobku</li></ul>
<p>Model jest tu najprostszy z możliwych: jedna liczba, co dzień ta sama. Dane też są te same. Zmienia się tylko miara błędu.</p>`,
    { przyklad: {
      id: 'piekarnia', etap: 'miara', nazwa: 'Ile bułek upiec?', rysunek: 'Siedem słupków ze sprzedażą bułek i linia pokazująca, ile upieczono',
      pytanie: 'Te same dane, trzy miary błędu. Czy najlepsza liczba bułek wyjdzie za każdym razem taka sama?',
      odpowiedz: 'Nie. Kwadrat wskaże 53, zwykła odległość 45, a pieniądze 58. Sposób liczenia błędu to decyzja, na czym nam zależy.',
      stan: { p: 35, m: 'kwadrat' },
      suwaki: [['p', 'ile bułek pieczesz', 30, 100, 1]],
      przyciski: Object.keys(MIARY).map(k => ({ napis: MIARY[k][0], klik: c => { c.s.m = k; }, wcisniety: c => c.s.m === k })),
      obrazy: [['dolina', 'Błąd dla każdej liczby bułek', 'Krzywa błędu w zależności od liczby upieczonych bułek', 'caly']],
      rysuj({ s, svg, o }) {
        const W = N.rozmiar(svg, 270), b = W / 7, Y = v => 236 - v * 2.1;
        svg.innerHTML = BULKI.map((d, i) => { const x = i * b + 4, w = b - 8, r = s.p - d[1]; return `<rect x="${x.toFixed(1)}" y="${Y(Math.min(d[1], s.p)).toFixed(1)}" width="${w.toFixed(1)}" height="${(236 - Y(Math.min(d[1], s.p))).toFixed(1)}" rx="4" fill="var(--yes)"/>` + (r ? `<rect x="${x.toFixed(1)}" y="${Y(Math.max(d[1], s.p)).toFixed(1)}" width="${w.toFixed(1)}" height="${(Math.abs(r) * 2.1).toFixed(1)}" rx="4" fill="${r > 0 ? 'var(--line)' : 'var(--neg)'}"/>` : '') + N.napis(x + w / 2, 254, d[0], 'middle') + N.napis(x + w / 2, Y(Math.max(d[1], s.p)) - 5, r > 0 ? '+' + r : N.f(r), 'middle', 'font-weight:600;font-size:12px'); }).join('') + N.linia(0, Y(s.p), W, Y(s.p), 'var(--hot)', 3);
        const g = Math.max(eB(s.m, 30), eB(s.m, 100)), k = s.m === 'kwadrat' ? 1000 : s.m === 'odl' ? 20 : 40;
        N.wykres(o.dolina, { h: 220, x: [30, 100, 10], y: [0, Math.ceil(g / k) * k, k], xl: 'ile bułek', yl: MIARY[s.m][2], rysuj: q => q.krzywa(x => eB(s.m, x), 'var(--soft)', 3) + N.kropka(q.X(s.p), q.Y(eB(s.m, s.p)), 9, 'var(--hot)') });
      },
      rachunek: ({ s }) => `<p>Niebieskie: sprzedane. Szare: zostały (plus). Pomarańczowe: zabrakło (minus).</p><table class="licz"><tr><th>dzień</th><th>chętni</th><th>różnica</th><th>kara</th></tr>${BULKI.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${N.f(s.p - d[1])}</td><td>${N.f(MIARY[s.m][1](s.p - d[1]))}</td></tr>`).join('')}</table><p class="f">Średnia: ${N.f(eB(s.m, s.p), 1)}</p><p>Dane są wymyślone.</p>`,
      zadania: [
        { tresc: 'Miara „Kwadrat”: znajdź najlepszą liczbę bułek.', podpowiedz: 'Różowy punkt na dolnym wykresie ma leżeć w najniższym miejscu.', wniosek: '53 to zwykła średnia z tygodnia. Tłoczna sobota podciąga ją w górę.', gotowe: ({ s }) => s.m === 'kwadrat' && s.p === NAJ.kwadrat },
        { tresc: 'Miara „Odległość”: znajdź najlepszą liczbę bułek.', podpowiedz: 'Dno ma tu ostry czubek.', wniosek: 'Ustaw dni od najmniejszej sprzedaży do największej: 45 stoi dokładnie w środku. Sobota mogłaby mieć i 900, wynik byłby ten sam.', gotowe: ({ s }) => s.m === 'odl' && s.p === NAJ.odl },
        { tresc: 'Miara „Pieniądze”: znajdź najlepszą liczbę bułek.', podpowiedz: 'Brak kosztuje trzy razy więcej niż nadmiar, więc szukaj wyżej.', wniosek: 'Model celowo piecze za dużo, bo tak mu każe miara. Nie jest „mądrzejszy”, dostał inny cel.', gotowe: ({ s }) => s.m === 'zl' && s.p === NAJ.zl }],
    } },
    `<h2>Która miara kiedy</h2>
<table><tr><th>miara</th><th>dobra, gdy</th><th>uwaga</th></tr><tr><td>kwadrat</td><td>przewidujesz liczbę, a dane są w miarę czyste</td><td>jeden zepsuty przykład waży bardzo dużo</td></tr><tr><td>odległość</td><td>w danych trafiają się bzdury</td><td>nie przejmuje się rzadkimi, ale prawdziwymi skokami</td></tr><tr><td>własna, z kosztami</td><td>pomyłki w górę i w dół kosztują różnie</td><td>ktoś musi te koszty podać</td></tr><tr><td>kara za procenty</td><td>model wybiera odpowiedź, na przykład spam albo nie</td><td>poznasz ją w rozdziale <a href="#rozdzial-procenty">Tak czy nie, w procentach</a></td></tr></table>
<h2>Błąd ma dwa zastosowania</h2>
<p>Ten sam rachunek przyda się dwa razy, za każdym razem na innych przykładach:</p>
<ul><li><b>w czasie nauki</b> mówi, w którą stronę poprawić wagi</li><li><b>na sprawdzianie</b> tylko ocenia gotowy model i niczego w nim nie zmienia</li></ul>
<p>A gdy model już pracuje, błędu zwykle policzyć się nie da, bo nie znamy prawdziwej odpowiedzi. Po to właśnie pytamy model. Te trzy etapy rozdzielimy w przykładzie <a href="#przyklad-trzy-etapy">Nauka, sprawdzian, praca</a>.</p>
<h2>To samo w Javie</h2>
<pre>double blad(double[][] paragony, double a, double b) {
    double suma = 0;
    for (double[] p : paragony) {
        double roznica = a * p[0] + b - p[1];
        suma += roznica * roznica;
    }
    return suma / paragony.length;
}

// ta sama pętla, inna miara
double strata(double upieczone, double chetni) {
    double roznica = upieczone - chetni;
    return roznica > 0 ? roznica * 1 : -roznica * 3;
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Dobry model ma błąd 0”. Przy prawdziwych danych zero bywa wręcz podejrzane: może oznaczać, że model wykuł przykłady na pamięć. Wrócimy do tego w rozdziale <a href="#rozdzial-nowe-dane">Od problemu do decyzji</a>.</p></div>`],
  zabierasz: '<p><b>Błąd</b> to jedna liczba, która mówi, jak bardzo model się myli. Mniej znaczy lepiej. Miarę wybiera człowiek i ten wybór decyduje, czego model się nauczy.</p><p>Najmniejszy błąd znalazłeś ręcznie, na wyczucie. Teraz zrobimy z tego przepis, który wykona komputer.</p>',
  pojecia: [['Różnica', 'Wynik modelu minus prawdziwa wartość, osobno dla każdego przykładu.'], ['Błąd (strata)', 'Jedna liczba mówiąca, jak bardzo model się myli na wszystkich przykładach razem. Po angielsku loss.'], ['Błąd średniokwadratowy', 'Średnia z kwadratów różnic. Najczęstszy błąd, gdy przewidujemy liczbę. Skrót MSE.'], ['Błąd bezwzględny', 'Średnia z różnic bez znaku. Mniej wrażliwy na pojedyncze zepsute przykłady. Skrót MAE.'], ['Punkt odstający', 'Przykład leżący daleko od reszty: pomyłka w danych albo rzadki, ale prawdziwy przypadek.'], ['Mapa błędu', 'Rysunek, w którym każdy punkt to jedno ustawienie wag, a kolor to błąd modelu z tymi wagami.']],
  wzory: [['Błąd średniokwadratowy', 'błąd = średnia z (model − prawda)²'], ['Błąd bezwzględny', 'błąd = średnia z |model − prawda|']],
});
}

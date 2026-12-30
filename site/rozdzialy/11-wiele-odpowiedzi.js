{
const softmax = z => { const m = Math.max(...z), e = z.map(v => Math.exp(v - m)), s = e.reduce((a, b) => a + b); return e.map(v => v / s); }, naj = p => p.indexOf(Math.max(...p));
const UB = [['kurtka', 'kurtka', [-.6, 0, 8]], ['okulary', 'okulary', [.3, -.6, -2]], ['parasol', 'parasol', [0, .9, -4]]], KU = [2, 1, 0]; // kolory
const zU = (t, c) => UB.map(u => u[2][0] * t + u[2][1] * c + u[2][2]);
const PARY = { dziob: { n: 'Dziób: długość i wysokość', i: [1, 2], x: [32, 60, 4], y: [13, 22, 3], l: ['długość dzioba, mm', 'wysokość dzioba, mm'], k: ['długość', 'wysokość'], sr: [44, 17], sk: [5.5, 2] }, cialo: { n: 'Płetwa i masa', i: [3, 4], x: [170, 235, 15], y: [2500, 6500, 1000], l: ['długość płetwy, mm', 'masa, g'], k: ['płetwa', 'masa'], sr: [201, 4200], sk: [14, 800] } };
const znorm = {}; for (const k in PARY) { const p = PARY[k]; znorm[k] = PINGWINY.map(q => [(q[p.i[0]] - p.sr[0]) / p.sk[0], (q[p.i[1]] - p.sr[1]) / p.sk[1], q[0]]); }
const zG = (s, u, v) => s.W.map(w => w[0] * u + w[1] * v + w[2]), trafG = s => znorm[s.k].filter(p => { const z = zG(s, p[0], p[1]); return s.n > 0 ? naj(z) === p[2] : p[2] === 0; }).length;
const krokG = ({ s }) => { const D = znorm[s.k], G = s.W.map(() => [0, 0, 0]); let L = 0; for (const d of D) { const p = softmax(zG(s, d[0], d[1])); L -= Math.log(p[d[2]]) / D.length; p.forEach((v, k) => { const e = (v - (k === d[2] ? 1 : 0)) / D.length; G[k][0] += e * d[0]; G[k][1] += e * d[1]; G[k][2] += e; }); } if (s.n < 60 || s.n % 5 === 0) s.hist.push([s.n, L]); s.W.forEach((w, k) => w.forEach((_, j) => { w[j] -= G[k][j]; })); s.n++; };
const zero = () => ({ W: [[0, 0, 0], [0, 0, 0], [0, 0, 0]], n: 0, hist: [] });
Ksiazka.rozdzial('wiele-odpowiedzi', {
  wstep: 'Trzy gatunki, dziesięć cyfr, sto tysięcy słów. Wystarczy tyle neuronów na końcu, ile odpowiedzi, i sprawiedliwy sposób podziału stu procent.',
  tresc: [
    `<p>Wychodzisz z domu. Kurtka, okulary przeciwsłoneczne czy parasol? Jeden neuron nie wybierze z trzech. Dajmy więc każdej odpowiedzi własny neuron, z własnymi wagami. Każdy liczy swoją sumę z tych samych dwóch cech.</p>
<p>Zostają trzy liczby, na przykład 5, −3,5 i 0,5. Wygrywa największa, ale chcemy też wiedzieć, o ile. Funkcja <b>softmax</b> zamienia je na procenty, które razem dają 100. Większa suma dostaje nieproporcjonalnie więcej, ale nikt nie dostaje równego zera.</p>`,
    { przyklad: {
      id: 'ubranie', etap: 'praca', nazwa: 'Kurtka, okulary czy parasol?', rysunek: 'Trzy słupki z procentami dla kurtki, okularów i parasola',
      pytanie: 'Jest 12°C i pół nieba w chmurach. Czy sieć będzie pewna swego?',
      odpowiedz: 'Nie. Sumy kurtki i parasola są wtedy podobne: kurtka dostaje 54%, a parasol 40%. Punkt leży blisko granicy dwóch obszarów.',
      stan: { t: 5, c: 5 },
      suwaki: [['t', 'temperatura, °C', -5, 35, 1], ['c', 'zachmurzenie, 0 do 10', 0, 10, 1]],
      obrazy: [['siec', 'Sieć z trzema wynikami', 'Dwie cechy i trzy neurony wyniku'], ['mapa', 'Mapa trzech obszarów', 'Obszary, w których wygrywa każda odpowiedź']],
      dotyk({ s }, x, y) { s.t = Math.round(x); s.c = Math.round(y); },
      rysuj({ s, svg, o }) {
        const z = zU(s.t, s.c), p = softmax(z), w = naj(p), W = N.rozmiar(svg, 270), sz = (W - 24) / 3;
        svg.innerHTML = UB.map((u, i) => { const x = i * (sz + 12), h = p[i] * 170, k = N.KOL[KU[i]]; return `<rect x="${x.toFixed(1)}" y="26" width="${sz.toFixed(1)}" height="170" rx="8" fill="var(--pole)"/><rect x="${x.toFixed(1)}" y="${(196 - h).toFixed(1)}" width="${sz.toFixed(1)}" height="${h.toFixed(1)}" rx="8" fill="${k}"/>` + N.napis(x + sz / 2, 18, N.procent(p[i]), 'middle', 'font-weight:600;font-size:16px') + N.ikona(u[1], x + sz / 2 - 17, 204, 34, i === w ? k : 'var(--soft)') + N.napis(x + sz / 2, 258, u[0], 'middle', i === w ? 'font-weight:600' : 'fill:var(--soft)'); }).join('');
        N.siec(o.siec, { h: 240, kolumny: [[{ n: 'temp.', v: s.t + '°', ikona: 'termometr' }, { n: 'chmury', v: s.c, ikona: 'chmura' }], UB.map((u, i) => ({ n: u[0], v: z[i], kolor: N.KOL[KU[i]], wygrywa: i === w }))], wagi: [UB.map(u => [u[2][0], u[2][1]])], podpisy: true, max: 1, szerWynik: 96 });
        N.mapa(o.mapa, { h: 260, x: [-5, 35, 10], y: [0, 10, 2], xl: 'temperatura', yl: 'zachmurzenie', tlo: (x, y) => { const q = softmax(zU(x, y)), k = naj(q); return [KU[k], .1 + .5 * (q[k] - .33)]; }, rysuj: q => [[2, 2.5, 0], [27, 2, 1], [22, 8, 2]].map(m => N.ikona(UB[m[2]][1], q.X(m[0]) - 14, q.Y(m[1]) - 14, 28, N.KOL[KU[m[2]]])).join('') + N.kropka(q.X(s.t), q.Y(s.c), 8, 'var(--ink)', 'stroke="var(--card)" stroke-width="2.5"') });
      },
      rachunek({ s }) { const z = zU(s.t, s.c), m = z.map(v => Math.exp(v)), sum = m.reduce((a, b) => a + b), p = softmax(z); return `<table class="licz"><tr><th></th><th>suma</th><th>e<sup>suma</sup></th><th>część</th></tr>${UB.map((u, i) => `<tr><td>${u[0]}</td><td>${N.f(z[i], 1)}</td><td>${N.f(m[i], m[i] < 1 ? 3 : 1)}</td><td><b>${N.f(100 * p[i], 1)}%</b></td></tr>`).join('')}<tr><td>razem</td><td></td><td>${N.f(sum, 1)}</td><td>100%</td></tr></table><p>Softmax robi dwie rzeczy: podnosi e do każdej sumy, przez co wszystko staje się dodatnie, i dzieli przez całość.</p>`; },
      zadania: [
        { tresc: 'Znajdź pogodę, przy której okulary dostają ponad 90%.', podpowiedz: 'Ciepło i bezchmurnie.', wniosek: 'Głęboko w obszarze jedna suma wyraźnie wyprzedza pozostałe.', gotowe: ({ s }) => softmax(zU(s.t, s.c))[1] > .9 },
        { tresc: 'Znajdź pogodę, przy której sieć naprawdę się waha: dwie odpowiedzi mają ponad 40%.', podpowiedz: 'Na mapie dotknij granicy dwóch kolorów.', wniosek: 'Równe sumy to równe procenty. Wahanie widać na mapie jako blade miejsca.', gotowe: ({ s }) => softmax(zU(s.t, s.c)).filter(v => v > .4).length === 2 }],
    } },
    `<h2>Trzy gatunki naraz</h2>
<p>Wracamy na Antarktydę, tym razem po wszystkie 342 ptaki: 151 pingwinów Adeli, 68 maskowych i 123 białobrewe. Sieć ma dwa wejścia i trzy neurony wyniku. Uczy się tak samo jak w rozdziale 8, tylko procentów jest trzy.</p>
<p>Możesz też wybrać, <b>które pomiary</b> dostanie. To zwykle ważniejsza decyzja niż liczba neuronów.</p>`,
    { przyklad: {
      id: 'trzy-gatunki', etap: 'uczy', nazwa: 'Trzy gatunki pingwinów', rysunek: 'Mapa 342 pingwinów z trzema obszarami gatunków',
      pytanie: 'Masz do wyboru dwa pomiary dzioba albo długość płetwy i masę ciała. Które lepiej rozdzielą trzy gatunki?',
      odpowiedz: 'Dziób: sieć trafia około 96% ptaków. Po płetwie i masie łatwo poznać tylko dużego białobrewego. Adeli i maskowy mają podobne ciało i mieszają się na mapie.',
      stan: { k: 'dziob', ...zero() },
      suwaki: [], przyciski: [...Object.keys(PARY).map(k => ({ napis: PARY[k].n, klik: c => { c.stop(); Object.assign(c.s, { k }, zero()); }, wcisniety: c => c.s.k === k })), { napis: 'Jeden krok', klik: krokG }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { for (let i = 0; i < (c.s.n > 40 ? 5 : 1); i++) krokG(c); return c.s.n < 400; }, 60) }],
      obrazy: [['siec', 'Sieć i jej wagi', 'Dwa pomiary i trzy neurony wyniku'], ['tabela', 'Kto z kim jest mylony', 'Tabela pomyłek: prawdziwy gatunek i odpowiedź sieci'], ['blad', 'Średnia kara', 'Kara w czasie nauki', 'caly']],
      rysuj({ s, svg, o }) {
        const P = PARY[s.k], fn = (x, y) => zG(s, (x - P.sr[0]) / P.sk[0], (y - P.sr[1]) / P.sk[1]);
        N.mapa(svg, { h: 370, x: P.x, y: P.y, xl: P.l[0], yl: P.l[1], tlo: (x, y) => { const p = softmax(fn(x, y)), k = naj(p); return s.n ? [k, .08 + .5 * (p[k] - .33)] : [0, 0]; }, rysuj: q => PINGWINY.map(r => N.znak(r[0], q.X(r[P.i[0]]), q.Y(r[P.i[1]]), 4)).join('') });
        N.siec(o.siec, { h: 240, podpisy: s.n > 0, kolumny: [[{ n: P.k[0], ikona: 'linijka' }, { n: P.k[1], ikona: s.k === 'dziob' ? 'linijka' : 'waga' }], GATUNKI.map((g, i) => ({ n: g, kolor: N.KOL[i] }))], wagi: [s.W.map(w => [w[0], w[1]])], szerWynik: 98 });
        const T = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; znorm[s.k].forEach(p => { T[p[2]][s.n ? naj(zG(s, p[0], p[1])) : 0]++; });
        const W = N.rozmiar(o.tabela, 240), L = 84, b = (W - L) / 3; let t = N.napis(L + 1.5 * b, 13, 'sieć odpowiada', 'middle', 'fill:var(--soft)');
        GATUNKI.forEach((g, i) => { t += N.napis(L + (i + .5) * b, 33, g, 'middle', 'font-size:12px') + N.napis(0, 78 + i * 64, g, 'start', 'font-size:12.5px'); T[i].forEach((v, j) => { const r = T[i].reduce((x, y) => x + y); t += `<rect x="${(L + j * b + 2).toFixed(1)}" y="${42 + i * 64}" width="${(b - 4).toFixed(1)}" height="60" rx="8" fill="${i === j ? N.KOL[i] : 'var(--hot)'}" fill-opacity="${(v / r * .75 + (v ? .1 : .03)).toFixed(2)}" stroke="var(--line)"/>` + N.napis(L + (j + .5) * b, 78 + i * 64, String(v), 'middle', 'font-weight:600;font-size:17px'); }); });
        o.tabela.innerHTML = t; N.historia(o.blad, s.hist);
      },
      rachunek: ({ s }) => `<p class="duzy">Trafione: ${trafG(s)} z 342</p><p>To ${N.f(100 * trafG(s) / 342, 1)}%. Kroki: ${s.n}.</p><p>Kółka: Adeli. Kwadraty: maskowe. Trójkąty: białobrewe.</p><p>Wag i przesunięć jest dziewięć: po trzy na gatunek.</p>${s.n ? '' : '<p>Przed nauką wszystkie sumy są równe 0, więc każdy gatunek dostaje 33%. W tabeli wpisujemy wtedy pierwszy z listy.</p>'}<p>W tabeli pomyłek dobre odpowiedzi leżą na przekątnej, a różowe pola to pomyłki.</p>`,
      zadania: [
        { tresc: 'Dziób: naucz sieć trafiać co najmniej 325 z 342 ptaków.', podpowiedz: 'Naciśnij Run i poczekaj około stu kroków.', wniosek: 'Dziewięć liczb wystarczy na ponad 95% prawdziwych ptaków.', gotowe: ({ s }) => s.k === 'dziob' && trafG(s) >= 325 },
        { tresc: 'Płetwa i masa: ucz co najmniej 200 kroków i sprawdź w tabeli, które gatunki sieć myli.', podpowiedz: 'Zmień pomiary, naciśnij Run i patrz na wiersz „maskowy”.', wniosek: 'Sieć prawie nie rozpoznaje maskowych, bo z ciała wyglądają jak Adeli. Brakuje cechy, a nie nauki.', gotowe: ({ s }) => s.k === 'cialo' && s.n >= 200 }],
    } },
    `<p class="zrodlo">Dane: palmerpenguins (Horst, Hill, Gorman 2020), pomiary: Gorman, Williams, Fraser (2014), licencja CC0. Sieć jest tu sprawdzana na tych samych ptakach, na których się uczyła. Dlaczego to za mało, wyjaśni rozdział <a href="#rozdzial-nowe-dane">Od problemu do decyzji</a>.</p>
<h2>Most do modeli językowych</h2>
<p>Model językowy kończy się dokładnie tak samo. Różnica polega na liczbie neuronów wyniku: zamiast trzech gatunków ma po jednym na każdy token, czyli słowo albo jego kawałek. Zwykle to dziesiątki albo setki tysięcy. Pytanie brzmi: <b>w którym obszarze leży teraz to zdanie</b>, a softmax rozdziela procenty między następne słowa.</p>
<h2>To samo w Javie</h2>
<pre>double[] softmax(double[] sumy) {
    double razem = 0;
    double[] p = new double[sumy.length];
    for (int i = 0; i &lt; sumy.length; i++) {
        p[i] = Math.exp(sumy[i]);
        razem += p[i];
    }
    for (int i = 0; i &lt; p.length; i++) {
        p[i] /= razem;
    }
    return p;
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Sieć powie, jeśli nie zna odpowiedzi”. Softmax zawsze rozdaje równo 100%. Pokaż tej sieci kurę, a i tak wskaże któryś z trzech gatunków pingwinów.</p></div>`],
  zabierasz: '<p><b>Tyle neuronów na końcu, ile odpowiedzi</b>, a softmax zamienia ich sumy na procenty.</p><p>Każdy ptak w danych miał jednak podpisany gatunek. Co zrobić, gdy podpisów nie ma?</p>',
  pojecia: [['Softmax', 'Zamienia listę dowolnych liczb na procenty, które sumują się do 100. Największa liczba dostaje najwięcej.'], ['Tabela pomyłek', 'Tabela: prawdziwa grupa w wierszu, odpowiedź modelu w kolumnie. Pokazuje, kto z kim jest mylony. Fachowo macierz pomyłek.'], ['Dobór cech', 'Wybór pomiarów, które dostaje model. Złe cechy ograniczają go bardziej niż mała liczba neuronów.']],
  wzory: [['Softmax', 'pᵢ = e^zᵢ : (e^z₁ + e^z₂ + … + e^zₙ)']],
});
}

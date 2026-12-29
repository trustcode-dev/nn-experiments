{
const TAK = 'var(--yes)', NIE = 'var(--neg)';
const DNI = [[8, 7, 1], [2, 3, 0], [6, 9, 1], [8, 1, 0], [9, 5, 1], [3, 7, 0], [7, 6, 1], [1, 5, 0]];
const zP = (s, c = s.c, w = s.w) => s.w1 * c + s.w2 * w + s.b, trafP = s => DNI.filter(d => (zP(s, d[0], d[1]) > 0 ? 1 : 0) === d[2]).length;
const zR = (s, t = s.t, v = s.v) => s.w1 * t + s.w2 * v + s.b;
const MAILE = [['Wygrałeś telefon!!!', 3, 3, 1, 0, 1], ['Faktura za grudzień', 1, 0, 0, 1, 0], ['Mama: sto lat!!!!!', 0, 5, 0, 1, 0], ['Ostatnia szansa, kliknij', 5, 1, 0, 0, 1], ['Potwierdzenie rezerwacji', 2, 0, 0, 0, 0], ['Nowości ze sklepu', 5, 2, 0, 1, 0], ['Kasia: wygrana w meczu!', 0, 1, 1, 1, 0], ['Odbierz nagrodę!!!!', 1, 4, 1, 0, 1]];
const wM = s => [s.w1, s.w2, s.w3, s.w4], zM = (s, m) => wM(s).reduce((a, w, i) => a + w * m[i + 1], s.b), trafM = s => MAILE.filter(m => (zM(s, m) > 0 ? 1 : 0) === m[5]).length;
Ksiazka.rozdzial('dwie-cechy', {
  wstep: 'Decyzje rzadko zależą od jednej liczby. Zobaczysz, jak neuron łączy kilka cech w jedną sumę i dlaczego na mapie widać wtedy prostą kreskę.',
  tresc: [
    `<p>Czy wziąć parasol? Same chmury nie wystarczą: bywa pochmurno i sucho. Dołóżmy wilgotność. Neuron dostaje teraz dwie liczby i dwie wagi, po jednej na cechę:</p>
<p class="wzor">z = w₁ · chmury + w₂ · wilgotność + b</p>
<p>Gdy z wychodzi powyżej zera, neuron mówi „bierz”. To dalej ten sam rachunek co w taksówce, tylko z jednym składnikiem więcej.</p>
<p>Zmienia się za to rysunek. Dwie cechy to dwie osie, więc każdy dzień jest <b>punktem na mapie</b>, a odpowiedź pokazuje kolor.</p>`,
    { przyklad: {
      id: 'parasol', etap: 'reka', nazwa: 'Czy brać parasol?', rysunek: 'Mapa ośmiu dni: chmury w poziomie, wilgotność w pionie, kolor to odpowiedź neuronu',
      pytanie: 'Osiem dni: w cztery padało, w cztery było sucho. Czy da się je rozdzielić, patrząc tylko na chmury?',
      odpowiedz: 'Nie. Dzień z chmurami 8 i wilgotnością 1 był suchy, a dzień z chmurami 6 deszczowy. Dopiero obie cechy razem wystarczają, na przykład w₁ = 1, w₂ = 1, b = −12.',
      stan: { w1: 1, w2: 0, b: -2, c: 8, w: 1 },
      suwaki: [['w1', 'w₁: waga chmur', -1, 2, .1], ['w2', 'w₂: waga wilgotności', -1, 2, .1], ['b', 'b: przesunięcie', -20, 0, .5], ['c', 'Twój dzień: chmury', 0, 10, 1], ['w', 'Twój dzień: wilgotność', 0, 10, 1]],
      obrazy: [['siec', 'Neuron dla Twojego dnia', 'Dwie cechy, dwie wagi i decyzja'], ['szala', 'Co przemawia za, a co przeciw', 'Wkład każdej cechy w sumę']],
      dotyk({ s }, x, y) { s.c = Math.round(x); s.w = Math.round(y); },
      rysuj({ s, svg, o }) {
        N.mapa(svg, { x: [0, 10, 2], y: [0, 10, 2], xl: 'chmury', yl: 'wilgotność', tlo: (x, y) => [0, zP(s, x, y) > 0 ? .25 : 0], rysuj: q => q.prosta(s.w1, s.w2, s.b, 'var(--hot)', 4) + DNI.map(d => (d[2] ? N.ikona('kropla', q.X(d[0]) - 11, q.Y(d[1]) - 12, 22, TAK) : N.ikona('slonce', q.X(d[0]) - 11, q.Y(d[1]) - 11, 22, NIE)) + ((zP(s, d[0], d[1]) > 0 ? 1 : 0) !== d[2] ? N.kropka(q.X(d[0]), q.Y(d[1]), 16, 'none', 'stroke="var(--hot)" stroke-width="2.5" stroke-dasharray="4 3"') : '')).join('') + N.kropka(q.X(s.c), q.Y(s.w), 6, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
        const z = zP(s);
        N.siec(o.siec, { podpisy: true, h: 190, kolumny: [[{ n: 'chmury', v: s.c, ikona: 'chmura' }, { n: 'wilg.', v: s.w, ikona: 'kropla' }], [{ v: z }], [{ n: 'parasol', v: z > 0 ? 'bierz' : 'zostaw', wygrywa: z > 0 }]], wagi: [[[s.w1, s.w2]], [[1]]], max: 2 });
        N.szala(o.szala, [['chmury', s.w1 * s.c, 'chmura'], ['wilgotność', s.w2 * s.w, 'kropla'], ['b', s.b]], z > 0 ? ', czyli bierz parasol' : ', czyli zostaw');
      },
      rachunek: ({ s }) => `<p class="f">z = ${N.f(s.w1)} · ${s.c} + ${N.p(s.w2)} · ${s.w}${N.pm(s.b)} = ${N.f(zP(s))}</p><p>${zP(s) > 0 ? 'Powyżej zera: <b>bierz parasol</b>.' : 'Nie powyżej zera: <b>zostaw parasol</b>.'}</p><p>Krople to dni z deszczem, słońca to dni suche. Pomyłki są w przerywanym kółku.</p><p class="duzy">Trafione: ${trafP(s)} z 8</p><p>Dotknij mapy, żeby przenieść swój dzień.</p>`,
      zadania: [
        { tresc: 'Używając tylko chmur (w₂ = 0), traf 7 z 8 dni.', podpowiedz: 'Przesuwaj samo b. Kreska będzie pionowa.', wniosek: 'Ósmego dnia tak nie złapiesz. Pionowa kreska nie widzi wilgotności.', gotowe: ({ s }) => s.w2 === 0 && trafP(s) === 7 },
        { tresc: 'Traf wszystkie 8 dni.', podpowiedz: 'Daj obu cechom podobną wagę i dobierz b.', wniosek: 'Skośna kreska rozdziela dni, których żadna cecha osobno nie rozdzieli.', gotowe: ({ s }) => trafP(s) === 8 }],
    } },
    `<h2>Skąd bierze się kreska</h2>
<p>Kreska to wszystkie miejsca, w których suma wynosi dokładnie zero. Przy wagach 1 i 1 oraz b = −12 są to dni, w których chmury i wilgotność dają razem 12: (10, 2), (7, 5), (2, 10). Takie punkty zawsze leżą na jednej prostej.</p>
<ul><li><b>Wagi obracają kreskę.</b> Stoi ona w poprzek kierunku, w którym rośnie suma.</li><li><b>b ją przesuwa</b>, nie zmieniając kierunku.</li></ul>
<h2>Jeden neuron, cztery rysunki</h2>
<p>Neuron można narysować na wiele sposobów i w książkach spotkasz je wszystkie. Każdy pokazuje ten sam rachunek, ale podkreśla co innego. W następnym przykładzie widzisz cztery naraz i wszystkie reagują na te same suwaki.</p>`,
    { przyklad: {
      id: 'rower', etap: 'reka', nazwa: 'Rower: jeden neuron, cztery rysunki', rysunek: 'Schemat neuronu z temperaturą i wiatrem',
      pytanie: 'Ciepło zachęca do jazdy, a wiatr zniechęca. Jaki znak musi mieć waga wiatru?',
      odpowiedz: 'Ujemny. Przy wadze −0,5 każde 10 km/h wiatru zabiera 5 punktów, czyli tyle, ile daje 5 stopni.',
      stan: { w1: 1, w2: -.5, b: -5, t: 18, v: 20, obr: 310 },
      suwaki: [['t', 'temperatura, °C', 0, 30, 1], ['v', 'wiatr, km/h', 0, 60, 1], ['w1', 'w₁: waga temperatury', -2, 2, .1], ['w2', 'w₂: waga wiatru', -2, 2, .1], ['b', 'b: przesunięcie', -30, 30, 1], ['obr', 'obrót kartki, °', 0, 360, 5]],
      obrazy: [['szala', 'Rysunek 2: za i przeciw', 'Wkład temperatury i wiatru'], ['mapa', 'Rysunek 3: mapa z góry', 'Mapa temperatury i wiatru z kreską zgięcia'], ['kartka', 'Rysunek 4: zgięta kartka', 'Wynik neuronu jako wysokość nad mapą', 'caly']],
      dotyk({ s }, x, y) { s.t = Math.round(x); s.v = Math.round(y); },
      rysuj({ s, svg, o }) {
        const z = zR(s), a = N.mx(z);
        N.siec(svg, { podpisy: true, h: 210, max: 2, kolumny: [[{ n: 'temp.', v: s.t + '°', ikona: 'termometr' }, { n: 'wiatr', v: s.v, ikona: 'wiatr' }], [{ v: z, n: 'suma', cicho: !a }], [{ n: 'ochota', v: a, wygrywa: a > 0 }]], wagi: [[[s.w1, s.w2]], [[1]]] });
        N.szala(o.szala, [['temperatura', s.w1 * s.t, 'termometr'], ['wiatr', s.w2 * s.v, 'wiatr'], ['b', s.b]], a ? ', jedziesz' : ', zostajesz');
        N.mapa(o.mapa, { h: 300, x: [0, 30, 5], y: [0, 60, 10], xl: 'temperatura', yl: 'wiatr', tlo: (x, y) => [2, N.mx(zR(s, x, y)) / 40], rysuj: q => q.prosta(s.w1, s.w2, s.b, 'var(--hot)', 4) + N.ikona('rower', q.X(s.t) - 12, q.Y(s.v) - 26, 24) + N.kropka(q.X(s.t), q.Y(s.v), 5, 'var(--ink)') });
        // kartka w rzucie: mapa leży na stole, wysokość to wynik neuronu
        const W = N.rozmiar(o.kartka, 300), th = s.obr * Math.PI / 180, C = Math.cos(th), D = Math.sin(th), sk = Math.min(230, W * .56), mz = Math.max(20, ...[[0, 0], [30, 0], [0, 60], [30, 60]].map(q => zR(s, ...q)));
        const P = (t, v, h) => { const x = t / 30 - .5, y = v / 60 - .5; return [W / 2 + sk * (x * C - y * D), 186 + sk * .42 * (x * D + y * C) - 120 * h]; }, wys = (t, v) => N.mx(zR(s, t, v)) / mz, pola = [];
        for (let i = 0; i < 15; i++) for (let j = 0; j < 15; j++) { const r = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(q => [q[0] * 2, q[1] * 4]), h = r.map(q => wys(...q)); pola.push([(i - 7) * D + (j - 7) * C, `<polygon points="${r.map((q, k) => P(q[0], q[1], h[k]).map(n => n.toFixed(1)).join(',')).join(' ')}" fill="${Math.max(...h) > 0 ? 'var(--knee)' : 'var(--line)'}" fill-opacity=".85" stroke="var(--card)" stroke-width=".8"/>`]); }
        const e = P(s.t, s.v, wys(s.t, s.v)), n1 = P(30, s.v, 0), g = (t, v) => P(t, v, 0);
        o.kartka.innerHTML = pola.sort((x, y) => x[0] - y[0]).map(q => q[1]).join('') + N.linia(...g(s.t, s.v), ...e, 'var(--ink)', 2, N.kreski) + N.kropka(...e, 8, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') + N.napis(...g(34, 30), 'cieplej', 'middle', 'font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:5px') + N.napis(...g(15, 69), 'mocniej wieje', 'middle', 'font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:5px') + N.napis(2, 292, 'Szary: wynik 0. Fioletowy: wznosi się.', 'start', 'fill:var(--soft)');
      },
      rachunek: ({ s }) => `<p>Rysunek 1 to schemat: cechy, wagi na kreskach, suma i wynik.</p><p class="f">z = ${N.f(s.w1)} · ${s.t} + ${N.p(s.w2)} · ${s.v}${N.pm(s.b)} = ${N.f(zR(s))}</p><p class="f">wynik = max(0; ${N.f(zR(s))}) = ${N.f(N.mx(zR(s)))}</p><p>Różowa kreska na mapie i zgięcie kartki to to samo miejsce: suma równa 0.</p>`,
      zadania: [
        { tresc: 'Ustaw pogodę dokładnie na zgięciu: suma ma wynosić 0.', podpowiedz: 'Zostaw wagi, zmieniaj temperaturę i wiatr. Na mapie traf w różową kreskę.', wniosek: 'Kreska to remis: argumenty za i przeciw dokładnie się znoszą.', gotowe: ({ s }) => Math.abs(zR(s)) < .01 },
        { tresc: 'Spraw, żeby wiatr przestał się liczyć.', podpowiedz: 'Która waga należy do wiatru?', wniosek: 'Kreska stanęła pionowo, a kartka zgina się tylko wzdłuż temperatury. Zostało kolano z rozdziału 4.', gotowe: ({ s }) => s.w2 === 0 && s.w1 !== 0 },
        { tresc: 'Zmień neuron tak, by w bezwietrzny dzień odzywał się dopiero powyżej 10°C.', podpowiedz: 'Przy wietrze 0 zostaje w₁ · temperatura + b. Kiedy to jest zero?', wniosek: 'Przy jednej cesze kolano znowu wypada w −b : w₁.', gotowe: ({ s }) => s.w1 > 0 && Math.abs(-s.b / s.w1 - 10) < .01 }],
    } },
    `<h2>Więcej cech niż wymiarów</h2>
<p>Trzy cechy to już sześcian, a czterech nie narysujesz. Neuronowi to nie przeszkadza: dochodzi kolejne mnożenie i kolejny składnik sumy.</p>
<p>Zamiast mapy lepiej wtedy patrzeć na <b>słupki za i przeciw</b>. Tak działały pierwsze filtry spamu: każda podejrzana cecha dokładała punkty, a znany nadawca je odejmował.</p>`,
    { przyklad: {
      id: 'spam', etap: 'reka', nazwa: 'Skrzynka: spam czy nie?', rysunek: 'Osiem wiadomości z sumą punktów i oceną neuronu',
      pytanie: 'Mama napisała „sto lat!!!!!” z pięcioma wykrzyknikami. Jak nie wrzucić jej do spamu, a złapać „Odbierz nagrodę!!!!”?',
      odpowiedz: 'Dać mocną ujemną wagę znanemu nadawcy. Wykrzykniki nadal mogą być podejrzane, ale zaufany nadawca je przeważa.',
      stan: { w1: 1, w2: 1, w3: 1, w4: 1, b: -3, m: 1 },
      suwaki: [['w1', 'waga: liczba linków', -6, 6, .5], ['w2', 'waga: wykrzykniki', -6, 6, .5], ['w3', 'waga: słowo o wygranej', -6, 6, .5], ['w4', 'waga: znany nadawca', -6, 6, .5], ['b', 'b: przesunięcie', -10, 2, .5], ['m', 'wybrana wiadomość', 1, 8, 1]],
      obrazy: [['siec', 'Neuron dla wybranej wiadomości', 'Cztery cechy wiadomości i decyzja'], ['szala', 'Skąd ta suma', 'Wkład każdej cechy']],
      rysuj({ s, svg, o }) {
        const H = MAILE.length * 40 + 6, W = N.rozmiar(svg, H), sr = W * .76, mz = Math.max(4, ...MAILE.map(m => Math.abs(zM(s, m))));
        svg.innerHTML = MAILE.map((m, i) => { const y = i * 40 + 3, z = zM(s, m), sp = z > 0, ok = (sp ? 1 : 0) === m[5], d = Math.abs(z) / mz * W * .095; return `<rect x="0" y="${y}" width="${W}" height="36" rx="8" fill="${i + 1 === s.m ? 'var(--pole)' : 'none'}" stroke="${ok ? 'var(--line)' : 'var(--hot)'}" stroke-width="${ok ? 1 : 2.5}"/>` + N.ikona('list', 7, y + 8, 20, m[5] ? NIE : TAK) + N.napis(33, y + 23, m[0], 'start', 'font-size:12.5px') + `<rect x="${(z < 0 ? sr - d : sr).toFixed(1)}" y="${y + 10}" width="${d.toFixed(1)}" height="16" rx="3" fill="${sp ? NIE : TAK}"/>` + N.linia(sr, y + 6, sr, y + 30, 'var(--soft)', 1) + N.napis(W - 6, y + 23, sp ? 'spam' : 'ok', 'end', 'font-weight:600'); }).join('');
        const m = MAILE[s.m - 1], z = zM(s, m);
        N.siec(o.siec, { podpisy: true, max: 6, odstep: 54, kolumny: [[{ n: 'linki', v: m[1], ikona: 'link' }, { n: 'wykrz.', v: m[2], ikona: 'wykrzyknik' }, { n: 'wygrana', v: m[3], ikona: 'puchar' }, { n: 'znany', v: m[4], ikona: 'osoba' }], [{ v: z }], [{ n: 'ocena', v: z > 0 ? 'spam' : 'ok', wygrywa: z > 0 }]], wagi: [[wM(s)], [[1]]] });
        N.szala(o.szala, [['linki', s.w1 * m[1], 'link'], ['wykrzykniki', s.w2 * m[2], 'wykrzyknik'], ['wygrana', s.w3 * m[3], 'puchar'], ['znany', s.w4 * m[4], 'osoba'], ['b', s.b]]);
      },
      rachunek({ s }) { const m = MAILE[s.m - 1]; return `<p>„${m[0]}”:</p><p class="f">${wM(s).map((w, i) => `${N.p(w)} · ${m[i + 1]}`).join(' + ')}${N.pm(s.b)} = ${N.f(zM(s, m))}</p><p>Słowo o wygranej i znany nadawca to cechy tak lub nie, więc zapisujemy je jako 1 albo 0.</p><p>Pomarańczowa koperta to prawdziwy spam, niebieska to zwykła wiadomość. Pomyłki mają różową ramkę.</p><p class="duzy">Trafione: ${trafM(s)} z 8</p>`; },
      zadania: [
        { tresc: 'Oceń poprawnie wszystkie 8 wiadomości.', podpowiedz: 'Znany nadawca: mocno na minus. Potem linki i słowo o wygranej na plus, a na końcu dobierz b.', wniosek: 'Pięć pokręteł zamiast długiej listy reguł if.', gotowe: ({ s }) => trafM(s) === 8 },
        { tresc: 'Zrób to samo, ale jedną z czterech wag ustaw na 0.', podpowiedz: 'Sprawdź, czy wykrzykniki w ogóle są potrzebne.', wniosek: 'Ta cecha nic nie wnosi. Sieć ucząca się sama też potrafi wyzerować zbędne wejście.', gotowe: ({ s }) => trafM(s) === 8 && wM(s).some(w => w === 0) }],
    } },
    `<h2>To samo w Javie</h2>
<pre>double suma(double[] cechy, double[] wagi, double b) {
    double z = b;
    for (int i = 0; i &lt; cechy.length; i++) {
        z += wagi[i] * cechy[i];
    }
    return z;
}

boolean spam(double[] wiadomosc) {
    double[] wagi = {1, 0, 4, -5};   // linki, wykrzykniki, wygrana, znany
    return suma(wiadomosc, wagi, -4) > 0;
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Większa waga znaczy ważniejsza cecha”. Tylko gdy cechy mają podobną skalę. Waga 1 przy wietrze do 60 km/h waży więcej niż waga 3 przy cesze, która przyjmuje najwyżej 1.</p></div>`],
  zabierasz: '<p><b>Neuron z wieloma cechami</b> to suma „za” i „przeciw”. Na mapie dwóch cech jego granica jest prostą kreską.</p><p>Na razie odpowiedź jest twarda: tak albo nie, choćby suma wynosiła 0,01. Przydałoby się wiedzieć, jak bardzo neuron jest pewny.</p>',
  pojecia: [['Mapa cech', 'Rysunek, w którym każda oś to jedna cecha, a każdy przypadek to punkt.'], ['Klasyfikacja', 'Przypisywanie przypadku do jednej z ustalonych grup, na przykład spam albo nie spam.'], ['Granica decyzji', 'Miejsca na mapie, w których model przechodzi z jednej odpowiedzi na drugą. Dla jednego neuronu to prosta.'], ['Cecha tak lub nie', 'Cecha zapisana jako 1 albo 0, na przykład „nadawca jest znany”.']],
  wzory: [['Suma ważona', 'z = w₁ · x₁ + w₂ · x₂ + … + b'], ['Granica decyzji', 'w₁ · x₁ + w₂ · x₂ + b = 0']],
});
}

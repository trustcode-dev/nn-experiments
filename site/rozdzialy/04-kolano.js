{
const W2 = e => (e.clientWidth || 320) > 560; // czy cztery obrazki mieszczą się w rzędzie
Ksiazka.rozdzial('kolano', {
  wstep: 'Prosta ma wadę: nie umie się zatrzymać. Wystarczy pozwolić jej na jedno zgięcie i mamy neuron.',
  tresc: [
    `<p>Parking przed sklepem: 3 godziny gratis, potem 4 zł za każdą następną. Spróbuj opisać to prostą. Jeśli dobrze liczy piątą godzinę, to za pierwszą wychodzi jej kwota ujemna, czyli parking dopłaca Tobie.</p>
<p>Naprawa jest prosta: jeśli rachunek wyszedł poniżej zera, wpisz zero. Matematycy zapisują to słowem <b>max</b>, czyli „większa z dwóch liczb”:</p>
<p class="wzor">wynik = max(0; a · x + b)</p>
<p>Na wykresie prosta kładzie się na podłodze, a w pewnym miejscu odrywa się od niej i rusza w górę. To miejsce nazwiemy kolanem.</p>`,
    { przyklad: {
      id: 'gratis', etap: 'reka', nazwa: 'Parking z darmowymi godzinami', rysunek: 'Prosta z kolanem i ceny parkingu',
      pytanie: 'Trzy godziny gratis, potem 4 zł za każdą. Co zrobić z prostą, która na początku schodzi poniżej zera?',
      odpowiedz: 'Wziąć większą z dwóch liczb: zero albo wynik prostej. Dla tego parkingu to max(0; 4 · x − 12), a kolano wypada przy 12 : 4 = 3 godzinach.',
      stan: { a: 5, b: -10, x: 1, z: 0 },
      suwaki: [['a', 'a: zł za godzinę', -6, 8, .5], ['b', 'b: przesunięcie', -20, 20, 1], ['x', 'x: godziny', 0, 10, .5]],
      przyciski: [{ napis: c => 'Zagięcie: ' + (c.s.z ? 'włączone' : 'wyłączone'), klik: c => { c.s.z = c.s.z ? 0 : 1; }, wcisniety: c => c.s.z }],
      rysuj({ s, svg, o }) {
        const l = x => s.a * x + s.b, y = x => s.z ? N.mx(l(x)) : l(x);
        N.wykres(svg, { x: [0, 10, 2], y: [-20, 40, 10], xl: 'godziny', yl: 'zł', rysuj: q => (s.z ? q.krzywa(l, 'var(--soft)', 2, N.kreski) : '') + q.krzywa(y, 'var(--knee)', 4) + [...Array(11).keys()].map(x => N.kropka(q.X(x), q.Y(N.mx(4 * x - 12)), 4.5, 'var(--yes)')).join('') + (s.a && s.z ? N.kropka(q.X(-s.b / s.a), q.Y(0), 7, 'var(--neg)') : '') + N.kropka(q.X(s.x), q.Y(y(s.x)), 8, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
        const z = l(s.x), w = y(s.x); N.siec(o.siec, { podpisy: true, h: 130, max: 8, kolumny: [[{ n: 'godziny', v: s.x, ikona: 'zegar' }], [{ v: z, n: 'suma' }], [{ v: w, n: s.z ? 'kolano' : 'bez zgięcia', cicho: !w }], [{ n: 'cena', v: N.f(w) + ' zł', wygrywa: w > 0 }]], wagi: [[[s.a]], [[1]], [[1]]] });
      },
      obrazy: [['siec', 'Ten sam neuron jako schemat', 'Godziny, suma, kolano i cena', 'caly']],
      rachunek({ s }) {
        const z = s.a * s.x + s.b;
        return `<p class="f">z = ${N.f(s.a)} · ${N.f(s.x)}${N.pm(s.b)} = ${N.f(z)}</p>${s.z ? `<p class="f">wynik = max(0; ${N.f(z)}) = ${N.f(N.mx(z))} zł</p>` : `<p class="f">wynik = ${N.f(z)} zł${z < 0 ? ', czyli parking dopłaca Tobie' : ''}</p>`}<p>Kolano wypada tam, gdzie a · x + b = 0, czyli x = −b : a${s.a ? ` = <b>${N.f(-s.b / s.a)}</b>` : '. Przy a = 0 kolana nie ma.'}</p>`;
      },
      zadania: [
        { tresc: 'Dopasuj neuron do niebieskich punktów: 3 godziny gratis, potem 4 zł za godzinę.', podpowiedz: 'Włącz zagięcie. Najpierw a, bo to cena godziny, potem b tak, żeby −b : a = 3.', wniosek: 'max(0; 4 · x − 12). Jeden wzór opisuje i darmowe, i płatne godziny.', gotowe: ({ s }) => !!s.z && s.a === 4 && s.b === -12 },
        { tresc: 'Odwróć kolano: niech neuron działa tylko poniżej 5 godzin.', podpowiedz: 'Waga może być ujemna. Kolano nadal wypada w −b : a.', wniosek: 'Znak wagi decyduje, po której stronie kolana neuron się odzywa.', gotowe: ({ s }) => !!s.z && s.a < 0 && s.b / -s.a === 5 }],
    } },
    `<h2>Skąd bierze się kolano</h2>
<p>Narysuj w myślach dwie linie: podłogę na wysokości 0 i zwykłą prostą. <b>max</b> w każdym miejscu wybiera tę, która jest wyżej. Po jednej stronie wygrywa podłoga, po drugiej prosta, a zmiana następuje tam, gdzie się przecinają. Linia się nie przerywa, bo w punkcie przesiadki obie są na tej samej wysokości.</p>
<p>Przecięcie z podłogą to a · x + b = 0. Stąd wzór na kolano: <b>x = −b : a</b>. Obie liczby je przesuwają, ale tylko a zmienia stromiznę za kolanem.</p>
<h2>Jak może leżeć kolano?</h2>
<p>To miejsce nazywa się też <b>progiem</b>: po jednej jego stronie neuron milczy, po drugiej działa. Pełne ustawienie kolana to odpowiedzi na trzy pytania:</p>
<ul><li><b>Gdzie jest próg?</b> Tam, gdzie a · x + b = 0.</li><li><b>Po której stronie neuron działa?</b> Mówi o tym znak a.</li><li><b>W górę czy w dół?</b> Sam neuron nigdy nie zejdzie poniżej zera. Ale ten, kto dostaje jego wynik, może go pomnożyć przez liczbę ujemną. Nazwijmy ten mnożnik v.</li></ul>
<p>Dwa kierunki razy dwa zwroty to cztery ułożenia. Obejrzyj każde.</p>`,
    { przyklad: (() => {
      const y = s => x => s.v * N.mx(s.a * x + s.b), prog = s => s.a ? -s.b / s.a : null, UL = [['w prawo, w górę', 1, 1], ['w lewo, w górę', -1, 1], ['w prawo, w dół', 1, -1], ['w lewo, w dół', -1, -1]], ktore = s => UL.findIndex(u => u[1] === Math.sign(s.a) && u[2] === Math.sign(s.v)), blisko = (s, p) => s.a !== 0 && Math.abs(prog(s) - p) < .01;
      return {
        id: 'ulozenia', etap: 'reka', nazwa: 'Cztery ułożenia kolana', rysunek: 'Neuron z zaznaczonym progiem oraz stroną, po której działa i po której milczy', naglowek: 'Próg krok po kroku',
        pytanie: 'Neuron −2x + 4 ma próg w x = 2. Po której stronie progu działa?',
        odpowiedz: 'Po lewej. Dla x = 0 wychodzi 4, więc neuron działa. Dla x = 3 wychodzi −2, a kolano robi z tego 0. Ujemne a odwraca kolano.',
        stan: { a: 1, b: 2, v: 1, x: 1 },
        suwaki: [['a', 'a: kierunek i stromość', -4, 4, .5], ['b', 'b: przesunięcie (bias)', -10, 10, .5], ['v', 'v: mnożnik wyniku', -2, 2, .5], ['x', 'x: wejście', -6, 6, .5]],
        przyciski: UL.map(u => ({ napis: u[0][0].toUpperCase() + u[0].slice(1), klik: ({ s }) => { const p = prog(s) ?? 0; s.a = u[1] * (Math.abs(s.a) || 1); s.b = Math.max(-10, Math.min(10, Math.round(-p * s.a * 2) / 2)); s.v = u[2] * (Math.abs(s.v) || 1); }, wcisniety: ({ s }) => UL[ktore(s)] === u })),
        obrazy: [['kolko', 'Ten sam neuron tak, jak rysuje się go na tablicy', 'Kółko x, strzałka z wagą a, kółko neuronu podzielone na sumę i kolano, strzałka z wynikiem', 'caly'], ['cztery', 'Wszystkie cztery ułożenia', 'Cztery małe wykresy, obecne ułożenie wyróżnione', 'caly']],
        rysuj({ s, svg, o }) {
          const p = prog(s), f = y(s);
          N.wykres(svg, { h: 330, x: [-6, 6, 2], y: [-10, 10, 5], xl: 'x', yl: 'wynik', rysuj: q => {
            const od = p === null ? (s.b > 0 ? -6 : 6) : s.a > 0 ? p : -6, dok = p === null ? 6 : s.a > 0 ? 6 : p, X1 = q.X(Math.max(-6, Math.min(6, od))), X2 = q.X(Math.max(-6, Math.min(6, dok))), g = q.Y(10), d = q.Y(-10);
            return (X2 > X1 ? `<rect x="${X1.toFixed(1)}" y="${g.toFixed(1)}" width="${(X2 - X1).toFixed(1)}" height="${(d - g).toFixed(1)}" fill="var(--knee)" fill-opacity=".1"/>` : '') + (X2 - X1 > 60 ? N.napis((X1 + X2) / 2, g + 16, 'działa', 'middle', 'fill:var(--knee);font-weight:600') : '')
              + (p !== null && p > -4.5 && s.a > 0 ? N.napis((q.X(-6) + q.X(Math.min(6, p))) / 2, g + 16, 'milczy', 'middle', 'fill:var(--soft)') : p !== null && p < 4.5 && s.a < 0 ? N.napis((q.X(6) + q.X(Math.max(-6, p))) / 2, g + 16, 'milczy', 'middle', 'fill:var(--soft)') : '')
              + q.krzywa(x => s.a * x + s.b, 'var(--soft)', 2, N.kreski) + q.krzywa(f, 'var(--hot)', 5) + (p !== null && Math.abs(p) <= 6 ? N.linia(q.X(p), g, q.X(p), d, 'var(--neg)', 1.5, N.kreski) + N.kropka(q.X(p), q.Y(0), 8, 'var(--neg)', 'stroke="var(--card)" stroke-width="2"') + N.napis(q.X(p) + (p > 3 ? -10 : 10), q.Y(0) + 22, 'próg ' + N.f(p), p > 3 ? 'end' : 'start', 'font-weight:600;fill:var(--neg);paint-order:stroke;stroke:var(--card);stroke-width:4px') : '') + N.kropka(q.X(s.x), q.Y(f(s.x)), 8, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"');
          } });
          { const W = N.rozmiar(o.kolko, 190), cy = 92, r = 62, cx = W / 2, x0 = Math.max(26, cx - 270), x1 = Math.min(W - 30, cx + 270), z = s.a * s.x + s.b, on = z > 0, gr = 'marker-end="url(#grot-k)"', kx = cx + r * .5, m = r * .32;
            o.kolko.innerHTML = '<defs><marker id="grot-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>' + N.linia(x0 + 24, cy, cx - r - 3, cy, 'var(--knee)', 3, gr) + N.linia(cx + r, cy, x1 - 26, cy, on ? 'var(--hot)' : 'var(--line)', 3, gr) + N.kropka(x0, cy, 23, 'var(--pole)', 'stroke="var(--soft)" stroke-width="2"') + N.napis(x0, cy + 5, N.f(s.x), 'middle', 'font-weight:600') + N.napis(x0, cy + 44, 'x', 'middle', 'fill:var(--soft)') + N.napis((x0 + 24 + cx - r) / 2, cy - 12, 'a = ' + N.f(s.a), 'middle', 'font-weight:600;fill:var(--knee)')
              + N.kropka(cx, cy, r, 'var(--card)', 'stroke="var(--knee)" stroke-width="2.5"') + N.linia(cx, cy - r, cx, cy + r, 'var(--knee)', 2) + N.napis(cx - r * .48, cy - 6, 'a·x + b', 'middle', 'font-size:12px') + N.napis(cx - r * .48, cy + 16, N.f(z), 'middle', 'font-weight:600;font-size:16px') + `<path d="M${kx - m} ${cy + 12}H${kx}L${kx + m} ${cy - 16}" fill="none" stroke="var(--hot)" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>` + N.napis(cx, cy + r + 24, `lewa połówka liczy, prawa zgina; b = ${N.f(s.b)}`, 'middle', 'fill:var(--soft)') + N.napis((cx + r + x1 - 26) / 2, cy - 12, 'y', 'middle', 'font-weight:600;fill:var(--hot)') + N.napis(x1, cy + 6, N.f(N.mx(z)), 'middle', 'font-weight:600;font-size:18px'); }
          { const W = N.rozmiar(o.cztery, W2(o.cztery) ? 150 : 270), kol = W2(o.cztery) ? 4 : 2, b = W / kol, akt = ktore(s); o.cztery.innerHTML = UL.map((u, i) => { const X = i % kol * b + 6, Y = Math.floor(i / kol) * 135 + 4, w = b - 12, h = 96, m = Y + h / 2, c = X + w / 2, dl = w / 2 - 12, kr = i === akt; return `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="10" fill="var(--pole)" stroke="${kr ? 'var(--hot)' : 'var(--line)'}" stroke-width="${kr ? 3 : 1}"/><path d="M${c - u[1] * dl} ${m}H${c}L${c + u[1] * dl} ${m - u[2] * 36}" fill="none" stroke="${kr ? 'var(--hot)' : 'var(--knee)'}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>` + N.napis(c, Y + h + 19, `a ${u[1] > 0 ? '> 0' : '< 0'}, v ${u[2] > 0 ? '> 0' : '< 0'}`.replace(/</g, '&lt;'), 'middle', kr ? 'font-weight:600' : ''); }).join(''); }
        },
        rachunek({ s }) {
          const p = prog(s), z = s.a * s.x + s.b, t = x => { const u = s.a * x + s.b; return `<tr><td>${N.f(x)}</td><td>${N.f(u)}</td><td>${N.f(N.mx(u))}</td><td><b>${N.f(y(s)(x))}</b></td></tr>`; };
          if (p === null) return `<p>Dla a = 0 wejście niczego nie zmienia. Zostaje sama liczba b, więc nie ma progu ani kolana.</p><p class="f">wynik = ${N.f(s.v)} · max(0; ${N.f(s.b)}) = ${N.f(y(s)(0))}</p>`;
          return `<p>Próg jest tam, gdzie środek daje zero:</p><p>${N.f(s.a)} · x${N.pm(s.b)} = 0<br>${N.f(s.a)} · x = ${N.f(-s.b)}</p><p class="f">x = ${N.f(-s.b)} : ${N.p(s.a)} = ${N.f(p)}</p><p>Neuron działa <b>${s.a > 0 ? 'na prawo' : 'na lewo'}</b> od progu, bo a jest ${s.a > 0 ? 'dodatnie' : 'ujemne'}.</p><table class="licz"><tr><th>x</th><th>a·x + b</th><th>po kolanie</th><th>razy v</th></tr>${[p - 1, p, p + 1].map(t).join('')}</table><p>Twoje x = ${N.f(s.x)}: środek ${N.f(z)}, wynik <b>${N.f(y(s)(s.x))}</b>. ${z > 0 ? 'Neuron działa.' : 'Neuron milczy.'}</p>`;
        },
        zadania: [
          { tresc: 'Parasol: ustaw a = 2 i próg w x = 2, w górę.', podpowiedz: 'Próg to −b : a. Jakie b podzielone przez 2 da 2, z odwróconym znakiem?', wniosek: 'max(0; 2x − 4). Przesunięcie jest tak duże, że wejście musi najpierw dojść do 2.', gotowe: ({ s }) => s.a === 2 && s.b === -4 && s.v > 0 },
          { tresc: 'Zostaw próg w x = 2, ale niech neuron działa po lewej stronie.', podpowiedz: 'Zmień znak a. Co trzeba wtedy zrobić z b, żeby próg nie uciekł?', wniosek: 'Zmieniły znak obie liczby: −2x + 4 zamiast 2x − 4. Próg ten sam, strona przeciwna.', gotowe: ({ s }) => s.a < 0 && blisko(s, 2) && s.v > 0 },
          { tresc: 'Zrób kolano, które schodzi w dół na prawo od x = −3.', podpowiedz: 'a dodatnie, v ujemne, a b trzy razy większe od a.', wniosek: 'W dół ciągnie dopiero mnożnik v. Z takich kolan w następnym rozdziale zrobisz limit i daszek.', gotowe: ({ s }) => s.a > 0 && s.v < 0 && blisko(s, -3) },
          { tresc: 'Spraw, żeby kolano zniknęło, a wynik był stały i większy od zera.', podpowiedz: 'Kiedy x przestaje mieć znaczenie?', wniosek: 'Przy a = 0 zostaje samo b. Neuron ma zdanie, zanim zobaczy dane, i już go nie zmienia.', gotowe: ({ s }) => s.a === 0 && y(s)(0) > 0 }],
      };
    })() },
    `<table><tr><th>co zmieniasz</th><th>co robi kolano</th></tr><tr><td><b>znak a</b></td><td>odwraca się: działa na prawo albo na lewo od progu</td></tr><tr><td><b>wielkość a</b></td><td>robi się bardziej strome, a próg zbliża się do zera, jeśli b stoi</td></tr><tr><td><b>b</b></td><td>próg się przesuwa, stromość zostaje</td></tr><tr><td><b>znak v</b></td><td>ramię idzie w górę albo w dół</td></tr></table>
<p><b>Bias</b> to angielska nazwa przesunięcia b. Znaczy tyle co skłonność: przy x = 0 zostaje samo b, czyli nastawienie neuronu, zanim zobaczy dane. Każdy neuron ma jeden bias, bez względu na liczbę wejść.</p>
<p>Przy dwóch wejściach próg nie jest już punktem, tylko kreską na mapie, a wykres zgiętą kartką. Zobaczysz to w przykładzie <a href="#przyklad-rower">Rower: jeden neuron, cztery rysunki</a>.</p>
<h2>Jeden neuron czy dwie proste?</h2>
<p>Skoro kolano to przesiadka z jednej linii na drugą, to może wystarczą dwie zwykłe proste? Zależy, co z nimi zrobisz. Można je dodać albo w każdym miejscu wybrać jedną z nich. Tylko jeden z tych pomysłów coś zgina.</p>
<p>Przykład z życia: firma ma dwie taryfy i zawsze liczy Ci <b>droższą</b>. Pierwsza to 10 zł na start i 2 zł za kilometr, druga 2 zł na start i 4 zł za kilometr.</p>`,
    { przyklad: {
      id: 'dwie-proste', etap: 'reka', nazwa: 'Dwie proste: dodać czy wybrać?', rysunek: 'Dwie proste i wynik ich dodania albo wyboru',
      pytanie: 'Masz dwie proste, 2x + 10 i 4x + 2. Kiedy powstanie z nich kolano: gdy je dodasz czy gdy weźmiesz większą?',
      odpowiedz: 'Tylko gdy weźmiesz większą. Suma to (2 + 4)x + (10 + 2) = 6x + 12, czyli znowu prosta. Większa z dwóch zmienia się w miejscu przecięcia, przy x = 4, i tam jest kolano.',
      stan: { a1: 2, b1: 10, a2: 4, b2: 2, x: 6, t: 'suma' },
      suwaki: [['a1', 'prosta 1: a₁', -4, 6, .5], ['b1', 'prosta 1: b₁', 0, 20, 1], ['a2', 'prosta 2: a₂', -4, 6, .5], ['b2', 'prosta 2: b₂', 0, 20, 1], ['x', 'x', 0, 10, .5]],
      przyciski: [['suma', 'Dodaj'], ['max', 'Weź większą'], ['min', 'Weź mniejszą']].map(([t, napis]) => ({ napis, klik: c => { c.s.t = t; }, wcisniety: c => c.s.t === t })),
      rysuj({ s, svg }) {
        const p1 = x => s.a1 * x + s.b1, p2 = x => s.a2 * x + s.b2, w = x => s.t === 'suma' ? p1(x) + p2(x) : Math[s.t](p1(x), p2(x)), k = (s.b2 - s.b1) / (s.a1 - s.a2);
        N.wykres(svg, { x: [0, 10, 2], y: [-20, 80, 20], xl: 'x', yl: 'y', rysuj: q => q.krzywa(w, 'var(--hot)', 6) + q.krzywa(p1, 'var(--knee)', 2, N.kreski) + q.krzywa(p2, 'var(--neg)', 2, N.kreski) + (s.t !== 'suma' && isFinite(k) && k >= 0 && k <= 10 ? N.kropka(q.X(k), q.Y(p1(k)), 8, 'var(--card)', 'stroke="var(--hot)" stroke-width="4"') : '') + N.kropka(q.X(s.x), q.Y(w(s.x)), 7, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
      },
      rachunek({ s }) {
        const y1 = s.a1 * s.x + s.b1, y2 = s.a2 * s.x + s.b2, k = (s.b2 - s.b1) / (s.a1 - s.a2);
        const t = `<p>Prosta 1 (fioletowa): ${N.f(s.a1)} · ${N.f(s.x)}${N.pm(s.b1)} = <b>${N.f(y1)}</b></p><p>Prosta 2 (pomarańczowa): ${N.f(s.a2)} · ${N.f(s.x)}${N.pm(s.b2)} = <b>${N.f(y2)}</b></p>`;
        if (s.t === 'suma') return t + `<p class="f">${N.f(y1)} + ${N.p(y2)} = ${N.f(y1 + y2)}</p><p>Ta sama suma jednym wzorem:</p><p class="f">(${N.f(s.a1)} + ${N.p(s.a2)})x + (${N.f(s.b1)} + ${N.f(s.b2)}) = ${N.f(s.a1 + s.a2)}x + ${N.f(s.b1 + s.b2)}</p><p>Jedno nachylenie na całej długości, więc zgięcia nie ma.</p>`;
        return t + `<p class="f">${s.t}(${N.f(y1)}; ${N.f(y2)}) = ${N.f(Math[s.t](y1, y2))}</p><p>${s.a1 === s.a2 ? 'Proste są równoległe, więc nigdy się nie przecinają i kolana nie ma.' : `Przecięcie: a₁x + b₁ = a₂x + b₂, czyli x = (b₂ − b₁) : (a₁ − a₂) = <b>${N.f(k)}</b>${k < 0 || k > 10 ? ', poza wykresem' : ''}`}</p>`;
      },
      zadania: [
        { tresc: 'Tryb „Dodaj”: z dwóch pochyłych prostych zrób linię zupełnie płaską.', podpowiedz: 'Nachylenia się dodają. Co trzeba dodać do 2, żeby wyszło 0?', wniosek: 'Dodawanie zmienia nachylenie i wysokość, ale nigdy nie zgina.', gotowe: ({ s }) => s.t === 'suma' && s.a1 !== 0 && s.a1 + s.a2 === 0 },
        { tresc: 'Tryb „Weź większą”: ustaw kolano dokładnie w x = 5.', podpowiedz: 'Kolano jest w miejscu przecięcia. Wystarczy zmienić jedno b.', wniosek: 'Kolano wędruje razem z przecięciem prostych.', gotowe: ({ s }) => s.t === 'max' && s.a1 !== s.a2 && (s.b2 - s.b1) / (s.a1 - s.a2) === 5 },
        { tresc: 'Tryb „Weź większą”: zrób z tego zwykły neuron max(0; a · x + b).', podpowiedz: 'Jedna z prostych ma udawać podłogę, czyli zawsze dawać 0.', wniosek: 'Neuron to wybór między prostą a podłogą. Jeden neuron, bo druga linia jest za darmo.', gotowe: ({ s }) => s.t === 'max' && ((s.a1 === 0 && s.b1 === 0 && s.a2 !== 0) || (s.a2 === 0 && s.b2 === 0 && s.a1 !== 0)) }],
    } },
    `<p>Zapamiętaj podział ról. <b>Dodawanie</b> miesza proste w jedną nową prostą. <b>Wybieranie</b> zostawia po kawałku każdej z nich, a na styku powstaje kolano. „Większa” zgina linię w górę, „mniejsza” w dół.</p>
<h2>Gdy masz tylko max(0; …)</h2>
<p>W następnym rozdziale połączymy neurony w <b>sieć</b>. Sieć nie ma działania „weź większą z dwóch prostych”. Jej neurony umieją porównywać tylko z zerem. To jednak wystarczy, jeśli zadać inne pytanie: <b>o ile druga taryfa jest droższa od pierwszej?</b></p>
<p>Różnica to (4x + 2) − (2x + 10) = 2x − 8. Gdy jest ujemna, druga taryfa jest tańsza i nic nie dopłacasz. Gdy jest dodatnia, dopłacasz właśnie tyle. A „ujemne zamień na zero” to dokładnie jeden neuron:</p>
<p class="wzor">max(2x + 10; 4x + 2) = (2x + 10) + max(0; 2x − 8)</p>`,
    { przyklad: (() => {
      const cel = x => Math.max(2 * x + 10, 4 * x + 2), y = s => x => s.a * x + s.b + N.mx(s.w * x + s.c), odstep = s => Math.max(...[...Array(11).keys()].map(x => Math.abs(y(s)(x) - cel(x))));
      return {
        id: 'doplata', etap: 'reka', nazwa: 'Prosta plus dopłata', rysunek: 'Prosta, neuron z dopłatą, ich suma i punkty droższej taryfy',
        pytanie: 'Niebieskie punkty to droższa z dwóch taryf. Jak je odtworzyć jedną prostą i jednym neuronem?',
        odpowiedz: 'Weź pierwszą taryfę, 2x + 10, i dodaj neuron z dopłatą, max(0; 2x − 8). Do x = 4 neuron milczy, potem dokłada po 2 zł za kilometr i z nachylenia 2 robi się 4.',
        stan: { a: 1, b: 5, w: 1, c: -2 },
        suwaki: [['a', 'prosta: a', -4, 6, .5], ['b', 'prosta: b', 0, 20, 1], ['w', 'neuron: waga w', -6, 6, .5], ['c', 'neuron: przesunięcie c', -20, 20, 1]],
        rysuj({ s, svg }) {
          N.wykres(svg, { x: [0, 10, 2], y: [-10, 50, 10], xl: 'kilometry', yl: 'zł', rysuj: q => q.krzywa(x => s.a * x + s.b, 'var(--knee)', 2, N.kreski) + q.krzywa(x => N.mx(s.w * x + s.c), 'var(--neg)', 2, N.kreski) + [...Array(11).keys()].map(x => N.kropka(q.X(x), q.Y(cel(x)), 5, 'var(--yes)')).join('') + q.krzywa(y(s), 'var(--hot)', 4) });
        },
        rachunek: ({ s }) => `<p class="f">y = (${N.f(s.a)}x${N.pm(s.b)}) + max(0; ${N.f(s.w)}x${N.pm(s.c)})</p><table class="licz"><tr><th>x</th><th>prosta</th><th>neuron</th><th>razem</th><th>cel</th></tr>${[2, 4, 6, 8].map(x => `<tr><td>${x}</td><td>${N.f(s.a * x + s.b)}</td><td>${N.f(N.mx(s.w * x + s.c))}</td><td><b>${N.f(y(s)(x))}</b></td><td>${N.f(cel(x))}</td></tr>`).join('')}</table><p>Fioletowa przerywana to prosta, pomarańczowa to neuron, różowa to suma.</p><p>Największa odległość od celu: <b>${N.f(odstep(s), 1)} zł</b></p>`,
        zadania: [
          { tresc: 'Odtwórz droższą z dwóch taryf.', podpowiedz: 'Zacznij od prostej 2x + 10. Potem dobierz neuron tak, żeby ruszył przy x = 4.', wniosek: 'Zgina jeden neuron. Prosta tylko nadaje nachylenie początkowe.', gotowe: ({ s }) => odstep(s) < .01 },
          { tresc: 'Zrób to samo drugim sposobem: zacznij od drugiej taryfy, 4x + 2.', podpowiedz: 'Teraz dopłata jest potrzebna przed x = 4, a nie po. Jaki znak musi mieć w?', wniosek: 'Dwa różne zestawy wag, ten sam wykres. Dlatego komputer, który uczy się sam, może dojść do innych liczb niż Ty.', gotowe: ({ s }) => odstep(s) < .01 && s.w < 0 }],
      };
    })() },
    `<h2>Sposoby na kolano w jednej tabeli</h2>
<table><tr><th>zapis</th><th>co wychodzi</th></tr><tr><td>prosta + prosta</td><td>zawsze prosta, kolana brak</td></tr><tr><td>max(0; prosta)</td><td>kolano, jedno ramię leży na zerze. To jeden neuron</td></tr><tr><td>max(prosta; prosta)</td><td>kolano w górę, oba ramiona dowolnie pochylone</td></tr><tr><td>prosta + max(0; prosta)</td><td>to samo, ale z klocków, które ma sieć</td></tr><tr><td>dwa neurony w przeciwne strony</td><td>też dowolne kolano. Zbudujesz je w przykładzie <a href="#przyklad-dowolne-kolano">Dowolne kolano</a></td></tr></table>
<p>O zgięciu decyduje więc <b>max</b>, a nie liczba neuronów czy prostych.</p>
<h2>Dlaczego to takie ważne</h2>
<p>Prosta włożona w prostą to nadal prosta. Weź 2x + 1, pomnóż przez 3 i dodaj 4: wychodzi 6x + 7. Nawet sto takich kroków daje jedną prostą, więc bez zgięcia dokładanie kolejnych neuronów nie miałoby sensu. Kolano jest najmniejszą rzeczą, która to zmienia.</p>
<p>Taka funkcja zaginająca nazywa się <b>funkcją aktywacji</b>. Nasza ma w literaturze nazwę ReLU. Jest stała, wpisana przez programistę: uczą się tylko a i b. Inne zagięcia i to, dlaczego wygrało akurat to, znajdziesz w <a href="#aktywacje">Porównaniu aktywacji</a>. Co się dzieje, gdy zgięcie zabrać, zobaczysz w <a href="#figury">Figurach z prostych</a>.</p>
<h2>To samo w Javie</h2>
<pre>double neuron(double x) {
    double z = a * x + b;      // prosta
    return Math.max(0, z);     // zgięcie
}

double drozszaTaryfa(double x) {
    return (2 * x + 10) + Math.max(0, 2 * x - 8);
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Kolana trzeba się nauczyć”. Samo zgięcie jest zawsze takie samo. Wędruje po wykresie tylko dlatego, że zmieniają się a i b.</p></div>`],
  zabierasz: '<p><b>Neuron</b> to prosta, a potem zgięcie: max(0; a · x + b). Od następnego rozdziału wagę przy wejściu nazywamy <b>w</b>, bo tak robią wszyscy. Litera a przyda się później do czegoś innego.</p><p>Jeden neuron daje jedno kolano. A co, gdy cena najpierw rośnie, a potem staje?</p>',
  pojecia: [['Maksimum (max)', 'Większa z dwóch liczb. max(0; −5) = 0, max(0; 3) = 3. Wybiera, zamiast mieszać, i dlatego potrafi zgiąć linię.'], ['Neuron', 'Suma wejść pomnożonych przez wagi, plus przesunięcie, a na końcu zgięcie.'], ['Kolano', 'Robocza nazwa miejsca, w którym wynik neuronu zmienia nachylenie. Leży tam, gdzie prosta przecina zero.'], ['Funkcja aktywacji', 'Zgięcie dokładane po sumie. Bez niego cała sieć byłaby jedną prostą.'], ['ReLU', 'Funkcja aktywacji max(0; z): dodatnie przepuszcza, ujemne zamienia na 0.']],
  wzory: [['Neuron z jednym wejściem', 'y = max(0; a · x + b)'], ['Położenie kolana', 'x = −b : a'], ['Większa z dwóch prostych', 'max(p₁; p₂) = p₁ + max(0; p₂ − p₁)']],
});
}

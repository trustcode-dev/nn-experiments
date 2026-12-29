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

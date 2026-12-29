Ksiazka.rozdzial('kolano', {
  wstep: 'Prosta ma wadę: nie umie się zatrzymać. Wystarczy pozwolić jej na jedno zgięcie i mamy neuron.',
  tresc: [
    `<p>Parking przed sklepem: 3 godziny gratis, potem 4 zł za każdą następną. Spróbuj opisać to prostą. Jeśli dobrze liczy piątą godzinę, to za pierwszą wychodzi jej kwota ujemna, czyli parking dopłaca Tobie.</p>
<p>Naprawa jest prosta: jeśli rachunek wyszedł poniżej zera, wpisz zero. Matematycy zapisują to słowem <b>max</b>, czyli „większa z dwóch liczb”:</p>
<p class="wzor">wynik = max(0; a · x + b)</p>
<p>Na wykresie prosta kładzie się na podłodze, a w pewnym miejscu odrywa się od niej i rusza w górę. To miejsce nazwiemy kolanem.</p>`,
    { przyklad: {
      id: 'gratis', nazwa: 'Parking z darmowymi godzinami', rysunek: 'Prosta z kolanem i ceny parkingu',
      pytanie: 'Trzy godziny gratis, potem 4 zł za każdą. Co zrobić z prostą, która na początku schodzi poniżej zera?',
      odpowiedz: 'Wziąć większą z dwóch liczb: zero albo wynik prostej. Dla tego parkingu to max(0; 4 · x − 12), a kolano wypada przy 12 : 4 = 3 godzinach.',
      stan: { a: 5, b: -10, x: 1, z: 0 },
      suwaki: [['a', 'a: zł za godzinę', -6, 8, .5], ['b', 'b: przesunięcie', -20, 20, 1], ['x', 'x: godziny', 0, 10, .5]],
      przyciski: [{ napis: c => 'Zagięcie: ' + (c.s.z ? 'włączone' : 'wyłączone'), klik: c => { c.s.z = c.s.z ? 0 : 1; }, wcisniety: c => c.s.z }],
      rysuj({ s, svg }) {
        const l = x => s.a * x + s.b, y = x => s.z ? N.mx(l(x)) : l(x);
        N.wykres(svg, { x: [0, 10, 2], y: [-20, 40, 10], xl: 'godziny', yl: 'zł', rysuj: q => (s.z ? q.krzywa(l, 'var(--soft)', 2, N.kreski) : '') + q.krzywa(y, 'var(--knee)', 4) + [...Array(11).keys()].map(x => N.kropka(q.X(x), q.Y(N.mx(4 * x - 12)), 4.5, 'var(--yes)')).join('') + (s.a && s.z ? N.kropka(q.X(-s.b / s.a), q.Y(0), 7, 'var(--neg)') : '') + N.kropka(q.X(s.x), q.Y(y(s.x)), 8, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
      },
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
<h2>Dlaczego to takie ważne</h2>
<p>Prosta włożona w prostą to nadal prosta. Weź 2x + 1, pomnóż przez 3 i dodaj 4: wychodzi 6x + 7. Nawet sto takich kroków daje jedną prostą, więc bez zgięcia dokładanie kolejnych neuronów nie miałoby sensu. Kolano jest najmniejszą rzeczą, która to zmienia.</p>
<p>Taka funkcja zaginająca nazywa się <b>funkcją aktywacji</b>. Nasza ma w literaturze nazwę ReLU. Jest stała, wpisana przez programistę: uczą się tylko a i b.</p>
<h2>To samo w Javie</h2>
<pre>double neuron(double x) {
    double z = a * x + b;      // prosta
    return Math.max(0, z);     // zgięcie
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Kolana trzeba się nauczyć”. Samo zgięcie jest zawsze takie samo. Wędruje po wykresie tylko dlatego, że zmieniają się a i b.</p></div>`],
  zabierasz: '<p><b>Neuron</b> to prosta, a potem zgięcie: max(0; a · x + b). Od następnych rozdziałów wagę przy wejściu nazywamy <b>w</b>, bo tak robią wszyscy.</p><p>Jeden neuron daje jedno kolano. A co, gdy cena najpierw rośnie, a potem staje?</p>',
  pojecia: [['Neuron', 'Suma wejść pomnożonych przez wagi, plus przesunięcie, a na końcu zgięcie.'], ['Kolano', 'Robocza nazwa miejsca, w którym wynik neuronu zmienia nachylenie. Leży tam, gdzie prosta przecina zero.'], ['Funkcja aktywacji', 'Zgięcie dokładane po sumie. Bez niego cała sieć byłaby jedną prostą.'], ['ReLU', 'Funkcja aktywacji max(0; z): dodatnie przepuszcza, ujemne zamienia na 0.']],
  wzory: [['Neuron z jednym wejściem', 'y = max(0; a · x + b)'], ['Położenie kolana', 'x = −b : a']],
});

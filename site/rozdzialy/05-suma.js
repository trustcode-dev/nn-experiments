{
const siec = s => x => s.v1 * N.mx(x + s.b1) + s.v2 * N.mx(x + s.b2);
const odstep = (s, cel) => Math.max(...[...Array(11).keys()].map(x => Math.abs(siec(s)(x) - cel(x))));
const limit = x => Math.min(20, N.mx(5 * x - 10)), daszek = x => x < 2 ? 0 : x < 6 ? 5 * (x - 2) : 20 - 5 * (x - 6);
// Oba przykłady to ta sama sieć, różni je tylko cel.
const dwa = o => ({
  stan: { b1: -1, v1: 3, b2: -8, v2: 2, x: 7 },
  obrazy: [['siec', 'Sieć dla wybranej godziny', 'Godzina, dwa neurony i cena', 'caly']],
  suwaki: [['b1', 'neuron 1: przesunięcie b₁', -10, 0, .5], ['v1', 'neuron 1: waga do wyniku v₁', -12, 12, .5], ['b2', 'neuron 2: przesunięcie b₂', -10, 0, .5], ['v2', 'neuron 2: waga do wyniku v₂', -12, 12, .5], ['x', 'podgląd: godzina', 0, 10, .5]],
  rysunek: 'Wkłady dwóch neuronów, ich suma i punkty celu',
  rysuj({ s, svg, o: ob }) {
    const n1 = N.mx(s.x + s.b1), n2 = N.mx(s.x + s.b2), y = siec(s)(s.x);
    N.siec(ob.siec, { podpisy: true, h: 180, max: 12, kolumny: [[{ n: 'godziny', v: s.x, ikona: 'zegar' }], [{ v: n1, n: 'neuron 1', cicho: !n1 }, { v: n2, n: 'neuron 2', cicho: !n2 }], [{ n: 'cena', v: N.f(y) + ' zł', wygrywa: y > 0 }]], wagi: [[[1], [1]], [[s.v1, s.v2]]] });
    N.wykres(svg, { x: [0, 10, 2], y: [-20, 40, 10], xl: 'godziny', yl: 'zł', rysuj: q => q.krzywa(x => s.v1 * N.mx(x + s.b1), 'var(--knee)', 2, N.kreski) + q.krzywa(x => s.v2 * N.mx(x + s.b2), 'var(--neg)', 2, N.kreski) + [...Array(11).keys()].map(x => N.kropka(q.X(x), q.Y(o.cel(x)), 5, 'var(--yes)')).join('') + q.krzywa(siec(s), 'var(--hot)', 4) + N.kropka(q.X(s.x), q.Y(y), 7, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
  },
  rachunek: ({ s }) => `<p class="f">y = v₁ · max(0; x + b₁) + v₂ · max(0; x + b₂)</p>${[4, 8].map(x => `<p><b>x = ${x}:</b> ${N.f(s.v1)} · ${N.f(N.mx(x + s.b1))} + ${N.p(s.v2)} · ${N.f(N.mx(x + s.b2))} = <b>${N.f(siec(s)(x))}</b> (cel ${N.f(o.cel(x))})</p>`).join('')}<p>Przerywane linie to wkłady neuronów: fioletowa pierwszego, pomarańczowa drugiego. Różowa to ich suma.</p><p>Największa odległość od celu: <b>${N.f(odstep(s, o.cel), 1)} zł</b></p>`,
  ...o,
});
Ksiazka.rozdzial('suma', {
  wstep: 'Jeden neuron zgina się raz. Dwa neurony dodane do siebie zginają się dwa razy, a to już wystarczy na prawdziwy cennik.',
  tresc: [
    `<p>Nowy parking: 2 godziny gratis, potem 5 zł za godzinę, ale nigdy więcej niż 20 zł za dzień. Cena leży płasko, rośnie, a od szóstej godziny znowu leży płasko. Dwa zgięcia, więc jeden neuron nie wystarczy.</p>
<p>Weźmy dwa i dodajmy ich wyniki. Każdy dostaje jeszcze jedną wagę, <b>v</b>, która mówi, z jaką siłą liczy się w sumie. Żeby było mniej suwaków, wagę przy wejściu ustawiliśmy na 1. Kolano neuronu wypada wtedy po prostu w −b.</p>`,
    { przyklad: dwa({
      id: 'limit', etap: 'reka', nazwa: 'Parking z limitem dziennym', cel: limit,
      pytanie: 'Cena rośnie od 2. godziny, ale od 6. stoi na 20 zł. Jak zatrzymać wzrost, mając tylko kolana?',
      odpowiedz: 'Drugi neuron włącza się przy 6. godzinie i ciągnie w dół dokładnie tak mocno, jak pierwszy ciągnie w górę. +5 i −5 dają razem 0, więc linia leży płasko.',
      zadania: [{ tresc: 'Odtwórz parking z limitem 20 zł.', podpowiedz: 'Neuron 1 ma ruszyć przy 2 h z siłą 5. Neuron 2 ma ruszyć przy 6 h i go skasować.', wniosek: '5 · max(0; x − 2) − 5 · max(0; x − 6). Cztery liczby i gotowy cennik.', gotowe: ({ s }) => odstep(s, limit) < .01 }],
    }) },
    `<h2>Każdy neuron to zakręt</h2>
<p>Idź po wykresie od lewej do prawej. Dopóki żaden neuron się nie włączył, linia leży płasko. W kolanie pierwszego neuronu nachylenie zmienia się o v₁, w kolanie drugiego o v₂. Neuron mówi więc: <b>od tego miejsca skręć o tyle</b>.</p>
<p>Nachylenia się dodają. Dla parkingu to 0, potem 0 + 5 = 5, potem 5 − 5 = 0. Sprawdź tę zasadę na trudniejszym kształcie.</p>`,
    { przyklad: dwa({
      id: 'daszek', etap: 'reka', nazwa: 'Daszek: w górę i w dół', cel: daszek,
      pytanie: 'Teraz linia ma po 6. godzinie nie stanąć, ale opadać tak samo stromo, jak rosła. Jaką wagę musi mieć drugi neuron?',
      odpowiedz: 'Minus 10. Pięć idzie na skasowanie wzrostu, a drugie pięć na pociągnięcie linii w dół.',
      zadania: [{ tresc: 'Odtwórz daszek ze szczytem 20 zł przy 6. godzinie.', podpowiedz: 'Pierwszy neuron jest taki sam jak przy parkingu. Policz, ile trzeba dodać do 5, żeby wyszło −5.', wniosek: 'Zakręt o −10: z nachylenia +5 na −5.', gotowe: ({ s }) => odstep(s, daszek) < .01 }],
    }) },
    `<h2>Kolano z dwóch neuronów</h2>
<p>W rozdziale <a href="#rozdzial-kolano">Kolano</a> jedno ramię neuronu zawsze leżało na zerze. Żeby pochylić oba, potrzebna była dodatkowa prosta. Teraz masz dwa neurony, więc prosta nie jest już potrzebna.</p>
<p>Ustaw oba neurony w tym samym miejscu <b>k</b>, ale plecami do siebie. Jeden działa tylko na lewo, bo ma ujemną wagę przy wejściu: max(0; −x + k). Drugi tylko na prawo: max(0; x − k). Każdy rządzi swoim ramieniem, a przesunięcie wyniku <b>c</b> ustala wysokość samego zgięcia.</p>`,
    { przyklad: (() => {
      const CELE = { v: x => Math.abs(x - 5), taryfy: x => Math.max(2 * x + 10, 4 * x + 2) };
      const y = s => x => s.c + s.v1 * N.mx(s.k - x) + s.v2 * N.mx(x - s.k), odstep = s => Math.max(...[...Array(11).keys()].map(x => Math.abs(y(s)(x) - CELE[s.cel](x))));
      return {
        id: 'dowolne-kolano', etap: 'reka', nazwa: 'Dowolne kolano', rysunek: 'Dwa neurony skierowane w przeciwne strony, ich suma i punkty celu',
        pytanie: 'Litera V opada, a potem rośnie. Jak złożyć ją z dwóch neuronów, z których każdy umie tylko jedno ramię?',
        odpowiedz: 'Oba kolana postaw w x = 5 i obu daj wagę 1. Na lewo działa pierwszy, na prawo drugi, a razem dają odległość od piątki, czyli wartość bezwzględną |x − 5|.',
        stan: { k: 3, v1: -1, v2: 2, c: 4, cel: 'v' },
        suwaki: [['k', 'k: miejsce zgięcia', 0, 10, .5], ['v1', 'v₁: waga lewego neuronu', -6, 6, .5], ['v2', 'v₂: waga prawego neuronu', -6, 6, .5], ['c', 'c: wysokość zgięcia', 0, 20, 1]],
        przyciski: [['v', 'Cel: litera V'], ['taryfy', 'Cel: droższa taryfa']].map(([t, napis]) => ({ napis, klik: c => { c.s.cel = t; }, wcisniety: c => c.s.cel === t })),
        rysuj({ s, svg }) {
          N.wykres(svg, { x: [0, 10, 2], y: s.cel === 'v' ? [-4, 12, 4] : [-20, 50, 10], xl: 'x', yl: 'y', rysuj: q => q.krzywa(x => s.v1 * N.mx(s.k - x), 'var(--knee)', 2, N.kreski) + q.krzywa(x => s.v2 * N.mx(x - s.k), 'var(--neg)', 2, N.kreski) + [...Array(11).keys()].map(x => N.kropka(q.X(x), q.Y(CELE[s.cel](x)), 5, 'var(--yes)')).join('') + q.krzywa(y(s), 'var(--hot)', 4) + N.kropka(q.X(s.k), q.Y(s.c), 7, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
        },
        rachunek: ({ s }) => `<p class="f">y = c + v₁ · max(0; k − x) + v₂ · max(0; x − k)</p><table class="licz"><tr><th>x</th><th>c</th><th>lewy</th><th>prawy</th><th>razem</th><th>cel</th></tr>${[1, 3, 5, 7, 9].map(x => `<tr><td>${x}</td><td>${N.f(s.c)}</td><td>${N.f(s.v1 * N.mx(s.k - x))}</td><td>${N.f(s.v2 * N.mx(x - s.k))}</td><td><b>${N.f(y(s)(x))}</b></td><td>${N.f(CELE[s.cel](x))}</td></tr>`).join('')}</table><p>Nachylenie na lewo od zgięcia: <b>${N.f(-s.v1)}</b>, na prawo: <b>${N.f(s.v2)}</b>. Lewy neuron rośnie w lewo, stąd zmiana znaku.</p><p>Największa odległość od celu: <b>${N.f(odstep(s), 1)}</b></p>`,
        zadania: [
          { tresc: 'Złóż literę V z czubkiem w x = 5.', podpowiedz: 'Czubek leży na zerze, więc c = 0. Oba ramiona są tak samo strome.', wniosek: '|x − 5| = max(0; 5 − x) + max(0; x − 5). Tak sieć mierzy odległość od czegoś.', gotowe: ({ s }) => s.cel === 'v' && odstep(s) < .01 },
          { tresc: 'Tymi samymi klockami odtwórz droższą z dwóch taryf, tę z rozdziału Kolano.', podpowiedz: 'Zgięcie jest w x = 4 na wysokości 18. Na lewo nachylenie ma wynosić 2, a nachylenie lewego ramienia to −v₁.', wniosek: 'Ten sam kształt co „prosta plus neuron”, tym razem z dwóch neuronów i bez prostej.', gotowe: ({ s }) => s.cel === 'taryfy' && odstep(s) < .01 }],
      };
    })() },
    `<h2>Ile kształtów da się tak zrobić</h2>
<p>Każdy, który da się narysować bez odrywania ręki i bez cofania się, jeśli dasz dość neuronów. Gładką krzywą udaje wtedy wiele krótkich prostych odcinków, tak jak okrąg na ekranie udają piksele. To ma nawet swoją nazwę: twierdzenie o uniwersalnej aproksymacji.</p>
<p>Mówi ono jednak tylko, że dobre wagi istnieją. Nie obiecuje, że nauka je znajdzie.</p>
<h2>To samo w Javie</h2>
<pre>double siec(double x) {
    double n1 = Math.max(0, x - 2);   // włącza się po 2 h
    double n2 = Math.max(0, x - 6);   // włącza się po 6 h
    return 5 * n1 - 5 * n2;
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Drugi neuron zaczyna liczyć od nowa”. Nie: pierwszy działa dalej. Drugi tylko dokłada swoją poprawkę do tego, co już jest.</p></div>`],
  zabierasz: '<p><b>Sieć</b> to suma neuronów z wagami. Każdy zmienia nachylenie w swoim kolanie.</p><p>Cztery pokrętła ustawiłeś ręcznie. Komputer umie poprawiać wagę, gdy widzi jej wpływ na błąd. Ale jak ocenić wagę schowaną w środku, której skutek widać dopiero na końcu?</p>',
  pojecia: [['Wartość bezwzględna', 'Odległość od zera, bez znaku. W sieci to dwa kolana w przeciwne strony, razem litera V.'], ['Sieć neuronowa', 'Neurony, których wyniki trafiają do następnych neuronów albo do wspólnej sumy.'], ['Waga do wyniku', 'Siła, z jaką neuron ze środka liczy się w końcowej sumie. W książce oznaczamy ją v.'], ['Warstwa ukryta', 'Neurony między wejściem a wynikiem. Ukryta, bo jej liczb nie widać z zewnątrz.']],
  wzory: [['Dowolne kolano', 'y = c + v₁ · max(0; k − x) + v₂ · max(0; x − k)'], ['Sieć z dwoma neuronami', 'y = v₁ · max(0; w₁ · x + b₁) + v₂ · max(0; w₂ · x + b₂)']],
});
}

{
const CEL = 10;
const przod = (s, w = s.w) => { const z = w * s.x + s.b, a = N.mx(z), y = s.v * a, d = y - CEL; return { z, a, y, d, E: d * d }; };
const wstecz = s => { const c = przod(s), e = 2 * c.d, ga = e * s.v, gz = c.z > 0 ? ga : 0; return { e, ga, gz, w: gz * s.x, b: gz, v: e * c.a }; };
Ksiazka.rozdzial('lancuch', {
  wstep: 'Błąd widać na końcu sieci, a wagi siedzą w środku. Ten rozdział pokazuje, jak wiadomość o błędzie wraca do każdej z nich. To serce uczenia sieci.',
  tresc: [
    `<p>Weźmy jeden neuron i jedną daną: 4 godziny parkowania, prawdziwa cena 10 zł. Liczba idzie od lewej do prawej przez kolejne stacje: prosta daje z, kolano daje a (od teraz a to wynik neuronu, a waga to w), mnożenie przez v daje wynik ŷ. Daszek nad y znaczy: to odpowiedź modelu, a nie prawda.</p>
<p>Zmiana wagi w nie dotyka wyniku bezpośrednio. Najpierw zmienia z, to zmienia a, to zmienia ŷ, a dopiero to zmienia błąd. Jak w skrzyni biegów: każde koło przekazuje ruch następnemu, z własnym przełożeniem.</p>
<p>A przełożenia się mnoży. Jeśli pierwsze koło kręci drugim 4 razy mocniej, a drugie trzecim 3 razy mocniej, to pierwsze kręci trzecim 12 razy mocniej.</p>`,
    { przyklad: {
      id: 'ogniwa', etap: 'uczy', nazwa: 'Ogniwo po ogniwie', rysunek: 'Łańcuch: wejście, prosta, kolano, wynik, a pod nimi nachylenia idące wstecz',
      pytanie: 'Waga w siedzi na początku, a błąd widać na końcu. Jak obliczyć, o ile zmienić w?',
      odpowiedz: 'Iść od błędu wstecz i mnożyć nachylenia kolejnych stacji. Na starcie: −8 · 3 · 1 · 4 = −96. Minus mówi, że zwiększenie w zmniejszy błąd.',
      stan: { x: 4, w: 1, b: -2, v: 3, tempo: .005, n: 0 },
      suwaki: [['x', 'x: godziny', 0, 6, .5], ['w', 'w: waga wejścia', -2, 4, .05], ['b', 'b: przesunięcie', -6, 4, .05], ['v', 'v: waga do wyniku', -2, 8, .05], ['tempo', 'tempo nauki', .001, .02, .001]],
      poZmianie(c, k) { if (k !== 'tempo') c.s.n = 0; },
      przyciski: [{ napis: 'Jeden krok nauki', klik: ({ s }) => { const g = wstecz(s); s.w -= s.tempo * g.w; s.b -= s.tempo * g.b; s.v -= s.tempo * g.v; s.n++; } }],
      rysuj({ s, svg }) {
        const H = 250, W = N.rozmiar(svg, H), c = przod(s), g = wstecz(s), w = Math.min(84, (W - 30) / 4.6), X = i => w / 2 + 2 + i * (W - w - 4) / 3, gr = 'marker-end="url(#grot)"';
        let t = '<defs><marker id="grot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>' + N.napis(2, 16, '→ w przód: liczymy wynik', 'start', 'font-weight:600;fill:var(--knee)') + N.napis(2, H - 8, '← wstecz: mnożymy nachylenia', 'start', 'font-weight:600;fill:var(--neg)');
        [['wejście', 'x', s.x, null], ['prosta', 'z', c.z, g.gz], ['kolano', 'a', c.a, g.ga], ['wynik', 'ŷ', c.y, g.e]].forEach((q, i) => {
          const x = X(i);
          if (i < 3) t += N.linia(x + w / 2 + 2, 92, X(i + 1) - w / 2 - 3, 92, 'var(--knee)', 2.5, gr);
          if (i > 1) t += N.linia(x - w / 2 - 2, 190, X(i - 1) + w / 2 + 3, 190, g.e && (i > 2 || c.z > 0) ? 'var(--neg)' : 'var(--line)', 2.5, gr);
          t += N.napis(x, 46, q[0], 'middle', 'fill:var(--soft)') + `<rect x="${x - w / 2}" y="56" width="${w}" height="72" rx="10" fill="var(--pole)" stroke="var(--knee)" stroke-width="2"/>` + N.napis(x, 80, q[1], 'middle') + N.napis(x, 108, N.f(q[2]), 'middle', 'font-weight:600;font-size:18px');
          if (q[3] !== null) t += `<rect x="${x - w / 2}" y="164" width="${w}" height="52" rx="10" fill="var(--pole)" stroke="var(--neg)" stroke-width="2"/>` + N.napis(x, 196, N.f(q[3], 1), 'middle', 'font-weight:600;font-size:16px');
        });
        svg.innerHTML = t + N.napis(X(3), 150, 'cel ' + CEL, 'middle', 'font-weight:600;fill:var(--hot)');
      },
      rachunek({ s }) {
        const c = przod(s), g = wstecz(s), h = .001, t = (przod(s, s.w + h).E - c.E) / h;
        return `<p>W przód: z = ${N.f(s.w)} · ${N.f(s.x)}${N.pm(s.b)} = ${N.f(c.z)}, po kolanie ${N.f(c.a)}, razy v = <b>${N.f(c.y)}</b></p><p class="f">Błąd = (${N.f(c.y)} − ${CEL})² = ${N.f(c.E)}</p><p>Wstecz dla wagi w:</p><p class="f">${N.p(+g.e.toFixed(2))} · ${N.p(s.v)} · ${c.z > 0 ? 1 : 0} · ${N.f(s.x)} = ${N.f(g.w, 1)}</p><p>Kolejno: 2 · różnica, waga v, nachylenie kolana (1 albo 0), wejście x.</p><p>Sprawdzenie trąceniem w o 0,001: <b>${N.f(t, 1)}</b></p><p>Nachylenia: w ${N.f(g.w, 1)}, b ${N.f(g.b, 1)}, v ${N.f(g.v, 1)}. Kroków: ${s.n}.</p>`;
      },
      zadania: [
        { tresc: 'Samymi krokami nauki zejdź z błędem poniżej 0,1.', podpowiedz: 'Naciskaj „Jeden krok nauki” i patrz, jak trzy wagi zmieniają się naraz.', wniosek: 'Jeden przebieg wstecz dał poprawkę dla wszystkich trzech wag.', gotowe: ({ s }) => s.n > 0 && przod(s).E < .1 },
        { tresc: 'Znajdź x, przy którym sieć się myli, a mimo to żadna waga się nie zmieni.', podpowiedz: 'Kiedy nachylenie kolana wynosi 0?', wniosek: 'Neuron milczy, więc mnożysz przez 0 i wiadomość o błędzie nie przechodzi. Dlatego sieć czasem utyka.', gotowe: ({ s }) => przod(s).z <= 0 && przod(s).E > 1 }],
    } },
    `<h2>Cztery ogniwa po kolei</h2>
<p>Przejdźmy ustawienie startowe: x = 4, w = 1, b = −2, v = 3. W przód wychodzi z = 2, a = 2, ŷ = 6, a powinno być 10.</p>
<table><tr><th>ogniwo</th><th>pytanie</th><th>nachylenie</th></tr><tr><td>błąd → ŷ</td><td>Jak błąd reaguje na wynik? 2 · (6 − 10)</td><td>−8</td></tr><tr><td>ŷ → a</td><td>Jak wynik reaguje na neuron? To waga v</td><td>3</td></tr><tr><td>a → z</td><td>Czy kolano przepuszcza? z = 2 jest dodatnie</td><td>1</td></tr><tr><td>z → w</td><td>Jak suma reaguje na wagę? To wejście x</td><td>4</td></tr></table>
<p class="wzor">−8 · 3 · 1 · 4 = −96</p>
<p>Dla przesunięcia b ostatnie ogniwo wynosi 1 zamiast 4, więc nachylenie to −24. Początek łańcucha jest wspólny i liczymy go tylko raz. Na tym polega cała oszczędność: <b>jeden przebieg wstecz daje nachylenia dla wszystkich wag</b>, czy są trzy, czy miliard.</p>
<p>Mnożenie wag i kolano zmieniają też kształt doliny. Zobaczysz to w przykładzie <a href="#przyklad-dwie-warstwy">Dwie warstwy i kolano</a>.</p>
<p>Tu był jeden neuron. Ten sam rachunek dla kilku warstw, przejdziesz w <a href="#wstecz">Propagacji wstecznej na macierzach</a>. Macierz to tabela wag, więcej o niej jest w <a href="#rozdzial-warstwy">Warstwach</a>.</p>
<h2>To samo w Javie</h2>
<pre>// w przód
double z = w * x + b;
double a = Math.max(0, z);
double y = v * a;

// wstecz: od błędu do wag
double gy = 2 * (y - cel);
double gv = gy * a;
double ga = gy * v;
double gz = z &gt; 0 ? ga : 0;
double gw = gz * x;
double gb = gz;

// krok nauki
w -= tempo * gw;
b -= tempo * gb;
v -= tempo * gv;</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Błąd krąży w sieci w kółko”. Nie krąży: w jednym kroku idzie raz w przód i raz wstecz. Następny krok zaczyna się od nowa, z poprawionymi wagami.</p></div>`],
  zabierasz: '<p><b>Propagacja wsteczna</b> to mnożenie nachyleń po drodze od błędu do wagi. Dzięki niej każda waga wie, co zmienić.</p><p>Masz komplet narzędzi: prostą, błąd, krok, kolano, sumę i łańcuch. Zobacz je razem w Laboratorium (link w spisie treści), najlepiej od doświadczenia „Dwa kolana”.</p>',
  pojecia: [['Propagacja wsteczna', 'Liczenie nachyleń dla wszystkich wag jednym przebiegiem od błędu do wejścia. Po angielsku backpropagation.'], ['Reguła łańcuchowa', 'Nachylenie całej drogi to iloczyn nachyleń jej odcinków.'], ['Martwy neuron', 'Neuron, który dla danych przykładów zawsze milczy. Jego nachylenie wynosi 0, więc się nie uczy.']],
  wzory: [['Reguła łańcuchowa', 'nachylenie dla w = 2 · (ŷ − cel) · v · [z > 0] · x']],
});
}

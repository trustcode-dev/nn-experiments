{
const mx = N.mx;
const duza = v => v >= 1e9 ? N.f(v / 1e9, v < 1e10 ? 2 : 1) + ' mld' : v >= 1e6 ? N.f(v / 1e6, v < 1e7 ? 2 : 1) + ' mln' : v >= 1e4 ? N.f(v / 1e3, 0) + ' tys.' : N.f(v, 0);
// M.1: sieć 1-2-1, wagi w kolejności jak w W
const X = 2, CEL = 5, W0 = [1, 0, 1, .5, -.5, 1, 0], NAZWY = ['w₁', 'b₁', 'v₁', 'w₂', 'b₂', 'v₂', 'c'];
const przod = w => { const z1 = w[0] * X + w[1], z2 = w[3] * X + w[4], a1 = mx(z1), a2 = mx(z2), y = w[2] * a1 + w[5] * a2 + w[6]; return { z1, z2, a1, a2, y, L: (y - CEL) ** 2 }; };
const wstecz = w => { const c = przod(w), g = 2 * (c.y - CEL), p1 = c.z1 > 0 ? 1 : 0, p2 = c.z2 > 0 ? 1 : 0; return [g * w[2] * p1 * X, g * w[2] * p1, g * c.a1, g * w[5] * p2 * X, g * w[5] * p2, g * c.a2, g]; };
const dalej = s => { if (s.f === 3) { s.f = 0; return; } s.f++; if (s.f === 3) { const g = wstecz(s.w); s.stare = s.w; s.g = g; s.w = s.w.map((v, i) => v - s.tempo * g[i]); s.n++; s.byl = przod(s.stare).L; } };
const FAZY = ['w przód', 'błąd', 'wstecz', 'krok'];
// M.2
const parM = s => { const t = []; let a = s.we; for (let i = 0; i < s.war; i++) { t.push([a, s.sz]); a = s.sz; } t.push([a, s.wy]); return t; }, ileM = s => parM(s).reduce((x, q) => x + q[1] * (q[0] + 1), 0);
// M.3: dwie liczby na słowo: „metal” i „władza”
const SL = { zardzewiały: [2, 0], królewski: [0, 2], zielony: [0, 0] }, ZAMEK = [1, 1];
const uwaga = s => { const k = [s.m, s.k], il = [k[0] * ZAMEK[0] + k[1] * ZAMEK[1], 2], sk = il.map(v => v * s.ostrosc / Math.SQRT2), e = sk.map(Math.exp), r = e[0] + e[1], p = e.map(v => v / r); return { k, il, sk, p, nowy: [0, 1].map(i => p[0] * k[i] + p[1] * ZAMEK[i]) }; };
// M.4
const llm = s => { const sl = s.V * 1000 * s.d, uw = 4 * s.d * s.d * s.L, ms = 8 * s.d * s.d * s.L; return { sl, uw, ms, r: sl + uw + ms }; };
Ksiazka.dodatek('matematyka', {
  nazwa: 'Matematyka całości',
  wstep: 'Cała matematyka sieci i modeli językowych na jednej stronie: co z czego wynika, po co jest potrzebne i w którym rozdziale to poznasz.',
  tresc: [
    `<p>Czytaj tę stronę dwa razy. Na początku książki jako mapę, bez wchodzenia w szczegóły. Na końcu jako podsumowanie, w którym każdy znak będzie już znajomy.</p>
<h2>Jedno zdanie o wszystkim</h2>
<p><b>Sieć to funkcja z pokrętłami, a uczenie to szukanie takiego ich ustawienia, żeby błąd był mały.</b> Dotyczy to taksówki z dwoma pokrętłami i modelu językowego z miliardami.</p>
<h2>Cztery wzory, które się powtarzają</h2>
<table><tr><th>etap</th><th>co się liczy</th><th>rozdziały</th></tr>
<tr><td><b>w przód</b></td><td>a = φ(W · x + b)<br>warstwa po warstwie</td><td><a href="#rozdzial-prosta">1</a>, <a href="#rozdzial-kolano">4</a>, <a href="#rozdzial-suma">5</a>, <a href="#rozdzial-dwie-cechy">7</a>, <a href="#rozdzial-warstwy">9</a></td></tr>
<tr><td><b>błąd</b></td><td>(ŷ − y)² dla liczb<br>−ln(p) dla odpowiedzi do wyboru</td><td><a href="#rozdzial-blad">2</a>, <a href="#rozdzial-procenty">8</a>, <a href="#rozdzial-wiele-odpowiedzi">11</a></td></tr>
<tr><td><b>wstecz</b></td><td>iloczyn nachyleń po drodze od błędu do wagi</td><td><a href="#rozdzial-lancuch">6</a></td></tr>
<tr><td><b>krok</b></td><td>θ ← θ − η · ∇L</td><td><a href="#rozdzial-krok">3</a></td></tr></table>
<p>Nauka powtarza te cztery wiersze tysiące albo miliony razy. Gotowy model wykonuje już tylko pierwszy. Przejdź jeden obrót na najmniejszej sieci, jaka ma warstwę ukrytą: jedno wejście, dwa neurony, jeden wynik.</p>`,
    { przyklad: {
      id: 'pelny-krok', etap: 'uczy', nazwa: 'Jeden pełny obrót nauki', rysunek: 'Sieć z jednym wejściem, dwoma neuronami i wynikiem, z aktualnymi liczbami',
      pytanie: 'Sieć ma siedem wag i przesunięć. Ile razy trzeba przejść ją wstecz, żeby poprawić wszystkie?',
      odpowiedz: 'Raz. Wspólny początek łańcucha, 2 · (ŷ − cel), liczy się jeden raz, a potem rozchodzi się po obu neuronach.',
      stan: { w: W0, f: 0, n: 0, tempo: .01, stare: W0, g: [0, 0, 0, 0, 0, 0, 0], byl: 0 },
      suwaki: [['tempo', 'tempo nauki', .005, .1, .005]],
      przyciski: [{ napis: c => 'Dalej: ' + FAZY[(c.s.f + 1) % 4], klik: ({ s }) => dalej(s) }, { napis: 'Cały obrót', klik: ({ s }) => { do dalej(s); while (s.f !== 3); } }],
      rysuj({ s, svg }) {
        const w = s.f === 3 ? s.stare : s.w, c = przod(w);
        N.siec(svg, { h: 230, podpisy: true, max: 2, kolumny: [[{ n: 'x', v: X }], [{ n: 'neuron 1', v: c.a1, cicho: !c.a1 }, { n: 'neuron 2', v: c.a2, cicho: !c.a2 }], [{ n: s.f ? 'ŷ, cel ' + CEL : 'ŷ', v: c.y, wygrywa: Math.abs(c.y - CEL) < .1 }]], wagi: [[[w[0]], [w[3]]], [[w[2], w[5]]]] });
      },
      rachunek({ s }) {
        const w = s.f === 3 ? s.stare : s.w, c = przod(w), g = s.f === 3 ? s.g : wstecz(w), P = N.p;
        let t = `<p><b>1. W przód</b></p><p>a₁ = max(0; ${N.f(w[0])} · ${X}${N.pm(w[1])}) = ${N.f(c.a1)}<br>a₂ = max(0; ${N.f(w[3])} · ${X}${N.pm(w[4])}) = ${N.f(c.a2)}<br>ŷ = ${N.f(w[2])} · ${N.f(c.a1)} + ${P(w[5])} · ${N.f(c.a2)}${N.pm(w[6])} = <b>${N.f(c.y)}</b></p>`;
        if (s.f > 0) t += `<p><b>2. Błąd</b></p><p>L = (${N.f(c.y)} − ${CEL})² = <b>${N.f(c.L, 3)}</b></p>`;
        if (s.f > 1) t += `<p><b>3. Wstecz</b></p><p>Wspólny początek: 2 · (${N.f(c.y)} − ${CEL}) = ${N.f(g[6])}<br>dla v₁: ${N.f(g[6])} · a₁ = ${N.f(g[2])}<br>dla w₁: ${N.f(g[6])} · v₁ · ${c.z1 > 0 ? 1 : 0} · x = ${N.f(g[0])}</p>`;
        if (s.f > 2) t += `<p><b>4. Krok</b></p><table class="licz"><tr><th></th><th>stara</th><th>nachylenie</th><th>nowa</th></tr>${NAZWY.map((q, i) => `<tr><td>${q}</td><td>${N.f(s.stare[i])}</td><td>${N.f(g[i])}</td><td>${N.f(s.w[i], 3)}</td></tr>`).join('')}</table><p class="f">Błąd po kroku: ${N.f(przod(s.w).L, 3)}</p>`;
        return t + `<p>Pełne obroty: ${s.n}.</p>`;
      },
      zadania: [
        { tresc: 'Przejdź jeden pełny obrót po kolei: w przód, błąd, wstecz, krok.', podpowiedz: 'Naciskaj „Dalej” i czytaj rachunek po prawej lub poniżej.', wniosek: 'Tyle robi komputer w jednym kroku, także w największych modelach.', gotowe: ({ s }) => s.n > 0 && s.f === 3 },
        { tresc: 'Zejdź z błędem poniżej 0,05 w najwyżej 6 obrotach.', podpowiedz: '„Od nowa”, trochę większe tempo i „Cały obrót”.', wniosek: 'Wszystkie siedem liczb poprawiło się naraz.', gotowe: ({ s }) => s.n > 0 && s.n <= 6 && s.f === 3 && przod(s.w).L < .05 },
        { tresc: 'Znajdź tempo, przy którym jeden obrót zwiększa błąd.', podpowiedz: '„Od nowa” i suwak do końca.', wniosek: 'Kierunek był dobry, krok za długi. To samo widziałeś na kulce w rozdziale 3.', gotowe: ({ s }) => s.f === 3 && przod(s.w).L > s.byl }],
    } },
    `<h2>Jakiej matematyki to wymaga</h2>
<table><tr><th>dział</th><th>na jakie pytanie odpowiada</th><th>gdzie w książce</th></tr>
<tr><td><b>Funkcje</b></td><td>Jak z wejścia zrobić wynik?</td><td><a href="#matematyka-prosta">1</a>, <a href="#matematyka-kolano">4</a>, <a href="#matematyka-suma">5</a></td></tr>
<tr><td><b>Pochodne</b></td><td>Co się stanie z wynikiem, gdy trącę pokrętło?</td><td><a href="#matematyka-krok">3</a>, <a href="#matematyka-lancuch">6</a></td></tr>
<tr><td><b>Wektory i macierze</b></td><td>Jak liczyć na całych listach naraz?</td><td><a href="#matematyka-dwie-cechy">7</a>, <a href="#matematyka-warstwy">9</a></td></tr>
<tr><td><b>Potęgi i logarytmy</b></td><td>Jak przejść od sum do szans i z powrotem?</td><td><a href="#matematyka-procenty">8</a>, <a href="#matematyka-wiele-odpowiedzi">11</a></td></tr>
<tr><td><b>Rachunek szans</b></td><td>Co jest najbardziej prawdopodobne i jak karać za pomyłkę?</td><td><a href="#matematyka-procenty">8</a>, <a href="#matematyka-rodzaje">13</a></td></tr>
<tr><td><b>Odległości</b></td><td>Co jest do czego podobne?</td><td><a href="#matematyka-dwie-cechy">7</a>, <a href="#matematyka-grupowanie">12</a></td></tr></table>
<h2>Jak wzór rośnie z rozdziału na rozdział</h2>
<p>Każdy rozdział dokłada jedną rzecz do tego, co już masz:</p>
<table><tr><th></th><th>co dochodzi</th><th>zapis</th></tr>
<tr><td><a href="#rozdzial-prosta">1</a></td><td>waga i przesunięcie</td><td>a · x + b</td></tr>
<tr><td><a href="#rozdzial-blad">2</a></td><td>miara pomyłki</td><td>średnia z (ŷ − y)²</td></tr>
<tr><td><a href="#rozdzial-krok">3</a></td><td>sposób poprawiania</td><td>w − tempo · nachylenie</td></tr>
<tr><td><a href="#rozdzial-kolano">4</a></td><td>zgięcie</td><td>max(0; w · x + b)</td></tr>
<tr><td><a href="#rozdzial-suma">5</a></td><td>wiele neuronów</td><td>Σ v · max(0; w · x + b)</td></tr>
<tr><td><a href="#rozdzial-lancuch">6</a></td><td>nauka wag ze środka</td><td>iloczyn nachyleń</td></tr>
<tr><td><a href="#rozdzial-dwie-cechy">7</a></td><td>wiele wejść</td><td>w₁x₁ + w₂x₂ + … + b</td></tr>
<tr><td><a href="#rozdzial-procenty">8</a></td><td>pewność zamiast liczby</td><td>1 : (1 + e⁻ᶻ) i −ln p</td></tr>
<tr><td><a href="#rozdzial-warstwy">9</a></td><td>warstwa na warstwie</td><td>φ(W₂ · φ(W₁ · x))</td></tr>
<tr><td><a href="#rozdzial-nowe-dane">10</a></td><td>sprawdzian na nowych danych</td><td>błąd w nauce i błąd na teście (w planie)</td></tr>
<tr><td><a href="#rozdzial-wiele-odpowiedzi">11</a></td><td>wiele odpowiedzi</td><td>softmax</td></tr>
<tr><td><a href="#rozdzial-grupowanie">12</a></td><td>dane bez odpowiedzi</td><td>odległość od środka</td></tr>
<tr><td><a href="#rozdzial-rodzaje">13</a></td><td>inne źródła poprawki</td><td>następne słowo, nagroda</td></tr></table>
<h2>Ile liczb trzeba dobrać</h2>
<p>Warstwa, która dostaje n liczb i oddaje m, ma n · m wag i m przesunięć. Sprawdź, jak szybko to rośnie. Prostokąty to macierze wag: szerokość to liczba wejść, wysokość liczba neuronów.</p>`,
    { przyklad: {
      id: 'liczba-wag', etap: 'rozmiar', nazwa: 'Ile wag ma sieć', rysunek: 'Macierze wag kolejnych warstw jako prostokąty',
      pytanie: 'Podwajasz liczbę neuronów w każdej warstwie ukrytej. Czy wag też będzie dwa razy więcej?',
      odpowiedz: 'Przy kilku warstwach raczej cztery razy więcej. Między dwiema warstwami ukrytymi rośnie i wysokość, i szerokość macierzy.',
      stan: { we: 2, sz: 8, war: 2, wy: 3 },
      suwaki: [['we', 'liczba wejść', 1, 784, 1], ['sz', 'neurony w warstwie ukrytej', 1, 1024, 1], ['war', 'warstwy ukryte', 1, 8, 1], ['wy', 'liczba wyników', 1, 10, 1]],
      rysuj({ s, svg }) {
        const W = N.rozmiar(svg, 230), M = parM(s), r = v => 6 + Math.sqrt(v), sum = M.reduce((a, q) => a + r(q[0]), 0), g = 12, k = Math.min((W - g * (M.length - 1) - 8) / sum, 150 / Math.max(...M.map(q => r(q[1]))), 9);
        let x = (W - sum * k - g * (M.length - 1)) / 2;
        svg.innerHTML = M.map((q, i) => { const w = r(q[0]) * k, h = r(q[1]) * k, t = `<rect x="${x.toFixed(1)}" y="${(96 - h / 2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${i === M.length - 1 ? 'var(--hot)' : 'var(--knee)'}" fill-opacity=".8"/>` + N.napis(x + w / 2, 196, 'W' + '₁₂₃₄₅₆₇₈₉'[i], 'middle', 'font-weight:600'); x += w + g; return t; }).join('') + N.napis(W / 2, 222, 'Boki rosną wolniej niż liczby, żeby wszystko się zmieściło.', 'middle', 'fill:var(--soft);font-size:12px');
      },
      rachunek: ({ s }) => `<table class="licz"><tr><th></th><th>rozmiar</th><th>wagi + przesunięcia</th></tr>${parM(s).map((q, i) => `<tr><td>W${'₁₂₃₄₅₆₇₈₉'[i]}</td><td>${q[1]} × ${q[0]}</td><td>${duza(q[1] * (q[0] + 1))}</td></tr>`).join('')}</table><p class="duzy">Razem: ${duza(ileM(s))}</p><p>Mnożeń przy jednej odpowiedzi jest mniej więcej tyle samo: każda waga pracuje raz.</p>`,
      zadania: [
        { tresc: 'Odtwórz sieć z przykładu 9.4: 17 liczb.', podpowiedz: '2 wejścia, jedna warstwa z 4 neuronami, 1 wynik.', wniosek: '4 · 3 + 1 · 5 = 17.', gotowe: ({ s }) => ileM(s) === 17 && s.we === 2 },
        { tresc: 'Zbuduj sieć mającą ponad milion wag.', podpowiedz: 'Najszybciej rośnie od szerokości.', wniosek: 'Wystarczyły dwie szerokie warstwy obok siebie. Model językowy ma takich milionów tysiące.', gotowe: ({ s }) => ileM(s) > 1e6 }],
    } },
    `<h2>Model językowy w siedmiu wierszach</h2>
<p>Większość modeli językowych robi z tekstem to samo. Prawie każdy wiersz składa się z działań, które już są w tej książce:</p>
<table><tr><th>krok</th><th>zapis</th><th>co to jest naprawdę</th></tr>
<tr><td>1. tekst na <b>tokeny</b></td><td>„zamek” → 4127</td><td>numer w słowniku</td></tr>
<tr><td>2. token na <b>wektor</b></td><td>x = E[4127]</td><td>wiersz z tabeli, której liczby są wagami i też się uczą</td></tr>
<tr><td>3. <b>uwaga</b></td><td>softmax(Q · Kᵀ : √d) · V</td><td>iloczyny skalarne, softmax i średnia ważona</td></tr>
<tr><td>4. <b>mała sieć</b></td><td>W₂ · φ(W₁ · x)</td><td>dwie warstwy z rozdziału 9</td></tr>
<tr><td>5. <b>obejście</b></td><td>x + f(x)</td><td>dodaj wejście do wyniku, żeby nachylenia nie zanikały</td></tr>
<tr><td>6. <b>wynik</b></td><td>p = softmax(U · x)</td><td>rozdział 11, tylko odpowiedzi jest tyle, ile tokenów w słowniku</td></tr>
<tr><td>7. <b>błąd</b></td><td>−ln p(następny token)</td><td>rozdziały 8 i 13</td></tr></table>
<p>Wiersze 3–5 tworzą blok, a bloków jest od kilkunastu do ponad stu, jeden za drugim. Uczenie to te same cztery wzory z początku strony. Naprawdę nowa jest tylko uwaga.</p>
<p>To uproszczony schemat. Prawdziwe modele mają jeszcze informację o kolejności słów i wyrównywanie skali między warstwami. Dokładniej opiszą to części 3 i 4.</p>
<h2>Uwaga na małych liczbach</h2>
<p>Słowo „zamek” ma dwa znaczenia. Dajmy każdemu słowu dwie liczby: ile w nim <b>metalu</b>, a ile <b>władzy</b>. Sam zamek to (1; 1), czyli jeszcze nie wiadomo co. Sąsiad ma go przechylić w jedną stronę:</p>
<ul><li>policz iloczyn skalarny zamka z każdym słowem, także z samym sobą</li><li>podziel przez √d, tutaj √2, żeby liczby nie rosły z długością wektorów</li><li>softmax zamienia je na procenty</li><li>nowy zamek to średnia wektorów z tymi procentami</li></ul>`,
    { przyklad: {
      id: 'uwaga-na-liczbach', etap: 'praca', nazwa: 'Zamek i jego sąsiad', rysunek: 'Mapa: metal w poziomie, władza w pionie, położenie zamka przed uwagą i po niej',
      pytanie: 'Czy „zielony zamek” to raczej drzwi, czy raczej król?',
      odpowiedz: 'Nadal nie wiadomo. „Zielony” to tutaj (0; 0), więc nie ciągnie w żadną stronę, tylko trochę osłabia oba znaczenia.',
      stan: { m: 0, k: 0, ostrosc: 1 },
      suwaki: [['m', 'sąsiad: metal', 0, 3, .1], ['k', 'sąsiad: władza', 0, 3, .1], ['ostrosc', 'siła dopasowania', 0, 4, .1]],
      przyciski: Object.keys(SL).map(t => ({ napis: t + ' zamek', klik: ({ s }) => { [s.m, s.k] = SL[t]; }, wcisniety: ({ s }) => s.m === SL[t][0] && s.k === SL[t][1] })),
      dotyk({ s }, x, y) { s.m = Math.round(x * 10) / 10; s.k = Math.round(y * 10) / 10; },
      rysuj({ s, svg }) {
        const u = uwaga(s);
        N.mapa(svg, { h: 320, x: [0, 3, 1], y: [0, 3, 1], xl: 'metal', yl: 'władza', tlo: (x, y) => [x > y ? 1 : 2, Math.min(.35, Math.abs(x - y) / 5)], rysuj: q => N.linia(q.X(1), q.Y(1), q.X(u.k[0]), q.Y(u.k[1]), 'var(--soft)', 2, N.kreski) + N.kropka(q.X(1), q.Y(1), 8, 'var(--card)', 'stroke="var(--ink)" stroke-width="2.5"') + N.znak(3, q.X(u.k[0]), q.Y(u.k[1]), 9, 'var(--knee)') + N.linia(q.X(1), q.Y(1), q.X(u.nowy[0]), q.Y(u.nowy[1]), 'var(--hot)', 4) + N.kropka(q.X(u.nowy[0]), q.Y(u.nowy[1]), 9, 'var(--hot)') + N.napis(q.X(2.95), q.Y(.12), 'drzwi', 'end', 'font-weight:600') + N.napis(q.X(.08), q.Y(2.8), 'król', 'start', 'font-weight:600') });
      },
      rachunek({ s }) {
        const u = uwaga(s), v = q => `(${N.f(q[0])}; ${N.f(q[1])})`;
        return `<table class="licz"><tr><th></th><th>wektor</th><th>iloczyn</th><th>: √2${s.ostrosc === 1 ? '' : ' · siła'}</th><th>udział</th></tr><tr><td>sąsiad</td><td>${v(u.k)}</td><td>${N.f(u.il[0])}</td><td>${N.f(u.sk[0])}</td><td>${N.procent(u.p[0])}</td></tr><tr><td>zamek</td><td>(1; 1)</td><td>2</td><td>${N.f(u.sk[1])}</td><td>${N.procent(u.p[1])}</td></tr></table><p class="f">nowy zamek = ${v(u.nowy)}</p><p>Białe kółko to zamek przed uwagą, romb to sąsiad, różowa kropka to zamek po uwadze.</p><p>W prawdziwym modelu pytanie, klucz i wartość to trzy różne przeróbki wektora, każda z własną macierzą wag. Tutaj wszystkie trzy to ten sam wektor, a liczby są wymyślone.</p>`;
      },
      zadania: [
        { tresc: 'Zrób z zamka coś metalowego: metal ma być większy od władzy o co najmniej 0,8.', podpowiedz: '„Zardzewiały zamek” to dobry początek.', wniosek: 'Znaczenie przyszło od sąsiada. Wektor samego słowa „zamek” się nie zmienił.', gotowe: ({ s }) => { const n = uwaga(s).nowy; return n[0] - n[1] >= .8; } },
        { tresc: 'Zrób z zamka siedzibę króla: władza większa od metalu o co najmniej 0,8.', podpowiedz: 'Ten sam rachunek, inny sąsiad.', wniosek: 'Te same wagi, inne zdanie, inne znaczenie.', gotowe: ({ s }) => { const n = uwaga(s).nowy; return n[1] - n[0] >= .8; } }],
    } },
    `<h2>Skąd biorą się miliardy</h2>
<p>Oznaczmy przez V liczbę tokenów w słowniku, przez d długość wektora, a przez L liczbę bloków. W typowej budowie:</p>
<ul><li>tabela wektorów słów: V · d</li><li>uwaga w jednym bloku: cztery macierze d × d, czyli 4d²</li><li>mała sieć w bloku: z d na 4d i z powrotem, czyli 8d²</li></ul>
<p class="wzor">razem ≈ V · d + 12 · L · d²</p>`,
    { przyklad: {
      id: 'liczby-llm', etap: 'rozmiar', nazwa: 'Ile wag ma model językowy', rysunek: 'Słupek z podziałem wag na słownik, uwagę i małe sieci',
      pytanie: 'Gdzie siedzi większość wag dużego modelu: w słowniku, w uwadze czy w małych sieciach?',
      odpowiedz: 'W małych sieciach: przy takiej budowie są w nich dwie trzecie wag z bloków. Słownik liczy się tylko w małych modelach.',
      stan: { V: 50, d: 1024, L: 8 },
      suwaki: [['V', 'V: słownik, tysiące tokenów', 1, 200, 1], ['d', 'd: długość wektora', 64, 12288, 64], ['L', 'L: liczba bloków', 1, 96, 1]],
      przyciski: [{ napis: 'GPT-2, najmniejszy', klik: ({ s }) => Object.assign(s, { V: 50, d: 768, L: 12 }) }, { napis: 'GPT-3', klik: ({ s }) => Object.assign(s, { V: 50, d: 12288, L: 96 }) }],
      rysuj({ s, svg }) {
        const W = N.rozmiar(svg, 170), m = llm(s), C = [['słownik', m.sl, N.KOL[0]], ['uwaga', m.uw, N.KOL[1]], ['małe sieci', m.ms, N.KOL[2]]]; let x = 0;
        svg.innerHTML = C.map(q => { const w = q[1] / m.r * W, t = `<rect x="${x.toFixed(1)}" y="6" width="${Math.max(0, w - 2).toFixed(1)}" height="56" rx="6" fill="${q[2]}"/>`; x += w; return t; }).join('') + C.map((q, i) => `<rect x="0" y="${82 + i * 28}" width="16" height="16" rx="4" fill="${q[2]}"/>` + N.napis(24, 95 + i * 28, q[0], 'start', 'font-size:14px') + N.napis(W, 95 + i * 28, `${duza(q[1])}, ${N.procent(q[1] / m.r)}`, 'end', 'font-size:14px;font-weight:600')).join('');
      },
      rachunek({ s }) { const m = llm(s); return `<p>${s.V} 000 · ${s.d} + 12 · ${s.L} · ${s.d}²</p><p class="duzy">${duza(m.r)} wag</p><p>Przy 2 bajtach na wagę to około ${N.f(m.r * 2 / 1e9, m.r < 5e9 ? 2 : 0)} GB.</p><p>Autorzy podają około 124 mln dla najmniejszego GPT-2 i 175 mld dla GPT-3. Nasz wzór pomija drobiazgi, a trafia bardzo blisko.</p>`; },
      zadania: [
        { tresc: 'Zbuduj model mający ponad miliard wag.', podpowiedz: 'd wchodzi do wzoru w kwadracie, więc działa najmocniej.', wniosek: 'Dwa razy dłuższy wektor to w blokach cztery razy więcej wag.', gotowe: ({ s }) => llm(s).r > 1e9 },
        { tresc: 'Zbuduj model, w którym ponad połowa wag siedzi w słowniku.', podpowiedz: 'Mało bloków i krótki wektor.', wniosek: 'Mały model to głównie słownik. Duży to głównie bloki.', gotowe: ({ s }) => { const m = llm(s); return m.sl / m.r > .5; } }],
    } },
    `<p class="zrodlo">Rozmiary: GPT-2 (Radford i in. 2019), 12 bloków, d = 768, słownik 50 257 tokenów. GPT-3 (Brown i in. 2020, tabela 2.1), 96 bloków, d = 12 288. Suwak słownika zaokrąglamy do pełnych tysięcy.</p>
<h2>Mała sieć i duży model obok siebie</h2>
<table><tr><th></th><th>sieć z rozdziału 9</th><th>model językowy</th></tr><tr><td>wejście</td><td>temperatura i wilgotność</td><td>wektory tokenów</td></tr><tr><td>środek</td><td>jedna warstwa</td><td>dziesiątki bloków</td></tr><tr><td>wynik</td><td>tak albo nie</td><td>szansa każdego tokenu</td></tr><tr><td>błąd</td><td>−ln p</td><td>−ln p</td></tr><tr><td>podpisy</td><td>daje człowiek</td><td>następny token w tekście</td></tr><tr><td>krok</td><td>stara waga − tempo · nachylenie</td><td>ta sama zasada, z tempem dobieranym osobno dla każdej wagi</td></tr><tr><td>liczba wag</td><td>17</td><td>miliardy</td></tr></table>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „W modelu językowym musi być jakaś zupełnie inna matematyka”. Nie ma. Są mnożenia, dodawania, zgięcia i softmax. Inna jest skala oraz to, jak te działania połączono.</p></div>`],
});
}

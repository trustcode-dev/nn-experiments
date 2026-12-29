{
// P.1
const PYT = [98, 95, 90, 80, 65, 50, 35, 20, 10, 1];
const zysk = (p, t) => p - (1 - p) * t, odp = s => PYT.filter(p => zysk(p / 100, s.t) > 1e-9);
// P.2: rozkład normalny, udział zielonych jabłek w danych, jeden próg czerwieni
const Fi = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .39894228 * Math.exp(-z * z / 2), p = d * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; };
const GR = [['czerwone', 3, 7, 1], ['zielone', 1, 4, .8]], blG = (g, prog) => (1 - Fi((prog - GR[g][1]) / GR[g][3]) + Fi((prog - GR[g][2]) / GR[g][3])) / 2;
const najlepszy = f => { let b = 0, m = 9; for (let p = 0; p <= 9; p += .05) { const e = f(p); if (e < m - 1e-12) { m = e; b = p; } } return b; };
const progi = s => { if (s.odmiana) return [najlepszy(p => blG(0, p)), najlepszy(p => blG(1, p))]; const u = s.u / 100, p = najlepszy(q => (1 - u) * blG(0, q) + u * blG(1, q)); return [p, p]; };
const traf = s => { const p = progi(s); return [100 * (1 - blG(0, p[0])), 100 * (1 - blG(1, p[1]))]; };
// P.3: dopasowanie z pracy o GPT-3
const kara = e => 2.57 * 10 ** (-.048 * e), ILE = e => { const v = 10 ** e; return v >= 1e6 ? N.f(v / 1e6, 1) + ' mln' : v >= 1e4 ? N.f(v / 1e3, 0) + ' tys.' : N.f(v, v < 10 ? 1 : 0); };
Ksiazka.dodatek('perspektywy', {
  nr: 'P', nazwa: 'Problemy i perspektywy',
  wstep: 'Co dziś nie działa, dlaczego trudno to naprawić i dokąd to może zmierzać. Stan wiedzy na grudzień 2026.',
  tresc: [
    `<p>Ta strona zestarzeje się najszybciej ze wszystkich. Dlatego oddzielamy trzy rzeczy: <b>co zmierzono</b>, <b>co wynika z matematyki</b>, którą już znasz, i <b>co jest tylko prognozą</b>.</p>
<h2>1. Zmyślanie</h2>
<p>Model językowy potrafi podać nieistniejącą książkę z pełnym przekonaniem. To nie jest awaria. Uczył się wskazywać <b>prawdopodobne</b> słowa, a prawdopodobne nie znaczy prawdziwe. Softmax zawsze rozda 100%, także wtedy, gdy model nic nie wie (${'<a href="#rozdzial-wiele-odpowiedzi">rozdział 11</a>'}).</p>
<p>Badacze z OpenAI i Georgia Tech wskazali w 2025 roku drugi powód: modele ocenia się jak na teście, w którym za złą odpowiedź nie ma kary. Policz, co się wtedy opłaca.</p>`,
    { przyklad: {
      id: 'zgadywanie', etap: 'miara', nazwa: 'Zgadywać czy przyznać się?', rysunek: 'Średni zysk ze zgadywania w zależności od pewności, porównany z odpowiedzią nie wiem',
      pytanie: 'Za dobrą odpowiedź jest 1 punkt, za złą i za „nie wiem” zero. Jak często opłaca się powiedzieć „nie wiem”?',
      odpowiedz: 'Nigdy. Nawet strzał z szansą 1% daje średnio więcej niż zero. Dopiero kara za złą odpowiedź sprawia, że szczerość się opłaca.',
      stan: { t: 0, p: 20 },
      suwaki: [['t', 'kara za złą odpowiedź, punkty', 0, 9, .5], ['p', 'pewność modelu, %', 0, 100, 1]],
      obrazy: [['pyt', 'Dziesięć pytań i decyzje modelu', 'Dziesięć pytań o różnej pewności i decyzja, czy odpowiadać', 'caly']],
      rysuj({ s, svg, o }) {
        const z = zysk(s.p / 100, s.t), g = 100 * s.t / (1 + s.t);
        N.wykres(svg, { h: 280, x: [0, 100, 20], y: [-3, 1, 1], xl: 'pewność, %', yl: 'średni zysk, punkty', rysuj: q => N.linia(q.X(0), q.Y(0), q.X(100), q.Y(0), 'var(--knee)', 4) + q.krzywa(x => zysk(x / 100, s.t), 'var(--hot)', 4) + N.linia(q.X(g), q.Y(-3), q.X(g), q.Y(1), 'var(--soft)', 2, N.kreski) + N.kropka(q.X(s.p), q.Y(Math.max(-3, z)), 9, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
        const H = 132, W = N.rozmiar(o.pyt, H), b = W / 5, ok = odp(s);
        o.pyt.innerHTML = PYT.map((p, i) => { const x = (i % 5) * b + 3, y = Math.floor(i / 5) * 66 + 2, on = ok.includes(p); return `<rect x="${x.toFixed(1)}" y="${y}" width="${(b - 6).toFixed(1)}" height="58" rx="9" fill="${on ? 'var(--hot)' : 'var(--pole)'}" stroke="var(--line)"/>` + N.napis(x + b / 2 - 3, y + 25, p + '%', 'middle', `font-weight:600;font-size:16px;${on ? 'fill:var(--inv)' : ''}`) + N.napis(x + b / 2 - 3, y + 45, on ? 'mówi' : 'nie wiem', 'middle', `font-size:12px;${on ? 'fill:var(--inv)' : ''}`); }).join('');
      },
      rachunek({ s }) { const p = s.p / 100, z = zysk(p, s.t), ok = odp(s), d = ok.reduce((a, q) => a + q / 100, 0); return `<p class="f">${N.f(p)} · 1 − ${N.f(1 - p)} · ${N.f(s.t)} = ${N.f(z)}</p><p>„Nie wiem” daje 0, więc przy tej pewności lepiej <b>${z > 1e-9 ? 'zgadywać' : 'przyznać się'}</b>.</p><p>Opłaca się odpowiadać powyżej <b>${N.f(100 * s.t / (1 + s.t), 0)}%</b> pewności.</p><p>Z dziesięciu pytań model odpowie na ${ok.length}, średnio ${N.f(d, 1)} dobrze i <b>${N.f(ok.length - d, 1)} źle, z pełnym przekonaniem</b>.</p>`; },
      zadania: [
        { tresc: 'Bez kary (0 punktów) ustaw pewność na 5% albo mniej, ale nie na zero. Co się opłaca?', podpowiedz: 'Patrz, czy różowa linia leży nad fioletową.', wniosek: 'Strzał. Taki test wychowuje do zmyślania, a nie do szczerości.', gotowe: ({ s }) => s.t === 0 && s.p > 0 && s.p <= 5 },
        { tresc: 'Dobierz karę tak, żeby model odpowiadał tylko przy pewności powyżej 75%.', podpowiedz: 'Granica to kara : (1 + kara).', wniosek: 'Kara 3 punktów. Nauczyciele znają to z testów z punktami ujemnymi. Trudność w tym, że model musi znać swoją prawdziwą pewność.', gotowe: ({ s }) => s.t === 3 }],
    } },
    `<h2>2. Nikt nie wie dokładnie, dlaczego</h2>
<p>W sieciach z rozdziału 9, które ustawiał człowiek, każdy neuron miał nazwę. Po nauce nazwy znikają. W modelu z miliardami wag można prześledzić każde mnożenie, a i tak nie widać <b>powodu</b> odpowiedzi. International AI Safety Report 2026 wymienia to wśród głównych luk: badacze nie potrafią jeszcze wiarygodnie wyjaśnić, skąd wzięła się dana odpowiedź. Dziedzina, która próbuje to zmienić, to <b>interpretowalność</b>.</p>
<h2>3. Dane mają uprzedzenia</h2>
<p>Model stara się o mały <b>średni</b> błąd. Jeśli jakiejś grupy jest w danych mało, pomyłki na niej prawie nie podnoszą średniej. Zobacz to na jabłkach: program ma poznać dojrzałe po czerwieni, ale dojrzałe jabłka zielonej odmiany są mało czerwone.</p>`,
    { przyklad: {
      id: 'uprzedzenia', etap: 'uczy', nazwa: 'Mało w danych, dużo pomyłek', rysunek: 'Rozkłady czerwieni jabłek dojrzałych i niedojrzałych dwóch odmian z progiem',
      pytanie: 'Program trafia 97% jabłek. Czy to znaczy, że dobrze działa dla każdej odmiany?',
      odpowiedz: 'Nie. Jeśli zielonych jest w danych 2%, można mylić się na prawie połowie z nich i nadal mieć świetną średnią. Trzeba mierzyć każdą grupę osobno.',
      stan: { u: 25, odmiana: 0 },
      suwaki: [['u', 'udział zielonych w danych, %', 0, 50, 1]],
      przyciski: [{ napis: 'Zna tylko czerwień', klik: ({ s }) => { s.odmiana = 0; }, wcisniety: c => !c.s.odmiana }, { napis: 'Zna też odmianę', klik: ({ s }) => { s.odmiana = 1; }, wcisniety: c => !!c.s.odmiana }],
      rysuj({ s, svg }) {
        const H = 330, W = N.rozmiar(svg, H), X = x => 6 + x / 10 * (W - 12), p = progi(s), t = traf(s), g = (x, m, d) => Math.exp(-((x - m) ** 2) / 2 / d / d);
        svg.innerHTML = GR.map((q, k) => { const y0 = 140 + k * 150, kr = (m, kolor) => { let d = `M${X(0)} ${y0}`; for (let i = 0; i <= 100; i++) d += `L${X(i / 10).toFixed(1)} ${(y0 - 84 * g(i / 10, m, q[3])).toFixed(1)}`; return `<path d="${d}L${X(10)} ${y0}Z" fill="${kolor}" fill-opacity=".45" stroke="${kolor}" stroke-width="2"/>`; }; return N.napis(0, y0 - 116, `Odmiana ${k ? 'zielona' : 'czerwona'}: ${N.f(t[k], 0)}% trafień`, 'start', `font-weight:600;font-size:15px;fill:${t[k] < 80 ? 'var(--hot)' : 'var(--ink)'}`) + kr(q[1], 'var(--soft)') + kr(q[2], 'var(--yes)') + N.linia(X(0), y0, X(10), y0, 'var(--ink)', 1) + N.linia(X(p[k]), y0 - 98, X(p[k]), y0 + 6, 'var(--hot)', 4) + N.napis(X(q[1]), y0 - 88, 'niedojrzałe', 'middle', 'font-size:12px') + N.napis(X(q[2]), y0 - 88, 'dojrzałe', 'middle', 'font-size:12px'); }).join('') + N.napis(W, H - 12, 'czerwień →', 'end', 'fill:var(--soft)');
      },
      rachunek({ s }) { const t = traf(s), u = s.u / 100; return `<table class="licz"><tr><th></th><th>w danych</th><th>trafień</th></tr><tr><td>czerwone</td><td>${100 - s.u}%</td><td>${N.f(t[0], 0)}%</td></tr><tr><td>zielone</td><td>${s.u}%</td><td>${N.f(t[1], 0)}%</td></tr></table><p class="duzy">Średnio: ${N.f((1 - u) * t[0] + u * t[1], 0)}%</p><p>Różowa kreska to próg: na prawo od niej program mówi „dojrzałe”. Komputer wybiera próg z najmniejszym średnim błędem. Liczby są wymyślone.</p>`; },
      zadania: [
        { tresc: 'Znajdź ustawienie, w którym średnia przekracza 90%, a zielone mają poniżej 70% trafień.', podpowiedz: 'Program zna tylko czerwień, a zielonych jest niewiele.', wniosek: 'Średnia ukryła problem. Grupa mało obecna w danych płaci za całą resztę.', gotowe: ({ s }) => { const t = traf(s), u = s.u / 100; return (1 - u) * t[0] + u * t[1] > 90 && t[1] < 70 && s.u > 0; } },
        { tresc: 'Spraw, żeby obie odmiany miały co najmniej 95% trafień.', podpowiedz: 'Samo dołożenie danych nie wystarczy.', wniosek: 'Pomogła brakująca cecha. Czasem potrzeba więcej danych, a czasem lepszego pytania.', gotowe: ({ s }) => Math.min(...traf(s)) >= 95 }],
    } },
    `<p>To nie jest wymyślony kłopot. W badaniu Gender Shades (2018) Joy Buolamwini i Timnit Gebru sprawdziły trzy komercyjne systemy rozpoznające płeć ze zdjęcia. Dla mężczyzn o jasnej skórze myliły się najwyżej w 0,8% przypadków, a dla kobiet o ciemnej skórze nawet w 34,7%.</p>
<h2>4. Skala kosztuje</h2>
<p>Od 2020 roku wiadomo, że kara modelu językowego maleje <b>przewidywalnie</b>, gdy dokłada się obliczeń. To zachęca do budowania coraz większych modeli. Ale spójrz, ile kosztuje każda następna poprawa.</p>`,
    { przyklad: {
      id: 'prawo-skali', etap: 'rozmiar', nazwa: 'Prawo skali', rysunek: 'Kara modelu w zależności od ilości obliczeń, w skali dziesiątek',
      pytanie: 'Chcesz zmniejszyć karę o 20%. Ile razy więcej obliczeń potrzebujesz: 1,2 raza, 5 razy czy 100 razy?',
      odpowiedz: 'Około 100 razy. Każde dziesięciokrotne zwiększenie obliczeń obniża karę tylko o jakieś 10%.',
      stan: { e: 2, d: 3 },
      suwaki: [['e', 'model A: potęga dziesiątki', 0, 7, .1], ['d', 'model B: potęga dziesiątki', 0, 7, .1]],
      rysuj({ s, svg }) {
        N.wykres(svg, { h: 300, x: [0, 7, 1], y: [0, 3, 1], xl: 'obliczenia: 10 do potęgi…', yl: 'kara', rysuj: q => q.krzywa(kara, 'var(--soft)', 3) + N.linia(q.X(3.56), q.Y(0), q.X(3.56), q.Y(kara(3.56)), 'var(--line)', 2, N.kreski) + N.napis(q.X(3.56) + 5, q.Y(.12), 'GPT-3', 'start', 'fill:var(--soft)') + [[s.e, 'A', 0], [s.d, 'B', 3]].map(m => N.kropka(q.X(m[0]), q.Y(kara(m[0])), 13, N.KOL[m[2]], 'stroke="var(--card)" stroke-width="2"') + N.napis(q.X(m[0]), q.Y(kara(m[0])) + 5, m[1], 'middle', 'font-weight:600;fill:light-dark(#fff,#06222e)')).join('') });
      },
      rachunek: ({ s }) => { const a = kara(s.e), b = kara(s.d); return `<p class="f">kara = 2,57 · C<sup>−0,048</sup></p><p>A: ${N.f(a)}. B: ${N.f(b)}.</p><p>B dostaje <b>${ILE(s.d - s.e)}</b> ${s.d - s.e >= 0 ? 'razy tyle obliczeń co A' : 'obliczeń modelu A'}, a kara jest ${b <= a ? 'niższa' : 'wyższa'} o <b>${N.f(100 * Math.abs(1 - b / a), 0)}%</b>.</p><p>C to obliczenia w petaflopo-dniach. Wzór pochodzi z pracy o GPT-3 i jest uproszczony: dokładniejsze mają jeszcze składnik, którego nie da się zejść w żaden sposób.</p>`; },
      zadania: [
        { tresc: 'Dobierz A i B tak, żeby B miał karę niższą o co najmniej 20%.', podpowiedz: 'Różnica potęg musi wynieść około 2.', wniosek: 'Sto razy więcej obliczeń na jedną piątą mniej kary.', gotowe: ({ s }) => kara(s.d) / kara(s.e) <= .8 },
        { tresc: 'A teraz zejdź z karą o połowę.', podpowiedz: 'Oba suwaki prawie do końca, w przeciwne strony.', wniosek: 'Prawie dwa miliony razy więcej obliczeń. Dlatego szuka się też innych dróg niż samo powiększanie.', gotowe: ({ s }) => kara(s.d) / kara(s.e) <= .5 }],
    } },
    `<h3>Prąd</h3>
<p>Według Międzynarodowej Agencji Energetycznej wszystkie centra danych na świecie, nie tylko te od sztucznej inteligencji, zużyły w 2025 roku około 485 TWh. Na 2030 rok agencja przewiduje mniej więcej dwa razy tyle: około 950 TWh w prognozie z wiosny 2026 i 1000 TWh w tej z listopada. To około 3% światowego zużycia. To prognoza, a poprzednie już poprawiano.</p>
<h3>Teksty się kończą</h3>
<p>Instytut Epoch AI oszacował w 2024 roku zapas publicznych tekstów napisanych przez ludzi na około 300 bilionów tokenów i ocenił, że przy ówczesnym tempie modele wykorzystają go między 2026 a 2032 rokiem. Wyjścia, które się rozważa, to obraz i dźwięk, teksty tworzone przez same modele oraz nauka z nagrodami.</p>
<h2>5. Pozostałe otwarte sprawy</h2>
<table><tr><th>problem</th><th>na czym polega</th><th>dlaczego jest trudny</th></tr>
<tr><td><b>Nierówna sprawność</b></td><td>model rozwiązuje zadania z olimpiady, a potyka się na prostych</td><td>wynik na jednym teście słabo mówi o innym zadaniu</td></tr>
<tr><td><b>Ocenianie</b></td><td>testy przed premierą słabo przewidują zachowanie w praktyce</td><td>pytania z testów trafiają do danych, a świat jest szerszy niż test</td></tr>
<tr><td><b>Cel a życzenie</b></td><td>model robi to, za co był nagradzany, a nie to, czego chcieliśmy</td><td>jak w <a href="#przyklad-piekarnia">piekarni</a>: miara decyduje o wyniku, a dobrą miarę trudno zapisać</td></tr>
<tr><td><b>Nadużycia</b></td><td>oszustwa, podrobione nagrania, pomoc w atakach</td><td>to samo narzędzie służy obu stronom</td></tr>
<tr><td><b>Prawa autorskie i prywatność</b></td><td>czyje teksty wolno czytać modelowi i co może z nich powtórzyć</td><td>prawo powstało przed tą technologią, a sądy dopiero orzekają</td></tr>
<tr><td><b>Praca i koncentracja</b></td><td>zmieniają się zawody, a największe modele buduje garstka firm</td><td>dane są świeże i niejednoznaczne, a prognozy bardzo rozbieżne</td></tr></table>
<h3>Prawo w Unii</h3>
<p>Akt o sztucznej inteligencji obowiązuje od sierpnia 2024 i wchodzi w życie etapami. W lipcu 2026 Unia go zmieniła: obowiązki dla samodzielnych systemów wysokiego ryzyka, na przykład przy rekrutacji czy ocenie kredytowej, przesunięto z sierpnia 2026 na 2 grudnia 2027, a dla systemów wbudowanych w produkty na 2 sierpnia 2028. Obowiązki przejrzystości z artykułu 50 stosuje się od 2 sierpnia 2026.</p>
<h2>Dokąd to zmierza</h2>
<p>Kierunki, nad którymi się dziś pracuje, i pytanie, które każdy z nich zostawia otwarte:</p>
<table><tr><th>kierunek</th><th>pomysł</th><th>otwarte pytanie</th></tr>
<tr><td><b>Agenci</b></td><td>model sam wykonuje zadanie z wielu kroków i używa narzędzi</td><td>Jak uniknąć lawiny drobnych pomyłek? Przy 99% na krok sto kroków udaje się tylko w 37% prób</td></tr>
<tr><td><b>Dłuższe rozważanie</b></td><td>więcej obliczeń przy odpowiedzi zamiast większego modelu</td><td>Czy zadziała tam, gdzie wyniku nie da się sprawdzić?</td></tr>
<tr><td><b>Małe modele</b></td><td>mniejszy model na własnym komputerze, uczony na odpowiedziach dużego</td><td>Ile umiejętności da się zmieścić w kilku miliardach wag?</td></tr>
<tr><td><b>Modele świata</b></td><td>nauka z obrazu i ruchu, nie tylko z tekstu</td><td>Czy z samego przewidywania powstaje rozumienie przyczyn?</td></tr>
<tr><td><b>Zaglądanie do środka</b></td><td>odczytywanie, co znaczą grupy neuronów</td><td>Czy uda się to dla całego modelu, a nie dla wybranych przykładów?</td></tr>
<tr><td><b>Narzędzie nauki</b></td><td>białka, leki, materiały, pogoda</td><td>Jak szybko laboratoria nadążą ze sprawdzaniem?</td></tr></table>
<h2>Czego nikt nie wie</h2>
<ul><li>jak długo samo powiększanie będzie przynosić duże korzyści</li><li>czy obecna budowa modeli wystarczy, czy potrzebny jest nowy pomysł</li><li>jak szybko zmieni się rynek pracy i w którą stronę</li><li>jak poważne są najczarniejsze scenariusze. Laureaci tej samej Nagrody Turinga odpowiadają na to zupełnie różnie</li></ul>
<div class="pomylka"><p><b>Częsta pomyłka.</b> Przedłużanie wykresu prostą. W 1958 roku wróżono maszyny świadome siebie, w 1973 pisano, że nic z tego nie będzie. Obie prognozy opierały się na tym, co było widać danego roku.</p></div>
<p>Najlepsza obrona przed zachwytem i przed paniką to pytania, które już umiesz zadać: na jakich danych się uczył, jaka była miara błędu, czy sprawdzono go na nowych przykładach i jak wypada w każdej grupie osobno.</p>
<h2>Źródła</h2>
<ul class="zrodla"><li>A. Kalai i in., <a href="https://arxiv.org/abs/2509.04664">Why Language Models Hallucinate</a> (2025)</li><li><a href="https://internationalaisafetyreport.org/publication/international-ai-safety-report-2026">International AI Safety Report 2026</a></li><li>J. Kaplan i in., <a href="https://arxiv.org/abs/2001.08361">Scaling Laws for Neural Language Models</a> (2020); T. Brown i in., <a href="https://arxiv.org/abs/2005.14165">Language Models are Few-Shot Learners</a> (2020)</li><li>P. Villalobos i in., <a href="https://arxiv.org/abs/2211.04325">Will we run out of data?</a> (2024)</li><li>Międzynarodowa Agencja Energetyczna: Energy and AI (kwiecień 2026) i World Energy Outlook 2026, liczby za omówieniami prasowymi</li><li>Rozporządzenie (UE) 2026/1744 zmieniające Akt o sztucznej inteligencji, terminy za omówieniami prawnymi</li><li>J. Buolamwini, T. Gebru, Gender Shades (2018)</li></ul>`],
});
}

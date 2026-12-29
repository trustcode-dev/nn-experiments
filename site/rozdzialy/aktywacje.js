// Porównanie funkcji aktywacji.
{
const S = N.esy, T = Math.tanh, fi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), Fi = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), p = fi(z) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; };
const AKT = {
  prog: ['Próg', z => z > 0 ? 1 : 0, () => 0, 'var(--soft)', '0 albo 1'],
  sig: ['Sigmoida', S, z => S(z) * (1 - S(z)), 'var(--yes)', 'od 0 do 1'],
  tanh: ['Tangens h', T, z => 1 - T(z) ** 2, 'var(--knee)', 'od −1 do 1'],
  relu: ['ReLU', N.mx, z => z > 0 ? 1 : 0, 'var(--hot)', 'od 0 w górę'],
  leaky: ['Leaky ReLU', z => z > 0 ? z : .1 * z, z => z > 0 ? 1 : .1, 'var(--neg)', 'dowolny, minusy ściśnięte'],
  gelu: ['GELU', z => z * Fi(z), z => Fi(z) + z * fi(z), 'light-dark(#1f7f76,#5fd0c4)', 'od około −0,17 w górę'],
};
const TRZY = ['sig', 'tanh', 'relu'], DWA = { sig: 1, tanh: 1, relu: 2 }, akt = k => [AKT[k][1], AKT[k][2], DWA[k]], obw = 'stroke="var(--card)" stroke-width="2"';
const PT = (() => { const r = N.los(21), a = PINGWINY.filter(p => p[0] < 2).map(p => [(p[1] - 44) / 5.5, (p[2] - 17) / 2, p[0]]); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, 80); })();
// A.2: średnia wielkość nachylenia w każdej warstwie, 5 losowań po 20 ptaków
const PAM = {}, sygnal = (k, L) => PAM[k + L] || (PAM[k + L] = (() => { const m = Array(L + 1).fill(0); for (let s = 1; s <= 5; s++) { const q = N.mlp([2, ...Array(L).fill(12), 1], akt(k), s); PT.slice(0, 20).forEach(d => q.wstecz(d, d[2]).forEach((v, i) => { m[i] += v.reduce((a, b) => a + Math.abs(b), 0) / v.length / 100; })); } return m; })());
const sup = n => String(n).replace(/-/g, '⁻').replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]), mala = v => v >= .001 ? N.f(v, 3) : v > 0 ? '10' + sup(Math.round(Math.log10(v))) : '0';
// A.3
let R = null, kl = ''; const wyscig = s => { const k = [s.L, s.los].join(); if (kl !== k || !R || R.n > s.n) { R = { n: 0, q: {}, h: {} }; TRZY.forEach(a => { R.q[a] = N.mlp([2, ...Array(s.L).fill(8), 1], akt(a), s.los); R.h[a] = [[0, R.q[a].strata(PT)]]; }); kl = k; } while (R.n < s.n) { R.n++; TRZY.forEach(a => { R.q[a].krok(PT, .3); if (R.n % 10 === 0) R.h[a].push([R.n, R.q[a].strata(PT)]); }); } return R; }, bl = (s, a) => { const h = wyscig(s).h[a]; return h[h.length - 1][1]; };
Ksiazka.dodatek('aktywacje', {
  nr: 'A', nazwa: 'Porównanie aktywacji',
  wstep: 'Próg, sigmoida, tangens hiperboliczny, ReLU i jego następcy: czym się różnią, co zastąpiło co i dlaczego.',
  tresc: [
    `<p>Każdy neuron najpierw liczy sumę z, a potem ją zagina. <b>Funkcja aktywacji</b> to kształt tego zagięcia. Po co w ogóle zginać, pokazują <a href="#rozdzial-kolano">Kolano</a> i <a href="#figury">Figury z prostych</a>. Tutaj pytamy: <b>jak</b> zginać?</p>
<h2>W skrócie</h2><table><tr><th>funkcja</th><th>wzór</th><th>zaleta</th><th>kłopot</th></tr>
<tr><td><b>próg</b></td><td>1, gdy z > 0, inaczej 0</td><td>prosta decyzja</td><td>nachylenie wszędzie 0, więc nie da się uczyć krokami</td></tr>
<tr><td><b>sigmoida</b></td><td>1 : (1 + e⁻ᶻ)</td><td>gładka, wynik jak szansa</td><td>nachylenie najwyżej 0,25, gaśnie w głębokiej sieci</td></tr>
<tr><td><b>tangens h</b></td><td>(eᶻ − e⁻ᶻ) : (eᶻ + e⁻ᶻ)</td><td>gładka, wynik wokół zera, nachylenie do 1</td><td>na końcach też się kładzie</td></tr>
<tr><td><b>ReLU</b></td><td>max(0; z)</td><td>po dodatniej stronie nachylenie zawsze 1, bardzo tania</td><td>po ujemnej 0, neuron może umrzeć</td></tr></table>
<p>Tangens hiperboliczny to ta sama krzywa S, tylko rozciągnięta: tanh(z) = 2 · S(2z) − 1.</p>`,
    { przyklad: {
      id: 'zgiecia', etap: 'reka', nazwa: 'Wszystkie zgięcia obok siebie', rysunek: 'Wykresy wybranych funkcji aktywacji z zaznaczoną sumą z', naglowek: 'Dla wybranej sumy z',
      pytanie: 'Neuron ma sumę 5, a powinien mieć mniejszą. Która funkcja najgłośniej powie wadze, że ma się zmienić?', odpowiedz: 'ReLU. Jej nachylenie dla 5 wynosi 1. Sigmoida ma tam 0,007, a tangens 0,0002, więc prawie nic nie przekażą.',
      stan: { z: 1, k: ['sig', 'tanh', 'relu'] }, suwaki: [['z', 'suma z', -6, 6, .1]],
      przyciski: Object.keys(AKT).map(k => ({ napis: AKT[k][0], klik: c => { c.s.k = c.s.k.includes(k) ? c.s.k.filter(q => q !== k) : [...c.s.k, k]; }, wcisniety: c => c.s.k.includes(k) })),
      obrazy: [['nach', 'Nachylenie, czyli ile wiadomości o błędzie przechodzi dalej', 'Wykresy nachyleń wybranych funkcji', 'caly']],
      rysuj({ s, svg, o }) {
        const r = (i, y, yl) => q => N.linia(q.X(s.z), q.Y(y[0]), q.X(s.z), q.Y(y[1]), 'var(--soft)', 1.5, N.kreski) + s.k.map(k => q.krzywa(AKT[k][i], AKT[k][3], 4) + N.kropka(q.X(s.z), q.Y(AKT[k][i](s.z)), 7, AKT[k][3], obw)).join('');
        N.wykres(svg, { h: 330, x: [-6, 6, 2], y: [-2, 4, 1], xl: 'suma z', yl: 'wynik neuronu', rysuj: r(1, [-2, 4]) }); N.wykres(o.nach, { h: 250, x: [-6, 6, 2], y: [0, 1.25, .25], xl: 'suma z', yl: 'nachylenie', rysuj: r(2, [0, 1.25]) });
      },
      rachunek: ({ s }) => `<table class="licz"><tr><th>funkcja</th><th>wynik</th><th>nachylenie</th></tr>${Object.values(AKT).map((a, i) => `<tr style="${s.k.includes(Object.keys(AKT)[i]) ? '' : 'opacity:.5'}"><td><span style="color:${a[3]}">●</span> ${a[0]}</td><td>${N.f(a[1](s.z), 3)}</td><td><b>${N.f(a[2](s.z), 4)}</b></td></tr>`).join('')}</table><p>Przyciski włączają i wyłączają krzywe. Tabela zawsze pokazuje wszystkie.</p>`,
      zadania: [
        { tresc: 'Znajdź sumę, przy której sigmoida ma największe nachylenie.', podpowiedz: 'Środek litery S.', wniosek: 'Tylko 0,25, i to w najlepszym miejscu. Każda warstwa z sigmoidą co najmniej czterokrotnie ścisza wiadomość, jeśli nie pomogą jej duże wagi.', gotowe: ({ s }) => Math.abs(s.z) < .05 },
        { tresc: 'Znajdź dodatnią sumę, przy której tangens przepuszcza mniej niż 0,01, a ReLU całość.', podpowiedz: 'Idź w prawo, aż krzywa się położy.', wniosek: 'To nasycenie: neuron jest tak pewny siebie, że przestaje się uczyć.', gotowe: ({ s }) => s.z > 0 && AKT.tanh[2](s.z) < .01 },
        { tresc: 'Znajdź sumę, przy której ReLU nie przepuszcza nic, a Leaky ReLU jeszcze coś.', podpowiedz: 'Lewa strona wykresu.', wniosek: 'Mały przeciek chroni neuron przed śmiercią.', gotowe: ({ s }) => s.z < 0 }],
    } },
    `<h2>Dlaczego nachylenie jest ważniejsze niż kształt</h2><p>Wiadomość o błędzie idzie od końca sieci do początku i w każdej warstwie jest mnożona przez nachylenie aktywacji (<a href="#rozdzial-lancuch">Łańcuch</a>). Dziesięć razy po 0,25 to około jedna milionowa. Poniżej policzone naprawdę, na sieci z 12 neuronami w warstwie, która dopiero ma się zacząć uczyć.</p>`,
    { przyklad: {
      id: 'gasnie', etap: 'miara', nazwa: 'Ile wiadomości dociera na początek', rysunek: 'Słupki: wielkość nachylenia w kolejnych warstwach, skala logarytmiczna', naglowek: 'Pierwsza warstwa kontra ostatnia',
      pytanie: 'Sieć ma 10 warstw z sigmoidą. Jaka część wiadomości o błędzie dotrze do pierwszej?', odpowiedz: 'Mniej niż jedna milionowa. Pierwsza warstwa praktycznie stoi, choć to ona widzi dane.',
      stan: { L: 3, k: 'sig' }, suwaki: [['L', 'warstwy ukryte', 1, 20, 1]], przyciski: TRZY.map(k => ({ napis: AKT[k][0], klik: c => { c.s.k = k; }, wcisniety: c => c.s.k === k })),
      rysuj({ s, svg }) {
        const m = sygnal(s.k, s.L), W = N.rozmiar(svg, 320), L = 46, B = 282, G = 26, n = m.length, y = v => G + Math.min(16, -Math.log10(Math.max(v, 1e-16))) / 16 * (B - G), b = (W - L - 6) / n; let t = N.napis(2, 13, 'nachylenie, skala logarytmiczna', 'start', 'fill:var(--soft)');
        for (let e = 0; e <= 16; e += 4) t += N.linia(L, y(10 ** -e), W - 4, y(10 ** -e), 'var(--line)', 1) + N.napis(L - 6, y(10 ** -e) + 4, e ? '10' + sup(-e) : '1', 'end');
        svg.innerHTML = t + m.map((v, i) => `<rect x="${(L + i * b + b * .12).toFixed(1)}" y="${y(v).toFixed(1)}" width="${(b * .76).toFixed(1)}" height="${(B - y(v)).toFixed(1)}" rx="3" fill="${AKT[s.k][3]}"/>`).join('') + N.napis(L, 304, 'początek sieci', 'start', 'fill:var(--soft)') + N.napis(W - 4, 304, 'koniec', 'end', 'fill:var(--soft)');
      },
      rachunek: ({ s }) => `<table class="licz"><tr><th></th><th>dociera na początek</th></tr>${TRZY.map(k => { const m = sygnal(k, s.L); return `<tr><td>${AKT[k][0]}</td><td><b>${mala(m[0] / m[m.length - 1])}</b></td></tr>`; }).join('')}</table><p>1 znaczy: tyle samo co na końcu. Średnia z 5 losowań wag i 20 pingwinów. Wagi losujemy dla każdej funkcji tak, jak się to zaleca.</p>`,
      zadania: [
        { tresc: 'Sigmoida: znajdź głębokość, przy której dociera mniej niż jedna milionowa.', podpowiedz: 'Około dziesięciu warstw.', wniosek: 'To <b>zanikający gradient</b>. Przez niego głębokie sieci długo uchodziły za niemożliwe do nauczenia.', gotowe: ({ s }) => { const m = sygnal('sig', s.L); return s.k === 'sig' && m[0] / m[m.length - 1] < 1e-6; } },
        { tresc: 'Przy co najmniej 15 warstwach wybierz funkcję, przy której dociera ponad jedna setna.', podpowiedz: 'Dwie z trzech dałyby radę przy 15. Zacznij od ReLU.', wniosek: 'Przy ReLU mnożysz przez 1 albo przez 0, więc sama funkcja niczego nie ścisza.', gotowe: ({ s }) => { const m = sygnal(s.k, s.L); return s.L >= 15 && m[0] / m[m.length - 1] > .01; } }],
    } },
    `<h2>Wyścig na prawdziwych danych</h2><p>Trzy sieci różnią się tylko aktywacją. Każda ma rozróżnić dwa gatunki pingwinów po dziobie. To samo tempo, te same dane, zwykłe kroki.</p>`,
    { przyklad: {
      id: 'wyscig', etap: 'uczy', nazwa: 'Wyścig trzech aktywacji', rysunek: 'Błąd trzech sieci w czasie nauki', naglowek: 'Błąd w tej chwili',
      pytanie: 'Która wygra przy jednej warstwie, a która przy pięciu?', odpowiedz: 'Przy jednej wszystkie dojadą do mety, sigmoida trochę później. Przy pięciu sigmoida w ogóle nie rusza, a tangens i ReLU idą łeb w łeb.',
      stan: { L: 1, n: 0, los: 1 }, suwaki: [['L', 'warstwy ukryte, po 8 neuronów', 1, 6, 1]], poZmianie(c) { c.stop(); c.s.n = 0; },
      przyciski: [{ napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { c.s.n += 10; return c.s.n < 600; }, 60) }, { napis: 'Inny los', klik: c => { c.stop(); c.s.n = 0; c.s.los++; } }],
      rysuj({ s, svg }) { const r = wyscig(s); N.wykres(svg, { h: 330, x: [0, 600, 200], y: [0, 1, .25], xl: 'krok nauki', yl: 'błąd', rysuj: q => TRZY.map(k => `<path d="${r.h[k].map((p, i) => (i ? 'L' : 'M') + q.X(p[0]).toFixed(1) + ' ' + q.Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="${AKT[k][3]}" stroke-width="4" stroke-linejoin="round"/>` + N.kropka(q.X(s.n), q.Y(bl(s, k)), 6, AKT[k][3], obw)).join('') }); },
      rachunek: ({ s }) => `<p>Krok <b>${s.n}</b>, warstw ukrytych: ${s.L}.</p><table class="licz"><tr><th></th><th>błąd</th></tr>${TRZY.map(k => `<tr><td><span style="color:${AKT[k][3]}">●</span> ${AKT[k][0]}</td><td><b>${N.f(bl(s, k), 3)}</b></td></tr>`).join('')}</table><p>Błąd około 0,63 oznacza, że sieć niczego się nie nauczyła i każdemu ptakowi daje tę samą szansę.</p>`,
      zadania: [
        { tresc: 'Jedna warstwa: doprowadź wszystkie trzy sieci do błędu poniżej 0,12.', podpowiedz: 'Run i poczekaj do końca.', wniosek: 'W płytkiej sieci sigmoida wystarcza. Dlatego przez lata nikt nie widział problemu.', gotowe: ({ s }) => s.L === 1 && s.n > 0 && TRZY.every(k => bl(s, k) < .12) },
        { tresc: 'Znajdź głębokość, przy której po 300 krokach sigmoida ma błąd powyżej 0,5, a ReLU i tangens poniżej 0,15.', podpowiedz: 'Pięć warstw.', wniosek: 'Ta sama nauka, te same dane. Zdecydowało samo nachylenie aktywacji.', gotowe: ({ s }) => s.n >= 300 && bl(s, 'sig') > .5 && bl(s, 'relu') < .15 && bl(s, 'tanh') < .15 }],
    } },
    `<h2>Co zastąpiło co i dlaczego</h2>
<table><tr><th>kiedy</th><th>w środku sieci</th><th>dlaczego zmiana</th></tr>
<tr><td>1943–1969</td><td><b>próg</b></td><td>Prosty model neuronu: odpala albo nie. Nie ma jednak nachylenia, więc nie wiadomo, jak uczyć warstwy w środku.</td></tr>
<tr><td>lata 80.</td><td><b>sigmoida</b></td><td>Propagacja wsteczna potrzebuje nachylenia. Sigmoida to próg z wygładzonym schodkiem.</td></tr>
<tr><td>lata 90.</td><td><b>tangens h</b></td><td>Wyniki wokół zera i czterokrotnie większe nachylenie w środku. Uczy się szybciej, ale na końcach nadal się kładzie.</td></tr>
<tr><td>około 2010</td><td><b>ReLU</b></td><td>Nie kładzie się po dodatniej stronie i jest bardzo tania. Prace z lat 2010–2011 i zwycięstwo AlexNet w 2012 roku zrobiły z niej standard.</td></tr>
<tr><td>od 2013</td><td><b>Leaky ReLU</b> i podobne</td><td>Naprawiają martwe neurony małym przeciekiem.</td></tr>
<tr><td>od 2016</td><td><b>GELU, SwiGLU</b></td><td>Wygładzone kolano. Używają ich modele językowe, na przykład GPT-2 (GELU) i Llama (SwiGLU). Przewaga jest niewielka i znana głównie z pomiarów.</td></tr></table>
<p>Samo ReLU jest dużo starsze niż jego sława: w sieciach stosował je już Kunihiko Fukushima w 1969 roku (<a href="#historia">Historia i ludzie</a>).</p>
<h2>Stare nie zniknęły</h2><ul><li><b>Sigmoida</b> siedzi na końcu sieci, gdy odpowiedź ma być szansą tak albo nie (<a href="#rozdzial-procenty">rozdział 8</a>), oraz w bramkach, które decydują, ile przepuścić.</li><li><b>Tangens h</b> pracuje w sieciach z pamięcią, takich jak LSTM.</li><li><b>Próg</b> podejmuje ostateczną decyzję, gdy nauka jest już skończona.</li></ul>
<h2>Co wybrać</h2><ul><li>W środku sieci: zacznij od <b>ReLU</b>.</li><li>Na końcu, tak albo nie: <b>sigmoida</b>. Kilka możliwości: <a href="#rozdzial-wiele-odpowiedzi">softmax</a>. Zwykła liczba: nic.</li><li>Dużo martwych neuronów: Leaky ReLU albo mniejsze tempo.</li></ul>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „ReLU wygrało, bo lepiej naśladuje kształty”. Kształt da się złożyć z każdej z nich. ReLU wygrało, bo głębokie sieci z nim <b>łatwiej się uczą</b> i szybciej liczą. W naszym wyścigu tangens dotrzymuje mu kroku, bo wagi są dobrze wylosowane. Tego też trzeba było się dopiero nauczyć.</p></div>
<h2>To samo w Javie</h2><pre>double sigmoida(double z)    { return 1 / (1 + Math.exp(-z)); }
double relu(double z)        { return Math.max(0, z); }
// tangens jest w bibliotece: Math.tanh(z)

// nachylenia potrzebne w przebiegu wstecz
double dSigmoida(double z)   { double s = sigmoida(z); return s * (1 - s); }
double dTanh(double z)       { double t = Math.tanh(z); return 1 - t * t; }
double dRelu(double z)       { return z &gt; 0 ? 1 : 0; }</pre>
<h2>Źródła</h2><ul class="zrodla"><li>X. Glorot, A. Bordes, Y. Bengio, <a href="https://proceedings.mlr.press/v15/glorot11a.html">Deep Sparse Rectifier Neural Networks</a> (2011)</li><li>D. Hendrycks, K. Gimpel, <a href="https://arxiv.org/abs/1606.08415">Gaussian Error Linear Units (GELUs)</a> (2016)</li><li>N. Shazeer, <a href="https://arxiv.org/abs/2002.05202">GLU Variants Improve Transformer</a> (2020)</li></ul>`],
});
}

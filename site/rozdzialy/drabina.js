// Od problemu do sieci: jak budowa sieci wynika z problemu, szczebel po szczeblu.
{
const OB = 'stroke="var(--card)" stroke-width="2.5"', f = N.f, mx = N.mx;
// Sieć: warstwy { w: [[wagi neuronu]], b: [przesunięcia], g: czy kolano }. Wagi wpisane ręcznie, żeby każda miała sens.
const licz = (W, x) => { const A = [x]; W.forEach(q => A.push(q.w.map((w, j) => { const z = w.reduce((s, v, i) => s + v * A[A.length - 1][i], q.b[j]); return q.g ? mx(z) : z; }))); return A; };
const wewn = (x, l, p) => x >= l && x <= p, naj = o => o.reduce((b, v, i) => v > o[b] + 1e-9 ? i : b, 0);
const PUD = [[1, 0], [-1, 0], [0, 1], [0, -1]]; // cztery ścianki prostokąta
const MASZ = { w: [...PUD, ...PUD].map(q => q.map(v => -v)), b: [5, -12, 40, -70, 30, -42, 80, -100], g: true };
// we: [nazwa, jednostka, od, do, krok, start, podziałka]
const DR = [
  { n: 'Taksówka', we: [['droga', 'km', 0, 20, 1, 5, 5]], typ: 'zł', y: [0, 70, 10], W: [{ w: [[3]], b: [8] }], prawda: x => 3 * x[0] + 8, ne: [],
    problem: 'Ile zapłacę? 8 zł na start i 3 zł za kilometr.', cecha: 'Jedna liczba decyduje, a wykres jest prosty.', siec: 'Jedno wejście i jeden neuron. Waga to cena za kilometr, przesunięcie to opłata za start.',
    bez: ['przesunięcie', W => { W[0].b[0] = 0; }, 'Bez przesunięcia prosta musi przejść przez zero, więc każdy kurs jest o 8 zł za tani.'] },
  { n: 'Alarm w lodówce', we: [['temperatura', '°C', -5, 20, 1, 4, 5]], typ: 'tak', tak: 'alarm', nie: 'cisza', y: [-15, 15, 5], W: [{ w: [[1]], b: [-8] }], prawda: x => x[0] > 8, ne: [],
    problem: 'Czy włączyć alarm? Tak, gdy jest cieplej niż 8°C.', cecha: 'Odpowiedź to „tak” albo „nie”, a dzieli je jeden próg.', siec: 'Budowa ta sama co w taksówce. Zmienia się tylko odczyt: wynik powyżej zera znaczy „tak”.',
    bez: ['przesunięcie', W => { W[0].b[0] = 0; }, 'Bez przesunięcia próg stoi na zerze i alarm wyje w zdrowej lodówce.'] },
  { n: 'Parasol', we: [['chmury', '', 0, 10, 1, 8, 2], ['wilgotność', '', 0, 10, 1, 6, 2]], typ: 'tak', tak: 'bierz', nie: 'zostaw', W: [{ w: [[1, 1]], b: [-12] }], prawda: x => x[0] + x[1] > 12, ne: [],
    problem: 'Brać parasol? Tak, gdy chmury i wilgotność razem przekraczają 12 punktów.', cecha: 'Decydują dwie liczby naraz. Żadna sama nie wystarcza.', siec: 'Drugie wejście i druga waga. Neuron dalej jest jeden, bo granica na mapie to jedna prosta kreska.',
    bez: ['drugie wejście', W => { W[0] = { w: [[1, 0]], b: [-7] }; }, 'Sieć nie wie o wilgotności, więc kreska stoi pionowo. Próg 7 to najlepsze, co da się zrobić z samych chmur.'] },
  { n: 'Kurier', we: [['waga', 'kg', 0, 30, 1, 10, 5], ['odległość', 'km', 0, 500, 10, 300, 100], ['piętro', '', 0, 10, 1, 2, 2]], typ: 'zł', maks: 180, W: [{ w: [[2, .1, 3]], b: [10] }], prawda: x => 2 * x[0] + .1 * x[1] + 3 * x[2] + 10, ne: [],
    problem: 'Ile kosztuje dostawa? 10 zł, 2 zł za kilogram, 10 groszy za kilometr i 3 zł za piętro.', cecha: 'Trzy liczby, ale każda dokłada swoje niezależnie od pozostałych.', siec: 'Trzecie wejście i trzecia waga. Neuron wciąż jeden: samo zwiększanie liczby wejść nie wymaga więcej neuronów.',
    bez: ['odległość', W => { W[0] = { w: [[2, 0, 3]], b: [35] }; }, 'Bez odległości zostaje doliczyć wszystkim średnie 25 zł. Bliscy płacą za dużo, dalecy za mało.'] },
  { n: 'Parking bez limitu', we: [['postój', 'h', 0, 12, .5, 4, 2]], typ: 'zł', y: [-10, 50, 10], W: [{ w: [[1]], b: [-2], g: true }, { w: [[5]], b: [0] }], prawda: x => 5 * mx(x[0] - 2), ne: [['płatne h']],
    problem: 'Ile kosztuje postój? Dwie godziny gratis, potem 5 zł za godzinę.', cecha: 'Jedna liczba, ale wykres raz się załamuje: najpierw płasko, potem w górę.', siec: 'Pierwszy neuron między wejściem a wynikiem. Liczy płatne godziny, a neuron wyniku mnoży je przez 5. Wszystko, co stoi pomiędzy, to warstwa środkowa, zwana też ukrytą, bo jej wyniku nikt z zewnątrz nie ogląda. Samo wejście to liczba, a nie neuron.',
    bez: ['neuron ukryty', W => { W.splice(0, 2, { w: [[5]], b: [-10] }); }, 'Zostaje prosta, która nie umie się zgiąć. Od dwóch godzin liczy dobrze, ale wcześniej parking dopłacałby kierowcy, nawet 10 zł.'] },
  { n: 'Lodówka na leki', we: [['temperatura', '°C', -4, 16, .5, 5, 4]], typ: 'tak', tak: 'w normie', nie: 'źle', y: [-12, 4, 4], W: [{ w: [[-1], [1]], b: [2, -8], g: true }, { w: [[-1, -1]], b: [.1] }], prawda: x => wewn(x[0], 2, 8), ne: [['za zimno', 'za ciepło']],
    problem: 'Czy leki są bezpieczne? Tak, gdy jest od 2 do 8°C.', cecha: 'Jedna liczba, ale dwie granice. Źle jest i poniżej, i powyżej.', siec: 'Wejście jedno, za to dwa neurony z kolanem: każdy pilnuje jednej granicy. Neuron wyniku zbiera ich skargi.',
    bez: ['neuron „za zimno”', W => { W[1].w[0][0] = 0; }, 'Zamarznięte leki uchodzą za dobre, bo nikt nie pilnuje dolnej granicy.'] },
  { n: 'Kontrola paczek', we: [['deklarowana', 'kg', 0, 20, 1, 9, 5], ['zważona', 'kg', 0, 20, 1, 13, 5]], typ: 'tak', tak: 'zgodna', nie: 'sprawdź', W: [{ w: [[1, -1], [-1, 1]], b: [-1, -1], g: true }, { w: [[-1, -1]], b: [.1] }], prawda: x => Math.abs(x[0] - x[1]) <= 1, ne: [['za lekka', 'za ciężka']],
    problem: 'Czy waga paczki zgadza się z deklaracją, z dokładnością do 1 kg?', cecha: 'Liczy się różnica dwóch liczb, i to w obie strony. Na mapie wychodzi pas.', siec: 'Dwa neurony, a każdy patrzy na oba wejścia. Plus przy jednym i minus przy drugim to właśnie różnica.',
    bez: ['neuron „za ciężka”', W => { W[1].w[0][1] = 0; }, 'Zostaje jedna kreska z dwóch. Paczka zadeklarowana na 5 kg może ważyć 20 i nikt się nie odezwie.'] },
  { n: 'Wygodny pokój', we: [['temperatura', '°C', 14, 30, 1, 22, 4], ['wilgotność', '%', 10, 90, 5, 50, 20]], typ: 'tak', tak: 'wygodnie', nie: 'niewygodnie', W: [{ w: PUD.map(q => q.map(v => -v)), b: [20, -24, 40, -60], g: true }, { w: [[-1, -1, -1, -1]], b: [.1] }], prawda: x => wewn(x[0], 20, 24) && wewn(x[1], 40, 60), ne: [['za zimno', 'za ciepło', 'za sucho', 'za wilgotno']],
    problem: 'Czy w pokoju jest wygodnie? Tak przy 20–24°C i wilgotności 40–60%.', cecha: 'Dwie liczby, każda z dwiema granicami. Dobry obszar jest zamknięty ze wszystkich stron.', siec: 'Cztery warunki, więc cztery neurony w jednej warstwie środkowej. Każdy to jedna ścianka na mapie.',
    bez: ['neuron „za wilgotno”', W => { W[1].w[0][3] = 0; }, 'Pudełko nie ma pokrywki. Łazienka po prysznicu uchodzi za wygodną.'] },
  { n: 'Dwa tryby maszyny', we: [['obroty', '×100', 0, 50, 1, 8, 10], ['olej', '°C', 20, 120, 5, 55, 20]], typ: 'tak', tak: 'norma', nie: 'alarm', W: [MASZ, { w: [[-10, -10, -10, -10, 0, 0, 0, 0], [0, 0, 0, 0, -10, -10, -10, -10]], b: [1, 1], g: true }, { w: [[1, 1]], b: [-.5] }], prawda: x => wewn(x[0], 5, 12) && wewn(x[1], 40, 70) || wewn(x[0], 30, 42) && wewn(x[1], 80, 100), ne: [['', '', '', '', '', '', '', ''], ['jałowy', 'pełny']],
    problem: 'Czy maszyna pracuje normalnie? Tak na biegu jałowym (obroty 5–12, olej 40–70°C) albo na pełnej mocy (obroty 30–42, olej 80–100°C).', cecha: 'Reguła składa się z mniejszych reguł: (cztery warunki) ALBO (cztery inne warunki).', siec: 'Druga warstwa środkowa. Pierwsza sprawdza osiem granic, druga składa z nich dwa tryby, a wynik mówi „którykolwiek”.',
    bez: ['drugą warstwę', W => { W.splice(1, 2, { w: [Array(8).fill(-1)], b: [.1] }); }, 'Wszystkie osiem skarg wpada do jednego worka. Kto jest w jednym trybie, ten łamie warunki drugiego, więc alarm wyje zawsze.'] },
  { n: 'W co się ubrać', we: [['temperatura', '°C', -5, 35, 1, 16, 10], ['wiatr', 'km/h', 0, 60, 5, 10, 20]], typ: 'grupy', grupy: ['kurtka', 'bluza', 'koszulka'], podp: [[4, 15], [18, 15], [30, 15]], W: [{ w: [[0, 0], [1, -.2], [2, -.4]], b: [0, -10, -30] }], prawda: x => { const o = x[0] - .2 * x[1]; return o > 20 ? 2 : o > 10 ? 1 : 0; }, ne: [],
    problem: 'Kurtka, bluza czy koszulka? Każde 5 km/h wiatru odejmuje jeden stopień, a progi są przy 10 i 20 stopniach.', cecha: 'Odpowiedzi jest więcej niż dwie.', siec: 'Tyle neuronów wyniku, ile odpowiedzi. Każdy daje swoje punkty i wygrywa największy. Kurtka ma zawsze 0 punktów i wygrywa, gdy pozostałe są na minusie. Warstwy środkowej nie trzeba, bo granice są proste.',
    bez: ['wynik „koszulka”', W => { W[0].w.pop(); W[0].b.pop(); }, 'Sieć nie zna słowa „koszulka”, więc w upał każe założyć bluzę.'] },
];
const D1 = s => DR[s.sz - 1], kopia = W => W.map(q => ({ ...q, w: q.w.map(w => w.slice()), b: q.b.slice() })), WAGI = s => { const W = kopia(D1(s).W); if (s.bez) D1(s).bez[1](W); return W; };
const budowa = (d, W) => [d.we.length, ...W.map(q => q.b.length)].join(' – '), X = s => [s.x1, s.x2, s.x3].slice(0, D1(s).we.length);
const odp = (d, o) => d.typ === 'zł' ? o[0] : d.typ === 'tak' ? o[0] > 0 : naj(o), slowo = (d, y) => d.typ === 'zł' ? f(y) + ' zł' : d.typ === 'tak' ? (y ? d.tak : d.nie) : d.grupy[y];
// średnia pomyłka w zł albo procent złych odpowiedzi, na siatce całego zakresu
const pomylka = (d, W) => { const k = [0, 200, 50, 14][d.we.length]; let s = 0, n = 0; const idz = x => { if (x.length < d.we.length) { const q = d.we[x.length]; for (let i = 0; i < k; i++) idz([...x, q[2] + (q[3] - q[2]) * (i + .5) / k]); return; } const o = licz(W, x), y = odp(d, o[o.length - 1]), p = d.prawda(x); s += d.typ === 'zł' ? Math.abs(y - p) : y !== p ? 100 : 0; n++; }; idz([]); return s / n; };
const ustaw = s => { D1(s).we.forEach((q, i) => { s['x' + (i + 1)] = q[5]; }); s.bez = 0; };
const rysujSiec = (svg, d, W, x) => {
  const A = licz(W, x), o = A[A.length - 1], y = odp(d, o), g = d.typ === 'grupy', po = i => W[1] && W[1].w.every(w => !w[i]);
  const kol = [d.we.map((q, i) => ({ n: q[0], v: f(x[i]) + (q[1] && q[1] !== '×100' ? ' ' + q[1] : '') })), ...W.map((q, k) => q.b.map((_, j) => { const usun = !k && W.length > 1 && po(j); return { n: k < W.length - 1 ? (d.ne[k] || [])[j] || '' : g ? d.grupy[j] : '', v: usun ? '×' : f(A[k + 1][j], Math.abs(A[k + 1][j]) >= 10 ? 0 : 1), cicho: usun || k < W.length - 1 && !A[k + 1][j] }; })), [{ n: d.typ === 'zł' ? 'cena' : W.length > 2 ? 'wynik' : 'odpowiedź', v: slowo(d, y), wygrywa: true, kolor: d.typ === 'tak' && !y ? 'var(--neg)' : 'var(--yes)' }]];
  N.siec(svg, { kolumny: kol, wagi: [...W.map(q => q.w), [o.map((_, j) => !g || j === y ? 1 : 0)]], podpisy: W.length === 1 && W[0].b.length === 1 ? 1 : 0, odstep: W[0].b.length > 5 ? 46 : 72, szerWynik: W.length > 2 ? 66 : 92, max: Math.max(...W[0].w.flat().map(Math.abs)) });
};
// Rysunek problemu: wykres przy jednym wejściu, mapa przy dwóch. Z siecią W dochodzi jej odpowiedź i punkt czytelnika.
const obraz = (svg, d, W, x, bez) => {
  const wyn = (...v) => { const a = licz(W, v); return a[a.length - 1]; }, [p, q2] = d.we; svg._odwroc = null;
  if (d.we.length === 1) return N.wykres(svg, { h: W ? 320 : 270, x: [p[2], p[3], p[6]], y: d.y, xl: `${p[0]}, ${p[1]}`, yl: d.typ === 'zł' ? 'zł' : W ? 'suma w neuronie wyniku' : '', rysuj: q => {
    let t = '', od = null; if (d.typ === 'tak') for (let i = 0; i <= 200; i++) { const v = p[2] + (p[3] - p[2]) * i / 200, tak = d.prawda([v]); if (tak && od === null) od = v; if (od !== null && (!tak || i === 200)) { const k = tak ? v : v - (p[3] - p[2]) / 200; t += `<rect x="${q.X(od).toFixed(1)}" y="${q.Y(d.y[1]).toFixed(1)}" width="${(q.X(k) - q.X(od)).toFixed(1)}" height="${(q.Y(d.y[0]) - q.Y(d.y[1])).toFixed(1)}" fill="var(--yes)" fill-opacity=".22"/>` + N.napis((q.X(od) + q.X(k)) / 2, q.Y(d.y[1]) + 18, d.tak, 'middle', 'fill:var(--yes);font-weight:600'); od = null; } }
    return t + (d.typ === 'zł' && (bez || !W) ? q.krzywa(v => d.prawda([v]), 'var(--ink)', W ? 2 : 4, W ? N.kreski : '') : '') + (W ? q.krzywa(v => wyn(v)[0], 'var(--hot)', 4.5) + N.kropka(q.X(x[0]), q.Y(wyn(x[0])[0]), 8, 'var(--ink)', OB) : '');
  } });
  N.mapa(svg, { h: W ? 340 : 290, x: [p[2], p[3], p[6]], y: [q2[2], q2[3], q2[6]], xl: p[0], yl: q2[0], tlo: (a, b) => { const v = [a, b, d.we[2] ? x ? x[2] : d.we[2][5] : 0], y = W ? odp(d, wyn(...v)) : d.prawda(v); return d.typ === 'zł' ? [3, y / d.maks] : d.typ === 'tak' ? [y ? 0 : 1, y ? .5 : .22] : [[4, 2, 1][y], .42]; },
    rysuj: q => (bez && d.typ === 'tak' ? q.kontur((a, b) => d.prawda([a, b]) ? 1 : -1, 'var(--ink)', 2) : '') + (W && d.typ === 'tak' ? q.kontur((a, b) => wyn(a, b)[0], 'var(--hot)', 3.5) : '') + (d.podp || []).map((t, i) => !bez || i < 2 ? N.napis(q.X(t[0]), q.Y(t[1]), d.grupy[i], 'middle', 'font-weight:600;font-size:14px') : '').join('') + (W ? N.kropka(q.X(x[0]), q.Y(x[1]), 8, 'var(--ink)', OB) : '') });
};
// Miniatury do galerii: ten sam problem i ta sama budowa, bez liczb
const miniProblem = d => {
  const [p, q] = d.we, X = v => 4 + (v - p[2]) / (p[3] - p[2]) * 152, os = '<path d="M4 4V96H156" fill="none" stroke="var(--soft)" stroke-width="1.5"/>'; let t = '';
  if (!q && d.typ === 'zł') t = `<path d="${Array.from({ length: 49 }, (_, i) => p[2] + (p[3] - p[2]) * i / 48).map((v, i) => (i ? 'L' : 'M') + X(v).toFixed(1) + ' ' + (96 - d.prawda([v]) / d.y[1] * 90).toFixed(1)).join('')}" fill="none" stroke="var(--hot)" stroke-width="4"/>`;
  else { const kol = y => d.typ === 'zł' ? ['var(--hot)', Math.min(.85, y / d.maks)] : d.typ === 'tak' ? y ? ['var(--yes)', .75] : ['var(--neg)', .16] : [[N.KOL[4], N.KOL[2], N.KOL[1]][y], .6], nx = 76, ny = q ? 46 : 1, w = 152 / nx, h = 92 / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx;) { const y = k => kol(d.prawda([p[2] + (p[3] - p[2]) * (k + .5) / nx, q ? q[3] - (q[3] - q[2]) * (j + .5) / ny : 0, d.we[2] ? d.we[2][5] : 0])), c = y(i); let k = i + 1; while (k < nx && y(k).join() === c.join()) k++; t += `<rect x="${(4 + i * w).toFixed(1)}" y="${(4 + j * h).toFixed(1)}" width="${((k - i) * w).toFixed(1)}" height="${(h + .2).toFixed(1)}" fill="${c[0]}" fill-opacity="${c[1].toFixed(2)}"/>`; i = k; } }
  return `<svg viewBox="0 0 160 100" role="img" aria-label="Rysunek problemu: ${d.n}">${t}${os}</svg>`;
};
const miniSiec = d => {
  const il = [d.we.length, ...d.W.map(q => q.b.length)], X = k => 14 + k * 132 / (il.length - 1), Y = (k, i) => 50 + (i - (il[k] - 1) / 2) * Math.min(30, 92 / il[k]), r = Math.max(...il) > 5 ? 5 : 8; let l = '', t = '';
  d.W.forEach((q, k) => q.w.forEach((w, j) => w.forEach((v, i) => { if (v) l += N.linia(X(k), Y(k, i), X(k + 1), Y(k + 1, j), v < 0 ? 'var(--neg)' : 'var(--knee)', 1.8); })));
  il.forEach((n, k) => { for (let i = 0; i < n; i++) t += k ? N.kropka(X(k), Y(k, i), r, k === il.length - 1 ? 'var(--hot)' : 'var(--knee)') : `<rect x="${X(k) - 8}" y="${Y(k, i) - 8}" width="16" height="16" rx="3" fill="var(--card)" stroke="var(--soft)" stroke-width="2"/>`; });
  return `<svg viewBox="0 0 160 100" role="img" aria-label="Budowa sieci: ${budowa(d, d.W)}">${l}${t}</svg>`;
};
// rachunek neuron po neuronie, z nazwami wejść zamiast x
const wzory = (d, W, x) => {
  const A = licz(W, x), suma = (w, b, n) => { const t = w.map((v, i) => [v, n[i]]).filter(q => q[0]); let o = t.map((q, i) => (i ? (q[0] < 0 ? ' − ' : ' + ') : q[0] < 0 ? '−' : '') + (Math.abs(q[0]) === 1 ? '' : f(Math.abs(q[0])) + ' · ') + q[1]).join(''); if (!o) o = '0'; if (b > 0 && t.length && t.every(q => q[0] < 0)) return f(b) + ' − ' + o.slice(1); return o + (b ? N.pm(b) : ''); }, we = x.map(v => N.p(v)), L = [];
  if (W.length === 2 && W[0].b.length <= 4) W[0].b.forEach((b, j) => { if (W[1].w[0][j]) L.push(`„${d.ne[0][j]}”: max(0; ${suma(W[0].w[j], b, we)}) = <b>${f(A[1][j])}</b>`); });
  if (W.length === 3) d.ne[1].forEach((n, j) => { const sk = A[1].slice(j * 4, j * 4 + 4).reduce((a, b) => a + b); L.push(`„${n}”: cztery warunki, skargi razem ${f(sk)}, max(0; 1 − 10 · ${f(sk)}) = <b>${f(A[2][j])}</b>`); });
  const o = W.length - 1; W[o].b.forEach((b, j) => { L.push(`${d.typ === 'grupy' ? `„${d.grupy[j]}”` : 'wynik'}: ${W[o].w[j].length > 4 ? `${f(b)} − suma ośmiu skarg` : suma(W[o].w[j], b, A[o].map(v => N.p(+v.toFixed(2))))} = <b>${f(A[o + 1][j])}</b>`); });
  return L.map(t => `<p>${t}</p>`).join('');
};
const S1 = { przyklad: {
  id: 'drabina', etap: 'praca', nazwa: 'Drabina problemów', rysunek: 'Wykres albo mapa problemu z odpowiedzią sieci', naglowek: 'Co problem mówi o budowie',
  pytanie: 'Dziesięć problemów, od taksówki do ubrania. Zanim przejdziesz wyżej, zgadnij: co trzeba dołożyć do sieci?', odpowiedz: 'Nowa liczba, od której coś zależy, to nowe wejście. Nowa granica albo załamanie to nowy neuron. Reguła złożona z reguł to nowa warstwa. Nowa możliwa odpowiedź to nowe wyjście.',
  stan: { sz: 1, x1: 5, x2: 6, x3: 2, bez: 0, widzial: [1] },
  suwaki: [['sz', 'szczebel drabiny', 1, DR.length, 1], ...[0, 1, 2].map(i => ['x' + (i + 1), s => { const q = D1(s).we[i]; return q ? q[0] + (q[1] ? ', ' + q[1] : '') : ''; }, s => D1(s).we[i]?.[2] ?? 0, s => D1(s).we[i]?.[3] ?? 1, s => D1(s).we[i]?.[4] ?? 1, s => i < D1(s).we.length])],
  poZmianie(c, k) { if (k === 'sz') ustaw(c.s); },
  przyciski: [{ napis: 'Szczebel wyżej', klik: c => { c.s.sz++; ustaw(c.s); }, widac: s => s.sz < DR.length }, { napis: c => (c.s.bez ? 'Oddaj ' : 'Zabierz ') + D1(c.s).bez[0], klik: c => { c.s.bez = 1 - c.s.bez; }, wcisniety: c => c.s.bez }],
  dotyk(c, x, y) { const w = D1(c.s).we; [x, y].forEach((v, i) => { c.s['x' + (i + 1)] = Math.round(v / w[i][4]) * w[i][4]; }); },
  obrazy: [['siec', 'Sieć, która to rozwiązuje', 'Schemat sieci z wagami i liczbami', 'caly']],
  rysuj({ s, svg, o }) {
    const d = D1(s), W = WAGI(s), x = X(s); obraz(svg, d, W, x, s.bez);
    rysujSiec(o.siec, d, W, x);
  },
  rachunek({ s }) {
    if (!s.widzial.includes(s.sz)) s.widzial.push(s.sz);
    const d = D1(s), W = WAGI(s), x = X(s), a = licz(W, x), y = odp(d, a[a.length - 1]), pr = d.prawda(x), e = pomylka(d, W), ile = W.reduce((t, q) => t + q.b.length * (q.w[0].length + 1), 0);
    return `<p class="duzy">${s.sz}. ${d.n}</p><p>${d.problem}</p><p><b>W problemie:</b> ${d.cecha}</p><p><b>W sieci:</b> ${d.siec}</p><p class="f">Budowa: ${budowa(d, W)}</p>${wzory(d, W, x)}<p>Wag i przesunięć: ${ile}. ${d.typ === 'tak' ? 'Powyżej zera znaczy „tak”. ' : ''}Sieć mówi: <b>${slowo(d, y)}</b>${y === pr || Math.abs(y - pr) < 1e-9 ? ', i ma rację.' : `, a powinno być <b>${slowo(d, pr)}</b>.`}</p>${s.bez ? `<p><b>Zabrane: ${d.bez[0]}.</b> ${d.bez[2]} ${d.typ === 'zł' ? `Średnia pomyłka: <b>${f(e)} zł</b>.` : `Źle ocenia <b>${f(e, 0)}%</b> całego zakresu.`}</p>` : ''}`;
  },
  zadania: [
    { tresc: 'Wejdź na sam szczyt, szczebel po szczeblu.', podpowiedz: 'Przycisk „Szczebel wyżej”, dziewięć razy.', wniosek: 'Od jednego neuronu do dwóch warstw, a każda zmiana miała powód w treści zadania.', gotowe: ({ s }) => s.widzial.length === DR.length },
    { tresc: 'Kontrola paczek: zabierz neuron i znajdź paczkę, którą sieć przepuszcza niesłusznie.', podpowiedz: 'Szczebel 7. Paczka ma ważyć dużo więcej, niż zadeklarowano.', wniosek: 'Jeden neuron to jedna granica. Pas ma dwie, więc jeden nie wystarczy przy żadnych wagach.', gotowe: ({ s }) => s.sz === 7 && s.bez && s.x2 - s.x1 > 1 },
    { tresc: 'Dwa tryby maszyny: ustaw pełną moc tak, żeby odezwał się neuron „pełny”.', podpowiedz: 'Szczebel 9. Obroty 30–42 i olej 80–100.', wniosek: 'Neuron w drugiej warstwie nie widzi obrotów ani temperatury. Widzi tylko, które warunki są spełnione.', gotowe: ({ s }) => s.sz === 9 && !s.bez && wewn(s.x1, 30, 42) && wewn(s.x2, 80, 100) }],
} };

// --- S.2: ile załamań, tyle neuronów ---
const KRZ = {
  taxi: { n: 'Taksówka', opis: '8 zł na start i 3 zł za kilometr.', xl: 'km', y: [0, 80, 20], f: x => 8 + 3 * x, j: 'zł', min: 1 },
  park: { n: 'Parking', opis: '2 godziny gratis, potem 5 zł za godzinę, najwyżej 40 zł.', xl: 'godziny', y: [0, 60, 20], f: x => Math.min(40, 5 * mx(x - 2)), j: 'zł', min: 2 },
  sklep: { n: 'Klienci w sklepie', opis: 'Do 8 pusto, do 12 przybywa, do 16 ubywa, do 18 znów przybywa, a do 22 sklep pustoszeje.', xl: 'godzina', y: [0, 100, 25], f: x => x < 8 ? 0 : x < 12 ? 15 * (x - 8) : x < 16 ? 60 - 10 * (x - 12) : x < 18 ? 20 + 30 * (x - 16) : x < 22 ? 80 - 20 * (x - 18) : 0, j: 'osób', min: 5 },
  doba: { n: 'Temperatura w dobie', opis: 'Gładka fala, najzimniej o 3, najcieplej o 15. Załamań nie ma wcale, jest ciągłe skręcanie.', xl: 'godzina', y: [0, 30, 10], f: x => 15 - 9 * Math.cos((x - 3) / 12 * Math.PI), j: '°C', min: 0 },
};
// Najlepsza łamana o n neuronach: węzły leżą na krzywej, co pół jednostki, szukamy najmniejszego błędu. Płaski początek nie kosztuje neuronu.
const PAM = {}, G = 48;
const lamana = (k, n) => PAM[k + n] ??= (() => {
  const F = Array.from({ length: G + 1 }, (_, i) => KRZ[k].f(i / 2)), kosz = Array.from({ length: G + 1 }, (_, i) => Array.from({ length: G + 1 }, (_, j) => { let s = 0; for (let m = i + 1; m < j; m++) s += Math.abs(F[i] + (F[j] - F[i]) * (m - i) / (j - i) - F[m]); return s; }));
  let T = Array(G + 1).fill(1e9), sk = []; T[0] = 0; for (let i = 1; i <= G && Math.abs(F[i] - F[0]) < 1e-9; i++) T[i] = 0;
  const st = T.slice(); for (let q = 0; q < n; q++) { const U = Array(G + 1).fill(1e9), z = []; for (let j = 1; j <= G; j++) for (let i = 0; i < j; i++) if (T[i] + kosz[i][j] < U[j] - 1e-9) { U[j] = T[i] + kosz[i][j]; z[j] = i; } T = U; sk.push(z); }
  const w = [G]; let j = G; for (let q = n - 1; q >= 0; q--) { j = sk[q][j]; w.unshift(j); }
  if (n && st[j] === 0 && j) w.unshift(0);
  let po = 0; const ne = []; for (let i = 0; i + 1 < w.length; i++) { const a = (F[w[i + 1]] - F[w[i]]) / ((w[i + 1] - w[i]) / 2); if (Math.abs(a - po) > 1e-6) ne.push([w[i] / 2, a - po]); po = a; }
  const g = x => ne.reduce((s, q) => s + q[1] * mx(x - q[0]), F[0]); return { ne, g, b: F[0], blad: F.reduce((s, v, i) => s + Math.abs(v - g(i / 2)), 0) / (G + 1) };
})();
const S2 = { przyklad: {
  id: 'zalamania', etap: 'plan', nazwa: 'Policz załamania', rysunek: 'Krzywa problemu i łamana złożona z kolan',
  pytanie: 'Jedno wejście, a odpowiedzią jest liczba. Ile neuronów zamówisz, patrząc tylko na wykres?', odpowiedz: 'Tyle, ile razy zmienia się nachylenie. Start pod górę też się liczy, bo przed zerem było płasko. Gładka fala nie ma dobrej liczby: im więcej neuronów, tym bliżej.',
  stan: { k: 'taxi', n: 1, mam: [] }, suwaki: [['n', 'neurony w środku', 1, 8, 1]],
  przyciski: Object.keys(KRZ).map(k => ({ napis: KRZ[k].n, klik: c => { c.s.k = k; c.s.n = 1; }, wcisniety: c => c.s.k === k })),
  rysuj({ s, svg }) { const K = KRZ[s.k], L = lamana(s.k, s.n); N.wykres(svg, { h: 330, x: [0, 24, 4], y: K.y, xl: K.xl, yl: K.j, rysuj: q => L.ne.map(e => N.linia(q.X(e[0]), q.Y(K.y[0]), q.X(e[0]), q.Y(K.y[1]), 'var(--knee)', 1.5, N.kreski)).join('') + q.krzywa(K.f, 'var(--ink)', 7, 'stroke-opacity=".28"') + q.krzywa(L.g, 'var(--hot)', 3.5) + L.ne.map(e => N.kropka(q.X(e[0]), q.Y(L.g(e[0])), 6, 'var(--knee)', OB)).join('') }); },
  rachunek({ s }) { const K = KRZ[s.k], L = lamana(s.k, s.n), ok = L.blad < .01; if (ok && s.n === K.min && !s.mam.includes(s.k)) s.mam.push(s.k); return `<p>${K.opis}</p><p class="duzy">Średnia pomyłka: ${f(L.blad)} ${K.j}</p><p>Szara gruba linia to problem, różowa to sieć, a fioletowe kropki to kolana.</p><table class="licz"><tr><th>neuron</th><th>zaczyna przy</th><th>zmienia nachylenie o</th></tr>${L.ne.map((e, i) => `<tr><td>${i + 1}</td><td>${f(e[0])}</td><td>${e[1] > 0 ? '+' : ''}${f(e[1])}</td></tr>`).join('')}</table><p>Przesunięcie wyniku: ${f(L.b)}.${ok && L.ne.length < s.n ? ` Pracuje ${L.ne.length} z ${s.n}, reszta jest zbędna.` : ''}</p>`; },
  zadania: [
    { tresc: 'Parking: znajdź najmniejszą sieć bez pomyłki.', podpowiedz: 'Gdzie cena rusza i gdzie staje?', wniosek: 'Dwa. Jedno kolano włącza cenę po 2 godzinach, drugie wyłącza ją przy 40 zł.', gotowe: ({ s }) => s.mam.includes('park') },
    { tresc: 'Klienci w sklepie: najpierw policz załamania, potem ustaw suwak.', podpowiedz: 'Godziny 8, 12, 16, 18 i 22.', wniosek: 'Pięć zmian nachylenia, pięć neuronów. Jedno wejście może potrzebować wielu neuronów.', gotowe: ({ s }) => s.mam.includes('sklep') },
    { tresc: 'Temperatura w dobie: zejdź z pomyłką poniżej 0,3°C.', podpowiedz: 'Dokładaj neurony i patrz, jak pomyłka maleje.', wniosek: 'Tu nie ma liczby właściwej, jest wystarczająca. To, ile pomyłki wolno, też jest częścią problemu.', gotowe: ({ s }) => s.k === 'doba' && lamana('doba', s.n).blad < .3 }],
} };

// --- S.3: pomiar na prawdziwej nauce ---
const POM = [['Parasol', 2, 0, 'jedna kreska'], ['Leki', 5, 1, 'dwie granice'], ['Pokój', 7, 2, 'cztery ścianki'], ['Maszyna', 8, 3, 'dwa pudełka']], ROZ = [1, 2, 3, 4, 6, 8, 12], KOLANO = [mx, z => z > 0 ? 1 : 0, 2];
// tyle samo „tak” i „nie”, żeby zgadywanie dawało 50%; wejścia przeskalowane do −1,5..1,5
const probki = (d, n, z) => { const r = N.los(z), O = [[], []]; while (O[0].length < n / 2 || O[1].length < n / 2) { const u = d.we.map(() => r() * 3 - 1.5), y = d.prawda(d.we.map((q, i) => q[2] + (q[3] - q[2]) * (u[i] + 1.5) / 3)) ? 1 : 0; if (O[y].length < n / 2) O[y].push([u[0], u[1] || 0, y]); } return [...O[0], ...O[1]]; };
const jednaNauka = (p, h, z) => { const d = DR[p[1]], D = probki(d, 200, 5), T = probki(d, 600, 9), net = N.mlp([2, h, 1], KOLANO, z), tr = Q => Q.filter(q => (net.przod(q) > 0 ? 1 : 0) === q[2]).length / Q.length * 100; for (let i = 0; i < 260; i++) net.krok(D, .05, true); return [net.strata(D), tr(T)]; };
const PROB = 4;
const S3 = { przyklad: {
  id: 'ile-naprawde', etap: 'uczy', nazwa: 'Czy nauka się z tym zgadza?', rysunek: 'Trafność na nowych danych zależnie od liczby neuronów', naglowek: 'Zmierzone na żywo',
  pytanie: 'Dotąd wagi wpisywał człowiek. Czy sieć, która uczy się sama z przykładów, też potrzebuje tylu neuronów, ile granic ma problem?', odpowiedz: 'Kierunek się zgadza: im więcej granic, tym więcej neuronów trzeba. Dokładna liczba bywa inna. Nauka czasem oszczędza, bo trzy ukośne kreski prawie zastąpią cztery ścianki, a czasem potrzebuje zapasu, bo neuron po losowym starcie trafia w złe miejsce.',
  stan: { k: 0, i: 0, wyn: {} }, suwaki: [], obrazy: [['problem', 'Problem, którego sieć się teraz uczy', 'Prawdziwa reguła na wykresie albo mapie', 'caly']],
  przyciski: [...POM.map((p, k) => ({ napis: p[0], klik: c => { c.stop(); c.s.k = k; c.s.i = 0; }, wcisniety: c => c.s.k === k })), { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => { const s = c.s; if (!c.biegnie && s.wyn[s.k]?.length === ROZ.length) { delete s.wyn[s.k]; s.i = 0; } if (!c.biegnie) s.i = (s.wyn[s.k]?.length || 0) * PROB; let t = []; c.biegnij(() => { const h = ROZ[Math.floor(s.i / PROB)]; t.push(jednaNauka(POM[s.k], h, 11 + s.i * 7)); s.i++; if (s.i % PROB === 0) { (s.wyn[s.k] ??= []).push(t.sort((a, b) => a[0] - b[0])[0][1]); t = []; } return s.i < ROZ.length * PROB; }, 20); } }],
  rysuj({ s, svg, o }) { obraz(o.problem, DR[POM[s.k][1]]); N.wykres(svg, { h: 330, x: [0, 12, 2], y: [50, 100, 10], xl: 'neurony w warstwie środkowej', yl: 'trafność na nowych danych, %', rysuj: q => POM.map((p, k) => { const w = s.wyn[k] || [], kol = N.KOL[k]; return w.length ? `<path d="${w.map((v, i) => (i ? 'L' : 'M') + q.X(ROZ[i]).toFixed(1) + ' ' + q.Y(v).toFixed(1)).join('')}" fill="none" stroke="${kol}" stroke-width="${k === s.k ? 4 : 2}" stroke-opacity="${k === s.k ? 1 : .55}"/>` + w.map((v, i) => N.znak(k, q.X(ROZ[i]), q.Y(v), k === s.k ? 6 : 4)).join('') : ''; }).join('') }); },
  rachunek({ s }) { const w = s.wyn[s.k] || [], p = POM[s.k], pelne = w.length === ROZ.length, naj = Math.max(...w), pr = ROZ[w.findIndex(v => v >= naj - 2)]; return `<p><b>${p[0]}: ${p[3]}.</b> Dla każdej liczby neuronów sieć uczy się od zera ${PROB} razy z innymi wagami startowymi. Zostaje próba z najmniejszym błędem na nauce, a punkt na wykresie to jej wynik na 600 nowych przykładach.</p>${w.length ? `<table class="licz"><tr><th>neurony</th>${POM.map(q => `<th>${q[0]}</th>`).join('')}</tr>${ROZ.map((h, i) => `<tr><td>${h}</td>${POM.map((_, k) => `<td>${s.wyn[k]?.[i] === undefined ? '' : f(s.wyn[k][i], 0) + '%'}</td>`).join('')}</tr>`).join('')}</table>` : '<p>Naciśnij Run.</p>'}${pelne ? `<p class="duzy">${pr < ROZ[ROZ.length - 1] ? `Od ${pr} ${pr === 1 ? 'neuronu' : 'neuronów'} więcej prawie nic nie daje.` : `Zyskuje do końca: najlepiej wypada ${pr} neuronów, największa sprawdzana sieć.`}</p>` : ''}<p>Zgadywanie dałoby 50%, bo „tak” i „nie” jest po równo.</p>`; },
  zadania: [
    { tresc: 'Zmierz Parasol i Leki. Porównaj wynik dla jednego neuronu.', podpowiedz: 'Wybierz problem i naciśnij Run, potem drugi.', wniosek: 'Jedna kreska: jeden neuron wystarcza. Dwie granice: z jednym neuronem sieć ugrzęzła, z dwoma ruszyła.', gotowe: ({ s }) => [0, 1].every(k => s.wyn[k]?.length === ROZ.length) },
    { tresc: 'Zmierz Pokój i Maszynę. Który potrzebuje więcej?', podpowiedz: 'Policz ścianki: cztery i osiem.', wniosek: 'Pokój jest gotowy przy kilku neuronach, a maszyna zyskuje jeszcze przy dwunastu. Więcej granic to większa sieć, choć dokładna liczba zależy od nauki, a nie tylko od rysunku.', gotowe: ({ s }) => [2, 3].every(k => s.wyn[k]?.length === ROZ.length) }],
} };

// --- S.4: dobierz budowę sam ---
const QUIZ = [
  ['Rachunek za prąd', 'Abonament 15 zł i złotówka za każdą kilowatogodzinę. Ile zapłacę?', [1, 0, 0, 1], 'Jedna liczba, prosta zależność, jedna kwota.', { we: [['zużycie', 'kWh', 0, 200, 1, 0, 50]], typ: 'zł', y: [0, 250, 50], prawda: x => 15 + x[0] }],
  ['Kwalifikacja ogórków', 'Do słoika idą ogórki o długości od 8 do 12 cm. Pasuje czy nie?', [1, 2, 0, 1], 'Jedna liczba, ale dwie granice: za krótki i za długi.', { we: [['długość', 'cm', 0, 20, 1, 0, 4]], typ: 'tak', tak: 'pasuje', y: [0, 1, 1], prawda: x => wewn(x[0], 8, 12) }],
  ['Ubezpieczenie roweru', 'Składka to stała kwota plus dopłaty za wartość roweru, za jego wiek i za to, czy stoi w dużym mieście. Ile wyniesie?', [3, 0, 0, 1], 'Trzy liczby (miasto to 0 albo 1), a każda dokłada swoje osobno. Jeden neuron wyniku.', { we: [['wartość w tys. zł', '', 0, 10, 1, 0, 2], ['wiek w latach', '', 0, 10, 1, 0, 2], ['miasto', '', 0, 1, 1, 1, 1]], typ: 'zł', maks: 700, prawda: x => 50 + 40 * x[0] + 10 * x[1] + 60 * x[2] }],
  ['Parking przy dworcu', 'Pierwsza godzina gratis, potem 4 zł za godzinę, a od szóstej godziny kwota już nie rośnie. Ile zapłacę?', [1, 2, 0, 1], 'Nachylenie zmienia się dwa razy: cena rusza i cena staje.', { we: [['godziny', 'h', 0, 12, 1, 0, 2]], typ: 'zł', y: [0, 30, 10], prawda: x => Math.min(20, 4 * mx(x[0] - 1)) }],
  ['List czy paczka', 'List ma od 14 do 24 cm długości i od 9 do 12 cm szerokości. Czy to list?', [2, 4, 0, 1], 'Dwie liczby po dwie granice, czyli cztery ścianki.', { we: [['długość w cm', '', 0, 40, 1, 0, 10], ['szerokość w cm', '', 0, 20, 1, 0, 5]], typ: 'tak', prawda: x => wewn(x[0], 14, 24) && wewn(x[1], 9, 12) }],
  ['Dwa termometry', 'Dwa czujniki mierzą to samo. Czy pokazują to samo z dokładnością do 1 stopnia?', [2, 2, 0, 1], 'Różnica może być za duża w jedną albo w drugą stronę. Dwa neurony, każdy patrzy na oba wejścia.', { we: [['termometr A', '', 0, 20, 1, 0, 5], ['termometr B', '', 0, 20, 1, 0, 5]], typ: 'tak', prawda: x => Math.abs(x[0] - x[1]) <= 1 }],
  ['Rozmiar koszulki', 'Ze wzrostu i wagi wybierz S, M albo L. Granice rozmiarów na mapie to równoległe proste kreski.', [2, 0, 0, 3], 'Trzy odpowiedzi to trzy wyjścia. Granice są proste, więc środek zostaje pusty.', { we: [['wzrost w cm', '', 150, 200, 1, 0, 10], ['waga w kg', '', 45, 105, 1, 0, 15]], typ: 'grupy', grupy: ['S', 'M', 'L'], podp: [[157, 55], [175, 73], [192, 92]], prawda: x => { const v = x[0] + x[1]; return v > 268 ? 2 : v > 232 ? 1 : 0; } }],
  ['Dwie strefy lądowania', 'Dron może wylądować na jednym z dwóch prostokątnych placów. Na wejściu są jego współrzędne x i y. Wolno czy nie?', [2, 8, 2, 1], 'Osiem ścianek w pierwszej warstwie, dwa place w drugiej, a wynik mówi „którykolwiek”.', { we: [['x', '', 0, 100, 1, 0, 20], ['y', '', 0, 100, 1, 0, 20]], typ: 'tak', prawda: x => wewn(x[0], 10, 35) && wewn(x[1], 55, 85) || wewn(x[0], 60, 90) && wewn(x[1], 15, 40) }],
];
const POLA = [['we', 'wejść', 'Od ilu liczb to zależy?'], ['h1', 'neuronów w pierwszej warstwie środkowej', 'Ile jest granic albo załamań?'], ['h2', 'neuronów w drugiej warstwie środkowej', 'Czy reguła składa się z mniejszych reguł połączonych słowem „albo”?'], ['wy', 'wyjść', 'Ile jest możliwych odpowiedzi do wyboru? Kwota oraz „tak albo nie” to jedno wyjście.']];
const S4 = { przyklad: {
  id: 'dobierz-siec', etap: 'quiz', nazwa: 'Teraz Ty projektujesz', obrazy: [['problem', 'Jak wygląda ten problem', 'Prawdziwa reguła na wykresie albo mapie', 'caly']], rysunek: 'Schemat sieci o wybranej budowie', naglowek: 'Problem do rozwiązania',
  pytanie: 'Osiem nowych problemów. Przeczytaj, zadaj sobie cztery pytania i ustaw najmniejszą sieć, która wystarczy.', odpowiedz: 'Pytania są zawsze te same: od ilu liczb to zależy, ile jest granic albo załamań, czy reguła składa się z reguł i ile jest odpowiedzi. „Najmniejsza” znaczy tu: po jednym neuronie na granicę, jak na drabinie.',
  stan: { k: 0, we: 1, h1: 0, h2: 0, wy: 1, spr: 0, ok: [] }, suwaki: [['we', 'wejścia', 1, 4, 1], ['h1', 'pierwsza warstwa środkowa', 0, 8, 1], ['h2', 'druga warstwa środkowa', 0, 3, 1, s => s.h1 > 0], ['wy', 'wyjścia', 1, 4, 1]],
  poZmianie(c, k) { c.s.spr = 0; if (k === 'h1' && !c.s.h1) c.s.h2 = 0; },
  przyciski: [{ napis: 'Sprawdź', klik: c => { const s = c.s; s.spr = 1; if (POLA.every((p, i) => s[p[0]] === QUIZ[s.k][2][i]) && !s.ok.includes(s.k)) s.ok.push(s.k); } }, { napis: 'Następny problem', klik: c => { Object.assign(c.s, { k: (c.s.k + 1) % QUIZ.length, we: 1, h1: 0, h2: 0, wy: 1, spr: 0 }); } }],
  rysuj({ s, svg, o }) { if (s.spr) { obraz(o.problem, QUIZ[s.k][4]); } else { o.problem._odwroc = null; const W = N.rozmiar(o.problem, 60); o.problem.innerHTML = N.napis(W / 2, 34, 'Rysunek pojawi się po „Sprawdź”.', 'middle', 'fill:var(--soft);font-size:15px'); } const il = [s.we, ...(s.h1 ? [s.h1] : []), ...(s.h2 ? [s.h2] : []), s.wy]; N.siec(svg, { h: 330, kolumny: il.map((n, k) => Array.from({ length: n }, (_, i) => ({ n: !k ? 'wejście ' + (i + 1) : k === il.length - 1 ? 'wynik' + (n > 1 ? ' ' + (i + 1) : '') : '', kolor: 'var(--hot)' }))), wagi: il.slice(1).map((n, k) => Array.from({ length: n }, () => Array(il[k]).fill(1))), max: 4 }); },
  rachunek({ s }) { const q = QUIZ[s.k], zle = POLA.findIndex((p, i) => s[p[0]] !== q[2][i]), il = [s.we, s.h1, s.h2, s.wy].filter((v, i) => v || i === 0 || i === 3); return `<p class="duzy">${s.k + 1}. ${q[0]}</p><p>${q[1]}</p><p class="f">Twoja budowa: ${il.join(' – ')}</p>${!s.spr ? '<p>Ustaw suwaki i naciśnij „Sprawdź”.</p>' : zle < 0 ? `<p><b>Dobrze.</b> ${q[3]}</p>` : `<p><b>Jeszcze nie.</b> ${s[POLA[zle][0]] > q[2][zle] ? 'Za dużo' : 'Za mało'} ${POLA[zle][1]}. ${POLA[zle][2]} Rysunek problemu pomoże Ci policzyć.</p>`}<p>Rozwiązane: ${s.ok.length} z ${QUIZ.length}.</p>`; },
  zadania: [
    { tresc: 'Dobierz budowę do trzech problemów.', podpowiedz: 'Zacznij od wejść, potem policz granice.', wniosek: 'Wejścia i wyjścia widać wprost w treści. Trudniejszy jest środek.', gotowe: ({ s }) => s.ok.length >= 3 },
    { tresc: 'Rozwiąż wszystkie osiem.', podpowiedz: 'Przy strefach lądowania przypomnij sobie szczebel 9 na drabinie.', wniosek: 'Umiesz przełożyć opis słowny na budowę sieci. Od tego zaczyna się każdy projekt.', gotowe: ({ s }) => s.ok.length === QUIZ.length }],
} };

Ksiazka.dodatek('drabina', {
  nazwa: 'Od problemu do sieci', nr: 'S',
  wstep: 'Skąd wiadomo, ile sieć ma mieć wejść, neuronów i warstw? Z problemu. Idziemy od jednego neuronu w górę i za każdym razem dokładamy tylko to, czego problem wymaga.',
  tresc: [
    `<h2>Cztery pytania do każdego problemu</h2><table><tr><th>pytanie o problem</th><th>część sieci</th></tr><tr><td>Od ilu liczb zależy odpowiedź?</td><td><b>wejścia</b></td></tr><tr><td>Ile jest granic albo załamań?</td><td><b>neurony</b> w warstwie środkowej</td></tr><tr><td>Czy reguła składa się z mniejszych reguł?</td><td><b>kolejna warstwa</b></td></tr><tr><td>Ile jest odpowiedzi do wyboru?</td><td><b>wyjścia</b></td></tr></table><p>Na drabinie wagi są wpisane ręcznie, żebyś widział, po co jest każdy neuron. Na każdym szczeblu możesz zabrać nowy element i zobaczyć, co się psuje. Reguły i liczby są wymyślone.</p>`,
    S1,
    `<h2>Wszystkie przypadki obok siebie</h2><p>Po lewej problem, po prawej sieć. Niebieskie pole znaczy „tak”, fioletowa kreska to waga dodatnia, a pomarańczowa ujemna. Licz granice po lewej i neurony po prawej.</p></div><div class="galeria">${DR.map((d, i) => `<figure><figcaption><b>${i + 1}. ${d.n}</b><span>${['jedna liczba', 'pytanie „tak czy nie”', 'druga liczba', 'trzecia liczba', 'jedno załamanie', 'druga granica', 'granica z dwóch liczb', 'zamknięty obszar', 'reguła z reguł', 'trzy odpowiedzi'][i]}</span></figcaption><div>${miniProblem(d)}${miniSiec(d)}</div><p>${budowa(d, d.W)}</p></figure>`).join('')}</div><div class="tekst"><p>Zapis 2 – 4 – 1 czytamy: dwa wejścia, cztery neurony w środku, jeden neuron wyniku.</p><div class="pomylka"><b>Częsta pomyłka</b><p>„Więcej danych wejściowych to trudniejszy problem”. Kurier ma trzy wejścia i jeden neuron, a klienci w sklepie jedno wejście i pięć neuronów. O środku sieci decyduje kształt zależności, a nie liczba wejść.</p></div><p>Skąd wiadomo, że kolano pilnuje jednej granicy, mówi <a href="#rozdzial-kolano">rozdział 4</a>, a jak z granic powstaje obszar, pokazują <a href="#figury">Figury z prostych</a>.</p><h2>Gdy odpowiedzią jest liczba</h2><p>Przy pytaniu „tak czy nie” liczyliśmy granice. Przy pytaniu „ile” liczymy załamania wykresu.</p>`,
    S2,
    `<h2>Od wag wpisanych do wyuczonych</h2><p>W prawdziwym projekcie reguły nie znasz, masz tylko przykłady. Sprawdźmy, czy liczenie granic nadal coś przewiduje.</p>`,
    S3,
    `<p>Maszyna ma tu tylko jedną warstwę środkową, a przy większej liczbie neuronów i tak radzi sobie coraz lepiej. Druga warstwa nie jest więc jedyną drogą. Daje jednak budowę, w której „tryb jałowy” ma swój własny neuron. O tym, co dają warstwy, jest <a href="#rozdzial-warstwy">rozdział 9</a>.</p><h2>Twoja kolej</h2>`,
    S4,
    `<h2>Gdzie liczenie się kończy</h2><p>Przy zdjęciu kota nikt nie policzy granic. Wejścia i wyjścia dalej wynikają wprost z problemu, ale środek dobiera się próbami:</p><ul><li>Zacznij od najmniejszej sieci, która ma sens, i zmierz ją na walidacji.</li><li>Jeśli nie radzi sobie nawet z danymi do nauki, dołóż neuronów albo warstwę.</li><li>Jeśli na nauce jest dobrze, a na walidacji źle, zmniejsz sieć albo dołóż danych.</li></ul><p>Cały ten cykl opisuje <a href="#rozdzial-nowe-dane">rozdział 10</a>, a własną sieć dowolnych rozmiarów zbudujesz w dodatku „Warsztat sieci”.</p><table><tr><th>problem</th><th>wejścia</th><th>wyjścia</th></tr><tr><td>Cyfra na obrazku 28 × 28</td><td>784, po jednym na piksel</td><td>10, po jednym na cyfrę</td></tr><tr><td>Spam czy nie</td><td>tyle, ile słów liczysz</td><td>1</td></tr><tr><td>Następne słowo w zdaniu</td><td>liczby opisujące poprzednie słowa</td><td>tyle, ile słów zna model</td></tr></table>`,
  ],
  zabierasz: '<p>Problem opisany słowami ma już w sobie szkic sieci: liczby na wejściu, granice w środku, reguły w kolejnych warstwach, odpowiedzi na końcu. Resztę ustala nauka i sprawdzian.</p>',
});
if (typeof window !== 'undefined') window.Drabina = { DR, licz, odp, pomylka, lamana, KRZ, POM, ROZ, PROB, jednaNauka };
}

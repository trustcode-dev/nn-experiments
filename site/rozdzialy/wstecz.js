// Propagacja wsteczna w sieci z wieloma neuronami i warstwami, obok zapisu macierzowego.
{
const obw = 'stroke="var(--card)" stroke-width="2"', CEL = 12, DWR = v => `font-weight:600;${v || ''}`;
// W.1
const ZEW = { kw: ['u²', u => u * u, u => 2 * u, '2u'], kol: ['max(0; u)', N.mx, u => u > 0 ? 1 : 0, '1 albo 0'], es: ['S(u)', N.esy, u => N.esy(u) * (1 - N.esy(u)), 'S · (1 − S)'] };
const F1 = { przyklad: {
  id: 'zlozenie', etap: 'miara', nazwa: 'Funkcja w funkcji', rysunek: 'Wykres złożenia ze styczną w wybranym punkcie', naglowek: 'Dwa przełożenia i ich iloczyn',
  pytanie: 'Wewnętrzna funkcja potraja zmianę, zewnętrzna mnoży ją przez cztery. Ile razy mocniej ruszy się wynik?', odpowiedz: 'Dwanaście razy, bo 3 · 4 = 12. Przełożenia się mnoży, a nie dodaje. To cała reguła łańcuchowa.',
  stan: { x: 1, a: 1, b: 1, f: 'kw' }, suwaki: [['x', 'x: wejście', -3, 3, .1], ['a', 'a: waga wewnątrz', -3, 3, .1], ['b', 'b: przesunięcie', -3, 3, .1]],
  przyciski: Object.keys(ZEW).map(k => ({ napis: ZEW[k][0], klik: c => { c.s.f = k; }, wcisniety: c => c.s.f === k })),
  rysuj({ s, svg }) { const f = ZEW[s.f], y = x => f[1](s.a * x + s.b), n = f[2](s.a * s.x + s.b) * s.a, g = { kw: [0, 16, 4], kol: [0, 12, 3], es: [0, 1, .25] }[s.f]; N.wykres(svg, { h: 330, x: [-3, 3, 1], y: g, xl: 'x', yl: 'wynik', rysuj: q => q.krzywa(y, 'var(--hot)', 4) + q.krzywa(x => y(s.x) + n * (x - s.x), 'var(--knee)', 2.5, N.kreski) + N.kropka(q.X(s.x), q.Y(y(s.x)), 9, 'var(--ink)', obw) }); },
  rachunek({ s }) { const f = ZEW[s.f], u = s.a * s.x + s.b, zw = f[2](u), h = .001, t = (f[1](s.a * (s.x + h) + s.b) - f[1](u)) / h; return `<p>Najpierw środek: u = ${N.f(s.a)} · ${N.p(s.x)}${N.pm(s.b)} = <b>${N.f(u)}</b><br>Potem zewnętrzna: ${f[0]} = <b>${N.f(f[1](u), 3)}</b></p><table class="licz"><tr><th>przełożenie</th><th>nachylenie</th></tr><tr><td>x → u, czyli waga a</td><td>${N.f(s.a)}</td></tr><tr><td>u → wynik, czyli ${f[3]}</td><td>${N.f(zw, 3)}</td></tr></table><p class="f">${N.p(+zw.toFixed(3))} · ${N.p(s.a)} = ${N.f(zw * s.a, 3)}</p><p>Sprawdzenie trąceniem x o 0,001: <b>${N.f(t, 3)}</b></p>`; },
  zadania: [
    { tresc: 'Przy u² ustaw nachylenie całości na 12.', podpowiedz: 'Potrzebujesz 2u · a = 12. Spróbuj a = 2 i u = 3.', wniosek: 'Dwa niezależne przełożenia, jeden iloczyn. Nachylenie zewnętrzne liczysz w punkcie u, a nie x.', gotowe: ({ s }) => s.f === 'kw' && Math.abs(2 * (s.a * s.x + s.b) * s.a - 12) < .3 },
    { tresc: 'Przy kolanie zrób nachylenie całości równe 0, choć waga a nie jest zerem.', podpowiedz: 'Niech u będzie ujemne.', wniosek: 'Jedno zero w łańcuchu zeruje całość. To martwy neuron.', gotowe: ({ s }) => s.f === 'kol' && s.a !== 0 && s.a * s.x + s.b < 0 }],
} };
// sieć 2 → 3 → 2 → 1: kilometry i światła → minuty dostawy
const W0 = () => ({ W1: [[1, .5], [.5, -1], [-.5, 1]], b1: [0, 1, 0], W2: [[1, -1, .5], [.5, 1, 1]], b2: [0, -1], W3: [[1, 2]], b3: [0] });
const mv = (W, x, b) => W.map((w, j) => w.reduce((s, v, i) => s + v * x[i], b ? b[j] : 0)), tT = W => W[0].map((_, i) => W.map(w => w[i])), zewn = (d, a) => d.map(v => a.map(u => v * u)), znak = z => z.map(v => v > 0 ? 1 : 0);
const licz = (w, x) => { const z1 = mv(w.W1, x, w.b1), a1 = z1.map(N.mx), z2 = mv(w.W2, a1, w.b2), a2 = z2.map(N.mx), y = mv(w.W3, a2, w.b3)[0], L = (y - CEL) ** 2, d3 = [2 * (y - CEL)], e2 = mv(tT(w.W3), d3), d2 = e2.map((v, i) => z2[i] > 0 ? v : 0), e1 = mv(tT(w.W2), d2), d1 = e1.map((v, i) => z1[i] > 0 ? v : 0); return { x, z1, a1, z2, a2, y, L, d3, e2, d2, e1, d1, G3: zewn(d3, a2), G2: zewn(d2, a1), G1: zewn(d1, x) }; };
const zKrokiem = (w, c, t) => ({ W1: w.W1.map((r, j) => r.map((v, i) => v - t * c.G1[j][i])), b1: w.b1.map((v, j) => v - t * c.d1[j]), W2: w.W2.map((r, j) => r.map((v, i) => v - t * c.G2[j][i])), b2: w.b2.map((v, j) => v - t * c.d2[j]), W3: w.W3.map((r, j) => r.map((v, i) => v - t * c.G3[j][i])), b3: w.b3.map((v, j) => v - t * c.d3[j]) });
const kol = v => v.map(q => [q]), Fm = v => N.f(v, Math.abs(v) >= 10 ? 1 : 2);
// rząd macierzy i znaków między nimi: ['op', '·'] albo [podpis, macierz, wiersz do wyróżnienia, kolumna, kolor]
const macierze = (svg, L) => {
  const M = L.filter(q => q[0] !== 'op'), kom = M.reduce((s, q) => s + q[1][0].length, 0), ops = L.length - M.length, w0 = svg.clientWidth || 320, zn = 20, s = Math.min(62, (w0 - ops * zn - M.length * 8) / kom), h = 34, Hm = Math.max(...M.map(q => q[1].length)) * h, W = N.rozmiar(svg, Hm + 62), sr = 30 + Hm / 2; let x = (W - kom * s - ops * zn - M.length * 8) / 2, t = '';
  L.forEach(q => {
    if (q[0] === 'op') { t += N.napis(x + zn / 2, sr + 6, q[1], 'middle', 'font-size:18px;font-weight:600'); x += zn; return; }
    const [n, A, r, k, kolor = 'var(--knee)'] = q, wys = A.length * h, y = sr - wys / 2, sz = A[0].length * s; x += 4;
    A.forEach((R, j) => R.forEach((v, i) => { const on = (r === undefined || r === j) && (k === undefined || k === i) && (r !== undefined || k !== undefined); t += `<rect x="${(x + i * s + 1).toFixed(1)}" y="${(y + j * h + 1).toFixed(1)}" width="${(s - 2).toFixed(1)}" height="${h - 2}" rx="5" fill="${on ? kolor : 'var(--pole)'}"/>` + N.napis(x + i * s + s / 2, y + j * h + 22, Fm(v), 'middle', `font-size:${s < 40 ? 12 : 14}px;font-weight:600;${on ? 'fill:var(--inv)' : ''}`); }));
    t += `<path d="M${x + 3} ${y - 3}H${x - 2}V${y + wys + 3}H${x + 3}M${x + sz - 3} ${y - 3}H${x + sz + 2}V${y + wys + 3}H${x + sz - 3}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>` + N.napis(x + sz / 2, sr + Hm / 2 + 24, n, 'middle', 'font-weight:600;fill:var(--soft)'); x += sz + 4;
  }); svg.innerHTML = t;
};
const suma = (r, x, b) => r.map((v, i) => `${N.p(+v.toFixed(3))} · ${N.p(+x[i].toFixed(3))}`).join(' + ') + (b === undefined ? '' : N.pm(+b.toFixed(3)));
// etapy jednego kroku nauki; każdy: tytuł, ile wierszy wyniku, macierze, rachunek wiersza, co przez co, co wyszło, co z tego wynika
const ET = [
  ['W przód: sumy pierwszej warstwy', 3, (c, w, r) => [['W₁', w.W1, r], ['op', '·'], ['x', kol(c.x), undefined, 0], ['op', '+'], ['b₁', kol(w.b1), r], ['op', '='], ['z₁', kol(c.z1), r, 0, 'var(--hot)']], (c, w, r) => `z = ${suma(w.W1[r], c.x, w.b1[r])} = ${N.f(c.z1[r])}`,
    'Wiersz tabeli wag (jeden neuron) razy kolumna wejść: kilometry i światła.', 'Suma każdego z trzech neuronów, jeszcze przed zgięciem.', c => `Dodatnia suma znaczy, że neuron się odezwie. Teraz odezwą się: ${c.z1.map((v, i) => v > 0 ? i + 1 : 0).filter(Boolean).join(', ') || 'żaden'}.`],
  ['W przód: kolano pierwszej warstwy', 3, (c, w, r) => [['z₁', kol(c.z1), r], ['op', '→'], ['a₁', kol(c.a1), r, 0, 'var(--hot)']], (c, w, r) => `a = max(0; ${N.f(c.z1[r])}) = ${N.f(c.a1[r])}`, 'Nic przez nic. Każda liczba osobno przechodzi przez max(0; z).', 'Odpowiedzi pierwszej warstwy. Dla drugiej warstwy to są wejścia.', c => c.a1.some(v => !v) ? 'Zero oznacza milczenie. Zapamiętaj ten neuron, bo w drodze powrotnej nie dostanie żadnej poprawki.' : 'Wszystkie neurony pracują, więc wszystkie dostaną poprawki.'],
  ['W przód: sumy drugiej warstwy', 2, (c, w, r) => [['W₂', w.W2, r], ['op', '·'], ['a₁', kol(c.a1), undefined, 0], ['op', '+'], ['b₂', kol(w.b2), r], ['op', '='], ['z₂', kol(c.z2), r, 0, 'var(--hot)']], (c, w, r) => `z = ${suma(w.W2[r], c.a1, w.b2[r])} = ${N.f(c.z2[r])}`, 'To samo działanie, tylko zamiast wejść stoją odpowiedzi pierwszej warstwy.', 'Sumy dwóch neuronów drugiej warstwy.', () => 'Neuron w tej warstwie nie widzi kilometrów ani świateł. Widzi tylko to, co powiedzieli poprzednicy.'],
  ['W przód: kolano drugiej warstwy', 2, (c, w, r) => [['z₂', kol(c.z2), r], ['op', '→'], ['a₂', kol(c.a2), r, 0, 'var(--hot)']], (c, w, r) => `a = max(0; ${N.f(c.z2[r])}) = ${N.f(c.a2[r])}`, 'Znów każda liczba osobno.', 'Odpowiedzi drugiej warstwy.', () => 'Gdyby nie te zgięcia, trzy tabele dałoby się pomnożyć w jedną i cała sieć byłaby zwykłą prostą.'],
  ['W przód: wynik', 1, (c, w) => [['W₃', w.W3, 0], ['op', '·'], ['a₂', kol(c.a2), undefined, 0], ['op', '+'], ['b₃', kol(w.b3), 0], ['op', '='], ['ŷ', [[c.y]], 0, 0, 'var(--hot)']], (c, w) => `ŷ = ${suma(w.W3[0], c.a2, w.b3[0])} = ${N.f(c.y)}`, 'Ostatni wiersz wag razy odpowiedzi drugiej warstwy.', 'Przewidywany czas dostawy w minutach.', c => `Sieć mówi ${N.f(c.y)}, a naprawdę było ${CEL}.`],
  ['Błąd i pierwszy sygnał', 1, c => [['ŷ', [[c.y]], 0], ['op', '−'], ['cel', [[CEL]], 0], ['op', '→'], ['δ₃', [c.d3], 0, 0, 'var(--neg)']], c => `δ₃ = 2 · (${N.f(c.y)} − ${CEL}) = ${N.f(c.d3[0])}`, 'Różnica razy 2, czyli nachylenie kwadratu.', c => `Błąd to ${N.f(c.L, 3)}. Sygnał δ₃ mówi, jak błąd reaguje na sumę ostatniego neuronu.`, c => Math.abs(c.d3[0]) < 1e-9 ? 'Zero: trafione, nie ma czego poprawiać.' : c.d3[0] < 0 ? 'Minus: wynik jest za mały, trzeba go podnieść.' : 'Plus: wynik jest za duży, trzeba go obniżyć.'],
  ['Wstecz: nachylenia wag W₃', 1, c => [['δ₃', [c.d3], 0], ['op', '·'], ['a₂ᵀ', [c.a2], 0], ['op', '='], ['G₃', c.G3, 0, undefined, 'var(--neg)']], c => c.a2.map(v => `${N.p(+c.d3[0].toFixed(3))} · ${N.f(v)} = ${N.f(c.d3[0] * v)}`).join('<br>'), 'Sygnał neuronu, do którego waga prowadzi, razy liczba, która przez wagę przeszła.', 'Tabela G₃ ma ten sam kształt co W₃: jedno nachylenie na jedną wagę.', () => 'Większa odpowiedź z przodu to większa poprawka. Kto głośniej mówił, ten bardziej odpowiada za wynik.'],
  ['Wstecz: sygnał dla drugiej warstwy', 2, (c, w, r) => [['W₃ᵀ', tT(w.W3), r], ['op', '·'], ['δ₃', [c.d3], undefined, 0], ['op', '⊙'], ['z₂ > 0', kol(znak(c.z2)), r], ['op', '='], ['δ₂', kol(c.d2), r, 0, 'var(--neg)']], (c, w, r) => `δ = ${N.p(+w.W3[0][r].toFixed(3))} · ${N.p(+c.d3[0].toFixed(3))} · ${c.z2[r] > 0 ? 1 : 0} = ${N.f(c.d2[r])}`, 'Te same wagi co w przód, tylko tabela jest obrócona: wiersze stały się kolumnami (znak ᵀ). Potem razy 1 albo 0 z kolana.', 'Jak błąd reaguje na sumę każdego neuronu drugiej warstwy.', () => 'Sygnał wraca tymi samymi połączeniami. Mocne połączenie niesie dużą część winy, słabe małą.'],
  ['Wstecz: nachylenia wag W₂', 2, (c, w, r) => [['δ₂', kol(c.d2), r], ['op', '·'], ['a₁ᵀ', [c.a1], 0], ['op', '='], ['G₂', c.G2, r, undefined, 'var(--neg)']], (c, w, r) => c.a1.map(v => `${N.p(+c.d2[r].toFixed(3))} · ${N.f(v)} = ${N.f(c.d2[r] * v)}`).join('<br>'), 'Kolumna sygnałów razy wiersz odpowiedzi poprzedniej warstwy. Każdy z każdym.', 'Sześć nachyleń dla sześciu wag.', c => c.a1.some(v => !v) ? 'Kolumna zer należy do neuronu, który milczał. Przez jego wagi nic nie przeszło, więc nie ma czego poprawiać.' : 'Każda waga dostała swoje nachylenie.'],
  ['Wstecz: sygnał dla pierwszej warstwy', 3, (c, w, r) => [['W₂ᵀ', tT(w.W2), r], ['op', '·'], ['δ₂', kol(c.d2), undefined, 0], ['op', '⊙'], ['z₁ > 0', kol(znak(c.z1)), r], ['op', '='], ['δ₁', kol(c.d1), r, 0, 'var(--neg)']], (c, w, r) => `(${suma(tT(w.W2)[r], c.d2)}) · ${c.z1[r] > 0 ? 1 : 0} = ${N.f(c.d1[r])}`, 'Obrócona tabela W₂ razy sygnały drugiej warstwy.', 'Jak błąd reaguje na sumę każdego neuronu pierwszej warstwy.', () => 'Neuron wpływa na wynik dwiema drogami, więc jego sygnał to suma z obu. Mnożenie macierzy robi to dodawanie samo.'],
  ['Wstecz: nachylenia wag W₁', 3, (c, w, r) => [['δ₁', kol(c.d1), r], ['op', '·'], ['xᵀ', [c.x], 0], ['op', '='], ['G₁', c.G1, r, undefined, 'var(--neg)']], (c, w, r) => c.x.map(v => `${N.p(+c.d1[r].toFixed(3))} · ${N.f(v)} = ${N.f(c.d1[r] * v)}`).join('<br>'), 'Sygnały pierwszej warstwy razy prawdziwe wejścia.', 'Nachylenia wag, które widzą kilometry i światła.', c => c.z1.some(v => v <= 0) ? 'Wiersz zer to neuron, który milczał. W tym kroku się nie uczy.' : 'Cała pierwsza warstwa dostanie poprawki.'],
  ['Krok: wszystkie wagi naraz', 3, (c, w, r, s, n) => [['W₁', w.W1, r], ['op', '−'], ['tempo · G₁', c.G1.map(q => q.map(v => v * s.tempo)), r, undefined, 'var(--neg)'], ['op', '='], ['nowe W₁', n.W1, r, undefined, 'var(--hot)']], (c, w, r, s, n) => w.W1[r].map((v, i) => `${N.f(v, 3)} − ${N.f(s.tempo, 4)} · ${N.p(+c.G1[r][i].toFixed(2))} = ${N.f(n.W1[r][i], 3)}`).join('<br>'), 'Tempo razy nachylenia, odjęte od wag. Tak samo dla W₂, W₃ i przesunięć.', (c, w, s, n) => { const L = licz(n, c.x).L; return `Nowe wagi. Błąd zmienia się z ${N.f(c.L, 3)} na ${N.f(L, 3)}${L > c.L ? ', czyli rośnie. Tempo jest za duże' : ''}.`; }, () => 'Jeden przebieg w przód i jeden wstecz poprawiły wszystkie 20 liczb. Teraz wszystko zaczyna się od nowa.'],
];
const kontekst = s => { const c = licz(s.w, [s.x1, s.x2]), e = ET[s.e], r = Math.min(s.r, e[1]) - 1, n = zKrokiem(s.w, c, s.tempo); return { c, e, r, n }; };
const dalej = s => { if (s.e === ET.length - 1) { s.w = kontekst(s).n; s.n++; s.e = 0; } else s.e++; if (!s.byly.includes(s.e)) s.byly.push(s.e); };
const F2 = { przyklad: {
  id: 'cala-siec', etap: 'uczy', nazwa: 'Cała sieć i macierze, krok po kroku', rysunek: 'Sieć o warstwach 2, 3, 2, 1 z liczbami i sygnałami błędu', naglowek: 'Co się właśnie dzieje',
  pytanie: 'Sieć ma 20 wag i przesunięć. Ile razy trzeba ją przeliczyć, żeby poznać nachylenie każdej z nich?', odpowiedz: 'Raz w przód i raz wstecz. Trącanie po kolei wymagałoby 21 przebiegów w przód. Przy miliardzie wag byłby ich miliard, dlatego nikt tak nie robi.',
  stan: { e: 0, r: 1, x1: 2, x2: 3, tempo: .0005, w: W0(), n: 0, byly: [0] },
  suwaki: [['r', 'który neuron, czyli wiersz tabeli', 1, 3, 1, s => ET[s.e][1] > 1], ['x1', 'kilometry', 0, 6, .5], ['x2', 'światła po drodze', 0, 6, 1], ['tempo', 'tempo nauki', .0001, .004, .0001]],
  przyciski: [{ napis: 'Wróć', klik: ({ s }) => { if (s.e) s.e--; } }, { napis: 'Dalej', klik: ({ s }) => dalej(s) }, { napis: 'Cały krok nauki', klik: ({ s }) => { do dalej(s); while (s.e !== ET.length - 1); } }],
  obrazy: [['mac', 'To samo w macierzach', 'Działanie na macierzach w bieżącym etapie', 'caly']],
  rysuj({ s, svg, o }) {
    const { c, e, r, n } = kontekst(s), k = s.e, wst = k > 5, akt = k < 2 ? 0 : k < 4 ? 1 : k < 5 ? 2 : k < 6 ? -1 : k < 8 ? 2 : k < 10 ? 1 : k < 11 ? 0 : 9, sk = (W, i) => W.map(q => q.map(v => akt === 9 || akt === i ? v : v * .1)), zn = (v, od) => k < od ? '?' : v, d = (v, od) => wst && k >= od ? 'δ ' + N.f(v, 1) : undefined;
    N.siec(svg, { h: 300, max: 2, kolumny: [[{ n: 'km', v: c.x[0] }, { n: 'światła', v: c.x[1] }], c.a1.map((v, i) => ({ v: zn(k === 0 ? c.z1[i] : v, 0), n: d(c.d1[i], 9) || 'neuron ' + (i + 1), cicho: c.z1[i] <= 0 })), c.a2.map((v, i) => ({ v: zn(k === 2 ? c.z2[i] : v, 2), n: d(c.d2[i], 7) || 'neuron ' + (i + 1), cicho: k > 2 && c.z2[i] <= 0 })), [{ n: 'cel ' + CEL, v: zn(c.y, 4), wygrywa: Math.abs(c.y - CEL) < .1 && k > 3 }]], wagi: [sk(s.w.W1, 0), sk(s.w.W2, 1), sk(s.w.W3, 2)], szerWynik: 74 });
    macierze(o.mac, e[2](c, s.w, r, s, n));
  },
  rachunek({ s }) { const { c, e, r, n } = kontekst(s), t = (q, ...a) => typeof q === 'function' ? q(...a) : q; return `<p>Etap ${s.e + 1} z ${ET.length}. Zrobione kroki nauki: ${s.n}.</p><p class="duzy">${e[0]}</p><p><b>Co przez co:</b> ${e[4]}</p><p class="f" style="font-size:16px">${e[3](c, s.w, r, s, n)}</p><p><b>Co wyszło:</b> ${t(e[5], c, s.w, s, n)}</p><p><b>Co z tego wynika:</b> ${t(e[6], c)}</p>`; },
  zadania: [
    { tresc: 'Przejdź wszystkie 12 etapów jednego kroku.', podpowiedz: 'Naciskaj „Dalej”. Suwakiem wybierasz neuron, którego rachunek widzisz.', wniosek: 'Pięć etapów w przód, błąd, pięć wstecz i krok. Więcej w nauce sieci nie ma.', gotowe: ({ s }) => s.byly.length === ET.length },
    { tresc: 'Na etapie 11 wybierz neuron, którego wiersz w G₁ to same zera.', podpowiedz: 'Ten, który milczał w etapie 2.', wniosek: 'Milczał, więc nie miał wpływu na wynik. Nie ma wpływu, nie ma poprawki.', gotowe: ({ s }) => { const { c, r } = kontekst(s); return s.e === 10 && c.z1[r] <= 0; } },
    { tresc: 'Zejdź z błędem poniżej 0,05.', podpowiedz: '„Cały krok nauki” kilka razy. Tempo możesz trochę zwiększyć.', wniosek: 'Sieć sama rozdzieliła poprawki między trzy tabele.', gotowe: ({ s }) => s.n > 0 && licz(s.w, [s.x1, s.x2]).L < .05 }],
} };
// W.3: drogi jednej wagi pierwszej warstwy
const F3 = { przyklad: (() => {
  const wagi = s => { const w = W0(); w.W3 = [[s.v1, 2]]; return w; }, dr = s => { const w = wagi(s), c = licz(w, [2, 3]), j = s.j - 1, i = s.i - 1; return { w, c, i, j, D: [0, 1].map(k => ({ k, cz: [c.d3[0], w.W3[0][k], c.z2[k] > 0 ? 1 : 0, w.W2[k][j], c.z1[j] > 0 ? 1 : 0, c.x[i]] })).map(q => ({ ...q, v: q.cz.reduce((a, b) => a * b, 1) })) }; };
  return {
    id: 'drogi', etap: 'miara', nazwa: 'Wszystkie drogi jednej wagi', rysunek: 'Sieć z wyróżnionymi drogami od wybranej wagi do wyniku', naglowek: 'Droga po drodze',
    pytanie: 'Waga z początku sieci wpływa na wynik dwiema drogami. Mnożyć ich nachylenia czy dodać?', odpowiedz: 'Wzdłuż drogi mnożyć, a gotowe drogi dodać. Mnożenie macierzy robi jedno i drugie naraz.',
    stan: { i: 1, j: 1, v1: 1 }, suwaki: [['i', 'od wejścia: 1 kilometry, 2 światła', 1, 2, 1], ['j', 'do neuronu', 1, 3, 1], ['v1', 'waga górnej drogi na końcu', -2, 2, .1]],
    rysuj({ s, svg }) { const { w, c, i, j } = dr(s), b = .05, m = (v, ok) => ok ? v : v * b; N.siec(svg, { h: 300, max: 2, kolumny: [[{ n: 'km', v: 2, cicho: i !== 0 }, { n: 'światła', v: 3, cicho: i !== 1 }], c.a1.map((v, q) => ({ v, n: 'neuron ' + (q + 1), cicho: c.z1[q] <= 0 })), c.a2.map((v, q) => ({ v, n: q ? 'dolna' : 'górna', cicho: c.z2[q] <= 0 })), [{ n: 'cel ' + CEL, v: c.y }]], wagi: [w.W1.map((r, q) => r.map((v, p) => m(v, q === j && p === i))), w.W2.map(r => r.map((v, p) => m(v, p === j))), w.W3], szerWynik: 74 }); },
    rachunek({ s }) { const { w, c, i, j, D } = dr(s), h = 1e-4, w2 = wagi(s); w2.W1[j][i] += h; const t = (licz(w2, [2, 3]).L - c.L) / h; return `<p>Waga z ${['kilometrów', 'świateł'][i]} do neuronu ${j + 1}.</p>${D.map(q => `<p><b>Droga ${q.k ? 'dolna' : 'górna'}:</b><br>${q.cz.map(v => N.p(+v.toFixed(2))).join(' · ')} = <b>${N.f(q.v)}</b></p>`).join('')}<p>Kolejno: δ₃, waga końcowa, kolano, waga środkowa, kolano, wejście.</p><p class="f">${N.f(D[0].v)}${N.pm(D[1].v)} = ${N.f(D[0].v + D[1].v)}</p><p>W tabeli G₁ z macierzy: <b>${N.f(c.G1[j][i])}</b><br>Trącenie wagi: <b>${N.f(t)}</b></p>`; },
    zadania: [
      { tresc: 'Znajdź wagę, dla której obie drogi dają zero.', podpowiedz: 'Który neuron milczy?', wniosek: 'Zamknięte pierwsze kolano odcina wszystkie drogi naraz.', gotowe: ({ s }) => dr(s).D.every(q => q.v === 0) },
      { tresc: 'Pierwsza waga (kilometry, neuron 1): ustaw końcową wagę tak, żeby drogi się zniosły, choć żadna nie jest zerem.', podpowiedz: 'Dolna droga daje 2 · 0,5 = 1. Czego potrzeba na górnej?', wniosek: 'Jedna droga podnosi błąd, druga tyle samo obniża. Waga nie ma teraz w którą stronę iść.', gotowe: ({ s }) => { const { D, i, j } = dr(s); return !i && !j && Math.abs(D[0].v) > .5 && Math.abs(D[0].v + D[1].v) < 1e-6; } }],
  };
})() };
Ksiazka.dodatek('wstecz', {
  nr: 'W', nazwa: 'Propagacja wsteczna na macierzach',
  wstep: 'Od pochodnej funkcji w funkcji do całej sieci z warstwami. Każde działanie na liczbach, a obok to samo w macierzach.',
  tresc: [
    `<p>Ta strona rozwija <a href="#rozdzial-lancuch">Łańcuch</a>. Tam był jeden neuron i jedna droga. Tutaj są trzy warstwy, sześć neuronów i dróg wiele. O macierzach więcej jest w <a href="#matematyka-warstwy">matematyce rozdziału Warstwy</a>, ale wystarczy wiedzieć, że macierz to <b>tabela liczb</b>.</p>
<h2>Krótko: ile tu matematyki</h2><ul><li><b>Pochodna</b> mówi, jak wynik reaguje na małą zmianę.</li><li><b>Pochodna złożenia</b> mówi, że reakcje kolejnych kroków się mnoży.</li><li><b>Mnożenie macierzy</b> to wiele takich mnożeń i dodawań zapisanych krótko.</li></ul><p>To wszystko. Trudna jest skala i pilnowanie kolejności, a nie sama matematyka.</p>
<h2>Pochodna złożenia</h2><p>Złożenie to funkcja włożona w funkcję. Neuron nim jest: najpierw liczysz u = a · x + b, a potem coś robisz z u. Na przykład podnosisz do kwadratu, jak przy błędzie.</p><p class="wzor">wynik = f(u), gdzie u = a · x + b</p>`,
    F1,
    `<p>W podręczniku zobaczysz <b>(f(g(x)))′ = f′(g(x)) · g′(x)</b>. Czytaj: nachylenie zewnętrznej w miejscu, do którego doszła wewnętrzna, razy nachylenie wewnętrznej. Sieć z dziesięcioma warstwami to złożenie dziesiąte z kolei i dziesięć czynników w iloczynie.</p>
<h2>Cała sieć</h2><p>Sieć przewiduje, ile minut pojedzie dostawa. Dostaje dwie liczby: kilometry i światła po drodze. Ma trzy neurony, potem dwa, potem jeden wynik. Dane i wagi są wymyślone, żeby liczby były okrągłe.</p>
<table><tr><th>znak</th><th>co to jest</th><th>kształt</th></tr><tr><td><b>W₁, W₂, W₃</b></td><td>tabele wag: wiersz to neuron, kolumna to jego wejście</td><td>3 × 2, 2 × 3, 1 × 2</td></tr><tr><td><b>b</b></td><td>przesunięcia, po jednym na neuron</td><td>3, 2, 1</td></tr><tr><td><b>z, a</b></td><td>suma neuronu przed kolanem i po nim</td><td>jak liczba neuronów</td></tr><tr><td><b>δ</b> (delta)</td><td>sygnał: jak błąd reaguje na sumę tego neuronu</td><td>jak z</td></tr><tr><td><b>G</b></td><td>nachylenia wag</td><td>dokładnie jak W</td></tr></table>`,
    F2,
    `<h2>Trzy wzory na całą drogę powrotną</h2>
<p class="r">δ na końcu = 2 · (ŷ − cel)<br>δ warstwy = (Wᵀ następnej · δ następnej) ⊙ [z > 0]<br>G warstwy = δ warstwy · (wejście warstwy)ᵀ</p>
<ul><li><b>Wᵀ</b> to tabela obrócona: wiersze stają się kolumnami. W przód pytasz „kto mówi do mnie?”, wstecz „do kogo mówiłem ja?”.</li><li><b>⊙</b> znaczy: mnóż liczby na tych samych miejscach, bez dodawania.</li><li>Wzory powtarzają się dla każdej warstwy, więc sieć stuwarstwowa potrzebuje tylko pętli.</li></ul>
<h2>Jak czytać nachylenie wagi</h2>
<table><tr><th>nachylenie</th><th>co znaczy</th><th>co zrobi krok</th></tr><tr><td>duży minus</td><td>większa waga mocno zmniejszy błąd</td><td>wyraźnie ją podniesie</td></tr><tr><td>mały plus</td><td>większa waga trochę zwiększy błąd</td><td>lekko ją obniży</td></tr><tr><td>zero</td><td>waga teraz nie ma wpływu albo jest na dnie</td><td>nic</td></tr></table>
<p>To odpowiedź dla <b>jednego przykładu</b>. W prawdziwej nauce liczysz takie tabele dla kilkudziesięciu przykładów, bierzesz średnią i dopiero wtedy robisz krok.</p>
<h2>Dlaczego macierz się nie myli</h2><p>Sprawdźmy jedną wagę bez macierzy, idąc po wszystkich drogach.</p>`,
    F3,
    `<h2>Dlaczego wstecz, a nie po drogach</h2><p>Tutaj drogi były dwie. Przy dziesięciu warstwach po 100 neuronów jest ich dla jednej wagi 100⁹, czyli jedynka z osiemnastoma zerami. Droga wstecz liczy sygnał każdego neuronu <b>raz</b> i używa go wielokrotnie. Programista rozpozna programowanie dynamiczne: zapamiętaj wynik pośredni zamiast liczyć go od nowa.</p>
<p>Ceną jest pamięć. Wszystkie a z przebiegu w przód trzeba przechować, bo będą potrzebne w drodze powrotnej. Dlatego nauka zużywa dużo więcej pamięci niż sama praca modelu.</p>
<h2>To samo w Javie</h2>
<pre>// w przód; a[0] to wejście sieci
for (int k = 0; k &lt; W.length; k++) {
    z[k] = dodaj(razy(W[k], a[k]), b[k]);
    a[k + 1] = k &lt; W.length - 1 ? kolano(z[k]) : z[k];
}

// wstecz
double[] delta = { 2 * (a[W.length][0] - cel) };
for (int k = W.length - 1; k &gt;= 0; k--) {
    double[] poprzednia = razy(obrocona(W[k]), delta);    // przed zmianą wag!
    for (int j = 0; j &lt; delta.length; j++) {
        for (int i = 0; i &lt; a[k].length; i++) {
            W[k][j][i] -= tempo * delta[j] * a[k][i];     // G = δ · aᵀ
        }
        b[k][j] -= tempo * delta[j];
    }
    if (k &gt; 0) {
        for (int i = 0; i &lt; poprzednia.length; i++) {
            if (z[k - 1][i] &lt;= 0) poprzednia[i] = 0;      // zamknięte kolano
        }
    }
    delta = poprzednia;
}</pre>
<p>Metody <code>razy</code>, <code>dodaj</code>, <code>obrocona</code> i <code>kolano</code> to po kilka linijek. Napisanie ich i sprawdzenie nachyleń trąceniem to dobry początek <a href="#etapy">etapu „Własna sieć w Javie”</a>.</p>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Najpierw popraw wagi, potem licz sygnał dla poprzedniej warstwy”. Kolejność jest odwrotna. Sygnał musi wrócić przez te same wagi, przez które szła odpowiedź.</p></div>`],
});
}

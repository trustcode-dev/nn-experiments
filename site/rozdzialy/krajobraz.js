{
const sred = a => a.reduce((x, y) => x + y, 0) / a.length;
const SP = sred(PINGWINY.map(p => p[3])), SM = sred(PINGWINY.map(p => p[4]));
// ptaki wymieszane na stałe; x: centymetry płetwy ponad średnią, y: kilogramy ponad średnią
const PT = (() => { const r = N.los(11), a = PINGWINY.map(p => [(p[3] - SP) / 10, (p[4] - SM) / 1000]); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const k = a.findIndex(p => p[0] > 1 && Math.abs(p[1] / p[0] - .6) < .1); [a[0], a[k]] = [a[k], a[0]]; return a; })();
const GAT = (() => { const r = N.los(4), a = PINGWINY.filter(p => p[0] < 2).map(p => [p[1] - 44, p[0]]); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
const MIARY = { kw: ['Kwadrat', (a, p) => (a * p[0] - p[1]) ** 2, () => PT], odl: ['Odległość', (a, p) => Math.abs(a * p[0] - p[1]), () => PT], proc: ['Kara za procenty', (a, p) => { const z = p[1] ? a * p[0] : -a * p[0]; return Math.log(1 + Math.exp(-Math.abs(z))) + Math.max(0, -z); }, () => GAT] };
const ILE = [1, 3, 10, 50, 1e4], zbior = s => MIARY[s.m][2]().slice(0, ILE[s.n]), bl = (s, a, D = zbior(s)) => D.reduce((x, p) => x + MIARY[s.m][1](a, p), 0) / D.length;
const DNO = {}; const dno = s => { const k = s.m + s.n; if (!DNO[k]) { const D = zbior(s); let b = 0, e = 1e9; for (let i = -50; i <= 150; i++) { const v = bl(s, i / 100, D); if (v < e) { e = v; b = i / 100; } } DNO[k] = [b, e]; } return DNO[k]; };
// kwadrat dla wszystkich ptaków: E(a) = A·a² − 2B·a + C
const A = sred(PT.map(p => p[0] ** 2)), B = sred(PT.map(p => p[0] * p[1])), C = sred(PT.map(p => p[1] ** 2)), E = a => A * a * a - 2 * B * a + C, G = a => 2 * (A * a - B);
const okno = [1.4, .8, .4, .2, .08], ladna = v => { const k = 10 ** Math.floor(Math.log10(v)); return Math.ceil(v / k) * k; };
// K.4: cechy w jednostkach rozrzutu
const std = f => { const v = PINGWINY.map(f), m = sred(v), d = Math.sqrt(sred(v.map(x => (x - m) ** 2))); return v.map(x => (x - m) / d); }, Zc = { dl: std(p => p[1]), wy: std(p => p[2]), pl: std(p => p[3]), ma: std(p => p[4]) }, kor = (a, b) => sred(a.map((v, i) => v * b[i]));
const PARY = { dziob: ['Długość i wysokość dzioba', 'dl', 'wy'], plet: ['Płetwa i długość dzioba', 'pl', 'dl'], cale: ['Płetwa w mm i w calach', 'pl', 'pl'] };
for (const k in PARY) { const q = PARY[k]; q.r = k === 'cale' ? 1 : kor(Zc[q[1]], Zc[q[2]]); q.c = [kor(Zc[q[1]], Zc.ma), kor(Zc[q[2]], Zc.ma)]; }
const E2 = (k, u, v) => { const q = PARY[k]; return u * u + v * v + 2 * q.r * u * v - 2 * (u * q.c[0] + v * q.c[1]) + 1; }, G2 = (k, u, v) => { const q = PARY[k]; return [2 * (u + q.r * v - q.c[0]), 2 * (v + q.r * u - q.c[1])]; };
const DNO2 = k => { const q = PARY[k]; if (k === 'cale') return 1 - q.c[0] ** 2; const d = 1 - q.r ** 2, u = (q.c[0] - q.r * q.c[1]) / d, v = (q.c[1] - q.r * q.c[0]) / d; return E2(k, u, v); };
// K.5: masa − 2,66 kg ≈ v · w · (płetwa − 170 mm)
const MA = PINGWINY.map(p => [(p[3] - 170) / 10, p[4] / 1000 - 2.66]), xx = sred(MA.map(p => p[0] ** 2)), xy = sred(MA.map(p => p[0] * p[1])), yy = sred(MA.map(p => p[1] ** 2));
const E5 = (s, w, v) => { const q = v * (s.kol ? N.mx(w) : w); return q * q * xx - 2 * q * xy + yy; }, G5 = s => { const w = s.kol ? N.mx(s.w) : s.w, d = 2 * (s.v * w * xx - xy); return [s.kol && s.w <= 0 ? 0 : d * s.v, d * w]; }, DNO5 = yy - xy * xy / xx;
// K.6: prawdziwa sieć, przekrój w dwóch losowych kierunkach
const D6 = PINGWINY.filter(p => p[0] < 2).map(p => [(p[1] - 44) / 5.5, (p[2] - 17) / 2, p[0]]), KR = 33, ZAS = 2.5;
const ksztalt = s => { const q = [2, ...Array(s.L).fill(s.H), 1]; return q.slice(1).map((n, i) => [n, q[i]]); }, ileW = S => S.reduce((a, q) => a + q[0] * (q[1] + 1), 0);
const przod = (S, w, x, slad) => { let a = x, o = 0; for (let k = 0; k < S.length; k++) { const [n, q] = S[k], b = []; for (let j = 0; j < n; j++) { let z = w[o + q]; for (let i = 0; i < q; i++) z += w[o + i] * a[i]; o += q + 1; b.push(k < S.length - 1 ? N.mx(z) : z); } if (slad) slad.push(a); a = b; } return a[0]; };
const strata6 = (S, w) => D6.reduce((L, d) => { const z = przod(S, w, d); return L + Math.log(1 + Math.exp(-Math.abs(z))) + N.mx(d[2] ? -z : z); }, 0) / D6.length;
const ucz6 = (S, w, co) => { const pocz = []; let o = 0; S.forEach(q => { pocz.push(o); o += q[0] * (q[1] + 1); }); for (let t = 0; t < 400; t++) { if (co) co(t, w); const g = new Float64Array(w.length); for (const d of D6) { const sl = []; const z = przod(S, w, d, sl); let e = [N.esy(z) - d[2]]; for (let k = S.length - 1; k >= 0; k--) { const [n, q] = S[k], nx = Array(q).fill(0); for (let j = 0; j < n; j++) { const gg = k < S.length - 1 && !(sl[k + 1][j] > 0) ? 0 : e[j]; if (!gg) continue; const b = pocz[k] + j * (q + 1); for (let i = 0; i < q; i++) { g[b + i] += gg * sl[k][i]; nx[i] += gg * w[b + i]; } g[b + q] += gg; } e = nx; } } for (let i = 0; i < w.length; i++) w[i] -= .3 * g[i] / D6.length; } return w; };
// liczba dolin: zagłębienia oddzielone progiem co najmniej 5% (na skali logarytmicznej), żeby nie liczyć nierówności siatki
const doliny = F => { const n = KR * KR, v = F.map(Math.log), kol = [...v.keys()].sort((a, b) => v[a] - v[b]), oj = Array(n).fill(-1), f = i => { while (oj[i] !== i) i = oj[i] = oj[oj[i]]; return i; }; let ile = 0; for (const i of kol) { oj[i] = i; const x = i % KR, y = (i - x) / KR; let nowa = true; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const X = x + a, Y = y + b, j = Y * KR + X; if ((!a && !b) || X < 0 || Y < 0 || X >= KR || Y >= KR || oj[j] < 0) continue; nowa = false; const p = f(i), q = f(j); if (p === q) continue; const [gl, pl] = v[p] < v[q] ? [p, q] : [q, p]; if (v[i] - v[pl] > .05) ile++; oj[pl] = gl; } if (nowa) continue; } return ile + 1; };
const PAM = {}; const teren = s => { const k = [s.L, s.H, s.los].join(); if (PAM[k]) return PAM[k]; const S = ksztalt(s), n = ileW(S), r = N.los(s.los * 97 + s.L), g = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.283 * r()), w = ucz6(S, Array.from({ length: n }, () => g() * .9));
  const kier = () => { const d = Array.from({ length: n }, g); let o = 0; for (const [m, q] of S) for (let j = 0; j < m; j++) { let a = 0, b = 0; for (let i = 0; i <= q; i++) { a += w[o + i] ** 2; b += d[o + i] ** 2; } for (let i = 0; i <= q; i++) d[o + i] *= Math.sqrt(a / b); o += q + 1; } return d; }, a = kier(), b = kier(), F = [];
  for (let y = 0; y < KR; y++) for (let x = 0; x < KR; x++) { const u = ZAS * (2 * x / (KR - 1) - 1), v = ZAS * (2 * y / (KR - 1) - 1); F.push(Math.max(1e-4, strata6(S, w.map((q, i) => q + u * a[i] + v * b[i])))); }
  const at = (x, y) => { const p = Math.max(0, Math.min(KR - 1.001, (x / ZAS + 1) / 2 * (KR - 1))), q = Math.max(0, Math.min(KR - 1.001, (y / ZAS + 1) / 2 * (KR - 1))), i = Math.floor(p), j = Math.floor(q), c = (m, l) => Math.log(F[l * KR + m]); return Math.exp((c(i, j) * (1 - p + i) + c(i + 1, j) * (p - i)) * (1 - q + j) + (c(i, j + 1) * (1 - p + i) + c(i + 1, j + 1) * (p - i)) * (q - j)); };
  return PAM[k] = { F, at, n, w: strata6(S, w), min: Math.min(...F), max: Math.max(...F), ile: doliny(F) }; };
// niebieskie dno, pomarańczowe zbocza, skala logarytmiczna
const barwa = (e, lo, hi) => { const t = Math.max(0, Math.min(1, Math.log(e / lo) / Math.log(hi / lo))); return t < .35 ? [0, .75 - 1.9 * t] : [1, (t - .35) * 1.1]; };
// K.7: masa z jednej, dwóch albo trzech cech (jednostki rozrzutu) i sieć o 109 wagach
const C3 = ['pl', 'dl', 'wy'], NZ3 = ['płetwa', 'długość dzioba', 'wysokość dzioba'], KM = C3.map(k => kor(Zc[k], Zc.ma)), KK = C3.map(a => C3.map(b => kor(Zc[a], Zc[b])));
const En = w => 1 - 2 * w.reduce((s, v, i) => s + v * KM[i], 0) + w.reduce((s, v, i) => s + w.reduce((t, u, j) => t + v * u * KK[i][j], 0), 0);
const DNA = [1, 2, 3].map(n => { const w = Array(n).fill(0); for (let t = 0; t < 4000; t++) { const g = w.map((_, i) => 2 * (w.reduce((s, u, j) => s + u * KK[i][j], 0) - KM[i])); g.forEach((v, i) => { w[i] -= .2 * v; }); } return En(w); });
const ILEW = [['1', '1 waga'], ['2', '2 wagi'], ['3', '3 wagi'], ['109', '109 wag'], ['mld', 'miliardy']];
let S109 = null; const siec109 = () => { if (S109) return S109; const S = [[6, 2], [6, 6], [6, 6], [1, 6]], n = ileW(S), r = N.los(2 * 97 + 3), g = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.283 * r()), hist = [], w = ucz6(S, Array.from({ length: n }, () => g() * .9), (t, q) => { if (t % 8 === 0) hist.push([t, strata6(S, q)]); });
  const prof = Array.from({ length: n }, (_, i) => Array.from({ length: 15 }, (_, k) => { const q = [...w]; q[i] += (k - 7) * .4; return strata6(S, q); })); return S109 = { hist, prof }; };
const { rzut, plat } = N;
const OPIS7 = [
  ['jedna oś', 'wysokość nad osią', 'linia', 'nic nie tracimy'],
  ['kwadrat', 'wysokość nad kwadratem', 'dywan w przestrzeni albo mapa z kolorami', 'nic nie tracimy'],
  ['cały sześcian', 'brakuje na nią miejsca, więc zastępuje ją kolor', 'punkty w sześcianie', 'kształt trzeba sobie wyobrazić'],
  ['109 wymiarów', 'nie ma jak jej narysować', 'osobny profil dla każdej wagi, albo przekrój jak w K.6', 'nie widać, co się dzieje, gdy wagi zmieniają się razem'],
  ['miliardy wymiarów', 'nie ma jak jej narysować', 'sam błąd krok po kroku', 'widać tylko drogę, a krajobrazu wcale']];
// K.8
const PR8 = (() => { const r = N.los(9); return Zc.pl.map((v, i) => [v, Zc.dl[i], Zc.ma[i]]).filter(() => r() < .16); })();
// K.9: trzy sposoby z tego samego miejsca. Krzywizna [ww, wv, vv] to nachylenia nachyleń
const TER9 = {
  misa: { n: 'Miska', z: [-1, 2, 1], st: [-.6, 1.6], tempo: .1, E: (u, v) => E2('plet', u, v), G: (u, v) => G2('plet', u, v), H: () => [2, 2 * PARY.plet.r, 2], dno: DNO2('plet') },
  rynna: { n: 'Rynna', z: [-1, 2, 1], st: [1.7, 1], tempo: .1, E: (u, v) => E2('cale', u, v), G: (u, v) => G2('cale', u, v), H: () => [2, 2, 2], dno: DNO2('cale') },
  gory: { n: 'Dwie warstwy', z: [-2, 2, 1], st: [-1, 1.5], tempo: .01, E: (w, v) => E5({ kol: 0 }, w, v), G: (w, v) => G5({ kol: 0, w, v }), H: (w, v) => { const d = 2 * (v * w * xx - xy); return [2 * xx * v * v, 2 * xx * v * w + d, 2 * xx * w * w]; }, dno: DNO5 } };
const SPOS = [['zwykłe kroki', N.KOL[0]], ['skok do dołka', N.KOL[3]], ['Adam', N.KOL[2]]], start9 = (t, p) => ({ t, drogi: [[[...p]], [[...p]], [[...p]]], m: [0, 0], q: [0, 0], stop: [0, 0, 0] });
const krok9 = s => { const T = TER9[s.t]; s.drogi.forEach((d, i) => {
  if (s.stop[i]) return; const [w, v] = d[d.length - 1], g = T.G(w, v), n = d.length; if (Math.hypot(...g) < .01) { s.stop[i] = 1; return; }
  if (i === 0) d.push([w - T.tempo * g[0], v - T.tempo * g[1]]);
  else if (i === 1) { const h = T.H(w, v), D = h[0] * h[2] - h[1] * h[1]; if (Math.abs(D) < 1e-9) { s.stop[i] = 2; return; } d.push([w - (h[2] * g[0] - h[1] * g[1]) / D, v - (h[0] * g[1] - h[1] * g[0]) / D]); }
  else { s.m = s.m.map((x, k) => .9 * x + .1 * g[k]); s.q = s.q.map((x, k) => .999 * x + .001 * g[k] ** 2); d.push([w, v].map((x, k) => x - .05 * (s.m[k] / (1 - .9 ** n)) / (Math.sqrt(s.q[k] / (1 - .999 ** n)) + 1e-8))); }
}); };
const gdzie9 = (s, i) => { const T = TER9[s.t], p = s.drogi[i][s.drogi[i].length - 1]; return T.E(...p) < T.dno + .005 ? 'dołek' : s.stop[i] === 2 ? 'nie rusza' : s.drogi[i].length > 1 && Math.hypot(...T.G(...p)) < .02 ? 'siodło' : s.drogi[i].length > 1 ? 'w drodze' : 'start'; };
Ksiazka.dodatek('krajobraz', {
  nr: 'K', nazwa: 'Krajobraz błędu',
  wstep: 'Skąd bierze się kształt krzywej błędu, kiedy jest parabolą, a kiedy górami, i skąd komputer wie, że schodzi. Wszystko na 342 prawdziwych pingwinach.',
  tresc: [
    `<p>Ta strona rozwija rozdziały <a href="#rozdzial-blad">Błąd</a>, <a href="#rozdzial-krok">Nachylenie i krok</a>, <a href="#rozdzial-lancuch">Łańcuch</a> i <a href="#rozdzial-warstwy">Warstwy</a>. Przykłady K.1–K.4 zrozumiesz po rozdziale 3, a K.5–K.9 po rozdziale 9.</p>
<h2>Krótkie odpowiedzi</h2>
<ul><li><b>Czy zawsze kwadrat?</b> Nie. Miarę błędu wybiera człowiek.</li><li><b>Czy zawsze parabola?</b> Tylko gdy miarą jest kwadrat, a model jest prostą w swoich wagach.</li><li><b>Po co styczna?</b> To jedyne, co komputer wie o krzywej w miejscu, w którym stoi.</li><li><b>Skąd wiadomo, że dolina jest blisko?</b> Nachylenie zbliża się do zera, a błąd prawie przestaje maleć. Czy to najniższa dolina, nie wiadomo.</li><li><b>Czy liczy się liczba wejść i warstw?</b> Tak, ale inaczej. Wejścia dokładają wymiary, a warstwy i kolana psują kształt miski.</li><li><b>Czy można od razu skoczyć do dołka?</b> Przy jednej misce tak, jednym rachunkiem. W sieci skok bywa zdradliwy i za drogi (K.9).</li><li><b>Czy to powierzchnia 3D, jak dywan?</b> Dokładnie tylko przy dwóch wagach. Dalej są przekroje i cienie czegoś, czego nie da się narysować (K.7).</li></ul>
<h2>Czy to zawsze kwadrat i zawsze parabola?</h2>
<p>Zadanie: przewidzieć masę pingwina z długości płetwy. Model ma jedno pokrętło, <b>a</b>: ile kilogramów przybywa na każdy centymetr płetwy. Liczymy od średniego ptaka (płetwa 20,1 cm, masa 4,2 kg), dzięki czemu przesunięcie nie jest potrzebne.</p>
<p>Każdy pingwin ma własną krzywą błędu. Krzywa, po której schodzi nauka, to ich średnia. Zacznij od jednego ptaka i dokładaj następne.</p>`,
    { przyklad: {
      id: 'trzy-miary', etap: 'miara', nazwa: 'Jedna miara, jeden kształt', rysunek: 'Krzywa błędu w zależności od wagi a, w tle krzywe pojedynczych pingwinów',
      pytanie: 'Dla jednego pingwina i zwykłej odległości krzywa jest literą V z ostrym czubkiem. Jaka będzie dla 342 pingwinów?',
      odpowiedz: 'Prawie gładka. Każdy ptak ma czubek w innym miejscu, więc w średniej załamania są drobne i gęste. Gładkość może więc brać się z miary albo z liczby danych.',
      stan: { a: 0, n: 1, m: 'kw' },
      suwaki: [['a', 'waga a', -.5, 1.5, .01], ['n', 'ile ptaków (1, 3, 10, 50, wszystkie)', 0, 4, 1]],
      przyciski: Object.keys(MIARY).map(k => ({ napis: MIARY[k][0], klik: c => { c.s.m = k; }, wcisniety: c => c.s.m === k })),
      obrazy: [['dane', 'Ptaki i model', 'Punkty pingwinów i linia modelu o wadze a', 'caly']],
      rysuj({ s, svg, o }) {
        const D = zbior(s), g = Math.max(bl(s, -.5, D), bl(s, 1.5, D)), k = ladna(g / 2), W = Array.from({ length: 101 }, (_, i) => bl(s, -.5 + i / 50, D)), at = a => { const p = (a + .5) * 50, i = Math.max(0, Math.min(99, Math.floor(p))); return W[i] + (W[i + 1] - W[i]) * (p - i); };
        N.wykres(svg, { h: 310, x: [-.5, 1.5, .5], y: [0, 2 * k, k], xl: 'waga a', yl: 'błąd', rysuj: q => D.slice(0, 14).map(p => q.krzywa(a => MIARY[s.m][1](a, p), 'var(--line)', 1.5)).join('') + q.krzywa(at, 'var(--hot)', 4) + N.kropka(q.X(s.a), q.Y(bl(s, s.a, D)), 9, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
        if (s.m === 'proc') N.wykres(o.dane, { h: 230, x: [30, 60, 10], y: [0, 100, 50], xl: 'długość dzioba, mm', yl: 'szansa: maskowy, %', rysuj: q => q.krzywa(x => 100 * N.esy(s.a * (x - 44)), 'var(--hot)', 4) + D.map(p => N.znak(p[1], q.X(p[0] + 44), q.Y(p[1] * 100), 4)).join('') });
        else N.wykres(o.dane, { h: 230, x: [17, 24, 1], y: [2, 7, 1], xl: 'płetwa, cm', yl: 'masa, kg', rysuj: q => D.map(p => N.kropka(q.X(p[0] + SP / 10), q.Y(p[1] + SM / 1000), 4, 'var(--yes)', 'fill-opacity=".6"')).join('') + q.krzywa(x => SM / 1000 + s.a * (x - SP / 10), 'var(--hot)', 4) });
      },
      rachunek({ s }) { const D = zbior(s), d = dno(s); return `<p>Ptaków: <b>${D.length}</b>. Szare krzywe to ${D.length > 14 ? '14 z nich' : D.length > 1 ? 'pojedyncze ptaki' : 'ten jeden ptak'}, różowa to średnia.</p><p class="f">Błąd dla a = ${N.f(s.a)}: ${N.f(bl(s, s.a, D), 3)}</p><p>Dno leży przy a = ${N.f(d[0])}, błąd ${N.f(d[1], 3)}.</p><p>${{ kw: '<b>Kwadrat:</b> każda krzywa to parabola, a średnia parabol to parabola.', odl: '<b>Odległość:</b> każda krzywa to litera V, a średnia jest łamaną z wieloma drobnymi załamaniami.', proc: '<b>Kara za procenty:</b> inne zadanie, bo miara jest do odpowiedzi tak lub nie: Adeli czy maskowy po długości dzioba. Po jednej stronie krzywa prawie się kładzie, po drugiej rośnie jak prosta. To dolina, ale nie parabola.' }[s.m]}</p>`; },
      zadania: [
        { tresc: 'Pokaż literę V: jeden ptak i zwykła odległość.', podpowiedz: 'Drugi suwak do lewej, przycisk „Odległość”.', wniosek: 'Kształt narzuciła miara. Model i dane są te same co przy kwadracie.', gotowe: ({ s }) => s.n === 0 && s.m === 'odl' },
        { tresc: 'Kwadrat, wszystkie ptaki: ustaw a na dnie doliny.', podpowiedz: 'Szukaj blisko połowy.', wniosek: 'Około 0,5 kg na każdy centymetr płetwy. Dno nie sięga zera, bo ptaki o tej samej płetwie ważą różnie.', gotowe: ({ s }) => s.m === 'kw' && s.n === 4 && E(s.a) < E(B / A) + .001 },
        { tresc: 'Kara za procenty, wszystkie ptaki: znajdź dno.', podpowiedz: 'Leży po prawej stronie. Porównaj, jak stromo jest po obu jego bokach.', wniosek: 'Boki są różne, więc to nie parabola. Dolina jest jednak tylko jedna i krok nauki działa tak samo.', gotowe: ({ s }) => s.m === 'proc' && s.n === 4 && bl(s, s.a) < dno(s)[1] + .001 }],
    } },
    `<h3>Skąd dokładnie parabola</h3>
<p>Rozpisz błąd jednego ptaka: (a · x − y)² = x² · a² − 2xy · a + y². Litery x i y to liczby z pomiarów, więc względem a jest to zwykły trójmian kwadratowy. Po uśrednieniu wszystkich ptaków zostają trzy liczby:</p>
<p class="r">błąd(a) = ${N.f(A)} · a² − ${N.f(2 * B)} · a + ${N.f(C)}</p>
<p>Pierwsza, średnia z x², decyduje o <b>stromości</b>. Druga razem z pierwszą o <b>położeniu dna</b>: ${N.f(2 * B)} : (2 · ${N.f(A)}) = ${N.f(B / A)}. Dopisanie tysiąca nowych ptaków zmieni te trzy liczby, ale nie kształt.</p>
<table><tr><th>miara i model</th><th>kształt względem jednej wagi</th></tr><tr><td>kwadrat, prosta</td><td>zawsze parabola</td></tr><tr><td>odległość, prosta</td><td>łamana w kształcie doliny</td></tr><tr><td>kara za procenty, jeden neuron</td><td>gładka dolina o nierównych bokach</td></tr><tr><td>dowolna miara, sieć z warstwami</td><td>kawałki dolin, płaskie miejsca i progi (K.5, K.6)</td></tr></table>
<h2>Co ma z tym wspólnego styczna?</h2>
<p>Styczna to prosta, która w danym punkcie ma <b>to samo nachylenie co krzywa</b>. Komputer nie widzi całej krzywej, bo musiałby policzyć błąd dla każdej możliwej wagi. W jednym miejscu może jednak tanio policzyć dwie liczby: wysokość i nachylenie. Razem wyznaczają one styczną.</p>
<p>Styczna jest więc <b>prognozą na najbliższą okolicę</b>: „jeśli przesuniesz wagę o tyle, błąd zmieni się mniej więcej o tyle”. Przybliżaj wykres i sprawdź, kiedy tej prognozie można wierzyć.</p>`,
    { przyklad: {
      id: 'styczna', etap: 'miara', nazwa: 'Styczna z bliska', rysunek: 'Krzywa błędu i styczna w wybranym punkcie, z krokiem i dwiema prognozami',
      pytanie: 'Styczna obiecuje, że im dalej pójdziesz, tym niżej zejdziesz. Od którego miejsca kłamie?',
      odpowiedz: 'Zawsze trochę kłamie, a pomyłka rośnie z kwadratem kroku. Krok dwa razy dłuższy daje cztery razy większą pomyłkę. Dlatego kroki muszą być odpowiednio małe.',
      stan: { a: -.3, h: .5, zum: 0 },
      suwaki: [['a', 'waga a', -.5, 1.5, .05], ['h', 'długość kroku', .01, 1.5, .01], ['zum', 'przybliżenie', 0, 4, 1]],
      rysuj({ s, svg }) {
        const w = okno[s.zum], g = G(s.a), kier = g > 0 ? -1 : 1, b = s.a + kier * s.h, e = E(s.a), r = Math.max(.004, Math.abs(g) * w / 2 + A * w * w / 8), st = a => e + g * (a - s.a);
        N.wykres(svg, { h: 330, x: [s.a - w / 2, s.a + w / 2, w / 2], y: [e - r, e + r, r], xl: 'waga a', yl: 'błąd', rysuj: q => q.krzywa(E, 'var(--hot)', 5) + q.krzywa(st, 'var(--knee)', 3) + N.linia(q.X(b), q.Y(E(b)), q.X(b), q.Y(st(b)), 'var(--neg)', 4) + N.kropka(q.X(b), q.Y(st(b)), 6, 'var(--knee)') + N.kropka(q.X(b), q.Y(E(b)), 6, 'var(--hot)') + N.kropka(q.X(s.a), q.Y(e), 9, 'var(--ink)', 'stroke="var(--card)" stroke-width="2"') });
      },
      rachunek({ s }) { const g = G(s.a), kier = g > 0 ? -1 : 1, b = s.a + kier * s.h, pr = -Math.abs(g) * s.h, na = E(b) - E(s.a); return `<p>Nachylenie w a = ${N.f(s.a)}: <b>${N.f(g)}</b>. Krok w ${kier > 0 ? 'prawo' : 'lewo'}, do a = ${N.f(b)}.</p><table class="licz"><tr><th></th><th>zmiana błędu</th></tr><tr><td>styczna obiecuje</td><td>${N.f(pr, 4)}</td></tr><tr><td>naprawdę</td><td>${N.f(na, 4)}</td></tr><tr><td>pomyłka prognozy</td><td>${N.f(na - pr, 4)}</td></tr></table><p class="f">pomyłka = ${N.f(A)} · ${N.f(s.h)}² = ${N.f(A * s.h * s.h, 4)}</p><p>Różowa to krzywa, fioletowa styczna, pomarańczowy odcinek to pomyłka. ${Math.abs(b - s.a) > okno[s.zum] / 2 ? 'Koniec kroku jest teraz poza kadrem.' : ''}</p>`; },
      zadania: [
        { tresc: 'Skróć krok tak, żeby styczna myliła się o mniej niż 2% tego, co obiecuje.', podpowiedz: 'Wystarczy kilka setnych. Przybliż wykres i zobacz, że krzywa prawie pokrywa się ze styczną.', wniosek: 'Każda gładka krzywa z bliska wygląda jak prosta. Na tym stoi cała nauka krokami.', gotowe: ({ s }) => Math.abs(G(s.a)) > .3 && A * s.h * s.h < .02 * Math.abs(G(s.a)) * s.h },
        { tresc: 'Znajdź krok, przy którym styczna obiecuje spadek, a błąd rośnie.', podpowiedz: 'Stań niedaleko dna i zrób długi krok.', wniosek: 'Tak wygląda za duże tempo: kierunek dobry, ale wylądowałeś wyżej po drugiej stronie.', gotowe: ({ s }) => { const g = G(s.a); return Math.abs(g) > .05 && E(s.a - Math.sign(g) * s.h) > E(s.a); } },
        { tresc: 'Ustaw a tak, żeby styczna była prawie pozioma.', podpowiedz: 'To samo co dno doliny.', wniosek: 'Nachylenie bliskie 0 to jedyny znak dna, jaki widać z miejsca, w którym stoisz.', gotowe: ({ s }) => Math.abs(G(s.a)) < .02 }],
    } },
    `<h2>Jak to jest liczone, krok po kroku</h2>
<p>Jeden krok to pięć działań. Najpierw na trzech prawdziwych ptakach, przy a = 0, czyli gdy model każdemu daje średnią masę:</p>
<table class="licz"><tr><th>płetwa</th><th>masa</th><th>x</th><th>y</th><th>różnica</th><th>2 · różn. · x</th></tr>${PT.slice(0, 3).map(p => `<tr><td>${N.f(p[0] * 10 + SP, 0)} mm</td><td>${N.f((p[1] + SM / 1000) * 1000, 0)} g</td><td>${N.f(p[0])}</td><td>${N.f(p[1])}</td><td>${N.f(-p[1])}</td><td>${N.f(-2 * p[1] * p[0])}</td></tr>`).join('')}</table>
<ul><li><b>1.</b> Policz odpowiedź modelu: a · x. Tutaj zero.</li><li><b>2.</b> Policz różnicę: odpowiedź minus prawda.</li><li><b>3.</b> Dla każdego ptaka policz 2 · różnica · x. To nachylenie jego własnej paraboli.</li><li><b>4.</b> Weź średnią. Dla trzech ptaków ${N.f(sred(PT.slice(0, 3).map(p => -2 * p[0] * p[1])))}, dla wszystkich 342 wychodzi ${N.f(G(0))}.</li><li><b>5.</b> Odejmij tempo razy średnia od wagi. Przy tempie 0,1: 0 − 0,1 · (${N.f(G(0))}) = ${N.f(-.1 * G(0))}.</li></ul>
<h2>Skąd wiadomo, że zbliżamy się do doliny?</h2>
<p>Krzywa na rysunkach jest dla nas. Komputer jej nie ma i idzie jak we mgle. Ma tylko liczby z miejsc, w których już był. Poniżej krzywa jest domyślnie ukryta. Spróbuj poznać dno po samych liczbach.</p>`,
    { przyklad: {
      id: 'we-mgle', etap: 'uczy', nazwa: 'Schodzenie we mgle', rysunek: 'Odwiedzone punkty i styczne, krzywa błędu ukryta lub odsłonięta',
      pytanie: 'Nie widzisz krzywej, tylko kolejne liczby. Po czym poznasz, że jesteś przy dnie?',
      odpowiedz: 'Po czterech znakach naraz: nachylenie bliskie zera, krótkie kroki, błąd prawie stoi, a po minięciu dna nachylenie zmienia znak. Żaden z nich nie mówi jednak, czy gdzieś dalej nie ma głębszej doliny.',
      stan: { a: -.4, tempo: .1, t: [], widac: 0 },
      suwaki: [['a', 'start: waga a', -.5, 1.5, .05], ['tempo', 'tempo nauki', .01, .6, .01]],
      poZmianie(c, k) { if (k === 'a') { c.stop(); c.s.t = []; } },
      przyciski: [{ napis: 'Jeden krok', klik: ({ s }) => { s.t.push(s.a); s.a -= s.tempo * G(s.a); } }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { c.s.t.push(c.s.a); c.s.a -= c.s.tempo * G(c.s.a); return Math.abs(G(c.s.a)) > .005 && c.s.t.length < 80 && Math.abs(c.s.a) < 20; }, 350) }, { napis: c => c.s.widac ? 'Ukryj krzywą' : 'Odsłoń krzywą', klik: c => { c.s.widac ^= 1; }, wcisniety: c => !!c.s.widac }],
      rysuj({ s, svg }) {
        N.wykres(svg, { h: 320, x: [-.5, 1.5, .5], y: [0, 2.5, .5], xl: 'waga a', yl: 'błąd', rysuj: q => { const st = (a, kol, gr, d) => N.linia(q.X(a - d), q.Y(E(a) - d * G(a)), q.X(a + d), q.Y(E(a) + d * G(a)), kol, gr); return (s.widac ? q.krzywa(E, 'var(--soft)', 3) : `<rect x="${q.X(-.5)}" y="${q.Y(2.5)}" width="${q.X(1.5) - q.X(-.5)}" height="${q.Y(0) - q.Y(2.5)}" fill="var(--pole)"/>`) + s.t.slice(-20).map(a => st(a, 'var(--soft)', 1.5, .08) + N.kropka(q.X(a), q.Y(E(a)), 4, 'var(--soft)')).join('') + st(s.a, 'var(--knee)', 4, .2) + N.kropka(q.X(s.a), q.Y(E(s.a)), 9, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"'); } });
      },
      rachunek({ s }) {
        const W = [...s.t, s.a], n = W.length, ost = W.slice(-6), p = n > 1 ? W[n - 2] : null, g = G(s.a), zn = p !== null && G(p) * g < 0, znak = (ok, t) => `<p>${ok ? '✓' : '·'} ${t}</p>`;
        return `<table class="licz"><tr><th>krok</th><th>a</th><th>błąd</th><th>nachylenie</th></tr>${ost.map((a, i) => `<tr><td>${n - ost.length + i}</td><td>${N.f(a, 3)}</td><td>${N.f(E(a), 4)}</td><td>${N.f(G(a), 3)}</td></tr>`).join('')}</table><p class="f">następne a = ${N.f(s.a, 3)} − ${N.f(s.tempo)} · ${N.p(+g.toFixed(3))}</p>` + (p === null ? '<p>Znaki dna pojawią się po pierwszym kroku.</p>' : znak(Math.abs(g) < .05, 'nachylenie bliskie zera') + znak(Math.abs(s.a - p) < .01, 'krok krótszy niż 0,01') + znak(E(p) - E(s.a) >= 0 && E(p) - E(s.a) < .001, 'błąd prawie stoi') + znak(zn, 'nachylenie zmieniło znak: dno zostało za nami'));
      },
      zadania: [
        { tresc: 'Z ukrytą krzywą zejdź tak, żeby nachylenie było mniejsze niż 0,02.', podpowiedz: 'Naciśnij Run i obserwuj ostatnią kolumnę.', wniosek: 'Trafiłeś, nie widząc niczego poza liczbami. Komputer robi dokładnie to samo.', gotowe: ({ s }) => !s.widac && s.t.length > 2 && Math.abs(G(s.a)) < .02 },
        { tresc: 'Dobierz tempo tak, żeby dojść do dna w najwyżej 2 krokach.', podpowiedz: `Najlepsze tempo to 1 : (2 · średnia z x²), czyli 1 : ${N.f(2 * A)}.`, wniosek: 'Przy paraboli wystarczyłby nawet jeden krok. W sieci krzywizna w każdym miejscu jest inna, więc takiego tempa nie da się wyliczyć raz na zawsze.', gotowe: ({ s }) => s.t.length > 0 && s.t.length <= 2 && Math.abs(G(s.t[0])) > .5 && Math.abs(G(s.a)) < .02 },
        { tresc: 'Dobierz tempo, przy którym nachylenie co krok zmienia znak, a błąd rośnie.', podpowiedz: `Granica to 2 : ${N.f(2 * A)}, czyli około ${N.f(1 / A)}.`, wniosek: 'Zmiana znaku z malejącym błędem to dobra wiadomość. Z rosnącym oznacza za duże tempo.', gotowe: ({ s }) => { const n = s.t.length; return n >= 2 && G(s.t[n - 1]) * G(s.a) < 0 && E(s.a) > E(s.t[n - 1]); } }],
    } },
    `<h2>Czy kształt zależy od liczby wejść?</h2>
<p>Tak: <b>każda waga dokłada wymiar</b>. Jedna waga to krzywa, dwie to powierzchnia. Przy trzech rysunek się kończy, ale rachunek nie. Dopóki model jest prostą sumą, a miarą kwadrat, kształt pozostaje miską z jednym dnem, choćby wag było tysiąc.</p>
<p>Zmienia się za to jej <b>proporcja</b>, i to zależy od tego, jak cechy są ze sobą powiązane. Gdy obie mówią prawie to samo, miska rozciąga się w długą rynnę.</p>`,
    { przyklad: {
      id: 'misa', etap: 'uczy', nazwa: 'Dwie wagi: miska albo rynna', rysunek: 'Mapa błędu dla dwóch wag z drogą nauki',
      pytanie: 'Podajesz modelowi płetwę w milimetrach i jeszcze raz tę samą płetwę w calach. Co stanie się z dnem miski?',
      odpowiedz: 'Zamieni się w rynnę. Zwiększasz jedną wagę, zmniejszasz drugą o tyle samo i wynik się nie zmienia, więc najlepszych ustawień jest nieskończenie wiele.',
      stan: { k: 'plet', u: -.5, v: 1.5, tempo: .1, t: [], obr: 120 },
      suwaki: [['tempo', 'tempo nauki', .02, .8, .02], ['obr', 'obrót miski, °', 0, 360, 5]],
      przyciski: [...Object.keys(PARY).map(k => ({ napis: PARY[k][0], klik: c => { c.stop(); Object.assign(c.s, { k, t: [], u: -.5, v: 1.5 }); }, wcisniety: c => c.s.k === k })), { napis: 'Jeden krok', klik: c => krok4(c.s) }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { krok4(c.s); return Math.hypot(...G2(c.s.k, c.s.u, c.s.v)) > .004 && c.s.t.length < 300 && Math.abs(c.s.u) < 9; }, 60) }],
      obrazy: [['misa', 'Ta sama miska z boku', 'Powierzchnia błędu w rzucie przestrzennym', 'caly']],
      dotyk(c, x, y) { c.stop(); Object.assign(c.s, { u: Math.round(x * 20) / 20, v: Math.round(y * 20) / 20, t: [] }); },
      rysuj({ s, svg, o }) {
        const d = DNO2(s.k), q0 = PARY[s.k], dr = q => { const W = [...s.t, [s.u, s.v]]; return `<polyline points="${W.map(p => q.X(p[0]).toFixed(1) + ',' + q.Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + W.slice(-60).map(p => N.kropka(q.X(p[0]), q.Y(p[1]), 3, 'var(--ink)')).join(''); };
        N.mapa(svg, { h: 350, x: [-1, 2, 1], y: [-1, 2, 1], xl: 'waga cechy 1', yl: 'waga cechy 2', tlo: (x, y) => { const e = E2(s.k, x, y) - d; return e < .6 ? [0, .75 - e * 1.1] : [1, Math.min(.7, Math.log(e / .6) / 4)]; }, rysuj: q => [.02, .15, .6, 1.8, 4].map(v => q.kontur((x, y) => E2(s.k, x, y) - d - v, 'var(--soft)', 1.2)).join('') + dr(q) + N.kropka(q.X(s.u), q.Y(s.v), 9, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') });
        const W = N.rozmiar(o.misa, 300), th = s.obr * Math.PI / 180, c = Math.cos(th), z = Math.sin(th), sk = Math.min(240, W * .6), n = 18, wy = (x, y) => Math.min(6, E2(s.k, x, y) - d) / 6, P = (x, y, h) => { const a = x / 3 - 1 / 6, b = y / 3 - 1 / 6; return [W / 2 + sk * (a * c - b * z), 196 + sk * .62 * (a * z + b * c) - 105 * h]; }, pola = [];
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const r = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(p => [-1 + 3 * p[0] / n, -1 + 3 * p[1] / n]), h = r.map(p => wy(...p)), m = Math.min(...h); if (m >= 1) continue; pola.push([(i - n / 2) * z + (j - n / 2) * c, `<polygon points="${r.map((p, k) => P(p[0], p[1], h[k]).map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${m < .05 ? 'var(--yes)' : 'var(--knee)'}" fill-opacity="${(.95 - .55 * m).toFixed(2)}" stroke="var(--card)" stroke-width=".7"/>`]); }
        const kul = Math.abs(s.u) < 3 && Math.abs(s.v) < 3 ? N.kropka(...P(s.u, s.v, wy(s.u, s.v)), 8, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') : '';
        o.misa.innerHTML = pola.sort((a, b) => a[0] - b[0]).map(p => p[1]).join('') + kul + N.napis(2, 294, 'Niebieskie pola to dno. Wysokie brzegi są ucięte.', 'start', 'fill:var(--soft)');
      },
      rachunek({ s }) { const q = PARY[s.k], g = G2(s.k, s.u, s.v), w = s.k === 'cale' ? null : Math.sqrt((1 + Math.abs(q.r)) / (1 - Math.abs(q.r))); return `<p>Przewidujemy masę z dwóch cech: <b>${q[0].toLowerCase()}</b>.</p><p class="f">wagi (${N.f(s.u)}; ${N.f(s.v)}), błąd ${N.f(E2(s.k, s.u, s.v), 3)}</p><p>Nachylenia: ${N.f(g[0])} i ${N.f(g[1])}. Kroków: ${s.t.length}. Najniższy możliwy błąd: ${N.f(DNO2(s.k), 3)}.</p><p>Miska jest ${w ? `<b>${N.f(w, 1)}</b> raza dłuższa niż szersza` : '<b>nieskończenie długą rynną</b>'}.</p><p>Dotknij mapy, żeby wybrać inny start. Cechy i masa są w jednostkach rozrzutu.</p>`; },
      zadania: [
        { tresc: 'Płetwa i długość dzioba: zejdź na dno (błąd najwyżej o 0,001 nad najniższym).', podpowiedz: 'Run. Zobacz, jak droga najpierw spada na dno rynny, a potem skręca wzdłuż niej.', wniosek: 'Krok idzie najstromiej w dół, a nie prosto do dna. W wydłużonej misce to spora różnica.', gotowe: ({ s }) => s.k === 'plet' && s.t.length > 0 && E2('plet', s.u, s.v) < DNO2('plet') + .001 },
        { tresc: 'Płetwa podana dwa razy: dojdź na dno w miejscu, gdzie wagi różnią się o ponad 1.', podpowiedz: 'Run ze startu domyślnego albo dotknij mapy daleko od środka.', wniosek: 'Błąd jest najniższy z możliwych, a wagi zależą od startu. Z samych wag nie wolno wtedy czytać, która cecha jest ważniejsza.', gotowe: ({ s }) => s.k === 'cale' && s.t.length > 0 && Math.abs(s.u - s.v) > 1 && E2('cale', s.u, s.v) < DNO2('cale') + .001 }],
    } },
    `<h2>Czy kształt zależy od liczby warstw?</h2>
<p>Tak, i to jest najważniejsza zmiana. W dwóch warstwach wagi <b>mnożą się przez siebie</b>: wynik to v · w · x. Dla każdej wagi z osobna to nadal parabola, ale dla obu naraz już nie miska. Ten sam wynik daje bowiem v = 1 i w = 0,5, v = 0,5 i w = 1, a nawet obie wagi ujemne.</p>
<p>Drugą zmianę wprowadza <b>kolano</b>. Gdy neuron milczy, zmiana jego wagi niczego nie zmienia i krajobraz robi się tam zupełnie płaski.</p>`,
    { przyklad: {
      id: 'dwie-warstwy', etap: 'uczy', nazwa: 'Dwie warstwy i kolano', rysunek: 'Mapa błędu dla wag dwóch kolejnych warstw',
      pytanie: 'Kulka stoi na płaskim, nachylenie wynosi dokładnie 0, a błąd jest duży. Czy nauka skończona?',
      odpowiedz: 'Komputer powie, że tak, bo nie ma się dokąd ruszyć. To płaskowyż martwego neuronu, a nie dno. Dlatego nachylenie 0 nie dowodzi, że dolina jest dobra.',
      stan: { kol: 0, w: 1.6, v: 1.2, t: [] },
      suwaki: [['w', 'w: waga pierwszej warstwy', -2, 2, .05], ['v', 'v: waga drugiej warstwy', -2, 2, .05]],
      poZmianie(c) { c.stop(); c.s.t = []; },
      przyciski: [{ napis: 'Bez kolana', klik: c => { c.stop(); c.s.kol = 0; c.s.t = []; }, wcisniety: c => !c.s.kol }, { napis: 'Z kolanem', klik: c => { c.stop(); c.s.kol = 1; c.s.t = []; }, wcisniety: c => !!c.s.kol }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { const s = c.s, g = G5(s); s.t.push([s.w, s.v]); s.w -= .01 * g[0]; s.v -= .01 * g[1]; return Math.hypot(...g) > .01 && s.t.length < 250 && Math.abs(s.w) < 5; }, 60) }],
      obrazy: [['ciecie', 'Przekrój: v stoi, zmienia się tylko w', 'Krzywa błędu w zależności od wagi pierwszej warstwy', 'caly']],
      dotyk(c, x, y) { c.stop(); Object.assign(c.s, { w: Math.round(x * 20) / 20, v: Math.round(y * 20) / 20, t: [] }); },
      rysuj({ s, svg, o }) {
        N.mapa(svg, { h: 350, x: [-2, 2, 1], y: [-2, 2, 1], xl: 'w', yl: 'v', tlo: (x, y) => barwa(E5(s, x, y), DNO5, 150), rysuj: q => [.25, 1, 5, 30].map(v => q.kontur((x, y) => E5(s, x, y) - v, 'var(--soft)', 1.2)).join('') + `<polyline points="${[...s.t, [s.w, s.v]].map(p => q.X(p[0]).toFixed(1) + ',' + q.Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` + N.linia(q.X(-2), q.Y(s.v), q.X(2), q.Y(s.v), 'var(--knee)', 1.5, N.kreski) + N.kropka(q.X(s.w), q.Y(s.v), 9, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') });
        const g = Math.max(E5(s, -2, s.v), E5(s, 2, s.v), 2), k = ladna(g / 2);
        N.wykres(o.ciecie, { h: 220, x: [-2, 2, 1], y: [0, 2 * k, k], xl: 'w', yl: 'błąd', rysuj: q => q.krzywa(x => E5(s, x, s.v), 'var(--knee)', 4) + N.kropka(q.X(s.w), q.Y(E5(s, s.w, s.v)), 9, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') });
      },
      rachunek({ s }) { const g = G5(s); return `<p>masa ≈ 2,66 kg + v · ${s.kol ? 'max(0; w · x)' : 'w · x'}, gdzie x to centymetry płetwy ponad 17.</p><p class="f">v · w = ${N.f(s.v * s.w)}, błąd ${N.f(E5(s, s.w, s.v), 3)}</p><p>Nachylenia: dla w ${N.f(g[0])}, dla v ${N.f(g[1])}. Kroków: ${s.t.length}.</p><p>Najniższy możliwy błąd to ${N.f(DNO5, 3)}. Dostajesz go wszędzie tam, gdzie v · w = ${N.f(xy / xx)}.</p>${s.kol && s.w <= 0 ? '<p><b>Neuron milczy dla każdego ptaka. Nachylenie 0, stoisz na płaskowyżu.</b></p>' : ''}`; },
      zadania: [
        { tresc: 'Bez kolana: znajdź drugą dolinę, w której obie wagi są ujemne, a błąd jest poniżej 0,2.', podpowiedz: 'Iloczyn dwóch ujemnych liczb jest dodatni.', wniosek: 'Dwie doliny, ten sam model. Między nimi, w punkcie (0; 0), jest siodło: w jedną stronę pod górę, w drugą w dół.', gotowe: ({ s }) => !s.kol && s.w < 0 && s.v < 0 && E5(s, s.w, s.v) < .2 },
        { tresc: 'Z kolanem: postaw kulkę tam, gdzie oba nachylenia są zerowe, a błąd jest większy niż 1.', podpowiedz: 'Co musi zrobić neuron, żeby przestał reagować?', wniosek: 'Lewa połowa mapy to płaskowyż. Kolano skasowało drugą dolinę i zostawiło pułapkę.', gotowe: ({ s }) => !!s.kol && Math.hypot(...G5(s)) < 1e-9 && E5(s, s.w, s.v) > 1 },
        { tresc: 'Zejdź do doliny krokami nauki (błąd poniżej 0,2).', podpowiedz: 'Ustaw obie wagi dodatnie i naciśnij Run.', wniosek: 'Kulka zatrzymała się w najbliższym miejscu doliny. Z innego startu skończyłaby z innymi wagami i takim samym wynikiem.', gotowe: ({ s }) => s.t.length > 0 && E5(s, s.w, s.v) < .2 }],
    } },
    `<h2>Prawdziwa sieć: jak zajrzeć w tysiąc wymiarów</h2>
<p>Sieć z trzema warstwami po 6 neuronów ma 109 wag, więc jej krajobraz ma 109 wymiarów. Narysować się go nie da, ale można zrobić <b>przekrój</b>: naucz sieć, wybierz dwa losowe kierunki i sprawdź błąd, przesuwając wszystkie wagi naraz wzdłuż tych kierunków. Środek mapy to nauczona sieć.</p>
<p>Zadanie to samo co w przykładzie 8.3: Adeli czy maskowy, po dwóch pomiarach dzioba. Każda mapa to 400 kroków nauki i ponad tysiąc policzonych błędów, wszystko na bieżąco w Twojej przeglądarce.</p>`,
    { przyklad: {
      id: 'przekroj', etap: 'uczy', nazwa: 'Przekrój przez krajobraz sieci', rysunek: 'Mapa błędu prawdziwej sieci wzdłuż dwóch losowych kierunków',
      pytanie: 'Co bardziej psuje gładką miskę: więcej neuronów w jednej warstwie czy więcej warstw?',
      odpowiedz: 'Zwykle więcej warstw, bo z każdą dochodzi mnożenie wag przez siebie. Bez warstw ukrytych przekrój zawsze ma jedną dolinę, a przy trzech lub czterech bywa ich kilka, z ostrymi progami między nimi.',
      stan: { L: 1, H: 6, los: 1 },
      suwaki: [['L', 'warstwy ukryte', 0, 4, 1], ['H', 'neurony w warstwie', 2, 8, 1]],
      przyciski: [{ napis: 'Inny start i kierunki', klik: ({ s }) => { s.los = s.los % 30 + 1; } }],
      obrazy: [['profil', 'Profil przez środek mapy', 'Błąd wzdłuż poziomej linii przez środek mapy', 'caly']],
      rysuj({ s, svg, o }) {
        const T = teren(s), hi = Math.max(8, Math.min(T.max, 60)), pw = [1.3, 2, 4, 9, 25].map(k => T.min * k);
        N.mapa(svg, { h: 360, x: [-ZAS, ZAS, 1.25], y: [-ZAS, ZAS, 1.25], xl: 'kierunek 1', yl: 'kierunek 2', tlo: (x, y) => barwa(T.at(x, y), T.min, hi), rysuj: q => pw.map(v => q.kontur((x, y) => T.at(x, y) - v, 'var(--soft)', 1.1)).join('') + N.linia(q.X(-ZAS), q.Y(0), q.X(ZAS), q.Y(0), 'var(--knee)', 1.5, N.kreski) + N.kropka(q.X(0), q.Y(0), 8, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') });
        const g = Math.min(8, Math.max(...Array.from({ length: 41 }, (_, i) => T.at(-ZAS + i * ZAS / 20, 0)))), k = ladna(g / 2);
        N.wykres(o.profil, { h: 220, x: [-ZAS, ZAS, 1.25], y: [0, 2 * k, k], xl: 'kierunek 1', yl: 'błąd', rysuj: q => q.krzywa(x => T.at(x, 0), 'var(--knee)', 4) + N.kropka(q.X(0), q.Y(T.at(0, 0)), 8, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') });
      },
      rachunek({ s }) { const T = teren(s); return `<p>Wag i przesunięć: <b>${T.n}</b>.</p><p class="duzy">Dolin na tej mapie: ${T.ile}</p><p>Błąd nauczonej sieci: ${N.f(T.w, 3)}. Najwyższy na mapie: ${N.f(T.max, 1)}.</p><p>Liczymy tylko doliny oddzielone wyraźnym progiem. To przekrój dwóch kierunków spośród ${T.n}, więc inne cięcie pokaże co innego. Kolory są w skali logarytmicznej.</p>`; },
      zadania: [
        { tresc: 'Zostaw sieć bez warstw ukrytych.', podpowiedz: 'Suwak warstw na 0.', wniosek: 'Jeden neuron z karą za procenty: zawsze jedna dolina, przy każdym losowaniu.', gotowe: ({ s }) => s.L === 0 && teren(s).ile === 1 },
        { tresc: 'Znajdź sieć, której przekrój ma co najmniej 4 doliny.', podpowiedz: 'Trzy albo cztery warstwy. Jeśli trzeba, zmień losowanie.', wniosek: 'To samo zadanie i te same ptaki, a krajobraz zupełnie inny. Zrobiły go warstwy i kolana.', gotowe: ({ s }) => teren(s).ile >= 4 }],
    } },
    `<h2>Ile wag, taki rysunek</h2>
<p>Miska, rynna i góry wyglądają jak dywan rozłożony nad podłogą. To dobre wyobrażenie, ale ścisłe tylko dla <b>dwóch wag</b>. Podłoga ma tyle wymiarów, ile jest wag, a błąd potrzebuje jeszcze jednego, na wysokość. Nam wymiary kończą się na trzech.</p>
<table><tr><th>wag</th><th>podłoga</th><th>co rysujemy</th></tr>${OPIS7.map((q, i) => `<tr><td><b>${['1', '2', '3', '109', 'miliardy'][i]}</b></td><td>${q[0]}</td><td>${q[2]}</td></tr>`).join('')}</table>
<p>W przykładzie zadanie jest ciągle to samo: przewidzieć masę pingwina. Dokładasz tylko cechy, a z nimi wagi. Dwa ostatnie widoki pokazują sieć o 109 wagach, która odróżnia gatunki.</p>`,
    { przyklad: {
      id: 'ile-wag', etap: 'miara', nazwa: 'Od linii do miliardów wymiarów', rysunek: 'Obraz błędu odpowiedni do liczby wag: linia, powierzchnia, sześcian punktów, małe profile albo wykres w czasie', naglowek: 'Co widać na tym rysunku',
      pytanie: 'Przy trzech wagach podłoga wypełnia cały sześcian i na wysokość nie ma już miejsca. Jak pokazać błąd?',
      odpowiedz: 'Kolorem i wielkością punktu. Tak robi mapa pogody z temperaturą. Przy czterech wagach i więcej zostaje już tylko cięcie na kawałki.',
      stan: { i: 0, w1: 0, w2: 0, w3: 0, obr: 120, byly: [] },
      suwaki: [['w1', 'w₁: płetwa', -1, 2, .05, s => s.i < 3], ['w2', 'w₂: długość dzioba', -1, 2, .05, s => s.i === 1 || s.i === 2], ['w3', 'w₃: wysokość dzioba', -1, 2, .05, s => s.i === 2], ['obr', 'obrót, °', 0, 360, 5, s => s.i === 1 || s.i === 2]],
      przyciski: ILEW.map((q, i) => ({ napis: q[1], klik: c => { c.s.i = i; }, wcisniety: c => c.s.i === i })),
      rysuj({ s, svg }) {
        if (!s.byly.includes(s.i)) s.byly.push(s.i);
        const u = v => (v + 1) / 3, W = [s.w1, s.w2, s.w3].slice(0, s.i + 1);
        if (s.i === 0) return N.wykres(svg, { h: 330, x: [-1, 2, 1], y: [0, 4, 1], xl: 'w₁', yl: 'błąd', rysuj: q => q.krzywa(a => En([a]), 'var(--knee)', 4) + N.linia(q.X(s.w1), q.Y(0), q.X(s.w1), q.Y(En([s.w1])), 'var(--ink)', 1.5, N.kreski) + N.kropka(q.X(s.w1), q.Y(En([s.w1])), 9, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') });
        if (s.i === 1) {
          const Sz = N.rozmiar(svg, 330), P = rzut(Sz, s.obr, Math.min(235, Sz * .62), 236, 150), h = (x, y) => En([3 * x - 1, 3 * y - 1]) / 6, a = P(u(s.w1), u(s.w2), 0), b = P(u(s.w1), u(s.w2), Math.min(1, h(u(s.w1), u(s.w2)))), rog = [[0, 0], [1, 0], [1, 1], [0, 1]].map(q => P(...q, 0).map(v => v.toFixed(1)).join(',')).join(' ');
          svg.innerHTML = `<polygon points="${rog}" fill="var(--pole)" stroke="var(--soft)"/>` + plat(P, h, q => Math.min(...q) < .055 ? 'var(--yes)' : 'var(--knee)').sort((x, y) => x[0] - y[0]).map(q => q[1]).join('') + N.linia(...a, ...b, 'var(--ink)', 2, N.kreski) + N.kropka(...a, 4, 'var(--ink)') + N.kropka(...b, 9, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') + N.napis(...P(.5, -.1, 0), 'w₁', 'middle', 'font-weight:600') + N.napis(...P(1.1, .5, 0), 'w₂', 'middle', 'font-weight:600'); return;
        }
        if (s.i === 2) {
          const Sz = N.rozmiar(svg, 330), P = rzut(Sz, s.obr, Math.min(215, Sz * .58), 238, 165), n = 9, p = [];
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) { const x = i / (n - 1), y = j / (n - 1), z = k / (n - 1), e = En([3 * x - 1, 3 * y - 1, 3 * z - 1]) - DNA[2]; if (e > 5) continue; const t = Math.min(1, e / 5), q = P(x, y, z); p.push([P.gl(x, y) + z * .01, N.kropka(q[0], q[1], 1.2 + 6 * (1 - Math.sqrt(t)), e < .35 ? 'var(--yes)' : 'var(--neg)', `fill-opacity="${(e < .35 ? .95 : .55 * (1 - Math.sqrt(t)) + .08).toFixed(2)}"`)]); }
          const kr = [[0, 0, 0, 1, 0, 0], [1, 0, 0, 1, 1, 0], [1, 1, 0, 0, 1, 0], [0, 1, 0, 0, 0, 0], [0, 0, 1, 1, 0, 1], [1, 0, 1, 1, 1, 1], [1, 1, 1, 0, 1, 1], [0, 1, 1, 0, 0, 1], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 0, 1], [1, 1, 0, 1, 1, 1], [0, 1, 0, 0, 1, 1]].map(q => N.linia(...P(q[0], q[1], q[2]), ...P(q[3], q[4], q[5]), 'var(--soft)', 1)).join(''), m = P(u(s.w1), u(s.w2), u(s.w3)), d = P(u(s.w1), u(s.w2), 0);
          svg.innerHTML = kr + p.sort((a, b) => a[0] - b[0]).map(q => q[1]).join('') + N.linia(...d, ...m, 'var(--ink)', 1.5, N.kreski) + N.kropka(...m, 9, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') + N.napis(...P(.5, -.1, 0), 'w₁', 'middle', 'font-weight:600') + N.napis(...P(1.1, .5, 0), 'w₂', 'middle', 'font-weight:600') + N.napis(...P(0, 0, 1.06), 'w₃', 'middle', 'font-weight:600'); return;
        }
        if (s.i === 3) {
          const kol = 10, wi = 11, H = 330, Sz = N.rozmiar(svg, H), b = Sz / kol, v = H / wi, T = siec109().prof;
          svg.innerHTML = T.map((q, i) => { const x = i % kol * b, y = Math.floor(i / kol) * v, lo = Math.min(...q), g = Math.max(...q) - lo, sk = Math.max(g, .05); return `<polyline points="${q.map((e, k) => (x + 3 + k / 14 * (b - 6)).toFixed(1) + ',' + (y + v - 5 - (e - lo) / sk * (v - 10)).toFixed(1)).join(' ')}" fill="none" stroke="${g < .05 ? 'var(--soft)' : 'var(--knee)'}" stroke-width="2"/>` + N.kropka(x + b / 2, y + v - 5 - (q[7] - lo) / sk * (v - 10), 2.2, 'var(--hot)'); }).join(''); return;
        }
        const h = siec109().hist; N.wykres(svg, { h: 330, x: [0, 400, 100], y: [0, Math.ceil(h[0][1]), Math.ceil(h[0][1]) / 2], xl: 'krok nauki', yl: 'błąd', rysuj: q => `<path d="${h.map((p, i) => (i ? 'L' : 'M') + q.X(p[0]).toFixed(1) + ' ' + q.Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="var(--hot)" stroke-width="4" stroke-linejoin="round"/>` });
      },
      rachunek({ s }) {
        const q = OPIS7[s.i], w = [s.w1, s.w2, s.w3].slice(0, s.i + 1), pl = s.i === 3 ? siec109().prof.filter(p => Math.max(...p) - Math.min(...p) < .05).length : 0;
        return `<p><b>Podłoga:</b> ${q[0]}.<br><b>Wysokość:</b> ${q[1]}.<br><b>Co tracimy:</b> ${q[3]}.</p>` + (s.i < 3 ? `<p class="f">błąd dla wag (${w.map(v => N.f(v)).join('; ')}) = ${N.f(En(w), 3)}</p><p>Model: masa z ${s.i ? 'cech' : 'cechy'} ${NZ3.slice(0, s.i + 1).join(', ')}. Najniższy możliwy błąd: ${N.f(DNA[s.i], 3)}.</p>${s.i === 2 ? '<p>Niebieskie punkty leżą blisko dna, pomarańczowe dalej, a im mniejszy punkt, tym większy błąd.</p>' : ''}` : s.i === 3 ? `<p>Każdy obrazek to jedna waga nauczonej sieci: ona się zmienia, pozostałych 108 stoi. Różowa kropka to jej obecna wartość. Każdy obrazek ma własną skalę wysokości.</p><p>Szarych, prawie płaskich, jest <b>${pl}</b>. Ruszane pojedynczo, w tym zakresie, prawie nic nie zmieniają.</p>` : '<p>Tak naprawdę wygląda nauka dużego modelu dla ludzi, którzy ją prowadzą: jedna opadająca linia. Kształtu „dywanu” nikt nie widzi.</p><p>Ten wykres pochodzi z naszej sieci o 109 wagach. Modelu z miliardami wag przeglądarka nie nauczy.</p>') + `<p>Obejrzane widoki: ${s.byly.length} z 5.</p>`;
      },
      zadania: [
        { tresc: 'Obejrzyj wszystkie pięć widoków.', podpowiedz: 'Przyciski od „1 waga” do „miliardy”.', wniosek: 'Rachunek jest wszędzie ten sam. Zmienia się tylko to, ile z niego umiemy zobaczyć.', gotowe: ({ s }) => s.byly.length === 5 },
        { tresc: 'Przy trzech wagach znajdź dno: błąd poniżej 0,25.', podpowiedz: 'Wejdź różową kropką w niebieskie punkty. Obracaj sześcian, żeby ocenić głębokość.', wniosek: 'Trudniej niż na dywanie, bo głębokość trzeba zgadywać. Komputerowi trzecia waga nie robi różnicy: dostaje jedno nachylenie więcej.', gotowe: ({ s }) => s.i === 2 && En([s.w1, s.w2, s.w3]) < .25 }],
    } },
    `<h3>W czym dywan myli</h3>
<p>Na dywanie łatwo utknąć w dołku, bo do sprawdzenia są tylko dwa kierunki. Wyobraź sobie płaskie miejsce, w którym każdy kierunek z równą szansą idzie w górę albo w dół. Żeby był to dołek, w górę muszą iść wszystkie:</p>
<table class="licz"><tr><th>kierunków</th><th>szansa, że to dołek</th></tr><tr><td>1</td><td>50%</td></tr><tr><td>2</td><td>25%</td></tr><tr><td>10</td><td>0,1%</td></tr><tr><td>109</td><td>jedna na liczbę, która ma 33 cyfry</td></tr></table>
<p>To tylko zabawa w rzut monetą, bo w sieci kierunki nie są od siebie niezależne. Dobrze jednak pokazuje, dlaczego przy wielu wagach częściej trafia się na <b>siodło</b> niż na dołek, a ściana widoczna na przekroju często da się obejść z boku.</p>
<h2>Dwa różne dywany</h2>
<p>W tej książce są dwie powierzchnie, które łatwo pomylić:</p>
<table><tr><th></th><th>dywan modelu</th><th>dywan błędu</th></tr><tr><td>podłoga</td><td>wejścia, na przykład płetwa i dziób</td><td>wagi</td></tr><tr><td>wysokość</td><td>odpowiedź modelu</td><td>błąd</td></tr><tr><td>jeden punkt to</td><td>jeden pingwin</td><td>jeden cały model</td></tr><tr><td>przykład</td><td><a href="#przyklad-rower">zgięta kartka</a></td><td><a href="#przyklad-misa">miska</a></td></tr></table>
<p>Nauka to spacer po dywanie błędu. Każdy krok zmienia wagi, więc przechyla dywan modelu. Zobacz oba naraz.</p>`,
    { przyklad: {
      id: 'dwa-dywany', etap: 'uczy', nazwa: 'Dwa dywany naraz', rysunek: 'Dywan błędu widziany z góry: mapa dwóch wag z kulką',
      pytanie: 'Kulka schodzi do środka mapy błędu. Co w tym czasie robi płaszczyzna, którą model przewiduje masę?',
      odpowiedz: 'Przechyla się, aż przejdzie przez środek chmury pingwinów. Jeden punkt na mapie błędu to jedno ustawienie całej płaszczyzny.',
      stan: { u: -.6, v: 1.4, t: [], obr: 215 },
      suwaki: [['u', 'w₁: waga płetwy', -1, 2, .05], ['v', 'w₂: waga długości dzioba', -1, 2, .05], ['obr', 'obrót dolnego rysunku, °', 0, 360, 5]],
      poZmianie(c, k) { if (k !== 'obr') { c.stop(); c.s.t = []; } },
      przyciski: [{ napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { const s = c.s, g = G2('plet', s.u, s.v); s.t.push([s.u, s.v]); s.u -= .05 * g[0]; s.v -= .05 * g[1]; return Math.hypot(...g) > .01 && s.t.length < 250; }, 60) }],
      obrazy: [['model', 'Dywan modelu: podłoga to cechy, wysokość to masa', 'Płaszczyzna przewidywań i prawdziwe pingwiny jako punkty', 'caly']],
      dotyk(c, x, y) { c.stop(); Object.assign(c.s, { u: Math.round(x * 20) / 20, v: Math.round(y * 20) / 20, t: [] }); },
      rysuj({ s, svg, o }) {
        const d = DNO2('plet');
        N.mapa(svg, { h: 320, x: [-1, 2, 1], y: [-1, 2, 1], xl: 'w₁', yl: 'w₂', tlo: (x, y) => { const e = E2('plet', x, y) - d; return e < .6 ? [0, .75 - e * 1.1] : [1, Math.min(.7, Math.log(e / .6) / 4)]; }, rysuj: q => [.02, .15, .6, 1.8, 4].map(v => q.kontur((x, y) => E2('plet', x, y) - d - v, 'var(--soft)', 1.2)).join('') + `<polyline points="${[...s.t, [s.u, s.v]].map(p => q.X(p[0]).toFixed(1) + ',' + q.Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` + N.kropka(q.X(s.u), q.Y(s.v), 9, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') });
        const W = N.rozmiar(o.model, 330), P = rzut(W, s.obr, Math.min(250, W * .64), 226, 170), R = 2.4, k = v => (v / R + 1) / 2, wy = m => (m + 3.6) / 7.2, h = (x, y) => Math.max(0, Math.min(.999, wy(s.u * (2 * x - 1) * R + s.v * (2 * y - 1) * R))), rog = [[0, 0], [1, 0], [1, 1], [0, 1]].map(q => P(...q, 0).map(v => v.toFixed(1)).join(',')).join(' ');
        const pt = PR8.filter(p => Math.abs(p[0]) < R && Math.abs(p[1]) < R).map(p => { const x = k(p[0]), y = k(p[1]), a = P(x, y, wy(p[2])), b = P(x, y, h(x, y)); return [P.gl(x, y) + .02, N.linia(...a, ...b, 'var(--neg)', 1.8) + N.kropka(...a, 4.5, 'var(--yes)', 'stroke="var(--card)" stroke-width="1"')]; });
        o.model.innerHTML = `<polygon points="${rog}" fill="var(--pole)" stroke="var(--soft)"/>` + [...plat(P, h, () => 'var(--knee)', 12).map(q => [q[0], q[1].replace('fill-opacity=".8"', 'fill-opacity=".5"')]), ...pt].sort((a, b) => a[0] - b[0]).map(q => q[1]).join('') + N.napis(...P(.5, -.1, 0), 'płetwa', 'middle', 'font-weight:600') + N.napis(...P(1.12, .5, 0), 'dziób', 'middle', 'font-weight:600');
      },
      rachunek: ({ s }) => `<p class="f">masa = ${N.f(s.u)} · płetwa ${s.v < 0 ? '−' : '+'} ${N.f(Math.abs(s.v))} · dziób</p><p>Błąd: <b>${N.f(E2('plet', s.u, s.v), 3)}</b>, najniższy możliwy ${N.f(DNO2('plet'), 3)}. Kroków: ${s.t.length}.</p><p>Na dolnym rysunku niebieskie punkty to prawdziwe pingwiny (wylosowane, mniej więcej co szósty, żeby było czytelnie), fioletowa płaszczyzna to odpowiedzi modelu, a pomarańczowe odcinki to różnice. Średnia kwadratów wszystkich różnic to wysokość kulki na dywanie błędu.</p><p>Wartości są w jednostkach rozrzutu.</p>`,
      zadania: [
        { tresc: 'Połóż płaszczyznę modelu zupełnie poziomo.', podpowiedz: 'Płaszczyzna jest pozioma, gdy żadna cecha niczego nie zmienia.', wniosek: 'Obie wagi 0: każdy pingwin dostaje średnią masę. Na mapie błędu to zwykły punkt na zboczu.', gotowe: ({ s }) => s.u === 0 && s.v === 0 },
        { tresc: 'Zejdź kulką na dno krokami nauki i patrz na dolny rysunek.', podpowiedz: 'Naciśnij Run.', wniosek: 'Kulka stanęła, a płaszczyzna przeszła przez środek chmury. To jedno zdarzenie na dwóch rysunkach.', gotowe: ({ s }) => s.t.length > 0 && E2('plet', s.u, s.v) < DNO2('plet') + .002 }],
    } },
    `<h2>Czy można od razu skoczyć do dołka?</h2>
<p>Skoro znamy wzór na parabolę, po co schodzić po kawałku? Na dnie nachylenie jest zerem, więc wystarczy rozwiązać równanie. Dla jednej wagi i 342 pingwinów:</p>
<p class="r">2 · ${N.f(A)} · a − ${N.f(2 * B)} = 0, czyli a = ${N.f(B / A)}</p>
<p>Ani jednego kroku nauki, a wynik dokładny. Tak naprawdę liczy się zwykłą regresję. Przy dwóch wagach są dwa równania z dwiema niewiadomymi i też wystarcza jeden skok.</p>
<p>W sieci krajobraz nie jest jedną miską, ale można <b>udawać</b>, że w pobliżu jest: dopasować miskę do nachylenia i krzywizny w miejscu, w którym stoisz, skoczyć do jej dołka i powtórzyć. To <b>metoda Newtona</b>. Krzywizna mówi, jak szybko zmienia się samo nachylenie.</p>
<p>Trzeci zawodnik, <b>Adam</b>, krzywizny nie zna. Pamięta ostatnie nachylenia, wygładza je i dobiera długość kroku osobno dla każdej wagi. Tak lub bardzo podobnie uczy się większość dużych modeli.</p>`,
    { przyklad: {
      id: 'skok', etap: 'uczy', nazwa: 'Trzy sposoby z jednego miejsca', rysunek: 'Mapa błędu z drogami trzech metod: zwykłe kroki, skok do dołka i Adam',
      pytanie: 'Metoda szuka miejsca, w którym nachylenie jest zerem. Czy to zawsze musi być dołek?',
      odpowiedz: 'Nie. Na siodle nachylenie też jest zerem. Skok nie odróżnia jednego od drugiego, więc z niektórych miejsc ląduje dokładnie na siodle, i to z dużym błędem.',
      stan: { ...start9('misa', TER9.misa.st), n: 0 },
      suwaki: [], przyciski: [...Object.keys(TER9).map(t => ({ napis: TER9[t].n, klik: c => { c.stop(); Object.assign(c.s, start9(t, TER9[t].st), { n: 0 }); }, wcisniety: c => c.s.t === t })), { napis: 'Jeden ruch', klik: ({ s }) => { krok9(s); s.n++; } }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { krok9(c.s); c.s.n++; return c.s.n < 150 && c.s.stop.some(x => !x); }, 70) }],
      obrazy: [['czas', 'Błąd po każdym ruchu', 'Błąd trzech metod w kolejnych ruchach', 'caly']],
      dotyk(c, x, y) { c.stop(); Object.assign(c.s, start9(c.s.t, [Math.round(x * 20) / 20, Math.round(y * 20) / 20]), { n: 0 }); },
      rysuj({ s, svg, o }) {
        const T = TER9[s.t], g = s.t === 'gory';
        N.mapa(svg, { h: 360, x: T.z, y: T.z, xl: g ? 'w' : 'w₁', yl: g ? 'v' : 'w₂', tlo: (x, y) => { if (g) return barwa(T.E(x, y), DNO5, 150); const e = T.E(x, y) - T.dno; return e < .6 ? [0, .75 - e * 1.1] : [1, Math.min(.7, Math.log(e / .6) / 4)]; }, rysuj: q => (g ? [.25, 1, 5, 30] : [.02, .15, .6, 1.8, 4].map(v => v + T.dno)).map(v => q.kontur((x, y) => T.E(x, y) - v, 'var(--soft)', 1.1)).join('') + (g ? N.napis(q.X(0), q.Y(0) + 24, 'siodło', 'middle', 'font-weight:600') : '') + s.drogi.map((d, i) => `<polyline points="${d.map(p => q.X(p[0]).toFixed(1) + ',' + q.Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${SPOS[i][1]}" stroke-width="3" stroke-linejoin="round"/>` + (i === 1 ? d.map(p => N.kropka(q.X(p[0]), q.Y(p[1]), 4, SPOS[i][1])).join('') : '')).join('') + N.kropka(q.X(s.drogi[0][0][0]), q.Y(s.drogi[0][0][1]), 6, 'var(--card)', 'stroke="var(--ink)" stroke-width="2.5"') + s.drogi.map((d, i) => { const p = d[d.length - 1]; return N.znak(i, q.X(p[0]), q.Y(p[1]), 8, SPOS[i][1]); }).join('') });
        const e0 = Math.max(1, T.E(...s.drogi[0][0])), k = ladna(e0 / 2), M = Math.max(20, Math.ceil(s.n / 20) * 20);
        N.wykres(o.czas, { h: 220, x: [0, M, M / 4], y: [0, 2 * k, k], xl: 'ruchy', yl: 'błąd', rysuj: q => s.drogi.map((d, i) => `<path d="${d.map((p, j) => (j ? 'L' : 'M') + q.X(j).toFixed(1) + ' ' + q.Y(T.E(...p)).toFixed(1)).join('')}" fill="none" stroke="${SPOS[i][1]}" stroke-width="3.5" stroke-linejoin="round"/>` + N.znak(i, q.X(d.length - 1), q.Y(T.E(...d[d.length - 1])), 6, SPOS[i][1])).join('') });
      },
      rachunek({ s }) { const T = TER9[s.t]; return `<table class="licz"><tr><th>sposób</th><th>ruchy</th><th>błąd</th><th>gdzie</th></tr>${s.drogi.map((d, i) => `<tr><td><b style="color:${SPOS[i][1]}">${SPOS[i][0]}</b></td><td>${d.length - 1}</td><td>${N.f(T.E(...d[d.length - 1]), 2)}</td><td>${gdzie9(s, i)}</td></tr>`).join('')}</table><p>Kółko: zwykłe kroki. Kwadrat: skok. Trójkąt: Adam. Dno ma błąd ${N.f(T.dno, 2)}.</p>${{ misa: '<p>To prawdziwa miska, więc udawanie niczego nie psuje i jeden skok wystarcza.</p>', rynna: '<p>Ta sama płetwa podana dwa razy. Dołków jest nieskończenie wiele, więc układ równań nie ma jednego rozwiązania i skok nie wie, dokąd lecieć. Zwykłym krokom to nie przeszkadza.</p>', gory: '<p>Dwie warstwy z K.5: dwie doliny, a między nimi siodło w punkcie (0; 0) z błędem ' + N.f(yy, 2) + '.</p>' }[s.t]}<p>Dotknij mapy, żeby wybrać inny start.</p>`; },
      zadania: [
        { tresc: 'Miska: zrób jeden ruch i porównaj trzy sposoby.', podpowiedz: 'Przycisk „Jeden ruch”.', wniosek: 'Skok jest na dnie po jednym ruchu, reszta dopiero rusza. Gdy kształt jest znany, nie ma lepszego sposobu.', gotowe: ({ s }) => s.t === 'misa' && s.drogi[1].length === 2 && gdzie9(s, 1) === 'dołek' && gdzie9(s, 0) !== 'dołek' },
        { tresc: 'Dwie warstwy: doprowadź do tego, że skok wyląduje na siodle, a zwykłe kroki w dołku.', podpowiedz: 'Start domyślny już się nadaje. Naciśnij Run.', wniosek: 'Skok szuka płaskiego miejsca i je znalazł, tylko nie takie. Zwykły krok zsuwa się z siodła dalej w dół, chyba że stanie na nim idealnie.', gotowe: ({ s }) => s.t === 'gory' && gdzie9(s, 1) === 'siodło' && gdzie9(s, 0) === 'dołek' },
        { tresc: 'Dwie warstwy: znajdź start, z którego wszystkie trzy sposoby trafiają do dołka.', podpowiedz: 'Zacznij tam, gdzie obie wagi mają ten sam znak.', wniosek: 'W pobliżu doliny skok znowu jest najszybszy. Bywa świetny na końcu drogi, a ryzykowny na początku.', gotowe: ({ s }) => s.t === 'gory' && [0, 1, 2].every(i => s.drogi[i].length > 1 && gdzie9(s, i) === 'dołek') }],
    } },
    `<h3>Druga przeszkoda: rozmiar</h3>
<p>Zwykły krok potrzebuje jednego nachylenia na wagę. Skok potrzebuje krzywizny dla <b>każdej pary wag</b>, a potem rozwiązania całego układu równań.</p>
<table class="licz"><tr><th>wag</th><th>krok: liczb</th><th>skok: liczb</th></tr><tr><td>2</td><td>2</td><td>4</td></tr><tr><td>109</td><td>109</td><td>11 881</td></tr><tr><td>1000</td><td>1000</td><td>milion</td></tr><tr><td>124 mln (GPT-2)</td><td>124 mln</td><td>15 biliardów</td></tr></table>
<p>Przy czterech bajtach na liczbę ostatnia tabela zajęłaby ponad 60 tysięcy terabajtów. Dlatego duże modele idą krok po kroku, tylko mądrzej dobranym krokiem, a skoki zostają dla małych modeli o znanym kształcie.</p>
<h2>Dlaczego w takich górach w ogóle da się uczyć</h2>
<ul><li><b>Dobrych dolin jest bardzo wiele.</b> Zamień miejscami dwa neurony w warstwie, a dostaniesz inne wagi i dokładnie tę samą sieć. Przy 6 neuronach takich kopii jest 720 na każdą warstwę.</li><li><b>Przy wielu wagach trudno utknąć.</b> Zwykle zostaje jakiś kierunek, w którym można zejść niżej.</li><li><b>Nie trzeba najniższego punktu.</b> Wystarczy dolina, w której sieć dobrze radzi sobie z nowymi danymi.</li></ul>
<p>To obserwacje z praktyki i badań, a nie gwarancja. Nikt nie udowodnił, że nauka dużej sieci zawsze dojdzie do dobrego miejsca.</p>
<p>Skąd biorą się miski różnej głębokości i szerokości, sprawdzisz na jedenastu przykładach w <a href="#miski">Miskach błędu</a>.</p>
<h2>Od czego zależy kształt: ściąga</h2>
<table><tr><th>co zmieniasz</th><th>co się dzieje z krajobrazem</th></tr><tr><td><b>miara błędu</b></td><td>parabola, litera V albo dolina o nierównych bokach</td></tr><tr><td><b>dane</b></td><td>przesuwają dno, zmieniają stromość i wysokość dna</td></tr><tr><td><b>skala cech</b></td><td>miska robi się okrągła albo wąska</td></tr><tr><td><b>liczba wejść</b></td><td>więcej wymiarów, ale nadal jedna miska</td></tr><tr><td><b>podobne cechy</b></td><td>miska wydłuża się w rynnę</td></tr><tr><td><b>warstwy</b></td><td>wagi mnożą się przez siebie: wiele dolin i siodła</td></tr><tr><td><b>kolana</b></td><td>płaskie obszary i ostre krawędzie</td></tr><tr><td><b>tempo</b></td><td>nie zmienia krajobrazu, tylko drogę po nim</td></tr></table>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Wykres błędu w czasie nauki to ta dolina”. To dwa różne rysunki. Dolina pokazuje błąd dla każdej możliwej wagi, a wykres w czasie tylko wysokości miejsc, które kulka odwiedziła, jedno po drugim.</p></div>
<h2>To samo w Javie</h2>
<pre>// uczymy, dopóki nachylenie jest wyraźne; limit kroków chroni przed pętlą bez końca
double ucz(double[][] ptaki, double a, double tempo) {
    for (int krok = 0; krok &lt; 1000; krok++) {
        double suma = 0;
        for (double[] p : ptaki) {
            suma += 2 * (a * p[0] - p[1]) * p[0];
        }
        double nachylenie = suma / ptaki.length;
        if (Math.abs(nachylenie) &lt; 0.001) {
            break;              // płasko: dno, siodło albo płaskowyż
        }
        a -= tempo * nachylenie;
    }
    return a;
}</pre>
<h2>Źródła</h2>
<ul class="zrodla"><li>Dane: palmerpenguins (Horst, Hill, Gorman 2020), pomiary: Gorman, Williams, Fraser (2014), licencja CC0</li><li>Pomysł na przekrój w losowych kierunkach: H. Li i in., <a href="https://arxiv.org/abs/1712.09913">Visualizing the Loss Landscape of Neural Nets</a> (2018)</li></ul>`],
});
function krok4(s) { const g = G2(s.k, s.u, s.v); s.t.push([s.u, s.v]); s.u -= s.tempo * g[0]; s.v -= s.tempo * g[1]; }
}

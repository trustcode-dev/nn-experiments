{
const mx = N.mx, NIE = N.KOL[1], TAK = N.KOL[0];
// 9.1
const ys = (s, d = s.d, g = s.g) => { const n1 = mx(d + g), n2 = mx(d + g + s.b2); return { n1, n2, y: s.v1 * n1 + s.v2 * n2 }; }, trafS = s => [[0, 0], [1, 0], [0, 1], [1, 1]].filter(q => (ys(s, ...q).y > .5) === (q[0] !== q[1])).length;
// 9.2
const KARY = [['za ciepło', (t, w) => 5 * mx(t - 21), 'termometr'], ['za zimno', (t, w) => 5 * mx(21 - t), 'termometr'], ['za wilgotno', (t, w) => mx(w - 50), 'kropla'], ['za sucho', (t, w) => mx(50 - w), 'kropla']], pkt = (t, w) => 20 - KARY.reduce((a, k) => a + k[1](t, w), 0);
// 9.3
const DNI = ['', 'pon', 'wt', 'śr', 'czw', 'pt', 'sob', 'ndz'];
const kaw = (h, d) => { const a = [mx(h - 8), mx(8 - h), mx(h - 11), mx(11 - h), mx(h - 13.5), mx(13.5 - h), mx(d - 5), mx(6 - d)]; const w = [10 - 5 * a[0] - 5 * a[1] - 10 * a[6], 10 - 5 * a[2] - 5 * a[3] - 10 * a[7], 10 - 5 * a[4] - 5 * a[5] - 10 * a[6]].map(mx); return { a, w, y: w[0] + w[1] + w[2] }; };
const wyspy = (h, d) => Math.max(10 - 5 * Math.abs(h - 8) - 10 * mx(d - 5), 10 - 5 * Math.abs(h - 13.5) - 10 * mx(d - 5), 10 - 5 * Math.abs(h - 11) - 10 * mx(6 - d));
const godz = h => `${Math.floor(h)}:${h % 1 ? '30' : '00'}`;
// 9.4
const ZB = {
  komfort: { n: 'Pokój', x: [15, 27, 3], y: [20, 80, 15], xl: 'temperatura, °C', yl: 'wilgotność, %', tak: 'wygodnie', nie: 'niewygodnie', fn: (x, y) => pkt(x, y) > 0, ik: ['termometr', 'kropla'], c: ['temp.', 'wilg.'] },
  kwiat: { n: 'Kwiat', x: [0, 10, 2], y: [0, 10, 2], xl: 'godziny słońca', yl: 'podlewanie, szklanki na tydzień', tak: 'kwitnie', nie: 'marnieje', fn: (x, y) => x > 3 && y > 2.5 && y < 7.5 && !(x > 8 && y < 4.5), ik: ['slonce', 'kropla'], c: ['słońce', 'woda'] },
  kawiarnia: { n: 'Kawiarnia', x: [5, 18, 2], y: [.5, 7.5, 1], xl: 'godzina', yl: 'dzień', tak: 'tłoczno', nie: 'pusto', fn: (x, y) => kaw(x, y).y > 0, ik: ['zegar', 'kalendarz'], c: ['godzina', 'dzień'] } };
const PKT = {}; for (const k in ZB) { const z = ZB[k], r = N.los(5), D = []; while (D.length < 90) { const x = z.x[0] + r() * (z.x[1] - z.x[0]), y = k === 'kawiarnia' ? 1 + Math.floor(r() * 7) : z.y[0] + r() * (z.y[1] - z.y[0]), c = z.fn(x, y) ? 1 : 0; if (D.filter(d => d[2] === c).length < 45) D.push([x, y, c]); } PKT[k] = D; }
const uv = (k, x, y) => { const z = ZB[k]; return [(x - (z.x[0] + z.x[1]) / 2) / ((z.x[1] - z.x[0]) / 2), (y - (z.y[0] + z.y[1]) / 2) / ((z.y[1] - z.y[0]) / 2)]; };
const nowaSiec = s => { const r = N.los(s.los * 7919 + 13); s.h = []; for (let i = 0; i < s.H; i++) { const a = r() * 6.283, m = 1 + r() * 1.2, w = [m * Math.cos(a), m * Math.sin(a)]; s.h.push([w[0], w[1], -(w[0] * (r() * 1.6 - .8) + w[1] * (r() * 1.6 - .8)), (r() * 2 - 1) * .6]); } s.c = 0; s.n = 0; s.hist = []; };
const sumaU = (s, u, v) => { let z = s.c; for (const q of s.h) { const t = q[0] * u + q[1] * v + q[2]; if (t > 0) z += t * q[3]; } return z; };
const trafU = s => PKT[s.k].filter(d => (sumaU(s, ...uv(s.k, d[0], d[1])) > 0 ? 1 : 0) === d[2]).length;
const krokU = s => { const D = PKT[s.k], G = s.h.map(() => [0, 0, 0, 0]); let gc = 0, L = 0; for (const d of D) { const [u, v] = uv(s.k, d[0], d[1]); let z = s.c; const a = s.h.map(q => { const t = mx(q[0] * u + q[1] * v + q[2]); z += t * q[3]; return t; }), p = N.esy(z), e = (p - d[2]) / D.length; L -= Math.log(Math.max(1e-9, d[2] ? p : 1 - p)) / D.length; gc += e; s.h.forEach((q, i) => { if (a[i] > 0) { const t = e * q[3]; G[i][0] += t * u; G[i][1] += t * v; G[i][2] += t; G[i][3] += e * a[i]; } }); } if (s.n % (s.n < 100 ? 2 : 20) === 0) s.hist.push([s.n, L]); s.h.forEach((q, i) => q.forEach((_, j) => { q[j] -= G[i][j]; })); s.c -= gc; s.n++; };
const start = { k: 'komfort', H: 4, los: 1 }; nowaSiec(start);
Ksiazka.rozdzial('warstwy', {
  wstep: 'Jedna kreska dzieli mapę na dwie części i na tym koniec. Kilka kresek, zebranych przez następny neuron, zamyka kształty. Tak powstaje sieć.',
  tresc: [
    `<p>Światło na schodach ma dwa włączniki, na dole i na górze. Świeci, gdy są ustawione <b>różnie</b>. Zapiszmy je jako 0 i 1. Na mapie „świeci” leży w dwóch przeciwległych rogach, więc żadna prosta kreska nie oddzieli ich od „ciemno”.</p>
<p>Jeden neuron tu przegrywa, ile byś go nie uczył. Dwa neurony i trzeci, który zbiera ich wyniki, wygrywają. Neurony pośrodku tworzą <b>warstwę ukrytą</b>.</p>`,
    { przyklad: {
      id: 'schody', etap: 'reka', nazwa: 'Światło na schodach', rysunek: 'Schody z dwoma włącznikami i żarówką sterowaną przez sieć',
      pytanie: 'Pierwszy neuron liczy, ile włączników jest w górze: 0, 1 albo 2. Co musi zrobić drugi, żeby światło zgasło przy dwóch?',
      odpowiedz: 'Odezwać się tylko wtedy, gdy oba są w górze (b₂ = −1), i odjąć dwa razy tyle, ile dodał (v₂ = −2). Wtedy 1 · 2 − 2 · 1 = 0.',
      stan: { d: 1, g: 0, b2: 0, v1: 0, v2: 0 },
      suwaki: [['v1', 'v₁: waga neuronu 1', -4, 4, .5], ['b2', 'b₂: przesunięcie neuronu 2', -2, 2, .5], ['v2', 'v₂: waga neuronu 2', -4, 4, .5]],
      przyciski: [{ napis: c => 'Dół: ' + (c.s.d ? 'w górze' : 'w dole'), klik: c => { c.s.d ^= 1; }, wcisniety: c => c.s.d }, { napis: c => 'Góra: ' + (c.s.g ? 'w górze' : 'w dole'), klik: c => { c.s.g ^= 1; }, wcisniety: c => c.s.g }],
      obrazy: [['siec', 'Sieć dla tego ustawienia', 'Dwa włączniki, dwa neurony i światło', 'caly']],
      rysuj({ s, svg, o }) {
        const W = N.rozmiar(svg, 270), r = ys(s), sw = r.y > .5, ma = s.d !== s.g, n = 6, x0 = W * .2, kr = W * .6 / n, y0 = 236, wy = 24; let p = `M0 ${y0}H${x0.toFixed(1)}`;
        for (let i = 1; i <= n; i++) p += `V${y0 - i * wy}h${kr.toFixed(1)}`; p += `H${W}V270H0Z`;
        const wl = (x, y, v, t) => `<rect x="${x - 13}" y="${y - 22}" width="26" height="44" rx="6" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/><rect x="${x - 7}" y="${v ? y - 16 : y}" width="14" height="16" rx="3" fill="${v ? 'var(--knee)' : 'var(--soft)'}"/>` + N.napis(x, y + 38, t, 'middle');
        const zx = W * .4, zy = 46;
        svg.innerHTML = `<rect width="${W}" height="270" rx="10" fill="${sw ? 'light-dark(#fff1b8,#5a4a12)' : 'light-dark(#c9d8df,#0a222d)'}"/><path d="${p}" fill="var(--line)" stroke="var(--ink)" stroke-width="2"/>` + N.linia(zx, 0, zx, 20, 'var(--ink)', 2) + (sw ? N.kropka(zx, zy, 32, 'light-dark(#ffd84a,#ffd84a)', 'fill-opacity=".45"') : '') + N.kropka(zx, zy, 17, sw ? '#ffd84a' : 'var(--card)', 'stroke="var(--ink)" stroke-width="2"') + `<rect x="${zx - 7}" y="20" width="14" height="11" fill="var(--ink)"/>` + wl(W * .1, 170, s.d, 'dół') + wl(W * .9, 38, s.g, 'góra') + N.napis(zx, 98, sw === ma ? 'dobrze' : ma ? 'powinno świecić' : 'powinno być ciemno', 'middle', `font-weight:600;font-size:14px;fill:${sw === ma ? 'var(--ink)' : 'var(--hot)'}`);
        N.siec(o.siec, { podpisy: true, h: 200, max: 4, kolumny: [[{ n: 'dół', v: s.d, ikona: 'przelacznik' }, { n: 'góra', v: s.g, ikona: 'przelacznik' }], [{ v: r.n1, n: 'ile w górze', cicho: !r.n1 }, { v: r.n2, n: 'neuron 2', cicho: !r.n2 }], [{ n: sw ? 'świeci' : 'ciemno', v: r.y, wygrywa: sw }]], wagi: [[[1, 1], [1, 1]], [[s.v1, s.v2]]] });
      },
      rachunek: ({ s }) => `<p class="f">n₁ = max(0; dół + góra)</p><p class="f">n₂ = max(0; dół + góra${N.pm(s.b2)})</p><p class="f">y = ${N.f(s.v1)} · n₁ + ${N.p(s.v2)} · n₂</p><table class="licz"><tr><th>dół, góra</th><th>n₁</th><th>n₂</th><th>y</th><th>sieć</th><th>prawda</th></tr>${[[0, 0], [1, 0], [0, 1], [1, 1]].map(q => { const r = ys(s, ...q), a = r.y > .5, b = q[0] !== q[1]; return `<tr><td>${q.join(', ')}</td><td>${N.f(r.n1)}</td><td>${N.f(r.n2)}</td><td>${N.f(r.y)}</td><td>${a === b ? '' : '✗ '}${a ? 'świeci' : 'ciemno'}</td><td>${b ? 'świeci' : 'ciemno'}</td></tr>`; }).join('')}</table><p>Światło świeci, gdy y przekracza 0,5. <b>Trafione: ${trafS(s)} z 4</b></p>`,
      zadania: [
        { tresc: 'Bez neuronu 2 (v₂ = 0) traf 3 ustawienia z 4.', podpowiedz: 'Niech światło zapala się, gdy choć jeden włącznik jest w górze.', wniosek: 'Więcej się nie da. Jeden neuron rysuje jedną kreskę.', gotowe: ({ s }) => s.v2 === 0 && trafS(s) === 3 },
        { tresc: 'Traf wszystkie 4 ustawienia.', podpowiedz: 'Neuron 2 ma milczeć przy jednym włączniku, a przy dwóch skasować to, co dał neuron 1.', wniosek: 'To XOR, klasyczny przykład, od którego zaczyna się potrzeba warstw.', gotowe: ({ s }) => trafS(s) === 4 }],
    } },
    `<h2>Podział pracy</h2>
<p>Popatrz, kto co robi. Neurony ukryte zadają proste pytania: ile włączników w górze, czy oba. Ostatni neuron nie widzi włączników w ogóle, widzi tylko ich odpowiedzi. To ogólna zasada: <b>środkowe neurony mierzą, ostatni waży i decyduje</b>.</p>
<p>W następnym przykładzie neurony pilnują pokoju. Każdy zna jedną rzecz, na przykład „za ciepło”, i im gorzej, tym głośniej się odzywa.</p>`,
    { przyklad: {
      id: 'pokoj', etap: 'praca', nazwa: 'Komfort w pokoju: czterej strażnicy', rysunek: 'Mapa temperatury i wilgotności z rombem komfortu',
      pytanie: 'Każdy z czterech neuronów ma prostą, pionową albo poziomą kreskę. Skąd na mapie wzięły się skośne boki?',
      odpowiedz: 'Z sumowania kar. Im więcej punktów straci pokój za temperaturę, tym mniej zostaje na wilgotność. Granica to miejsca, w których suma kar wynosi równo 20.',
      stan: { t: 21, w: 50 },
      suwaki: [['t', 'temperatura, °C', 15, 27, .5], ['w', 'wilgotność, %', 20, 80, 1]],
      obrazy: [['cztery', 'Co widzi każdy strażnik', 'Cztery małe mapy, po jednej na neuron'], ['siec', 'Cała sieć', 'Dwie cechy, cztery neurony, wynik']],
      dotyk({ s }, x, y) { s.t = Math.round(x * 2) / 2; s.w = Math.round(y); },
      rysuj({ s, svg, o }) {
        const p = pkt(s.t, s.w);
        N.mapa(svg, { h: 330, x: [15, 27, 2], y: [20, 80, 10], xl: 'temperatura, °C', yl: 'wilgotność, %', tlo: (x, y) => { const z = pkt(x, y); return z > 0 ? [0, .12 + z / 45] : [1, Math.min(.5, -z / 90)]; }, rysuj: q => q.kontur(pkt, 'var(--hot)', 4) + N.kropka(q.X(s.t), q.Y(s.w), 9, 'var(--ink)', 'stroke="var(--card)" stroke-width="2.5"') });
        const W = N.rozmiar(o.cztery, 290), w = (W - 14) / 2; let t = '';
        KARY.forEach((k, i) => { const x0 = (i % 2) * (w + 14), y0 = Math.floor(i / 2) * 146 + 20, nn = 12; t += N.napis(x0, y0 - 6, `${k[0]}: ${N.f(k[1](s.t, s.w))}`, 'start', 'font-weight:600'); for (let a = 0; a < nn; a++) for (let b = 0; b < nn; b++) { const v = k[1](15 + a + .5, 20 + (b + .5) * 5); if (v > 0) t += `<rect x="${(x0 + a * w / nn).toFixed(1)}" y="${(y0 + 110 - (b + 1) * 110 / nn).toFixed(1)}" width="${(w / nn + .3).toFixed(1)}" height="${(110 / nn + .3).toFixed(1)}" fill="var(--neg)" fill-opacity="${(.08 + v / 38).toFixed(2)}"/>`; } t += `<rect x="${x0}" y="${y0}" width="${w}" height="110" fill="none" stroke="var(--line)"/>` + (i < 2 ? N.linia(x0 + w / 2, y0, x0 + w / 2, y0 + 110, 'var(--knee)', 2.5) : N.linia(x0, y0 + 55, x0 + w, y0 + 55, 'var(--knee)', 2.5)) + N.kropka(x0 + (s.t - 15) / 12 * w, y0 + 110 - (s.w - 20) / 60 * 110, 5, 'var(--ink)'); });
        o.cztery.innerHTML = t;
        N.siec(o.siec, { h: 290, max: 5, podpisy: true, kolumny: [[{ n: 'temp.', v: N.f(s.t), ikona: 'termometr' }, { n: 'wilg.', v: s.w, ikona: 'kropla' }], KARY.map(k => { const v = k[1](s.t, s.w); return { v, n: k[0], cicho: !v }; }), [{ n: p > 0 ? 'wygodnie' : 'źle', v: p, wygrywa: p > 0 }]], wagi: [[[5, 0], [-5, 0], [0, 1], [0, -1]], [[-1, -1, -1, -1]]], szerWynik: 82 });
      },
      rachunek: ({ s }) => `<p>Pokój dostaje na start 20 punktów. Każdy strażnik odejmuje swoje:</p><p class="f">20 − ${KARY.map(k => N.f(k[1](s.t, s.w))).join(' − ')} = ${N.f(pkt(s.t, s.w))}</p><p class="duzy">${pkt(s.t, s.w) > 0 ? 'Wygodnie' : 'Niewygodnie'}</p><p>Stopień odchyłki kosztuje 5 punktów, procent wilgotności 1 punkt.</p>`,
      zadania: [
        { tresc: 'Znajdź pokój, w którym odzywają się dwaj strażnicy, a mimo to jest wygodnie.', podpowiedz: 'Trochę za ciepło i trochę za wilgotno, ale razem mniej niż 20 punktów kary.', wniosek: 'Sieć nie liczy strażników, tylko sumę ich głosów.', gotowe: ({ s }) => KARY.filter(k => k[1](s.t, s.w) > 0).length === 2 && pkt(s.t, s.w) > 0 },
        { tresc: 'Stań dokładnie na granicy: 0 punktów.', podpowiedz: 'Na przykład 10 punktów kary za temperaturę i 10 za wilgotność.', wniosek: 'Każdy taki punkt leży na boku rombu.', gotowe: ({ s }) => pkt(s.t, s.w) === 0 }],
    } },
    `<h2>Dwie warstwy: wyspy</h2>
<p>Kawiarnia zapełnia się w trzech porach: na śniadanie i obiad w dni robocze oraz na brunch w weekend. Na mapie to trzy osobne wyspy. Jedna suma ich nie ogarnie, więc dokładamy drugą warstwę:</p>
<ul><li><b>warstwa 1</b> mierzy: o ile po ósmej, o ile przed ósmą, czy to weekend</li><li><b>warstwa 2</b> składa z tego po jednej wyspie</li><li><b>ostatni neuron</b> mówi: którakolwiek wyspa się odzywa, więc tłoczno</li></ul>`,
    { przyklad: {
      id: 'kawiarnia', etap: 'praca', nazwa: 'Kiedy w kawiarni jest tłoczno?', rysunek: 'Mapa godziny i dnia tygodnia z trzema wyspami tłoku',
      pytanie: 'Jest jedenasta. Czy będzie wolny stolik?',
      odpowiedz: 'Zależy od dnia. W środę o jedenastej jest pusto, bo to przerwa między śniadaniem a obiadem. W sobotę trwa brunch. Dopiero godzina i dzień razem dają odpowiedź.',
      stan: { h: 11, d: 3 },
      suwaki: [['h', 'godzina', 5, 18, .5], ['d', 'dzień: 1 pon … 7 ndz', 1, 7, 1]],
      obrazy: [['siec', 'Sieć z dwiema warstwami w środku', 'Dwie cechy, osiem neuronów, trzy wyspy i wynik', 'caly']],
      dotyk({ s }, x, y) { s.h = Math.round(x * 2) / 2; s.d = Math.max(1, Math.min(7, Math.round(y))); },
      rysuj({ s, svg, o }) {
        const r = kaw(s.h, s.d);
        N.mapa(svg, { h: 330, x: [5, 18, 2], y: [.5, 7.5, 1], yt: DNI, xl: 'godzina', yl: 'dzień', tlo: (x, y) => [0, kaw(x, y).y > 0 ? .1 + kaw(x, y).y / 20 : 0], rysuj: q => q.kontur(wyspy, 'var(--hot)', 3) + N.napis(q.X(8), q.Y(2.9), 'śniadanie', 'middle', 'font-weight:600') + N.napis(q.X(13.5), q.Y(2.9), 'obiad', 'middle', 'font-weight:600') + N.napis(q.X(11), q.Y(6.9), 'brunch', 'middle', 'font-weight:600') + N.kropka(q.X(s.h), q.Y(s.d), 9, 'var(--ink)', 'stroke="var(--card)" stroke-width="2.5"') });
        const nz = ['po 8:00', 'przed 8:00', 'po 11:00', 'przed 11:00', 'po 13:30', 'przed 13:30', 'weekend', 'roboczy'];
        N.siec(o.siec, { h: 8 * 54 + 10, max: 10, kolumny: [[{ n: 'godz.', v: godz(s.h), ikona: 'zegar' }, { n: 'dzień', v: DNI[s.d], ikona: 'kalendarz' }], r.a.map((v, i) => ({ v, n: nz[i], cicho: !v })), ['śniadanie', 'brunch', 'obiad'].map((n, i) => ({ v: r.w[i], n, cicho: !r.w[i] })), [{ n: r.y > 0 ? 'tłoczno' : 'pusto', v: r.y, wygrywa: r.y > 0 }]], wagi: [[[5, 0], [-5, 0], [5, 0], [-5, 0], [5, 0], [-5, 0], [0, 5], [0, -5]], [[-5, -5, 0, 0, 0, 0, -10, 0], [0, 0, -5, -5, 0, 0, 0, -10], [0, 0, 0, 0, -5, -5, -10, 0]], [[8, 8, 8]]], szerWynik: 74 });
      },
      rachunek({ s }) { const r = kaw(s.h, s.d), k = (a, b, c) => `10 − 5 · ${N.f(r.a[a] + r.a[b])} − 10 · ${N.f(r.a[c])}`; return `<p><b>${DNI[s.d]}, ${godz(s.h)}</b></p><p>śniadanie: max(0; ${k(0, 1, 6)}) = <b>${N.f(r.w[0])}</b></p><p>brunch: max(0; ${k(2, 3, 7)}) = <b>${N.f(r.w[1])}</b></p><p>obiad: max(0; ${k(4, 5, 6)}) = <b>${N.f(r.w[2])}</b></p><p class="duzy">${r.y > 0 ? 'Tłoczno' : 'Pusto'}</p><p>Blade neurony milczą. Zobacz, że „weekend” zniechęca naraz i śniadanie, i obiad: jeden pomiar służy kilku wyspom.</p>`; },
      zadania: [
        { tresc: 'Znajdź sobotnią godzinę, gdy jest tłoczno, choć w środę o tej samej porze jest pusto.', podpowiedz: 'Przerwa między śniadaniem a obiadem to pora brunchu.', wniosek: 'Ta sama godzina, inny dzień, inna odpowiedź. Cechy działają razem.', gotowe: ({ s }) => s.d === 6 && kaw(s.h, 6).y > 0 && kaw(s.h, 3).y === 0 },
        { tresc: 'Doprowadź wyspę „obiad” do pełnych 10 punktów.', podpowiedz: 'Żaden z jej strażników nie może się odzywać.', wniosek: 'Szczyt wyspy to miejsce, w którym milczą wszystkie jej kary.', gotowe: ({ s }) => kaw(s.h, s.d).w[2] === 10 }],
    } },
    `<h2>A teraz niech zrobi to sama</h2>
<p>Do tej pory wagi dobierał człowiek, żeby dało się je odczytać. W ostatnim przykładzie sieć dostaje 90 punktów z odpowiedziami i losowe wagi. Reszta to rozdziały 3, 6 i 8: kara, nachylenia wstecz, krok, i tak kilkaset razy.</p>
<p>Fioletowe kreski to zgięcia poszczególnych neuronów, różowa linia to granica całej sieci. Patrz, jak kreski wędrują w miejsca, w których są potrzebne.</p>`,
    { przyklad: {
      id: 'uczy-sie', etap: 'uczy', nazwa: 'Sieć uczy się sama', rysunek: 'Mapa z punktami, kreskami neuronów i granicą sieci',
      pytanie: 'Ilu neuronów potrzeba, żeby zamknąć jeden kształt na mapie: dwóch, trzech czy czterech?',
      odpowiedz: 'Co najmniej trzech, bo dopiero trzy kreski dają trójkąt. W praktyce lepiej dać kilka więcej: sieć z zapasem rzadziej utyka na pechowym starcie.',
      stan: start,
      suwaki: [['H', 'neurony w warstwie ukrytej', 2, 16, 1]],
      poZmianie(c) { c.stop(); nowaSiec(c.s); },
      przyciski: [...Object.keys(ZB).map(k => ({ napis: ZB[k].n, klik: c => { c.stop(); c.s.k = k; nowaSiec(c.s); }, wcisniety: c => c.s.k === k })), { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { for (let i = 0; i < Math.min(16, 1 + c.s.n / 20); i++) krokU(c.s); return c.s.n < 4000; }, 50) }, { napis: 'Inny los', klik: c => { c.stop(); c.s.los++; nowaSiec(c.s); } }],
      obrazy: [['siec', 'Wagi na żywo', 'Schemat sieci z wagami'], ['blad', 'Średnia kara', 'Kara w czasie nauki']],
      rysuj({ s, svg, o }) {
        const z = ZB[s.k], fn = (x, y) => sumaU(s, ...uv(s.k, x, y)), sx = (z.x[1] - z.x[0]) / 2, sy = (z.y[1] - z.y[0]) / 2, mxx = (z.x[0] + z.x[1]) / 2, my = (z.y[0] + z.y[1]) / 2;
        N.mapa(svg, { h: 350, x: z.x, y: z.y, xl: z.xl, yl: z.yl, yt: s.k === 'kawiarnia' ? DNI : null, tlo: (x, y) => { const p = N.esy(fn(x, y)); return [p > .5 ? 0 : 1, Math.abs(p - .5) * .6]; }, rysuj: q => s.h.map(h => q.prosta(h[0] / sx, h[1] / sy, h[2] - h[0] * mxx / sx - h[1] * my / sy, 'var(--knee)', 1.6, 'stroke-dasharray="6 4"')).join('') + q.kontur(fn, 'var(--hot)', 4) + PKT[s.k].map(d => N.znak(d[2] ? 0 : 1, q.X(d[0]), q.Y(d[1]), 4.5)).join('') });
        N.siec(o.siec, { h: Math.max(190, s.H * (s.H > 8 ? 26 : 46)), kolumny: [[{ n: z.c[0], ikona: z.ik[0] }, { n: z.c[1], ikona: z.ik[1] }], s.h.map((_, i) => s.H > 8 ? { v: '' } : { v: String(i + 1) }), [{ n: z.tak }]], wagi: [s.h.map(h => [h[0], h[1]]), [s.h.map(h => h[3])]], szerWynik: 84 });
        N.historia(o.blad, s.hist);
      },
      rachunek: ({ s }) => `<p class="duzy">Trafione: ${trafU(s)} z 90</p><p>Kroki: ${s.n}. Wag i przesunięć: ${s.H} · 4 + 1 = <b>${s.H * 4 + 1}</b>.</p><p>Kółka: ${ZB[s.k].tak}. Kwadraty: ${ZB[s.k].nie}.</p><p>Na schemacie fioletowa kreska to waga dodatnia, pomarańczowa ujemna, a grubość to siła. Dane są wymyślone, nauka jest prawdziwa.</p>`,
      zadania: [
        { tresc: 'Pokój: naucz sieć trafiać co najmniej 88 z 90 punktów.', podpowiedz: 'Cztery neurony wystarczą. Naciśnij Run i poczekaj kilkaset kroków.', wniosek: 'Nikt nie powiedział jej o rombie. Sama ustawiła kreski wokół grupy.', gotowe: ({ s }) => s.k === 'komfort' && trafU(s) >= 88 },
        { tresc: 'Kwiat: pokaż, że dwa neurony to za mało. Niech uczą się co najmniej 800 kroków.', podpowiedz: 'Ustaw 2 neurony, wybierz „Kwiat” i naciśnij Run.', wniosek: 'Dwie kreski nie zamkną kształtu z trzech stron. Tu nie pomoże ani czas, ani tempo.', gotowe: ({ s }) => s.k === 'kwiat' && s.H === 2 && s.n >= 800 && trafU(s) < 88 }],
    } },
    `<p>Spróbuj też kawiarni. Jedna warstwa ukryta potrzebuje do niej kilkunastu neuronów i tysięcy kroków, a i tak często zostaje kilka pomyłek. Dwie warstwy z poprzedniego przykładu załatwiły sprawę dwunastoma neuronami. Głębokość pozwala używać tych samych pomiarów wiele razy.</p>
<p>Jak wygląda błąd takiej sieci z lotu ptaka, pokazuje <a href="#przyklad-przekroj">Przekrój przez krajobraz sieci</a>. Trójkąty, koła i ramki złożysz sam w <a href="#figury">Figurach z prostych</a>. Jeden problem przeprowadzony od rysunku do programu znajdziesz w <a href="#kolka">Kółkach i kwadracikach</a>.</p>
<h2>To samo w Javie</h2>
<pre>double[] warstwa(double[] wejscie, double[][] wagi, double[] b) {
    double[] wynik = new double[wagi.length];
    for (int j = 0; j &lt; wagi.length; j++) {
        double z = b[j];
        for (int i = 0; i &lt; wejscie.length; i++) {
            z += wagi[j][i] * wejscie[i];
        }
        wynik[j] = Math.max(0, z);
    }
    return wynik;
}
// sieć = warstwa(warstwa(cechy, W1, b1), W2, b2) i suma na końcu</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Każdy neuron po nauce znaczy coś konkretnego”. W naszych ręcznych sieciach tak. Po nauce często żaden neuron osobno nie ma nazwy, sens ma dopiero ich suma.</p></div>`],
  zabierasz: '<p><b>Warstwa ukryta</b> zamienia cechy na użyteczne pomiary, a następna składa z nich kształty: kreski, potem wyspy, potem całe mapy.</p><p>Wszędzie były jednak dwie odpowiedzi: tak albo nie. Świat zwykle ma ich więcej.</p>',
  pojecia: [['XOR', 'Zadanie „dokładnie jedno z dwóch”. Najprostsze, którego nie rozwiąże jeden neuron.'], ['Głębokość sieci', 'Liczba warstw. Głębsza sieć składa prostsze kształty w bardziej złożone.'], ['Szerokość warstwy', 'Liczba neuronów w warstwie. Każdy dokłada jedną kreskę zgięcia.']],
  wzory: [['Warstwa', 'aⱼ = max(0; suma po i z wⱼᵢ · xᵢ + bⱼ)']],
});
}

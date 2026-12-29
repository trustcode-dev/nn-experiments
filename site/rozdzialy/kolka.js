// Jeden problem od A do Z: kółka w środku, kwadraciki dookoła.
{
const DANE = [[3, 3, 1], [4, 3.2, 1], [3.5, 4, 1], [1, 1, 0], [3.5, 1.2, 0], [6, 1, 0], [6.2, 3, 0], [6, 5.5, 0], [3.6, 6, 0], [1.2, 5.6, 0], [.8, 3.2, 0], [5.4, 4.6, 0], [1.8, 4.6, 0]];
const OB = 'stroke="var(--card)" stroke-width="2.5"', Z7 = [0, 7, 1], ogr = t => Math.max(0, Math.min(1, t)), zao = v => Math.round(v * 10) / 10, znaki = q => DANE.map(d => N.znak(d[2] ? 0 : 1, q.X(d[0]), q.Y(d[1]), 7)).join('');
const TROJ = [[2, 2.2], [5.2, 2.2], [3.5, 5.2]], MARG = .02;
// boki wielokąta wypukłego: [w₁, w₂, b], skarga dodatnia na zewnątrz
const otoczka = P => { const p = [...P].sort((a, b) => a[0] - b[0] || a[1] - b[1]), kr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), pol = q => { const h = []; for (const v of q) { while (h.length > 1 && kr(h[h.length - 2], h[h.length - 1], v) <= 1e-9) h.pop(); h.push(v); } h.pop(); return h; }; return [...pol(p), ...pol([...p].reverse())]; };
const boki = P => P.map((a, i) => { const b = P[(i + 1) % P.length], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, w = [dy / d, -dx / d]; return { a, b, dx, dy, d, w, p: -(w[0] * a[0] + w[1] * a[1]) }; });
const sumy = (B, x, y) => B.map(q => q.w[0] * x + q.w[1] * y + q.p), wyn = (B, x, y) => MARG - sumy(B, x, y).reduce((s, z) => s + N.mx(z), 0);
const tlo = f => (x, y) => { const v = f(x, y); return v > 0 ? [0, .45] : [1, Math.min(.36, .14 - v / 20)]; };
const siecB = (svg, B, x, y) => { const z = sumy(B, x, y); N.tablica(svg, { we: [['x₁', x], ['x₂', y]], ne: B.map((q, i) => ({ w: q.w, z: z[i], a: N.mx(z[i]), n: 'bok ' + (i + 1) })), v: B.map(() => -1), b: MARG, wynik: wyn(B, x, y), tryb: 'kol', tak: 'kółko', nie: 'kwadrat' }); };
const prosta = q => `${N.f(q.w[0])} · x₁${N.pm(+q.w[1].toFixed(2))} · x₂${N.pm(+q.p.toFixed(2))}`;

const P1 = { przyklad: (() => {
  const zBoku = s => Math.round(((Math.atan2(s.w2, s.w1) * 180 / Math.PI) + 360) % 360), widok = (c, obr, poch) => { c.stop(); Object.assign(c.s, { obr, poch }); }, przyBoku = s => s.poch <= 5 && Math.abs(Math.sin((s.obr - zBoku(s)) * Math.PI / 180)) < .1;
  const z = (s, x, y) => s.w1 * x + s.w2 * y + s.b, wy = s => DANE.filter(d => (z(s, d[0], d[1]) <= 0) === !!d[2]).length, skarg = (s, e) => DANE.filter(d => d[2] === e && z(s, d[0], d[1]) > 0).length;
  return {
    id: 'jeden-neuron', etap: 'reka', nazwa: 'Jeden neuron to jeden bok', rysunek: 'Twoje kółka i kwadraciki z jedną prostą',
    pytanie: 'Kolano ma dwa ramiona. Czy to nie są już dwa boki trójkąta?', odpowiedz: 'Nie. Ramiona kolana widać dopiero z boku, bo jedno z nich idzie w górę, w stronę wyniku. Na płaszczyźnie wejść zostaje po nim tylko linia zgięcia: jedna prosta. Naciśnij „Przechyl powoli” i patrz na różową linię.',
    stan: { w1: 1, w2: 0, b: -5, obr: 325, poch: 30, bok: 0, gora: 0 }, suwaki: [['w1', 'waga przy x₁', -2, 2, .1], ['w2', 'waga przy x₂', -2, 2, .1], ['b', 'b: przesunięcie', -12, 12, .2], ['poch', 'skąd patrzysz: 0° z boku, 90° z góry', 0, 90, 1], ['obr', 'obrót kartki dookoła, °', 0, 360, 1]],
    poZmianie(c, k) { if (k === 'poch' || k === 'obr') c.stop(); },
    przyciski: [{ napis: 'Z boku: kolano', klik: c => widok(c, zBoku(c.s), 0), wcisniety: ({ s }) => przyBoku(s) }, { napis: 'Z góry: prosta', klik: c => widok(c, 0, 90), wcisniety: ({ s }) => s.poch === 90 }, { napis: c => c.biegnie ? 'Pauza' : 'Przechyl powoli', klik: c => { if (c.biegnie) return c.stop(); widok(c, zBoku(c.s), 0); const kier = c.s.obr > 180 ? 360 : 0, st = c.s.obr; c.biegnij(() => { c.s.poch = Math.min(90, c.s.poch + 2); c.s.obr = Math.round(st + (kier - st) * c.s.poch / 90) % 360; return c.s.poch < 90; }, 60); } }],
    obrazy: [['kartka', 'Ten sam neuron jako kartka, którą możesz przechylić', 'Zgięta kartka nad płaszczyzną wejść', 'caly']],
    rysuj({ s, svg, o }) {
      N.mapa(svg, { h: 350, x: Z7, y: Z7, xl: 'x₁', yl: 'x₂', tlo: (x, y) => [2, ogr(z(s, x, y) / 9) * .6], rysuj: q => q.prosta(s.w1, s.w2, s.b, 'var(--hot)', 4) + znaki(q) });
      if (przyBoku(s)) s.bok = 1; if (s.poch >= 85) s.gora = 1;
      // x₂ odwrócone, żeby widok z góry zgadzał się z mapą powyżej
      const W = N.rozmiar(o.kartka, 330), R = N.rzut(W, s.obr, Math.min(205, W * .6), 215 - 55 * Math.sin(s.poch * Math.PI / 180), 130, s.poch), P = (x, y, h) => R(x, 1 - y, h), mz = 1.02 * Math.max(3, ...[[0, 0], [7, 0], [0, 7], [7, 7]].map(q => z(s, ...q))), h = (x, y) => N.mx(z(s, 7 * x, 7 * y)) / mz; P.gl = (x, y) => R.gl(x, 1 - y);
      const pkt = []; for (const u of [0, 7]) { if (s.w2) pkt.push([u, -(s.w1 * u + s.b) / s.w2]); if (s.w1) pkt.push([-(s.w2 * u + s.b) / s.w1, u]); } const lz = pkt.filter(p => p.every(v => v >= -1e-9 && v <= 7 + 1e-9)).sort((a, b) => a[0] - b[0] || a[1] - b[1]), k = lz.length > 1 ? [lz[0], lz[lz.length - 1]].map(p => P(p[0] / 7, p[1] / 7, 0)) : null;
      // widoczny brzeg kartki: patrząc dokładnie z boku, wszystkie cztery krawędzie zlewają się w jedno kolano
      const brzeg = s.poch > 25 ? '' : [t => [t, 0], t => [t, 1], t => [0, t], t => [1, t]].map(e => `<polyline points="${Array.from({ length: 57 }, (_, i) => e(i / 56)).map(q => P(q[0], q[1], h(...q)).map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="var(--knee)" stroke-width="${s.poch < 8 ? 6 : 2}" stroke-linejoin="round" stroke-linecap="round"/>`).join('');
      const nap = (x, y, t) => N.napis(...P(x, y, 0), t, 'middle', 'font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:4px');
      o.kartka.innerHTML = N.plat(P, h, q => Math.max(...q) > 0 ? 'var(--knee)' : 'var(--line)', 20).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('') + brzeg + (k ? N.linia(...k[0], ...k[1], 'var(--hot)', 5, 'stroke-linecap="round"') + (Math.hypot(k[0][0] - k[1][0], k[0][1] - k[1][1]) < 12 ? N.kropka(...k[0], 7, 'var(--hot)', OB) : '') : '') + DANE.map(d => { const u = h(d[0] / 7, d[1] / 7); return u < 1 ? N.znak(d[2] ? 0 : 1, ...P(d[0] / 7, d[1] / 7, u), 5) : ''; }).join('') + (s.poch < 8 ? '' : nap(.5, -.1, 'x₁')) + (s.poch < 8 ? '' : nap(-.08, .5, 'x₂')) + N.napis(2, 16, s.poch < 12 ? przyBoku(s) ? 'Z boku: kolano. W górę rośnie wynik.' : 'Z boku, ale krzywo. Naciśnij „Z boku”.' : s.poch > 78 ? 'Z góry: z kolana została prosta.' : 'Z ukosa: różowa linia to zgięcie.', 'start', 'fill:var(--soft)');
    },
    rachunek: ({ s }) => `<p class="f">max(0; ${N.f(s.w1)} · x₁${N.pm(s.w2)} · x₂${N.pm(s.b)})</p><p>Różowa kreska to miejsca, w których środek wynosi zero. Po fioletowej stronie neuron się odzywa.</p><table class="licz"><tr><th></th><th>neuron milczy</th><th>odzywa się</th></tr><tr><td>kółka</td><td>${3 - skarg(s, 1)}</td><td>${skarg(s, 1)}</td></tr><tr><td>kwadraciki</td><td>${10 - skarg(s, 0)}</td><td>${skarg(s, 0)}</td></tr></table><p>Gdyby cisza znaczyła „kółko”, dobrych odpowiedzi byłoby <b>${wy(s)} z 13</b>.</p>`,
    zadania: [
      { tresc: 'Ustaw prostą tak, żeby przy wszystkich kółkach była cisza, a odezwało się co najmniej 5 kwadracików.', podpowiedz: 'Spróbuj wag 1 i 0,5, a potem przesuwaj b.', wniosek: 'Jeden bok potrafi odciąć tylko kwadraciki z jednej strony. Reszta leży po tej samej stronie co kółka.', gotowe: ({ s }) => !skarg(s, 1) && skarg(s, 0) >= 5 },
      { tresc: 'Odwróć stronę, po której neuron się odzywa, i nadal nie ruszaj kółek: odetnij kwadraciki z lewej.', podpowiedz: 'Ujemna waga przy x₁, zero przy x₂ i dodatnie b.', wniosek: 'To jest drugi bok. Widać już, że trzeba ich kilku naraz.', gotowe: ({ s }) => s.w1 < 0 && !skarg(s, 1) && skarg(s, 0) >= 3 && z(s, .8, 3.2) > 0 },
      { tresc: 'Obejrzyj kartkę dokładnie z boku i dokładnie z góry.', podpowiedz: 'Przyciski „Z boku” i „Z góry” albo „Przechyl powoli”.', wniosek: 'Kolano i prosta to jedno zgięcie. Zmieniło się tylko miejsce, z którego patrzysz.', gotowe: ({ s }) => !!s.bok && !!s.gora }],
  };
})() };
const P2 = { przyklad: (() => {
  const START = { 3: TROJ, 4: [[2.1, 2.1], [5, 2.1], [5, 5], [2.1, 5]], 6: [[3.5, 1.9], [5, 2.6], [5, 4.3], [3.5, 5.3], [2.1, 4.2], [2.1, 2.6]] }, B = s => boki(otoczka(s.R)), dobrze = s => { const b = B(s); return DANE.filter(d => (wyn(b, d[0], d[1]) > 0) === !!d[2]).length; }, wybierz = s => { s.rx = s.R[s.k - 1][0]; s.ry = s.R[s.k - 1][1]; };
  return {
    id: 'rysunek-w-siec', etap: 'reka', nazwa: 'Rysujesz figurę, dostajesz sieć', rysunek: 'Kółka, kwadraciki i figura z rogami, które można przesuwać', naglowek: 'Z rysunku na wagi',
    pytanie: 'Narysowałeś trójkąt wokół kółek. Skąd wziąć wagi neuronów?', odpowiedz: 'Z równań boków. Dwa rogi wyznaczają prostą, a współczynniki tej prostej to od razu dwie wagi i przesunięcie.',
    stan: { n: 3, R: [[1.2, 2.4], [5.6, 2.4], [3.4, 3.7]], k: 1, rx: 1.2, ry: 2.4, bok: 1 },
    suwaki: [['bok', 'pokaż rachunek dla boku', 1, 6, 1], ['k', 'róg, który przesuwasz', 1, 6, 1], ['rx', 'róg: x₁', 0, 7, .1], ['ry', 'róg: x₂', 0, 7, .1]],
    poZmianie(c, k) { const s = c.s; if (k === 'k') { s.k = Math.min(s.k, s.R.length); wybierz(s); } if (k === 'rx' || k === 'ry') s.R[s.k - 1] = [s.rx, s.ry]; },
    przyciski: [[3, 'Trójkąt'], [4, 'Czworokąt'], [6, 'Sześciokąt']].map(([n, t]) => ({ napis: t, klik: c => { c.s.n = n; c.s.R = JSON.parse(JSON.stringify(START[n])); c.s.k = 1; c.s.bok = 1; wybierz(c.s); }, wcisniety: c => c.s.n === n })),
    dotyk(c, x, y) { const s = c.s; let b = 0; s.R.forEach((r, i) => { if (Math.hypot(r[0] - x, r[1] - y) < Math.hypot(s.R[b][0] - x, s.R[b][1] - y)) b = i; }); s.k = b + 1; s.R[b] = [zao(x), zao(y)]; wybierz(s); },
    obrazy: [['siec', 'Gotowa sieć dla środka kółek (3,5; 3,4)', 'Schemat sieci zbudowanej z figury', 'caly']],
    rysuj({ s, svg, o }) {
      const b = B(s), ak = Math.min(s.bok, b.length) - 1; N.mapa(svg, { h: 370, x: Z7, y: Z7, xl: 'x₁', yl: 'x₂', tlo: tlo((x, y) => wyn(b, x, y)), rysuj: q => b.map((e, i) => q.prosta(e.w[0], e.w[1], e.p, i === ak ? 'var(--hot)' : 'var(--knee)', i === ak ? 2.5 : 1.3, 'stroke-dasharray="6 4"') + N.linia(q.X(e.a[0]), q.Y(e.a[1]), q.X(e.b[0]), q.Y(e.b[1]), i === ak ? 'var(--hot)' : 'var(--knee)', 4)).join('') + znaki(q) + s.R.map((r, i) => N.kropka(q.X(r[0]), q.Y(r[1]), i === s.k - 1 ? 10 : 7, 'var(--ink)', OB)).join('') });
      siecB(o.siec, b, 3.5, 3.4);
    },
    rachunek({ s }) {
      const b = B(s), i = Math.min(s.bok, b.length) - 1, q = b[i], p = v => v.map(t => N.f(t, 1)).join('; '), n = b.length;
      return `<p>Bok ${i + 1}: od rogu (${p(q.a)}) do rogu (${p(q.b)}).</p><p><b>1. Kierunek boku:</b> (${N.f(q.dx, 1)}; ${N.f(q.dy, 1)}), długość ${N.f(q.d)}.</p><p><b>2. Wagi:</b> zamień liczby miejscami, drugiej zmień znak i podziel przez długość. To kierunek w poprzek boku, na zewnątrz:<br>(${N.f(q.w[0])}; ${N.f(q.w[1])})</p><p><b>3. Przesunięcie:</b> na samym boku ma wyjść zero, więc wstaw róg:<br>b = −(${N.f(q.w[0])} · ${N.f(q.a[0], 1)}${N.pm(+q.w[1].toFixed(2))} · ${N.f(q.a[1], 1)}) = ${N.f(q.p)}</p><p class="f" style="font-size:17px">max(0; ${prosta(q)})</p><p>Sieć: 2 wejścia, <b>${n}</b> neurony${n > 4 ? '/ów' : ''} na boki, 1 na wyniku. Liczb do ustawienia: ${n} · 3 + ${n} + 1 = <b>${4 * n + 1}</b>.</p><p class="duzy">Dobrze: ${dobrze(s)} z 13</p>${n < s.R.length ? '<p><b>Jeden róg wpadł do środka</b>, czyli figura ma wcięcie. Taki róg pomijamy. Figurę z wcięciem trzeba złożyć z dwóch (<a href="#przyklad-dwie-figury">Litera L</a>).</p>' : ''}`.replace('neurony/ów', 'neuronów');
    },
    zadania: [
      { tresc: 'Przesuń rogi trójkąta tak, żeby wszystkie 13 punktów było po dobrej stronie.', podpowiedz: 'Dotknij mapy: najbliższy róg przeskoczy w to miejsce. Górny róg musi iść wyżej.', wniosek: 'Trzy neurony na boki i jeden na wyniku. Masz gotową sieć bez żadnej nauki.', gotowe: ({ s }) => s.n === 3 && B(s).length === 3 && dobrze(s) === 13 },
      { tresc: 'Zrób to samo czworokątem i sprawdź, ile liczb przybyło.', podpowiedz: 'Przycisk „Czworokąt”.', wniosek: 'Każdy dodatkowy bok to cztery liczby: dwie wagi, przesunięcie i waga do wyniku.', gotowe: ({ s }) => s.n === 4 && B(s).length === 4 && dobrze(s) === 13 }],
  };
})() };
const BT = boki(TROJ);
const P3 = { przyklad: {
  id: 'punkt-przez-siec', etap: 'praca', nazwa: 'Punkt po punkcie przez sieć', rysunek: 'Trójkąt i wybrany punkt', naglowek: 'Cały rachunek dla tego punktu',
  pytanie: 'Sieć nie widzi kółek ani kwadracików. Co właściwie dostaje na wejściu?', odpowiedz: 'Dwie liczby: położenie punktu w poziomie i w pionie. Kształt znaczka to etykieta, czyli poprawna odpowiedź, z którą porównujemy wynik.',
  stan: { i: 1, byly: [1] }, suwaki: [['i', 'który punkt', 1, 13, 1]], poZmianie(c) { if (!c.s.byly.includes(c.s.i)) c.s.byly.push(c.s.i); },
  przyciski: [{ napis: 'Następny punkt', klik: ({ s }) => { s.i = s.i % 13 + 1; if (!s.byly.includes(s.i)) s.byly.push(s.i); } }], obrazy: [['siec', 'Ten punkt w sieci', 'Schemat sieci z liczbami dla wybranego punktu', 'caly']],
  dotyk({ s }, x, y) { let b = 0; DANE.forEach((d, i) => { if (Math.hypot(d[0] - x, d[1] - y) < Math.hypot(DANE[b][0] - x, DANE[b][1] - y)) b = i; }); s.i = b + 1; if (!s.byly.includes(s.i)) s.byly.push(s.i); },
  rysuj({ s, svg, o }) { const d = DANE[s.i - 1]; N.mapa(svg, { h: 350, x: Z7, y: Z7, xl: 'x₁', yl: 'x₂', tlo: tlo((x, y) => wyn(BT, x, y)), rysuj: q => BT.map((e, i) => q.prosta(e.w[0], e.w[1], e.p, sumy(BT, d[0], d[1])[i] > 0 ? 'var(--neg)' : 'var(--knee)', 2, 'stroke-dasharray="6 4"')).join('') + znaki(q) + `<circle cx="${q.X(d[0]).toFixed(1)}" cy="${q.Y(d[1]).toFixed(1)}" r="14" fill="none" stroke="var(--hot)" stroke-width="3"/>` }); siecB(o.siec, BT, d[0], d[1]); },
  rachunek({ s }) { const d = DANE[s.i - 1], z = sumy(BT, d[0], d[1]), w = wyn(BT, d[0], d[1]), ok = (w > 0) === !!d[2]; return `<p><b>Wejście:</b> x₁ = ${N.f(d[0])}, x₂ = ${N.f(d[1])}</p>${BT.map((q, i) => `<p><b>Bok ${i + 1}:</b> ${N.f(q.w[0])} · ${N.f(d[0])}${N.pm(+q.w[1].toFixed(2))} · ${N.f(d[1])}${N.pm(+q.p.toFixed(2))} = ${N.f(z[i])}<br>po kolanie: <b>${N.f(N.mx(z[i]))}</b> ${z[i] > 0 ? '(skarga: za tym bokiem)' : '(cisza)'}</p>`).join('')}<p class="f">0,02 − ${z.map(v => N.f(N.mx(v))).join(' − ')} = ${N.f(w)}</p><p class="duzy">Sieć: ${w > 0 ? 'kółko' : 'kwadracik'}</p><p>Etykieta: ${d[2] ? 'kółko' : 'kwadracik'}, więc <b>${ok ? 'dobrze' : 'źle'}</b>. Obejrzane punkty: ${s.byly.length} z 13.</p>`; },
  zadania: [
    { tresc: 'Znajdź kwadracik, na który skarżą się dwa boki naraz.', podpowiedz: 'Szukaj za rogiem trójkąta.', wniosek: 'Wystarczyłaby jedna skarga. Dwie znaczą tylko, że punkt minął dwa boki.', gotowe: ({ s }) => sumy(BT, ...DANE[s.i - 1]).filter(v => v > 0).length === 2 },
    { tresc: 'Obejrzyj wszystkie 13 punktów.', podpowiedz: 'Przycisk „Następny punkt”.', wniosek: 'Ten sam rachunek i te same 13 liczb dla każdego punktu. Zmieniają się tylko wejścia.', gotowe: ({ s }) => s.byly.length === 13 }],
} };
const RE = [N.mx, z => z > 0 ? 1 : 0, 2], DC = DANE.map(d => [d[0] - 3.5, d[1] - 3.5, d[2]]), trafione = m => DC.filter(d => (m.przod(d) > 0) === !!d[2]).length;
const P4 = { przyklad: (() => {
  let S = null, kl = ''; const siec = s => { const k = [s.H, s.los].join(); if (kl !== k || !S || S.n > s.n) { S = { n: 0, m: N.mlp([2, s.H, 1], RE, s.los), h: [] }; S.h.push([0, S.m.strata(DC)]); kl = k; } while (S.n < s.n) { S.m.krok(DC, .03, true); S.n++; if (S.n % 5 === 0) S.h.push([S.n, S.m.strata(DC)]); } return S; };
  const proby = H => { let n = 0; for (let l = 1; l <= 20; l++) { const m = N.mlp([2, H, 1], RE, l); for (let t = 0; t < 1500; t++) m.krok(DC, .03, true); if (trafione(m) === 13) n++; } return n; }, zeruj = c => { c.stop(); c.s.n = 0; };
  return {
    id: 'niech-sama', etap: 'wszystkie', nazwa: 'Niech sieć sama znajdzie boki', rysunek: 'Proste neuronów wędrujące w czasie nauki', naglowek: 'Przebieg nauki',
    pytanie: 'Wystarczą trzy neurony, bo trójkąt ma trzy boki. Czy sieć z trzema zawsze się nauczy?', odpowiedz: 'Nie zawsze. Na 20 losowych startów udaje się 14 razy. Sieć z zapasem uczy się pewniej, choć w teorii go nie potrzebuje.',
    stan: { H: 3, n: 0, los: 4, px: 3.4, py: 3.4, pr: {} }, suwaki: [['H', 'neurony ukryte', 1, 6, 1], ['px', 'nowy punkt: x₁', 0, 7, .1], ['py', 'nowy punkt: x₂', 0, 7, .1]], poZmianie(c, k) { if (k === 'H') zeruj(c); },
    przyciski: [{ napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { c.s.n += c.s.n < 40 ? 1 : 4; return c.s.n < 600; }, 60) }, { napis: 'Inny los', klik: c => { zeruj(c); c.s.los = c.s.los % 20 + 1; } }, { napis: c => `20 prób z ${c.s.H} neuron${c.s.H === 1 ? 'em' : 'ami'}`, klik: c => { c.stop(); c.s.pr = { ...c.s.pr, [c.s.H]: proby(c.s.H) }; } }],
    dotyk(c, x, y) { Object.assign(c.s, { px: zao(x), py: zao(y) }); }, obrazy: [['siec', 'Wagi na żywo, policzone dla nowego punktu', 'Schemat uczonej sieci', 'caly'], ['blad', 'Błąd w czasie nauki', 'Średnia kara w kolejnych krokach', 'caly']],
    rysuj({ s, svg, o }) {
      const q0 = siec(s), W = q0.m.W, f = (x, y) => q0.m.przod([x - 3.5, y - 3.5]), b = i => W[0].b[i] - 3.5 * (W[0].w[i][0] + W[0].w[i][1]);
      N.mapa(svg, { h: 370, x: Z7, y: Z7, xl: 'x₁', yl: 'x₂', tlo: (x, y) => { const p = N.esy(f(x, y)); return [p > .5 ? 0 : 1, Math.abs(p - .5) * .85]; }, rysuj: q => W[0].w.map((w, i) => q.prosta(w[0], w[1], b(i), 'var(--knee)', 2, 'stroke-dasharray="6 4"')).join('') + q.kontur(f, 'var(--hot)', 4) + znaki(q) + N.kropka(q.X(s.px), q.Y(s.py), 11, 'var(--ink)', OB) + N.napis(q.X(s.px), q.Y(s.py) + 5, '?', 'middle', 'font-weight:700;fill:var(--inv)') });
      const z = W[0].w.map((w, i) => w[0] * s.px + w[1] * s.py + b(i)); N.tablica(o.siec, { we: [['x₁', s.px], ['x₂', s.py]], ne: W[0].w.map((w, i) => ({ w, z: z[i], a: N.mx(z[i]), n: 'neuron ' + (i + 1) })), v: W[1].w[0], b: W[1].b[0], wynik: f(s.px, s.py), tryb: 'kol', tak: 'kółko', nie: 'kwadrat' }); N.historia(o.blad, q0.h);
    },
    rachunek({ s }) { const q = siec(s), p = N.esy(q.m.przod([s.px - 3.5, s.py - 3.5])), pr = Object.entries(s.pr); return `<p>Krok <b>${s.n}</b>, losowanie nr ${s.los}. Liczb do nauczenia: ${s.H} · 3 + ${s.H} + 1 = <b>${4 * s.H + 1}</b>.</p><p class="duzy">Dobrze: ${trafione(q.m)} z 13</p><p>Nowy punkt „?” bez etykiety (${N.f(s.px)}; ${N.f(s.py)}): szansa na kółko <b>${N.procent(p)}</b>.</p><p>Sieć nie musi trzymać się umowy „cisza to środek”. Wybiera sama, po której stronie neuron się odzywa.</p>${pr.length ? `<table class="licz"><tr><th>neurony</th><th>udane próby</th></tr>${pr.map(([h, n]) => `<tr><td>${h}</td><td><b>${n} z 20</b></td></tr>`).join('')}</table>` : ''}`; },
    zadania: [
      { tresc: 'Naucz sieć z trzema neuronami wszystkich 13 punktów.', podpowiedz: 'Run. Gdy utknie, „Inny los”.', wniosek: 'Nikt nie podał jej boków. Dostała tylko punkty z etykietami.', gotowe: ({ s }) => s.H === 3 && s.n > 0 && trafione(siec(s).m) === 13 },
      { tresc: 'Zapytaj nauczoną sieć o nowy punkt i dostań co najmniej 80% szans na kółko.', podpowiedz: 'Postaw „?” między kółkami.', wniosek: 'To już praca, a nie nauka: wagi stoją, etykiety nie ma, jest tylko odpowiedź.', gotowe: ({ s }) => s.n > 0 && trafione(siec(s).m) === 13 && N.esy(siec(s).m.przod([s.px - 3.5, s.py - 3.5])) >= .8 },
      { tresc: 'Porównaj 20 prób z jednym neuronem i 20 prób z czterema.', podpowiedz: 'Suwak neuronów i przycisk „20 prób”. Trwa to chwilę.', wniosek: 'Jeden nie udał się ani razu, cztery prawie zawsze. Tak w praktyce dobiera się rozmiar sieci: próbami, a nie liczeniem boków.', gotowe: ({ s }) => s.pr[1] === 0 && s.pr[4] >= 15 }],
  };
})() };
const SC = {
  pompa: ['Pompa wody', ['przepływ, l/min', x => 10 * x + 20], ['ciśnienie, bar', x => x + 1], 'pracuje dobrze', 'coś jest nie tak', ['pęknięta rura', 'zatkany odpływ', 'praca na sucho'], 'Technik podpisuje zapisy z czujników: wtedy było dobrze, wtedy awaria.', 'Przy dwóch czujnikach wystarczą progi albo ręcznie narysowany obszar. Przy dwudziestu, które zależą od siebie, uczenie ma sens. To prawdziwy pomysł: firma Rockwell opatentowała sieć, która z przepływu i ciśnienia rozpoznaje, że w pompie tworzą się pęcherze pary.'],
  chleb: ['Wypiek chleba', ['temperatura, °C', x => 10 * x + 180], ['czas, min', x => 5 * x + 20], 'udany', 'nieudany', ['spalony', 'niedopieczony', ''], 'Piekarz ocenia każdy bochenek.', 'Sieć to przesada. Wystarczy tabelka „od–do” i kilka prób. Zyskuje dopiero fabryka, która mierzy też wilgotność, mąkę i dziesiątki innych rzeczy.'],
  glos: ['Samogłoski w mowie', ['ton 1 (F1), Hz', x => 100 * x + 150], ['ton 2 (F2), Hz', x => 250 * x + 600], 'samogłoska ze środka', 'inna samogłoska', ['', '', ''], 'Ktoś słucha nagrań i zapisuje, co słyszy.', 'To klasyczne zadanie dla małych sieci z lat 80. Każda samogłoska zajmuje na takiej mapie własny obszar, a te ze środka są otoczone pozostałymi. Dzisiejsze sieci dostają od razu całe nagranie.'],
};
const P5 = { przyklad: (() => {
  let G = null; const m = () => { if (!G) { G = N.mlp([2, 6, 1], RE, 1); for (let t = 0; t < 900; t++) G.krok(DC, .03, true); } return G; }, f = (x, y) => m().przod([x - 3.5, y - 3.5]), os = (o, k) => k(o);
  return {
    id: 'prawdziwe-osie', etap: 'praca', nazwa: 'Ten sam układ, prawdziwe osie', rysunek: 'Mapa z wybranym zastosowaniem i badanym pomiarem', naglowek: 'Co odpowiada sieć',
    pytanie: 'Pompa ma niski przepływ i wysokie ciśnienie. Każda liczba osobno bywa normalna. Czy to dobrze?', odpowiedz: 'Nie, tak wygląda zatkany odpływ. Dopiero para liczb zdradza kłopot, dlatego sieć patrzy na obie naraz.',
    stan: { sc: 'pompa', x: 1.6, y: 5.2, byly: ['pompa'] }, suwaki: [['x', 'pomiar 1: położenie na osi poziomej', 0, 7, .1], ['y', 'pomiar 2: położenie na osi pionowej', 0, 7, .1]],
    przyciski: Object.keys(SC).map(k => ({ napis: SC[k][0], klik: c => { c.s.sc = k; if (!c.s.byly.includes(k)) c.s.byly.push(k); }, wcisniety: c => c.s.sc === k })), dotyk(c, x, y) { Object.assign(c.s, { x: zao(x), y: zao(y) }); },
    rysuj({ s, svg }) { const q0 = SC[s.sc]; N.mapa(svg, { h: 370, x: Z7, y: Z7, xl: q0[1][0], yl: q0[2][0], xn: v => v % 2 ? '' : N.f(q0[1][1](v), 0), yt: Array.from({ length: 8 }, (_, i) => i % 2 ? '' : N.f(q0[2][1](i), 0)), tlo: (x, y) => { const p = N.esy(f(x, y)); return [p > .5 ? 0 : 1, Math.abs(p - .5) * .85]; }, rysuj: q => q.kontur(f, 'var(--hot)', 4) + znaki(q) + [[5.9, .45], [1.5, 6.4], [1.4, .4]].map((p, i) => q0[5][i] ? N.napis(q.X(p[0]), q.Y(p[1]), q0[5][i], 'middle', 'font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:4px') : '').join('') + N.kropka(q.X(s.x), q.Y(s.y), 11, 'var(--ink)', OB) + N.napis(q.X(s.x), q.Y(s.y) + 5, '?', 'middle', 'font-weight:700;fill:var(--inv)') }); },
    rachunek({ s }) { const q = SC[s.sc], p = N.esy(f(s.x, s.y)); return `<p>${q[1][0]}: <b>${N.f(q[1][1](s.x), 1)}</b><br>${q[2][0]}: <b>${N.f(q[2][1](s.y), 1)}</b></p><p class="duzy">${p > .5 ? q[3] : q[4]}</p><p>Szansa na kółko („${q[3]}”): ${N.procent(p)}.</p><p><b>Skąd etykiety?</b> ${q[6]}</p><p><b>Czy sieć ma tu sens?</b> ${q[7]}</p><p>Rodzaj problemu jest prawdziwy, liczby są wymyślone.</p>`; },
    zadania: [
      { tresc: 'Pompa: ustaw pomiar, przy którym sieć mówi „pracuje dobrze”.', podpowiedz: 'Środek mapy.', wniosek: '„Dobrze” to wyspa. Dookoła jest wiele różnych sposobów, żeby było źle.', gotowe: ({ s }) => s.sc === 'pompa' && f(s.x, s.y) > 0 },
      { tresc: 'Obejrzyj wszystkie trzy zastosowania.', podpowiedz: 'Przyciski pod mapą.', wniosek: 'Sieć i jej wagi są te same. Zmienia się tylko to, co znaczą osie i kto podpisał punkty.', gotowe: ({ s }) => s.byly.length === 3 }],
  };
})() };
Ksiazka.dodatek('kolka', {
  nr: 'Z', nazwa: 'Kółka i kwadraciki od A do Z',
  wstep: 'Jeden rysunek z tablicy i cała droga: od punktów, przez wagi i rachunek, po naukę, prawdziwe zastosowania i program w Javie.',
  tresc: [
    `<p>Trzy kółka leżą obok siebie, a dookoła są kwadraciki. Chcemy sieci, która dla dowolnego nowego punktu powie, czym jest. To mały przykład, ale przechodzi przez wszystkie etapy, więc zbiera w jednym miejscu rozdziały <a href="#rozdzial-kolano">4</a>, <a href="#rozdzial-lancuch">6</a>, <a href="#rozdzial-dwie-cechy">7</a>, <a href="#rozdzial-procenty">8</a> i <a href="#rozdzial-warstwy">9</a>.</p>
<h2>1. Z rysunku na liczby</h2><p>Sieć nie widzi obrazka. Dostaje tabelę, w której jeden wiersz to jeden punkt:</p>
<table class="licz"><tr><th>punkt</th><th>x₁ (w poziomie)</th><th>x₂ (w pionie)</th><th>etykieta</th></tr>${[0, 1, 2, 3, 6].map(i => `<tr><td>${i + 1}</td><td>${N.f(DANE[i][0])}</td><td>${N.f(DANE[i][1])}</td><td>${DANE[i][2] ? '1, kółko' : '0, kwadracik'}</td></tr>`).join('')}<tr><td>…</td><td></td><td></td><td></td></tr></table>
<ul><li><b>Wejścia</b> to x₁ i x₂, czyli dwie cechy punktu. Oś pionowa też jest wejściem. Dlatego nie piszemy „y”, które wcześniej oznaczało wynik.</li><li><b>Etykieta</b> to poprawna odpowiedź. Sieć porównuje się z nią w czasie nauki, ale nigdy nie dostaje jej na wejściu.</li><li><b>Wynik</b> sieci to coś trzeciego. Nie ma go na rysunku.</li></ul>
<h2>2. Co potrafi jeden neuron</h2><p>Neuron z dwoma wejściami liczy max(0; w₁ · x₁ + w₂ · x₂ + b). Dla x₁ + x₂ − 4 granica to wszystkie punkty, których współrzędne dają razem 4: (4; 0), (0; 4), (1; 3). Leżą na jednej prostej.</p><p>Pod mapą jest ten sam neuron jako zgięta kartka. Patrz na nią z boku, a zobaczysz kolano. Przechyl ją do widoku z góry, a z kolana zostanie prosta, dokładnie ta z mapy.</p>`,
    P1,
    `<h2>3. Ile neuronów?</h2><p>Kółka trzeba zamknąć ze wszystkich stron. Najmniej boków ma trójkąt, więc potrzebne są <b>trzy neurony na boki</b>. Czwarty zbiera ich odpowiedzi. Policzmy liczby do ustawienia:</p>
<table class="licz"><tr><th></th><th>wagi</th><th>przesunięcia</th><th>razem</th></tr><tr><td>3 neurony na boki</td><td>3 · 2 = 6</td><td>3</td><td>9</td></tr><tr><td>1 neuron na wyniku</td><td>3</td><td>1</td><td>4</td></tr><tr><td><b>cała sieć</b></td><td>9</td><td>4</td><td><b>13</b></td></tr></table>
<h2>4. Od rysunku do wag</h2><p>Przy dwóch cechach można sieć zbudować ręcznie. Narysuj figurę, a wagi odczytasz z jej boków.</p>`,
    P2,
    `<h2>5. Jeden punkt od wejścia do odpowiedzi</h2><p>Sieć jest gotowa. Bierzemy trójkąt o rogach (2; 2,2), (5,2; 2,2) i (3,5; 5,2) i przepuszczamy przez niego każdy punkt.</p>`,
    P3,
    `<h2>6. Teraz bez rysowania</h2><p>Przy stu cechach nikt figury nie narysuje. Wtedy zaczynamy od losowych wag i powtarzamy cztery kroki:</p>
<ul><li><b>W przód:</b> policz odpowiedź dla każdego z 13 punktów.</li><li><b>Błąd:</b> porównaj ją z etykietą. Wynik zamieniamy na szansę <a href="#rozdzial-procenty">krzywą S</a>, a karę liczymy z logarytmu.</li><li><b>Wstecz:</b> policz nachylenia wszystkich 13 liczb (<a href="#wstecz">Propagacja wsteczna</a>).</li><li><b>Krok:</b> przesuń każdą trochę w dół miski (<a href="#miski">Miski błędu</a>).</li></ul><p>Na mapie widać to jako wędrówkę prostych: zmiana wag obraca prostą, zmiana b ją przesuwa.</p>`,
    P4,
    `<h2>7. Kiedy dołożyć wejście, neuron, a kiedy warstwę?</h2>
<table><tr><th>dokładasz</th><th>gdy</th><th>kto o tym decyduje</th></tr><tr><td><b>wejście</b>, czyli jedną wagę w każdym neuronie pierwszej warstwy</td><td>masz nową cechę, która coś mówi o odpowiedzi</td><td>dane</td></tr><tr><td><b>neuron</b></td><td>granica potrzebuje więcej boków albo sieć za często utyka</td><td>kształt problemu, w praktyce próby</td></tr><tr><td><b>warstwę</b></td><td>figury trzeba składać: wcięcia, dziury, osobne wyspy</td><td>kształt problemu, w praktyce próby</td></tr></table>
<p>Próby ocenia się na punktach, których sieć nie widziała w czasie nauki. Inaczej wygra ta, która wykuła odpowiedzi na pamięć.</p>
<h2>8. Czy taki problem istnieje naprawdę?</h2><p>Tak, i jest częsty. „Dobrze” bywa niewielkim obszarem w środku, a „źle” zaczyna się po każdej jego stronie. Po angielsku mówi się o <b>oknie pracy</b> (operating window).</p>`,
    P5,
    `<h2>9. Czy tak mała sieć ma sens?</h2><p>Uczciwie: <b>przy dwóch cechach zwykle nie</b>. Obszar widać gołym okiem, więc wystarczą trzy warunki w kodzie. Cztery neurony są tu po to, żeby zobaczyć mechanizm. Sens pojawia się razem z liczbą cech:</p>
<table><tr><th>sytuacja</th><th>co zwykle wybrać</th></tr><tr><td>2–3 cechy, granicę widać</td><td>ręczne progi, zwykłe if</td></tr><tr><td>kilkanaście lub kilkadziesiąt cech w tabeli</td><td>najpierw drzewa decyzyjne, na przykład las losowy. Często wygrywają z siecią i są prostsze</td></tr><tr><td>czujniki, szybka odpowiedź na małym urządzeniu</td><td>mała sieć ma sens: kilkadziesiąt neuronów to ułamek milisekundy</td></tr><tr><td>obraz, dźwięk, tekst</td><td>duża sieć, bo cech są tysiące i trzeba je dopiero odkryć</td></tr><tr><td>prawie same przykłady „dobrze”, awarii brak</td><td>wykrywanie odstępstw: uczysz się samego obszaru normy</td></tr></table>
<p>W dużych sieciach ten sam mechanizm nadal działa. Neurony stawiają granice, a następne warstwy składają je w obszary. Tylko przestrzeń ma tysiące wymiarów, a osie nie mają nazw.</p>
<h2>10. Cały program w Javie</h2><p>Bez żadnej biblioteki. Zapisz jako <code>Kolka.java</code> i uruchom poleceniem <code>java Kolka.java</code>.</p>
<pre>import java.util.Random;

public class Kolka {
    // x1, x2, etykieta: 1 = kółko, 0 = kwadracik
    static final double[][] DANE = {
        {3, 3, 1}, {4, 3.2, 1}, {3.5, 4, 1},
        {1, 1, 0}, {3.5, 1.2, 0}, {6, 1, 0}, {6.2, 3, 0}, {6, 5.5, 0},
        {3.6, 6, 0}, {1.2, 5.6, 0}, {0.8, 3.2, 0}, {5.4, 4.6, 0}, {1.8, 4.6, 0}
    };
    static final int H = 3;                       // neurony ukryte, czyli boki
    static double[][] w = new double[H][2];       // wagi boków
    static double[] b = new double[H];            // przesunięcia boków
    static double[] v = new double[H];            // wagi do wyniku
    static double c;                              // przesunięcie wyniku
    static double[] a = new double[H];            // odpowiedzi neuronów, potrzebne w drodze powrotnej

    static double wynik(double x1, double x2) {   // w przód
        double u1 = x1 - 3.5, u2 = x2 - 3.5;      // środek rysunku w zerze: łatwiej się uczy
        double z = c;
        for (int j = 0; j &lt; H; j++) {
            a[j] = Math.max(0, w[j][0] * u1 + w[j][1] * u2 + b[j]);
            z += v[j] * a[j];
        }
        return 1 / (1 + Math.exp(-z));            // szansa, że to kółko
    }

    static void losuj(Random r) {
        for (int j = 0; j &lt; H; j++) {
            w[j][0] = r.nextGaussian(); w[j][1] = r.nextGaussian();
            b[j] = 0; v[j] = r.nextGaussian();
        }
        c = 0;
    }

    static void krok(double tempo) {              // jeden krok na średniej ze wszystkich punktów
        double[][] gw = new double[H][2];
        double[] gb = new double[H], gv = new double[H];
        double gc = 0;
        for (double[] d : DANE) {
            double delta = wynik(d[0], d[1]) - d[2];              // szansa minus prawda
            gc += delta;
            for (int j = 0; j &lt; H; j++) {
                gv[j] += delta * a[j];
                double dj = a[j] &gt; 0 ? delta * v[j] : 0;          // przez kolano
                gw[j][0] += dj * (d[0] - 3.5);
                gw[j][1] += dj * (d[1] - 3.5);
                gb[j] += dj;
            }
        }
        double t = tempo / DANE.length;
        for (int j = 0; j &lt; H; j++) {
            w[j][0] -= t * gw[j][0]; w[j][1] -= t * gw[j][1];
            b[j] -= t * gb[j]; v[j] -= t * gv[j];
        }
        c -= t * gc;
    }

    static int trafione() {
        int n = 0;
        for (double[] d : DANE) if ((wynik(d[0], d[1]) &gt; 0.5) == (d[2] == 1)) n++;
        return n;
    }

    public static void main(String[] args) {
        Random r = new Random(1);
        int proba = 0;
        do {                                      // pechowy start? losujemy od nowa
            losuj(r);
            proba++;
            for (int k = 0; k &lt; 5000; k++) krok(0.1);
            System.out.println("próba " + proba + ": trafione " + trafione() + " z " + DANE.length);
        } while (trafione() &lt; DANE.length);

        System.out.printf("nowy punkt (3.5; 3.4): szansa na kółko %.0f%%%n", 100 * wynik(3.5, 3.4));
        System.out.printf("nowy punkt (6; 6): szansa na kółko %.0f%%%n", 100 * wynik(6, 6));
    }
}</pre>
<p>Wypisze liczbę trafionych punktów w każdej próbie i odpowiedzi dla dwóch nowych punktów. Zmień <code>H</code> na 1 i zobacz, że próby nigdy się nie skończą. Program trzeba będzie przerwać, bo jeden bok nie zamknie kółek.</p>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Neuron rozpoznaje kółka”. Żaden z nich tego nie robi. Każdy zna tylko jedną prostą, a kółka rozpoznaje dopiero suma ich odpowiedzi.</p></div>
<h2>Źródła</h2><ul class="zrodla"><li>W. Huang, R. Lippmann, <a href="https://mlanthology.org/neurips/1987/huang1987neurips-neural">Neural Net and Traditional Classifiers</a> (1987): małe sieci i samogłoski</li><li>L. Grinsztajn i in., <a href="https://arxiv.org/abs/2207.08815">Why do tree-based models still outperform deep learning on tabular data?</a> (2022)</li><li>Patent US 6655922, <a href="https://patents.google.com/patent/US6655922">System and method for detecting and diagnosing pump cavitation</a></li></ul>`],
});
}

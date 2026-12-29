// Zamknięte figury z prostych: ze zgięciem i bez niego.
{
const OB = 'stroke="var(--card)" stroke-width="2.5"', Z3 = [-3, 3, 1], ogr = t => Math.max(0, Math.min(1, t)), MARG = .02;
const TRYBY = { kol: 'Z kolanami', prog: 'Tak albo nie', bez: 'Bez zgięć' };
// bok: [kierunek na zewnątrz x, y, odległość]; surowa > 0 znaczy: po złej stronie, o tyle za daleko
const sur = (b, x, y) => b[0] * x + b[1] * y - b[2];
const wynik = (B, V, m, x, y) => { const z = B.map(b => sur(b, x, y)); return m === 'prog' ? z.filter(v => v <= 0).length - B.length + .5 : MARG - z.reduce((s, v, i) => s + V[i] * (m === 'kol' ? N.mx(v) : v), 0); };
const wSrodku = (B, x, y) => B.every(b => sur(b, x, y) <= 0);
const tlo = f => (x, y) => { const v = f(x, y); return v > 0 ? [0, .5] : [1, Math.min(.42, .16 - v / 16)]; };
const teren = (svg, f, obr, lo, hi, pkt) => { const W = N.rozmiar(svg, 270), P = N.rzut(W, obr, Math.min(230, W * .6), 176, 105), h = v => ogr((v - lo) / (hi - lo)) * .98, F = (x, y) => f(6 * x - 3, 6 * y - 3), p = pkt && P((pkt[0] + 3) / 6, (pkt[1] + 3) / 6, h(f(...pkt))); svg.innerHTML = N.plat(P, (x, y) => h(F(x, y)), q => q.reduce((a, b) => a + b) / 4 > h(0) ? 'var(--yes)' : 'var(--neg)', 24).sort((a, b) => a[0] - b[0]).map(q => q[1]).join('') + (p ? N.kropka(...p, 7, 'var(--ink)', OB) : '') + N.napis(...P(.5, -.12, 0), 'x', 'middle', 'font-weight:600') + N.napis(...P(1.1, .5, 0), 'y', 'middle', 'font-weight:600'); };
// ile procent mapy model ocenia źle
const pomylki = (f, prawda) => { let n = 0; for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { const x = -2.925 + i * .15, y = -2.925 + j * .15; if ((f(x, y) > 0) !== prawda(x, y)) n++; } return n / 16; };
const KIER = [[0, -1], [.82, .57], [-.87, .5]], trojkat = s => KIER.map((k, i) => [...k, s['d' + (i + 1)]]);
const wielokat = (n, r) => Array.from({ length: n }, (_, i) => { const t = 2 * Math.PI * i / n - Math.PI / 2; return [Math.cos(t), Math.sin(t), r]; });
const tr = c => Object.keys(TRYBY).filter(k => c.includes(k)).map(k => ({ napis: TRYBY[k], klik: q => { q.s.m = k; }, wcisniety: q => q.s.m === k }));

// sieć jak na tablicy: kółka wejść, neurony podzielone na sumę i zgięcie, na końcu neuron, który zbiera odpowiedzi
// o: { we: [[nazwa, wartość]], ne: [{ w: [wagi], z, a, n }], v: [wagi do wyniku], b, wynik, tryb }
const tablica = (svg, o) => {
  const n = o.ne.length, W0 = svg.clientWidth || 320, r = n > 9 ? 13 : n > 5 ? 20 : W0 < 480 ? 31 : 38, od = n > 9 ? 31 : n > 5 ? 47 : 104, H = Math.max(n * od + 24, 190), W = N.rozmiar(svg, H), x0 = 24, x1 = W * .5, rk = W0 < 480 ? 33 : 42, x2 = W - rk - 8, cy = H / 2 - 8, yn = i => cy + (i - (n - 1) / 2) * od, yw = i => cy + (i - (o.we.length - 1) / 2) * Math.min(120, H * .45), duze = n <= 5;
  const pod = 'paint-order:stroke;stroke:var(--card);stroke-width:5px;font-weight:600;', kol = v => v < 0 ? 'var(--neg)' : 'var(--knee)'; let l = '', t = '';
  const zgiecie = (cx, y, R) => { const m = R * .3, x = cx + R * .5; return o.tryb === 'bez' ? `<path d="M${x - m} ${y + m}L${x + m} ${y - m}" fill="none" stroke="var(--soft)" stroke-width="3" stroke-linecap="round"/>` : o.tryb === 'prog' ? `<path d="M${x - m} ${y - m}H${x}V${y + m}H${x + m}" fill="none" stroke="var(--hot)" stroke-width="3" stroke-linejoin="round"/>` : `<path d="M${x - m} ${y + m * .7}H${x}L${x + m} ${y - m}" fill="none" stroke="var(--hot)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`; };
  o.ne.forEach((q, i) => {
    const y = yn(i);
    q.w.forEach((w, k) => { if (Math.abs(w) < .005) return; const xa = x0 + 20, xb = x1 - r, ya = yw(k), g = o.we.length > 1 ? (k ? .36 : .7) : .5; l += N.linia(xa, ya, xb, y, kol(w), 1.2 + 2 * Math.abs(w), 'stroke-opacity=".75"'); if (duze) t += N.napis(xa + (xb - xa) * g, ya + (y - ya) * g + 4, N.f(w), 'middle', pod + `fill:${kol(w)}`); });
    const cicho = Math.abs(q.a) < 1e-9, v = o.v[i]; l += N.linia(x1 + r, y, x2 - rk, cy, kol(v), 1.2 + 2 * Math.min(1.5, Math.abs(v)), `stroke-opacity="${cicho ? .2 : .8}"`); if (duze) t += N.napis((x1 + r) * .5 + (x2 - rk) * .5, (y + cy) / 2 + 4, N.f(v), 'middle', pod + `fill:${kol(v)}`);
    t += N.kropka(x1, y, r, 'var(--card)', `stroke="var(--knee)" stroke-width="2" ${cicho ? 'stroke-opacity=".5"' : ''}`) + N.linia(x1, y - r, x1, y + r, 'var(--knee)', 1.5, cicho ? 'stroke-opacity=".5"' : '') + zgiecie(x1, y, r) + (n > 9 ? '' : N.napis(x1 - r * .48, y + 4, N.f(q.z, 1), 'middle', `font-weight:600;font-size:${r < 25 ? 11 : 14}px`)) + (duze ? N.napis(x1, y + r + 15, `${q.n}: ${N.f(q.a)}`, 'middle', 'font-size:12.5px') : '');
  });
  o.we.forEach((q, k) => { t += N.kropka(x0, yw(k), 20, 'var(--pole)', 'stroke="var(--soft)" stroke-width="2"') + N.napis(x0, yw(k) + 5, N.f(q[1], 1), 'middle', 'font-weight:600') + N.napis(x0, yw(k) + 36, q[0], 'middle', 'fill:var(--soft)'); });
  const tak = o.wynik > 0; svg.innerHTML = l + t + N.kropka(x2, cy, rk, tak ? 'var(--yes)' : 'var(--card)', `stroke="${tak ? 'var(--yes)' : 'var(--neg)'}" stroke-width="2.5"`) + N.napis(x2, cy - 2, N.f(o.wynik), 'middle', `font-weight:600;font-size:16px;${tak ? 'fill:var(--inv)' : ''}`) + N.napis(x2, cy + 15, tak ? 'środek' : 'zewn.', 'middle', `font-size:12px;${tak ? 'fill:var(--inv)' : ''}`) + N.napis(x2, cy + rk + 18, 'b = ' + N.f(o.b), 'middle', 'fill:var(--soft);font-size:12.5px');
};
const poZgieciu = (m, z) => m === 'kol' ? N.mx(z) : m === 'prog' ? (z <= 0 ? 1 : 0) : z;
const F0 = { przyklad: (() => {
  const Z = (s, x) => [s.l - x, x - s.p], f = s => x => MARG - Z(s, x).reduce((t, z) => t + poZgieciu(s.m, z), 0);
  return {
    id: 'odcinek', etap: 'reka', nazwa: 'Najprostszy zamknięty obszar', rysunek: 'Oś z odcinkiem, dwa kolana i wynik sieci', naglowek: 'Rachunek dla Twojego x',
    pytanie: 'Masz jedno wejście, na przykład temperaturę. Ile kolan trzeba, żeby odgrodzić przedział „w sam raz”?', odpowiedz: 'Dwa. Jedno pilnuje dolnej granicy, drugie górnej. Pomiędzy nimi oba milczą i to jest środek.',
    stan: { l: -2, p: 1, x: 0, m: 'kol' }, suwaki: [['x', 'x: wejście', -6, 6, .5], ['l', 'lewa granica', -6, 6, .5], ['p', 'prawa granica', -6, 6, .5]], przyciski: tr(['kol', 'bez']),
    obrazy: [['siec', 'Model sieci: jedno wejście, dwa neurony, jeden wynik', 'Schemat sieci z wagami i liczbami', 'caly']],
    rysuj({ s, svg, o }) {
      N.wykres(svg, { h: 330, x: [-6, 6, 2], y: [-6, 6, 2], xl: 'x', yl: 'wynik', rysuj: q => { let t = ''; for (let i = 0; i < 120; i++) { const x = -6 + i * .1; if (f(s)(x + .05) > 0) t += `<rect x="${q.X(x).toFixed(1)}" y="${q.Y(6).toFixed(1)}" width="${(q.X(.1) - q.X(0) + .5).toFixed(1)}" height="${(q.Y(-6) - q.Y(6)).toFixed(1)}" fill="var(--yes)" fill-opacity=".16"/>`; } return t + [0, 1].map(i => q.krzywa(x => poZgieciu(s.m, Z(s, x)[i]), i ? 'var(--neg)' : 'var(--knee)', 2.5, N.kreski)).join('') + q.krzywa(f(s), 'var(--hot)', 5) + N.kropka(q.X(s.x), q.Y(f(s)(s.x)), 8, 'var(--ink)', OB); } });
      const z = Z(s, s.x); tablica(o.siec, { we: [['x', s.x]], ne: z.map((v, i) => ({ w: [i ? 1 : -1], z: v, a: poZgieciu(s.m, v), n: i ? 'za wysoko' : 'za nisko' })), v: [-1, -1], b: MARG, wynik: f(s)(s.x), tryb: s.m });
    },
    rachunek({ s }) { const z = Z(s, s.x), a = z.map(v => poZgieciu(s.m, v)), w = f(s)(s.x), pr = s.x >= s.l && s.x <= s.p, M = t => s.m === 'kol' ? `max(0; ${t})` : t; return `<p>Neuron 1, dolna granica:<br>${M(`−x${N.pm(s.l)}`)} = <b>${N.f(a[0])}</b></p><p>Neuron 2, górna granica:<br>${M(`x${N.pm(-s.p)}`)} = <b>${N.f(a[1])}</b></p><p class="f">${N.f(MARG)} − ${N.p(a[0])} − ${N.p(a[1])} = ${N.f(w)}</p><p class="duzy">Model: ${w > 0 ? 'w środku' : 'na zewnątrz'}</p><p>Naprawdę: <b>${pr ? 'w środku' : 'na zewnątrz'}</b>.</p>${s.m === 'bez' ? `<p>Dodaj oba neurony: (−x${N.pm(s.l)}) + (x${N.pm(-s.p)}) = ${N.f(s.l - s.p)}. <b>Litera x zniknęła</b>, więc model nawet nie wie, gdzie stoisz.</p>` : '<p>Fioletowa i pomarańczowa przerywana to dwa kolana, różowa to wynik, niebieskie tło to środek.</p>'}`; },
    zadania: [
      { tresc: 'Zamknij przedział od 2 do 5 i postaw x w środku.', podpowiedz: 'Lewa granica 2, prawa 5.', wniosek: 'W środku oba neurony milczą. „W sam raz” to brak skarg z obu stron.', gotowe: ({ s }) => s.m === 'kol' && s.l === 2 && s.p === 5 && s.x > 2 && s.x < 5 },
      { tresc: 'Bez zgięć: postaw x poza przedziałem i zobacz, że model tego nie zauważa.', podpowiedz: 'Przycisk „Bez zgięć” i dowolne x daleko od granic.', wniosek: 'Skarga jednego neuronu znosi się z pochwałą drugiego. Kolano nie pozwala na pochwały.', gotowe: ({ s }) => s.m === 'bez' && (s.x < s.l || s.x > s.p) && f(s)(s.x) > 0 },
      { tresc: 'Z kolanami: ustaw granice tak, żeby środka nie było wcale.', podpowiedz: 'Co się stanie, gdy granice zamienią się miejscami?', wniosek: 'Każde x łamie co najmniej jeden warunek, więc zawsze ktoś się odzywa.', gotowe: ({ s }) => s.m === 'kol' && s.l > s.p }],
  };
})() };
const F1 = { przyklad: (() => {
  const V = s => [s.v1, s.v2, s.v3], f = s => (x, y) => wynik(trojkat(s), V(s), s.m, x, y);
  const widac = s => { let a = 0, b = 0; for (let i = 0; i <= 24; i++) for (let j = 0; j <= 24; j++) f(s)(-3 + i / 4, -3 + j / 4) > 0 ? a++ : b++; return a > 15 && b > 15; };
  return {
    id: 'trojkat', etap: 'reka', nazwa: 'Trzy proste i trójkąt', rysunek: 'Mapa z trzema prostymi, obszarem uznanym za środek i badanym punktem',
    pytanie: 'Masz trzy proste, które przecinają się w trójkąt. Sieć umie tylko mnożyć i dodawać. Czy z samych prostych złoży odpowiedź „w środku”?', odpowiedz: 'Nie. Suma prostych to jedna prosta, więc model podzieli mapę najwyżej na dwie połowy. Wystarczy jednak zgiąć każdą prostą przed dodaniem i trójkąt się pojawia.',
    stan: { x: .5, y: .3, m: 'kol', d1: 1.2, d2: 1.2, d3: 1.2, v1: 1, v2: 1, v3: 1, obr: 215 },
    suwaki: [['x', 'punkt: x', -3, 3, .1], ['y', 'punkt: y', -3, 3, .1], ['d1', 'przesuń dolny bok', -.5, 2.5, .1], ['d2', 'przesuń prawy bok', -.5, 2.5, .1], ['d3', 'przesuń lewy bok', -.5, 2.5, .1], ['v1', 'waga dolnego boku', 0, 3, .1, s => s.m !== 'prog'], ['v2', 'waga prawego boku', 0, 3, .1, s => s.m !== 'prog'], ['v3', 'waga lewego boku', 0, 3, .1, s => s.m !== 'prog'], ['obr', 'obrót dolnego rysunku, °', 0, 360, 5]],
    przyciski: tr(['kol', 'prog', 'bez']), dotyk(c, x, y) { Object.assign(c.s, { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }); },
    obrazy: [['siec', 'Model sieci: dwa wejścia, trzy neurony, jeden wynik', 'Schemat sieci z wagami i liczbami', 'caly'], ['teren', 'Ta sama odpowiedź jako dywan: niebieskie to „w środku”', 'Wynik modelu jako powierzchnia', 'caly']],
    rysuj({ s, svg, o }) {
      const B = trojkat(s); N.mapa(svg, { h: 350, x: Z3, y: Z3, xl: 'x', yl: 'y', tlo: tlo(f(s)), rysuj: q => B.map(b => q.prosta(b[0], b[1], -b[2], 'var(--knee)', 2, 'stroke-dasharray="6 4"')).join('') + q.kontur(f(s), 'var(--hot)', 4) + N.kropka(q.X(s.x), q.Y(s.y), 9, 'var(--ink)', OB) });
      tablica(o.siec, { we: [['x', s.x], ['y', s.y]], ne: B.map((b, i) => { const z = sur(b, s.x, s.y); return { w: [b[0], b[1]], z, a: poZgieciu(s.m, z), n: ['dolny', 'prawy', 'lewy'][i] }; }), v: s.m === 'prog' ? [1, 1, 1] : V(s).map(v => -v), b: s.m === 'prog' ? -2.5 : MARG, wynik: f(s)(s.x, s.y), tryb: s.m });
      teren(o.teren, f(s), s.obr, -6, 3, [s.x, s.y]);
    },
    rachunek({ s }) {
      const B = trojkat(s), z = B.map(b => sur(b, s.x, s.y)), w = f(s)(s.x, s.y), pr = wSrodku(B, s.x, s.y), po = v => s.m === 'kol' ? N.mx(v) : s.m === 'prog' ? (v <= 0 ? 1 : 0) : v;
      return `<table class="licz"><tr><th>bok</th><th>prosta</th><th>${{ kol: 'po kolanie', prog: 'dobra strona?', bez: 'bez zmian' }[s.m]}</th></tr>${['dolny', 'prawy', 'lewy'].map((n, i) => `<tr><td>${n}</td><td>${N.f(z[i])}</td><td><b>${N.f(po(z[i]))}</b></td></tr>`).join('')}</table><p>Prosta mówi, jak daleko jesteś po złej stronie boku. Minus znaczy: po dobrej.</p><p class="f">${s.m === 'prog' ? `${z.map(v => po(v)).join(' + ')} − 2,5 = ${N.f(w)}` : `${N.f(MARG)} − ${z.map((v, i) => (V(s)[i] === 1 ? '' : N.f(V(s)[i]) + ' · ') + N.p(+po(v).toFixed(2))).join(' − ')} = ${N.f(w)}`}</p><p class="duzy">Model: ${w > 0 ? 'w środku' : 'na zewnątrz'}</p><p>Naprawdę: <b>${pr ? 'w środku' : 'na zewnątrz'}</b>. Źle oceniona część mapy: ${N.f(pomylki(f(s), (x, y) => wSrodku(B, x, y)), 0)}%.</p>${s.m === 'bez' ? '<p>Duży plus z jednego boku kasuje minus z drugiego. Dlatego model nie zauważa, że któryś warunek jest złamany.</p>' : ''}`;
    },
    zadania: [
      { tresc: 'Z kolanami: wyjdź z trójkąta tak, żeby odezwał się tylko jeden bok.', podpowiedz: 'Przejdź przez jeden bok, z dala od rogów.', wniosek: 'Dwa boki milczą, trzeci odejmuje. Jeden złamany warunek wystarcza, żeby wypaść na zewnątrz.', gotowe: ({ s }) => s.m === 'kol' && trojkat(s).filter(b => sur(b, s.x, s.y) > .1).length === 1 },
      { tresc: 'Bez zgięć: znajdź punkt, w którym model mówi „w środku”, a naprawdę jesteś na zewnątrz.', podpowiedz: 'Przy równych wagach prawie każdy punkt poza trójkątem.', wniosek: 'Proste się znoszą: ile oddalasz się od jednego boku, tyle zbliżasz się do innego.', gotowe: ({ s }) => s.m === 'bez' && f(s)(s.x, s.y) > 0 && !wSrodku(trojkat(s), s.x, s.y) },
      { tresc: 'Bez zgięć: zmień wagi boków tak, żeby na mapie pojawiła się granica.', podpowiedz: 'Daj jednemu bokowi dużo więcej niż pozostałym.', wniosek: 'Granica jest, ale to jedna prosta kreska. Kręć wagami, ile chcesz: trójkąta nie będzie.', gotowe: ({ s }) => s.m === 'bez' && widac(s) }],
  };
})() };
const F2 = { przyklad: (() => {
  const R = 1.8, B = s => wielokat(s.n, R), f = s => { const b = B(s), v = Array(s.n).fill(1); return (x, y) => wynik(b, v, s.m, x, y); }, kolo = (x, y) => x * x + y * y < R * R, zle = s => pomylki(f(s), kolo);
  return {
    id: 'boki', etap: 'reka', nazwa: 'Od kreski do koła', rysunek: 'Wielokąt o wybranej liczbie boków na tle koła',
    pytanie: 'Ile kresek trzeba, żeby w ogóle coś zamknąć? A ile, żeby zrobić koło?', odpowiedz: 'Zamyka dopiero trzecia: jedna daje połowę mapy, dwie pas albo klin. Koło wychodzi tylko w przybliżeniu, ale już kilkanaście boków trudno odróżnić od niego okiem.',
    stan: { n: 2, m: 'kol', x: 1, y: .5, obr: 215 }, suwaki: [['n', 'liczba boków, czyli neuronów', 1, 16, 1], ['x', 'punkt: x', -3, 3, .1], ['y', 'punkt: y', -3, 3, .1], ['obr', 'obrót dolnego rysunku, °', 0, 360, 5]], przyciski: tr(['kol', 'bez']),
    dotyk(c, x, y) { Object.assign(c.s, { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }); },
    obrazy: [['siec', 'Model sieci: tyle neuronów, ile boków', 'Schemat sieci z wagami i liczbami', 'caly'], ['teren', 'Odpowiedź modelu jako dywan', 'Wynik modelu jako powierzchnia', 'caly']],
    rysuj({ s, svg, o }) { const b = B(s); N.mapa(svg, { h: 350, x: Z3, y: Z3, xl: 'x', yl: 'y', tlo: tlo(f(s)), rysuj: q => b.map(b => q.prosta(b[0], b[1], -b[2], 'var(--knee)', 1.4, 'stroke-dasharray="6 4"')).join('') + q.kontur((x, y) => R * R - x * x - y * y, 'var(--ink)', 1.5) + q.kontur(f(s), 'var(--hot)', 4) + N.kropka(q.X(s.x), q.Y(s.y), 8, 'var(--ink)', OB) }); tablica(o.siec, { we: [['x', s.x], ['y', s.y]], ne: b.map((q, i) => { const z = sur(q, s.x, s.y); return { w: [q[0], q[1]], z, a: poZgieciu(s.m, z), n: 'bok ' + (i + 1) }; }), v: b.map(() => -1), b: MARG, wynik: f(s)(s.x, s.y), tryb: s.m }); teren(o.teren, f(s), s.obr, -6, 3, [s.x, s.y]); },
    rachunek({ s }) { const b = B(s), sx = b.reduce((a, q) => a + q[0], 0), sy = b.reduce((a, q) => a + q[1], 0); return `<p>Czarny cienki okrąg to cel, różowa linia to granica modelu.</p><p class="duzy">Źle oceniona część mapy: ${N.f(zle(s), 1)}%</p><p>${s.m === 'bez' ? `Suma wszystkich prostych: ${N.f(sx)} · x + ${N.p(+sy.toFixed(2))} · y − ${N.f(s.n * R)}. ${s.n > 1 ? '<b>Kierunki boków zniosły się do zera</b>, została sama liczba. Cała mapa dostaje jedną odpowiedź, wszystko jedno, ile neuronów dołożysz.' : 'Jedna prosta, jedna granica.'}` : s.n < 3 ? 'Figura jest otwarta: można z niej wyjść, nie przecinając żadnej kreski.' : 'Figura jest zamknięta.'}</p>`; },
    zadania: [
      { tresc: 'Zamknij figurę najmniejszą liczbą neuronów.', podpowiedz: 'Dwie proste zawsze zostawiają wyjście.', wniosek: 'Trzy. Potrzebne są trzy kreski i trzy zgięcia.', gotowe: ({ s }) => s.m === 'kol' && s.n === 3 },
      { tresc: 'Zrób koło: źle oceniona część mapy poniżej 1,5%.', podpowiedz: 'Dokładaj boki.', wniosek: 'Każdy neuron daje jeden bok, a z krótkich boków powstaje dowolnie gładki brzeg.', gotowe: ({ s }) => s.m === 'kol' && zle(s) < 1.5 },
      { tresc: 'Daj modelowi 16 neuronów i zabierz zgięcia.', podpowiedz: 'Przycisk „Bez zgięć”.', wniosek: 'Szesnaście neuronów, a figury nie ma wcale. Liczba neuronów nic nie daje bez kolana.', gotowe: ({ s }) => s.m === 'bez' && s.n === 16 }],
  };
})() };
const kwadrat = (cx, cy, r) => [[1, 0, r + cx], [-1, 0, r - cx], [0, 1, r + cy], [0, -1, r - cy]], trojkatB = (cx, cy, r) => [[0, -1], [.87, .5], [-.87, .5]].map(k => [...k, r * .75 + k[0] * cx + k[1] * cy]);
const F3 = { przyklad: (() => {
  const DZ = { lub: ['A lub B', -.5, 1], i: ['A i B', -1.5, 1], bez: ['A bez B', -.5, -1] }, KS = { kw: ['B: kwadrat', kwadrat], tr: ['B: trójkąt', trojkatB] }, OST = 6;
  const A = kwadrat(-.4, 0, 1.6), BB = s => KS[s.k][1](s.bx, s.by, s.br), fig = (B, m, x, y) => { const z = 1 - OST * B.reduce((t, b) => t + (m === 'kol' ? N.mx(sur(b, x, y)) : sur(b, x, y)), 0); return m === 'kol' ? N.mx(z) : z; };
  const f = s => { const b = BB(s), d = DZ[s.d]; return (x, y) => fig(A, s.m, x, y) + d[2] * fig(b, s.m, x, y) + d[1]; }, prawda = s => { const b = BB(s); return (x, y) => { const p = wSrodku(A, x, y), q = wSrodku(b, x, y); return s.d === 'lub' ? p || q : s.d === 'i' ? p && q : p && !q; }; };
  const wA = s => s.bx - s.br > -2 && s.bx + s.br < 1.2 && Math.abs(s.by) + s.br < 1.6;
  return {
    id: 'dwie-figury', etap: 'reka', nazwa: 'Litera L, ramka i dwie wyspy', rysunek: 'Mapa z figurami A i B połączonymi w jedną',
    pytanie: 'Z kresek i kolan w jednej warstwie wychodziły figury bez wcięć i dziur. Jak zrobić ramkę z dziurą w środku?', odpowiedz: 'Druga warstwa. Pierwsza mierzy boki, druga składa z nich figurę A i figurę B, a ostatni neuron łączy je: „A bez B”.',
    stan: { d: 'lub', k: 'kw', m: 'kol', bx: .6, by: .6, br: 1.2, x: 0, y: 0 },
    suwaki: [['bx', 'B: w prawo i w lewo', -2, 2.4, .1], ['by', 'B: w górę i w dół', -2, 2, .1], ['br', 'B: wielkość', .4, 1.8, .1], ['x', 'punkt: x', -3, 3, .1], ['y', 'punkt: y', -3, 3, .1]],
    przyciski: [...Object.keys(DZ).map(k => ({ napis: DZ[k][0], klik: c => { c.s.d = k; }, wcisniety: c => c.s.d === k })), ...Object.keys(KS).map(k => ({ napis: KS[k][0], klik: c => { c.s.k = k; }, wcisniety: c => c.s.k === k })), ...tr(['kol', 'bez'])],
    dotyk(c, x, y) { Object.assign(c.s, { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }); }, obrazy: [['siec', 'Sieć, która to liczy', 'Schemat: boki, dwie figury, wynik', 'caly']],
    rysuj({ s, svg, o }) {
      const b = BB(s), a1 = [...A, ...b].map(q => { const v = sur(q, s.x, s.y); return s.m === 'kol' ? N.mx(v) : v; }), a2 = [fig(A, s.m, s.x, s.y), fig(b, s.m, s.x, s.y)], w = f(s)(s.x, s.y), d = DZ[s.d][2];
      N.mapa(svg, { h: 350, x: Z3, y: Z3, xl: 'x', yl: 'y', tlo: tlo((x, y) => { const v = f(s)(x, y); return v > 0 ? 1 : -1; }), rysuj: q => A.map(b => q.prosta(b[0], b[1], -b[2], 'var(--knee)', 1.3, 'stroke-dasharray="6 4"')).join('') + b.map(b => q.prosta(b[0], b[1], -b[2], 'var(--soft)', 1.3, 'stroke-dasharray="3 4"')).join('') + q.kontur(f(s), 'var(--hot)', 4) + N.kropka(q.X(s.x), q.Y(s.y), 9, 'var(--ink)', OB) });
      N.siec(o.siec, { h: a1.length * 58 + 14, kolumny: [[{ n: 'x', v: s.x }, { n: 'y', v: s.y }], a1.map((v, i) => ({ v, n: (i < 4 ? 'A, bok ' + (i + 1) : 'B, bok ' + (i - 3)), cicho: Math.abs(v) < 1e-9 })), a2.map((v, i) => ({ v, n: 'figura ' + 'AB'[i], cicho: !v })), [{ n: w > 0 ? 'w środku' : 'zewn.', v: w, wygrywa: w > 0 }]], wagi: [[...A, ...b].map(q => [q[0], q[1]]), [a1.map((_, i) => i < 4 ? -1 : 0), a1.map((_, i) => i < 4 ? 0 : -1)], [[1, d]]], max: 1.4, szerWynik: 78 });
    },
    rachunek({ s }) { const b = BB(s), p = fig(A, s.m, s.x, s.y), q = fig(b, s.m, s.x, s.y), w = f(s)(s.x, s.y), d = DZ[s.d], pr = prawda(s)(s.x, s.y); return `<p>Neurony figur ${s.m === 'kol' ? 'dają 1 w środku i 0 na zewnątrz' : 'bez zgięcia dają dowolną liczbę'}:</p><p>A = ${N.f(p)}, B = ${N.f(q)}</p><p class="f">${N.f(p)} ${d[2] > 0 ? '+' : '−'} ${N.p(+q.toFixed(2))} − ${N.f(-d[1])} = ${N.f(w)}</p><p class="duzy">Model: ${w > 0 ? 'w środku' : 'na zewnątrz'}</p><p>Naprawdę: <b>${pr ? 'w środku' : 'na zewnątrz'}</b>. Źle oceniona część mapy: ${N.f(pomylki(f(s), prawda(s)), 0)}%.</p><p>„Lub” wymaga jednej jedynki, więc odejmujemy 0,5. „I” wymaga dwóch, więc odejmujemy 1,5. „Bez” liczy B na minus.</p>`; },
    zadania: [
      { tresc: 'Zrób ramkę z dziurą i postaw punkt w dziurze.', podpowiedz: '„A bez B”, a B mniejsze i całe wewnątrz A.', wniosek: 'Dziury nie zrobi jedna suma boków. Potrzebna była druga warstwa.', gotowe: ({ s }) => s.m === 'kol' && s.d === 'bez' && s.k === 'kw' && wA(s) && wSrodku(BB(s), s.x, s.y) && f(s)(s.x, s.y) <= 0 },
      { tresc: 'Zrób dwie osobne wyspy.', podpowiedz: '„A lub B”, małe B daleko po prawej.', wniosek: 'Jedna sieć, dwa obszary, które się nie stykają. Tak samo działała kawiarnia z rozdziału Warstwy.', gotowe: ({ s }) => s.m === 'kol' && s.d === 'lub' && s.bx - s.br * (s.k === 'kw' ? 1 : 1.3) > 1.3 },
      { tresc: 'Zabierz wszystkie zgięcia i sprawdź, co zostało.', podpowiedz: 'Przycisk „Bez zgięć”. Zajrzyj na mapę przy kilku ustawieniach.', wniosek: 'Dwie warstwy bez zgięć to nadal jedna suma. Kwadrat znika całkiem, bo jego boki się znoszą.', gotowe: ({ s }) => s.m === 'bez' }],
  };
})() };
const F4 = { przyklad: (() => {
  const KSZT = { tr: ['Trójkąt', (x, y) => y > -1.6 && y < 2 - 1.7 * Math.abs(x)], ko: ['Koło', (x, y) => x * x + y * y < 3.2], ra: ['Ramka', (x, y) => { const m = Math.max(Math.abs(x), Math.abs(y)); return m < 2.3 && m > 1; }] };
  const dane = k => { const r = N.los(5), D = []; for (let c = 1; D.length < 160;) { const x = r() * 6 - 3, y = r() * 6 - 3; if (KSZT[k][1](x, y) === !!c) { D.push([x, y, c]); c = 1 - c; } } return D; }, DANE = {}; for (const k in KSZT) DANE[k] = dane(k);
  const REL = [N.mx, z => z > 0 ? 1 : 0, 2], PRO = [z => z, () => 1, 1]; let S = null, kl = '';
  // sieci żyją poza stanem; po powrocie do przykładu odtwarza je liczba kroków
  const sieci = s => { const k = [s.k, s.L, s.los].join(); if (kl !== k || !S || S.n > s.n) { const d = [2, ...Array(s.L).fill(8), 1]; S = { n: 0, a: N.mlp(d, REL, s.los), b: N.mlp(d, PRO, s.los) }; kl = k; } while (S.n < s.n) { S.a.krok(DANE[s.k], .03, true); S.b.krok(DANE[s.k], .03, true); S.n++; } return S; };
  const traf = (m, D) => Math.round(100 * D.filter(d => (m.przod(d) > 0) === !!d[2]).length / D.length);
  const rys = (svg, m, D) => { const p = (x, y) => m.przod([x, y]); N.mapa(svg, { h: 330, x: Z3, y: Z3, xl: 'x', yl: 'y', tlo: (x, y) => { const v = N.esy(p(x, y)); return [v > .5 ? 0 : 1, Math.abs(v - .5) * .7]; }, rysuj: q => q.kontur(p, 'var(--hot)', 4) + D.map(d => N.znak(d[2] ? 0 : 1, q.X(d[0]), q.Y(d[1]), 4)).join('') }); };
  const zeruj = c => { c.stop(); c.s.n = 0; };
  return {
    id: 'pojedynek', etap: 'uczy', nazwa: 'Pojedynek: ze zgięciem i bez', rysunek: 'Mapa sieci z kolanami w trakcie nauki', naglowek: 'Wynik pojedynku',
    pytanie: 'Dwie sieci mają te same neurony, te same dane i ten sam start. Jedna ma kolana, druga nie. O ile lepsza będzie pierwsza?', odpowiedz: 'O całą umiejętność. Druga zostaje w okolicach zgadywania i nie pomaga jej ani czas, ani dodatkowa warstwa.',
    stan: { k: 'tr', L: 1, n: 0, los: 1 }, suwaki: [['L', 'warstwy ukryte, po 8 neuronów', 1, 3, 1]], poZmianie: zeruj,
    przyciski: [...Object.keys(KSZT).map(k => ({ napis: KSZT[k][0], klik: c => { zeruj(c); c.s.k = k; }, wcisniety: c => c.s.k === k })), { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => c.biegnij(() => { c.s.n += 5; return c.s.n < 800; }, 60) }, { napis: 'Inny los', klik: c => { zeruj(c); c.s.los++; } }],
    obrazy: [['bez', 'Ta sama sieć bez zgięć', 'Mapa sieci bez zgięć w trakcie nauki', 'caly']],
    rysuj({ s, svg, o }) { const q = sieci(s); rys(svg, q.a, DANE[s.k]); rys(o.bez, q.b, DANE[s.k]); },
    rachunek({ s }) { const q = sieci(s), D = DANE[s.k]; return `<p>Kroki nauki: <b>${s.n}</b></p><table class="licz"><tr><th></th><th>trafione punkty</th></tr><tr><td>z kolanami</td><td><b>${traf(q.a, D)}%</b></td></tr><tr><td>bez zgięć</td><td><b>${traf(q.b, D)}%</b></td></tr><tr><td>rzut monetą</td><td>50%</td></tr></table><p>Obie mają tyle samo wag i ruszyły z tego samego losowania (dla kolan wagi są około 1,4 raza większe, bo tak się je losuje). Górna mapa to sieć z kolanami, dolna bez.</p>`; },
    zadania: [
      { tresc: 'Trójkąt: doprowadź sieć z kolanami do co najmniej 97%, gdy druga nie ma nawet 75%.', podpowiedz: 'Run. Jeśli utknie, naciśnij „Inny los”.', wniosek: 'Nikt nie wskazał sieci boków. Sama ustawiła kreski, a kolana pozwoliły je połączyć.', gotowe: ({ s }) => s.k === 'tr' && s.n > 0 && traf(sieci(s).a, DANE.tr) >= 97 && traf(sieci(s).b, DANE.tr) < 75 },
      { tresc: 'Ramka: znajdź liczbę warstw, przy której sieć z kolanami trafia co najmniej 95%.', podpowiedz: 'Ramka ma dziurę. Przypomnij sobie poprzedni przykład.', wniosek: 'Druga warstwa pozwala składać figury z figur. Sieci bez zgięć druga warstwa nie dała nic.', gotowe: ({ s }) => s.k === 'ra' && s.n > 0 && traf(sieci(s).a, DANE.ra) >= 95 }],
  };
})() };
Ksiazka.dodatek('figury', {
  nr: 'F', nazwa: 'Figury z prostych',
  wstep: 'Trzy proste zamykają trójkąt, więc po co kolano? Zabierz je i zobacz, co zostanie.',
  tresc: [
    `<p>Ta strona rozwija rozdziały <a href="#rozdzial-kolano">Kolano</a>, <a href="#rozdzial-dwie-cechy">Dwie cechy</a> i <a href="#rozdzial-warstwy">Warstwy</a>.</p>
<h2>Ile kolan zamyka obszar?</h2><p>Zacznijmy od osi, czyli od jednego wejścia. „W sam raz” to dwa warunki naraz: nie za nisko i nie za wysoko. Każdego pilnuje jeden neuron, który <b>odzywa się, gdy jest źle</b>, a milczy, gdy jest dobrze. Ostatni neuron zbiera skargi. Brak skarg oznacza środek.</p>`,
    F0,
    `<table><tr><th>wejść</th><th>obszar</th><th>najmniej neuronów</th><th>najprostsza figura</th></tr><tr><td>1</td><td>na osi</td><td><b>2</b></td><td>odcinek</td></tr><tr><td>2</td><td>na mapie</td><td><b>3</b></td><td>trójkąt</td></tr><tr><td>3</td><td>w przestrzeni</td><td><b>4</b></td><td>czworościan, czyli piramidka z trójkątów</td></tr><tr><td>n</td><td>w n wymiarach</td><td><b>n + 1</b></td><td>tego już nie narysujesz</td></tr></table><p>Do tego zawsze jeden neuron na końcu, który dodaje skargi. Z dwóch kolan możesz też zrobić garb, który w środku ma wartość największą. Znasz go jako <a href="#przyklad-daszek">Daszek</a>.</p>
<h2>Jak sprawdzić, czy punkt jest w środku?</h2><p>Trójkąt to trzy warunki naraz: jesteś po dobrej stronie <b>pierwszej</b> prostej <b>i</b> drugiej, <b>i</b> trzeciej. Każdą stronę sprawdza jedna prosta:</p><p class="wzor">z = n₁ · x + n₂ · y − d</p><p>Gdy z jest ujemne, jesteś po dobrej stronie. Gdy dodatnie, przeszedłeś przez bok i z mówi, jak daleko.</p>
<p>Zostaje słowo „i”. Neuron nie umie powiedzieć „i”. Umie mnożyć i dodawać. Sprawdź, co wyjdzie, gdy trzy proste po prostu doda, a co, gdy najpierw każdą zegnie.</p>`,
    F1,
    `<h2>Ta sieć zapisana wzorem</h2><p>Trójkąt to sieć o warstwach 2, 3, 1. Każdy bok jest jednym wierszem tabeli wag, a odległość boku to jego przesunięcie ze znakiem minus:</p>
<table class="licz"><tr><th>neuron</th><th>waga x</th><th>waga y</th><th>b</th></tr>${KIER.map((k, i) => `<tr><td>${['dolny', 'prawy', 'lewy'][i]}</td><td>${N.f(k[0])}</td><td>${N.f(k[1])}</td><td>−1,2</td></tr>`).join('')}</table>
<p class="r">skargi = max(0; W · punkt + b)<br>wynik = 0,02 − skarga₁ − skarga₂ − skarga₃</p><p>Przesuwasz bok, zmieniasz b. Obracasz bok, zmieniasz wagi w jego wierszu. Dokładasz bok, dopisujesz wiersz i neuron. Małe 0,02 jest po to, żeby zero skarg dawało wynik dodatni.</p>
<h2>Dlaczego suma prostych nie wystarcza</h2><p>Dodaj dwie proste, a x zbierze się z x, a y z y:</p><p class="wzor">(2x + y − 3) + (−x + 4y + 1) = x + 5y − 2</p><p>Wyszła jedna prosta. Z trzema, stu i milionem jest tak samo. Pojedyncze boki znikają w sumie i nikt już nie odczyta, <b>który</b> warunek był złamany.</p>
<h2>Co robi kolano</h2><p>Kolano zamienia „jesteś 2 kroki po dobrej stronie” na zwykłe zero. Dzięki temu dobra strona jednego boku <b>nie może nadrobić</b> złej strony innego. Suma jest zerem tylko wtedy, gdy milczą wszystkie boki naraz. To właśnie jest „i”:</p><p class="wzor">max(0; z₁) + max(0; z₂) + max(0; z₃) = 0</p>
<table><tr><th>sposób</th><th>co oddaje bok</th><th>figura</th><th>czy da się uczyć</th></tr><tr><td><b>bez zgięcia</b></td><td>dowolną liczbę, także ujemną</td><td>jedna prosta albo nic</td><td>tak, ale nie ma czego</td></tr><tr><td><b>tak albo nie</b> (próg)</td><td>1 albo 0, potem suma − 2,5</td><td>dokładny trójkąt</td><td>nie: wszędzie płasko, nachylenie 0</td></tr><tr><td><b>kolano</b></td><td>0 albo „jak daleko poza”</td><td>trójkąt</td><td>tak: poza bokiem jest nachylenie, które mówi, w którą stronę go przesunąć</td></tr></table>
<p>Dlaczego nie zbudować od razu neuronu od trójkątów? Można, ale jutro potrzebny byłby neuron od kół, a pojutrze od litery A. Prosta z kolanem to klocek, z którego powstaje każda z tych figur.</p>`,
    F2,
    `<p>Tak z jednej warstwy wychodzą figury <b>wypukłe</b>, czyli bez wcięć i dziur, jeśli każdy neuron pilnuje jednego boku. Na wcięcia i dziury potrzeba czegoś więcej.</p><h2>Figury z figur</h2>`,
    F3,
    `<h2>A teraz niech uczy się sama</h2><p>Dotąd boki ustawiał człowiek. Teraz dwie sieci dostają 160 punktów z odpowiedziami. Różni je tylko zgięcie.</p>`,
    F4,
    `<h2>To samo w Javie</h2>
<pre>// boki[k] = {n1, n2, d}: kierunek na zewnątrz i odległość
boolean wSrodku(double[][] boki, double x, double y) {
    double kara = 0;
    for (double[] b : boki) {
        double z = b[0] * x + b[1] * y - b[2];
        kara += Math.max(0, z);   // usuń Math.max, a figura zniknie
    }
    return kara &lt; 0.02;
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Sieć rysuje trójkąt, bo ma trzy proste”. Proste ma także sieć bez zgięć. Trójkąt bierze się z tego, że kolano nie pozwala im się nawzajem skasować.</p></div>`],
});
}

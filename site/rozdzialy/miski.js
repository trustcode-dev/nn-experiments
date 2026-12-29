// Miski błędu: ile ich jest, jak daleko od siebie, jak głębokie i jak szerokie.
{
const srk = (d, f) => { let s = 0, c = 0; for (const [x, t, w = 1] of d) { s += w * (f(x) - t) ** 2; c += w; } return s / c; };
const LIT = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', odl = (a, b) => Math.hypot(...a.map((v, i) => v - b[i])), dodaj = (w, i, h) => w.map((v, k) => k === i ? v + h : v);
const nachyl = (F, w) => w.map((_, i) => (F(dodaj(w, i, 1e-4)) - F(dodaj(w, i, -1e-4))) / 2e-4);
// krzywizny w punkcie: [xx, yy, xy, najmniejsza, największa]; przy jednej wadze wszystkie takie same
const krzyw = (F, w) => { const h = .004, z = F(w), k = i => (F(dodaj(w, i, h)) + F(dodaj(w, i, -h)) - 2 * z) / h / h, a = k(0); if (w.length === 1) return [a, a, 0, a, a]; const b = k(1), c = (F([w[0] + h, w[1] + h]) + F([w[0] - h, w[1] - h]) - F([w[0] + h, w[1] - h]) - F([w[0] - h, w[1] + h])) / 4 / h / h, m = (a + b) / 2, d = Math.hypot((a - b) / 2, c); return [a, b, c, m - d, m + d]; };
// dna misek: najniższe punkty siatki, dociągnięte metodą Newtona; średnica z krzywizny, na wysokości 0,1 · gora nad dnem
const PAM = new Map();
const miski = (id, s, o) => {
  const k = id + JSON.stringify(o.klucz.map(q => s[q])); if (PAM.has(k)) return PAM.get(k);
  const F = w => o.E(s, w), [a, b] = o.D, n = o.dw ? 70 : 800, at = i => a + (b - a) * i / n, kand = [], M = [], gora = o.gora(s);
  if (o.dw) { const V = Array.from({ length: n + 1 }, (_, j) => Array.from({ length: n + 1 }, (_, i) => F([at(i), at(j)]))); for (let j = 1; j < n; j++) for (let i = 1; i < n; i++) { let ok = true; for (let y = -1; y < 2; y++) for (let x = -1; x < 2; x++) if ((x || y) && V[j + y][i + x] < V[j][i]) ok = false; if (ok) kand.push([at(i), at(j)]); } }
  else { const V = Array.from({ length: n + 1 }, (_, i) => F([at(i)])); for (let i = 1; i < n; i++) if (V[i] <= V[i - 1] && V[i] <= V[i + 1]) kand.push([at(i)]); }
  for (let w of kand) {
    for (let t = 0; t < 12; t++) { const g = nachyl(F, w), h = krzyw(F, w); if (h[3] <= 1e-6) break; const d = h[0] * h[1] - h[2] * h[2], q = o.dw ? [w[0] - (h[1] * g[0] - h[2] * g[1]) / d, w[1] - (h[0] * g[1] - h[2] * g[0]) / d] : [w[0] - g[0] / h[0]]; if (!(F(q) <= F(w))) break; w = q; }
    const h = krzyw(F, w); if (h[4] < gora / (b - a) ** 2 || M.some(m => odl(m.w, w) < (b - a) * .02)) continue;
    M.push({ w, e: F(w), d: [h[4], h[3]].map(v => v < gora / (b - a) ** 2 ? Infinity : 2 * Math.sqrt(.2 * gora / v)) });
  }
  M.sort((x, y) => Math.round((x.e - y.e) * 1e5) || x.w[0] - y.w[0]); M.forEach((m, i) => { m.l = LIT[i] || ''; });
  if (PAM.size > 400) PAM.clear(); PAM.set(k, M); return M;
};
const NAZ = ['w1', 'w2'], stan = (o, s) => o.dw ? [s.w1, s.w2] : [s.w1], wpisz = (o, s, w) => { w.forEach((v, i) => { s[NAZ[i]] = v; }); };
const krok = (o, s, w) => { const g = nachyl(q => o.E(s, q), w); return w.map((v, i) => v - s.tempo * g[i]); };
const poza = (o, w) => w.some(v => !(v >= o.D[0] - 1e-9 && v <= o.D[1] + 1e-9));
const gdzie = (o, w, M) => { if (poza(o, w)) return 'poza mapą'; let b = null, r = (o.D[1] - o.D[0]) * .05; for (const m of M) if (odl(m.w, w) < r) { r = odl(m.w, w); b = m; } return b ? 'miska ' + b.l : 'nie w misce'; };
const policz = (o, s, M) => { const c = {}; s.kul.forEach(w => { const k = gdzie(o, w, M); c[k] = (c[k] || 0) + 1; }); return Object.entries(c).sort((a, b) => b[1] - a[1]); };
const obwod = 'stroke="var(--card)" stroke-width="2"', bezZgiecia = t => Math.max(0, Math.min(1, t));
const kolorPola = (h, dno = 0) => { const t = bezZgiecia((h.reduce((a, b) => a + b) / h.length - dno) / (1 - dno)); return t < .4 ? `color-mix(in oklab,var(--yes) ${Math.round(95 - 200 * t)}%,var(--card))` : `color-mix(in oklab,var(--neg) ${Math.round(12 + 110 * (t - .4))}%,var(--card))`; };
function rysuj1(o, id) { return ({ s, svg }) => {
  const M = miski(id, s, o), g = o.gora(s), F = x => o.E(s, [x]), [a, b] = o.D;
  N.wykres(svg, { h: 330, x: [a, b, (b - a) / 4], y: [0, g, g / 4], xl: 'waga w', yl: 'błąd', rysuj: q => q.krzywa(F, 'var(--hot)', 4)
    + M.map(m => N.linia(q.X(m.w[0] - m.d[0] / 2), q.Y(m.e + g * .1), q.X(m.w[0] + m.d[0] / 2), q.Y(m.e + g * .1), 'var(--yes)', 3) + N.napis(q.X(m.w[0]), q.Y(m.e + g * .1) - 8, m.l, 'middle', 'font-weight:600;font-size:16px')).join('')
    + s.t.slice(-40).map(w => N.kropka(q.X(w[0]), q.Y(F(w[0])), 3.5, 'var(--soft)')).join('')
    + (s.kul.length ? s.kul.filter(w => !poza(o, w)).map(w => N.kropka(q.X(w[0]), q.Y(F(w[0])), 6, 'var(--ink)', obwod)).join('') : poza(o, [s.w1]) ? '' : N.kropka(q.X(s.w1), q.Y(Math.min(g, F(s.w1))), 9, 'var(--ink)', obwod)) });
}; }
function rysuj2(o, id) { return ({ s, svg, o: ob }) => {
  const M = miski(id, s, o), g = o.gora(s), [a, b] = o.D, dno = M.length ? M[0].e / g : 0, F = (x, y) => o.E(s, [x, y]), u = v => (v - a) / (b - a), W = N.rozmiar(svg, 380), P = N.rzut(W, s.obr, Math.min(265, W * .66), 264, 165), h = (x, y) => F(a + (b - a) * x, a + (b - a) * y) / g, na = w => P(u(w[0]), u(w[1]), bezZgiecia(F(...w) / g));
  const kule = s.kul.length ? s.kul.filter(w => !poza(o, w)) : poza(o, stan(o, s)) ? [] : [stan(o, s)], droga = [...s.t, ...(s.kul.length ? [] : [stan(o, s)])].filter(w => !poza(o, w)), r = s.kul.length ? 5.5 : 9;
  svg.innerHTML = N.plat(P, h, q => kolorPola(q, dno), 30).sort((x, y) => x[0] - y[0]).map(q => q[1].replace('fill-opacity=".8"', '')).join('') + `<polyline points="${droga.map(w => na(w).map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` + kule.map(w => N.kropka(...na(w), r, 'var(--hot)', obwod)).join('')
    + M.slice(0, 9).map(m => { const p = na(m.w); return N.napis(p[0], p[1] + 5, m.l, 'middle', 'font-weight:600;font-size:16px;paint-order:stroke;stroke:var(--card);stroke-width:5px'); }).join('') + N.napis(...P(.5, -.1, 0), 'w₁', 'middle', 'font-weight:600') + N.napis(...P(1.1, .5, 0), 'w₂', 'middle', 'font-weight:600');
  N.mapa(ob.mapa, { h: 340, x: [a, b, (b - a) / 4], y: [a, b, (b - a) / 4], xl: 'w₁', yl: 'w₂', tlo: (x, y) => { const t = bezZgiecia((F(x, y) / g - dno) / (1 - dno)); return t < .4 ? [0, .85 - 2 * t] : [1, .05 + (t - .4) * 1.1]; }, rysuj: q => [.08, .2, .35, .5, .65, .8].map(v => q.kontur((x, y) => F(x, y) - (dno + v * (1 - dno)) * g, 'var(--soft)', 1)).join('') + `<polyline points="${droga.map(w => q.X(w[0]).toFixed(1) + ',' + q.Y(w[1]).toFixed(1)).join(' ')}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` + kule.map(w => N.kropka(q.X(w[0]), q.Y(w[1]), s.kul.length ? 5 : 8, 'var(--hot)', obwod)).join('') + M.map(m => N.napis(q.X(m.w[0]), q.Y(m.w[1]) + 5, m.l, 'middle', 'font-weight:600;font-size:15px;paint-order:stroke;stroke:var(--card);stroke-width:4px')).join('') });
}; }
const sred = d => isFinite(d) ? N.f(d) : 'bez końca';
function rachunek(o, id) { return c => {
  const s = c.s, M = miski(id, s, o), w = stan(o, s), g = nachyl(q => o.E(s, q), w), n = s.t.length;
  const kulka = s.kul.length ? `<p><b>30 kulek${c.biegnie ? ' jeszcze się toczy' : ''}:</b> ${policz(o, s, M).slice(0, 7).map(q => `${q[0]}: ${q[1]}`).join(', ')}.</p>` : poza(o, w) ? '<p><b>Kulka wyleciała poza wykres.</b> Tempo jest za duże dla tak stromych ścian.</p>' : `<p class="f">w = ${o.dw ? '(' + w.map(v => N.f(v)).join('; ') + ')' : N.f(w[0])}, błąd ${N.f(o.E(s, w), 3)}</p><p>Nachylenie: ${g.map(v => N.f(v, 3)).join(' i ')}. Kroków: ${n}. Kulka: ${gdzie(o, w, M)}.</p>`;
  return `<p>${typeof o.siec === 'function' ? o.siec(s) : o.siec}</p>${kulka}<p class="duzy">Misek: ${M.length}</p>` + (M.length ? `<table class="licz"><tr><th></th><th>${o.dw ? 'wagi' : 'waga'}</th><th>dno</th><th>średnica</th></tr>${M.slice(0, 6).map(m => `<tr><td>${m.l}</td><td>${m.w.map(v => N.f(v)).join('; ')}</td><td>${N.f(m.e, 3)}</td><td>${sred(m.d[0])}${o.dw ? ' × ' + sred(m.d[1]) : ''}</td></tr>`).join('')}</table>${M.length > 1 ? `<p>Odległość A–B: <b>${N.f(odl(M[0].w, M[1].w))}</b>.${M.length > 6 ? ' W tabeli jest sześć najgłębszych.' : ''}</p>` : ''}` : '');
}; }
// wspólna obudowa przykładu; o: E(s, w), D: zakres wag, gora(s): górna granica błędu, klucz: co zmienia teren
function zrob(id, o, e) {
  const start = { ...o.p, w1: o.w[0], ...(o.dw ? { w2: o.w[1], obr: o.obr ?? 215 } : {}), tempo: o.tempo[0], t: [], kul: [], los: 1 }, czysc = c => { c.stop(); c.s.t = []; c.s.kul = []; }, doOkna = (s, w) => w.map(v => Math.max(o.D[0], Math.min(o.D[1], v)));
  return { przyklad: {
    id, etap: 'uczy', ...e, naglowek: 'Zmierzone na tym terenie', rysunek: o.dw ? 'Teren błędu dla dwóch wag w rzucie przestrzennym, z oznaczonymi miskami i kulką' : 'Krzywa błędu dla jednej wagi, z oznaczonymi miskami, ich średnicami i kulką', stan: start,
    suwaki: [...(o.dw ? [['w1', 'kulka: waga w₁', o.D[0], o.D[1], .05], ['w2', 'kulka: waga w₂', o.D[0], o.D[1], .05], ['obr', 'obrót terenu, °', 0, 360, 5]] : [['w1', 'kulka: waga w', o.D[0], o.D[1], .05]]), ...o.suwaki, ['tempo', 'tempo nauki', ...o.tempo.slice(1)]],
    poZmianie(c, k) { if (k === 'obr' || k === 'tempo') return; czysc(c); wpisz(o, c.s, doOkna(c.s, stan(o, c.s))); },
    przyciski: [...(o.ust || []).map(q => ({ napis: q[0], klik: c => { czysc(c); Object.assign(c.s, q[1]); wpisz(o, c.s, doOkna(c.s, stan(o, c.s))); }, wcisniety: c => Object.keys(q[1]).every(k => c.s[k] === q[1][k]) })),
      { napis: c => c.biegnie && !c.s.kul.length ? 'Pauza' : 'Run', klik: c => { if (c.biegnie) return c.stop(); if (c.s.kul.length || poza(o, stan(o, c.s))) { czysc(c); wpisz(o, c.s, [...o.w]); } c.biegnij(() => { const s = c.s, w = stan(o, s), n = krok(o, s, w); s.t.push(w); wpisz(o, s, n); return odl(w, n) > (o.D[1] - o.D[0]) * 2e-5 && !poza(o, n) && s.t.length < 400; }, 50); } },
      { napis: 'Puść 30 kulek', klik: c => { czysc(c); const s = c.s, r = N.los(s.los++ * 31), [a, b] = o.D; s.kul = Array.from({ length: 30 }, () => o.w.map(() => a + (b - a) * (.03 + .94 * r()))); let n = 0; c.biegnij(() => { for (let k = 0; k < 4; k++) s.kul = s.kul.map(w => poza(o, w) ? w : krok(o, s, w)); return ++n < 75; }, 50); } }],
    ...(o.dw ? { obrazy: [['mapa', 'Ten sam teren z góry. Dotknij, żeby postawić kulkę', 'Mapa poziomic błędu dla dwóch wag', 'caly']], dotyk(c, x, y) { czysc(c); wpisz(o, c.s, [x, y].map(v => Math.round(v * 20) / 20)); } } : {}),
    rysuj: (o.dw ? rysuj2 : rysuj1)(o, id), rachunek: rachunek(o, id),
    zadania: e.zadania.map(z => ({ ...z, gotowe: ({ s }) => z.gotowe(s, () => miski(id, s, o), o) })),
  } };
}
const czworo = (a, b, c, d) => `<ul><li><b>Dlaczego tyle misek?</b> ${a}</li><li><b>Od czego zależy odległość?</b> ${b}</li><li><b>Od czego zależy głębokość?</b> ${c}</li><li><b>Od czego zależy średnica?</b> ${d}</li></ul>`;
const doszla = (s, M, l) => s.t.length > 0 && !!M.find(m => (!l || m.l === l) && odl(m.w, s.w2 === undefined ? [s.w1] : [s.w1, s.w2]) < .05);

const XS = [[-1, 1], [-.5, -1], [.5, -1], [1, 1]];
// wynik = w · max(0; w · x): dodatnia waga obsługuje dane po prawej, ujemna po lewej; p: udział danych po prawej
const grupy = (w, a, b, p) => 7 / 6 * (w >= 0 ? p * (w * w - a) ** 2 + (1 - p) * b * b : (1 - p) * (w * w - b) ** 2 + p * a * a);
const fala = (w, R, v) => [1 - .55 * v, 1 - .2 * v, 1 + .3 * v].reduce((e, k) => e + (Math.sin(w * R * k) - Math.sin(.6 * R * k)) ** 2, 0) / 3;
const PROG = Array.from({ length: 17 }, (_, i) => -4 + i / 2), th = Math.tanh;

// --- prawdziwe sieci: Adeli czy maskowy po dwóch pomiarach dzioba, 80 ptaków ---
const PT80 = (() => { const r = N.los(21), a = PINGWINY.filter(p => p[0] < 2).map(p => [(p[1] - 44) / 5.5, (p[2] - 17) / 2, p[0]]); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, 80); })();
const buduj = (L, H) => Array.from({ length: L + 1 }, (_, k) => [k < L ? H : 1, k ? H : 2]), ileW = S => S.reduce((a, q) => a + q[0] * (q[1] + 1), 0);
// sk: skrót, czyli wynik warstwy + jej wejście
const licz = (S, w, x, sk, sl) => { let a = x, o = 0; for (let k = 0; k < S.length; k++) { const [n, q] = S[k], b = [], z = []; for (let j = 0; j < n; j++) { let v = w[o + q]; for (let i = 0; i < q; i++) v += w[o + i] * a[i]; o += q + 1; z.push(v); b.push(k < S.length - 1 ? N.mx(v) + (sk && k ? a[j] : 0) : v); } if (sl) sl.push([a, z]); a = b; } return a[0]; };
const strata = (S, w, sk) => PT80.reduce((L, d) => { const z = licz(S, w, d, sk); return L + Math.log(1 + Math.exp(-Math.abs(z))) + N.mx(d[2] ? -z : z); }, 0) / PT80.length;
const grad = (S, w, sk) => { const g = new Float64Array(w.length), P = []; let o = 0; S.forEach(q => { P.push(o); o += q[0] * (q[1] + 1); }); for (const d of PT80) { const sl = []; let e = [N.esy(licz(S, w, d, sk, sl)) - d[2]]; for (let k = S.length - 1; k >= 0; k--) { const [n, q] = S[k], nx = Array(q).fill(0), [a, z] = sl[k], ost = k === S.length - 1; for (let j = 0; j < n; j++) { if (sk && k && !ost) nx[j] += e[j]; if (!e[j] || (!ost && z[j] <= 0)) continue; const b = P[k] + j * (q + 1); for (let i = 0; i < q; i++) { g[b + i] += e[j] * a[i]; nx[i] += e[j] * w[b + i]; } g[b + q] += e[j]; } e = nx; } } return g.map(v => v / PT80.length); };
const gauss = r => () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.283 * r());
const losuj = (S, los) => { const g = gauss(N.los(los)), w = []; for (const [n, q] of S) for (let j = 0; j < n; j++) { for (let i = 0; i < q; i++) w.push(g() * Math.sqrt(2 / q)); w.push(0); } return Float64Array.from(w); };
// schodzenie z wygładzaniem kroków (Adam); pochodna(w, krok) zwraca nachylenia
const schodz = (w, ile, tempo, pochodna) => { const m = new Float64Array(w.length), v = new Float64Array(w.length); for (let t = 1; t <= ile; t++) { const g = pochodna(w, t); for (let i = 0; i < w.length; i++) { m[i] = .9 * m[i] + .1 * g[i]; v[i] = .999 * v[i] + .001 * g[i] ** 2; w[i] -= tempo * m[i] / (1 - .9 ** t) / (Math.sqrt(v[i] / (1 - .999 ** t)) + 1e-8); } } return w; };
const zapam = (P, k, f) => { if (!P.has(k)) { if (P.size > 40) P.clear(); P.set(k, f()); } return P.get(k); };
// siatka wartości i odczyt z interpolacją; x, y w zakresie 0..1
const siatka = (n, f) => { const V = []; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) V.push(f(i / (n - 1), j / (n - 1))); return (x, y) => { const p = bezZgiecia(x) * (n - 1.001), q = bezZgiecia(y) * (n - 1.001), i = Math.floor(p), j = Math.floor(q), c = (a, b) => V[b * n + a]; return (c(i, j) * (1 - p + i) + c(i + 1, j) * (p - i)) * (1 - q + j) + (c(i, j + 1) * (1 - p + i) + c(i + 1, j + 1) * (p - i)) * (q - j); }; };
const ZAK = .5, PS = new Map(), plaster = s => zapam(PS, [s.L, s.sk, s.los].join(), () => {
  const S = buduj(s.L, 6), w = schodz(losuj(S, s.los), 300, .01, q => grad(S, q, s.sk)), g = gauss(N.los(s.los * 7 + 1));
  const kier = () => { const d = Array.from(w, g); let o = 0; for (const [n, q] of S) for (let j = 0; j < n; j++) { let a = 0, b = 0; for (let i = 0; i <= q; i++) { a += w[o + i] ** 2; b += d[o + i] ** 2; } for (let i = 0; i <= q; i++) d[o + i] *= Math.sqrt(a / b); o += q + 1; } return d; }, a = kier(), b = kier();
  return { n: w.length, e: strata(S, w, s.sk), at: siatka(27, (x, y) => strata(S, w.map((v, i) => v + ZAK * ((2 * x - 1) * a[i] + (2 * y - 1) * b[i])), s.sk)) };
});
const PD = new Map(), droga = s => zapam(PD, [s.H, s.los].join(), () => {
  const S = buduj(1, s.H), ucz = l => schodz(losuj(S, l), 600, .02, w => grad(S, w, 0)), A = ucz(s.los * 2 - 1), B = ucz(s.los * 2), r = N.los(9);
  const luk = (M, t) => A.map((v, i) => (1 - t) ** 2 * v + 2 * t * (1 - t) * M[i] + t * t * B[i]), prosto = t => A.map((v, i) => v + t * (B[i] - v));
  const M = schodz(A.map((v, i) => (v + B[i]) / 2), 800, .03, M => { const t = r(); return grad(S, luk(M, t), 0).map(v => v * 2 * t * (1 - t)); });
  // płaszczyzna przez A, B i punkt gięcia M: cały łuk w niej leży
  const e1 = B.map((v, i) => v - A[i]), d = Math.sqrt(e1.reduce((a, v) => a + v * v, 0)), c = M.reduce((a, v, i) => a + (v - A[i]) * e1[i], 0) / d / d, e2 = M.map((v, i) => v - A[i] - c * e1[i]), h = Math.sqrt(e2.reduce((a, v) => a + v * v, 0)), kr = h / d / 2;
  const x0 = -.35, x1 = 1.35, y0 = -.45 * Math.max(.6, kr), y1 = Math.max(.6, kr) * 1.6, at = siatka(41, (x, y) => { const u = x0 + (x1 - x0) * x, v = (y0 + (y1 - y0) * y) * d / h; return strata(S, A.map((q, i) => q + u * e1[i] + v * e2[i]), 0); });
  const profil = f => Array.from({ length: 41 }, (_, i) => strata(S, f(i / 40), 0));
  return { S, A, B, luk: t => luk(M, t), prosto, x: [x0, x1], y: [y0, y1], at: (x, y) => at((x - x0) / (x1 - x0), (y - y0) / (y1 - y0)), pl: t => [2 * t * (1 - t) * c + t * t, 2 * t * (1 - t) * h / d], pp: profil(prosto), pk: profil(t => luk(M, t)) };
});
const z41 = V => t => { const p = bezZgiecia(t) * 39.999, i = Math.floor(p); return V[i] + (V[i + 1] - V[i]) * (p - i); };

const PRZ_SKROTY = { przyklad: {
  id: 'skroty', etap: 'uczy', nazwa: 'Plaster wielkiej sieci i skróty', naglowek: 'Zmierzone na tej sieci', rysunek: 'Powierzchnia błędu prawdziwej sieci w dwóch losowych kierunkach',
  pytanie: 'Sieć ma 12 warstw i zwykle nie chce się uczyć. Dodajesz skróty: każda warstwa dokłada coś do swojego wejścia, zamiast je zastępować. Pomoże?',
  odpowiedz: 'Bardzo. Bez skrótów sygnał łatwo gaśnie po drodze i sieć utyka z dużym błędem. Skrótem przechodzi bez straty, w obie strony.',
  stan: { L: 4, sk: 0, los: 1, obr: 215 },
  suwaki: [['L', 'warstwy ukryte', 2, 12, 1], ['obr', 'obrót, °', 0, 360, 5]],
  przyciski: [{ napis: 'Bez skrótów', klik: c => { c.s.sk = 0; }, wcisniety: c => !c.s.sk }, { napis: 'Ze skrótami', klik: c => { c.s.sk = 1; }, wcisniety: c => !!c.s.sk }, { napis: 'Inny start', klik: c => { c.s.los = c.s.los % 12 + 1; } }],
  obrazy: [['profil', 'Jedno cięcie nożem: profil przez środek plastra', 'Błąd wzdłuż jednego losowego kierunku', 'caly']],
  rysuj({ s, svg, o }) {
    const T = plaster(s), W = N.rozmiar(svg, 380), P = N.rzut(W, s.obr, Math.min(265, W * .66), 264, 165), h = (x, y) => T.at(x, y) / 2;
    svg.innerHTML = N.plat(P, h, q => kolorPola(q), 26).sort((a, b) => a[0] - b[0]).map(q => q[1].replace('fill-opacity=".8"', '')).join('') + N.kropka(...P(.5, .5, bezZgiecia(T.e / 2)), 8, 'var(--hot)', obwod) + N.napis(...P(.5, -.1, 0), 'kierunek 1', 'middle', 'font-weight:600') + N.napis(...P(1.08, .5, 0), 'kierunek 2', 'middle', 'font-weight:600');
    N.wykres(o.profil, { h: 220, x: [-ZAK, ZAK, ZAK / 2], y: [0, 2, .5], xl: 'kierunek 1', yl: 'błąd', rysuj: q => q.krzywa(x => T.at((x / ZAK + 1) / 2, .5), 'var(--knee)', 4) + N.kropka(q.X(0), q.Y(T.e), 8, 'var(--hot)', obwod) });
  },
  rachunek({ s }) { const T = plaster(s); return `<p>Wag i przesunięć: <b>${T.n}</b>, start nr ${s.los}.</p><p class="duzy">Błąd po nauce: ${N.f(T.e, 3)}</p><p>${T.e > .5 ? '<b>Sieć niczego się nie nauczyła.</b> Każdemu ptakowi daje prawie tę samą szansę.' : 'Sieć odróżnia gatunki.'}</p><p>Różowa kropka to nauczona sieć. Wszystko powyżej błędu 2 jest ucięte. To plaster w dwóch losowych kierunkach spośród ${T.n}, więc inny start pokaże inny kształt.</p>`; },
  zadania: [
    { tresc: 'Znajdź głęboką sieć (co najmniej 10 warstw) bez skrótów, która się nie nauczyła.', podpowiedz: '12 warstw, a potem „Inny start”, jeśli trzeba.', wniosek: 'Błąd powyżej 0,5. Kulka utknęła na płaskowyżu i nauka stoi.', gotowe: ({ s }) => !s.sk && s.L >= 10 && plaster(s).e > .5 },
    { tresc: 'Dodaj skróty przy co najmniej 10 warstwach i zejdź z błędem poniżej 0,1.', podpowiedz: 'Zostaw te same ustawienia i naciśnij „Ze skrótami”.', wniosek: 'Ta sama głębokość i te same dane. Dzięki skrótom uczą się dziś sieci mające setki warstw.', gotowe: ({ s }) => !!s.sk && s.L >= 10 && plaster(s).e < .1 }],
} };
const PRZ_DROGA = { przyklad: {
  id: 'dolem', etap: 'miara', nazwa: 'Dołem między miskami', naglowek: 'Gdzie teraz stoisz', rysunek: 'Mapa błędu z dwiema nauczonymi sieciami, prostą drogą i łukiem',
  pytanie: 'Dwie sieci uczyły się osobno i mają zupełnie inne wagi. Idziesz od jednej do drugiej. Czy po drodze musisz wejść pod górę?',
  odpowiedz: 'Na wprost zwykle tak. Łukiem często da się przejść cały czas nisko, i każda sieć po drodze dalej rozpoznaje pingwiny.',
  stan: { t: 0, luk: 0, H: 12, los: 1 },
  suwaki: [['t', 'jak daleko od sieci A do sieci B', 0, 1, .025], ['H', 'neurony w warstwie', 4, 20, 4]],
  przyciski: [{ napis: 'Na wprost', klik: c => { c.s.luk = 0; }, wcisniety: c => !c.s.luk }, { napis: 'Łukiem', klik: c => { c.s.luk = 1; }, wcisniety: c => !!c.s.luk }, { napis: c => c.biegnie ? 'Pauza' : 'Przejdź', klik: c => { if (!c.biegnie && c.s.t >= 1) c.s.t = 0; c.biegnij(() => { c.s.t = Math.min(1, +(c.s.t + .025).toFixed(3)); return c.s.t < 1; }, 90); } }, { napis: 'Inne dwie sieci', klik: c => { c.stop(); Object.assign(c.s, { los: c.s.los % 8 + 1, t: 0 }); } }],
  obrazy: [['profil', 'Błąd po drodze', 'Błąd wzdłuż prostej i wzdłuż łuku', ''], ['gat', 'Co rozpoznaje sieć w tym miejscu', 'Mapa odpowiedzi sieci na tle pingwinów', '']],
  rysuj({ s, svg, o }) {
    const T = droga(s), g = Math.max(.12, ...T.pp, ...T.pk), k = g > .6 ? .5 : g > .24 ? .2 : .05, gora = Math.ceil(g / k) * k, ja = s.luk ? T.pl(s.t) : [s.t, 0], w = s.luk ? T.luk(s.t) : T.prosto(s.t), dol = Math.min(...T.pk), Hi = .7;
    N.mapa(svg, { h: 360, x: [T.x[0], T.x[1], 9], y: [T.y[0], T.y[1], 9], xl: 'od A do B', yl: 'w bok', xn: () => '', yt: [''], tlo: (x, y) => { const t = bezZgiecia(Math.log(T.at(x, y) / dol) / Math.log(Hi / dol)); return t < .45 ? [0, .85 - 1.85 * t] : [1, .05 + (t - .45) * 1.1]; },
      rysuj: q => [.06, .1, .2, .4, .8].map(v => q.kontur((x, y) => T.at(x, y) - v, 'var(--soft)', 1)).join('') + N.linia(q.X(0), q.Y(0), q.X(1), q.Y(0), 'var(--neg)', 3, N.kreski) + `<polyline points="${Array.from({ length: 41 }, (_, i) => T.pl(i / 40)).map(p => q.X(p[0]).toFixed(1) + ',' + q.Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="var(--knee)" stroke-width="3"/>` + [['A', 0], ['B', 1]].map(([l, x]) => N.kropka(q.X(x), q.Y(0), 5, 'var(--ink)') + N.napis(q.X(x), q.Y(0) + 24, l, 'middle', 'font-weight:600;font-size:17px;paint-order:stroke;stroke:var(--card);stroke-width:5px')).join('') + N.kropka(q.X(ja[0]), q.Y(ja[1]), 9, 'var(--hot)', obwod) });
    N.wykres(o.profil, { h: 230, x: [0, 1, .5], y: [0, gora, k], xl: 'droga od A do B', yl: 'błąd', rysuj: q => q.krzywa(z41(T.pp), 'var(--neg)', 3, N.kreski) + q.krzywa(z41(T.pk), 'var(--knee)', 3) + N.kropka(q.X(s.t), q.Y(z41(s.luk ? T.pk : T.pp)(s.t)), 8, 'var(--hot)', obwod) });
    N.mapa(o.gat, { h: 230, x: [32, 60, 7], y: [13, 22, 3], xl: 'długość dzioba, mm', yl: 'wysokość dzioba, mm', tlo: (x, y) => { const p = N.esy(licz(T.S, w, [(x - 44) / 5.5, (y - 17) / 2], 0)); return [p > .5 ? 1 : 0, Math.abs(p - .5) * .8]; }, rysuj: q => PT80.map(p => N.znak(p[2], q.X(p[0] * 5.5 + 44), q.Y(p[1] * 2 + 17), 4)).join('') });
  },
  rachunek({ s }) { const T = droga(s), w = s.luk ? T.luk(s.t) : T.prosto(s.t), zle = PT80.filter(d => (licz(T.S, w, d, 0) > 0 ? 1 : 0) !== d[2]).length; return `<p>Dwie osobno nauczone sieci, każda ma ${ileW(T.S)} wag.</p><p class="f">błąd w tym miejscu: ${N.f(strata(T.S, w, 0), 3)}</p><p>Pomylonych pingwinów: <b>${zle}</b> z 80.</p><table class="licz"><tr><th></th><th>najwyższy błąd</th></tr><tr><td>na wprost</td><td>${N.f(Math.max(...T.pp), 3)}</td></tr><tr><td>łukiem</td><td>${N.f(Math.max(...T.pk), 3)}</td></tr></table><p>Pomarańczowa przerywana droga idzie na wprost, fioletowa łukiem. Mapa to przekrój, w którym leżą obie. Łuk też znalazła nauka: wyginała drogę tak, żeby błąd na niej był jak najmniejszy.</p>`; },
  zadania: [
    { tresc: 'Idź na wprost i stań na grzbiecie: błąd co najmniej trzy razy większy niż w A.', podpowiedz: 'Zostaw 12 neuronów i szukaj w środku drogi.', wniosek: 'Średnia dwóch dobrych sieci nie musi być dobrą siecią.', gotowe: ({ s }) => !s.luk && s.t > 0 && s.t < 1 && z41(droga(s).pp)(s.t) > 3 * droga(s).pp[0] },
    { tresc: 'Stań w połowie łuku i sprawdź, że błąd nie przekracza 0,06.', podpowiedz: 'Przycisk „Łukiem” i suwak na 0,5.', wniosek: 'Inne wagi niż w A i w B, a pingwiny nadal rozpoznane. To jedna długa dolina, a nie dwie osobne miski.', gotowe: ({ s }) => !!s.luk && s.t === .5 && z41(droga(s).pk)(.5) < .06 }],
} };

Ksiazka.dodatek('miski', {
  nr: 'D', nazwa: 'Miski błędu',
  wstep: 'Raz jedna miska, raz dwie, raz cały las. Skąd się biorą, dlaczego jedne są głębokie, a inne płytkie, i co decyduje o tym, w której wyląduje kulka.',
  tresc: [
    `<p>Ta strona rozwija rozdziały <a href="#rozdzial-krok">Nachylenie i krok</a> i <a href="#rozdzial-lancuch">Łańcuch</a>. Obok stoi <a href="#krajobraz">Krajobraz błędu</a>, gdzie to samo oglądasz na prawdziwych pingwinach. Tutaj dane są małe i wymyślone, żeby przyczynę było widać gołym okiem. Dopiero dwa ostatnie przykłady wracają do pingwinów i prawdziwych sieci.</p>
<h2>Cztery pytania do każdej miski</h2>
<ul><li><b>Ile ich jest?</b> Tyle, ile sieć ma ustawień lokalnie najlepszych, czyli takich, których mały ruch nie poprawia.</li><li><b>Jak daleko od siebie?</b> Tak daleko, jak różnią się te ustawienia.</li><li><b>Jak głęboko?</b> Dno to błąd, który zostaje. Płytka miska pasuje tylko do części danych.</li><li><b>Jak szeroko?</b> Średnica mówi, jak czuły jest błąd na ruch wagi. Duże wejścia dają wąską miskę.</li></ul>
<h2>Jedna waga i błąd</h2><p>Oś pozioma to waga, pionowa to błąd. Niebieska kreska w każdej misce pokazuje jej średnicę, zawsze mierzoną na tej samej wysokości nad dnem.</p>`,
    zrob('miska-wymiary', { D: [-4, 4], gora: () => 6, w: [-1.9], tempo: [.1, .01, .6, .01], klucz: ['s', 'z'], p: { s: .8, z: .3 }, siec: 'Model: wynik = w · x. Prawdziwa waga to 1.',
      E: (s, [w]) => srk(XS.map(([x, e]) => [x * s.s, x * s.s + s.z * e]), x => w * x), suwaki: [['s', 'wielkość wejść x', .4, 2, .05], ['z', 'szum w danych', 0, 1.8, .05]] },
    { nazwa: 'Jedna miska: wąska, szeroka, wysoka', pytanie: 'Wszystkie wejścia powiększasz dwa razy. Co stanie się z miską: pogłębi się, przesunie czy zwęzi?', odpowiedz: 'Zwęzi się dwukrotnie. Dno zostaje na tej samej wadze i na tej samej wysokości.',
      zadania: [
        { tresc: 'Zrób miskę co najmniej dwa razy węższą niż na początku.', podpowiedz: 'Średnica jest w tabeli. Na początku wynosi 2,45.', wniosek: 'Przy dużym x mały ruch wagi mocno zmienia wynik, więc ściany są strome.', gotowe: s => s.s >= 1.6 },
        { tresc: 'Przy wejściach 0,8 podnieś dno powyżej 1.', podpowiedz: 'Czego żadna prosta nie potrafi odtworzyć?', wniosek: 'Szum podnosi dno, ale nie rusza ani położenia, ani średnicy.', gotowe: s => s.s === .8 && s.z > 1 },
        { tresc: 'W wąskiej misce (wejścia co najmniej 1,6) dobierz tempo tak, żeby kulka uciekała od dna.', podpowiedz: 'Tempo na maksimum i Run.', wniosek: 'Kierunek jest dobry, ale krok przeskakuje dno i kulka ląduje coraz wyżej. Tempo musi pasować do szerokości miski.', gotowe: (s, M, o) => s.s >= 1.6 && s.t.length > 0 && o.E(s, [s.w1]) > o.E(s, s.t[0]) }] }),
    czworo('Waga występuje w błędzie raz i cały wzór idzie do kwadratu. Wychodzi jedna parabola, niezależnie od danych.', 'Nie ma drugiej miski. Położenie dna to waga, która najlepiej pasuje do danych.', 'Bez szumu dno leży na zerze. Szum to część danych, której prosta nie odtworzy, więc zostaje jako błąd.', 'Wejścia dwa razy większe to średnica dwa razy mniejsza.')
    + '<h2>Płaskowyż: płasko, ale wysoko</h2><p>Teraz dokładamy zgięcie. Pierwszy model to neuron z kolanem, drugi to krzywa S, która ma rozróżnić dwie osoby: po 1,6 godziny nauki egzamin oblany, po 4 godzinach zdany.</p>',
    zrob('plaskowyze', { D: [-4, 4], gora: s => s.m === 's' ? .6 : 6, w: [-2], tempo: [.2, .02, 1, .02], klucz: ['m'], p: { m: 'k' }, suwaki: [], ust: [['Kolano', { m: 'k' }], ['Kolano z przeciekiem', { m: 'p' }], ['Krzywa S', { m: 's' }]],
      siec: s => ({ k: 'Model: wynik = max(0; w · x). Wszystkie x są dodatnie, prawdziwa waga to 2.', p: 'Model: jak kolano, ale ujemna strona przepuszcza jedną piątą sygnału (Leaky ReLU).', s: 'Model: szansa = S(w · godziny − 3).' })[s.m],
      E: (s, [w]) => s.m === 's' ? srk([[4, 1], [1.6, 0]], x => N.esy(w * x - 3)) : srk([[.5, 1], [1, 2], [1.5, 3]], x => w > 0 ? w * x : s.m === 'p' ? .2 * w * x : 0) },
    { nazwa: 'Miska obok płaskowyżu', pytanie: 'Kulka stoi na płaskim płaskowyżu, a miska jest tuż obok. Czy do niej trafi?', odpowiedz: 'Przy zwykłym kolanie nie. Nachylenie jest dokładnie zero, więc krok też jest zerowy. Przy krzywej S nachylenie jest maleńkie i kulka pełznie.',
      zadania: [
        { tresc: 'Zwykłe kolano: puść kulkę z ujemnej wagi i zobacz, co zrobi.', podpowiedz: 'Od razu naciśnij Run.', wniosek: 'Nawet nie drgnęła. To martwy neuron.', gotowe: s => s.m === 'k' && s.t.length > 0 && s.t[0][0] < 0 },
        { tresc: 'Z przeciekiem: dojdź z ujemnej wagi na dno.', podpowiedz: 'Waga na minusie, potem Run.', wniosek: 'Mały przeciek pochyla płaskowyż i to wystarcza, żeby z niego zejść.', gotowe: (s, M) => s.m === 'p' && s.t.length > 0 && s.t[0][0] < 0 && doszla(s, M()) },
        { tresc: 'Krzywa S: znajdź wagę z błędem poniżej 0,05.', podpowiedz: 'Szukaj między 1 a 1,5.', wniosek: 'Mniejsza waga oblewa obie osoby, większa obu zalicza. Tylko pośrodku model je rozróżnia.', gotowe: (s, M, o) => s.m === 's' && o.E(s, [s.w1]) < .05 }] }),
    czworo('Zawsze jedna. Zgięcie nie dołożyło tu misek, tylko wypłaszczyło teren poza nią.', 'Drugiej miski nie ma. Liczy się odległość startu od krawędzi płaskowyżu.', 'Wysokość płaskowyżu to błąd sieci, która zawsze odpowiada to samo. Przy krzywej S myli się w jednej z dwóch osób, stąd błąd około 0,5.', 'Miska kolana jest zwykłą parabolą. Przy krzywej S miskę zwęża to, jak szybko odpowiedź przechodzi od nie do tak.')
    + '<h2>Dwie miski bez żadnego zgięcia</h2><p>Do drugiej miski zgięcie nie jest potrzebne. Wystarczy, że waga mnoży się przez wagę, a tak dzieje się w każdej sieci z warstwami. Tutaj dwie warstwy używają tej samej wagi.</p>',
    zrob('blizniaczki', { D: [-2.6, 2.6], gora: () => 5, w: [.2], tempo: [.05, .01, .3, .01], klucz: ['a'], p: { a: 1.5 }, siec: 'Model: wynik = w · w · x.', E: (s, [w]) => .9 * (w * w - s.a) ** 2, suwaki: [['a', 'prawdziwe nachylenie danych', -1.5, 3, .1]] },
    { nazwa: 'Bliźniaczki', pytanie: 'Najlepsza waga to 1,22. Czy jest jeszcze jakaś inna, równie dobra?', odpowiedz: 'Tak, −1,22. Minus razy minus daje plus, więc to dokładnie ta sama sieć.',
      zadania: [
        { tresc: 'Dojdź krokami nauki do lewej miski.', podpowiedz: 'O tym, gdzie trafisz, decyduje strona startu.', wniosek: 'Ta sama sieć, inne wagi. Która miska, zależało tylko od startu.', gotowe: (s, M) => s.w1 < 0 && s.a > 0 && doszla(s, M()) },
        { tresc: 'Rozsuń miski na odległość większą niż 3.', podpowiedz: 'Leżą w plus i minus pierwiastku z nachylenia danych.', wniosek: 'Odległość to dwa pierwiastki: nachylenie cztery razy większe rozsuwa miski dwa razy dalej.', gotowe: (s, M) => M().length === 2 && odl(M()[0].w, M()[1].w) > 3 },
        { tresc: 'Zlej obie miski w jedną.', podpowiedz: 'Czego kwadrat nigdy nie odda?', wniosek: 'Kwadrat nie bywa ujemny. Najlepsze, co sieć może zrobić, to zero, a dno zostaje nad zerem.', gotowe: (s, M) => s.a < 0 && M().length === 1 }] }),
    czworo('Dwie wagi, dodatnia i ujemna, dają ten sam kwadrat. Górka między nimi to waga 0, przy której sieć zawsze odpowiada zero.', 'Dwa razy pierwiastek z nachylenia danych.', 'Bliźniaczki są zawsze równie głębokie, bo to jedna sieć zapisana na dwa sposoby.', 'Równa dla obu. Im dalej od zera, tym węziej, bo przy dużej wadze jej ruch mocniej zmienia kwadrat.')
    + '<h2>Głęboka i płytka</h2><p>Teraz miski przestają być bliźniaczkami. Neuron ma kolano i mnoży wynik jeszcze raz przez tę samą wagę. Dodatnia waga obsługuje tylko dane po prawej stronie zera, ujemna tylko po lewej. <b>Obu grup naraz obsłużyć się nie da</b>, więc sieć musi którąś porzucić.</p>',
    zrob('dwie-glebokosci', { D: [-2.6, 2.6], gora: () => 6, w: [-.3], tempo: [.04, .01, .3, .01], klucz: ['a', 'b', 'p'], p: { a: 2, b: 1, p: .5 }, siec: 'Model: wynik = w · max(0; w · x).', E: (s, [w]) => grupy(w, s.a, s.b, s.p), suwaki: [['a', 'nachylenie danych po prawej', .2, 3, .1], ['b', 'nachylenie danych po lewej', .2, 3, .1], ['p', 'udział danych po prawej', .05, .95, .05]] },
    { nazwa: 'Głęboka i płytka', pytanie: 'Głębsza miska na pewno jest też szersza. Prawda?', odpowiedz: 'Nie. Głębokość i średnica zależą od danych na dwa różne sposoby. Drugie zadanie pokazuje oba przypadki.',
      zadania: [
        { tresc: 'Puść 30 kulek i sprawdź, ile wpadnie do gorszej miski.', podpowiedz: 'Przycisk „Puść 30 kulek”, potem poczekaj, aż się zatrzymają.', wniosek: 'Mniej więcej połowa. Kulka nie wie, że za górką jest lepiej.', gotowe: (s, M, o) => s.kul.length > 0 && M().length === 2 && M()[1].e - M()[0].e > .5 && (policz(o, s, M()).find(q => q[0] === 'miska B') || [0, 0])[1] >= 8 },
        { tresc: 'Zmień tylko udział danych tak, żeby płytsza miska była węższa od głębszej.', podpowiedz: 'Zmniejszaj udział danych po prawej, ale nie za bardzo.', wniosek: 'O średnicy decyduje ilość danych razy nachylenie, a o głębokości ilość danych razy kwadrat nachylenia. Dlatego mogą się rozjechać.', gotowe: (s, M) => s.a === 2 && s.b === 1 && M().length === 2 && M()[1].e - M()[0].e > .1 && M()[1].d[0] < M()[0].d[0] },
        { tresc: 'Ustaw obie miski na równej głębokości.', podpowiedz: 'Najprościej: takie same dane po obu stronach.', wniosek: 'Porzucenie prawej grupy kosztuje teraz tyle samo co porzucenie lewej.', gotowe: (s, M) => M().length === 2 && Math.abs(M()[0].e - M()[1].e) < .03 }] }),
    czworo('Dwie, bo są dwa sensowne wybory: obsłużyć prawą grupę albo lewą.', 'Prawa miska leży w pierwiastku z nachylenia prawych danych, lewa w minus pierwiastku z lewych. Odległość to ich suma.', 'Dno to błąd na grupie, którą sieć porzuciła. Głęboka jest ta miska, która porzuca grupę małą albo o łagodnym nachyleniu.', 'Zależy od grupy, którą miska obsługuje. Dużo danych i duże nachylenie to wąska miska.')
    + '<h2>Cały las</h2><p>Zamiast kolana wstawmy falę, czyli sinus. W praktyce to rzadkość, ale świetnie pokazuje, co robi powtarzalność.</p>',
    zrob('las-misek', { D: [-8, 8], gora: () => 2.4, w: [-5], tempo: [.08, .01, .4, .01], klucz: ['R', 'v'], p: { R: 1.5, v: .25 }, siec: 'Model: wynik = sinus(w · x). Dane mają trzy punkty, prawdziwa waga to 0,6.', E: (s, [w]) => fala(w, s.R, s.v), suwaki: [['R', 'wielkość wejść x', .5, 3, .1], ['v', 'różnorodność danych', 0, 1, .05]] },
    { nazwa: 'Las misek', pytanie: 'Masz osiem równie dobrych misek i nie wiesz, która jest prawdziwa. Co pomoże: dłuższa nauka czy inne dane?', odpowiedz: 'Inne dane. Dłuższa nauka tylko dokładniej trafia w dno miski, w której już jesteś.',
      zadania: [
        { tresc: 'Zrób las: co najmniej 10 misek.', podpowiedz: 'Co sprawia, że fala szybciej się obraca?', wniosek: 'Większe wejścia zagęszczają las, a przy okazji zwężają każdą miskę.', gotowe: (s, M) => M().length >= 10 },
        { tresc: 'Zrób tak, żeby dno każdej miski leżało na zerze.', podpowiedz: 'Jeden suwak, do końca w lewo.', wniosek: 'Trzy jednakowe punkty to tak naprawdę jeden. Wiele fal przez niego przechodzi i żadna nie jest lepsza.', gotowe: (s, M) => M().length > 3 && M().every(m => m.e < .001) },
        { tresc: 'Zostaw jedną idealną miskę, a wszystkie inne podnieś powyżej 0,1.', podpowiedz: 'Wejścia 1,5 i różnorodność w okolicy 0,6.', wniosek: 'Różne przykłady psują fałszywe rozwiązania, a prawdziwego nie ruszają. Po to zbiera się różnorodne dane.', gotowe: (s, M) => M().length > 3 && M()[0].e < .001 && M()[1].e > .1 }] }),
    czworo('Fala się powtarza. Po pełnym obrocie znów pasuje do danych.', 'Od wielkości wejść: dwa razy większe x to średnio dwa razy mniejsze odstępy.', 'Od różnorodności danych. Fałszywa miska trafia w część punktów, a prawdziwa we wszystkie.', 'Też od wielkości wejść, tak samo jak w pojedynczej misce.')
    + '<h2>Dwie wagi i błąd</h2><p>Teraz wagi leżą na podłodze, a błąd jest wysokością. Kulka zawsze rusza prostopadle do <b>poziomicy</b>, czyli linii równego błędu. Gdyby szła wzdłuż niej, wagi by się zmieniały, a błąd stałby w miejscu.</p><p>Trzy kształty z dwiema wagami masz już w Krajobrazie błędu: <a href="#przyklad-misa">okrągłą miskę i rynnę</a> oraz <a href="#przyklad-dwie-warstwy">dwie doliny z siodłem i martwą połowę mapy</a>. Tutaj zaczynamy od neuronów, które zamieniają się miejscami. Każdy ma jedno pokrętło: próg, czyli miejsce, w którym się włącza.</p>',
    zrob('zamienione', { dw: true, D: [-3.2, 3.2], gora: () => 3.2, w: [-2.4, -1.8], tempo: [.3, .05, 1.2, .05], klucz: ['a', 'b'], p: { a: -1.5, b: 1.5 }, siec: 'Model: suma dwóch jednakowych neuronów o progach w₁ i w₂.', E: (s, [u, v]) => PROG.reduce((e, x) => e + (th(1.5 * (x - u)) + th(1.5 * (x - v)) - th(1.5 * (x - s.a)) - th(1.5 * (x - s.b))) ** 2, 0) / 17, suwaki: [['a', 'najlepszy próg jednego neuronu', -2.5, 2.5, .1], ['b', 'najlepszy próg drugiego', -2.5, 2.5, .1]] },
    { nazwa: 'Zamienione neurony', pytanie: 'Zamieniasz miejscami dwa neurony razem z ich wagami. Co zmieni się w odpowiedziach sieci?', odpowiedz: 'Nic, bo suma nie zależy od kolejności. Na mapie to jednak zupełnie inny punkt, więc każda miska ma lustrzaną kopię.',
      zadania: [
        { tresc: 'Wejdź krokami nauki do miski, w której w₁ jest większe od w₂.', podpowiedz: 'Postaw kulkę po prawej stronie, na dole mapy.', wniosek: 'Neurony zamieniły się rolami. Sieć liczy dokładnie to samo.', gotowe: (s, M) => s.w1 > s.w2 + .1 && doszla(s, M()) },
        { tresc: 'Rozsuń miski na odległość większą niż 5.', podpowiedz: 'Neurony powinny robić jak najbardziej różne rzeczy.', wniosek: 'Odległość to różnica progów razy pierwiastek z dwóch.', gotowe: (s, M) => M().length === 2 && odl(M()[0].w, M()[1].w) > 5 },
        { tresc: 'Połącz obie miski w jedną.', podpowiedz: 'Kiedy zamiana neuronów niczego nie zmienia na mapie?', wniosek: 'Gdy oba neurony robią to samo, kopia leży dokładnie na oryginale.', gotowe: (s, M) => Math.abs(s.a - s.b) < .01 && M().length === 1 }] }),
    czworo('Dwa neurony można ustawić w dwóch kolejnościach. Trzy dają 6 kopii, a dziesięć ponad 3,6 miliona.', 'Od tego, jak różne role mają neurony.', 'Kopie są zawsze równie głębokie.', 'Równa dla obu, bo jedna miska jest odbiciem drugiej w przekątnej mapy.')
    + '<h2>Miski się mnożą</h2><p>Weź neuron z przykładu „Głęboka i płytka” i postaw obok drugi, z własnymi danymi i własną odpowiedzią. Błędy się dodają.</p>',
    zrob('cztery-miski', { dw: true, D: [-2.4, 2.4], gora: s => s.m === '4' ? 9 : 7, w: [-.3, -.4], tempo: [.04, .01, .3, .01], klucz: ['m', 'a', 'b', 'p', 'r'], p: { m: '4', a: 2.2, b: 1.6, p: .6, r: .45 }, ust: [['Obie wagi wybierają', { m: '4' }], ['Wybiera tylko w₁', { m: '2' }]], siec: s => s.m === '4' ? 'Dwa neurony, każdy musi wybrać prawą albo lewą grupę swoich danych.' : 'Pierwszy neuron musi wybrać grupę, drugi jest zwykłą prostą.', E: (s, [u, v]) => grupy(u, s.a, s.b, s.p) + (s.m === '4' ? grupy(v, s.a, s.b, s.r) : .64 * (v - .3) ** 2),
      suwaki: [['a', 'nachylenie danych po prawej', .2, 3, .1], ['b', 'nachylenie danych po lewej', .2, 3, .1], ['p', 'udział prawej grupy przy w₁', .05, .95, .05], ['r', 'udział prawej grupy przy w₂', .05, .95, .05, s => s.m === '4']] },
    { nazwa: 'Cztery miski, każda inna', pytanie: 'Jedna waga miała dwie miski. Ile będzie przy dwóch takich wagach, a ile przy dziesięciu?', odpowiedz: 'Przy dwóch 2 · 2 = 4, a przy dziesięciu już 1024. Miski się mnożą, a nie dodają.',
      zadania: [
        { tresc: 'Wejdź krokami nauki do najgorszej z czterech misek.', podpowiedz: 'To D. Zobacz na mapie, w którym jest rogu.', wniosek: 'Obie wagi wybrały gorzej, więc oba błędy się dodały.', gotowe: (s, M) => s.m === '4' && M().length === 4 && M()[3].e - M()[0].e > .3 && doszla(s, M(), 'D') },
        { tresc: 'Zrób cztery równie głębokie miski.', podpowiedz: 'Takie same nachylenia i udziały po 0,5.', wniosek: 'Żaden wybór nie jest lepszy, więc wszystkie cztery są bliźniaczkami.', gotowe: (s, M) => s.m === '4' && M().length === 4 && M()[3].e - M()[0].e < .03 },
        { tresc: 'Zostaw tylko dwie miski.', podpowiedz: 'Która waga nie musi niczego wybierać?', wniosek: 'Waga z jednym dobrym ustawieniem nie dokłada misek. Dokłada tylko wymiar.', gotowe: (s, M) => s.m === '2' && M().length === 2 }] }),
    czworo('Dwa wybory razy dwa wybory. Liczy się każda kombinacja.', 'Miski stoją w rogach prostokąta. Każdy bok to odległość misek jednej wagi.', 'Wysokości się sumują. Najniżej jest tam, gdzie obie wagi wybrały dobrze.', 'Każda miska ma dwie średnice, po jednej dla każdego kierunku. Gdy są różne, miska jest owalna.')
    + '<h2>Pudełko na jajka</h2><p>To samo mnożenie w lesie: dwie wagi, dwie fale.</p>',
    zrob('pudelko', { dw: true, D: [-6, 6], gora: () => 4.2, w: [-3, 4], tempo: [.08, .01, .3, .01], klucz: ['R', 'v'], p: { R: 1.2, v: .6 }, siec: 'Model: dwa neurony z falą, każdy z własną odpowiedzią. Prawdziwe wagi to 0,6 i 0,6.', E: (s, [u, v]) => fala(u, s.R, s.v) + fala(v, s.R, s.v), suwaki: [['R', 'wielkość wejść x', .5, 2.2, .1], ['v', 'różnorodność danych', 0, 1, .05]] },
    { nazwa: 'Pudełko na jajka', pytanie: 'Powiększasz wejścia dwukrotnie. Ile razy więcej misek zmieści się na mapie?', odpowiedz: 'Mniej więcej cztery, bo zagęszczają się w obu kierunkach. Na brzegach mapy liczba nie wychodzi równo.',
      zadania: [
        { tresc: 'Zmieść na mapie co najmniej 20 misek.', podpowiedz: 'Powiększ wejścia.', wniosek: 'Im gęściej, tym węziej. Obie rzeczy robi wielkość wejść.', gotowe: (s, M) => M().length >= 20 },
        { tresc: 'Wejdź krokami nauki do najgłębszej miski.', podpowiedz: 'Wystartuj blisko punktu (0,6; 0,6).', wniosek: 'Udało się, bo wiedziałeś, gdzie szukać. Sieć tego nie wie i zdaje się na los.', gotowe: (s, M) => M().length > 1 && M()[1].e > .01 && doszla(s, M(), 'A') }] }),
    czworo('Każda dobra waga pierwszego neuronu spotyka każdą dobrą wagę drugiego.', 'Od wielkości wejść, w obu kierunkach tak samo.', 'Od różnorodności danych. Najgłębsza jest tylko ta miska, w której obie wagi są prawdziwe.', 'Od wielkości wejść.')
    + '<h2>Miska w morzu płaskowyżów</h2><p>Na koniec jeden neuron z krzywą S: w₁ to waga, w₂ to przesunięcie. Miska jest jedna, ale otacza ją teren, na którym prawie nic nie czuć.</p>',
    zrob('morze', { dw: true, D: [-8, 8], gora: () => .75, w: [-6, 5], obr: 30, tempo: [4, .5, 12, .5], klucz: ['m', 'b'], p: { m: 2, b: -1 }, siec: 'Model: szansa = S(w₁ · x + w₂).', E: (s, [u, v]) => { let e = 0; for (let x = -2; x <= 2; x += .5) e += (N.esy(u * x + v) - N.esy(s.m * x + s.b)) ** 2; return e / 9; }, suwaki: [['m', 'ostrość granicy w danych', .5, 5, .1], ['b', 'przesunięcie granicy', -3, 3, .1]] },
    { nazwa: 'Miska w morzu płaskowyżów', pytanie: 'Dlaczego na początku nauki losuje się małe wagi, blisko zera?', odpowiedz: 'Żeby nie zacząć na płaskowyżu. Przy dużych wagach krzywa S jest już płaska i kulka prawie nie czuje, gdzie jest w dół.',
      zadania: [
        { tresc: 'Postaw kulkę tam, gdzie błąd jest większy niż 0,3, a oba nachylenia mniejsze niż 0,005.', podpowiedz: 'Blisko brzegu mapy, tam gdzie poziomice są najrzadsze.', wniosek: 'Sieć bardzo się myli i prawie tego nie czuje. To zanikający gradient.', gotowe: (s, M, o) => !s.t.length && !s.kul.length && o.E(s, [s.w1, s.w2]) > .3 && nachyl(w => o.E(s, w), [s.w1, s.w2]).every(v => Math.abs(v) < .005) },
        { tresc: 'Wejdź krokami nauki do miski z małych wag, od −1 do 1.', podpowiedz: 'Postaw kulkę blisko środka i naciśnij Run.', wniosek: 'Start blisko zera to start tam, gdzie teren jest nachylony.', gotowe: (s, M, o) => s.t.length > 0 && s.t[0].every(v => Math.abs(v) <= 1) && o.E(s, [s.w1, s.w2]) < .002 }] }),
    czworo('Jedna, bo te dane mają jedno dokładne rozwiązanie.', 'Drugiej nie ma. Wokół są płaskowyże o różnej wysokości, zależnie od tego, ile punktów sieć na nich myli.', 'Dno leży na zerze.', 'Przy ostrej granicy miska wydłuża się w dolinę: gdy krzywa S jest już stroma, dalsze zwiększanie wagi prawie nic nie zmienia.')
    + `<h2>Czym jest jedna miska w prawdziwej sieci?</h2><p>Jednym konkretnym <b>sposobem rozwiązania zadania</b>. Wyobraź sobie sieć, która rozpoznaje koty. W jednej misce opiera się głównie na uszach, w drugiej na wąsach. Obie jakoś działają, ale uszy ma też lis, a wąsy ma foka. Najgłębsza jest ta miska, w której sieć łączy wszystko naraz: uszy, wąsy, oczy i sylwetkę.</p><p>To przykład myślowy. W prawdziwej sieci rzadko da się tak ładnie nazwać, na co patrzy.</p>
<h2>Jak to zobaczyć przy tysiącach wag?</h2><p>Przekrojem, jak nożem przez górę. Bierzesz nauczoną sieć, losujesz <b>jeden kierunek</b> i idziesz nim krok po kroku, licząc błąd. Wychodzi zwykła krzywa. Przy <b>dwóch kierunkach</b> dostajesz znowu płachtę: plaster z terenu, którego nie da się narysować w całości. Prosty przekrój jest w <a href="#przyklad-przekroj">Krajobrazie błędu</a>, a tutaj sprawdzisz, co robią skróty między warstwami.</p><p>Od tego miejsca dane są prawdziwe: 80 pingwinów, dwa gatunki, dwa pomiary dzioba. Sieci uczą się w Twojej przeglądarce, więc na zmianę trzeba chwilę poczekać.</p>`,
    PRZ_SKROTY,
    `<p><b>Skrót</b> (po angielsku skip connection) zmienia wzór warstwy z „wynik = warstwa(x)” na „wynik = x + warstwa(x)”. Gdy warstwa milczy, sygnał i tak idzie dalej. Badania na dużych sieciach do rozpoznawania zdjęć pokazały też, że ze skrótami przekroje robią się gładkie, a bez nich głębokie sieci mają teren poszarpany. Na naszej małej sieci najwyraźniej widać pierwszy skutek: bez skrótów głęboka sieć często w ogóle nie rusza.</p>
<h2>Czy to na pewno osobne miski?</h2><p>Na rysunku z dwiema wagami między miskami stoi grzbiet i trzeba przez niego przejść. Przy wielu wagach jest dużo więcej kierunków, więc grzbiet często da się <b>obejść dołem</b>.</p>`,
    PRZ_DROGA,
    `<p>Dlatego przy dużych sieciach lepiej myśleć o <b>długich, połączonych dolinach</b> niż o osobnych dołkach. To wynik wielu pomiarów, a nie twierdzenie, które obowiązuje każdą sieć.</p>
<h2>Ściąga</h2>
<table><tr><th>co zmieniasz</th><th>co robi miska</th></tr><tr><td><b>mnożenie wag</b> (warstwy)</td><td>pojawiają się bliźniaczki, nawet bez zgięć</td></tr><tr><td><b>zgięcia</b></td><td>płaskowyże i wybory, a z wyborów miski o różnej głębokości</td></tr><tr><td><b>zamiana neuronów</b></td><td>lustrzane kopie, równie głębokie</td></tr><tr><td><b>szum w danych</b></td><td>dno idzie w górę</td></tr><tr><td><b>różnorodność danych</b></td><td>fałszywe miski robią się płytsze</td></tr><tr><td><b>wielkość wejść</b></td><td>miski się zwężają</td></tr><tr><td><b>start</b></td><td>teren stoi, zmienia się tylko miska, do której trafisz</td></tr><tr><td><b>skróty między warstwami</b></td><td>głęboka sieć przestaje utykać na płaskowyżu</td></tr><tr><td><b>dużo wag</b></td><td>między miskami pojawiają się przejścia dołem</td></tr></table>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Teren fałduje się tylko od zgięć, takich jak ReLU”. Wystarczy, że wagi z dwóch warstw się mnożą. Bliźniaczki powstały bez żadnego zgięcia.</p></div>
<p>Przy milionach wag nie da się tego narysować, a obraz misek częściowo zawodzi. Dlaczego duże sieci mimo to się uczą, wyjaśnia <a href="#krajobraz">Krajobraz błędu</a>.</p>
<h2>Źródła</h2><ul class="zrodla"><li>Przekroje i skróty: H. Li i in., <a href="https://arxiv.org/abs/1712.09913">Visualizing the Loss Landscape of Neural Nets</a> (2018)</li><li>Przejścia dołem: T. Garipov i in., <a href="https://arxiv.org/abs/1802.10026">Loss Surfaces, Mode Connectivity, and Fast Ensembling of DNNs</a> (2018), F. Draxler i in., <a href="https://arxiv.org/abs/1803.00885">Essentially No Barriers in Neural Network Energy Landscape</a> (2018)</li><li>Dane w dwóch ostatnich przykładach: palmerpenguins (Horst, Hill, Gorman 2020), licencja CC0</li></ul>`],
});
}

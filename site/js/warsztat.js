// Warsztat sieci: silnik (dowolna liczba wejść, warstw i odpowiedzi), generator danych i strona warsztat.html.
const Warsztat = (() => {
  const { f, los } = N, SREDNIA = 5, ODCHYL = 2.9; // wejścia 0..10 zamieniamy na u = (x − 5) : 2,9
  const gauss = r => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(2 * Math.PI * r());

  // --- silnik ---
  const AKT = { // funkcja, nachylenie (z wyniku a i sumy z), mnożnik losowania wag
    kolano: ['Kolano', z => z > 0 ? z : 0, (a, z) => z > 0 ? 1 : 0, 2],
    tangens: ['Tangens', Math.tanh, a => 1 - a * a, 1],
    sigmoida: ['Sigmoida', N.esy, a => a * (1 - a), 1],
    brak: ['Brak', z => z, () => 1, 1],
  };
  // ile = [wejścia, …środkowe, odpowiedzi], typ: 'tak' (sigmoida), 'grupy' (softmax), 'liczba' (bez zamiany)
  // W[k] to wagi warstwy k, wierszami: wagi neuronu, na końcu jego przesunięcie b
  const nowaSiec = (ile, akt, typ, ziarno) => {
    const r = los(ziarno * 7919 + 13), A = AKT[akt], ost = ile.length - 2;
    const W = ile.slice(1).map((n, k) => { const m = ile[k], w = new Float64Array(n * (m + 1)), s = Math.sqrt((k < ost ? A[3] : 1) / m); for (let j = 0; j < n; j++) { for (let i = 0; i < m; i++) w[j * (m + 1) + i] = gauss(r) * s; w[j * (m + 1) + m] = k < ost && akt === 'kolano' ? .1 : 0; } return w; });
    const Z = ile.slice(1).map(n => new Float64Array(n)), O = [new Float64Array(ile[0]), ...ile.slice(1).map(n => new Float64Array(n))];
    const zera = () => W.map(w => new Float64Array(w.length)), M = zera(), V = zera(), G = zera(), D = Z.map(z => new Float64Array(z.length)); let t = 0;
    const przod = x => {
      for (let i = 0; i < ile[0]; i++) O[0][i] = (x[i] - SREDNIA) / ODCHYL;
      W.forEach((w, k) => { const m = ile[k], a = O[k]; for (let j = 0; j < ile[k + 1]; j++) { const p = j * (m + 1); let z = w[p + m]; for (let i = 0; i < m; i++) z += w[p + i] * a[i]; Z[k][j] = z; if (k < ost) O[k + 1][j] = A[1](z); } });
      const o = O[ost + 1], z = Z[ost];
      if (typ === 'tak') o[0] = N.esy(z[0]);
      else if (typ === 'grupy') { const g = Math.max(...z); let s = 0; for (let j = 0; j < z.length; j++) s += o[j] = Math.exp(z[j] - g); for (let j = 0; j < z.length; j++) o[j] /= s; }
      else o[0] = z[0];
      return o;
    };
    const cel = (y, j) => typ === 'grupy' ? (y === j ? 1 : 0) : y;
    const strata1 = (o, y) => typ === 'tak' ? -Math.log(Math.max(1e-12, y ? o[0] : 1 - o[0])) : typ === 'grupy' ? -Math.log(Math.max(1e-12, o[y])) : (o[0] - y) ** 2 / 2;
    // dokłada nachylenia dla jednego przykładu; na końcu zawsze (odpowiedź − cel)
    const wstecz = (x, y) => {
      const o = przod(x);
      for (let k = ost; k >= 0; k--) { const m = ile[k], w = W[k], g = G[k], d = D[k]; for (let j = 0; j < ile[k + 1]; j++) {
        if (k === ost) d[j] = o[j] - cel(y, j);
        else { let e = 0; const q = ile[k + 1] + 1; for (let l = 0; l < ile[k + 2]; l++) e += D[k + 1][l] * W[k + 1][l * q + j]; d[j] = e * A[2](O[k + 1][j], Z[k][j]); }
        const p = j * (m + 1); for (let i = 0; i < m; i++) g[p + i] += d[j] * O[k][i]; g[p + m] += d[j];
      } }
    };
    const krok = (P, tempo) => { // jedna paczka, metoda Adam
      G.forEach(g => g.fill(0)); P.forEach(d => wstecz(d.x, d.c)); t++;
      const a = 1 - .9 ** t, b = 1 - .999 ** t;
      W.forEach((w, k) => { for (let i = 0; i < w.length; i++) { const g = G[k][i] / P.length; M[k][i] = .9 * M[k][i] + .1 * g; V[k][i] = .999 * V[k][i] + .001 * g * g; w[i] -= tempo * M[k][i] / a / (Math.sqrt(V[k][i] / b) + 1e-8); } });
    };
    const epoka = (D, tempo) => { const q = D.slice(); for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; } for (let i = 0; i < q.length; i += 16) krok(q.slice(i, i + 16), tempo); };
    const strata = D => D.reduce((s, d) => s + strata1(przod(d.x), d.c), 0) / D.length;
    const nachylenia = D => { G.forEach(g => g.fill(0)); D.forEach(d => wstecz(d.x, d.c)); return G.map(g => g.map(v => v / D.length)); };
    return { ile, akt, typ, W, Z, O, przod, epoka, strata, nachylenia, parametry: W.reduce((s, w) => s + w.length, 0), kopia: () => W.map(w => w.slice()), wgraj: K => K.forEach((w, k) => W[k].set(w)) };
  };

  // --- zadania i dane ---
  const WAGI = [3, 2, 1, 2, 3, 1, 2, 1], CENY = [5, 3, 2, 4, 1, 2, 3, 1], LIT = 'ABCDE';
  const jednostajnie = (r, n) => Array.from({ length: n }, () => r() * 10);
  const promien = {}; // odległość, w której mieści się połowa przypadków
  const srodek = x => Math.sqrt(x.reduce((s, v) => s + (v - 5) ** 2, 0));
  const R = n => promien[n] ??= (() => { const r = los(77), t = Array.from({ length: 4001 }, () => srodek(jednostajnie(r, n))).sort((a, b) => a - b); return Math.round(t[2000] * 10) / 10; })();
  const srodki = (n, k, z) => { const r = los(z * 101 + 5); let naj = null, d = -1; for (let q = 0; q < 300; q++) { const c = Array.from({ length: k }, () => Array.from({ length: n }, () => 1 + r() * 8)); let m = 1e9; for (let i = 0; i < k; i++) for (let j = 0; j < i; j++) m = Math.min(m, Math.hypot(...c[i].map((v, l) => v - c[j][l]))); if (m > d) { d = m; naj = c; } } return naj; };
  const ZAD = {
    egzamin: { nazwa: 'Egzamin', typ: 'tak', tak: 'zdane', nie: 'niezdane', min: 1, prosta: true, x: 'ocena', opis: n => `Każde wejście to ocena cząstkowa od 0 do 10. Zdane, gdy średnia ważona przekracza 5.${n > 1 ? ` Wagi ocen: ${WAGI.slice(0, n).join(', ')}.` : ''}`, regula: n => { const s = WAGI.slice(0, n).reduce((a, b) => a + b); return x => x.reduce((a, v, i) => a + v * WAGI[i], 0) / s > 5 ? 1 : 0; } },
    norma: { nazwa: 'Maszyna w normie', typ: 'tak', tak: 'w normie', nie: 'awaria', min: 1, x: 'czujnik', opis: n => `Każde wejście to czujnik, najlepiej gdy pokazuje 5. Maszyna jest w normie, gdy łączna odległość od piątek jest mniejsza niż ${f(R(n))}. Dobre punkty leżą więc w środku.`, regula: n => x => srodek(x) < R(n) ? 1 : 0 },
    schody: { nazwa: 'Światło na schodach', typ: 'tak', tak: 'świeci', nie: 'ciemno', min: 2, x: 'przełącznik', opis: n => `Dwa przełączniki, włączone powyżej 5. Światło świeci, gdy włączony jest dokładnie jeden z nich.${n > 2 ? ' Pozostałe wejścia nic nie znaczą i sieć musi to sama odkryć.' : ''}`, regula: () => x => (x[0] > 5) !== (x[1] > 5) ? 1 : 0 },
    gatunki: { nazwa: 'Gatunki', typ: 'grupy', min: 1, prosta: true, x: 'pomiar', opis: (n, k) => `Każde wejście to pomiar rośliny. Jest ${k} ${k < 5 ? 'gatunki' : 'gatunków'}, a każdy skupia się wokół innego miejsca. Sieć podaje procent dla każdego.`, regula: (n, k, z) => { const c = srodki(n, k, z); return x => { let b = 0, d = 1e9; c.forEach((q, j) => { const e = Math.hypot(...q.map((v, i) => v - x[i])); if (e < d) { d = e; b = j; } }); return b; }; } },
    rachunek: { nazwa: 'Rachunek', typ: 'liczba', min: 1, x: 'sztuki', opis: n => `Każde wejście to liczba sztuk towaru. Pierwsze 4 sztuki są gratis, dalsze kosztują ${CENY.slice(0, n).join(', ')} zł. Sieć podaje kwotę, nie „tak” albo „nie”.`, regula: n => x => x.reduce((a, v, i) => a + CENY[i] * Math.max(0, v - 4), 0) },
  };
  // zwraca { nauka, walidacja, test, praca, regula, skala }; przykład: x, y (podpis, może być błędny), s (prawda), c (cel dla sieci)
  const dane = o => {
    const Z = ZAD[o.zad], r = los(o.ziarno * 131 + 7), reg = Z.regula(o.n, o.k, o.ziarno), c = o.zad === 'gatunki' && srodki(o.n, o.k, o.ziarno);
    const jeden = i => { const x = c ? c[i % o.k].map(v => Math.max(0, Math.min(10, v + gauss(r) * 1.1))) : jednostajnie(r, o.n); return { x, s: reg(x) }; };
    const zakres = Z.typ === 'liczba' ? CENY.slice(0, o.n).reduce((a, b) => a + b) * 6 : 0;
    const psuj = d => { d.y = d.s; if (Z.typ === 'liczba') d.y += gauss(r) * o.szum / 200 * zakres; else if (r() < o.szum / 100) d.y = Z.typ === 'tak' ? 1 - d.s : (d.s + 1 + Math.floor(r() * (o.k - 1))) % o.k; return d; };
    const T = Array.from({ length: o.ile }, (_, i) => psuj(jeden(i)));
    for (let i = T.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [T[i], T[j]] = [T[j], T[i]]; }
    const a = Math.round(o.ile * .6), b = Math.round(o.ile * .8), nauka = T.slice(0, a);
    let sr = 0, od = 1; if (Z.typ === 'liczba') { sr = nauka.reduce((s, d) => s + d.y, 0) / a; od = Math.sqrt(nauka.reduce((s, d) => s + (d.y - sr) ** 2, 0) / a) || 1; }
    T.forEach(d => { d.c = Z.typ === 'liczba' ? (d.y - sr) / od : d.y; });
    return { nauka, walidacja: T.slice(a, b), test: T.slice(b), regula: reg, skala: [sr, od], zakres, tol: zakres * .1, nowe: (ile, z) => { const q = los(z * 977 + 3); return Array.from({ length: ile }, () => { const x = c ? c[Math.floor(q() * o.k)].map(v => Math.max(0, Math.min(10, v + gauss(q) * 1.1))) : jednostajnie(q, o.n); return { x, s: reg(x) }; }); } };
  };

  // odpowiedź sieci w jednostkach zadania: { y, pewnosc, p }
  const odpowiedz = (net, D, x) => { const o = net.przod(x); if (net.typ === 'liczba') return { y: o[0] * D.skala[1] + D.skala[0] }; if (net.typ === 'tak') return { y: o[0] > .5 ? 1 : 0, pewnosc: Math.max(o[0], 1 - o[0]), p: [1 - o[0], o[0]] }; let b = 0; o.forEach((v, j) => { if (v > o[b]) b = j; }); return { y: b, pewnosc: o[b], p: [...o] }; };
  const dobrze = (net, D, y, cel) => net.typ === 'liczba' ? Math.abs(y - cel) <= D.tol : y === cel;
  const trafne = (net, D, Q) => Q.filter(d => dobrze(net, D, odpowiedz(net, D, d.x).y, d.y)).length / Q.length;

  // --- strona ---
  const start = () => {
    const $ = i => document.getElementById(i), MAX_EPOK = 500, CIERPLIWOSC = 60, TEMPA = [.001, .003, .01, .03, .1];
    const UKL = [
      ['Światło na schodach', { zad: 'schody', n: 2, warstwy: [8], ile: 300 }, 'Jedna warstwa z ośmioma neuronami. Czy znajdzie wszystkie cztery narożniki?'],
      ['Pechowy start', { zad: 'schody', n: 2, warstwy: [4], ile: 300 }, 'Tylko cztery neurony. Taka sieć czasem się uczy, a czasem utyka. Po sprawdzianie zmień wagi startowe albo dodaj neurony.'],
      ['To samo bez warstwy', { zad: 'schody', n: 2, warstwy: [], ile: 300 }, 'Te same dane, ale sieć ma tylko neuron wyniku. Zgadnij jej wynik na sprawdzianie.'],
      ['Jeden neuron wystarczy', { zad: 'egzamin', n: 3, warstwy: [], ile: 300 }, 'Średnia ważona to dokładnie to, co liczy jeden neuron. Porównaj jego wagi z wagami ocen.'],
      ['Uczy się na pamięć', { zad: 'norma', n: 4, warstwy: [16, 16], ile: 80, szum: 15, stop: false }, 'Duża sieć, mało danych i błędne podpisy. Patrz, jak rozchodzą się dwie krzywe błędu.'],
      ['Pięć gatunków', { zad: 'gatunki', n: 4, k: 5, warstwy: [8], ile: 500 }, 'Pięć odpowiedzi naraz, a procenty sumują się do stu.'],
      ['Rachunek w złotych', { zad: 'rachunek', n: 3, warstwy: [12], ile: 600 }, 'Tu odpowiedzią jest kwota. Zgięcie przy czterech sztukach pasuje do kolana.'],
      ['Cztery czujniki', { zad: 'norma', n: 4, warstwy: [16, 8], ile: 1500 }, 'Czterech wymiarów nie da się narysować, ale sieci to nie przeszkadza.'],
      ['Osiem czujników', { zad: 'norma', n: 8, warstwy: [16, 8], ile: 2000 }, 'Ta sama reguła i sieć, tylko dwa razy więcej wejść i więcej danych. Czy to wystarczy?'],
    ];
    const DOM = { n: 2, warstwy: [8], pam: [8, 8, 8, 8], akt: 'kolano', zad: 'schody', k: 3, ile: 300, szum: 0, zd: 1, zw: 1, tempo: 2, stop: true, prog: 90, zestaw: 'nauka', x: [7, 3, 5, 6, 4, 5, 6, 4], ox: 0, oy: 1, neuron: null, uklad: 0, zp: 1, prawda: false };
    let S = null, D, net, hist, naj, epoka, koniec, test, ileTestow, partia, tm = null;
    const Z = () => ZAD[S.zad], nazwaKl = y => Z().typ === 'tak' ? (y ? Z().tak : Z().nie) : Z().typ === 'grupy' ? 'gatunek ' + LIT[y] : f(y, 0) + ' zł', kolKl = y => Z().typ === 'tak' ? 1 - y : y, xn = i => 'x' + (i + 1), pr = v => Math.round(v * 100) + '%', odm = (n, a, b, c) => n === 1 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 10 || n % 100 > 20) ? b : c;
    const typNauki = () => Z().typ;

    const noweDane = () => { S.n = Math.max(S.n, Z().min); D = dane({ zad: S.zad, n: S.n, k: S.k, ile: S.ile, szum: S.szum, ziarno: S.zd }); ileTestow = 0; S.ox = Math.min(S.ox, S.n - 1); S.oy = Math.min(S.oy, S.n - 1); if (S.ox === S.oy) { S.ox = 0; S.oy = Math.min(1, S.n - 1); } nowaPartia(); nowaNet(); };
    const nowaNet = () => { zatrzymaj(); net = nowaSiec([S.n, ...S.warstwy, typNauki() === 'grupy' ? S.k : 1], S.akt, typNauki(), S.zw); epoka = 0; koniec = ''; test = null; naj = { e: 0, v: net.strata(D.walidacja), W: net.kopia() }; hist = [[0, net.strata(D.nauka), naj.v]]; const q = S.neuron; if (!q || q[0] >= net.ile.length - 1 || q[1] >= net.ile[q[0] + 1]) S.neuron = [net.ile.length - 2, 0]; };
    const nowaPartia = () => { partia = D.nowe(10, S.zd * 50 + S.zp); S.prawda = false; };

    // --- nauka ---
    const jednaEpoka = () => {
      net.epoka(D.nauka, TEMPA[S.tempo]); epoka++; test = null;
      const a = net.strata(D.nauka), b = net.strata(D.walidacja); hist.push([epoka, a, b]);
      if (!isFinite(a) || !isFinite(b)) { koniec = 'wybuch'; return; }
      if (b < naj.v - 1e-4) naj = { e: epoka, v: b, W: net.kopia() };
      if (S.stop && epoka - naj.e >= CIERPLIWOSC) koniec = 'stop'; else if (epoka >= MAX_EPOK) koniec = 'max';
      if (koniec && S.stop) net.wgraj(naj.W);
    };
    const zatrzymaj = () => { clearInterval(tm); tm = null; $('ucz').textContent = 'Ucz sieć'; };
    const uczPauza = () => {
      if (tm) { zatrzymaj(); rysuj(); return; }
      if (koniec) nowaNet();
      $('ucz').textContent = 'Pauza'; tm = setInterval(() => { const t = performance.now(), m = 1 + Math.floor(epoka / 25); for (let i = 0; i < m && !koniec && performance.now() - t < 25; i++) jednaEpoka(); if (koniec) zatrzymaj(); rysuj(); }, 50); rysuj();
    };
    const stanNauki = () => {
      const w = ` Trafne na nauce: ${pr(trafne(net, D, D.nauka))}, na walidacji: ${pr(trafne(net, D, D.walidacja))}.`;
      if (koniec === 'wybuch') return 'Liczby uciekły poza skalę. Zmniejsz tempo i zacznij od nowa.';
      if (koniec === 'stop') return `Koniec po ${epoka} epokach. Walidacja była najlepsza w epoce ${naj.e} i te wagi zostają.${w} Czas na sprawdzian.`;
      if (koniec === 'max') return `Koniec po ${epoka} epokach.${S.stop ? ` Zostają wagi z epoki ${naj.e}.` : ''}${w} Czas na sprawdzian.`;
      if (!epoka) return 'Wagi są losowe, sieć jeszcze nic nie umie.';
      return `Epoka ${epoka}${tm ? ', uczy się.' : ', pauza.'}${tm ? '' : w}`;
    };

    // --- weryfikacja ---
    const zrobTest = () => {
      zatrzymaj(); ileTestow++; const q = D.test, k = Z().typ === 'liczba' ? 0 : Z().typ === 'tak' ? 2 : S.k, licz = Array(k || 1).fill(0), M = Array.from({ length: k }, () => Array(k).fill(0)); let bl = 0;
      q.forEach(d => { const o = odpowiedz(net, D, d.x).y; if (k) { M[d.y][o]++; licz[d.y]++; } else bl += Math.abs(o - d.y) / q.length; });
      const baza = k ? Math.max(...licz) / q.length : q.filter(d => Math.abs(D.skala[0] - d.y) <= D.tol).length / q.length;
      test = { te: trafne(net, D, q), tr: trafne(net, D, D.nauka), wa: trafne(net, D, D.walidacja), baza, M, bl, n: q.length }; rysuj();
    };
    const rada = t => {
      const p = S.prog / 100, prosta = !S.warstwy.length || S.akt === 'brak', luka = t.tr - t.te;
      if (t.te >= p) return luka > .1 ? `Wynik wystarcza, ale na znanych danych jest o ${Math.round(luka * 100)} pkt proc. lepszy. Sieć część przykładów zapamiętała.` : 'Na nieznanych danych sieć radzi sobie prawie tak samo jak na znanych, czyli złapała regułę, a nie listę przykładów.';
      if (!epoka) return 'Ta sieć nie była jeszcze uczona. Wróć do etapu 3.';
      if (Z().typ !== 'liczba' && 1 - S.szum / 100 < p) return `Tego progu nie da się uczciwie osiągnąć: ${S.szum}% podpisów jest błędnych, więc nawet znając regułę, trafia się około ${100 - S.szum}%.`;
      if (prosta && !Z().prosta) return `Niedouczenie. ${S.warstwy.length ? 'Bez zgięcia wszystkie warstwy razem liczą to samo co jeden neuron' : 'Sam neuron wyniku umie tylko jedną prostą granicę'}, a ta reguła jej nie ma. ${S.warstwy.length ? 'Włącz kolano.' : 'Dodaj warstwę środkową.'}`;
      if (luka > .1) return `Przeuczenie: ${pr(t.tr)} na znanych danych i ${pr(t.te)} na nowych. Pomoże więcej przykładów, mniejsza sieć albo zatrzymanie według walidacji.`;
      if (t.tr < p) return 'Niedouczenie: sieć nie radzi sobie nawet z danymi do nauki. Dodaj neurony, zmień wagi startowe albo tempo.';
      return 'Zabrakło niewiele. Najprościej dołożyć przykładów.';
    };

    // --- rysowanie ---
    const suwak = (gdzie, id, opis, od, dok, krok, w, pokaz, zmien) => {
      let e = $(id);
      if (!e) { const l = document.createElement('label'); l.className = 'sl'; l.innerHTML = `<span></span><b></b><input type="range" id="${id}">`; $(gdzie).append(l); e = $(id); }
      e.min = od; e.max = dok; e.step = krok; e.value = w; const l = e.parentNode; l.hidden = false; l.children[0].textContent = opis; l.children[1].textContent = pokaz(w); e.oninput = () => { S.uklad = gdzie === 'suwaki-pracy' || gdzie === 'suwaki-testu' ? S.uklad : -1; zmien(+e.value); };
    };
    const guziki = (id, tab, cur, fn) => { const b = $(id); if (b.children.length !== tab.length) b.innerHTML = tab.map(() => '<button></button>').join(''); tab.forEach(([k, n], i) => { const e = b.children[i]; e.textContent = n; e.setAttribute('aria-pressed', k === cur); e.onclick = () => fn(k); }); };
    const calosc = () => { ustawienia(); rysuj(); };
    const ustawienia = () => {
      guziki('uklady', UKL.map((u, i) => [i, u[0]]), S.uklad, wybierzUklad); $('opis-ukladu').textContent = S.uklad < 0 ? 'Własny układ.' : UKL[S.uklad][2];
      suwak('suwaki-sieci', 's-n', 'Wejścia', Z().min, 8, 1, S.n, f, v => { S.n = v; noweDane(); calosc(); });
      suwak('suwaki-sieci', 's-w', 'Warstwy środkowe', 0, 4, 1, S.warstwy.length, f, v => { S.warstwy = S.pam.slice(0, v); nowaNet(); calosc(); });
      for (let i = 0; i < 4; i++) { suwak('suwaki-sieci', 's-w' + i, `Neurony w warstwie ${i + 1}`, 1, 16, 1, S.warstwy[i] ?? S.pam[i], f, v => { S.pam[i] = S.warstwy[i] = v; nowaNet(); calosc(); }); $('s-w' + i).parentNode.hidden = i >= S.warstwy.length; }
      guziki('zgiecia', Object.keys(AKT).map(k => [k, AKT[k][0]]), S.akt, k => { S.akt = k; S.uklad = -1; nowaNet(); calosc(); });
      const w = net.ile; $('licznik').textContent = w.slice(1).map((n, k) => `(${w[k]} + 1) · ${n}`).join(' + ') + ' = ' + net.parametry;
      $('licznik-opis').textContent = `Tyle liczb (wag i przesunięć) ustawi nauka. Przykładów do nauki jest ${D.nauka.length}.`;
      guziki('zadania', Object.keys(ZAD).map(k => [k, ZAD[k].nazwa]), S.zad, k => { S.zad = k; S.uklad = -1; noweDane(); calosc(); });
      $('regula').textContent = Z().opis(S.n, S.k);
      suwak('suwaki-danych', 's-k', 'Liczba gatunków', 2, 5, 1, S.k, f, v => { S.k = v; noweDane(); calosc(); }); $('s-k').parentNode.hidden = S.zad !== 'gatunki';
      suwak('suwaki-danych', 's-ile', 'Przykłady razem', 40, 2000, 20, S.ile, v => '' + v, v => { S.ile = v; noweDane(); calosc(); });
      suwak('suwaki-danych', 's-szum', Z().typ === 'liczba' ? 'Bałagan w kwotach' : 'Błędne podpisy', 0, 30, 5, S.szum, v => v + '%', v => { S.szum = v; noweDane(); calosc(); });
      $('podzial').innerHTML = [['nauka', 'zmienia wagi'], ['walidacja', 'kiedy stop'], ['test', 'sprawdzian']].map(([k, o]) => `<div><b>${D[k].length}</b>${o}</div>`).join('');
      guziki('zestawy', [['nauka', 'Nauka'], ['walidacja', 'Walidacja'], ['test', 'Sprawdzian']], S.zestaw, k => { S.zestaw = k; calosc(); });
      const Q = D[S.zestaw]; $('zestaw-opis').textContent = `Pierwsze 6 z ${Q.length} ${odm(Q.length, 'przykładu', 'przykładów', 'przykładów')}:`;
      $('tabela').innerHTML = `<tr>${S.x.slice(0, S.n).map((_, i) => `<th>${xn(i)}</th>`).join('')}<th>podpis</th></tr>` + Q.slice(0, 6).map(d => `<tr>${d.x.map(v => `<td>${f(v, 1)}</td>`).join('')}<td>${Z().typ !== 'liczba' && d.y !== d.s ? `<span class="bledny">${nazwaKl(d.y)} (błędny)</span>` : nazwaKl(d.y)}</td></tr>`).join('');
      if (Z().typ === 'liczba') $('rozklad').textContent = `Kwoty od ${f(Math.min(...Q.map(d => d.y)), 0)} do ${f(Math.max(...Q.map(d => d.y)), 0)} zł.`;
      else { const k = Z().typ === 'tak' ? 2 : S.k; $('rozklad').textContent = 'W tym zestawie: ' + Array.from({ length: k }, (_, y) => `${nazwaKl(y)} ${Q.filter(d => d.y === y).length}`).join(', ') + '.'; }
      suwak('suwaki-nauki', 's-tempo', 'Tempo nauki', 0, 4, 1, S.tempo, v => f(TEMPA[v], 3), v => { S.tempo = v; ustawienia(); }); $('stop').checked = S.stop;
      suwak('suwaki-testu', 's-prog', 'Wymagana trafność', 50, 100, 1, S.prog, v => v + '%', v => { S.prog = v; calosc(); });
      for (let i = 0; i < 8; i++) { suwak('suwaki-pracy', 's-x' + i, `${xn(i)}: ${Z().x} ${i + 1}`, 0, 10, .1, S.x[i], v => f(v, 1), v => { S.x[i] = v; calosc(); }); $('s-x' + i).parentNode.hidden = i >= S.n; }
      $('osie').hidden = S.n < 3; [['os-x', 'ox'], ['os-y', 'oy']].forEach(([id, k]) => { const e = $(id); e.innerHTML = S.x.slice(0, S.n).map((_, i) => `<option value="${i}">${xn(i)}</option>`).join(''); e.value = S[k]; e.onchange = () => { const v = +e.value, d = k === 'ox' ? 'oy' : 'ox'; if (S[d] === v) S[d] = S[k]; S[k] = v; calosc(); }; });
    };

    const rysujSiec = () => {
      const svg = $('siec'), il = net.ile, mx = Math.max(...il), g = mx > 12 ? 25 : mx > 8 ? 32 : mx > 5 ? 42 : 58, H = Math.max(180, mx * g + 34), Wd = N.rozmiar(svg, H), r = Math.min(18, g * .43), n = il.length, X = k => 26 + k * (Wd - 60) / (n - 1), Y = (k, i) => (H - 22) / 2 + (i - (il[k] - 1) / 2) * g; net.przod(S.x);
      let s = '', t = '';
      net.W.forEach((w, k) => { const m = il[k], big = Math.max(.001, ...w.map(Math.abs)); for (let j = 0; j < il[k + 1]; j++) for (let i = 0; i < m; i++) { const v = w[j * (m + 1) + i], q = Math.abs(v) / big, wyb = S.neuron[0] === k && S.neuron[1] === j; if (q < .03 && !wyb) continue; s += N.linia(X(k), Y(k, i), X(k + 1), Y(k + 1, j), v < 0 ? 'var(--neg)' : 'var(--knee)', (.6 + 4.5 * q).toFixed(1), `stroke-opacity="${wyb ? .95 : (.12 + .4 * q).toFixed(2)}"`); } });
      il.forEach((c, k) => { for (let i = 0; i < c; i++) {
        const x = X(k), y = Y(k, i), wy = k === n - 1, wyb = k && S.neuron[0] === k - 1 && S.neuron[1] === i, v = k ? net.O[k][i] : S.x[i], cicho = k && !wy && S.akt === 'kolano' && v === 0;
        const tx = !k ? xn(i) : wy ? (net.typ === 'liczba' ? 'zł' : net.typ === 'grupy' ? LIT[i] : '%') : r > 12 ? f(v, 1) : '';
        const kolo = N.kropka(x, y, wy ? Math.max(r, 14) : r, !k ? 'var(--pole)' : wy ? 'var(--hot)' : cicho ? 'var(--card)' : 'var(--knee)', `stroke="${wyb ? 'var(--ink)' : !k ? 'var(--soft)' : wy ? 'var(--hot)' : 'var(--knee)'}" stroke-width="${wyb ? 4 : 1.5}"`) + (tx ? N.napis(x, y + 4.5, tx, 'middle', `font-weight:600;font-size:${r < 14 ? 11 : 12.5}px;fill:${!k || cicho ? 'var(--ink)' : 'var(--inv)'}`) : '');
        t += k ? `<g data-n="${k - 1},${i}" role="button" tabindex="0" aria-label="${wy ? 'Neuron wyniku' : 'Warstwa ' + k + ', neuron'} ${i + 1}">${N.kropka(x, y, g / 2, 'transparent')}${kolo}</g>` : kolo;
      } t += N.napis(x0(k, X, Wd), H - 4, !k ? 'wejścia' : k === n - 1 ? 'wynik' : n > 5 ? '' + k : 'warstwa ' + k, !k ? 'start' : k === n - 1 ? 'end' : 'middle', 'fill:var(--soft)'); });
      svg.innerHTML = s + t;
    };
    const x0 = (k, X, W) => !k ? 2 : k === net.ile.length - 1 ? W - 2 : X(k);
    const wybierzNeuron = e => { const q = e.target.closest?.('[data-n]'); if (!q || e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); S.neuron = q.dataset.n.split(',').map(Number); rysuj(); $('siec').querySelector(`[data-n="${S.neuron}"]`)?.focus({ preventScroll: true }); };
    const rysujNeuron = () => {
      const [k, j] = S.neuron, m = net.ile[k], w = net.W[k], p = j * (m + 1), wy = k === net.ile.length - 2, z = net.Z[k][j], a = net.O[k + 1][j];
      const R = Array.from({ length: m }, (_, i) => [k ? `neuron ${i + 1}` : `${xn(i)} = ${f(S.x[i], 1)} → ${f(net.O[0][i])}`, net.O[k][i], w[p + i]]).sort((q, h) => Math.abs(h[1] * h[2]) - Math.abs(q[1] * q[2])), wid = R.length > 6 ? R.slice(0, 5) : R, resz = R.slice(wid.length);
      const konc = !wy ? `${AKT[S.akt][0]}: <b>${f(a)}</b>, i to idzie dalej.` : net.typ === 'tak' ? `Zamiana na procent: <b>${N.procent(a)}</b> za „${Z().tak}”.` : net.typ === 'grupy' ? `Po porównaniu z innymi gatunkami: <b>${N.procent(a)}</b>.` : `Z powrotem na złote: ${f(z)} · ${f(D.skala[1])} + ${f(D.skala[0])} = <b>${f(z * D.skala[1] + D.skala[0])} zł</b>.`;
      $('neuron').innerHTML = `<h3>${wy ? 'Neuron wyniku' + (net.typ === 'grupy' ? ' ' + LIT[j] : '') : `Warstwa ${k + 1}, neuron ${j + 1}`}</h3><table class="licz"><tr><th>wchodzi</th><th>waga</th><th>iloczyn</th></tr>${wid.map(q => `<tr><td>${q[0]}${k ? ' = ' + f(q[1]) : ''}</td><td>${f(q[2])}</td><td>${f(q[1] * q[2])}</td></tr>`).join('')}${resz.length ? `<tr><td>pozostałe ${resz.length}</td><td></td><td>${f(resz.reduce((s, q) => s + q[1] * q[2], 0))}</td></tr>` : ''}<tr><td>przesunięcie b</td><td></td><td>${f(w[p + m])}</td></tr><tr><td><b>suma</b></td><td></td><td><b>${f(z)}</b></td></tr></table><p>${konc}</p>${k ? '' : '<p class="lab">Wejście najpierw przeliczamy: (x − 5) : 2,9. Wtedy wszystkie liczby kręcą się wokół zera i nauka idzie sprawniej.</p>'}`;
    };
    const rysujBlad = () => {
      const h = hist.filter(q => isFinite(q[1]) && isFinite(q[2])), n = Math.max(20, epoka), sk = v => { const p = 10 ** Math.floor(Math.log10(v)), q = v / p; return (q > 5 ? 10 : q > 2 ? 5 : q > 1 ? 2 : 1) * p; }, kr = sk(n / 5), t = h.flatMap(q => [q[1], q[2]]).sort((a, b) => a - b), g = sk(Math.max(.02, Math.min(t[t.length - 1], Math.max(h[0][1], h[0][2]) * 2)));
      const il = Math.max(1, Math.ceil(h.length / 200)), P = h.filter((_, i) => i % il === 0 || i === h.length - 1);
      N.wykres($('blad'), { h: 230, x: [0, n, kr], y: [0, g, g / 2], xl: 'epoki', yl: 'błąd', rysuj: q => { const l = (i, k, w) => `<path d="${P.map((p, j) => (j ? 'L' : 'M') + q.X(p[0]).toFixed(1) + ' ' + q.Y(p[i]).toFixed(1)).join('')}" fill="none" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/>`; return (naj.e ? N.linia(q.X(naj.e), q.Y(0), q.X(naj.e), q.Y(g), 'var(--hot)', 2, N.kreski) : '') + l(1, 'var(--yes)', 3) + l(2, 'var(--knee)', 3); } });
    };
    const rysujMape = () => {
      const x = S.x.slice(0, S.n), typ = net.typ, svg = $('mapa'), P = D.nauka.slice(0, 160), kl = typ === 'liczba' ? [] : Array.from({ length: typ === 'tak' ? 2 : S.k }, (_, i) => i);
      $('mapa-klucz').innerHTML = typ === 'liczba' ? '<span>mocniejszy kolor = wyższa kwota</span>' : kl.map(y => `<span><svg viewBox="0 0 16 16" style="display:inline-block;width:16px;height:16px;vertical-align:-3px;margin-right:4px">${N.znak(kolKl(y), 8, 8, 6)}</svg>${nazwaKl(y)}</span>`).join('');
      if (S.n === 1) {
        const m = typ === 'liczba' ? D.zakres : 100, og = v => typ === 'liczba' ? v : v * 100;
        N.wykres(svg, { h: 300, x: [0, 10, 2], y: [0, m, m / 5], xl: 'x1', yl: typ === 'liczba' ? 'zł' : 'pewność w %', rysuj: q => (typ === 'liczba' ? q.krzywa(v => odpowiedz(net, D, [v]).y, 'var(--hot)', 4) : typ === 'tak' ? q.krzywa(v => og(net.przod([v])[0]), 'var(--hot)', 4) : kl.map(y => q.krzywa(v => og(net.przod([v])[y]), N.KOL[y], 3.5)).join('')) + P.map(d => typ === 'liczba' ? N.kropka(q.X(d.x[0]), q.Y(d.y), 3.5, 'var(--yes)') : N.znak(kolKl(d.y), q.X(d.x[0]), q.Y(typ === 'tak' ? d.y * 100 : 100), 4)).join('') });
        $('mapa-opis').textContent = 'Znaki to dane do nauki, linia to odpowiedź sieci.'; return;
      }
      const w = (a, b) => { x[S.ox] = a; x[S.oy] = b; return x; };
      N.mapa(svg, { h: 340, x: [0, 10, 2], y: [0, 10, 2], xl: xn(S.ox), yl: xn(S.oy), tlo: (a, b) => { const o = net.przod(w(a, b)); if (typ === 'tak') return [o[0] > .5 ? 0 : 1, .08 + .5 * Math.abs(2 * o[0] - 1)]; if (typ === 'liczba') return [3, .75 * (o[0] * D.skala[1] + D.skala[0]) / D.zakres]; let j = 0; o.forEach((v, i) => { if (v > o[j]) j = i; }); return [j, .08 + .5 * (o[j] - 1 / S.k) / (1 - 1 / S.k)]; },
        rysuj: q => (typ === 'tak' ? q.kontur((a, b) => { net.przod(w(a, b)); return net.Z[net.Z.length - 1][0]; }, 'var(--hot)', 3.5) : '') + (S.n === 2 ? P.map(d => typ === 'liczba' ? N.kropka(q.X(d.x[0]), q.Y(d.x[1]), 3, 'var(--ink)') : N.znak(kolKl(d.y), q.X(d.x[0]), q.Y(d.x[1]), 4.5)).join('') : '') + N.kropka(q.X(S.x[S.ox]), q.Y(S.x[S.oy]), 8, 'var(--ink)', 'stroke="var(--card)" stroke-width="3"') });
      $('mapa-opis').textContent = S.n === 2 ? `Znaki to ${P.length < D.nauka.length ? 'część danych' : 'dane'} do nauki, tło to odpowiedź sieci, a duża kropka to Twój przypadek z etapu 5.` : `To przekrój: zmieniają się dwa wejścia, a pozostałe stoją tam, gdzie suwaki w etapie 5. Danych nie rysujemy, bo leżą poza tym przekrojem.`;
    };
    const rysujTest = () => {
      const t = test, e = $('wynik-testu');
      $('test-stan').textContent = !epoka ? 'Najpierw naucz sieć w etapie 3.' : ileTestow > 1 ? `To już ${ileTestow}. sprawdzian na tych samych danych. Jeśli poprawiasz sieć pod jego wynik, przestaje być niezależny. Wylosuj inne dane.` : t ? 'Sprawdzian zrobiony na danych, których sieć nie widziała.' : 'Sieć nie widziała jeszcze zestawu do sprawdzianu.';
      if (!t) { e.innerHTML = '<h3>Wynik</h3><p>Pojawi się po sprawdzianie: trafność na trzech zestawach, rodzaje pomyłek i co z nich wynika.</p>'; return; }
      const ok = t.te >= S.prog / 100, pas = (n, v) => `<div class="pas"><span>${n}</span><span>${pr(v)}</span><u><i style="width:${v * 100}%"></i><s style="left:calc(${S.prog}% - 1px)"></s></u></div>`;
      const k = t.M.length;
      e.innerHTML = `<h3>Wynik</h3><p class="werdykt ${ok ? 'tak' : 'nie'}">${ok ? 'Działa' : 'Nie działa'}: ${pr(t.te)} trafnych</p><p class="rada">${rada(t)}</p><div class="pasy">${pas('Nauka', t.tr)}${pas('Walidacja', t.wa)}${pas('Sprawdzian', t.te)}${pas(net.typ === 'liczba' ? 'Dla porównania: zawsze średnia kwota' : 'Dla porównania: zawsze najczęstsza odpowiedź', t.baza)}</div><p class="lab">Różowa kreska to wymagane ${S.prog}%. W sprawdzianie jest ${t.n} ${odm(t.n, 'przypadek', 'przypadki', 'przypadków')}, więc jedna pomyłka to ${f(100 / t.n, 1)} pkt proc.</p>` + (k ? `<h3 style="margin-top:16px">Kto z kim się myli</h3><div class="scroll"><table class="licz"><tr><th>podpis</th>${t.M.map((_, y) => `<th>sieć: ${k > 2 ? LIT[y] : nazwaKl(y)}</th>`).join('')}</tr>${t.M.map((w, y) => `<tr><td>${k > 2 ? LIT[y] : nazwaKl(y)}</td>${w.map((v, o) => `<td${v && o !== y ? ' class="bledny"' : ''}>${o === y ? `<b>${v}</b>` : v}</td>`).join('')}</tr>`).join('')}</table></div>` : `<p class="rada">Średnia pomyłka: <b>${f(t.bl)} zł</b>. Trafna znaczy tu: nie dalej niż ${f(D.tol)} zł od podpisu.</p>`);
    };
    const rysujPrace = () => {
      const o = odpowiedz(net, D, S.x), s = D.regula(S.x.slice(0, S.n)), ok = dobrze(net, D, o.y, s);
      $('odpowiedz').innerHTML = (epoka ? '' : '<p class="bledny">Ta sieć nie była jeszcze uczona, więc to przypadkowa odpowiedź.</p>') + `<p class="odp">${nazwaKl(o.y)}${o.p ? ', ' + pr(o.pewnosc) : ''}</p>` + (o.p ? `<div class="pasy">${o.p.map((v, y) => `<div class="pas"><span>${nazwaKl(y)}</span><span>${N.procent(v)}</span><u><i style="width:${v * 100}%"></i></u></div>`).join('')}</div>` : '') + `<p class="rada">Według reguły: <b>${nazwaKl(s)}</b>. ${ok ? 'Sieć trafiła.' : 'Sieć się myli.'}</p>`;
      let d = 0; $('partia').innerHTML = `<tr>${S.x.slice(0, S.n).map((_, i) => `<th>${xn(i)}</th>`).join('')}<th>sieć mówi</th>${S.prawda ? '<th>prawda</th>' : ''}</tr>` + partia.map(p => { const a = odpowiedz(net, D, p.x), g = dobrze(net, D, a.y, p.s); d += g; return `<tr>${p.x.map(v => `<td>${f(v, 1)}</td>`).join('')}<td><b>${nazwaKl(a.y)}</b>${a.p ? ' ' + pr(a.pewnosc) : ''}</td>${S.prawda ? `<td${g ? '' : ' class="bledny"'}>${nazwaKl(p.s)}${g ? '' : ' ✗'}</td>` : ''}</tr>`; }).join('');
      $('prawda').textContent = S.prawda ? 'Ukryj prawdziwe odpowiedzi' : 'Pokaż prawdziwe odpowiedzi'; $('partia-stan').textContent = S.prawda ? `Sieć trafiła ${d} z 10.` : 'W prawdziwej pracy nikt nie zna odpowiedzi od razu, dlatego sprawdzian robi się wcześniej.';
    };
    const rysuj = () => { rysujSiec(); rysujNeuron(); rysujBlad(); rysujMape(); $('stan').textContent = stanNauki(); if (!tm) { rysujTest(); rysujPrace(); } $('test').disabled = !epoka || !!tm; $('test').style.opacity = $('test').disabled ? .5 : 1; };

    const wybierzUklad = i => { const u = UKL[i][1]; S = { ...DOM, x: S ? S.x : DOM.x.slice(), prog: S ? S.prog : DOM.prog, ...u, warstwy: u.warstwy.slice(), pam: DOM.pam.map((v, j) => u.warstwy[j] ?? v), uklad: i }; noweDane(); calosc(); };
    $('ucz').onclick = uczPauza; $('jedna').onclick = () => { zatrzymaj(); if (koniec) nowaNet(); jednaEpoka(); rysuj(); };
    $('od-nowa').onclick = () => { nowaNet(); calosc(); }; $('inny-los').onclick = () => { S.zw++; nowaNet(); calosc(); };
    $('nowe-dane').onclick = () => { S.zd++; noweDane(); calosc(); }; $('stop').onchange = e => { S.stop = e.target.checked; S.uklad = -1; ustawienia(); };
    $('test').onclick = zrobTest; $('nowa-partia').onclick = () => { S.zp++; nowaPartia(); rysuj(); }; $('prawda').onclick = () => { S.prawda = !S.prawda; rysuj(); };
    $('siec').addEventListener('click', wybierzNeuron); $('siec').addEventListener('keydown', wybierzNeuron);
    if (window.claude) $('gdzie').href = 'https://claude.ai/artifact/6eL3dpnZEG4jJcSKMK8GBG';

    // nowa wersja strony nie kasuje tego, co czytelnik ustawił i czego nauczył sieć
    const hot = window.claude?.hot, wroc = d => { wybierzUklad(0); if (!d?.S || !ZAD[d.S.zad]) return; try { const p = d.S.prawda; S = { ...DOM, ...d.S }; noweDane(); S.prawda = p; net.wgraj(d.W); hist = d.hist; epoka = d.epoka; koniec = d.koniec; ileTestow = d.ileTestow; naj = { ...d.naj, W: d.naj.W.map(w => Float64Array.from(w)) }; calosc(); } catch { wybierzUklad(0); } };
    hot?.snapshot?.(() => ({ S, W: net.W.map(w => [...w]), hist, epoka, koniec, ileTestow, naj: { ...naj, W: naj.W.map(w => [...w]) } }));
    if (hot?.ready) hot.ready(wroc); else wroc(hot?.data);
    let szer = 0; const ro = new ResizeObserver(() => { const w = $('siec').clientWidth; if (w !== szer) { szer = w; rysuj(); } }); ro.observe($('siec'));
  };
  if (document.getElementById('suwaki-sieci')) start();
  return { nowaSiec, dane, odpowiedz, trafne, ZAD };
})();

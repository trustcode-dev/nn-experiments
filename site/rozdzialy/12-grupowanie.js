{
const X = PINGWINY.map(p => [(p[1] - 44) / 5.5, (p[3] - 201) / 14, p[1], p[3], p[0]]), nax = c => c[0] * 5.5 + 44, nay = c => c[1] * 14 + 201;
const d2 = (p, c) => (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2, bliski = (p, C) => { let m = 1e9, k = 0; C.forEach((c, i) => { const v = d2(p, c); if (v < m) { m = v; k = i; } }); return k; };
const losuj = s => { const r = N.los(s.los * 101 + 7); s.C = []; const u = new Set(); while (s.C.length < s.k) { const i = Math.floor(r() * X.length); if (!u.has(i)) { u.add(i); s.C.push([X[i][0], X[i][1]]); } } s.G = null; s.slad = s.C.map(c => [[...c]]); s.n = 0; s.koniec = false; };
const przypisz = s => { const g = X.map(p => bliski(p, s.C)); s.koniec = !!s.G && g.every((v, i) => v === s.G[i]) && s.ruch === 0; s.G = g; s.faza = 1; };
const przesun = s => { if (!s.G) return; let r = 0; s.C = s.C.map((c, k) => { const q = X.filter((_, i) => s.G[i] === k); if (!q.length) return c; const n = [q.reduce((a, p) => a + p[0], 0) / q.length, q.reduce((a, p) => a + p[1], 0) / q.length]; r = Math.max(r, Math.hypot(n[0] - c[0], n[1] - c[1])); return n; }); s.C.forEach((c, i) => s.slad[i].push([...c])); s.ruch = r < 1e-6 ? 0 : r; s.faza = 0; s.n++; if (!s.ruch) s.koniec = true; };
const sredni = s => X.reduce((a, p) => a + Math.sqrt(d2(p, s.C[bliski(p, s.C)])), 0) / X.length;
const perm = a => a.length < 2 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map(q => [x, ...q]));
const zgodne = s => { if (!s.G || s.k !== 3) return 0; const T = [0, 1, 2].map(() => [0, 0, 0]); s.G.forEach((g, i) => T[g][X[i][4]]++); return Math.max(...perm([0, 1, 2]).map(q => T[0][q[0]] + T[1][q[1]] + T[2][q[2]])); };
const st = { k: 3, los: 1, znane: 0, faza: 0, ruch: 1 }; losuj(st);
// klienci: trzy skupiska wizyt i rachunków
const KL = (() => { const r = N.los(21), g = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.283 * r()), D = []; [[4, 14, 1.3, 3], [17, 19, 2.4, 3.5], [7, 58, 2, 7]].forEach(([a, b, c, d]) => { for (let i = 0; i < 28; i++) D.push([Math.max(1, Math.min(24, a + c * g())), Math.max(4, Math.min(78, b + d * g()))]); }); return D; })();
const dk = (p, x, y) => Math.hypot((p[0] - x) / 6, (p[1] - y) / 20), srK = s => [[s.x1, s.y1], [s.x2, s.y2], [s.x3, s.y3]], blK = (p, S) => { const d = S.map(q => dk(p, ...q)); return d.indexOf(Math.min(...d)); }, bK = s => { const S = srK(s); return KL.reduce((a, p) => a + Math.min(...S.map(q => dk(p, ...q))), 0) / KL.length; };
Ksiazka.rozdzial('grupowanie', {
  wstep: 'Do tej pory ktoś zawsze podpisywał dane: spam, deszcz, gatunek. Tym razem podpisów nie ma. Komputer ma sam zauważyć, że punkty układają się w skupiska.',
  tresc: [
    `<table><tr><th></th><th>klasyfikacja</th><th>grupowanie</th></tr><tr><td>co dostaje</td><td>punkty z podpisami</td><td>same punkty</td></tr><tr><td>o co pyta</td><td>do której znanej grupy należy ten punkt?</td><td>jakie grupy tu w ogóle są?</td></tr><tr><td>przykład</td><td>spam czy nie</td><td>jakie typy klientów mamy</td></tr></table>
<p>Kawiarnia zapisuje dla każdego stałego klienta dwie liczby: ile razy w miesiącu przychodzi i ile wydaje podczas wizyty. Nikt nie dopisał „student” ani „spotkania firmowe”. Popatrz na mapę i sam wskaż środki trzech grup.</p>`,
    { przyklad: {
      id: 'klienci', nazwa: 'Klienci kawiarni: wskaż środki', rysunek: 'Mapa klientów: liczba wizyt i średni rachunek, trzy środki grup',
      pytanie: 'Ile grup widzisz na mapie i jak byś je nazwał?',
      odpowiedz: 'Trzy. Rzadko i tanio: przypadkowi goście. Często i tanio: codzienna kawa przed pracą. Rzadko, ale z dużym rachunkiem: spotkania w kilka osób. Nazwy wymyśla człowiek, komputer widzi tylko skupiska.',
      stan: { x1: 5, y1: 70, x2: 12, y2: 40, x3: 22, y3: 70, nr: 1 },
      suwaki: [['x1', 'środek 1: wizyty', 0, 25, .5], ['y1', 'środek 1: rachunek, zł', 0, 80, 1], ['x2', 'środek 2: wizyty', 0, 25, .5], ['y2', 'środek 2: rachunek, zł', 0, 80, 1], ['x3', 'środek 3: wizyty', 0, 25, .5], ['y3', 'środek 3: rachunek, zł', 0, 80, 1]],
      przyciski: [1, 2, 3].map(n => ({ napis: 'Mapa rusza ' + n, klik: c => { c.s.nr = n; }, wcisniety: c => c.s.nr === n })),
      dotyk({ s }, x, y) { s['x' + s.nr] = Math.round(x * 2) / 2; s['y' + s.nr] = Math.round(y); },
      rysuj({ s, svg }) {
        const S = srK(s);
        N.mapa(svg, { h: 380, x: [0, 25, 5], y: [0, 80, 20], xl: 'wizyty w miesiącu', yl: 'średni rachunek, zł', tlo: (x, y) => [blK([x, y], S), .12], rysuj: q => KL.map(p => { const k = blK(p, S); return N.linia(q.X(p[0]), q.Y(p[1]), q.X(S[k][0]), q.Y(S[k][1]), N.KOL[k], 1, 'stroke-opacity=".35"') + N.znak(k, q.X(p[0]), q.Y(p[1]), 5); }).join('') + S.map((c, k) => N.kropka(q.X(c[0]), q.Y(c[1]), 14, 'var(--card)', `stroke="${N.KOL[k]}" stroke-width="4"`) + N.napis(q.X(c[0]), q.Y(c[1]) + 5, String(k + 1), 'middle', 'font-weight:600')).join('') });
      },
      rachunek({ s }) { const S = srK(s), n = [0, 0, 0]; KL.forEach(p => n[blK(p, S)]++); return `<p>Każdy klient należy do najbliższego środka. Cienkie kreski pokazują do którego.</p><p class="f">Średnia odległość: ${N.f(bK(s))}</p><p>Liczność grup: ${n.join(', ')}.</p><p>Wybierz środek przyciskiem i dotknij mapy, żeby go przenieść. Suwaki robią to samo.</p><p>Dane są wymyślone. Odległość liczymy po sprowadzeniu wizyt i złotówek do podobnej skali.</p>`; },
      zadania: [{ tresc: 'Ustaw trzy środki tak, żeby średnia odległość spadła poniżej 0,42.', podpowiedz: 'Postaw każdy środek pośrodku jednego skupiska.', wniosek: 'Dobre środki to takie, od których wszystkim jest blisko. To samo zrobi teraz komputer.', gotowe: ({ s }) => bK(s) < .42 }],
    } },
    `<h2>Przepis dla komputera: k-średnich</h2>
<p>Komputer nie widzi skupisk „na oko”. Powtarza za to dwa proste kroki:</p>
<ul><li><b>Przypisz:</b> każdy punkt idzie do najbliższego środka.</li><li><b>Przesuń:</b> każdy środek przechodzi w średnią swoich punktów.</li></ul>
<p>I tak w kółko, aż nic się nie zmienia. Liczbę grup, <b>k</b>, podaje człowiek.</p>
<p>Wypróbujmy to na pingwinach, udając, że nie znamy gatunków. Na końcu odsłonisz prawdę i sprawdzisz, czy grupy z pomiarów zgadzają się z biologią.</p>`,
    { przyklad: {
      id: 'bez-podpisow', nazwa: 'Pingwiny bez podpisów', rysunek: 'Mapa pingwinów: długość dzioba i płetwy, środki grup i ich ślady',
      pytanie: 'Komputer nie wie, że istnieją trzy gatunki. Czy same pomiary wystarczą, żeby je odkrył?',
      odpowiedz: 'Prawie. Przy k = 3 grupy zgadzają się z gatunkami u mniej więcej 95% ptaków. Komputer nie zna jednak nazw, dostajesz tylko „grupa 1, 2, 3”.',
      stan: st,
      suwaki: [['k', 'k: liczba grup', 2, 5, 1]],
      poZmianie(c) { c.stop(); losuj(c.s); c.s.faza = 0; c.s.ruch = 1; },
      przyciski: [{ napis: c => c.s.faza ? 'Krok: przesuń środki' : 'Krok: przypisz punkty', klik: ({ s }) => { s.faza ? przesun(s) : przypisz(s); } }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => { if (c.s.koniec && !c.biegnie) losuj(c.s); c.biegnij(() => { c.s.faza ? przesun(c.s) : przypisz(c.s); return !c.s.koniec; }, 450); } }, { napis: 'Inny start', klik: c => { c.stop(); c.s.los++; losuj(c.s); c.s.faza = 0; c.s.ruch = 1; } }, { napis: c => c.s.znane ? 'Ukryj gatunki' : 'Odsłoń gatunki', klik: c => { c.s.znane ^= 1; }, wcisniety: c => c.s.znane }],
      obrazy: [['zgoda', 'Grupy komputera a prawdziwe gatunki', 'Dla każdej grupy słupek z podziałem na gatunki', 'caly']],
      rysuj({ s, svg, o }) {
        N.mapa(svg, { h: 390, x: [32, 60, 4], y: [170, 235, 15], xl: 'długość dzioba, mm', yl: 'długość płetwy, mm', tlo: (x, y) => s.G ? [bliski([(x - 44) / 5.5, (y - 201) / 14], s.C), .14] : [0, 0], rysuj: q => X.map((p, i) => N.znak(s.znane ? p[4] : 0, q.X(p[2]), q.Y(p[3]), 4, s.G ? N.KOL[s.G[i]] : 'var(--soft)')).join('') + s.slad.map((t, k) => `<polyline points="${t.map(c => q.X(nax(c)).toFixed(1) + ',' + q.Y(nay(c)).toFixed(1)).join(' ')}" fill="none" stroke="${N.KOL[k]}" stroke-width="2.5" stroke-dasharray="5 4"/>`).join('') + s.C.map((c, k) => N.kropka(q.X(nax(c)), q.Y(nay(c)), 13, 'var(--card)', `stroke="${N.KOL[k]}" stroke-width="4"`) + N.napis(q.X(nax(c)), q.Y(nay(c)) + 5, String(k + 1), 'middle', 'font-weight:600')).join('') });
        const H = s.k * 42 + 34, W = N.rozmiar(o.zgoda, H);
        if (!s.znane || !s.G) { o.zgoda.innerHTML = N.napis(0, 24, s.G ? 'Najpierw zgadnij, potem odsłoń gatunki przyciskiem.' : 'Naciśnij Run albo idź po jednym kroku.', 'start', 'fill:var(--soft);font-size:15px'); return; }
        let t = ''; for (let k = 0; k < s.k; k++) { const n = [0, 0, 0]; s.G.forEach((g, i) => { if (g === k) n[X[i][4]]++; }); const r = Math.max(1, n[0] + n[1] + n[2]); let x = 62; t += N.napis(0, k * 42 + 22, 'grupa ' + (k + 1), 'start', `font-weight:600;fill:${N.KOL[k]}`); n.forEach((v, j) => { const w = v / r * (W - 62); if (v) t += `<rect x="${x.toFixed(1)}" y="${k * 42 + 2}" width="${w.toFixed(1)}" height="32" fill="var(--ink)" fill-opacity="${[.75, .42, .16][j]}" stroke="var(--card)" stroke-width="2"/>` + (w > 34 ? N.napis(x + w / 2, k * 42 + 23, String(v), 'middle', `font-weight:600;fill:${j === 0 ? 'var(--card)' : 'var(--ink)'};${j === 1 ? 'paint-order:stroke;stroke:var(--card);stroke-width:3px' : ''}`) : ''); x += w; }); }
        o.zgoda.innerHTML = t + GATUNKI.map((g, j) => { const x = 62 + j * Math.min(110, (W - 62) / 3); return `<rect x="${x}" y="${H - 20}" width="12" height="12" fill="var(--ink)" fill-opacity="${[.75, .42, .16][j]}"/>` + N.napis(x + 17, H - 9, g); }).join('');
      },
      rachunek: ({ s }) => `<p>Obroty: ${s.n}. ${s.koniec ? '<b>Koniec: środki już się nie ruszają.</b>' : s.faza ? 'Punkty przypisane, teraz przesuń środki.' : s.G ? 'Środki przesunięte, przypisz punkty od nowa.' : 'Środki stoją w losowych ptakach.'}</p><p class="f">Średnia odległość od środka: ${N.f(sredni(s))}</p>${s.G ? `<p>Liczność grup: ${s.C.map((_, k) => s.G.filter(g => g === k).length).join(', ')}.</p>` : ''}${s.znane && s.G && s.k === 3 ? `<p class="duzy">Zgodne z gatunkiem: ${zgodne(s)} z 342</p>` : ''}${s.znane ? '<p>Kształt znaku to prawdziwy gatunek: kółko Adeli, kwadrat maskowy, trójkąt białobrewy. Kolor to grupa komputera.</p>' : '<p>Kolor to grupa, którą przydzielił komputer.</p>'}`,
      zadania: [
        { tresc: 'Doprowadź grupowanie do końca dla k = 3, aż środki staną.', podpowiedz: 'Run albo na zmianę oba kroki.', wniosek: 'Kilka obrotów i koniec. Żaden krok nie pogarsza dopasowania, więc proces musi się zatrzymać.', gotowe: ({ s }) => s.k === 3 && s.koniec },
        { tresc: 'Odsłoń gatunki i uzyskaj zgodność co najmniej 320 z 342.', podpowiedz: 'k = 3 i grupowanie do końca. Jeśli wyszło słabo, spróbuj „Inny start”.', wniosek: 'Podpisy nie były potrzebne: różnice między gatunkami naprawdę siedzą w pomiarach.', gotowe: ({ s }) => !!s.znane && s.koniec && zgodne(s) >= 320 },
        { tresc: 'Sprawdź, co się stanie przy k = 5: doprowadź do końca.', podpowiedz: 'Przesuń suwak i naciśnij Run.', wniosek: 'Komputer znajdzie tyle grup, ile każesz, nawet jeśli w naturze jest ich mniej.', gotowe: ({ s }) => s.k === 5 && s.koniec }],
    } },
    `<p class="zrodlo">Dane: palmerpenguins (Horst, Hill, Gorman 2020), pomiary: Gorman, Williams, Fraser (2014), licencja CC0.</p>
<h2>Co ma z tym wspólnego sieć neuronowa</h2>
<p>K-średnich nie ma neuronów, ale pomysł wróci. W następnej części sieć ułoży <b>słowa</b> na mapie tak, że podobne trafią blisko siebie, a skupiska „zwierzęta” i „dokumenty” powstaną, choć nikt ich nie podpisał. Żeby je tam zobaczyć, używa się właśnie grupowania.</p>
<h2>To samo w Javie</h2>
<pre>int najblizszy(double[] punkt, double[][] srodki) {
    int k = 0;
    double min = Double.MAX_VALUE;
    for (int i = 0; i &lt; srodki.length; i++) {
        double d = Math.hypot(punkt[0] - srodki[i][0], punkt[1] - srodki[i][1]);
        if (d &lt; min) {
            min = d;
            k = i;
        }
    }
    return k;
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Skoro komputer znalazł grupy, to one istnieją”. Znajdzie je zawsze, nawet w czystym szumie. Czy coś znaczą, musi ocenić człowiek.</p></div>`],
  zabierasz: '<p><b>Klasyfikacja</b> uczy się z podpisów, <b>grupowanie</b> szuka skupisk bez nich. W obu przypadkach liczy się odległość na mapie cech.</p><p>Wszystkie cechy były dotąd liczbami ze świata: milimetry, stopnie, godziny. A jaką długość dzioba ma słowo „zamek”?</p>',
  pojecia: [['Grupowanie', 'Szukanie skupisk w danych bez podpisów. Po angielsku clustering.'], ['K-średnich', 'Przepis na grupowanie: przypisz punkty do najbliższych środków, przesuń środki do średnich, powtórz.'], ['Uczenie z nadzorem i bez', 'Z nadzorem: dane mają podpisane odpowiedzi. Bez nadzoru: są same dane.']],
  wzory: [['Odległość na mapie', 'd = √((x − cₓ)² + (y − cᵧ)²)']],
});
}

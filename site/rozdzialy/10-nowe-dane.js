// Rozdział 10. Cały cykl życia modelu: jeden problem od pytania, przez dane i naukę, do decyzji i pilnowania w pracy.
// Dane są wymyślone (losowane z ziarna). Cecha: [przystanki, korek] po przeskalowaniu, prawda: 1 = spóźniona.
{
const PX = p => (p - 15) / 8.66, KX = k => (k - 5) / 2.89, TANH = [Math.tanh, z => 1 - Math.tanh(z) ** 2, 1];
// zm: 0 = zwykły rok, 1 = remont mostu (o spóźnieniu decyduje sam korek, bo wszyscy stoją przed mostem)
const szansa = (p, k, zm = 0) => (1 - zm) * N.esy(15 * ((p / 30 + .12) * (k / 10 + .12) * 1.15 - .47)) + zm * N.esy(4 * (k - 4.5));
const paczki = (n, ziarno, zm = 0) => { const r = N.los(ziarno); return Array.from({ length: n }, () => { const p = Math.round(r() * 30), k = Math.round(r() * 100) / 10; return [PX(p), KX(k), r() < szansa(p, k, zm) ? 1 : 0, p, k]; }); };
const kopiaW = W => W.map(q => ({ w: q.w.map(w => [...w]), b: [...q.b] }));
const wynik = (W, x) => { let a = x; W.forEach((q, k) => { const z = q.w.map((w, j) => w.reduce((t, v, i) => t + v * a[i], q.b[j])); a = k < W.length - 1 ? z.map(Math.tanh) : z; }); return a[0]; };
// uczy sieć i co 10 kroków zapisuje: błąd na nauce, błąd na walidacji i komplet wag
const CO = 10, KROKI = 600;
const ucz = (A, V, ziarno, kroki = KROKI) => { const m = N.mlp([2, 10, 10, 1], TANH, ziarno), h = []; for (let t = 0; t <= kroki; t++) { if (t % CO === 0) h.push({ t, a: m.strata(A), v: m.strata(V), W: kopiaW(m.W) }); if (t < kroki) m.krok(A, .01, true); } return h; };
const najl = h => h.reduce((a, q) => q.v < a.v ? q : a);
const pamiec = {}, zestaw = z => pamiec[z] || (pamiec[z] = (() => { const D = paczki(200, z), A = D.slice(0, 80), V = D.slice(80, 140), S = D.slice(140), h = ucz(A, V, z + 5); return { A, V, S, h, b: najl(h) }; })());
// koszt na jedną paczkę: telefon płacimy zawsze, gdy dzwonimy, a reklamację, gdy spóźnienie przyszło bez telefonu
const TEL = 6, REK = 30, tabela = (W, D, prog) => { const r = { tt: 0, ft: 0, fn: 0, nn: 0 }; D.forEach(d => { const dz = N.esy(wynik(W, d)) >= prog / 100; r[dz ? d[2] ? 'tt' : 'ft' : d[2] ? 'fn' : 'nn']++; }); r.koszt = ((r.tt + r.ft) * TEL + r.fn * REK) / D.length; return r; };
const CEL = 4.2, Zl = v => N.f(v) + ' zł', maks = D => D.reduce((a, d) => a + d[2], 0) / D.length;
const tabHtml = r => `<table class="licz"><tr><th></th><th>dzwonimy</th><th>nie dzwonimy</th></tr><tr><td>spóźniona</td><td>${r.tt}</td><td><b>${r.fn}</b> (przeoczenie)</td></tr><tr><td>na czas</td><td><b>${r.ft}</b> (fałszywy alarm)</td><td>${r.nn}</td></tr></table>`;
const ZIARNO = 3;

const P1 = { przyklad: (() => {
  const K = s => [s.q / 100 * s.rek, s.tel, s.q / 100 * s.tel], lep = s => Math.min(K(s)[0], K(s)[1]);
  return {
    id: 'plan-na-kartce', etap: 'plan', nazwa: 'Czy w ogóle potrzebujesz modelu?', rysunek: 'Trzy słupki kosztu na paczkę: nigdy nie dzwonić, zawsze dzwonić, dzwonić bezbłędnie', naglowek: 'Koszt na jedną paczkę',
    pytanie: 'Zanim powstanie model: od jakiego wyniku będzie w ogóle opłacalny?', odpowiedz: 'Musi być tańszy niż najlepsza prosta zasada, której możesz użyć od jutra bez żadnego uczenia: nie dzwonić nigdy albo dzwonić do wszystkich.',
    stan: { q: 20, tel: 10, rek: REK }, suwaki: [['q', 'ile paczek się spóźnia, %', 5, 60, 5], ['tel', 'koszt telefonu, zł', 1, 20, 1], ['rek', 'koszt reklamacji, zł', 5, 60, 5]],
    rysuj({ s, svg }) {
      const k = K(s), W = N.rozmiar(svg, 250), b = W / 3, m = Math.max(...k, .1), Y = v => 196 - v / m * 160, T = ['nigdy nie dzwoń', 'dzwoń do wszystkich', 'model bezbłędny'], kol = ['var(--neg)', 'var(--knee)', 'var(--yes)'];
      svg.innerHTML = k.map((v, i) => `<rect x="${(i * b + b * .18).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${(b * .64).toFixed(1)}" height="${(196 - Y(v)).toFixed(1)}" rx="6" fill="${kol[i]}"/>` + N.napis(i * b + b / 2, Y(v) - 8, Zl(v), 'middle', 'font-weight:600;font-size:15px') + N.napis(i * b + b / 2, 216, T[i].split(' ').slice(0, -1).join(' ') || T[i], 'middle') + N.napis(i * b + b / 2, 233, T[i].split(' ').slice(-1)[0], 'middle')).join('') + N.linia(0, 196, W, 196, 'var(--soft)', 1) + N.linia(0, Y(.7 * lep(s)), W, Y(.7 * lep(s)), 'var(--ink)', 2, N.kreski);
    },
    rachunek({ s }) { const k = K(s); return `<p>Nigdy: ${s.q}% · ${s.rek} zł = <b>${Zl(k[0])}</b></p><p>Zawsze: <b>${Zl(k[1])}</b></p><p>Bezbłędnie, czyli tylko do spóźnionych: ${s.q}% · ${s.tel} zł = <b>${Zl(k[2])}</b></p><p>Najlepsza prosta zasada kosztuje ${Zl(lep(s))}. Umawiamy się, że model wchodzi do pracy, jeśli będzie o 30% tańszy:</p><p class="duzy">najwyżej ${Zl(.7 * lep(s))}</p><p>To kreskowana linia.${k[2] >= .7 * lep(s) ? ' <b>Tego nie spełni nawet model bezbłędny.</b> Szkoda pracy.' : ''}</p>`; },
    zadania: [
      { tresc: 'Znajdź sytuację, w której nawet bezbłędny model nie spełni umowy.', podpowiedz: 'Co, jeśli telefon kosztuje prawie tyle co reklamacja?', wniosek: 'Czasem najlepsza decyzja zapada na kartce: nie budujemy modelu.', gotowe: ({ s }) => K(s)[2] >= .7 * lep(s) },
      { tresc: 'Ustaw 40% spóźnień, telefon za 6 zł i reklamację za 30 zł. To nasz problem na resztę strony.', podpowiedz: 'Trzy suwaki po kolei: 40, 6 i 30.', wniosek: 'Próg zaliczenia to 4,20 zł na paczkę. Zapisujemy go teraz, żeby później nie naciągać wyniku.', gotowe: ({ s }) => s.q === 40 && s.tel === 6 && s.rek === 30 }],
  };
})() };

const P2 = { przyklad: (() => {
  const DD = {}, D = s => DD[s.n + s.zr] || (DD[s.n + s.zr] = (() => { const r = N.los(77); let d = paczki(1200, 41); if (s.zr) d = d.filter(q => q[4] < 4); return d.slice(0, s.n).map(q => [...q, r()]); })()), ile = s => { const a = Math.round(s.n * s.nau / 100), w = Math.round(s.n * s.wal / 100); return [a, w, Math.max(0, s.n - a - w)]; };
  return {
    id: 'zbierz-i-podziel', etap: 'plan', nazwa: 'Zbierz i podziel dane', rysunek: 'Mapa zebranych paczek: przystanki i korek', naglowek: 'Trzy kupki',
    pytanie: 'Masz 200 paczek z podpisem „spóźniona” albo „na czas”. Czemu nie dać wszystkich do nauki?', odpowiedz: 'Bo nie zostanie nic, na czym można uczciwie sprawdzić sieć. Potrzebne są dwie osobne kupki: jedna do podejmowania decyzji w trakcie, druga do jednego sprawdzianu na końcu.',
    stan: { n: 200, nau: 90, wal: 0, zr: 0 }, suwaki: [['n', 'ile paczek zebrałeś', 20, 400, 20], ['nau', 'nauka, %', 10, 90, 5], ['wal', 'walidacja, %', 0, 50, 5]],
    poZmianie(c, k) { const s = c.s; if (s.nau + s.wal > 100) { if (k === 'nau') s.wal = 100 - s.nau; else s.nau = 100 - s.wal; } },
    przyciski: [{ napis: 'Cały miesiąc', klik: c => { c.s.zr = 0; }, wcisniety: c => !c.s.zr }, { napis: 'Tylko spokojne godziny', klik: c => { c.s.zr = 1; }, wcisniety: c => c.s.zr }],
    obrazy: [['kupki', 'Kto dostaje które paczki', 'Pasek podzielony na naukę, walidację i sprawdzian', 'caly']],
    rysuj({ s, svg, o }) {
      N.mapa(svg, { h: 320, x: [0, 30, 5], y: [0, 10, 2], xl: 'przystanki przed Tobą', yl: 'korek, 0–10', rysuj: q => (s.zr ? `<rect x="${q.X(0)}" y="${q.Y(10)}" width="${q.X(30) - q.X(0)}" height="${q.Y(4) - q.Y(10)}" fill="var(--line)" fill-opacity=".5"/>` + N.napis(q.X(15), q.Y(7), 'stąd nie masz żadnych danych', 'middle', 'font-weight:600') : '') + D(s).map(d => N.znak(d[2], q.X(d[3]), q.Y(d[4]), 4.5)).join('') });
      const k = ile(s), W = N.rozmiar(o.kupki, 92), T = ['nauka', 'walidacja', 'sprawdzian'], kol = ['var(--hot)', 'var(--knee)', 'var(--yes)']; let x = 0;
      o.kupki.innerHTML = k.map((v, i) => { const w = v / s.n * W, t = `<rect x="${x.toFixed(1)}" y="4" width="${Math.max(0, w - 3).toFixed(1)}" height="40" rx="6" fill="${kol[i]}"/>` + (w > 34 ? N.napis(x + w / 2, 30, String(v), 'middle', 'font-weight:600;font-size:15px;fill:var(--inv)') : ''); x += w; return t; }).join('') + T.map((t, i) => N.kropka(8 + i * W / 3, 70, 6, kol[i]) + N.napis(20 + i * W / 3, 75, t)).join('');
    },
    rachunek({ s }) { const k = ile(s), d = D(s); return `<table class="licz"><tr><th>kupka</th><th>paczek</th><th>do czego</th></tr><tr><td>nauka</td><td>${k[0]}</td><td>zmienia wagi</td></tr><tr><td>walidacja</td><td>${k[1]}</td><td>mówi, kiedy przestać</td></tr><tr><td>sprawdzian</td><td>${k[2]}</td><td>jedna ocena na końcu</td></tr></table><p>${k[2] ? `Na sprawdzianie jedna paczka to <b>${N.f(100 / k[2], 1)}%</b> wyniku.${k[2] < 30 ? ' To bardzo gruba miarka.' : ''}` : '<b>Nie masz sprawdzianu.</b> Nikt się nie dowie, czy model działa.'}</p><p>Kółka: na czas. Kwadraty: spóźnione, tu ${N.f(100 * maks(d), 0)}%.</p>${s.zr ? '<p><b>Uwaga:</b> kurierzy zapisywali tylko spokojne godziny. Sieć nigdy nie zobaczy dużego korka, a w pracy go spotka. Żaden podział tego nie naprawi.</p>' : ''}`; },
    zadania: [
      { tresc: 'Podziel 200 paczek tak, żeby na walidację i na sprawdzian trafiło co najmniej po 50, a do nauki co najmniej 80.', podpowiedz: '40% nauka i 30% walidacja.', wniosek: 'Przy małych zbiorach dzieli się właśnie tak hojnie. Przy milionach przykładów na sprawdzian wystarczy 1%.', gotowe: ({ s }) => { const k = ile(s); return s.n === 200 && k[0] >= 80 && k[1] >= 50 && k[2] >= 50; } },
      { tresc: 'Zobacz, co się dzieje, gdy dane pochodzą tylko ze spokojnych godzin.', podpowiedz: 'Drugi przycisk.', wniosek: 'Dane muszą wyglądać jak przyszła praca. To najczęstsza przyczyna porażek i nie widać jej na sprawdzianie, bo on ma tę samą dziurę.', gotowe: ({ s }) => !!s.zr }],
  };
})() };

const P3 = { przyklad: (() => {
  const Q = s => zestaw(s.z), H = s => Q(s).h[Math.round(s.k / CO)];
  return {
    id: 'kiedy-przestac', etap: 'uczy', nazwa: 'Kiedy przestać uczyć?', rysunek: 'Dwie linie błędu: na nauce i na walidacji, w kolejnych krokach', naglowek: 'Co widać w tym kroku',
    pytanie: 'Linia błędu na nauce cały czas spada. Czy to znaczy, że warto uczyć dalej?', odpowiedz: 'Nie. Patrz na drugą linię, z paczek, których sieć nie widziała. Gdy ona przestaje spadać i zaczyna rosnąć, sieć już tylko wkuwa. Najlepszy model to ten z najniższego punktu tej drugiej linii.',
    stan: { k: 0, z: ZIARNO, max: 0, zn: 0 }, suwaki: [['k', 'krok nauki, który oglądasz', 0, KROKI, CO]],
    poZmianie(c) { c.stop(); c.s.max = Math.max(c.s.max, c.s.k); },
    przyciski: [{ napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => { if (!c.biegnie && c.s.k >= KROKI) c.s.k = 0; c.biegnij(() => { c.s.k = Math.min(KROKI, c.s.k + CO); c.s.max = Math.max(c.s.max, c.s.k); return c.s.k < KROKI; }, 90); } }, { napis: 'Wróć do najlepszego kroku', widac: s => s.max >= 300, klik: c => { c.stop(); c.s.k = Q(c.s).b.t; c.s.zn = 1; } }, { napis: 'Inne paczki', klik: c => { c.stop(); c.s.z = c.s.z % 6 + 1; c.s.k = c.s.max = c.s.zn = 0; } }],
    obrazy: [['mapa', 'Co sieć myśli w tym kroku', 'Mapa: tło to odpowiedź sieci, znaki to paczki z nauki', 'caly']],
    rysuj({ s, svg, o }) {
      const q0 = Q(s), h = q0.h.filter(p => p.t <= s.max), g = Math.min(2, Math.max(.8, Math.ceil(Math.max(...h.map(p => Math.max(p.a, p.v))) * 5) / 5)), lin = (q, f, kol) => `<path d="${h.map((p, i) => (i ? 'L' : 'M') + q.X(p.t).toFixed(1) + ' ' + q.Y(f(p)).toFixed(1)).join('')}" fill="none" stroke="${kol}" stroke-width="3.5" stroke-linejoin="round"/>`, b = najl(h), teraz = H(s);
      N.wykres(svg, { h: 300, x: [0, KROKI + 25, 100], y: [0, g, g / 4], xl: 'kroki nauki', yl: 'błąd (średnia kara)', rysuj: q => (s.max >= 300 ? N.linia(q.X(b.t), q.Y(0), q.X(b.t), q.Y(g), 'var(--ink)', 2, N.kreski) + N.napis(q.X(b.t) + 6, q.Y(g) + 14, `tu przestań: krok ${b.t}`, 'start', 'font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:4px') : '') + lin(q, p => p.a, 'var(--hot)') + lin(q, p => p.v, 'var(--knee)') + N.kropka(q.X(s.k), q.Y(teraz.a), 7, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') + N.kropka(q.X(s.k), q.Y(teraz.v), 7, 'var(--knee)', 'stroke="var(--card)" stroke-width="2"') });
      N.mapa(o.mapa, { h: 300, x: [0, 30, 5], y: [0, 10, 2], xl: 'przystanki przed Tobą', yl: 'korek, 0–10', tlo: (x, y) => { const p = N.esy(wynik(teraz.W, [PX(x), KX(y)])); return [p > .5 ? 1 : 0, Math.abs(p - .5) * .8]; }, rysuj: q => q.kontur((x, y) => wynik(teraz.W, [PX(x), KX(y)]), 'var(--ink)', 2.5) + q0.A.map(d => N.znak(d[2], q.X(d[3]), q.Y(d[4]), 4.5)).join('') });
    },
    rachunek({ s }) {
      const t = H(s), b = najl(Q(s).h.filter(p => p.t <= s.max)), dalej = s.k - b.t;
      return `<p>Krok <b>${s.k}</b></p><p><b style="color:var(--hot)">Nauka</b> (80 paczek): ${N.f(t.a, 3)}<br><b style="color:var(--knee)">Walidacja</b> (60 paczek): ${N.f(t.v, 3)}</p><p>${!s.max ? 'Naciśnij Run i patrz, kiedy linie się rozejdą.' : dalej <= 0 && s.max < 300 ? '<b>Jeszcze się uczy:</b> walidacja jest najniższa dotąd.' : dalej > 0 ? `<b>${dalej >= 50 ? 'Wkuwa' : 'Uwaga'}:</b> od ${dalej} kroków walidacja nie pobiła rekordu ${N.f(b.v, 3)}.` : dalej === 0 ? '<b>Najlepszy moment.</b> Te wagi bierzemy.' : '<b>Za wcześnie:</b> sieć nie wyciągnęła jeszcze wszystkiego z danych.'}</p><p>Najniższa walidacja dotąd: krok <b>${b.t}</b>.</p><p>Na mapie zobacz, jak granica z gładkiej robi się poszarpana, bo obchodzi pojedyncze paczki.</p>`;
    },
    zadania: [
      { tresc: 'Puść naukę do końca, a potem wróć do najlepszego kroku.', podpowiedz: 'Run, poczekaj, a potem nowy przycisk „Wróć do najlepszego kroku”.', wniosek: 'Koniec nauki widać dopiero po fakcie. Dlatego program zapisuje wagi po drodze i na końcu bierze najlepsze.', gotowe: ({ s }) => s.zn === 1 && s.k === Q(s).b.t },
      { tresc: 'Znajdź krok, w którym błąd na walidacji jest co najmniej 2 razy większy niż na nauce.', podpowiedz: 'Przesuń suwak daleko w prawo.', wniosek: 'Rozjazd obu linii to znak przeuczenia. Na nauce sieć wygląda wtedy najlepiej, a działa gorzej.', gotowe: ({ s }) => s.k > 0 && H(s).v >= 2 * H(s).a },
      { tresc: 'Zrób to samo na innych paczkach.', podpowiedz: '„Inne paczki”, a potem Run co najmniej do połowy.', wniosek: 'Najlepszy krok wypada za każdym razem gdzie indziej. Nie da się go wpisać na stałe, trzeba patrzeć na walidację.', gotowe: ({ s }) => s.z !== ZIARNO && s.max >= 300 }],
  };
})() };

// przypadki: [nazwa, neurony, paczki do nauki, czy bez korka, część błędnych podpisów, krok zatrzymania (0 = najlepszy), objaw, skąd się to bierze, co zrobić]
const PRZ = [
  ['Zdrowa nauka', 140, 0, 0, 0, 'Obie linie spadły i zatrzymaliśmy się w najniższym punkcie walidacji.', 'Dość paczek, właściwe cechy i koniec we właściwym momencie.', 'Dobierz próg i otwórz sprawdzian.'],
  ['Za krótka nauka', 140, 0, 0, 10, '<b>Niedouczenie.</b> Oba błędy są jeszcze duże i oba dalej by spadały.', 'Przerwaliśmy, zanim wagi doszły na miejsce. Tak samo wygląda za mały krok.', 'Ucz dłużej albo zwiększ krok.'],
  ['Brak ważnej cechy', 140, 1, 0, 0, '<b>Niedouczenie.</b> Błąd jest duży nawet na nauce i nie chce spaść.', 'Sieć nie wie o korku. Dwie paczki z tą samą liczbą przystanków wyglądają dla niej tak samo, a kończą różnie.', 'Zbierz brakującą cechę. Dłuższa nauka nic nie da.'],
  ['Za długa nauka', 140, 0, 0, 600, '<b>Przeuczenie.</b> Nauka prawie bez błędu, a walidacja odbiła w górę.', 'Zasada była już znaleziona. Dalej sieć mogła poprawiać wynik tylko przez wkuwanie pojedynczych paczek.', 'Wróć do wag z najniższej walidacji.'],
  ['Za mało paczek', 20, 0, 0, 600, '<b>Przeuczenie,</b> i to bardzo szybkie. Linie rozchodzą się prawie od początku.', '20 paczek i 151 liczb do ustawienia. Łatwiej je wykuć, niż znaleźć zasadę.', 'Zbierz więcej paczek. Jeśli się nie da, zmniejsz sieć i przestań wcześniej.'],
  ['Błędne podpisy', 140, 0, .2, 600, '<b>Przeuczenie na pomyłkach.</b> Sieć uczy się na pamięć także źle wpisanych paczek.', 'Co piąty kurier zapisał odwrotnie. Tego nie da się przewidzieć, można to tylko zapamiętać.', 'Popraw podpisy w danych i przestań wcześniej.']];
const PD = { przyklad: (() => {
  const M = {}, bieg = i => { const [, n, bez, szum] = PRZ[i], kl = [n, bez, szum].join(); return M[kl] || (M[kl] = (() => {
    const l = N.los(5), D = paczki(240, 3).map(d => [d[0], bez ? 0 : d[1], d[2]]), A = D.slice(0, n).map(d => [d[0], d[1], l() < szum ? 1 - d[2] : d[2]]), V = D.slice(140), m = N.mlp([2, 10, 10, 1], TANH, 8), h = [];
    for (let t = 0; t <= KROKI; t++) { if (t % 10 === 0) h.push({ t, a: m.strata(A), v: m.strata(V) }); if (t < KROKI) m.krok(A, .01, true); } return h; })()); }, stop = i => { const h = bieg(i); return PRZ[i][4] ? h.find(q => q.t === PRZ[i][4]) : najl(h); };
  const G = 1.4;
  return {
    id: 'przypadki', etap: 'uczy', nazwa: 'Niedouczenie i przeuczenie: skąd się biorą', rysunek: 'Dwie linie błędu dla wybranego przypadku', naglowek: 'Rozpoznanie',
    pytanie: 'Nauka się skończyła, a wynik jest słaby. Skąd wiadomo, co poprawić?', odpowiedz: 'Porównaj dwie liczby. Oba błędy duże: niedouczenie. Mały na nauce, a duży na walidacji: przeuczenie. Dopiero potem szukasz przyczyny.',
    stan: { i: 0, wid: 1 }, suwaki: [], przyciski: PRZ.map((q, i) => ({ napis: q[0], klik: c => { c.s.i = i; c.s.wid |= 1 << i; }, wcisniety: c => c.s.i === i })),
    rysuj({ s, svg }) {
      const h = bieg(s.i), t = stop(s.i);
      N.wykres(svg, { h: 300, x: [0, KROKI + 25, 100], y: [0, G, .2], xl: 'kroki nauki', yl: 'błąd (średnia kara)', rysuj: q => {
        const lin = (k, kol) => `<path d="${h.map((p, i) => (i ? 'L' : 'M') + q.X(p.t).toFixed(1) + ' ' + q.Y(Math.min(G, p[k])).toFixed(1)).join('')}" fill="none" stroke="${kol}" stroke-width="3.5" stroke-linejoin="round"/>`, pr = t.t > 300;
        return N.linia(q.X(t.t), q.Y(0), q.X(t.t), q.Y(G), 'var(--ink)', 2, N.kreski) + N.napis(q.X(t.t) + (pr ? -6 : 6), q.Y(G) + 14, `koniec: krok ${t.t}`, pr ? 'end' : 'start', 'font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:4px') + lin('a', 'var(--hot)') + lin('v', 'var(--knee)') + N.kropka(q.X(t.t), q.Y(t.a), 7, 'var(--hot)', 'stroke="var(--card)" stroke-width="2"') + N.kropka(q.X(t.t), q.Y(Math.min(G, t.v)), 7, 'var(--knee)', 'stroke="var(--card)" stroke-width="2"'); } });
    },
    rachunek({ s }) { const t = stop(s.i), q = PRZ[s.i]; return `<p><b style="color:var(--hot)">Nauka</b> (${q[1]} paczek): ${N.f(t.a)}<br><b style="color:var(--knee)">Walidacja</b> (100 paczek): ${N.f(t.v)}</p><p>${q[5]}</p><p><b>Skąd się bierze:</b> ${q[6]}</p><p><b>Co zrobić:</b> ${q[7]}</p>`; },
    zadania: [
      { tresc: 'Obejrzyj oba przypadki niedouczenia.', podpowiedz: 'Za krótka nauka i brak ważnej cechy.', wniosek: 'Objaw jest podobny, a przyczyny różne. Przy pierwszym pomaga dłuższa nauka, przy drugim nie.', gotowe: ({ s }) => (s.wid & 6) === 6 },
      { tresc: 'Obejrzyj trzy przypadki przeuczenia i porównaj, jak szybko rozchodzą się linie.', podpowiedz: 'Za długa nauka, za mało paczek i błędne podpisy.', wniosek: 'Za każdym razem przyczyna jest ta sama: siła sieci idzie w pamięć, bo w danych nie ma już zasady do znalezienia.', gotowe: ({ s }) => (s.wid & 56) === 56 }],
  };
})() };

const P4 = { przyklad: (() => {
  const Q = () => zestaw(ZIARNO), KW = {}, kos = p => KW[p] ?? (KW[p] = tabela(Q().b.W, Q().V, p).koszt);
  return {
    id: 'sprawdzian-i-decyzja', etap: 'sprawdzian', nazwa: 'Próg, sprawdzian i decyzja', rysunek: 'Koszt na paczkę w zależności od progu pewności', naglowek: 'Pomyłki i pieniądze',
    pytanie: 'Sieć mówi: „35% szans na spóźnienie”. Dzwonić do klienta czy nie?', odpowiedz: 'To zależy od pieniędzy, a nie od sieci. Reklamacja jest 5 razy droższa od telefonu, więc opłaca się dzwonić już przy małej pewności. Próg wybierasz Ty.',
    stan: { prog: 80, otw: 0 }, suwaki: [['prog', 'dzwoń, gdy pewność spóźnienia to co najmniej, %', 0, 100, 5, s => !s.otw]],
    przyciski: [{ napis: 'Otwórz sprawdzian (tylko raz)', widac: s => !s.otw, klik: c => { c.s.otw = 1; } }],
    rysuj({ s, svg }) {
      const T = Array.from({ length: 21 }, (_, i) => i * 5), prosta = [maks(Q().V) * REK, TEL], t = s.otw ? tabela(Q().b.W, Q().S, s.prog).koszt : 0;
      N.wykres(svg, { h: 300, x: [0, 100, 20], y: [0, 12, 2], xl: 'próg, %', yl: 'koszt na paczkę, zł', rysuj: q => N.linia(q.X(0), q.Y(CEL), q.X(100), q.Y(CEL), 'var(--ink)', 2, N.kreski) + N.napis(q.X(14), q.Y(CEL) - 8, 'umowa: 4,20 zł', 'start', 'font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:4px') + `<path d="${T.map((p, i) => (i ? 'L' : 'M') + q.X(p).toFixed(1) + ' ' + q.Y(kos(p)).toFixed(1)).join('')}" fill="none" stroke="var(--knee)" stroke-width="3.5" stroke-linejoin="round"/>` + N.kropka(q.X(s.prog), q.Y(kos(s.prog)), 9, 'var(--knee)', 'stroke="var(--card)" stroke-width="2"') + (s.otw ? N.znak(3, q.X(s.prog), q.Y(t), 10, 'var(--yes)', 'stroke="var(--card)" stroke-width="2"') + N.napis(q.X(s.prog) + (s.prog > 60 ? -16 : 16), q.Y(t) + 5, 'sprawdzian', s.prog > 60 ? 'end' : 'start', 'font-weight:600;paint-order:stroke;stroke:var(--card);stroke-width:4px') : '') });
    },
    rachunek({ s }) {
      const v = tabela(Q().b.W, Q().V, s.prog); if (!s.otw) return `<p>Na 60 paczkach z <b>walidacji</b>, przy progu ${s.prog}%:</p>${tabHtml(v)}<p class="f">(${v.tt + v.ft} · ${TEL} + ${v.fn} · ${REK}) : 60 = ${Zl(v.koszt)}</p><p>Próg dobierasz tutaj. Gdy będzie gotowy, otwórz sprawdzian. Potem próg jest zamknięty.</p>`;
      const t = tabela(Q().b.W, Q().S, s.prog), ok = t.koszt <= CEL; return `<p>60 paczek ze <b>sprawdzianu</b>, których nikt wcześniej nie ruszał, próg ${s.prog}%:</p>${tabHtml(t)}<p class="f">koszt: ${Zl(t.koszt)}, a na walidacji było ${Zl(v.koszt)}</p><p class="duzy">${ok ? 'Model idzie do pracy' : 'Model nie przechodzi'}</p><p>${ok ? 'Spełnia umowę z pierwszego przykładu. Przy 60 paczkach to jednak nadal szacunek, więc pierwsze tygodnie warto pilnować.' : 'Nie wolno teraz poprawić progu i sprawdzić jeszcze raz na tych samych paczkach. Wracasz do wcześniejszego etapu i zbierasz nowe dane na sprawdzian. Tutaj możesz oszukać przyciskiem „Od nowa”, w pracy nie.'}</p>`;
    },
    zadania: [
      { tresc: 'Zanim otworzysz sprawdzian, zejdź na walidacji poniżej 4,20 zł.', podpowiedz: 'Przeoczenie boli bardziej niż fałszywy alarm, więc obniż próg.', wniosek: 'Ta sama sieć przy innym progu daje inny koszt. Na kartce wychodzi 6 : 30 = 20%: od tej pewności telefon jest tańszy niż ryzyko reklamacji. Próg to decyzja człowieka.', gotowe: ({ s }) => !s.otw && kos(s.prog) <= CEL },
      { tresc: 'Otwórz sprawdzian z progiem, który na walidacji spełniał umowę, i przeczytaj decyzję.', podpowiedz: 'Przycisk pod suwakiem.', wniosek: 'Wynik ze sprawdzianu zwykle trochę różni się od walidacji, bo próg i moment zatrzymania dobierałeś właśnie pod walidację.', gotowe: ({ s }) => !!s.otw && kos(s.prog) <= CEL }],
  };
})() };

const P5 = { przyklad: (() => {
  const zm = m => m < 6 ? 0 : Math.min(1, (m - 5) / 3), M = {}, mies = m => M[m] || (M[m] = paczki(300, 500 + m, zm(m))), PROG = 20;
  const NW = {}, nowy = m => NW[m] || (NW[m] = (() => { const D = mies(m); return najl(ucz(D.slice(0, 200), D.slice(200), 11, 300)).W; })());
  const KK = {}, koszt = (m, od) => KK[m + '/' + od] ?? (KK[m + '/' + od] = tabela(od && m > od ? nowy(od) : zestaw(ZIARNO).b.W, mies(m), PROG).koszt);
  return {
    id: 'model-w-pracy', etap: 'praca', nazwa: 'Model w pracy i remont mostu', rysunek: 'Koszt na paczkę w kolejnych miesiącach pracy', naglowek: 'Kontrola miesiąca',
    pytanie: 'Wagi stoją, nikt niczego nie zmienił. Czy model może się zepsuć?', odpowiedz: 'Model nie, ale świat tak. W czerwcu zaczyna się remont mostu i te same liczby na wejściu znaczą już co innego: przed mostem stoją wszyscy, także ci z małą liczbą przystanków. Dlatego działający model trzeba dalej mierzyć.',
    stan: { m: 1, od: 0 }, suwaki: [['m', 'miesiąc pracy', 1, 12, 1]],
    poZmianie(c) { if (c.s.od && c.s.m < c.s.od) c.s.od = 0; },
    przyciski: [{ napis: 'Następny miesiąc', klik: c => { c.s.m = Math.min(12, c.s.m + 1); } }, { napis: 'Zbierz nowe dane i naucz od nowa', widac: s => !s.od, klik: c => { c.s.od = c.s.m; } }],
    rysuj({ s, svg }) {
      const L = Array.from({ length: s.m }, (_, i) => i + 1), g = 12;
      N.wykres(svg, { h: 290, x: [0, 12, 2], y: [0, g, 2], xl: 'miesiąc', yl: 'koszt na paczkę, zł', rysuj: q => (s.m >= 6 ? `<rect x="${q.X(5.5).toFixed(1)}" y="${q.Y(g).toFixed(1)}" width="${(q.X(12) - q.X(5.5)).toFixed(1)}" height="${(q.Y(0) - q.Y(g)).toFixed(1)}" fill="var(--neg)" fill-opacity=".1"/>` + N.napis(q.X(5.7), q.Y(g) + 15, 'remont mostu', 'start', 'fill:var(--neg);font-weight:600') : '') + N.linia(q.X(0), q.Y(CEL), q.X(12), q.Y(CEL), 'var(--ink)', 2, N.kreski) + `<path d="${L.map((m, i) => (i ? 'L' : 'M') + q.X(m).toFixed(1) + ' ' + q.Y(koszt(m, s.od)).toFixed(1)).join('')}" fill="none" stroke="var(--hot)" stroke-width="3"/>` + L.map(m => N.kropka(q.X(m), q.Y(koszt(m, s.od)), m === s.m ? 8 : 5, koszt(m, s.od) > CEL ? 'var(--neg)' : 'var(--yes)')).join('') + (s.od ? N.linia(q.X(s.od + .5), q.Y(0), q.X(s.od + .5), q.Y(g), 'var(--knee)', 2, N.kreski) + N.napis(q.X(s.od + .5) + (s.od > 8 ? -6 : 6), q.Y(g) + 32, 'nowe wagi', s.od > 8 ? 'end' : 'start', 'fill:var(--knee);font-weight:600') : '') });
    },
    rachunek({ s }) { const k = koszt(s.m, s.od), t = tabela(s.od && s.m > s.od ? nowy(s.od) : zestaw(ZIARNO).b.W, mies(s.m), PROG); return `<p>Miesiąc ${s.m}, 300 paczek, próg ${PROG}%.</p>${tabHtml(t)}<p class="f">koszt: ${Zl(k)} na paczkę, umowa: ${Zl(CEL)}</p><p class="duzy">${k <= CEL ? 'W porządku' : 'Alarm'}</p><p>${s.od && s.m === s.od ? 'Nowe wagi z paczek z tego miesiąca zaczną działać od następnego.' : k > CEL ? s.od ? 'Świat zmienił się także po nowej nauce albo dane były zebrane za wcześnie.' : 'Pora wrócić do zbierania danych.' : 'Nic nie rób. Mierz dalej.'}</p><p>Skąd znamy prawdę? Dzień później wiadomo, czy paczka się spóźniła. Nie każdy model ma tak dobrze.</p>`; },
    zadania: [
      { tresc: 'Idź miesiąc po miesiącu, aż zobaczysz alarm.', podpowiedz: '„Następny miesiąc”.', wniosek: 'Nikt nie dotknął wag. Zmieniły się dane, które do nich wpadają. Fachowo to dryf danych.', gotowe: ({ s }) => !s.od && koszt(s.m, 0) > CEL },
      { tresc: 'W trakcie remontu naucz sieć od nowa tak, żeby w 12. miesiącu znów spełniała umowę.', podpowiedz: 'Remont rozkręca się przez trzy miesiące. Poczekaj do ósmego, wtedy zbierz dane.', wniosek: 'Koło się zamknęło: praca prowadzi z powrotem do danych i nauki.', gotowe: ({ s }) => s.od >= 6 && s.m === 12 && koszt(12, s.od) <= CEL }],
  };
})() };

Ksiazka.rozdzial('nowe-dane', {
  wstep: 'Po co w ogóle uczyć sieć i skąd wiadomo, że wolno jej użyć? Jeden problem od pierwszego pytania, przez dane, budowę, naukę i jej koniec, do decyzji i codziennej pracy.',
  tresc: [
    `<h2>Po co to wszystko</h2>
<p>Nikt nie potrzebuje sieci, która dobrze odpowiada na stare przykłady. Odpowiedzi na nie już masz. Sieć jest potrzebna do przypadków, <b>których jeszcze nie było</b>: do jutrzejszej paczki, nowego klienta, następnego zdjęcia.</p>
<p>Z tego jednego zdania wynika cała reszta rozdziału. Skoro chodzi o nowe przypadki, trzeba mieć dane podobne do przyszłych. Trzeba część z nich schować, żeby udawały przyszłość. Trzeba przestać uczyć, gdy sieć zaczyna wkuwać. I trzeba sprawdzić, czy wynik jest wart użycia.</p>
<h2>Cała droga w jednej tabeli</h2>
<p>W innych rozdziałach dane były gotowe, a nauka kończyła się sama, bo w programie wpisano limit kroków. W prawdziwym projekcie musisz o tym zdecydować. Oto cała droga:</p>
<table><tr><th>etap</th><th>pytanie</th><th>co robią wagi</th></tr>
<tr><td><b>1. Problem</b></td><td>Co przewiduję i kiedy wynik będzie dość dobry?</td><td>jeszcze ich nie ma</td></tr>
<tr><td><b>2. Dane</b></td><td>Skąd wezmę przykłady z odpowiedziami?</td><td>jeszcze ich nie ma</td></tr>
<tr><td><b>3. Podział</b></td><td>Które przykłady odkładam?</td><td>jeszcze ich nie ma</td></tr>
<tr><td><b>4. Budowa sieci</b></td><td>Ile wejść, neuronów i warstw? Jaki błąd?</td><td>losowe</td></tr>
<tr><td><b>5. Nauka</b></td><td>Czy błąd spada?</td><td><b>zmieniają się</b></td></tr>
<tr><td><b>6. Koniec nauki</b></td><td>Czy na nieznanych danych jest jeszcze lepiej?</td><td>wybieramy najlepszy zapis</td></tr>
<tr><td><b>7. Sprawdzian</b></td><td>Jak wypada na danych, których nikt nie ruszał?</td><td>stoją</td></tr>
<tr><td><b>8. Decyzja</b></td><td>Czy spełnia umowę z etapu 1?</td><td>stoją</td></tr>
<tr><td><b>9. Praca</b></td><td>Czy nadal działa?</td><td>stoją</td></tr></table>
<p>Ta droga nie prowadzi tylko w dół. Z każdego etapu możesz wrócić do wcześniejszego, a z dziewiątego wraca się prawie zawsze.</p>
<h2>1. Problem: spóźnione paczki</h2>
<p>Prowadzisz firmę kurierską. Część paczek się spóźnia, a zaskoczony klient składa reklamację, która kosztuje Cię 30 zł. Gdy zadzwonisz wcześniej i uprzedzisz, klient się nie gniewa, ale telefon kosztuje 6 zł.</p>
<p>„Chcę sieć neuronową do paczek” to jeszcze nie problem. Problem ma cztery części:</p>
<ul><li><b>Co przewiduję?</b> Czy ta paczka się spóźni: tak albo nie.</li><li><b>Z czego?</b> Z tego, co wiem rano: ile przystanków jest przed nią i jaki jest korek.</li><li><b>Co zrobię z odpowiedzią?</b> Zadzwonię albo nie.</li><li><b>Kiedy będzie dość dobrze?</b> To trzeba policzyć teraz, zanim zobaczysz jakikolwiek wynik.</li></ul>`,
    P1,
    `<h2>2 i 3. Dane i ich podział</h2>
<p>Przez miesiąc kurierzy zapisują trzy rzeczy: liczbę przystanków, korek i to, czy paczka się spóźniła. Ta trzecia to <b>podpis</b>, czyli prawidłowa odpowiedź.</p>
<p>Potem dane dzielisz na <b>trzy</b> kupki, a nie na dwie, jak w <a href="#przyklad-trzy-etapy">taksówce</a>:</p>
<ul><li><b>Nauka:</b> na niej zmieniają się wagi. To zeszyt ćwiczeń.</li><li><b>Walidacja:</b> na niej sprawdzasz się w trakcie i podejmujesz decyzje. To próbna klasówka.</li><li><b>Sprawdzian:</b> używasz go raz, na samym końcu. To prawdziwy egzamin.</li></ul>`,
    P2,
    `<h2>4. Budowa sieci</h2>
<p>Dwie cechy, więc <b>dwa wejścia</b>. Odpowiedź tak albo nie, więc <b>jeden neuron wyniku</b> z <a href="#rozdzial-procenty">krzywą S</a>. Błąd to <a href="#rozdzial-procenty">kara za pewność</a>, jak przy każdym pytaniu tak albo nie. Pośrodku dwie <a href="#rozdzial-warstwy">warstwy</a> po 10 neuronów. Razem daje to 30 + 110 + 11 = 151 liczb do ustawienia.</p>
<p>To więcej niż 80 paczek do nauki. Taka sieć ma dość miejsca, żeby wykuć je na pamięć. Zostawiamy ją celowo dużą, żeby było widać, co wtedy robić.</p>
<p>Zbyt mała sieć ma odwrotny kłopot: nie zmieści zasady, choćbyś uczył ją rok. Widziałeś to przy <a href="#przyklad-schody">świetle na schodach</a>, gdzie jeden neuron nie wystarczał.</p>
<p>Przed nauką obie cechy przeliczamy na podobną skalę, około od −2 do 2. Inaczej przystanki (do 30) zagłuszyłyby korek (do 10).</p>
<h2>5 i 6. Nauka, walidacja i koniec nauki</h2>
<p>Sieć sama nie wie, że skończyła. Co kilka kroków zatrzymujemy się więc na chwilę i liczymy błąd dwa razy: na paczkach z nauki i na paczkach z walidacji. Paczki z walidacji <b>nie zmieniają wag</b>, tylko pokazują, jak sieć radzi sobie z nieznanym.</p>`,
    P3,
    `<p>W programie zapisuje się to jako prostą zasadę, po angielsku <b>early stopping</b>:</p>
<ol><li>Gdy walidacja pobije rekord, zapisz wagi.</li><li>Gdy przez ustaloną liczbę kroków rekordu nie ma, przerwij naukę.</li><li>Weź zapisane wagi, a nie ostatnie.</li></ol>
<pre>double rekord = Double.MAX_VALUE;
double[] najlepsze = wagi.clone();
int bezPoprawy = 0;

while (bezPoprawy &lt; 100) {             // cierpliwość: 100 kroków
    krokNauki(wagi, nauka);            // tylko tu zmieniają się wagi
    double blad = blad(wagi, walidacja);
    if (blad &lt; rekord) {
        rekord = blad;
        najlepsze = wagi.clone();
        bezPoprawy = 0;
    } else {
        bezPoprawy++;
    }
}
// od tej linii nauka jest skończona
double wynik = blad(najlepsze, sprawdzian);  // raz</pre>
<p>To jest właśnie granica, której nie widać na zwykłych rysunkach sieci. <b>Przed nią</b> program woła <code>krokNauki</code>. <b>Po niej</b> już tylko podstawia liczby do gotowych wag.</p>
<h2>Gdy nauka się nie udała</h2>
<p>Są dwa rodzaje porażki. <b>Niedouczenie</b>: sieć nie znalazła zasady. <b>Przeuczenie</b>: zamiast zasady zapamiętała przykłady. Każde ma kilka możliwych przyczyn i każda przyczyna ma inne lekarstwo.</p>`,
    PD,
    `<h2>7 i 8. Sprawdzian i decyzja</h2>
<p>Masz sieć z najlepszego kroku. Podaje pewność w procentach, a Ty musisz zadzwonić albo nie. Potrzebny jest <b>próg</b>. Dobierasz go na walidacji, bo to jeszcze jedna decyzja. Dopiero z gotową siecią i gotowym progiem otwierasz sprawdzian.</p>`,
    P4,
    `<h2>9. Praca</h2>
<p>Model dostaje przystanki i korek dla nowej paczki, a oddaje „dzwoń” albo „nie dzwoń”. Wagi się nie zmieniają. Zmienia się za to świat.</p>`,
    P5,
    `<h2>Dokąd wrócić, gdy nie wyszło</h2>
<table><tr><th>co widzisz</th><th>co to znaczy</th><th>dokąd wracasz</th></tr>
<tr><td>błąd duży i na nauce, i na walidacji</td><td>sieć za słaba albo cechy nic nie mówią</td><td>4. budowa albo 2. dane: dodaj cechę</td></tr>
<tr><td>na nauce mały, na walidacji duży</td><td>sieć wkuła na pamięć</td><td>6. przestań wcześniej, 4. zmniejsz sieć albo 2. zbierz więcej danych</td></tr>
<tr><td>na walidacji dobrze, na sprawdzianie źle</td><td>dopasowałeś się do walidacji albo kupki są za małe</td><td>2. więcej danych i nowy sprawdzian</td></tr>
<tr><td>na sprawdzianie dobrze, w pracy źle</td><td>praca wygląda inaczej niż dane albo świat się zmienił</td><td>2. dane</td></tr>
<tr><td>wszystko dobrze, a nikt nie korzysta</td><td>rozwiązałeś nie ten problem</td><td>1. problem</td></tr></table>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Błąd na nauce spadł prawie do zera, więc model jest gotowy”. O gotowości nie mówi błąd na nauce. Mówi o niej wynik na danych odłożonych, porównany z umową z pierwszego etapu.</p></div>
<p class="zrodlo">Firma, paczki i ceny są wymyślone, a dane losuje program. Sieci uczą się naprawdę, w Twojej przeglądarce.</p>`],
  zabierasz: '<p><b>Nauka kończy się wtedy, gdy walidacja przestaje się poprawiać.</b> Bierzesz wagi z najlepszego kroku, raz robisz sprawdzian i porównujesz wynik z umową, którą zapisałeś na początku.</p><p>Sieć o niczym z tego nie decyduje. Problem, dane, moment końca, próg i zgodę na pracę ustala człowiek.</p>',
  pojecia: [['Walidacja', 'Odłożone dane, na których w trakcie pracy sprawdzasz, kiedy przestać i który wariant jest lepszy. Nie zmieniają wag.', 'validation set'], ['Sprawdzian (zbiór testowy)', 'Dane użyte raz, na końcu, do uczciwej oceny.', 'test set'], ['Przeuczenie', 'Mały błąd na nauce, duży na nowych danych.', 'overfitting'], ['Niedouczenie', 'Duży błąd nawet na nauce.', 'underfitting'], ['Wczesne zatrzymanie', 'Koniec nauki, gdy walidacja przestaje się poprawiać, i powrót do najlepszych wag.', 'early stopping'], ['Próg', 'Pewność, od której zaczynasz działać. Wybiera go człowiek, licząc koszt pomyłek.', 'threshold'], ['Dryf danych', 'Świat zmienia się po nauce i model o stałych wagach zaczyna się mylić.', 'data drift']],
  wzory: [['Najlepszy krok', 't* = krok, w którym błąd na walidacji jest najmniejszy'], ['Koszt na paczkę', '(telefony · 6 zł + przeoczenia · 30 zł) : liczba paczek'], ['Opłacalny próg', 'koszt działania : koszt przeoczenia = 6 : 30 = 20%']],
});
Ksiazka.matematyka('nowe-dane', `
<h3>Skąd próg 20%</h3>
<p>Niech p to pewność spóźnienia. Telefon kosztuje zawsze 6 zł. Brak telefonu kosztuje średnio p · 30 zł. Telefon się opłaca, gdy 6 &lt; p · 30, czyli gdy <b>p &gt; 6 : 30 = 0,2</b>.</p>
<h3>Dwa błędy z tego samego wzoru</h3>
<p>Na nauce i na walidacji liczysz dokładnie tę samą średnią karę, −ln p dla spóźnionych i −ln(1 − p) dla paczek na czas. Różnica jest jedna: nachylenia liczysz tylko z nauki.</p>
<h3>Ile wart jest sprawdzian z 60 paczek</h3>
<p>Dla odsetka trafień q typowy rozrzut to √(q · (1 − q) : n). Przy q = 0,85 i n = 60 wychodzi √(0,1275 : 60) ≈ 0,046. Wynik 85% znaczy więc mniej więcej „od 76% do 94%”. Cztery razy więcej paczek zwęża ten przedział dwa razy.</p>`);
}

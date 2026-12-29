{
// 13.1 bary: prawdziwa średnia ocen, której uczący się nie zna
const BARY = ['Pod Lipą', 'U Zosi', 'Za rogiem'], PRAWDA = [6, 4, 8];
const dzien = s => { const r = N.los(2 * 10007 + s.h.length * 31), u = r(), los = Math.floor(r() * 3), probuje = u < s.eps / 100, k = probuje ? los : s.e.indexOf(Math.max(...s.e)), o = Math.round((PRAWDA[k] + r() * 4 - 2) * 10) / 10; s.stare = s.e[k]; s.e[k] += .2 * (o - s.e[k]); s.h.push([k, o, probuje ? 1 : 0]); };
const sr = h => h.length ? h.reduce((a, q) => a + q[1], 0) / h.length : 0, ile = (s, k) => s.h.filter(q => q[0] === k).length;
// 13.2 zdania: odpowiedzią jest następne słowo
const ZDANIA = ['kot śpi na kanapie', 'pies śpi na dywanie', 'kot pije mleko', 'kot śpi na kanapie', 'pies goni kota', 'kot śpi na fotelu', 'pies śpi na dywanie', 'kot goni mysz', 'pies pije wodę', 'kot śpi na kanapie'].map(z => z.split(' ')), SLOWA = ['kot', 'pies', 'śpi', 'na', 'pije', 'goni'];
const nastepne = s => { const m = {}; ZDANIA.slice(0, s.ile).forEach(z => z.forEach((w, i) => { if (w === s.w && z[i + 1]) m[z[i + 1]] = (m[z[i + 1]] || 0) + 1; })); const r = Object.values(m).reduce((a, b) => a + b, 0); return Object.entries(m).sort((a, b) => b[1] - a[1]).map(q => [q[0], q[1], q[1] / r]); };
// 13.3
const RODZ = ['Z podpisami', 'Bez podpisów', 'Dane podpisują się same', 'Z nagrodami'];
const KARTY = [
  ['list', 'Filtr poczty uczy się na wiadomościach, które ludzie oznaczyli jako spam albo nie spam.', 0, 'Każdy przykład ma odpowiedź dopisaną przez człowieka.'],
  ['osoba', 'Sklep dzieli klientów na podobne grupy. Nikt nie wie z góry, jakie to grupy.', 1, 'Nie ma odpowiedzi do porównania, są tylko odległości między klientami.'],
  ['ksiazka', 'Model czyta miliony stron i przy każdym słowie zgaduje następne.', 2, 'Odpowiedź jest w samym tekście: to po prostu kolejne słowo. Człowiek niczego nie podpisuje.'],
  ['puchar', 'Program gra w szachy sam ze sobą i po partii dowiaduje się tylko, kto wygrał.', 3, 'Nikt nie mówi, który ruch był dobry. Jest tylko wynik na końcu.'],
  ['kalendarz', 'Model przewiduje cenę mieszkania na podstawie zakończonych transakcji.', 0, 'Cena z transakcji to gotowa odpowiedź, tak jak kwota na paragonie.'],
  ['wiatr', 'Robot sprzątający dostaje punkty za czystą podłogę i traci je za uderzenie w mebel.', 3, 'Punkty to nagroda. Jak ją zdobyć, robot odkrywa próbami.'],
  ['okulary', 'Sieć dostaje zdjęcia z zasłoniętym kawałkiem i ma go odtworzyć.', 2, 'Zasłonięty kawałek jest odpowiedzią, a mamy go za darmo.'],
  ['waga', 'Bank szuka nietypowych przelewów, nie mając listy oszustw.', 1, 'Szuka się tego, co leży daleko od skupisk.']];
const dobre = s => KARTY.filter((k, i) => s.odp[i] === k[2]).length;
const lam = (t, n) => { const w = ['']; t.split(' ').forEach(x => { if ((w[w.length - 1] + ' ' + x).length > n) w.push(x); else w[w.length - 1] = (w[w.length - 1] + ' ' + x).trim(); }); return w; };
Ksiazka.rozdzial('rodzaje', {
  wstep: 'Krok nauki jest zawsze podobny: stara waga i mała poprawka. Różni się co innego: skąd model wie, że się pomylił.',
  tresc: [
    `<p>W większości tej książki ktoś podawał prawidłowe odpowiedzi: kwotę na paragonie, gatunek pingwina. W poprzednim rozdziale odpowiedzi nie było wcale. To nie jedyne możliwości:</p>
<table><tr><th>rodzaj</th><th>skąd poprawka</th><th>w tej książce</th></tr><tr><td><b>z podpisami</b><br>(z nadzorem)</td><td>człowiek podał odpowiedź</td><td><a href="#przyklad-kulka">taksówka</a>, <a href="#przyklad-trzy-gatunki">gatunki pingwinów</a></td></tr><tr><td><b>bez podpisów</b><br>(bez nadzoru)</td><td>odległości między danymi</td><td><a href="#przyklad-bez-podpisow">grupowanie</a></td></tr><tr><td><b>dane podpisują się same</b><br>(samonadzorowane)</td><td>zakryty kawałek tych samych danych</td><td>przykład 2 poniżej</td></tr><tr><td><b>z nagrodami</b><br>(ze wzmocnieniem)</td><td>punkty za skutek działania</td><td>przykład 1 poniżej</td></tr></table>
<h2>Uczenie z nagrodami</h2>
<p>Przeprowadziłeś się i masz trzy bary w okolicy. Nikt nie powie Ci, który jest najlepszy. Możesz tylko pójść, zjeść i wystawić ocenę. Ta ocena to <b>nagroda</b>.</p>
<p>Dla każdego baru trzymasz w głowie przewidywaną ocenę i po każdym obiedzie ją poprawiasz:</p>
<p class="wzor">nowa ocena = stara ocena + 0,2 · (nagroda − stara ocena)</p>
<p>W nawiasie siedzi znajoma różnica między prawdą a przewidywaniem, a 0,2 to tempo. Nowy jest za to kłopot: <b>o barze, do którego nie pójdziesz, niczego się nie dowiesz</b>.</p>`,
    { przyklad: {
      id: 'bary', etap: 'uczy', nazwa: 'Trzy bary: próbować czy zostać?', rysunek: 'Trzy słupki z przewidywaną oceną każdego baru',
      pytanie: 'Zawsze idziesz tam, gdzie spodziewasz się najlepszego obiadu. Czy tak trafisz w końcu na najlepszy bar?',
      odpowiedz: 'Niekoniecznie. Jeśli pierwszy bar jest niezły, zostaniesz w nim na zawsze i nie dowiesz się, że lepszy jest za rogiem. Trzeba czasem spróbować w ciemno, ale nie codziennie.',
      stan: { eps: 0, e: [5, 5, 5], h: [], stare: 5, znane: 0 },
      suwaki: [['eps', 'jak często próbujesz w ciemno, % dni', 0, 100, 5]],
      poZmianie(c) { c.stop(); Object.assign(c.s, { e: [5, 5, 5], h: [], stare: 5 }); },
      przyciski: [{ napis: 'Jeden dzień', klik: c => { if (c.s.h.length < 200) dzien(c.s); } }, { napis: c => c.biegnie ? 'Pauza' : 'Run', klik: c => { if (c.s.h.length >= 200) Object.assign(c.s, { e: [5, 5, 5], h: [], stare: 5 }); c.biegnij(() => { dzien(c.s); return c.s.h.length < 200; }, 40); } }, { napis: c => c.s.znane ? 'Ukryj prawdę' : 'Odsłoń prawdę', klik: c => { c.s.znane ^= 1; }, wcisniety: c => c.s.znane }],
      obrazy: [['dni', 'Gdzie jadłeś, dzień po dniu', 'Pasek z odwiedzonymi barami, dzień po dniu, po 25 w rzędzie', 'caly']],
      rysuj({ s, svg, o }) {
        const W = N.rozmiar(svg, 260), b = W / 3, Y = v => 200 - v * 17, ost = s.h.length ? s.h[s.h.length - 1][0] : -1;
        svg.innerHTML = N.linia(0, 200, W, 200, 'var(--soft)', 1) + BARY.map((t, k) => { const x = k * b + b * .18, w = b * .64; return `<rect x="${x.toFixed(1)}" y="${Y(s.e[k]).toFixed(1)}" width="${w.toFixed(1)}" height="${(200 - Y(s.e[k])).toFixed(1)}" rx="6" fill="${N.KOL[k]}" fill-opacity="${ost === k ? 1 : .6}"/>` + N.napis(x + w / 2, Y(s.e[k]) + 20, N.f(s.e[k], 1), 'middle', 'font-weight:600;font-size:15px;fill:light-dark(#fff,#06222e)') + (s.znane ? N.linia(x - 8, Y(PRAWDA[k]), x + w + 8, Y(PRAWDA[k]), 'var(--ink)', 3, 'stroke-dasharray="6 4"') : '') + N.napis(x + w / 2, 220, t, 'middle', 'font-weight:600') + N.napis(x + w / 2, 240, 'obiady: ' + ile(s, k), 'middle', 'fill:var(--soft)'); }).join('');
        const n = 25, w = N.rozmiar(o.dni, 8 * 22 + 4), k = w / n;
        o.dni.innerHTML = s.h.length ? s.h.map((q, i) => N.znak(q[0], (i % n + .5) * k, Math.floor(i / n) * 22 + 12, Math.min(6, k * .42), N.KOL[q[0]], q[2] ? 'stroke="var(--ink)" stroke-width="1.8"' : '')).join('') : N.napis(0, 24, 'Naciśnij Run albo idź dzień po dniu.', 'start', 'fill:var(--soft);font-size:15px');
      },
      rachunek({ s }) {
        const n = s.h.length, q = s.h[n - 1]; if (!n) return '<p>Na początku spodziewasz się po każdym barze oceny 5. Przy remisie wybierasz pierwszy z lewej.</p><p>Słupek to Twoje przewidywanie, a nie prawda.</p>';
        return `<p>Dzień ${n}: <b>${BARY[q[0]]}</b>${q[2] ? ', próba w ciemno' : ', bo zapowiadał się najlepiej'}. Ocena ${N.f(q[1], 1)}.</p><p class="f">${N.f(s.stare, 1)} + 0,2 · (${N.f(q[1], 1)} − ${N.f(s.stare, 1)}) = ${N.f(s.e[q[0]], 1)}</p><p>Średnia ocena wszystkich obiadów: <b>${N.f(sr(s.h), 1)}</b>. Z ostatnich 50: <b>${N.f(sr(s.h.slice(-50)), 1)}</b>.</p><p>Na pasku dni znak z ciemną obwódką to próba w ciemno. Oceny są wymyślone.</p>`;
      },
      zadania: [
        { tresc: 'Nigdy nie próbuj w ciemno (0%) i zobacz, gdzie skończysz po 100 dniach.', podpowiedz: 'Zostaw suwak na zerze i naciśnij Run. Potem odsłoń prawdę.', wniosek: 'Utknąłeś w średnim barze i nie masz pojęcia, że jest lepszy. Uczenie z podpisami nie ma tego kłopotu.', gotowe: ({ s }) => s.eps === 0 && s.h.length >= 100 },
        { tresc: 'Dobierz częstość prób tak, żeby po co najmniej 150 dniach średnia z ostatnich 50 obiadów przekroczyła 7.', podpowiedz: 'Spróbuj czegoś między 10 a 30%.', wniosek: 'Kilka gorszych obiadów to cena wiedzy. Zwraca się przez całą resztę roku.', gotowe: ({ s }) => s.h.length >= 150 && sr(s.h.slice(-50)) > 7 },
        { tresc: 'Próbuj w ciemno codziennie (100%) przez co najmniej 150 dni.', podpowiedz: 'Suwak do końca i Run.', wniosek: 'Wiesz już wszystko o wszystkich barach i nic z tą wiedzą nie robisz. Średnia wychodzi gorsza.', gotowe: ({ s }) => s.eps === 100 && s.h.length >= 150 }],
    } },
    `<h2>Dane, które podpisują się same</h2>
<p>Podpisywanie danych jest drogie: ktoś musi obejrzeć każdy przykład. Jest jednak sprytny sposób, żeby odpowiedzi dostać za darmo. Weź zdanie, <b>zakryj następne słowo</b> i każ je zgadnąć. Potem odkryj i porównaj.</p>
<p>Ze zdania „kot śpi na kanapie” robią się trzy przykłady z odpowiedziami: kot → śpi, śpi → na, na → kanapie. Każdy tekst na świecie staje się w ten sposób podpisanym zbiorem danych.</p>`,
    { przyklad: {
      id: 'zakryte-slowo', etap: 'uczy', nazwa: 'Zgadnij następne słowo', rysunek: 'Lista zdań z zaznaczonym słowem i słowem, które po nim następuje',
      pytanie: 'Ile razy człowiek musi coś podpisać, żeby komputer nauczył się, co zwykle robi kot?',
      odpowiedz: 'Ani razu. Odpowiedzią na „kot…” jest słowo, które w tekście stoi zaraz za nim. Wystarczy czytać.',
      stan: { ile: 5, w: 'kot' },
      suwaki: [['ile', 'ile zdań komputer przeczytał', 1, 10, 1]],
      przyciski: SLOWA.map(w => ({ napis: w, klik: c => { c.s.w = w; }, wcisniety: c => c.s.w === w })),
      obrazy: [['slupki', 'Co przewiduje dalej', 'Słupki z procentami dla następnego słowa', 'caly']],
      rysuj({ s, svg, o }) {
        N.rozmiar(svg, ZDANIA.length * 27 + 6);
        svg.innerHTML = ZDANIA.map((z, i) => { let x = 28; const y = i * 27 + 19, zn = i < s.ile; return N.napis(18, y, String(i + 1), 'end', 'fill:var(--soft)') + z.map((w, j) => { const a = zn && w === s.w && z[j + 1], b = zn && z[j - 1] === s.w, d = w.length * 8.4 + 10, t = (a || b ? `<rect x="${x - 5}" y="${y - 16}" width="${d}" height="22" rx="6" fill="${a ? 'var(--knee)' : 'var(--hot)'}"/>` : '') + `<text x="${x + d / 2 - 5}" y="${y}" text-anchor="middle" style="font-size:14.5px;${a || b ? 'font-weight:600;fill:light-dark(#fff,#06222e)' : zn ? '' : 'fill:var(--line)'}">${w}</text>`; x += d + 3; return t; }).join(''); }).join('');
        const p = nastepne(s), W = N.rozmiar(o.slupki, 4 * 38 + 6), l = 84;
        o.slupki.innerHTML = p.length ? p.map((q, i) => { const w = q[2] * (W - l - 54); return N.napis(l - 10, i * 38 + 24, q[0], 'end', 'font-size:14.5px') + `<rect x="${l}" y="${i * 38 + 4}" width="${w.toFixed(1)}" height="30" rx="5" fill="var(--hot)"/>` + N.napis(l + w + 8, i * 38 + 24, N.procent(q[2]), 'start', 'font-weight:600;font-size:14.5px'); }).join('') : N.napis(0, 24, `Po słowie „${s.w}” komputer nic jeszcze nie widział.`, 'start', 'fill:var(--soft);font-size:15px');
      },
      rachunek({ s }) { const p = nastepne(s), r = p.reduce((a, q) => a + q[1], 0); return `<p>Po słowie <b>${s.w}</b> w przeczytanych zdaniach:</p>${p.length ? `<table class="licz"><tr><th>następne</th><th>ile razy</th><th>szansa</th></tr>${p.map(q => `<tr><td>${q[0]}</td><td>${q[1]}</td><td>${q[1]} : ${r} = ${N.f(100 * q[2], 0)}%</td></tr>`).join('')}</table>` : '<p>Brak przykładów, więc brak przewidywania.</p>'}<p>To uproszczenie: tutaj po prostu liczymy. Sieć ucząca się na tych samych parach doszłaby do podobnych procentów krokami nauki, a do tego patrzyłaby na więcej niż jedno słowo wstecz.</p>`; },
      zadania: [
        { tresc: 'Znajdź słowo, którego dalszego ciągu komputer jest pewien na 100%, choć widział tylko jeden przykład.', podpowiedz: 'Cofnij suwak do kilku zdań i sprawdzaj kolejne słowa.', wniosek: '100% z jednego przykładu to nie wiedza, tylko brak danych.', gotowe: ({ s }) => { const p = nastepne(s); return p.length === 1 && p[0][1] === 1; } },
        { tresc: 'Po przeczytaniu wszystkich zdań sprawdź, gdzie najczęściej coś śpi: co następuje po „na”.', podpowiedz: 'Suwak na 10 i słowo „na”.', wniosek: 'Wygrywa kanapa, bo komputer widzi tylko słowo „na”. Nie wie, czy śpi kot, czy pies. Do tego trzeba patrzeć dalej wstecz, i tym zajmie się uwaga.', gotowe: ({ s }) => s.ile === 10 && s.w === 'na' }],
    } },
    `<h2>Jak uczy się model językowy</h2>
<p>Teraz można złożyć obie rzeczy: <b>etapy</b> z rozdziału 3 i <b>rodzaje</b> uczenia. Typowy model, z którym rozmawiasz, przechodzi kilka nauk po kolei:</p>
<ul><li><b>Czytanie.</b> Zgaduje następne słowo w ogromnej ilości tekstu. Dane podpisują się same. Tu poznaje język i fakty.</li><li><b>Wzory odpowiedzi.</b> Ludzie pokazują pytania z dobrymi odpowiedziami. To nauka z podpisami. Tu uczy się rozmawiać, a nie tylko dopisywać.</li><li><b>Oceny.</b> Model pisze kilka odpowiedzi, a człowiek albo program je ocenia. To nauka z nagrodami.</li></ul>
<p>Między nimi są sprawdziany. A potem przychodzi <b>praca</b>: kiedy z nim rozmawiasz, wagi stoją. Model pamięta początek rozmowy, bo dostaje go za każdym razem na wejściu, a nie dlatego, że czegoś się nauczył.</p>
<p>Sprawdź, czy rozpoznasz rodzaj uczenia po opisie.</p>`,
    { przyklad: {
      id: 'jaki-rodzaj', etap: 'quiz', nazwa: 'Jaki to rodzaj uczenia?', rysunek: 'Karta z opisem sytuacji i postęp odpowiedzi',
      pytanie: 'Jedno pytanie wystarcza, żeby rozpoznać rodzaj uczenia. Jakie?',
      odpowiedz: '„Skąd model wie, że się pomylił?” Od człowieka, znikąd, z tych samych danych albo z punktów za skutek.',
      stan: { i: 0, odp: Array(8).fill(-1) },
      suwaki: [['i', 'karta', 0, 7, 1, () => false]],
      przyciski: [...RODZ.map((t, k) => ({ napis: t, klik: c => { c.s.odp[c.s.i] = k; }, wcisniety: c => c.s.odp[c.s.i] === k })), { napis: 'Poprzednia karta', klik: c => { c.s.i = (c.s.i + 7) % 8; } }, { napis: 'Następna karta', klik: c => { c.s.i = (c.s.i + 1) % 8; } }],
      rysuj({ s, svg }) {
        const W = N.rozmiar(svg, 236), k = KARTY[s.i], L = lam(k[1], Math.floor((W - 36) / 8.6)), b = W / 8;
        svg.innerHTML = `<rect x="1" y="1" width="${W - 2}" height="190" rx="14" fill="var(--pole)" stroke="var(--line)"/>` + N.ikona(k[0], W / 2 - 22, 16, 44, 'var(--knee)') + L.map((t, i) => N.napis(W / 2, 92 + i * 23, t, 'middle', 'font-size:16px')).join('') + KARTY.map((q, i) => { const o = s.odp[i]; return N.kropka((i + .5) * b, 214, i === s.i ? 12 : 9, o < 0 ? 'var(--card)' : o === q[2] ? 'var(--yes)' : 'var(--neg)', `stroke="${i === s.i ? 'var(--ink)' : 'var(--line)'}" stroke-width="2"`) + (o < 0 ? '' : N.napis((i + .5) * b, 218.5, o === q[2] ? '✓' : '✗', 'middle', 'font-weight:600;fill:light-dark(#fff,#06222e)')); }).join('');
      },
      rachunek({ s }) { const k = KARTY[s.i], o = s.odp[s.i]; return `<p>Karta ${s.i + 1} z 8.</p>${o < 0 ? '<p>Skąd model wie, że się pomylił? Wybierz odpowiedź.</p>' : o === k[2] ? `<p class="duzy">Tak</p><p>${k[3]}</p>` : `<p class="duzy">Jeszcze nie</p><p>Zapytaj: kto albo co mówi modelowi, że się pomylił?</p>`}<p class="f">Dobrze: ${dobre(s)} z 8</p>`; },
      zadania: [{ tresc: 'Rozpoznaj wszystkie osiem.', podpowiedz: 'Szukaj w opisie słów: oznaczyli, transakcje, zasłonięty, następne, punkty, wygrał.', wniosek: 'Podział jest umowny. Prawdziwe systemy często łączą kilka rodzajów, jak model językowy.', gotowe: ({ s }) => dobre(s) === 8 }],
    } },
    `<h2>To samo w Javie</h2>
<pre>// nauka z nagrodami: poprawiamy tylko bar, w którym byliśmy
void poObiedzie(double[] oceny, int bar, double nagroda) {
    oceny[bar] += 0.2 * (nagroda - oceny[bar]);
}

// dane podpisują się same: z tekstu robią się pary pytanie → odpowiedź
List&lt;String[]> pary(String zdanie) {
    String[] s = zdanie.split(" ");
    List&lt;String[]> wynik = new ArrayList&lt;>();
    for (int i = 0; i + 1 &lt; s.length; i++) {
        wynik.add(new String[] {s[i], s[i + 1]});
    }
    return wynik;
}</pre>
<div class="pomylka"><p><b>Częsta pomyłka.</b> „Model uczy się od każdego, kto z nim rozmawia”. W trakcie rozmowy wagi się nie zmieniają. Rozmowy mogą co najwyżej trafić później do danych, na których ktoś przeprowadzi nową naukę.</p></div>`],
  zabierasz: '<p><b>Cztery źródła poprawki:</b> człowiek, odległości, same dane albo nagroda. <b>Trzy etapy:</b> nauka, sprawdzian, praca. To dwa niezależne pytania o każdy model.</p><p>Wiesz już, że tekst może uczyć sam siebie. Zostaje kłopot: sieć mnoży liczby, a jaką liczbą jest słowo „zamek”?</p>',
  pojecia: [['Uczenie z nadzorem', 'Każdy przykład ma odpowiedź podaną z góry, na przykład przez człowieka.'], ['Uczenie bez nadzoru', 'Są same dane, bez odpowiedzi. Model szuka w nich układu, na przykład skupisk.'], ['Uczenie samonadzorowane', 'Odpowiedzią jest zakryty kawałek tych samych danych, na przykład następne słowo.'], ['Uczenie ze wzmocnieniem', 'Model próbuje, dostaje nagrodę albo karę i zmienia zachowanie. Po angielsku reinforcement learning.'], ['Próbowanie i korzystanie', 'Wybór między sprawdzaniem nieznanego a używaniem tego, co już działa. Po angielsku exploration i exploitation.']],
  wzory: [['Poprawka z nagrody', 'nowa ocena = stara ocena + tempo · (nagroda − stara ocena)']],
});
}

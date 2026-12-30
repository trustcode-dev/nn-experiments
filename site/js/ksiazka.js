// Silnik książki: spis treści, nawigacja, przykłady, zadania, postęp.
// Treść siedzi w rozdzialy/. Jak dodać przykład: README.md.
const Ksiazka = (() => {
  const $ = i => document.getElementById(i), REPO = 'https://github.com/trustcode-dev/nn-experiments';
  let CZESCI = [], cur = null, stopy = [], obserwator = null;
  const TRESC = {}, STANY = {}, LISTA = [];            // LISTA: rozdziały po kolei
  const MAT = {}, TLO = {}, DODATKI = []; let SLOWNIK = { ang: {}, dalej: [], znaki: [] };
  const kopia = o => JSON.parse(JSON.stringify(o));

  // --- postęp w przeglądarce czytelnika ---
  const KLUCZ = 'ksiazka-zadania', STARE = { '0-0': 'taksowka/0', '0-1': 'taksowka/1', '1-0': 'korki/0', '1-1': 'korki/1', '2-0': 'kulka/0', '2-1': 'kulka/1', '3-0': 'gratis/0', '3-1': 'gratis/1', '4-0': 'limit/0', '4-1': 'daszek/0', '5-0': 'ogniwa/0', '5-1': 'ogniwa/1' };
  let zrobione = {}, ostatni = null;
  const czytaj = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  const zapisz = () => { try { localStorage.setItem(KLUCZ, JSON.stringify({ zrobione, ostatni })); } catch (e) { /* bez pamięci też działa */ } };
  function wczytaj() {
    const s = czytaj(KLUCZ); if (s) { zrobione = s.zrobione || {}; ostatni = s.ostatni || null; return; }
    const stare = czytaj('kurs-ok') || {}; for (const k in stare) if (STARE[k]) zrobione[STARE[k]] = 1; // postęp z pierwszej wersji kursu
  }

  // --- budowa listy rozdziałów ---
  function spis(czesci) { CZESCI = czesci; }
  function rozdzial(id, tresc) { TRESC[id] = tresc; }
  function matematyka(id, html, pojecia) { MAT[id] = { html, pojecia: (pojecia || []) }; }
  function slownik(s) { SLOWNIK = s; }
  function tlo(t) { Object.assign(TLO, t); }
  let ETAPY = []; function etapy(l) { ETAPY = l; }
  // strona poza numeracją, ale z przykładami jak w rozdziale; numery od litery w nr: M.1, H.1, P.1
  function dodatek(id, t) { DODATKI.push({ id, dodatek: true, gotowy: true, nr: 'M', wymaga: [], planowane: [], pojecia: [], wzory: [], ...t }); }
  function przygotuj(r, tresc) {
    r.gotowe = (tresc || []).filter(x => x.przyklad).map(x => x.przyklad);
    r.gotowe.forEach((e, i) => { e.nr = `${r.nr}.${i + 1}`; e.r = r; STANY[e.id] = kopia(e.stan); });
  }
  function uloz() {
    DODATKI.forEach(r => przygotuj(r, r.tresc));
    CZESCI.forEach(c => c.rozdzialy.forEach(r => {
      const t = TRESC[r.id]; Object.assign(r, t || {}); r.nr = LISTA.length + 1; r.gotowy = !!t; r.czesc = c;
      przygotuj(r, t && t.tresc);
      // [pojęcie, wyjaśnienie, po angielsku]
      r.pojecia = [...(r.pojecia || []), ...(MAT[r.id] ? MAT[r.id].pojecia : [])].map(q => [q[0], q[1].replace(/ Po angielsku [^.]*\./, ''), q[2] || SLOWNIK.ang[q[0]] || '']);
      r.planowane = (r.planowane || []).map((e, i) => ({ nr: `${r.nr}.${r.gotowe.length + i + 1}`, nazwa: e[0], opis: e[1] }));
      LISTA.push(r);
    }));
  }
  const znajdz = id => LISTA.find(r => r.id === id), przyklad = id => [...LISTA, ...DODATKI].flatMap(r => r.gotowe).find(e => e.id === id);
  const licz = e => e.zadania.filter((_, i) => zrobione[e.id + '/' + i]).length, komplet = e => licz(e) === e.zadania.length;
  const wynik = r => [r.gotowe.reduce((s, e) => s + licz(e), 0), r.gotowe.reduce((s, e) => s + e.zadania.length, 0)];
  const slug = t => t.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const adres = r => (r.dodatek ? '#' : '#rozdzial-') + r.id, adresP = e => '#przyklad-' + e.id;
  const uwaga = t => `${REPO}/issues/new?title=${encodeURIComponent(t)}`;

  // --- spis treści ---
  function malySpis() {
    return '<div class="maly"><a href="#spis"><span></span><span>Okładka i pełny spis</span></a>' + CZESCI.map(c => `<h3>${c.nazwa}</h3>` + c.rozdzialy.map(r => {
      const [a, b] = wynik(r), tu = cur === r;
      return `<a href="${adres(r)}" class="${r.gotowy ? '' : 'plan'}" ${tu ? 'aria-current="page"' : ''}><span>${r.nr}</span><span>${r.nazwa}</span><span class="ok">${b && a === b ? '✓' : ''}</span></a>` + (tu ? r.gotowe.map(e => `<a class="w" href="${adresP(e)}"><span>${e.nr} ${e.nazwa}</span><span class="ok">${komplet(e) ? '✓' : ''}</span></a>`).join('') : '');
    }).join('')).join('') + '<h3>Dodatki</h3>' + dodatki().map(d => `<a href="${d[1]}" ${location.hash === d[1] ? 'aria-current="page"' : ''}><span></span><span>${d[0]}</span></a>`).join('') + '</div>';
  }
  const dodatki = () => [['Etapy uczenia się', '#etapy', 'Co już umiesz, gdzie jesteś i co przed Tobą. Dziewięć etapów z orientacyjnym czasem.'], ['Od problemu do sieci', '#drabina', 'Skąd wiadomo, ile wejść, neuronów i warstw potrzeba. Dziesięć problemów, od jednego neuronu do dwóch warstw, i osiem do samodzielnego zaprojektowania.'], ['Kółka i kwadraciki od A do Z', '#kolka', 'Jeden rysunek i cała droga: liczby, neurony, wagi, nauka, prawdziwe zastosowania i program w Javie.'], ['Laboratorium', window.claude ? 'https://claude.ai/artifact/E9fHpyh5ZrhxBdPh1SCBb7' : 'playground.html', 'Mała sieć, w której zmieniasz wszystko naraz i zadajesz jej własne dane. Najlepiej po rozdziale 6.'], ['Warsztat sieci', window.claude ? 'https://claude.ai/artifact/PsbBe8hCFA7N7F5XjUhbxG' : 'warsztat.html', 'Budujesz dowolną sieć suwakami, dajesz jej dane, uczysz i sprawdzasz, czy działa. Najlepiej po rozdziale 10.'], ['Matematyka całości', '#matematyka', 'Jak działa cała sieć i model językowy, w czterech wzorach i na liczbach.'], ['Krajobraz błędu', '#krajobraz', 'Skąd kształt krzywej błędu, po co styczna i co zmieniają warstwy. Na prawdziwych pingwinach.'], ['Miski błędu', '#miski', 'Dlaczego misek jest jedna, dwie albo las i skąd ich głębokość, szerokość i odległość. Jedenaście terenów, 30 kulek, plastry i przejście dołem.'], ['Figury z prostych', '#figury', 'Trójkąt, koło, ramka i pytanie, czy punkt jest w środku. Ze zgięciem i bez niego.'], ['Propagacja wsteczna na macierzach', '#wstecz', 'Pochodna złożenia i cała sieć z warstwami, etap po etapie: co przez co i co z tego wynika.'], ['Porównanie aktywacji', '#aktywacje', 'Próg, sigmoida, tangens h i ReLU: co zastąpiło co i dlaczego. Z wyścigiem na żywo.'], ['Historia i ludzie', '#historia', 'Oś czasu od 1805 roku, perceptron do uruchomienia i nazwiska stojące za pomysłami.'], ['Problemy i perspektywy', '#perspektywy', 'Zmyślanie, uprzedzenia, koszty, prawo i to, czego jeszcze nikt nie wie.'], ['Literatura i źródła', '#literatura', 'Książki, filmy i narzędzia do każdego etapu, ważne prace i wszystkie źródła.'], ['Słownik pojęć', '#slowniczek', 'Wszystkie pojęcia po polsku i angielsku, z wyszukiwaniem.'], ['Wzory i znaki', '#wzory', 'Jak czytać znaki we wzorach i zbiór wszystkich wzorów.']];
  function wierszSpisu(r) {
    const [a, b] = wynik(r);
    return `<div class="wiersz ${r.gotowy ? '' : 'plan'}" data-szukaj="${[r.nazwa, r.opis, ...r.gotowe.map(e => e.nazwa), ...r.planowane.map(e => e.nazwa + ' ' + e.opis), ...(r.pojecia || []).map(q => q[0] + ' ' + q[2])].join(' ').replace(/<[^>]*>/g, '').replace(/"/g, '').toLowerCase()}"><b>${r.nr}</b><div><h4><a href="${adres(r)}">${r.nazwa}</a></h4><p>${r.opis}</p><ul class="przyklady">${r.gotowe.map(e => `<li><span>${e.nr}</span><a href="${adresP(e)}">${e.nazwa}</a><span class="${komplet(e) ? 'ok' : ''}">${komplet(e) ? '✓ zrobione' : `zadania ${licz(e)}/${e.zadania.length}`}</span></li>`).join('')}${r.planowane.map(e => `<li><span>${e.nr}</span><span>${e.nazwa}</span><span>w planie</span></li>`).join('')}</ul></div></div>`;
  }
  function okladka() {
    const w = ostatni && znajdz(ostatni), g = LISTA.filter(r => r.gotowy), suma = g.reduce((s, r) => { const q = wynik(r); return [s[0] + q[0], s[1] + q[1]]; }, [0, 0]);
    $('strona').innerHTML = `<section class="okladka"><h1>Sieci przez eksperymenty</h1><p class="o">Książka, w której każdy wzór można przestawić. Od ceny za taksówkę do małego modelu językowego, krok po kroku i bez luk.</p><div class="start"><a class="glowny" href="${adres(w || g[0])}">${w ? `Czytaj dalej: ${w.nr}. ${w.nazwa}` : 'Zacznij od rozdziału 1'}</a><span>${suma[0] ? `Zrobione zadania: ${suma[0]} z ${suma[1]}` : `${g.length} z ${LISTA.length} rozdziałów gotowych`}</span><a class="ui" href="#etapy">${ETAPY[tuJestem()] ? `Jesteś na etapie ${tuJestem() + 1} z ${ETAPY.length}: ${ETAPY[tuJestem()].nazwa}` : 'Wszystkie etapy za Tobą'}</a></div><label>Przesuń kolano neuronu<input type="range" id="okl" min="12" max="62" value="34"></label><svg id="okl-svg" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"></svg></section>
<section class="spis"><h2>Spis treści</h2><input id="szukaj" type="search" placeholder="Szukaj: rozdział, przykład, pojęcie" aria-label="Szukaj w spisie treści">${CZESCI.map(c => `<div class="czesc"><h3>${c.nazwa}</h3>${c.rozdzialy.map(wierszSpisu).join('')}</div>`).join('')}<p id="brak" hidden>Nic takiego tu jeszcze nie ma. <a id="brak-a" href="${REPO}/issues/new">Zaproponuj temat</a></p><div class="czesc"><h3>Dodatki</h3><div class="dodatki">${dodatki().map(d => `<a href="${d[1]}"><b>${d[0]}</b><span>${d[2]}</span></a>`).join('')}</div></div></section>`;
    const rys = () => { const k = +$('okl').value * 10, z = Math.min(k + 330, 1000), y = 260 - (z - k) * .62; $('okl-svg').innerHTML = `<path d="M-20 260H${k}L${z} ${y}H1020" fill="none" stroke="var(--hot)" stroke-width="16" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`; };
    $('okl').oninput = rys; rys();
    $('szukaj').oninput = e => {
      const q = e.target.value.trim().toLowerCase(); let ile = 0;
      document.querySelectorAll('.czesc').forEach(c => { let n = 0; const w = c.querySelectorAll('.wiersz'); w.forEach(x => { x.hidden = !x.dataset.szukaj.includes(q); x.style.display = x.hidden ? 'none' : ''; if (!x.hidden) n++; }); c.hidden = w.length ? !n : !!q; ile += n; });
      $('brak').hidden = ile > 0; $('brak-a').href = uwaga('Propozycja tematu: ' + e.target.value.trim());
    };
  }

  // co się w przykładzie dzieje z wagami; objaśnienie w 3.2
  const ETAP = { reka: 'nauka, wagi ustawiasz Ty', uczy: 'nauka, wagi ustawia komputer', praca: 'praca, wagi są gotowe', miara: 'nauka, mierzymy pomyłkę', wszystkie: 'nauka, sprawdzian i praca po kolei', quiz: 'sprawdzasz siebie', opowiesc: 'bez wag, sama opowieść', rozmiar: 'przed nauką, wybieramy wielkość sieci', plan: 'przed nauką, wag jeszcze nie ma', sprawdzian: 'sprawdzian, wagi stoją' };

  // --- rozdział ---
  function stronaRozdzialu(r) {
    const i = LISTA.indexOf(r), wst = i > 0 ? LISTA[i - 1] : null, nast = r.dodatek ? null : LISTA[i + 1], mat = MAT[r.id];
    const potrzeba = r.dodatek ? 'Dodatek. Odnośniki prowadzą do rozdziałów, w których dana rzecz jest wyjaśniona od podstaw.' : r.wymaga.length ? 'Opiera się na: ' + r.wymaga.map(znajdz).map(q => `<a href="${adres(q)}">${q.nr}. ${q.nazwa}</a>`).join(', ') + '.' : 'Wystarczy mnożenie i dodawanie.';
    const plan = r.planowane.length ? `<div class="tekst"><h2>${r.gotowy ? 'Następne przykłady w tym rozdziale' : 'Co tu powstanie'}</h2><ul class="kolejne">${r.planowane.map(e => `<li><b>${e.nr} ${e.nazwa}</b><span>${e.opis}</span></li>`).join('')}</ul><p class="ui" style="font-size:15px"><a href="${uwaga(`Rozdział ${r.nr}: brakuje przykładu`)}">Zaproponuj inny przykład</a></p></div>` : '';
    $('strona').innerHTML = `<article class="rozdzial"><div class="tekst czolo">${r.dodatek ? '' : `<span class="nr">${r.nr}</span>`}<h1>${r.nazwa}</h1><p class="lead">${r.wstep || r.opis}</p><p class="potrzeba">${potrzeba}${r.gotowy ? '' : ' Rozdział jest w planie, treść jeszcze nie powstała.'}${mat ? ` Na końcu: <a href="#matematyka-${r.id}">matematyka tego rozdziału</a>.` : ''}</p></div>${(r.tresc || []).map(x => x.przyklad ? ramkaPrzykladu(x.przyklad) : `<div class="tekst">${x}</div>`).join('')}${mat ? `<div class="tekst mat" id="mat"><h2>Matematyka tego rozdziału</h2><p class="potrzeba">Dla chętnych. Następne rozdziały zrozumiesz także bez tej części.</p>${mat.html}</div>` : ''}${TLO[r.id] && r.gotowy ? `<div class="tekst tlo"><h2>Skąd to się wzięło</h2><p>${TLO[r.id]} <a href="#historia">Historia i ludzie</a></p></div>` : ''}${r.gotowy && !r.dodatek ? `<div class="tekst"><h2>Nowe pojęcia</h2><dl class="nowe">${r.pojecia.map(q => `<dt><a href="#pojecie-${slug(q[0])}">${q[0]}</a>${q[2] ? ` <span lang="en">${q[2]}</span>` : ''}</dt><dd>${q[1]}</dd>`).join('')}</dl></div>` : ''}${r.zabierasz ? `<div class="tekst"><div class="koniec"><h2>Co zabierasz dalej</h2>${r.zabierasz}</div></div>` : ''}${plan}<div class="tekst"><div class="obok">${wst ? `<a href="${adres(wst)}"><small>Poprzedni</small>${wst.nr}. ${wst.nazwa}</a>` : '<a href="#spis"><small>Wróć</small>Spis treści</a>'}${nast ? `<a href="${adres(nast)}"><small>Następny</small>${nast.nr}. ${nast.nazwa}</a>` : '<a href="#spis"><small>Koniec</small>Spis treści</a>'}</div></div></article>`;
    r.gotowe.forEach(ozyw);
    if (r.gotowy && !r.dodatek) { ostatni = r.id; zapisz(); }
  }
  const wart = (v, s) => typeof v === 'function' ? v(s) : v; // opis i zakres suwaka mogą zależeć od stanu
  function ramkaPrzykladu(e) {
    return `<section class="ex" id="ex-${e.id}" aria-labelledby="ex-${e.id}-t"><div><div class="g"><h2 id="ex-${e.id}-t"><span>${e.nr}</span> ${e.nazwa}</h2><a href="${uwaga(`Przykład ${e.nr} ${e.nazwa}: `)}">Zgłoś uwagę</a></div><p class="etap"><a href="#przyklad-trzy-etapy">Etap</a>: ${ETAP[e.etap]}</p><p class="pyt">${e.pytanie}</p><details><summary>Pokaż odpowiedź</summary><p>${e.odpowiedz}</p></details>
<div class="siatka"><div class="karta rys"><svg id="g-${e.id}" role="img" aria-label="${e.rysunek}"></svg>${e.suwaki.map(q => q.map((v, i) => i && i < 5 ? wart(v, e.stan) : v)).map(q => `<div class="sl" id="w-${e.id}-${q[0]}"><label for="s-${e.id}-${q[0]}">${q[1]}</label><b id="o-${e.id}-${q[0]}"></b><input type="range" id="s-${e.id}-${q[0]}" min="${q[2]}" max="${q[3]}" step="${q[4]}"></div>`).join('')}<div class="rzad">${(e.przyciski || []).map((b, i) => `<button data-b="${i}"></button>`).join('')}<button data-b="nowo">Od nowa</button></div></div>
<div class="karta rach po"><h3>${e.naglowek || 'Rachunek na Twoich liczbach'}</h3><div id="r-${e.id}"></div></div><div class="karta zadania po"><h3>Zadania</h3><div id="z-${e.id}" aria-live="polite"></div></div>${(e.obrazy || []).map(o => `<div class="karta obraz ${o[3] || ''}"><h3>${o[1]}</h3><svg id="g-${e.id}-${o[0]}" role="img" aria-label="${o[2]}"></svg></div>`).join('')}</div></div></section>`;
  }
  function ozyw(e) {
    const s = STANY[e.id], box = $('ex-' + e.id), svg = $('g-' + e.id); let zegar = null;
    const o = {}; (e.obrazy || []).forEach(q => { o[q[0]] = $(`g-${e.id}-${q[0]}`); });
    const c = {
      s, svg, o,
      stop() { if (zegar) { clearInterval(zegar); zegar = null; c.odswiez(); } },
      biegnij(fn, ms) { if (zegar) return c.stop(); zegar = setInterval(() => { if (fn() === false) c.stop(); else c.odswiez(); }, ms); c.odswiez(); },
      get biegnie() { return !!zegar; },
      nowo() { if (zegar) clearInterval(zegar); zegar = null; Object.assign(s, kopia(e.stan)); c.odswiez(); },
      odswiez() {
        e.suwaki.forEach(q => { const el = $(`s-${e.id}-${q[0]}`), kr = wart(q[4], s); if (typeof q[1] === 'function') { el.min = wart(q[2], s); el.max = wart(q[3], s); el.step = kr; el.parentNode.firstChild.textContent = q[1](s); } el.value = s[q[0]]; $(`o-${e.id}-${q[0]}`).textContent = N.f(s[q[0]], kr < .001 ? 4 : kr < .01 ? 3 : 2); if (q[5]) $(`w-${e.id}-${q[0]}`).hidden = !q[5](s); });
        (e.przyciski || []).forEach((b, i) => { const el = box.querySelector(`[data-b="${i}"]`); el.textContent = typeof b.napis === 'function' ? b.napis(c) : b.napis; if (b.widac) el.hidden = !b.widac(s); if (b.wcisniety) el.setAttribute('aria-pressed', !!b.wcisniety(c)); });
        e.rysuj(c); $('r-' + e.id).innerHTML = e.rachunek(c);
        let nowe = false; e.zadania.forEach((z, i) => { const k = e.id + '/' + i; if (!zrobione[k] && z.gotowe(c)) { zrobione[k] = 1; nowe = true; } });
        if (nowe) { zapisz(); zadania(e); boki(); }
      },
    };
    e.suwaki.forEach(q => { $(`s-${e.id}-${q[0]}`).oninput = ev => { s[q[0]] = +ev.target.value; if (e.poZmianie) e.poZmianie(c, q[0]); c.odswiez(); }; });
    (e.przyciski || []).forEach((b, i) => { box.querySelector(`[data-b="${i}"]`).onclick = () => { b.klik(c); c.odswiez(); }; });
    box.querySelector('[data-b=nowo]').onclick = c.nowo;
    zadania(e); c.odswiez(); stopy.push(() => { if (zegar) clearInterval(zegar); zegar = null; });
    obserwator.observe(svg); svg._rysuj = () => e.rysuj(c);
    if (e.dotyk) [svg, ...Object.values(o)].forEach(m => { m.onclick = ev => { const q = m._odwroc && m._odwroc(ev); if (q) { e.dotyk(c, q[0], q[1], m); c.odswiez(); } }; if (m._odwroc) m.style.cursor = 'crosshair'; });
  }
  function zadania(e) {
    $('z-' + e.id).innerHTML = e.zadania.map((z, i) => { const ok = zrobione[e.id + '/' + i]; return `<div class="zad ${ok ? 'ok' : ''}"><i>${ok ? '✓' : ''}</i><div><p>${z.tresc}</p>${ok ? `<p style="color:var(--soft);font-size:15px">${z.wniosek}</p>` : `<details><summary>Podpowiedź</summary><p>${z.podpowiedz}</p></details>`}</div></div>`; }).join('');
  }

  // --- dodatki ---
  function strDodatku(tytul, wstep, klucz, wiersz) {
    $('strona').innerHTML = `<article class="rozdzial"><div class="tekst czolo"><h1>${tytul}</h1><p class="lead">${wstep}</p></div><div class="tekst"><dl>${LISTA.flatMap(r => (r[klucz] || []).map(q => [q, r])).sort(klucz === 'pojecia' ? (a, b) => a[0][0].localeCompare(b[0][0], 'pl') : () => 0).map(([q, r]) => wiersz(q, r)).join('')}</dl></div></article>`;
  }
  function strSlownik() {
    const W = [...LISTA.flatMap(r => (r.gotowy ? r.pojecia : []).map(q => [...q, r])), ...SLOWNIK.dalej.map(q => [q[0], q[2], q[1], znajdz(q[3])])].sort((a, b) => a[0].localeCompare(b[0], 'pl'));
    let lit = '';
    $('strona').innerHTML = `<article class="rozdzial"><div class="tekst czolo"><h1>Słownik pojęć</h1><p class="lead">${W.length} pojęć po polsku i po angielsku. Każde ma odnośnik do rozdziału, w którym jest wyjaśnione na przykładzie.</p></div><div class="tekst"><input id="szukaj-p" type="search" placeholder="Szukaj: pojęcie, po polsku lub angielsku" aria-label="Szukaj w słowniku"><p id="brak-p" hidden>Nie ma takiego pojęcia. <a href="${uwaga('Słownik: brakuje pojęcia ')}">Zgłoś je</a></p><dl class="slownik">${W.map(q => { const l = q[0][0].toUpperCase(), n = l !== lit ? `<div class="litera" aria-hidden="true">${l}</div>` : ''; lit = l; return n + `<div class="haslo" id="p-${slug(q[0])}" data-szukaj="${(q[0] + ' ' + q[2] + ' ' + q[1]).toLowerCase().replace(/"/g, '')}"><dt>${q[0]}${q[2] ? ` <span lang="en">${q[2]}</span>` : ''}</dt><dd>${q[1]}<br>${skad(q[3])}${q[3].gotowy ? '' : ' <span class="ui">(w planie)</span>'}</dd></div>`; }).join('')}</dl></div></article>`;
    $('szukaj-p').oninput = ev => { const t = ev.target.value.trim().toLowerCase(); let n = 0; document.querySelectorAll('.haslo').forEach(x => { x.hidden = !x.dataset.szukaj.includes(t); if (!x.hidden) n++; }); document.querySelectorAll('.litera').forEach(x => { x.hidden = !!t; }); $('brak-p').hidden = n > 0; };
  }
  function strWzory() {
    strDodatku('Wzory i znaki', 'Najpierw, jak czytać znaki, potem wszystkie wzory w kolejności rozdziałów. Całość w jednym obrazie znajdziesz w <a href="#matematyka">Matematyce całości</a>.', 'wzory', (q, r) => `<dt>${q[0]}</dt><dd><span class="wzor">${q[1]}</span><br>${skad(r)}</dd>`);
    document.querySelector('#strona dl').insertAdjacentHTML('beforebegin', `<h2>Znaki i litery</h2><table class="znaki"><tr><th>znak</th><th>co znaczy</th><th>rozdział</th></tr>${SLOWNIK.znaki.map(q => `<tr><td>${q[0]}</td><td>${q[1] ? `<i>${q[1]}</i><br>` : ''}${q[2]}</td><td><a href="${adres(znajdz(q[3]))}">${znajdz(q[3]).nr}</a></td></tr>`).join('')}</table><h2>Wzory</h2>`);
  }
  const skad = r => `<a href="${adres(r)}">Rozdział ${r.nr}. ${r.nazwa}</a>`;

  // --- etapy uczenia się czytelnika ---
  // Etap zamykają odhaczone umiejętności. Zadania są podpowiedzią, bo wiele rzeczy można poznać poza książką.
  const kEt = (e, u) => `umiem/${e.id}/${u[0]}`, umie = e => e.umiem.filter(u => zrobione[kEt(e, u)]).length, zamkniety = e => umie(e) === e.umiem.length;
  const tuJestem = () => { const i = ETAPY.findIndex(e => !zamkniety(e)); return i < 0 ? ETAPY.length : i; };
  function strEtapy() {
    $('strona').innerHTML = '<article class="rozdzial"><div class="tekst czolo"><h1>Etapy uczenia się</h1><p class="lead">Mapa Twojej drogi, a nie drogi sieci. Pokazuje, co już umiesz, gdzie jesteś i co Cię jeszcze czeka.</p><p class="potrzeba">Etap zamykasz sam, odhaczając „umiem”. Odhacz także to, co znasz z rozmów, książek albo pracy. Zadania z książki liczą się same i pomagają sprawdzić, czy to prawda. Wszystko zapisuje się tylko w tej przeglądarce.</p></div><div class="tekst"><div id="etapy-stan"></div><h2>Jak poznać, że naprawdę umiem</h2><ul><li><b>Opowiedz</b> to komuś na głos, bez patrzenia w książkę.</li><li><b>Policz</b> na kartce mały przykład.</li><li><b>Przewidź</b>, co zrobi suwak, zanim go ruszysz.</li><li><b>Zbuduj</b> to w kodzie.</li></ul><p>Jeśli zatniesz się na pierwszym, wróć do rozdziału. Jeśli dopiero na ostatnim, idź dalej, a kod dopisz po drodze.</p><p>Co czytać przy którym etapie, podpowiada <a href="#literatura">Literatura i źródła</a>.</p></div></article>';
    rysujEtapy();
    $('etapy-stan').onchange = ev => { const x = ev.target; if (x.checked) zrobione[x.dataset.k] = 1; else delete zrobione[x.dataset.k]; zapisz(); rysujEtapy(); $(x.id)?.focus(); };
  }
  function rysujEtapy() {
    const tu = tuJestem(), suma = (l, i) => l.reduce((a, e) => a + e.czas[i], 0), zostalo = ETAPY.filter(e => !zamkniety(e)), gotowych = ETAPY.length - zostalo.length;
    const mat = e => [...e.rozdzialy.map(znajdz), ...(e.strony || []).map(i => DODATKI.find(d => d.id === i))];
    $('etapy-stan').innerHTML = `<div class="gdzie"><p class="d">${ETAPY[tu] ? `Jesteś na etapie ${tu + 1}: ${ETAPY[tu].nazwa}` : 'Cała droga za Tobą'}</p><div class="tor" aria-hidden="true">${ETAPY.map((e, i) => `<i class="${zamkniety(e) ? 'ok' : i === tu ? 'tu' : ''}"></i>`).join('')}</div><p>Zamknięte: <b>${gotowych}</b> z ${ETAPY.length}.${zostalo.length ? ` Zostało orientacyjnie ${suma(zostalo, 0)}–${suma(zostalo, 1)} godzinnych wieczorów. To szacunek, a nie pomiar.` : ''}</p></div><ol class="etapy">${ETAPY.map((e, i) => {
      const z = mat(e).map(wynik).reduce((a, q) => [a[0] + q[0], a[1] + q[1]], [0, 0]), st = zamkniety(e) ? 'ok' : i === tu ? 'tu' : '';
      return `<li class="${st}" ${i === tu ? 'aria-current="step"' : ''}><b class="nr">${st === 'ok' ? '✓' : i + 1}</b><div><p class="ui">${st === 'ok' ? 'Zrobione' : i === tu ? 'Tu jesteś' : 'Przed Tobą'} · ${e.czas[0]}–${e.czas[1]} wieczorów</p><h3>${e.nazwa}</h3><p>${e.pytanie}</p>${e.opis ? `<p>${e.opis}</p>` : ''}${mat(e).length ? `<ul class="mt">${mat(e).map(r => { const q = wynik(r); return `<li><a href="${adres(r)}">${r.dodatek ? r.nazwa : `${r.nr}. ${r.nazwa}`}</a><span>${r.gotowy ? `zadania ${q[0]}/${q[1]}` : 'w planie'}</span></li>`; }).join('')}</ul>` : ''}<fieldset><legend>Umiem${z[1] ? `, a zadań zrobiłem ${z[0]} z ${z[1]}` : ''}</legend>${e.umiem.map(u => `<label><input type="checkbox" id="u-${e.id}-${u[0]}" data-k="${kEt(e, u)}" ${zrobione[kEt(e, u)] ? 'checked' : ''}><span>${u[1]}</span></label>`).join('')}</fieldset>${e.kamien ? `<p class="kamien">${e.kamien}</p>` : ''}</div></li>`;
    }).join('')}</ol>`;
  }

  // --- nawigacja ---
  function boki() { $('bok').innerHTML = $('panel-spis').innerHTML = malySpis(); }
  function pokaz() {
    let h = location.hash.slice(1), e = null, m;
    if ((m = h.match(/^etap-(\d)$/)) && LISTA[m[1] - 1]) h = 'rozdzial-' + LISTA[m[1] - 1].id; // adresy z pierwszej wersji
    if (h.startsWith('przyklad-')) { e = przyklad(h.slice(9)); if (e) h = 'rozdzial-' + e.r.id; }
    const mat = h.startsWith('matematyka-'), poj = h.startsWith('pojecie-') ? h.slice(8) : null; if (mat) h = 'rozdzial-' + h.slice(11); if (poj) h = 'slowniczek';
    if (e && e.r.dodatek) h = e.r.id;
    const r = DODATKI.find(q => q.id === h) || (h.startsWith('rozdzial-') ? znajdz(h.slice(9)) : null), tenSam = r && r === cur && $('strona').querySelector('.czolo');
    if ($('panel').open) $('panel').close();
    if (!tenSam) {
      stopy.forEach(s => s()); stopy = []; if (obserwator) obserwator.disconnect();
      obserwator = new ResizeObserver(w => w.forEach(x => x.target._rysuj && x.target._rysuj()));
      cur = r; document.body.classList.toggle('czytanie', !!r || ['slowniczek', 'wzory', 'etapy'].includes(h));
      if (r) stronaRozdzialu(r);
      else if (h === 'slowniczek') strSlownik();
      else if (h === 'wzory') strWzory();
      else if (h === 'etapy') strEtapy();
      else okladka();
    }
    $('gdzie').textContent = r ? (r.dodatek ? r.nazwa : `${r.nr}. ${r.nazwa}`) : 'Sieci przez eksperymenty'; boki();
    const cel = e ? $('ex-' + e.id) : mat ? $('mat') : poj ? $('p-' + poj) : null;
    if (cel) cel.scrollIntoView(); else if (!tenSam || !e) scrollTo(0, 0);
  }
  function start() {
    wczytaj(); uloz();
    $('otworz-spis').onclick = () => $('panel').showModal(); $('zamknij-spis').onclick = () => $('panel').close();
    $('panel').onclick = ev => { if (ev.target === $('panel') || ev.target.closest('a')) $('panel').close(); };
    addEventListener('hashchange', pokaz);
    const hot = window.claude?.hot, ruszaj = d => { if (d && d.stany) for (const k in d.stany) if (STANY[k]) Object.assign(STANY[k], d.stany[k]); pokaz(); };
    hot?.snapshot?.(() => ({ stany: STANY })); if (hot?.ready) hot.ready(ruszaj); else ruszaj(hot?.data);
  }
  return { spis, rozdzial, matematyka, slownik, tlo, dodatek, etapy, start, lista: LISTA, dodatki: DODATKI };
})();

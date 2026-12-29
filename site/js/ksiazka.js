// Silnik książki: spis treści, nawigacja, przykłady, zadania, postęp.
// Treść siedzi w rozdzialy/. Jak dodać przykład: README.md.
const Ksiazka = (() => {
  const $ = i => document.getElementById(i), REPO = 'https://github.com/trustcode-dev/nn-experiments';
  let CZESCI = [], cur = null, stopy = [], obserwator = null;
  const TRESC = {}, STANY = {}, LISTA = [];            // LISTA: rozdziały po kolei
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
  function uloz() {
    CZESCI.forEach(c => c.rozdzialy.forEach(r => {
      const t = TRESC[r.id]; Object.assign(r, t || {}); r.nr = LISTA.length + 1; r.gotowy = !!t; r.czesc = c;
      r.gotowe = (t ? t.tresc.filter(x => x.przyklad) : []).map(x => x.przyklad);
      r.gotowe.forEach((e, i) => { e.nr = `${r.nr}.${i + 1}`; e.r = r; STANY[e.id] = kopia(e.stan); });
      r.planowane = (r.planowane || []).map((e, i) => ({ nr: `${r.nr}.${r.gotowe.length + i + 1}`, nazwa: e[0], opis: e[1] }));
      LISTA.push(r);
    }));
  }
  const znajdz = id => LISTA.find(r => r.id === id), przyklad = id => LISTA.flatMap(r => r.gotowe).find(e => e.id === id);
  const licz = e => e.zadania.filter((_, i) => zrobione[e.id + '/' + i]).length, komplet = e => licz(e) === e.zadania.length;
  const wynik = r => [r.gotowe.reduce((s, e) => s + licz(e), 0), r.gotowe.reduce((s, e) => s + e.zadania.length, 0)];
  const adres = r => '#rozdzial-' + r.id, adresP = e => '#przyklad-' + e.id;
  const uwaga = t => `${REPO}/issues/new?title=${encodeURIComponent(t)}`;

  // --- spis treści ---
  function malySpis() {
    return '<div class="maly"><a href="#spis"><span></span><span>Okładka i pełny spis</span></a>' + CZESCI.map(c => `<h3>${c.nazwa}</h3>` + c.rozdzialy.map(r => {
      const [a, b] = wynik(r), tu = cur === r;
      return `<a href="${adres(r)}" class="${r.gotowy ? '' : 'plan'}" ${tu ? 'aria-current="page"' : ''}><span>${r.nr}</span><span>${r.nazwa}</span><span class="ok">${b && a === b ? '✓' : ''}</span></a>` + (tu ? r.gotowe.map(e => `<a class="w" href="${adresP(e)}"><span>${e.nr} ${e.nazwa}</span><span class="ok">${komplet(e) ? '✓' : ''}</span></a>`).join('') : '');
    }).join('')).join('') + '<h3>Dodatki</h3>' + dodatki().map(d => `<a href="${d[1]}"><span></span><span>${d[0]}</span></a>`).join('') + '</div>';
  }
  const dodatki = () => [['Laboratorium', window.claude ? 'https://claude.ai/artifact/E9fHpyh5ZrhxBdPh1SCBb7' : 'playground.html', 'Mała sieć, w której zmieniasz wszystko naraz i zadajesz jej własne dane. Najlepiej po rozdziale 6.'], ['Słowniczek', '#slowniczek', 'Wszystkie pojęcia, każde z rozdziałem, w którym się pojawia.'], ['Wzory', '#wzory', 'Cała matematyka książki na jednej stronie.']];
  function wierszSpisu(r) {
    const [a, b] = wynik(r);
    return `<div class="wiersz ${r.gotowy ? '' : 'plan'}" data-szukaj="${[r.nazwa, r.opis, ...r.gotowe.map(e => e.nazwa), ...r.planowane.map(e => e.nazwa + ' ' + e.opis), ...(r.pojecia || []).map(q => q[0])].join(' ').replace(/<[^>]*>/g, '').replace(/"/g, '').toLowerCase()}"><b>${r.nr}</b><div><h4><a href="${adres(r)}">${r.nazwa}</a></h4><p>${r.opis}</p><ul class="przyklady">${r.gotowe.map(e => `<li><span>${e.nr}</span><a href="${adresP(e)}">${e.nazwa}</a><span class="${komplet(e) ? 'ok' : ''}">${komplet(e) ? '✓ zrobione' : `zadania ${licz(e)}/${e.zadania.length}`}</span></li>`).join('')}${r.planowane.map(e => `<li><span>${e.nr}</span><span>${e.nazwa}</span><span>w planie</span></li>`).join('')}</ul></div></div>`;
  }
  function okladka() {
    const w = ostatni && znajdz(ostatni), g = LISTA.filter(r => r.gotowy), suma = g.reduce((s, r) => { const q = wynik(r); return [s[0] + q[0], s[1] + q[1]]; }, [0, 0]);
    $('strona').innerHTML = `<section class="okladka"><h1>Sieci przez eksperymenty</h1><p class="o">Książka, w której każdy wzór można przestawić. Od ceny za taksówkę do małego modelu językowego, krok po kroku i bez luk.</p><div class="start"><a class="glowny" href="${adres(w || g[0])}">${w ? `Czytaj dalej: ${w.nr}. ${w.nazwa}` : 'Zacznij od rozdziału 1'}</a><span>${suma[0] ? `Zrobione zadania: ${suma[0]} z ${suma[1]}` : `${g.length} z ${LISTA.length} rozdziałów gotowych`}</span></div><label>Przesuń kolano neuronu<input type="range" id="okl" min="12" max="62" value="34"></label><svg id="okl-svg" viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"></svg></section>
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
  const ETAP = { reka: 'nauka, wagi ustawiasz Ty', uczy: 'nauka, wagi ustawia komputer', praca: 'praca, wagi są gotowe', miara: 'nauka, mierzymy pomyłkę', wszystkie: 'nauka, sprawdzian i praca po kolei', quiz: 'sprawdzasz siebie' };

  // --- rozdział ---
  function stronaRozdzialu(r) {
    const i = LISTA.indexOf(r), wst = LISTA[i - 1], nast = LISTA[i + 1];
    const potrzeba = r.wymaga.length ? 'Opiera się na: ' + r.wymaga.map(znajdz).map(q => `<a href="${adres(q)}">${q.nr}. ${q.nazwa}</a>`).join(', ') + '.' : 'Wystarczy mnożenie i dodawanie.';
    const plan = r.planowane.length ? `<div class="tekst"><h2>${r.gotowy ? 'Następne przykłady w tym rozdziale' : 'Co tu powstanie'}</h2><ul class="kolejne">${r.planowane.map(e => `<li><b>${e.nr} ${e.nazwa}</b><span>${e.opis}</span></li>`).join('')}</ul><p class="ui" style="font-size:15px"><a href="${uwaga(`Rozdział ${r.nr}: brakuje przykładu`)}">Zaproponuj inny przykład</a></p></div>` : '';
    $('strona').innerHTML = `<article class="rozdzial"><div class="tekst czolo"><span class="nr">${r.nr}</span><h1>${r.nazwa}</h1><p class="lead">${r.wstep || r.opis}</p><p class="potrzeba">${potrzeba}${r.gotowy ? '' : ' Rozdział jest w planie, treść jeszcze nie powstała.'}</p></div>${(r.tresc || []).map(x => x.przyklad ? ramkaPrzykladu(x.przyklad) : `<div class="tekst">${x}</div>`).join('')}${r.zabierasz ? `<div class="tekst"><div class="koniec"><h2>Co zabierasz dalej</h2>${r.zabierasz}</div></div>` : ''}${plan}<div class="tekst"><div class="obok">${wst ? `<a href="${adres(wst)}"><small>Poprzedni</small>${wst.nr}. ${wst.nazwa}</a>` : '<a href="#spis"><small>Wróć</small>Spis treści</a>'}${nast ? `<a href="${adres(nast)}"><small>Następny</small>${nast.nr}. ${nast.nazwa}</a>` : '<a href="#spis"><small>Koniec</small>Spis treści</a>'}</div></div></article>`;
    r.gotowe.forEach(ozyw);
    if (r.gotowy) { ostatni = r.id; zapisz(); }
  }
  function ramkaPrzykladu(e) {
    return `<section class="ex" id="ex-${e.id}" aria-labelledby="ex-${e.id}-t"><div><div class="g"><h2 id="ex-${e.id}-t"><span>${e.nr}</span> ${e.nazwa}</h2><a href="${uwaga(`Przykład ${e.nr} ${e.nazwa}: `)}">Zgłoś uwagę</a></div><p class="etap"><a href="#przyklad-trzy-etapy">Etap</a>: ${ETAP[e.etap]}</p><p class="pyt">${e.pytanie}</p><details><summary>Pokaż odpowiedź</summary><p>${e.odpowiedz}</p></details>
<div class="siatka"><div class="karta rys"><svg id="g-${e.id}" role="img" aria-label="${e.rysunek}"></svg>${e.suwaki.map(q => `<div class="sl" id="w-${e.id}-${q[0]}"><label for="s-${e.id}-${q[0]}">${q[1]}</label><b id="o-${e.id}-${q[0]}"></b><input type="range" id="s-${e.id}-${q[0]}" min="${q[2]}" max="${q[3]}" step="${q[4]}"></div>`).join('')}<div class="rzad">${(e.przyciski || []).map((b, i) => `<button data-b="${i}"></button>`).join('')}<button data-b="nowo">Od nowa</button></div></div>
<div class="karta rach po"><h3>Rachunek na Twoich liczbach</h3><div id="r-${e.id}"></div></div><div class="karta zadania po"><h3>Zadania</h3><div id="z-${e.id}" aria-live="polite"></div></div>${(e.obrazy || []).map(o => `<div class="karta obraz ${o[3] || ''}"><h3>${o[1]}</h3><svg id="g-${e.id}-${o[0]}" role="img" aria-label="${o[2]}"></svg></div>`).join('')}</div></div></section>`;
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
        e.suwaki.forEach(q => { $(`s-${e.id}-${q[0]}`).value = s[q[0]]; $(`o-${e.id}-${q[0]}`).textContent = N.f(s[q[0]], q[4] < .01 ? 3 : 2); if (q[5]) $(`w-${e.id}-${q[0]}`).hidden = !q[5](s); });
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
  const skad = r => `<a href="${adres(r)}">Rozdział ${r.nr}. ${r.nazwa}</a>`;

  // --- nawigacja ---
  function boki() { $('bok').innerHTML = $('panel-spis').innerHTML = malySpis(); }
  function pokaz() {
    let h = location.hash.slice(1), e = null, m;
    if ((m = h.match(/^etap-(\d)$/)) && LISTA[m[1] - 1]) h = 'rozdzial-' + LISTA[m[1] - 1].id; // adresy z pierwszej wersji
    if (h.startsWith('przyklad-')) { e = przyklad(h.slice(9)); if (e) h = 'rozdzial-' + e.r.id; }
    const r = h.startsWith('rozdzial-') ? znajdz(h.slice(9)) : null, tenSam = r && r === cur && $('strona').querySelector('.czolo');
    if ($('panel').open) $('panel').close();
    if (!tenSam) {
      stopy.forEach(s => s()); stopy = []; if (obserwator) obserwator.disconnect();
      obserwator = new ResizeObserver(w => w.forEach(x => x.target._rysuj && x.target._rysuj()));
      cur = r; document.body.classList.toggle('czytanie', !!r || h === 'slowniczek' || h === 'wzory');
      if (r) stronaRozdzialu(r);
      else if (h === 'slowniczek') strDodatku('Słowniczek', 'Pojęcia w kolejności alfabetycznej. Lista rośnie razem z książką.', 'pojecia', (q, r) => `<dt>${q[0]}</dt><dd>${q[1]}<br>${skad(r)}</dd>`);
      else if (h === 'wzory') strDodatku('Wzory', 'Wszystkie wzory w kolejności rozdziałów.', 'wzory', (q, r) => `<dt>${q[0]}</dt><dd><span class="wzor">${q[1]}</span><br>${skad(r)}</dd>`);
      else okladka();
    }
    $('gdzie').textContent = r ? `${r.nr}. ${r.nazwa}` : 'Sieci przez eksperymenty'; boki();
    if (e) $('ex-' + e.id).scrollIntoView(); else if (!tenSam || !e) scrollTo(0, 0);
  }
  function start() {
    wczytaj(); uloz();
    $('otworz-spis').onclick = () => $('panel').showModal(); $('zamknij-spis').onclick = () => $('panel').close();
    $('panel').onclick = ev => { if (ev.target === $('panel') || ev.target.closest('a')) $('panel').close(); };
    addEventListener('hashchange', pokaz);
    const hot = window.claude?.hot, ruszaj = d => { if (d && d.stany) for (const k in d.stany) if (STANY[k]) Object.assign(STANY[k], d.stany[k]); pokaz(); };
    hot?.snapshot?.(() => ({ stany: STANY })); if (hot?.ready) hot.ready(ruszaj); else ruszaj(hot?.data);
  }
  return { spis, rozdzial, start, lista: LISTA };
})();

const fs = require('fs'), path = require('path');
const { test, expect, url, fits } = require('./helpers');
const set = (p, id, o) => p.evaluate(([id, o]) => { for (const k in o) { const e = document.getElementById(`s-${id}-${k}`); e.value = o[k]; e.dispatchEvent(new Event('input')); } }, [id, o]);
const klik = async (p, id, napis, n = 1) => { for (let k = 0; k < n; k++) await p.locator('#ex-' + id).getByRole('button', { name: napis }).click(); };
const ile = (p, id, n) => expect(p.locator('#z-' + id + ' .zad.ok')).toHaveCount(n, { timeout: 40000 });
// K-03: rozwiązanie każdego zadania. Nowy przykład musi tu mieć swój wpis (pilnuje tego test poniżej).
const ROZWIAZANIA = {
  taksowka: async (p, i) => { await set(p, i, { a: 3, b: 8 }); await set(p, i, { a: 0, b: 10 }); },
  korki: async (p, i) => { await set(p, i, { a: 0, b: 23 }); await set(p, i, { a: 2.8, b: 9 }); },
  'mapa-bledu': async (p, i) => { await set(p, i, { a: 2.8, b: 9 }); await set(p, i, { a: 4.3, b: 0 }); },
  'zly-paragon': async (p, i) => { await set(p, i, { p: 30 }); await set(p, i, { p: 95 }); },
  piekarnia: async (p, i) => { await set(p, i, { p: 53 }); await klik(p, i, 'Odległość'); await set(p, i, { p: 45 }); await klik(p, i, 'Pieniądze'); await set(p, i, { p: 58 }); },
  'trzy-etapy': async (p, i) => { await klik(p, i, '3. Praca'); await klik(p, i, 'Od nowa'); await klik(p, i, 'Jeden krok', 8); await klik(p, i, '2. Sprawdzian'); await klik(p, i, '3. Praca'); await set(p, i, { x: 20 }); },
  bary: async (p, i) => { const dni = async n => { await klik(p, i, 'Run'); await expect(p.locator('#r-' + i)).toContainText(`Dzień ${n}`, { timeout: 40000 }); }; await dni(200); await set(p, i, { eps: 20 }); await dni(200); await set(p, i, { eps: 100 }); await dni(200); },
  'zakryte-slowo': async (p, i) => { await set(p, i, { ile: 1 }); await set(p, i, { ile: 10 }); await klik(p, i, 'na'); },
  'jaki-rodzaj': async (p, i) => { for (const t of ['Z podpisami', 'Bez podpisów', 'Dane podpisują się same', 'Z nagrodami', 'Z podpisami', 'Z nagrodami', 'Dane podpisują się same', 'Bez podpisów']) { await klik(p, i, t); await klik(p, i, 'Następna karta'); } },
  kulka: async (p, i) => { await set(p, i, { tempo: .1 }); await klik(p, i, 'Jeden krok', 4); await klik(p, i, 'Od nowa'); await set(p, i, { tempo: .25 }); await klik(p, i, 'Jeden krok', 9); },
  gratis: async (p, i) => { await klik(p, i, /Zagięcie/); await set(p, i, { a: 4, b: -12 }); await set(p, i, { a: -2, b: 10 }); },
  ulozenia: async (p, i) => { await set(p, i, { a: 2, b: -4 }); await klik(p, i, 'W lewo, w górę'); await set(p, i, { a: 1, b: 3, v: -1 }); await set(p, i, { a: 0, b: 3, v: 1 }); },
  'dwie-proste': async (p, i) => { await set(p, i, { a2: -2 }); await klik(p, i, 'Od nowa'); await klik(p, i, 'Weź większą'); await set(p, i, { b2: 0 }); await set(p, i, { a1: 0, b1: 0 }); },
  doplata: async (p, i) => { await set(p, i, { a: 2, b: 10, w: 2, c: -8 }); await set(p, i, { a: 4, b: 2, w: -2, c: 8 }); },
  limit: async (p, i) => { await set(p, i, { b1: -2, v1: 5, b2: -6, v2: -5 }); },
  daszek: async (p, i) => { await set(p, i, { b1: -2, v1: 5, b2: -6, v2: -10 }); },
  'dowolne-kolano': async (p, i) => { await set(p, i, { k: 5, v1: 1, v2: 1, c: 0 }); await klik(p, i, 'Cel: droższa taryfa'); await set(p, i, { k: 4, v1: -2, v2: 4, c: 18 }); },
  ogniwa: async (p, i) => { await klik(p, i, 'Jeden krok nauki', 12); await klik(p, i, 'Od nowa'); await set(p, i, { x: 1 }); },
  parasol: async (p, i) => { await set(p, i, { b: -5 }); await set(p, i, { w2: 1, b: -12 }); },
  rower: async (p, i) => { await set(p, i, { t: 15 }); await set(p, i, { w2: 0 }); await set(p, i, { b: -10 }); },
  spam: async (p, i) => { await set(p, i, { w1: 1, w2: 0, w3: 4, w4: -5, b: -4 }); },
  egzamin: async (p, i) => { await set(p, i, { a: 1.5, b: -6 }); await set(p, i, { a: 0, b: 0 }); },
  kara: async (p, i) => { await set(p, i, { p: 99 }); await klik(p, i, 'Było sucho'); },
  'dwa-gatunki': async (p, i) => { await set(p, i, { d: 44, w: 18 }); await klik(p, i, 'Run'); await expect(p.locator('#r-' + i)).toContainText('Kroki: 300', { timeout: 40000 }); },
  schody: async (p, i) => { await set(p, i, { v1: 1 }); await set(p, i, { b2: -1, v2: -2 }); },
  pokoj: async (p, i) => { await set(p, i, { t: 23, w: 55 }); await set(p, i, { w: 60 }); },
  kawiarnia: async (p, i) => { await set(p, i, { h: 11, d: 6 }); await set(p, i, { h: 13.5, d: 3 }); },
  'uczy-sie': async (p, i) => { await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(1, { timeout: 40000 }); await klik(p, i, 'Pauza'); await klik(p, i, 'Kwiat'); await set(p, i, { H: 2 }); await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(2, { timeout: 40000 }); },
  'plan-na-kartce': async (p, i) => { await set(p, i, { tel: 12, rek: 15 }); await set(p, i, { q: 40, tel: 6, rek: 30 }); },
  'zbierz-i-podziel': async (p, i) => { await klik(p, i, 'Tylko spokojne godziny'); await klik(p, i, 'Cały miesiąc'); await set(p, i, { nau: 40, wal: 30 }); },
  'kiedy-przestac': async (p, i) => { await set(p, i, { k: 600 }); await klik(p, i, 'Wróć do najlepszego kroku'); await klik(p, i, 'Inne paczki'); await set(p, i, { k: 600 }); },
  przypadki: async (p, i) => { for (const t of ['Za krótka nauka', 'Brak ważnej cechy', 'Za długa nauka', 'Za mało paczek', 'Błędne podpisy']) await klik(p, i, t); },
  'sprawdzian-i-decyzja': async (p, i) => { await set(p, i, { prog: 20 }); await klik(p, i, 'Otwórz sprawdzian'); },
  'model-w-pracy': async (p, i) => { await set(p, i, { m: 8 }); await klik(p, i, 'Zbierz nowe dane'); await set(p, i, { m: 12 }); },
  ubranie: async (p, i) => { await set(p, i, { t: 30, c: 0 }); await set(p, i, { t: 22, c: 6 }); },
  'trzy-gatunki': async (p, i) => { await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(1, { timeout: 40000 }); await klik(p, i, 'Płetwa i masa'); await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(2, { timeout: 40000 }); },
  klienci: async (p, i) => { await set(p, i, { x1: 4, y1: 14, x2: 17, y2: 19, x3: 7, y3: 58 }); },
  'bez-podpisow': async (p, i) => { await klik(p, i, 'Run'); await expect(p.locator('#r-' + i)).toContainText('Koniec', { timeout: 40000 }); await klik(p, i, 'Odsłoń gatunki'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(2); await set(p, i, { k: 5 }); await klik(p, i, 'Run'); await expect(p.locator('#r-' + i)).toContainText('Koniec', { timeout: 60000 }); },
  'pelny-krok': async (p, i) => { await klik(p, i, 'Dalej', 3); await klik(p, i, 'Od nowa'); await set(p, i, { tempo: .1 }); await klik(p, i, 'Cały obrót'); await klik(p, i, 'Od nowa'); await set(p, i, { tempo: .015 }); await klik(p, i, 'Cały obrót', 5); },
  'liczba-wag': async (p, i) => { await set(p, i, { we: 2, sz: 4, war: 1, wy: 1 }); await set(p, i, { sz: 1024, war: 2 }); },
  'uwaga-na-liczbach': async (p, i) => { await klik(p, i, 'zardzewiały zamek'); await klik(p, i, 'królewski zamek'); },
  'liczby-llm': async (p, i) => { await klik(p, i, 'GPT-3'); await set(p, i, { d: 64, L: 1 }); },
  'os-czasu': async (p, i) => { await klik(p, i, 'Budowa sieci'); await klik(p, i, 'Później', 6); await klik(p, i, 'Matematyka i uczenie'); await klik(p, i, 'Później', 5); },
  perceptron: async (p, i) => { await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(1, { timeout: 40000 }); await klik(p, i, 'Schody (XOR)'); await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(2, { timeout: 60000 }); },
  zgadywanie: async (p, i) => { await set(p, i, { p: 3 }); await set(p, i, { t: 3 }); },
  uprzedzenia: async (p, i) => { await set(p, i, { u: 3 }); await klik(p, i, 'Zna też odmianę'); },
  'prawo-skali': async (p, i) => { await set(p, i, { e: 0, d: 7 }); },
  'trzy-miary': async (p, i) => { await set(p, i, { n: 0 }); await klik(p, i, 'Odległość'); await set(p, i, { n: 4, a: .5 }); await klik(p, i, 'Kwadrat'); await klik(p, i, 'Kara za procenty'); const dno = +(await p.locator('#r-' + i).innerText()).match(/a = (\S+), błąd/)[1].replace(',', '.'); await set(p, i, { a: dno }); },
  styczna: async (p, i) => { await set(p, i, { h: .02 }); await set(p, i, { a: .4, h: 1.2 }); await set(p, i, { a: .5 }); },
  'we-mgle': async (p, i) => { await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(1, { timeout: 40000 }); await klik(p, i, 'Od nowa'); await set(p, i, { tempo: .25 }); await klik(p, i, 'Jeden krok', 2); await klik(p, i, 'Od nowa'); await set(p, i, { tempo: .6 }); await klik(p, i, 'Jeden krok', 3); },
  misa: async (p, i) => { await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(1, { timeout: 40000 }); await klik(p, i, 'w calach'); await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(2, { timeout: 40000 }); },
  'dwie-warstwy': async (p, i) => { await set(p, i, { w: -.7, v: -.7 }); await klik(p, i, 'Z kolanem'); await set(p, i, { w: 1, v: 1 }); await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(3, { timeout: 40000 }); },
  'ile-wag': async (p, i) => { for (const t of ['2 wagi', '109 wag', 'miliardy', '3 wagi']) await klik(p, i, t); await set(p, i, { w1: .85, w2: .05, w3: 0 }); },
  'dwa-dywany': async (p, i) => { await set(p, i, { u: 0, v: 0 }); await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(2, { timeout: 40000 }); },
  skok: async (p, i) => { await klik(p, i, 'Jeden ruch'); await klik(p, i, 'Dwie warstwy'); await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(2, { timeout: 40000 }); await p.locator('#g-' + i).scrollIntoViewIfNeeded(); const m = await p.locator('#g-' + i).boundingBox(); await p.mouse.click(m.x + m.width * .87, m.y + m.height * .3); await klik(p, i, 'Run'); await expect(p.locator('#z-' + i + ' .zad.ok')).toHaveCount(3, { timeout: 40000 }); },
  przekroj: async (p, i) => { await set(p, i, { L: 0 }); await set(p, i, { L: 4 }); for (let k = 0; k < 12 && await p.locator('#z-' + i + ' .zad.ok').count() < 2; k++) await klik(p, i, 'Inny start'); },
  'miska-wymiary': async (p, i) => { await set(p, i, { z: 1.2 }); await set(p, i, { s: 2, tempo: .6 }); await klik(p, i, 'Run'); await ile(p, i, 3); },
  plaskowyze: async (p, i) => { await klik(p, i, 'Run'); await ile(p, i, 1); await klik(p, i, 'Kolano z przeciekiem'); await klik(p, i, 'Run'); await ile(p, i, 2); await klik(p, i, 'Krzywa S'); await set(p, i, { w1: 1.2 }); },
  blizniaczki: async (p, i) => { await set(p, i, { w1: -.4 }); await klik(p, i, 'Run'); await ile(p, i, 1); await set(p, i, { a: 2.6 }); await set(p, i, { a: -.5 }); },
  'dwie-glebokosci': async (p, i) => { await klik(p, i, 'Puść 30 kulek'); await ile(p, i, 1); await set(p, i, { p: .25 }); await set(p, i, { a: 1.5, b: 1.5, p: .5 }); },
  'las-misek': async (p, i) => { await set(p, i, { R: 3 }); await set(p, i, { R: 1.5, v: 0 }); await set(p, i, { v: .6 }); },
  zamienione: async (p, i) => { await set(p, i, { w1: 1, w2: -1 }); await klik(p, i, 'Run'); await ile(p, i, 1); await set(p, i, { a: -2, b: 2 }); await set(p, i, { a: .5, b: .5 }); },
  'cztery-miski': async (p, i) => { await klik(p, i, 'Run'); await ile(p, i, 1); await set(p, i, { a: 1.7, b: 1.7, p: .5, r: .5 }); await klik(p, i, 'Wybiera tylko'); },
  pudelko: async (p, i) => { await set(p, i, { w1: .2, w2: .3 }); await klik(p, i, 'Run'); await ile(p, i, 1); await set(p, i, { R: 2.2 }); },
  morze: async (p, i) => { await set(p, i, { w1: 0, w2: 8 }); await set(p, i, { w1: 1, w2: 0 }); await klik(p, i, 'Run'); await ile(p, i, 2); },
  skroty: async (p, i) => { await set(p, i, { L: 12 }); for (let k = 0; k < 12 && await p.locator('#z-' + i + ' .zad.ok').count() < 1; k++) await klik(p, i, 'Inny start'); await klik(p, i, 'Ze skrótami'); },
  dolem: async (p, i) => { await set(p, i, { t: .5 }); await klik(p, i, 'Łukiem'); },
  'jeden-neuron': async (p, i) => { await set(p, i, { w1: 1, w2: .5, b: -6 }); await set(p, i, { w1: -1, w2: 0, b: 2.4 }); await klik(p, i, 'Z boku'); await klik(p, i, 'Z góry'); },
  'rysunek-w-siec': async (p, i) => { await set(p, i, { k: 1 }); await set(p, i, { rx: 2, ry: 2.2 }); await set(p, i, { k: 2 }); await set(p, i, { rx: 5.2, ry: 2.2 }); await set(p, i, { k: 3 }); await set(p, i, { rx: 3.5, ry: 5.2 }); await klik(p, i, 'Czworokąt'); },
  'punkt-przez-siec': async (p, i) => { await klik(p, i, 'Następny punkt', 12); },
  'niech-sama': async (p, i) => { await klik(p, i, 'Run'); await ile(p, i, 2); await klik(p, i, 'Pauza'); await set(p, i, { H: 1 }); await klik(p, i, '20 prób'); await set(p, i, { H: 4 }); await klik(p, i, '20 prób'); },
  'prawdziwe-osie': async (p, i) => { await set(p, i, { x: 3.5, y: 3.4 }); await klik(p, i, 'Wypiek chleba'); await klik(p, i, 'Samogłoski'); },
  zlozenie: async (p, i) => { await set(p, i, { x: 1, a: 2, b: 1 }); await klik(p, i, 'max(0; u)'); await set(p, i, { b: -3 }); },
  'cala-siec': async (p, i) => { await klik(p, i, 'Dalej', 10); await set(p, i, { r: 2 }); await klik(p, i, 'Dalej'); await klik(p, i, 'Cały krok nauki', 10); await ile(p, i, 3); },
  drogi: async (p, i) => { await set(p, i, { j: 2 }); await set(p, i, { j: 1, v1: -1 }); },
  zgiecia: async (p, i) => { await set(p, i, { z: 0 }); await set(p, i, { z: 4 }); await set(p, i, { z: -2 }); },
  gasnie: async (p, i) => { await set(p, i, { L: 12 }); await set(p, i, { L: 15 }); await klik(p, i, 'ReLU'); },
  wyscig: async (p, i) => { await klik(p, i, 'Run'); await ile(p, i, 1); await set(p, i, { L: 5 }); await klik(p, i, 'Run'); await ile(p, i, 2); },
  drabina: async (p, i) => { await klik(p, i, 'Szczebel wyżej', 9); await ile(p, i, 1); await set(p, i, { sz: 7 }); await klik(p, i, 'Zabierz neuron'); await set(p, i, { x1: 5, x2: 15 }); await ile(p, i, 2); await set(p, i, { sz: 9 }); await set(p, i, { x1: 35, x2: 90 }); },
  zalamania: async (p, i) => { await klik(p, i, 'Parking'); await set(p, i, { n: 2 }); await klik(p, i, 'Klienci w sklepie'); await set(p, i, { n: 5 }); await klik(p, i, 'Temperatura w dobie'); await set(p, i, { n: 8 }); },
  'ile-naprawde': async (p, i) => { for (const n of ['Parasol', 'Leki', 'Pokój', 'Maszyna']) { await klik(p, i, n); await klik(p, i, 'Run'); await expect(p.locator('#r-' + i)).toContainText(/więcej prawie nic|Zyskuje do końca/, { timeout: 60000 }); } },
  'dobierz-siec': async (p, i) => { for (const [we, h1, h2, wy] of [[1, 0, 0, 1], [1, 2, 0, 1], [3, 0, 0, 1], [1, 2, 0, 1], [2, 4, 0, 1], [2, 2, 0, 1], [2, 0, 0, 3], [2, 8, 2, 1]]) { await set(p, i, { we, h1, h2, wy }); await klik(p, i, 'Sprawdź'); await expect(p.locator('#r-' + i)).toContainText('Dobrze.'); await klik(p, i, 'Następny problem'); } },
  odcinek: async (p, i) => { await set(p, i, { l: 2, p: 5, x: 3 }); await klik(p, i, 'Bez zgięć'); await set(p, i, { x: -4 }); await klik(p, i, 'Z kolanami'); await set(p, i, { p: 1 }); },
  trojkat: async (p, i) => { await set(p, i, { x: 0, y: -2 }); await klik(p, i, 'Bez zgięć'); await set(p, i, { v1: 3, v2: 0, v3: 0 }); },
  boki: async (p, i) => { await set(p, i, { n: 3 }); await set(p, i, { n: 16 }); await klik(p, i, 'Bez zgięć'); },
  'dwie-figury': async (p, i) => { await klik(p, i, 'A bez B'); await set(p, i, { bx: -.4, by: 0, br: .8, x: -.4, y: 0 }); await klik(p, i, 'A lub B'); await set(p, i, { bx: 2.2, br: .5 }); await klik(p, i, 'Bez zgięć'); },
  pojedynek: async (p, i) => { await klik(p, i, 'Run'); await ile(p, i, 1); await klik(p, i, 'Ramka'); await set(p, i, { L: 2 }); await klik(p, i, 'Run'); await ile(p, i, 2); },
};
const lista = (p, dodatki) => p.evaluate(d => (d ? Ksiazka.dodatki : Ksiazka.lista).map(r => ({ id: r.id, nr: r.nr, nazwa: r.nazwa, gotowy: r.gotowy, wymaga: r.wymaga, plan: r.planowane.length, przyklady: r.gotowe.map(e => ({ id: e.id, nr: e.nr, nazwa: e.nazwa, zadania: e.zadania.length })) })), dodatki);

for (const [id, rozwiaz] of Object.entries(ROZWIAZANIA)) test(`przykład ${id}: zadania da się rozwiązać`, async ({ page }) => {
  await page.goto(url('index.html') + '#przyklad-' + id);
  const box = page.locator('#ex-' + id), ile = [...await lista(page), ...await lista(page, true)].flatMap(r => r.przyklady).find(e => e.id === id).zadania;
  await expect(box.locator('.zad')).toHaveCount(ile); await expect(box.locator('.zad.ok')).toHaveCount(0);
  await rozwiaz(page, id); await expect(box.locator('.zad.ok')).toHaveCount(ile);
  await page.reload(); await expect(box.locator('.zad.ok')).toHaveCount(ile); // postęp zostaje
});
test('spójność książki', async ({ page }) => {
  await page.goto(url('index.html')); const r = await lista(page), ids = r.map(x => x.id), ex = [...r, ...await lista(page, true)].flatMap(x => x.przyklady.map(e => e.id));
  expect(r).toHaveLength(19); expect(new Set(ids).size).toBe(ids.length); expect(new Set(ex).size).toBe(ex.length);
  r.forEach((x, i) => x.wymaga.forEach(w => { expect(ids, `${x.id} wymaga ${w}`).toContain(w); expect(ids.indexOf(w), `${w} musi być przed ${x.id}`).toBeLessThan(i); })); // K-01
  r.filter(x => x.gotowy).forEach(x => { expect(x.przyklady.length).toBeGreaterThan(0); x.wymaga.forEach(w => expect(r.find(y => y.id === w).gotowy).toBe(true)); });
  expect(ex.sort()).toEqual(Object.keys(ROZWIAZANIA).sort());
  const pliki = fs.readdirSync(path.join(__dirname, '../site/rozdzialy')).filter(n => /^\d/.test(n)), html = fs.readFileSync(path.join(__dirname, '../site/index.html'), 'utf8');
  pliki.forEach(n => expect(html).toContain(`rozdzialy/${n}`));
});
test('każdy rozdział się otwiera i mieści na ekranie', async ({ page }) => {
  await page.goto(url('index.html')); await fits(page);
  for (const r of await lista(page)) {
    await page.goto(url('index.html') + '#rozdzial-' + r.id);
    await expect(page.locator('.czolo h1')).toHaveText(r.nazwa); await expect(page.locator('.ex')).toHaveCount(r.przyklady.length); await expect(page.locator('.kolejne li')).toHaveCount(r.plan);
    await fits(page);
  }
});
test('odnośniki wewnątrz książki prowadzą do istniejących miejsc', async ({ page }) => {
  await page.goto(url('index.html')); const r = await lista(page);
  await page.goto(url('index.html') + '#slowniczek'); const pojecia = await page.locator('.haslo').evaluateAll(l => l.map(x => '#pojecie-' + x.id.slice(2)));
  const znane = new Set([...(await lista(page, true)).flatMap(x => x.przyklady.map(e => '#przyklad-' + e.id)), '#spis', '#slowniczek', '#wzory', '#matematyka', '#krajobraz', '#miski', '#kolka', '#drabina', '#figury', '#wstecz', '#aktywacje', '#historia', '#perspektywy', '#etapy', '#literatura', ...r.filter(x => x.gotowy).map(x => '#matematyka-' + x.id), ...pojecia, ...r.map(x => '#rozdzial-' + x.id), ...r.flatMap(x => x.przyklady.map(e => '#przyklad-' + e.id))]);
  for (const h of ['#spis', '#slowniczek', '#wzory', '#matematyka', '#krajobraz', '#miski', '#kolka', '#drabina', '#figury', '#wstecz', '#aktywacje', '#historia', '#perspektywy', '#etapy', '#literatura', ...r.map(x => '#rozdzial-' + x.id)]) {
    await page.goto(url('index.html') + h);
    for (const a of await page.locator('a[href^="#"]').evaluateAll(l => l.map(x => x.getAttribute('href')))) expect(znane, `${h} → ${a}`).toContain(a);
  }
});
test('spis treści: panel na telefonie, spis z boku na komputerze', async ({ page }) => {
  await page.goto(url('index.html') + '#rozdzial-prosta'); let spis = page.locator('#bok');
  if (await page.locator('#otworz-spis').isVisible()) { await page.click('#otworz-spis'); spis = page.locator('#panel-spis'); }
  await spis.getByRole('link', { name: /Kolano/ }).click();
  await expect(page.locator('.czolo h1')).toHaveText('Kolano'); await expect(page.locator('#panel')).not.toBeVisible();
  await page.goBack(); await expect(page.locator('.czolo h1')).toHaveText('Prosta');
});
test('odnośnik do przykładu przewija do niego', async ({ page }) => {
  await page.goto(url('index.html')); await page.locator('.przyklady a', { hasText: 'Daszek' }).click();
  await expect(page.locator('#ex-daszek')).toBeInViewport(); expect(await page.evaluate(() => scrollY)).toBeGreaterThan(300);
});
test('szukanie w spisie', async ({ page }) => {
  await page.goto(url('index.html')); await page.fill('#szukaj', 'taksówk'); await expect(page.locator('.wiersz:visible')).toHaveCount(1);
  await page.fill('#szukaj', 'xyz'); await expect(page.locator('#brak')).toBeVisible(); await expect(page.locator('.wiersz:visible')).toHaveCount(0);
  await page.fill('#szukaj', ''); await expect(page.locator('.wiersz:visible')).toHaveCount(19);
});
test('odpowiedzi i podpowiedzi są schowane', async ({ page }) => {
  await page.goto(url('index.html') + '#rozdzial-prosta'); await expect(page.locator('.ex details[open]')).toHaveCount(0);
  await expect(page.locator('.ex .g + .pyt + details p')).not.toBeVisible();
});
test('postęp i adresy z pierwszej wersji kursu nadal działają', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('kurs-ok', '{"0-0":1,"4-1":1}'));
  await page.goto(url('index.html') + '#etap-5');
  await expect(page.locator('.czolo h1')).toHaveText('Suma neuronów'); await expect(page.locator('#ex-daszek .zad.ok')).toHaveCount(1); await expect(page.locator('#ex-limit .zad.ok')).toHaveCount(0);
});
test('Run rusza, zatrzymuje się i nie działa po zmianie rozdziału', async ({ page }) => {
  await page.goto(url('index.html') + '#przyklad-kulka'); await klik(page, 'kulka', 'Run'); await expect(page.locator('#r-kulka')).toContainText(/Zrobione kroki: [2-9]/);
  await klik(page, 'kulka', 'Pauza'); await expect(page.locator('#ex-kulka').getByRole('button', { name: 'Run' })).toBeVisible();
  await klik(page, 'kulka', 'Run'); await page.goto(url('index.html') + '#rozdzial-prosta'); await page.waitForTimeout(700); await expect(page.locator('.czolo h1')).toHaveText('Prosta');
});
test('wzór z łańcucha zgadza się ze sprawdzeniem przez trącenie', async ({ page }) => {
  await page.goto(url('index.html') + '#przyklad-ogniwa');
  const t = (await page.locator('#r-ogniwa').innerText()).replace(/−/g, '-').replace(/,/g, '.');
  const wzor = +t.match(/Nachylenia: w (-?[\d.]+\d)/)[1], tracenie = +t.match(/trąceniem w o 0\.001: (-?[\d.]+)/)[1];
  expect(wzor).toBe(-96); expect(Math.abs(wzor - tracenie)).toBeLessThan(.3);
});
test('dotknięcie mapy przenosi punkt', async ({ page }) => {
  await page.goto(url('index.html') + '#przyklad-parasol'); await page.locator('#g-parasol').scrollIntoViewIfNeeded(); const przed = await page.locator('#r-parasol').innerText();
  const m = await page.locator('#g-parasol').boundingBox(); await page.mouse.click(m.x + m.width * .45, m.y + m.height * .4);
  expect(await page.locator('#r-parasol').innerText()).not.toBe(przed);
});
test('dane pingwinów są kompletne', async ({ page }) => {
  await page.goto(url('index.html')); const n = await page.evaluate(() => [0, 1, 2].map(k => PINGWINY.filter(p => p[0] === k && p.length === 5 && p.every(Number.isFinite)).length));
  expect(n).toEqual([151, 68, 123]);
});
test('w pracy i na sprawdzianie waga stoi', async ({ page }) => {
  await page.goto(url('index.html') + '#przyklad-trzy-etapy'); await klik(page, 'trzy-etapy', 'Run'); await page.waitForTimeout(900);
  await klik(page, 'trzy-etapy', '3. Praca'); const waga = () => page.locator('#g-trzy-etapy-droga').textContent(), w = await waga();
  await page.waitForTimeout(900); await set(page, 'trzy-etapy', { x: 12 }); expect(await waga()).toBe(w);
  await expect(page.locator('#ex-trzy-etapy').getByRole('button', { name: 'Run' })).toHaveCount(0);
});
test('każdy przykład mówi, który to etap', async ({ page }) => {
  await page.goto(url('index.html')); const r = await page.evaluate(() => Ksiazka.lista.filter(x => x.gotowy).map(x => x.id));
  for (const id of r) { await page.goto(url('index.html') + '#rozdzial-' + id); for (const t of await page.locator('.etap').allInnerTexts()) expect(t).not.toContain('undefined'); expect(await page.locator('.etap').count()).toBe(await page.locator('.ex').count()); }
});
test('K-14: matematyka i słownik obejmują każdy gotowy rozdział', async ({ page }) => {
  await page.goto(url('index.html')); const r = (await lista(page)).filter(x => x.gotowy);
  for (const x of r) {
    await page.goto(url('index.html') + '#matematyka-' + x.id); await expect(page.locator('#mat h3').first()).toBeAttached(); await expect(page.locator('#mat')).toBeInViewport();
    expect(await page.locator('.nowe dt').count()).toBeGreaterThan(0); expect(await page.locator('.nowe dt:not(:has(span))').count(), `${x.id}: pojęcie bez nazwy angielskiej`).toBe(0);
  }
  await page.goto(url('index.html') + '#slowniczek'); const id = await page.locator('.haslo').evaluateAll(l => l.map(x => x.id)); expect(new Set(id).size).toBe(id.length);
});
test('numery rozdziałów w odnośnikach się zgadzają', async ({ page }) => {
  await page.goto(url('index.html')); const r = await lista(page), nr = Object.fromEntries(r.map(x => [x.id, String(x.nr)]));
  for (const h of ['#matematyka', '#wzory', '#historia', '#perspektywy']) { await page.goto(url('index.html') + h); for (const [a, t] of await page.locator('#strona a').evaluateAll(l => l.map(x => [x.getAttribute('href'), x.textContent]))) if (/^\d+$/.test(t)) expect(nr[a.replace(/^#[a-z]+-/, '')], a).toBe(t); }
});
// K-01: słowo nie pojawia się przed rozdziałem, który je wprowadza. Wyjątek: akapit z odnośnikiem do tego rozdziału.
test('pojęcia pojawiają się dopiero po wprowadzeniu', async ({ page }) => {
  const RDZENIE = { gradient: 'krok', pochodn: 'krok', relu: 'kolano', 'aktywacj': 'kolano', 'warstw': 'suma', propagac: 'lancuch', 'łańcuchow': 'lancuch', klasyfik: 'dwie-cechy', 'skalarn': 'dwie-cechy', wektor: 'dwie-cechy', sigmoid: 'procenty', logarytm: 'procenty', logit: 'procenty', entropi: 'procenty', xor: 'warstwy', macierz: 'warstwy', softmax: 'wiele-odpowiedzi', 'one-hot': 'wiele-odpowiedzi', 'k-średnich': 'grupowanie', nadzor: 'rodzaje', wzmocnieni: 'rodzaje' };
  await page.goto(url('index.html')); const r = await lista(page), poz = Object.fromEntries(r.map((x, i) => [x.id, i])), zle = [];
  for (const x of r.filter(x => x.gotowy)) {
    await page.goto(url('index.html') + '#rozdzial-' + x.id);
    const akapity = await page.locator('.tekst:not(.czolo) :is(p,li,td,h2,h3), .ex p, .lead').evaluateAll(l => l.filter(e => !e.closest('.kolejne')).map(e => [e.textContent.toLowerCase(), [...e.querySelectorAll('a')].map(a => a.getAttribute('href')).join(' ')]));
    for (const [t, a] of akapity) for (const k in RDZENIE) if (poz[x.id] < poz[RDZENIE[k]] && new RegExp('(^|[^a-ząćęłńóśźż])' + k).test(t) && !a.includes(RDZENIE[k])) zle.push(`${x.id}: „${k}” w: ${t.slice(0, 90)}`);
  }
  expect(zle).toEqual([]);
});
test('słownik: szukanie po polsku i po angielsku', async ({ page }) => {
  await page.goto(url('index.html') + '#slowniczek'); await page.fill('#szukaj-p', 'learning rate'); await expect(page.locator('.haslo:visible')).toHaveCount(1);
  await page.fill('#szukaj-p', 'xyz'); await expect(page.locator('#brak-p')).toBeVisible();
  await page.goto(url('index.html') + '#pojecie-softmax'); await expect(page.locator('#p-softmax')).toBeInViewport();
});
test('dodatki mieszczą się na ekranie', async ({ page }) => { for (const h of ['#matematyka', '#krajobraz', '#miski', '#kolka', '#drabina', '#figury', '#wstecz', '#aktywacje', '#historia', '#perspektywy', '#etapy', '#literatura', '#slowniczek', '#wzory']) { await page.goto(url('index.html') + h); await expect(page.locator('.czolo h1')).toBeVisible(); await fits(page); } });
test('oś czasu jest po kolei, a każdy gotowy rozdział ma tło historyczne', async ({ page }) => {
  await page.goto(url('index.html') + '#historia'); const lata = await page.locator('.tekst table').last().locator('tr td:first-child').allInnerTexts();
  expect(lata.length).toBeGreaterThan(30); expect(lata).toEqual([...lata].sort((a, b) => a - b));
  for (const x of (await lista(page)).filter(x => x.gotowy)) { await page.goto(url('index.html') + '#rozdzial-' + x.id); await expect(page.locator('.tlo')).toHaveCount(1); }
});
test('miski: liczba i wymiary zgadzają się ze wzorami', async ({ page }) => {
  await page.goto(url('index.html') + '#miski'); const tekst = async id => (await page.locator('#r-' + id).innerText()).replace(/−/g, '-').replace(/,/g, '.');
  for (const [id, n] of [['miska-wymiary', 1], ['plaskowyze', 1], ['blizniaczki', 2], ['dwie-glebokosci', 2], ['zamienione', 2], ['cztery-miski', 4], ['morze', 1]]) expect(await tekst(id), id).toContain('Misek: ' + n + '\n');
  expect(+(await tekst('blizniaczki')).match(/A–B: ([\d.]+\d)/)[1]).toBeCloseTo(2 * Math.sqrt(1.5), 1);
  expect(+(await tekst('zamienione')).match(/A–B: ([\d.]+\d)/)[1]).toBeCloseTo(3 * Math.sqrt(2), 1);
  await klik(page, 'dwie-glebokosci', 'Puść 30 kulek'); await expect(page.locator('#r-dwie-glebokosci')).not.toContainText('jeszcze się toczy', { timeout: 20000 }); expect((await tekst('dwie-glebokosci')).match(/miska [AB]: \d+/g).reduce((a, t) => a + +t.split(': ')[1], 0)).toBe(30);
});
test('etapy: odhaczanie przesuwa miejsce, zapisuje się i widać je na okładce', async ({ page }) => {
  await page.goto(url('index.html') + '#etapy'); const tu = page.locator('.etapy [aria-current=step] h3'); await expect(tu).toHaveText('Prosta i błąd'); await expect(page.locator('.etapy>li')).toHaveCount(9);
  for (let k = 0; k < 2; k++) await page.locator('.etapy>li').first().locator('input').nth(k).check();
  await expect(tu).toHaveText('Schodzenie w dół'); await page.reload(); await expect(tu).toHaveText('Schodzenie w dół'); await fits(page);
  await page.goto(url('index.html') + '#spis'); await expect(page.locator('.okladka')).toContainText('Jesteś na etapie 2 z 9');
  await page.goto(url('index.html') + '#etapy'); await page.locator('.etapy>li').first().locator('input').first().uncheck(); await expect(tu).toHaveText('Prosta i błąd');
  const brak = await page.evaluate(() => { const id = Ksiazka.lista.map(r => r.id), jest = [...document.querySelectorAll('.mt a')].map(a => a.getAttribute('href').replace('#rozdzial-', '')); return id.filter(i => !jest.includes(i)); }); expect(brak).toEqual([]);
});
test('literatura zbiera źródła z pozostałych stron', async ({ page }) => {
  await page.goto(url('index.html') + '#literatura'); for (const t of ['Historia i ludzie', 'Krajobraz błędu', 'Miski błędu', 'Problemy i perspektywy']) await expect(page.locator('#strona h3', { hasText: t })).toHaveCount(1);
});
test('propagacja wsteczna: macierze, drogi i trącenie dają to samo', async ({ page }) => {
  await page.goto(url('index.html') + '#przyklad-drogi');
  for (const i of [1, 2]) for (const j of [1, 2, 3]) { await set(page, 'drogi', { i, j }); const t = (await page.locator('#r-drogi').innerText()).replace(/−/g, '-').replace(/,/g, '.'), suma = +t.match(/= (-?[\d.]+)\s+W tabeli/)[1]; expect(+t.match(/z macierzy: (-?[\d.]+)/)[1]).toBe(suma); expect(Math.abs(+t.match(/Trącenie wagi: (-?[\d.]+)/)[1] - suma)).toBeLessThan(.2); }
});
test('bez zgięć figura znika, a z kolanami zgadza się z prawdą', async ({ page }) => {
  await page.goto(url('index.html') + '#przyklad-trojkat'); const zle = async () => +(await page.locator('#r-trojkat').innerText()).match(/część mapy: (\d+)%/)[1];
  expect(await zle()).toBeLessThan(4); await klik(page, 'trojkat', 'Bez zgięć'); expect(await zle()).toBeGreaterThan(50);
});
test('drabina: ręczne wagi rozwiązują każdy problem, a bez nowego elementu sieć się myli', async ({ page }) => {
  await page.goto(url('index.html') + '#drabina');
  const r = await page.evaluate(() => Drabina.DR.map(d => { const W = structuredClone(d.W); d.bez[1](W); return [Drabina.pomylka(d, d.W), Drabina.pomylka(d, W)]; }));
  expect(r).toHaveLength(10); r.forEach(([z, bez], i) => { expect(z, `szczebel ${i + 1}`).toBeLessThan(1.5); expect(bez, `szczebel ${i + 1} bez elementu`).toBeGreaterThan(.8); });
  const l = await page.evaluate(() => Object.entries(Drabina.KRZ).filter(q => q[1].min).map(([k, q]) => [Drabina.lamana(k, q.min).blad, q.min > 1 ? Drabina.lamana(k, q.min - 1).blad : 1])); l.forEach(([a, b]) => { expect(a).toBeLessThan(.001); expect(b).toBeGreaterThan(.1); });
});
test('koniec nauki: na nauce błąd spada dalej, na walidacji rośnie', async ({ page }) => {
  await page.goto(url('index.html') + '#przyklad-kiedy-przestac'); const bledy = async () => { const t = (await page.locator('#r-kiedy-przestac').innerText()).replace(/,/g, '.'); return [+t.match(/Nauka \(80 paczek\): ([\d.]+)/)[1], +t.match(/Walidacja \(60 paczek\): ([\d.]+)/)[1]]; };
  await set(page, 'kiedy-przestac', { k: 600 }); const koniec = await bledy(); await klik(page, 'kiedy-przestac', 'Wróć do najlepszego kroku'); const najlepszy = await bledy();
  expect(koniec[0]).toBeLessThan(najlepszy[0]); expect(koniec[1]).toBeGreaterThan(2 * najlepszy[1]);
});
test('sprawdzian otwiera się raz i zamyka próg', async ({ page }) => {
  await page.goto(url('index.html') + '#przyklad-sprawdzian-i-decyzja'); await set(page, 'sprawdzian-i-decyzja', { prog: 20 }); await klik(page, 'sprawdzian-i-decyzja', 'Otwórz sprawdzian');
  await expect(page.locator('#s-sprawdzian-i-decyzja-prog')).not.toBeVisible(); await expect(page.locator('#ex-sprawdzian-i-decyzja').getByRole('button', { name: 'Otwórz sprawdzian' })).not.toBeVisible();
});

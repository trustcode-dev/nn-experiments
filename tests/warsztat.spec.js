const { test, expect, url, fits } = require('./helpers');
const suwak = (p, id, v) => p.evaluate(([i, w]) => { const e = document.getElementById(i); e.value = w; e.dispatchEvent(new Event('input')); }, [id, v]);
const naucz = async p => { await p.click('#ucz'); await expect(p.locator('#stan')).toContainText('Koniec', { timeout: 60000 }); };
const uklad = (p, n) => p.locator('#uklady').getByRole('button', { name: n, exact: true }).click();

test('nachylenia zgadzają się z pomiarem dla każdego typu odpowiedzi i zgięcia', async ({ page }) => {
  await page.goto(url('warsztat.html'));
  const r = await page.evaluate(() => {
    let naj = 0;
    for (const [zad, k] of [['norma', 1], ['gatunki', 4], ['rachunek', 1]]) for (const akt of ['tangens', 'sigmoida', 'brak', 'kolano']) {
      const D = Warsztat.dane({ zad, n: 3, k: 4, ile: 40, szum: 10, ziarno: 2 }).nauka, net = Warsztat.nowaSiec([3, 5, 4, k], akt, Warsztat.ZAD[zad].typ, 3), G = net.nachylenia(D).map(g => g.slice()), h = 1e-6;
      net.W.forEach((w, q) => { for (let i = 0; i < w.length; i++) { const s = w[i]; w[i] = s + h; const a = net.strata(D); w[i] = s - h; const b = net.strata(D); w[i] = s; naj = Math.max(naj, Math.abs((a - b) / 2 / h - G[q][i])); } });
    }
    return naj;
  });
  expect(r).toBeLessThan(1e-5);
});

test('zestawy mają 60, 20 i 20 procent i się nie powtarzają', async ({ page }) => {
  await page.goto(url('warsztat.html'));
  const r = await page.evaluate(() => Object.keys(Warsztat.ZAD).map(zad => { const D = Warsztat.dane({ zad, n: 4, k: 3, ile: 500, szum: 0, ziarno: 1 }); return [D.nauka.length, D.walidacja.length, D.test.length, new Set([...D.nauka, ...D.walidacja, ...D.test].map(d => d.x.join())).size]; }));
  r.forEach(q => expect(q).toEqual([300, 100, 100, 500]));
});

for (const [nazwa, wynik] of [['Światło na schodach', 'Działa'], ['Pechowy start', 'Nie działa'], ['To samo bez warstwy', 'Nie działa'], ['Jeden neuron wystarczy', 'Działa'], ['Uczy się na pamięć', 'Nie działa'], ['Pięć gatunków', 'Działa'], ['Rachunek w złotych', 'Działa'], ['Cztery czujniki', 'Działa'], ['Osiem czujników', 'Nie działa']])
  test(`układ „${nazwa}”: ${wynik}`, async ({ page }) => {
    await page.goto(url('warsztat.html')); await uklad(page, nazwa); await expect(page.locator('#test')).toBeDisabled();
    await naucz(page); await page.click('#test'); await expect(page.locator('.werdykt')).toContainText(new RegExp('^' + wynik));
    if (nazwa === 'To samo bez warstwy') await expect(page.locator('#wynik-testu')).toContainText('Dodaj warstwę');
    if (nazwa === 'Uczy się na pamięć') await expect(page.locator('#wynik-testu .pas').first()).toContainText(/(9\d|100)%/);
    await page.click('#prawda'); await expect(page.locator('#partia-stan')).toContainText('z 10'); await fits(page);
  });

test('suwaki budują sieć o wybranych rozmiarach', async ({ page }) => {
  await page.goto(url('warsztat.html'));
  await suwak(page, 's-n', 8); await suwak(page, 's-w', 4); for (let i = 0; i < 4; i++) await suwak(page, 's-w' + i, 16);
  await expect(page.locator('#licznik')).toContainText('= 977'); // 9·16 + 3·17·16 + 17
  await expect(page.locator('#siec [data-n]')).toHaveCount(65); await expect(page.locator('#suwaki-pracy label:visible')).toHaveCount(8); await fits(page);
  await page.click('#jedna'); await expect(page.locator('#stan')).toContainText('Epoka 1');
  await suwak(page, 's-w', 0); await expect(page.locator('#licznik')).toContainText('= 9'); await expect(page.locator('#stan')).toContainText('losowe');
  await page.locator('#zadania button', { hasText: 'Gatunki' }).click(); await suwak(page, 's-n', 1); await suwak(page, 's-k', 5); await page.click('#jedna'); await expect(page.locator('#siec [data-n]')).toHaveCount(5);
  await page.locator('#zadania button', { hasText: 'schodach' }).click(); await expect(page.locator('#s-n')).toHaveValue('2'); // ta reguła wymaga dwóch wejść
});

test('drugi sprawdzian na tych samych danych ostrzega', async ({ page }) => {
  await page.goto(url('warsztat.html')); await page.click('#jedna'); await page.click('#test'); await page.click('#jedna'); await page.click('#test');
  await expect(page.locator('#test-stan')).toContainText('2. sprawdzian'); await page.click('#nowe-dane'); await expect(page.locator('#test-stan')).not.toContainText('2. sprawdzian');
});

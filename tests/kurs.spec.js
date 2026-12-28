const { test, expect, url, fits } = require('./helpers');
const set = (p, o) => p.evaluate(o => { for (const [k, v] of o) { const e = document.getElementById('s-' + k); e.value = v; e.dispatchEvent(new Event('input')); } }, o);
const btn = async (p, i, n = 1) => { for (let k = 0; k < n; k++) await p.locator('#ctl .row button').nth(i).click(); };
// K-03: każde zadanie ma być do rozwiązania
const ETAPY = {
  'Prosta': async p => { await set(p, [['a', 3], ['b', 8]]); await set(p, [['a', 0], ['b', 10]]); },
  'Błąd': async p => { await set(p, [['ea', 0], ['eb', 23]]); await set(p, [['ea', 2.8], ['eb', 9]]); },
  'Nachylenie i krok': async p => { await set(p, [['gt', .1]]); await btn(p, 0, 4); await btn(p, 2); await set(p, [['gt', .25]]); await btn(p, 0, 9); },
  'Kolano': async p => { await btn(p, 0); await set(p, [['ka', 4], ['kb', -12]]); await set(p, [['ka', -2], ['kb', 10]]); },
  'Suma neuronów': async p => { await set(p, [['b1', -2], ['v1', 5], ['b2', -6], ['v2', -5]]); await btn(p, 1); await set(p, [['v2', -10]]); },
  'Łańcuch': async p => { await btn(p, 0, 12); await btn(p, 1); await set(p, [['cx', 1]]); },
};
Object.entries(ETAPY).forEach(([name, solve], i) => test(`etap ${i + 1}: ${name}`, async ({ page }) => {
  await page.goto(url('index.html') + '#etap-' + (i + 1));
  await expect(page.locator('#ti')).toHaveText(`${i + 1}. ${name}`);
  await expect(page.locator('.t.ok')).toHaveCount(0); // nic nie zalicza się samo
  await solve(page);
  await expect(page.locator('.t.ok')).toHaveCount(2);
  await fits(page);
}));
test('wzór z łańcucha zgadza się ze sprawdzeniem przez trącenie', async ({ page }) => {
  await page.goto(url('index.html') + '#etap-6');
  const t = (await page.locator('#math').innerText()).replace(/−/g, '-').replace(/,/g, '.');
  const wzor = +t.match(/Nachylenia: w (-?[\d.]+\d)/)[1], tracenie = +t.match(/trąceniem w o 0\.001: (-?[\d.]+)/)[1];
  expect(Math.abs(wzor - tracenie)).toBeLessThan(.3);
});
test('postęp zostaje po odświeżeniu', async ({ page }) => {
  await page.goto(url('index.html')); await set(page, [['a', 3], ['b', 8]]); await page.reload();
  await expect(page.locator('.t.ok')).toHaveCount(1);
});
test('plan pokazuje 17 etapów', async ({ page }) => {
  await page.goto(url('index.html') + '#plan'); await expect(page.locator('#pl li')).toHaveCount(17); await fits(page);
});

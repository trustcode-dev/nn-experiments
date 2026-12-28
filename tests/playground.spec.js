const { test, expect, url, fits } = require('./helpers');
const OCZEKIWANE = ['Nauczona', 'Utknęła', 'Utknęła', 'Utknęła', 'Utknęła', 'Wybuch', 'Nauczona', 'Nauczona'];
OCZEKIWANE.forEach((wynik, i) => test(`doświadczenie ${i + 1} kończy się: ${wynik}`, async ({ page }) => {
  await page.goto(url('playground.html'));
  await page.locator('#exps button').nth(i).click(); await page.click('#run');
  await expect(page.locator('#st')).toContainText(wynik, { timeout: 50000 });
}));
test('sprawdzanie po nauce: 4 godziny kosztują około 10 zł', async ({ page }) => {
  await page.goto(url('playground.html')); await page.click('#run');
  await expect(page.locator('#st')).toContainText('Nauczona', { timeout: 50000 }); await page.click('#s2');
  await page.evaluate(() => { const e = document.getElementById('x0'); e.value = 4; e.dispatchEvent(new Event('input')); });
  const zl = parseFloat((await page.locator('#ans').innerText()).replace(',', '.')); expect(Math.abs(zl - 10)).toBeLessThan(1); await fits(page);
});

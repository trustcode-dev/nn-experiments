const path = require('path'), { test: base, expect } = require('@playwright/test');
exports.expect = expect;
exports.url = f => 'file://' + path.join(__dirname, '..', 'site', f);
// Każdy test pada, jeśli strona zgłosi błąd JavaScriptu.
exports.test = base.extend({ page: async ({ page }, use) => {
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.route(/^https?:/, r => r.abort());
  await use(page); expect(errors).toEqual([]);
} });
exports.fits = async page => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

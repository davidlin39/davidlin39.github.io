import puppeteer from 'puppeteer-core';
const [,, base='http://localhost:4173', out='shots'] = process.argv;
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: 'new', args: ['--hide-scrollbars'],
});
async function shoot(name, url, { width = 1440, height = 1000, dark = false } = {}) {
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e)));
  await page.setViewport({ width, height });
  if (dark) await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
  await page.goto(url, { waitUntil: 'networkidle0' });
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await new Promise(r => setTimeout(r, 1400));
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  console.log(name, errs.length ? 'ERRORS: ' + errs.join('|') : 'ok');
  await page.close();
}
await shoot('home-light', `${base}/`);
await shoot('home-dark', `${base}/`, { dark: true });
await shoot('home-mobile', `${base}/`, { width: 390, height: 844 });
await shoot('home-mobile-dark', `${base}/`, { width: 390, height: 844, dark: true });
await shoot('project', `${base}/#/project/pico-angry-birds`);
await shoot('project-mobile', `${base}/#/project/fridge-check`, { width: 390, height: 844 });
await browser.close();

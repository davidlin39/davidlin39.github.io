// Screenshot the site with real Chrome. Usage:
//   node scripts/screenshot.mjs [baseUrl] [outDir]
import puppeteer from 'puppeteer-core';

const base = process.argv[2] || 'http://localhost:4173';
const out = process.argv[3] || 'shots';
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--hide-scrollbars'],
});

async function shoot(name, url, { width = 1440, height = 1000, fullPage = true, dark = false, delay = 1200 } = {}) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.setViewport({ width, height });
  if (dark) await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
  await page.goto(url, { waitUntil: 'networkidle0' });
  // scroll through the page so whileInView animations trigger
  await page.evaluate(async () => {
    const h = document.body.scrollHeight;
    for (let y = 0; y <= h; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, delay));
  await page.screenshot({ path: `${out}/${name}.png`, fullPage });
  console.log(name, errors.length ? `CONSOLE ERRORS: ${errors.join(' | ')}` : 'ok');
  await page.close();
}

await shoot('home-light', `${base}/`);
await shoot('home-dark', `${base}/`, { dark: true });
await shoot('home-mobile', `${base}/`, { width: 390, height: 844 });
await shoot('project-fridge', `${base}/#/project/fridge-check`);
await shoot('project-pico', `${base}/#/project/pico-angry-birds`);
await shoot('project-pico-dark', `${base}/#/project/pico-angry-birds`, { dark: true });
await shoot('project-mobile', `${base}/#/project/vla-to-npu`, { width: 390, height: 844 });

// refresh-persistence check: navigate directly to a deep link (already done above),
// plus a reload test
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });
await page.goto(`${base}/#/project/vla-to-npu`, { waitUntil: 'networkidle0' });
await page.reload({ waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 800));
const ok = await page.evaluate(() => document.querySelector('h1')?.textContent?.includes('VLA'));
console.log('refresh-on-case-study:', ok ? 'ok' : 'FAIL');
await page.close();

await browser.close();

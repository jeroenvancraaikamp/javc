// Share images for the site's pages (not the articles, see build-og-articles.mjs): for every page in
// every language a 1200x630 JPG with a screenshot of the top of the page and the page title on it,
// saved as public/og/<lang>/<path>.jpg (Base.astro picks it up). Run by hand after a page is added
// or changed a lot, with the site built and Playwright available:
//   npm run build && npx astro preview &   then   node scripts/og-pages.mjs [http://localhost:4321]
import { readdir, readFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { createRequire } from 'node:module';
// Playwright is not a dependency of the site; require() also finds a globally installed one.
const { chromium } = createRequire(import.meta.url)('playwright');

const BASE = process.argv[2] || 'http://localhost:4321';
const DIST = 'dist';

// All shareable pages: the indexed pages of type "website" (articles have their own picture),
// without page 2, 3... of lists and the month archives (those use page 1 / the article list).
async function pages(dir = DIST, rel = '') {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) out.push(...await pages(join(dir, e.name), `${rel}/${e.name}`));
    else if (e.name === 'index.html') {
      const path = `${rel}/`;
      if (/\/(stats|admin|cms|archive)\/|\/\d+\/$/.test(path)) continue;
      const html = await readFile(join(dir, e.name), 'utf8');
      if (!html.includes('og:type" content="website"') || html.includes('name="robots" content="noindex"')) continue;
      const title = html.match(/og:title" content="([^"]*)"/)?.[1] ?? '';
      out.push({ path, title });
    }
  }
  return out;
}

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

const proxy = process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined;
const browser = await chromium.launch({ proxy });
const ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, ignoreHTTPSErrors: true });
// The page is shot at 1400x735 (wide enough for the full menu) and scaled down to 1200x630.
const page = await ctx.newPage();
const card = await ctx.newPage();

const list = await pages();
for (const { path, title } of list) {
  const lang = path.match(/^\/(nl|fr|de)\//)?.[1] ?? 'en';
  const key = path.replace(/^\/(nl|fr|de)(?=\/)/, '').replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'home';
  await page.setViewportSize({ width: 1400, height: 735 });
  await page.goto(BASE + path, { waitUntil: 'networkidle' });
  // No chat button, cookie notes or "back to top" on the picture.
  await page.addStyleTag({ content: '.chat,.chat-launch,.to-top{display:none!important}' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  const shot = (await page.screenshot({ type: 'png' })).toString('base64');
  const home = key === 'home';
  const name = decode(title).replace(/ – JAVC Management & Consultancy$/, '');
  await card.setContent(`<!doctype html><html><head>
    <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700&family=Open+Sans:wght@600&display=block" rel="stylesheet">
    <style>
      *{margin:0;box-sizing:border-box}
      body{width:1200px;height:630px;position:relative;overflow:hidden;font-family:Montserrat,Arial,sans-serif}
      img{position:absolute;inset:0;width:1200px;height:630px}
      .band{position:absolute;left:0;right:0;bottom:0;padding:30px 56px 30px;background:linear-gradient(90deg,#1d2731 0%,#2c4a47 100%);border-top:6px solid #3f8577;color:#fff}
      h1{font-size:${name.length > 45 ? 44 : 54}px;line-height:1.12;font-weight:700;letter-spacing:-.5px}
      p{margin-top:10px;font:600 22px 'Open Sans',Arial,sans-serif;color:#b9d6cf}
    </style></head><body>
    <img src="data:image/png;base64,${shot}">
    ${home ? '' : `<div class="band"><h1>${esc(name)}</h1><p>javc.nl · Jeroen van Craaikamp</p></div>`}
  </body></html>`, { waitUntil: 'networkidle' });
  await card.evaluate(() => document.fonts.ready);
  await mkdir(`public/og/${lang}`, { recursive: true });
  await card.screenshot({ path: `public/og/${lang}/${key}.jpg`, type: 'jpeg', quality: 82 });
  console.log(`${lang}/${key}.jpg  ${name}`);
}
await browser.close();
console.log(`${list.length} page share images`);

// Builds worker/knowledge.json: the articles, pages, documents in knowledge/ and the IT4ESM Atlas
// cut into small chunks, so the chatbot can look up relevant passages.
// Runs before every build (npm run build), so new articles are picked up automatically.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const MAX = 1400; // characters per chunk

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return [{}, src];
  const data = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, '');
  }
  return [data, src.slice(m[0].length)];
}

function clean(md) {
  return md
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')          // images
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')        // links: keep the text
    .replace(/<[^>]+>/g, ' ')                       // html tags
    .replace(/^\s*\|?\s*:?-{3,}.*$/gm, '')          // table separator rows
    .replace(/\*\*|__|`/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function chunk(text) {
  const parts = text.split(/\n\s*\n/);
  const out = [];
  let cur = '';
  for (let p of parts) {
    p = p.trim();
    if (!p) continue;
    while (p.length > MAX) {
      const cut = p.lastIndexOf(' ', MAX);
      if (cur) { out.push(cur); cur = ''; }
      out.push(p.slice(0, cut > 0 ? cut : MAX));
      p = p.slice(cut > 0 ? cut + 1 : MAX);
    }
    if ((cur + '\n\n' + p).length > MAX && cur) { out.push(cur); cur = p; }
    else cur = cur ? cur + '\n\n' + p : p;
  }
  if (cur) out.push(cur);
  return out;
}

const chunks = [];
function add(title, url, kind, date, text) {
  chunk(clean(text)).forEach((t) => chunks.push({ title, url, kind, date, text: t }));
}

for (const f of readdirSync('src/content/articles').filter((f) => f.endsWith('.md'))) {
  const [d, body] = frontmatter(readFileSync(join('src/content/articles', f), 'utf8'));
  if (d.draft === 'true') continue;
  add(d.title, `/${basename(f, '.md')}/`, 'article', d.date, `${d.title}\n\n${body}`);
}
// An overview of all articles per category, for questions like "what does Jeroen write about?".
// `boost`: words that put this overview first in the chatbot's search (in the site's four languages).
{
  const slugify = (x) => x.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const byCat = new Map();
  let total = 0;
  for (const f of readdirSync('src/content/articles').filter((f) => f.endsWith('.md'))) {
    const src = readFileSync(join('src/content/articles', f), 'utf8');
    const [d] = frontmatter(src);
    if (d.draft === 'true') continue;
    total++;
    const cats = [...(src.match(/^categories:\n((?:\s+-\s.*\n)+)/m)?.[1] ?? '').matchAll(/-\s+["']?(.+?)["']?\s*$/gm)].map((m) => m[1]);
    for (const c of cats.length ? cats : ['Uncategorized']) {
      if (!byCat.has(c)) byCat.set(c, []);
      byCat.get(c).push({ title: d.title, date: d.date ?? '', url: `/${basename(f, '.md')}/` });
    }
  }
  const cats = [...byCat.entries()].filter(([c]) => c !== 'Uncategorized').sort((a, b) => b[1].length - a[1].length);
  const boost = 'article articles artikel artikelen artikels blog blogs posts write writes schrijft schrijven ecrit écrit écrire schreibt topics onderwerpen sujets themen themes thema'.split(' ');
  chunks.push({ title: "Jeroen's articles: overview", url: '/articles/', kind: 'overview', boost, text:
    `Overview of Jeroen's ${total} articles (blog posts) on javc.nl, by category. Jeroen writes about: ${cats.map(([c, l]) => `${c} (${l.length} articles, /category/${slugify(c)}/)`).join(', ')}. All articles: /articles/.` });
  for (const [c, list] of cats) {
    list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    let cur = `Jeroen's articles in the category ${c} (/category/${slugify(c)}/), newest first:`;
    for (const a of list) {
      const line = `\n- ${a.title} (${String(a.date).slice(0, 10)}, ${a.url})`;
      if ((cur + line).length > MAX) { chunks.push({ title: `Jeroen's articles: ${c}`, url: `/category/${slugify(c)}/`, kind: 'overview', boost, text: cur }); cur = `Jeroen's articles in the category ${c}, continued:`; }
      cur += line;
    }
    chunks.push({ title: `Jeroen's articles: ${c}`, url: `/category/${slugify(c)}/`, kind: 'overview', boost, text: cur });
  }
}

for (const f of readdirSync('src/content/pages').filter((f) => f.endsWith('.md'))) {
  const [d, body] = frontmatter(readFileSync(join('src/content/pages', f), 'utf8'));
  add(d.title, `/${basename(f, '.md')}/`, 'page', undefined, `${d.title}\n\n${body}`);
}
const sources = JSON.parse(readFileSync('knowledge/sources.json', 'utf8'));
for (const f of readdirSync('knowledge').filter((f) => f.endsWith('.txt') || f.endsWith('.md'))) {
  const title = sources[f]?.title ?? basename(f).replace(/\.\w+$/, '');
  const text = readFileSync(join('knowledge', f), 'utf8')
    .replace(/\f/g, '\n\n')
    .replace(/^\s*Page \d+ of \d+\s*$/gm, '')
    .replace(/([^\n.:;!?])\n(?=[^\n])/g, '$1 '); // join lines inside paragraphs
  add(title, sources[f]?.url ?? null, 'document', undefined, text);
}

// --- IT4ESM Atlas: built from public/atlas/tools.json, which scripts/build-atlas.mjs writes just before this script
// (npm run build), so the chatbot always knows the same tools as the Atlas page, also after the daily update.
if (existsSync('public/atlas/tools.json')) {
  const tools = JSON.parse(readFileSync('public/atlas/tools.json', 'utf8'));
  const TAX = JSON.parse(readFileSync('src/data/atlas-taxonomy.json', 'utf8'));
  const MARKETS = JSON.parse(readFileSync('atlas/mq-markets.json', 'utf8'));
  const activity = existsSync('atlas/activity.json') ? JSON.parse(readFileSync('atlas/activity.json', 'utf8')) : [];
  const SUB = {};
  for (const sec of TAX.sections) for (const g of sec.groups) for (const x of g.subs) SUB[x.id] = { ...x, group: g.name, section: sec.name };
  const DOMAIN = Object.fromEntries((TAX.csdmDomains ?? []).map((d) => [d.id, d.name]));
  const ATLAS = '/it4esm-atlas/';
  const atlas = (title, url, text) => chunks.push({ title, url, kind: 'atlas', text });
  // Long lists are cut into chunks that each repeat the heading, so every chunk can be found on its own.
  const listChunks = (title, url, head, items) => {
    let cur = '';
    for (const it of items) {
      if (cur && (head + cur + it).length > MAX) { atlas(title, url, `${head}\n${cur.trim()}`); cur = ''; }
      cur += `${it}; `;
    }
    if (cur || !items.length) atlas(title, url, `${head}\n${cur.trim()}`);
  };
  const PLURAL = { Leader: 'Leaders', Challenger: 'Challengers', Visionary: 'Visionaries', 'Niche Player': 'Niche Players' };
  const mqSlug = (market, year) => `${market}-${year}`.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // What the Atlas is.
  const latest = activity[0]?.date;
  atlas('IT4ESM Atlas', ATLAS, `IT4ESM Atlas: about the Atlas
The IT4ESM Atlas (${ATLAS}) on javc.nl is Jeroen's directory of ${tools.length} IT and enterprise service management (ESM) products and tools, with their producer, a short description, categories (capabilities), IT4IT value streams, CSDM 5 domains and Gartner Magic Quadrant placements. It was formerly called the IT4IT Atlas.
It has three sections: ${TAX.sections.map((x) => `${x.name} (${x.intro})`).join(' ')}
The content is updated automatically every day: the entries checked longest ago are researched again and missing notable products are added${latest ? `; the last update was on ${latest}` : ''}. The changelog is at ${ATLAS}changes/, the category guide at ${ATLAS}categories/, and the products per Gartner Magic Quadrant at ${ATLAS}gartner/. Visitors can subscribe to a daily update e-mail on the Atlas page. Each product has a profile in the Atlas with its description, producer website and source.
Gartner placements are shown as text only (Leader, Challenger, Visionary, Niche Player); the Magic Quadrant graphics are Gartner's copyright and are not shown. Gartner does not endorse any vendor, product or service.`);

  // Categories: every subcategory with its description and its products.
  for (const [id, x] of Object.entries(SUB)) {
    const list = tools.filter((t) => t.subs.includes(id));
    const head = `IT4ESM Atlas category "${x.name}" (group ${x.group}, section ${x.section}): ${x.desc}${x.streams ? ` IT4IT value streams: ${x.streams.replace(/\s*·\s*(.*)/, ' (activities: $1)')}.` : ''}${x.csdm?.length ? ` CSDM 5 domains: ${x.csdm.map((d) => DOMAIN[d] ?? d).join(', ')}.` : ''} ${list.length} products:`;
    listChunks(`IT4ESM Atlas category: ${x.name}`, `${ATLAS}?sub=${id}`, head, list.map((t) => `${t.name} (${t.vendor})`));
  }

  // Gartner Magic Quadrants: placements per market, grouped by TBM tower.
  const towerOf = new Map(MARKETS.towers.flatMap((t) => t.markets.map((m) => [m, t.name])));
  const mqs = new Map();
  for (const t of tools) for (const g of t.gartner) {
    const key = `${g.market}|${g.year}`;
    if (!mqs.has(key)) mqs.set(key, { market: g.market, year: g.year, by: {} });
    const p = PLURAL[g.placement] ?? 'Placement not known';
    (mqs.get(key).by[p] ??= []).push(`${t.name} (${g.vendor || t.vendor})`);
  }
  for (const m of towerOf.keys()) if (![...mqs.values()].some((q) => q.market === m)) mqs.set(`${m}|${MARKETS.year}`, { market: m, year: MARKETS.year, by: {} });
  for (const q of mqs.values()) {
    const order = [...Object.values(PLURAL), 'Placement not known'].filter((p) => q.by[p]);
    const head = `Gartner Magic Quadrant for ${q.market} ${q.year} in the IT4ESM Atlas (TBM tower: ${towerOf.get(q.market) ?? 'Other'}). ${order.length ? 'Placements of the products in the Atlas:' : 'The vendors in this Magic Quadrant are still being added to the Atlas.'}`;
    listChunks(`Gartner Magic Quadrant: ${q.market} ${q.year}`, `${ATLAS}gartner/#${mqSlug(q.market, q.year)}`, head,
      order.map((p) => `${p}: ${q.by[p].join(', ')}`));
  }
  listChunks('IT4ESM Atlas: Gartner Magic Quadrants', `${ATLAS}gartner/`,
    `The IT4ESM Atlas lists the products in ${mqs.size} Gartner Magic Quadrants, grouped by TBM technology tower:`,
    MARKETS.towers.map((t) => `${t.name}: ${t.markets.join(', ')}`));

  // Every product: its own profile. Kept free of words that every product would repeat ("IT4ESM Atlas", "IT4IT",
  // "CSDM"): with 2,000+ products those words would count for almost nothing in the search, also for the articles.
  for (const t of tools) {
    const subs = t.subs.map((s) => SUB[s] && `${SUB[s].name} (${SUB[s].section})`).filter(Boolean);
    const mq = t.gartner.map((g) => `${g.market} ${g.year}: ${g.placement && g.placement !== 'unknown' ? g.placement : 'placement not known'}`);
    atlas(t.name, `${ATLAS}?tool=${t.id}`, [
      `${t.name}, by ${t.vendor}.`,
      t.description,
      `Categories: ${subs.join('; ')}.`,
      t.streams?.length ? `Value streams: ${t.streams.join(', ')}.` : '',
      mq.length ? `Gartner Magic Quadrant: ${mq.join('; ')}.` : '',
      t.url ? `Producer website: ${t.url}` : '',
      t.checked ? `Last checked: ${t.checked}.` : '',
    ].filter(Boolean).join('\n'));
  }

  // Every producer with all its products, so questions about (or comparing) vendors find them in one place.
  const byVendor = new Map();
  for (const t of tools) {
    const v = (t.vendor || '').trim();
    if (!v) continue;
    if (!byVendor.has(v)) byVendor.set(v, []);
    byVendor.get(v).push(t);
  }
  for (const [v, list] of byVendor) {
    if (list.length < 2) continue; // a single product already has its own passage
    const items = list.map((t) => {
      const cats = [...new Set(t.subs.map((s) => SUB[s]?.name).filter(Boolean))].join(', ');
      const mq = t.gartner.filter((g) => g.placement && g.placement !== 'unknown').map((g) => `${g.placement} in Gartner MQ ${g.market} ${g.year}`).join(', ');
      return `${t.name} (${cats}${mq ? `; ${mq}` : ''})`;
    });
    const from = chunks.length;
    listChunks(`${v}: products in the IT4ESM Atlas`, `${ATLAS}?q=${encodeURIComponent(v)}`, `Producer ${v} has ${list.length} products in the IT4ESM Atlas:`, items);
    for (const c of chunks.slice(from)) c.vendor = v; // the chatbot puts these first when the question names the producer
  }

  // The latest daily update.
  const run = activity[0];
  if (run) {
    const names = (k) => (run[k] ?? []).map((x) => x.name);
    listChunks('IT4ESM Atlas: latest daily update', `${ATLAS}changes/`,
      `Latest daily update of the IT4ESM Atlas, ${run.date}: ${run.checked ?? 0} products checked, ${names('updated').length} updated, ${names('added').length} added, ${names('discontinued').length} no longer offered.`,
      [names('added').length ? `Added: ${names('added').join(', ')}` : '', names('updated').length ? `Updated: ${names('updated').join(', ')}` : '', names('discontinued').length ? `No longer offered: ${names('discontinued').join(', ')}` : ''].filter(Boolean));
  }
}

mkdirSync('worker', { recursive: true });
writeFileSync('worker/knowledge.json', JSON.stringify(chunks));
console.log(`knowledge: ${chunks.length} chunks`);

// Builds the data for the IT4ESM Atlas page (/it4esm-atlas/) from atlas/tools.json, the catalogue itself
// (one tool per line, all fields as in the original Atlas app):
//   public/atlas/tools.json   the tools as the page loads them in the browser (logos: public/atlas-logos/, chosen with atlas/logos.json)
//   src/data/atlas-meta.json  edition, number of tools, tools per subcategory and the latest weekly update, used when building the pages
// Runs before every build (npm run build). atlas/tools.json is kept up to date every week by
// scripts/maintain-atlas.mjs (GitHub Action "Update IT4ESM Atlas"); it can also be replaced by an Excel export of the
// original Atlas app (same columns; the column "Complete attributes (JSON)" holds everything that is used):
//   node scripts/build-atlas.mjs --import export.xlsx
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';

// --- a minimal .xlsx reader: unzip, shared strings, cells of the first sheet ---------------------------

function unzip(buf) {
  const files = {};
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  if (eocd < 0) throw new Error('not an .xlsx file');
  let p = buf.readUInt32LE(eocd + 16);
  for (let n = buf.readUInt16LE(eocd + 10); n > 0; n--) {
    const method = buf.readUInt16LE(p + 10);
    const size = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extra = buf.readUInt16LE(p + 30);
    const comment = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nameLen);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const data = buf.subarray(start, start + size);
    files[name] = (method === 8 ? inflateRawSync(data) : data).toString('utf8');
    p += 46 + nameLen + extra + comment;
  }
  return files;
}

const unescape = (s) =>
  s.replace(/&(lt|gt|quot|apos|amp|#(\d+)|#x([0-9a-f]+));/gi, (_, e, d, h) =>
    d ? String.fromCodePoint(+d) : h ? String.fromCodePoint(parseInt(h, 16)) : { lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' }[e]);

const text = (xml) => unescape([...xml.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((m) => m[1]).join(''));

function readSheet(files) {
  const shared = [...(files['xl/sharedStrings.xml'] ?? '').matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => text(m[1]));
  const rows = [];
  for (const [, row] of files['xl/worksheets/sheet1.xml'].matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells = {};
    for (const [, attrs, body] of row.matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const col = attrs.match(/r="([A-Z]+)/)[1];
      const type = attrs.match(/t="(\w+)"/)?.[1];
      const v = body?.match(/<v>([\s\S]*?)<\/v>/)?.[1];
      cells[col] = type === 's' ? shared[+v] : type === 'inlineStr' ? text(body) : v !== undefined ? unescape(v) : '';
    }
    rows.push(cells);
  }
  return rows;
}

// --- import from Excel ---------------------------------------------------------------------------------

export const writeCatalogue = (list) =>
  writeFileSync('atlas/tools.json', '[\n' + list.map((t) => JSON.stringify(t)).join(',\n') + '\n]\n');

const at = process.argv.indexOf('--import');
if (at > 0) {
  const file = process.argv[at + 1];
  const [head, ...rows] = readSheet(unzip(readFileSync(file)));
  const col = Object.keys(head).find((c) => head[c] === 'Complete attributes (JSON)');
  if (!col) throw new Error(`${file}: no column "Complete attributes (JSON)"`);
  const list = rows.filter((r) => r[col]).map((r) => JSON.parse(r[col]));
  writeCatalogue(list);
  console.log(`IT4ESM Atlas: imported ${list.length} tools from ${file} into atlas/tools.json`);
}

// --- tools -------------------------------------------------------------------------------------------

const TAXONOMY = JSON.parse(readFileSync('src/data/atlas-taxonomy.json', 'utf8'));
const SUB = {};
for (const s of TAXONOMY.sections) for (const g of s.groups) for (const x of g.subs) SUB[x.id] = { section: s.id, csdm: x.csdm ?? [], streams: (x.streams ?? '').split('·')[1]?.split(',').map((v) => v.trim()).filter(Boolean) ?? [] };

// Logos copied from the original Atlas app: by product name, then by producer name or website.
const LOGOS = JSON.parse(readFileSync('atlas/logos.json', 'utf8'));
const norm = (s) => String(s ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const host = (u) => { try { return new URL(u).hostname.toLowerCase().replace(/^www\./, ''); } catch { return ''; } };
const logo = (a) => (LOGOS.products[norm(a.name)] ?? LOGOS.vendors[norm(a.vendor)] ?? LOGOS.domains[host(a.url)])?.src.replace('/logos/', '/atlas-logos/');

const catalogue = JSON.parse(readFileSync('atlas/tools.json', 'utf8'));
const tools = catalogue
  .filter((a) => !['removed', 'discontinued'].includes(a.status))
  .map((a) => {
    const subs = a.subcategoryIds.filter((s) => SUB[s]);
    // Sections follow from the subcategories; value streams too, for tools that have none of their own.
    const views = [...new Set(subs.map((s) => SUB[s].section))];
    const streams = a.it4itValueStreams?.length ? a.it4itValueStreams : views.includes('it4it') ? [...new Set(subs.flatMap((s) => SUB[s].streams))] : [];
    return {
      id: a.id,
      name: a.name,
      vendor: a.vendor,
      url: a.url,
      source: a.sourceUrl,
      checked: a.verifiedAt,
      description: a.description,
      descSource: a.descriptionSource,
      note: a.sourceNote,
      logo: logo(a),
      subs,
      tags: a.tags ?? [],
      views,
      streams,
      // CSDM 5 domains follow from the subcategories (src/data/atlas-taxonomy.json).
      domains: [...new Set(subs.flatMap((s) => SUB[s].csdm))],
      gartner: (a.gartnerMagicQuadrants ?? []).map((g) => ({ market: g.market, vendor: g.vendor, year: g.year, url: g.sourceUrl, placement: g.placement ?? '' })),
    };
  })
  .filter((t) => t.subs.length)
  .sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

const counts = {};
for (const t of tools) for (const s of t.subs) counts[s] = (counts[s] ?? 0) + 1;
const domains = {};
for (const t of tools) for (const d of t.domains) domains[d] = (domains[d] ?? 0) + 1;
const views = {};
for (const t of tools) for (const v of t.views) views[v] = (views[v] ?? 0) + 1;
const imported = catalogue.map((a) => a.importDate).filter(Boolean).sort().pop();
// Daily updates (scripts/maintain-atlas.mjs), newest first.
const activity = existsSync('atlas/activity.json') ? JSON.parse(readFileSync('atlas/activity.json', 'utf8')) : [];

mkdirSync('public/atlas', { recursive: true });
writeFileSync('public/atlas/tools.json', JSON.stringify(tools));
// The latest report, which the Worker e-mails to the subscribers (worker/atlas-subscribers.js).
writeFileSync('public/atlas/report.json', JSON.stringify(activity[0] ?? null));
// The latest edition per Gartner Magic Quadrant and the new editions found (scripts/atlas-mq-editions.mjs), for the
// notification mail to Jeroen (worker/mq-updates.js) and /stats.
writeFileSync('public/atlas/mq-editions.json', existsSync('atlas/mq-editions.json') ? readFileSync('atlas/mq-editions.json', 'utf8') : '{"markets":{},"updates":[]}');
// Per Gartner Magic Quadrant (market + year) the Atlas tools in it, for /it4esm-atlas/gartner/.
const mqs = new Map();
for (const t of tools) for (const g of t.gartner) {
  const key = `${g.market}|${g.year}`;
  if (!mqs.has(key)) mqs.set(key, { market: g.market, year: g.year, url: '', tools: [] });
  const q = mqs.get(key);
  // Some report links point to an internal Gartner host; use the public one.
  if (!q.url && g.url) q.url = g.url.replace('://gcomdr.pdo.aws.gartner.com/', '://www.gartner.com/');
  if (!q.tools.some((x) => x.id === t.id)) q.tools.push({ id: t.id, name: t.name, vendor: t.vendor, placement: g.placement && g.placement !== 'unknown' ? g.placement : '' });
}
// Grouped by TBM technology tower (atlas/mq-markets.json); listed markets without Atlas tools yet are shown empty.
const MQ_MARKETS = JSON.parse(readFileSync('atlas/mq-markets.json', 'utf8'));
const towerOf = new Map(MQ_MARKETS.towers.flatMap((t, i) => t.markets.map((m, j) => [m, { tower: t.id, order: i * 100 + j }])));
for (const m of towerOf.keys()) if (![...mqs.values()].some((q) => q.market === m)) mqs.set(`${m}|${MQ_MARKETS.year}`, { market: m, year: MQ_MARKETS.year, url: '', tools: [] });
// Publication date of each Magic Quadrant from atlas/mq-editions.json, only when that is the same edition (year) as the placements.
const EDITIONS = existsSync('atlas/mq-editions.json') ? JSON.parse(readFileSync('atlas/mq-editions.json', 'utf8')).markets ?? {} : {};
const quadrants = [...mqs.values()]
  .map((q) => ({ ...q, published: EDITIONS[q.market]?.year === q.year ? EDITIONS[q.market].publishedAt ?? '' : '', tower: towerOf.get(q.market)?.tower ?? 'other' }))
  .sort((a, b) => (towerOf.get(a.market)?.order ?? 1e6) - (towerOf.get(b.market)?.order ?? 1e6) || a.market.localeCompare(b.market, 'en', { sensitivity: 'base' }) || b.year - a.year);
const towers = [...MQ_MARKETS.towers.map(({ id, name }) => ({ id, name })), { id: 'other', name: 'Other' }].filter((t) => quadrants.some((q) => q.tower === t.id));

writeFileSync('src/data/atlas-meta.json', JSON.stringify({
  tools: tools.length,
  imported,
  checked: tools.map((t) => t.checked).filter(Boolean).sort().pop(),
  gartner: tools.filter((t) => t.gartner.length).length,
  quadrants,
  towers,
  views,
  domains,
  counts,
  activity,
}, null, 2) + '\n');
console.log(`IT4ESM Atlas: ${tools.length} tools from atlas/tools.json`);

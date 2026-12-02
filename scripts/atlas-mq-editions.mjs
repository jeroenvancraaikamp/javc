// New editions of the Gartner Magic Quadrants on /it4esm-atlas/gartner/ (atlas/mq-markets.json). Run by the GitHub Action
// "Update IT4ESM Atlas" every night: for the Magic Quadrants checked longest ago, Claude looks up with web search which
// edition is the latest (year, publication date, Gartner document). An edition newer than the one in atlas/mq-editions.json
// is recorded under "updates"; the Worker e-mails Jeroen about it (worker/mq-updates.js) and /stats lists it.
// Only facts (name, year, date, link) are stored; the MQ graphics are Gartner's copyright and are never copied.
//   node scripts/atlas-mq-editions.mjs           needs ANTHROPIC_API_KEY
//   node scripts/atlas-mq-editions.mjs --dry     only fill atlas/mq-editions.json from atlas/tools.json and list what would be checked
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import Anthropic from '@anthropic-ai/sdk';

const MODEL = 'claude-sonnet-5-5';
const PER_RUN = Number(process.env.ATLAS_MQ_EDITIONS || 12); // Magic Quadrants checked per night (52 MQs: each about every 4-5 days)
const PER_CALL = 4;
const PARALLEL = 3;
const NEWER_DAYS = 90; // the same year, but published this much later: a new edition too (Gartner sometimes keeps the year)
const DRY = process.argv.includes('--dry');
const TODAY = new Date().toISOString().slice(0, 10);
const FILE = 'atlas/mq-editions.json';

const markets = JSON.parse(readFileSync('atlas/mq-markets.json', 'utf8')).towers.flatMap((t) => t.markets);
const catalogue = JSON.parse(readFileSync('atlas/tools.json', 'utf8'));
const state = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { markets: {}, updates: [] };
state.markets ??= {};
state.updates ??= [];

// Start from what the Atlas tools already know about each Magic Quadrant (newest year, publication date, document).
for (const m of markets) {
  if (state.markets[m]) continue;
  const known = catalogue.flatMap((t) => t.gartnerMagicQuadrants ?? []).filter((g) => g.market === m)
    .sort((a, b) => b.year - a.year || String(b.publishedAt ?? '').localeCompare(String(a.publishedAt ?? '')))[0];
  state.markets[m] = known
    ? { year: known.year, publishedAt: known.publishedAt ?? null, url: known.sourceUrl?.replace('://gcomdr.pdo.aws.gartner.com/', '://www.gartner.com/') ?? null, checkedAt: null }
    : { year: null, publishedAt: null, url: null, checkedAt: null };
}
const save = () => writeFileSync(FILE, JSON.stringify({
  _comment: 'Latest known edition per Gartner Magic Quadrant, and the new editions found by scripts/atlas-mq-editions.mjs (newest first). Written by the nightly Atlas run.',
  markets: Object.fromEntries(markets.filter((m) => state.markets[m]).map((m) => [m, state.markets[m]])),
  updates: state.updates.slice(0, 200),
}, null, 2) + '\n');

const todo = [...markets].sort((a, b) => String(state.markets[a].checkedAt ?? '').localeCompare(String(state.markets[b].checkedAt ?? ''))).slice(0, PER_RUN);
console.log(`Check the latest edition of ${todo.length} Magic Quadrants: ${todo.join('; ')}`);
if (DRY || !todo.length) { save(); process.exit(0); }
if (!process.env.ANTHROPIC_API_KEY) {
  console.log('::warning::ANTHROPIC_API_KEY is not set, so no Magic Quadrant editions were checked.');
  save();
  process.exit(0);
}

const client = new Anthropic();
const SYSTEM = `You check which edition of a Gartner Magic Quadrant is the latest, for the IT4ESM Atlas on javc.nl.
Rules:
- Use web search and web fetch. Today is ${TODAY}. Report the most recent edition that has actually been published, as shown by Gartner's own pages (gartner.com/en/documents/..., Gartner newsroom) or by vendors' announcements ("X named a Leader in the 2027 Gartner Magic Quadrant for ...").
- Never predict or assume an edition: only report one a source you found states. If you only find the edition we already know, report that one.
- "year" is the year in the title of the edition ("2026 Magic Quadrant for ..."). "publishedAt" is Gartner's publication date (YYYY-MM-DD); null if no source gives it.
- Give the exact https URL of the Gartner document if found, and of the page that confirms the edition and date.`;

async function lookUp(batch) {
  const messages = [{ role: 'user', content: `For each Gartner Magic Quadrant below, find the latest published edition. We know the edition shown in brackets.

${batch.map((m) => { const k = state.markets[m]; return `- "${m}" (known: ${k.year ? `${k.year} edition` : 'nothing'}${k.publishedAt ? `, published ${k.publishedAt}` : ''}${k.url ? `, ${k.url}` : ''})`; }).join('\n')}

Answer with a JSON array between <json> and </json>: [{"market": exactly as given above, "year": number, "publishedAt": "YYYY-MM-DD" or null, "url": "https://www.gartner.com/..." or null, "sourceUrl": "https://..."}].` }];
  for (let round = 0; round < 6; round++) {
    const msg = await client.beta.messages.stream({
      model: MODEL,
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium' },
      system: SYSTEM,
      tools: [
        { type: 'web_search_20260209', name: 'web_search', max_uses: 4 * batch.length },
        { type: 'web_fetch_20260209', name: 'web_fetch', max_uses: 3 * batch.length },
      ],
      messages,
    }).finalMessage();
    if (msg.stop_reason === 'pause_turn') { messages.push({ role: 'assistant', content: msg.content }); continue; }
    if (msg.stop_reason !== 'end_turn') throw new Error(`stopped: ${msg.stop_reason}`);
    const text = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    const m = text.match(/<json>\s*([\s\S]*?)\s*<\/json>(?![\s\S]*<json>)/);
    if (!m) throw new Error('no <json> in the answer');
    return JSON.parse(m[1]);
  }
  throw new Error('lookup did not finish');
}

const https = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && !x.username && !x.password; } catch { return false; } };
const isDate = (d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)) && d <= TODAY;
const addDays = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
let found = 0, filled = 0, failed = 0;

async function run(batch) {
  try {
    const answer = await lookUp(batch);
    const byMarket = new Map((Array.isArray(answer) ? answer : []).map((a) => [String(a.market).toLowerCase(), a]));
    for (const m of batch) {
      const k = state.markets[m];
      const a = byMarket.get(m.toLowerCase());
      const year = Number(a?.year);
      const publishedAt = isDate(a?.publishedAt) ? a.publishedAt : null;
      const url = https(a?.url) ? a.url : null;
      k.checkedAt = TODAY;
      // Only an answer with a source and a plausible year counts.
      if (!a || !https(a.sourceUrl) || !Number.isInteger(year) || year < 2000 || year > Number(TODAY.slice(0, 4)) + 1) continue;
      const newer = k.year && (year > k.year || (year === k.year && publishedAt && k.publishedAt && publishedAt > addDays(k.publishedAt, NEWER_DAYS)));
      if (newer) {
        state.updates.unshift({ market: m, year, publishedAt, url, sourceUrl: a.sourceUrl, previous: { year: k.year, publishedAt: k.publishedAt }, detectedAt: TODAY });
        Object.assign(k, { year, publishedAt, url: url ?? k.url });
        found++;
        console.log(`New edition: ${m} ${year}${publishedAt ? ` (${publishedAt})` : ''}`);
      } else if (!k.year || (year === k.year && !k.publishedAt && publishedAt)) {
        // A Magic Quadrant without a known edition or date yet: fill it in, without a notification.
        Object.assign(k, { year: k.year ?? year, publishedAt: k.publishedAt ?? publishedAt, url: k.url ?? url });
        filled++;
      }
    }
    console.log(`${batch.join('; ')}: done`);
  } catch (e) {
    failed++;
    console.log(`::warning::${batch.join('; ')}: ${e.message}`);
  }
}

const batches = [];
for (let i = 0; i < todo.length; i += PER_CALL) batches.push(todo.slice(i, i + PER_CALL));
await Promise.all(Array.from({ length: PARALLEL }, async () => { while (batches.length) await run(batches.shift()); }));
save();
console.log(`New editions: ${found}, dates filled in: ${filled}, look-ups failed: ${failed}`);

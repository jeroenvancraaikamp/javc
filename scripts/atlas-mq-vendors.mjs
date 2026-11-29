// Fills the Gartner Magic Quadrants listed in atlas/mq-markets.json that have no Atlas tools yet. Run by the GitHub
// Action "Update IT4ESM Atlas" after maintain-atlas.mjs and before atlas-mq-placement.mjs. Per Magic Quadrant (at most
// ATLAS_MQ_NEW per run, default 6) Claude, with web search, first lists the vendors in that edition from public sources
// (Gartner's own pages, the vendors' own announcements); then, per vendor, it links the evaluated product to an existing
// Atlas tool or adds it as a new tool, with the same source policy as maintain-atlas.mjs. The MQ graphics are Gartner's
// copyright and are never copied. What was added goes into today's report (atlas/activity.json).
//   node scripts/atlas-mq-vendors.mjs           needs ANTHROPIC_API_KEY
//   node scripts/atlas-mq-vendors.mjs --dry     only list the Magic Quadrants that would be filled
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';

const MODEL = 'claude-sonnet-5-5';
const MAX_MQ = Number(process.env.ATLAS_MQ_NEW || 6);
const PARALLEL = 2;
const DRY = process.argv.includes('--dry');
const TODAY = new Date().toISOString().slice(0, 10);
const PLACEMENTS = ['Leader', 'Challenger', 'Visionary', 'Niche Player', 'unknown'];

const catalogue = JSON.parse(readFileSync('atlas/tools.json', 'utf8'));
const MARKETS = JSON.parse(readFileSync('atlas/mq-markets.json', 'utf8'));
const TAXONOMY = JSON.parse(readFileSync('src/data/atlas-taxonomy.json', 'utf8'));
const SUBS = TAXONOMY.sections.flatMap((s) => s.groups.flatMap((g) => g.subs.map((x) => ({ ...x, group: g.name, section: s.id, sectionName: s.name }))));
const SUB = Object.fromEntries(SUBS.map((x) => [x.id, x]));
const activity = existsSync('atlas/activity.json') ? JSON.parse(readFileSync('atlas/activity.json', 'utf8')) : [];
const norm = (s) => String(s ?? '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

// Magic Quadrants in the list without any listed Atlas tool.
const year = MARKETS.year;
const filled = new Set(catalogue.filter((t) => t.status === 'listed').flatMap((t) => (t.gartnerMagicQuadrants ?? []).filter((g) => g.year === year).map((g) => g.market)));
const todo = MARKETS.towers.flatMap((t) => t.markets).filter((m) => !filled.has(m)).slice(0, MAX_MQ);
console.log(`Fill ${todo.length} Magic Quadrants without Atlas tools: ${todo.join('; ') || '(none)'}`);
if (DRY || !todo.length) process.exit(0);
if (!process.env.ANTHROPIC_API_KEY) {
  console.log('::warning::ANTHROPIC_API_KEY is not set, so no Magic Quadrants were filled.');
  process.exit(0);
}

const client = new Anthropic();
const taxonomyText = SUBS.map((x) => `${x.id}: ${x.sectionName} › ${x.group} › ${x.name} (${x.desc})`).join('\n');
const SYSTEM = `You maintain the IT4ESM Atlas on javc.nl, a directory of IT management tools, business applications, workplace platforms and technology platforms, and its overview of Gartner Magic Quadrants.

Source policy:
- Use web search and web fetch. Only accept that a vendor is in a Magic Quadrant edition, and its placement, when a source states it explicitly: Gartner's own pages, or the vendor's own announcement or press release; credible press coverage that quotes it only when the vendor has none. Never guess from other years or other Magic Quadrants. Never copy or describe the Magic Quadrant graphic.
- Placements are one of "Leader", "Challenger", "Visionary", "Niche Player", or "unknown" when no source states it.
- Product descriptions: research the actual product, producer's own website first. Short, factual English paraphrases (one to three sentences, at most 450 characters), not marketing copy, no invented features.
- Record the exact page that supports a description (sourceUrl), whether it is the producer's own content (descriptionSource "producer") or a third party's ("third-party"), and a sourceNote: what was checked, on which page, and any limitations. The note must not claim independent testing.
- Only use https URLs that you actually opened or found in search results.
- Classify by the product's supported purpose, using only subcategory ids from the taxonomy below.

Taxonomy (subcategory id: section › group › subcategory):
${taxonomyText}`;

async function research(prompt, maxUses) {
  const messages = [{ role: 'user', content: prompt }];
  for (let round = 0; round < 8; round++) {
    const msg = await client.beta.messages.stream({
      model: MODEL,
      max_tokens: 64000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium' },
      system: [{ type: 'text', text: SYSTEM, cache_control: { type: 'ephemeral' } }],
      tools: [
        { type: 'web_search_20260209', name: 'web_search', max_uses: maxUses },
        { type: 'web_fetch_20260209', name: 'web_fetch', max_uses: maxUses },
      ],
      messages,
    }).finalMessage();
    if (msg.stop_reason === 'pause_turn') { messages.push({ role: 'assistant', content: msg.content }); continue; }
    if (msg.stop_reason === 'refusal') throw new Error('declined by the model');
    if (msg.stop_reason === 'max_tokens') throw new Error('answer too long');
    const text = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    const m = text.match(/<json>\s*([\s\S]*?)\s*<\/json>(?![\s\S]*<json>)/);
    if (!m) throw new Error('no <json> in the answer');
    return JSON.parse(m[1]);
  }
  throw new Error('research did not finish');
}

const https = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && x.hostname.includes('.') && !x.username && !x.password; } catch { return false; } };
const text = (s, max) => typeof s === 'string' && s.trim().length > 0 && s.length <= max;

// A new tool from Claude's answer, checked the same way as in maintain-atlas.mjs.
function newTool(r) {
  for (const k of ['name', 'vendor']) if (!text(r[k], 200)) throw new Error(`bad ${k}`);
  for (const k of ['url', 'sourceUrl']) if (!https(r[k])) throw new Error(`bad ${k}`);
  if (!text(r.description, 600)) throw new Error('bad description');
  if (!text(r.sourceNote, 1500)) throw new Error('bad sourceNote');
  const subs = [...new Set(r.subcategoryIds ?? [])].filter((s) => SUB[s]);
  if (!subs.length) throw new Error('no valid subcategory');
  const name = r.name.trim();
  const vendor = r.vendor.trim();
  return {
    id: createHash('sha256').update(`${norm(name)}|${norm(vendor)}`).digest('hex').slice(0, 16),
    name, vendor, url: r.url, sourceUrl: r.sourceUrl,
    description: r.description.trim(),
    descriptionSource: r.descriptionSource === 'third-party' ? 'third-party' : 'producer',
    sourceNote: r.sourceNote.trim(),
    subcategoryIds: subs,
    catalogueViewIds: [...new Set(subs.map((s) => SUB[s].section))],
    tags: subs.map((s) => SUB[s].name),
    status: 'listed', verifiedAt: TODAY, addedAt: TODAY,
    gartnerMagicQuadrants: [], it4itValueStreams: [],
  };
}

// Atlas tools that may be the evaluated product of a vendor: same vendor (any word of the vendor name of 3+ letters
// matches the start of the tool's vendor or name).
function candidates(vendor) {
  const words = String(vendor).split(/[^\p{L}\p{N}]+/u).map(norm).filter((w) => w.length >= 3 && !['inc', 'the', 'corp', 'ltd', 'group', 'software', 'technologies', 'systems'].includes(w));
  if (!words.length) return [];
  return catalogue.filter((t) => t.status === 'listed' && words.some((w) => norm(t.vendor).startsWith(w) || norm(t.name).startsWith(w))).slice(0, 25);
}

const report = { added: [], linked: 0, errors: 0, filled: [] };

async function fill(market) {
  const vendors = await research(`Gartner Magic Quadrant for ${market}, ${year} edition.
List every vendor evaluated in this edition, with the product (or service) Gartner evaluated, its placement and the https URL of the page that states it. Also give the URL of Gartner's own document page for this Magic Quadrant if you find it.

Answer with JSON between <json> and </json>: {"gartnerUrl": "https://..." or null, "publishedAt": "YYYY-MM-DD" or null, "vendors": [{"vendor", "product", "placement": "Leader" | "Challenger" | "Visionary" | "Niche Player" | "unknown", "sourceUrl"}]}. If you find no public source that this edition exists, answer {"vendors": []}.`, 25);
  const list = (Array.isArray(vendors?.vendors) ? vendors.vendors : []).filter((v) => text(v.vendor, 200) && text(v.product, 200));
  if (!list.length) { console.log(`::warning::${market}: no vendors found`); return; }
  const gartnerUrl = https(vendors.gartnerUrl) ? vendors.gartnerUrl : null;
  const publishedAt = /^\d{4}-\d\d-\d\d$/.test(vendors.publishedAt ?? '') ? vendors.publishedAt : undefined;

  const answer = await research(`These vendors are in the ${year} Gartner Magic Quadrant for ${market}. For each, decide which Atlas tool is the evaluated product:
- if one of the candidate Atlas tools given with it is that product (or its main product line), answer its "existingId";
- otherwise research the product and give it as "new": {"name", "vendor", "url", "sourceUrl", "description", "descriptionSource", "sourceNote", "subcategoryIds"}. Use the product name, not the vendor name alone, unless the vendor sells it under its own name. For a service (for example managed services), describe the service offering.

${JSON.stringify(list.map((v) => ({ vendor: v.vendor, product: v.product, candidates: candidates(v.vendor).map((t) => ({ id: t.id, name: t.name, vendor: t.vendor, description: t.description?.slice(0, 160) })) })), null, 1)}

Answer with a JSON array between <json> and </json>, one object per vendor in the same order: {"vendor", "existingId"} or {"vendor", "new": {...}}.`, Math.min(40, list.length * 2 + 4));

  const byVendor = new Map((Array.isArray(answer) ? answer : []).map((a) => [norm(a.vendor), a]));
  const names = new Map(catalogue.map((t) => [norm(t.name), t]));
  let count = 0;
  for (const v of list) {
    try {
      const a = byVendor.get(norm(v.vendor));
      if (!a) throw new Error('no answer');
      let t = a.existingId ? catalogue.find((x) => x.id === a.existingId && x.status === 'listed') : null;
      if (!t && a.new) {
        const n = newTool(a.new);
        t = names.get(norm(n.name));
        if (t?.status === 'removed') continue; // removed by the editor: never added again
        if (!t) {
          t = n;
          catalogue.push(t);
          names.set(norm(t.name), t);
          report.added.push({ id: t.id, name: t.name, vendor: t.vendor, sub: SUB[t.subcategoryIds[0]].name, change: `Added as vendor in the ${year} Gartner Magic Quadrant for ${market}.` });
        }
      }
      if (!t || t.status !== 'listed') throw new Error('no matching tool');
      t.gartnerMagicQuadrants ??= [];
      if (t.gartnerMagicQuadrants.some((g) => g.market === market && g.year === year)) continue;
      const placement = PLACEMENTS.includes(v.placement) ? v.placement : 'unknown';
      t.gartnerMagicQuadrants.push({
        market, year, vendor: v.vendor.trim(), ...(publishedAt ? { publishedAt } : {}),
        sourceUrl: gartnerUrl ?? (https(v.sourceUrl) ? v.sourceUrl : undefined),
        placement,
        ...(placement !== 'unknown' && https(v.sourceUrl) ? { placementSource: v.sourceUrl } : {}),
        placementCheckedAt: TODAY,
      });
      report.linked++;
      count++;
    } catch (err) {
      report.errors++;
      console.log(`::warning::${market} / ${v.vendor}: ${err.message}`);
    }
  }
  report.filled.push(`${market} (${count})`);
}

const jobs = todo.map((m) => () => fill(m));
await Promise.all(Array.from({ length: PARALLEL }, async () => {
  for (let job; (job = jobs.shift());) {
    try { await job(); } catch (err) { report.errors++; console.log(`::warning::${err.message}`); }
  }
}));

catalogue.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
writeFileSync('atlas/tools.json', '[\n' + catalogue.map((t) => JSON.stringify(t)).join(',\n') + '\n]\n');
// Add to today's report of maintain-atlas.mjs (or start one).
let day = activity[0]?.date === TODAY ? activity[0] : null;
if (!day) { day = { date: TODAY, checked: 0, confirmed: 0, unverified: 0, updated: [], added: [], discontinued: [], errors: 0, searched: [] }; activity.unshift(day); }
day.added = [...(day.added ?? []), ...report.added];
const line = `Gartner Magic Quadrants filled: ${report.filled.join(', ') || 'none'}; ${report.added.length} tools added.`;
day.summary = day.summary ? `${day.summary} ${line}` : line;
writeFileSync('atlas/activity.json', JSON.stringify(activity.slice(0, 52), null, 2) + '\n');
console.log(`${line} ${report.linked} tools linked to a Magic Quadrant.`);
if (report.errors) console.log(`${report.errors} problems, see the warnings above.`);

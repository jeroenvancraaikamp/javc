// Shared parts of the scripts that research the IT4ESM Atlas with Claude: scripts/maintain-atlas.mjs (the nightly
// update) and scripts/atlas-add-vendors.mjs (vendor websites submitted on /it4esm-atlas/add/). Same model, tools,
// source policy and taxonomy for both, and the same checks before an answer goes into atlas/tools.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';

export const MODEL = 'claude-sonnet-5-5';
export const TODAY = new Date().toISOString().slice(0, 10);

export const TAXONOMY = JSON.parse(readFileSync('src/data/atlas-taxonomy.json', 'utf8'));
export const SUBS = TAXONOMY.sections.flatMap((s) => s.groups.flatMap((g) => g.subs.map((x) => ({ ...x, group: g.name, section: s.id, sectionName: s.name }))));
export const SUB = Object.fromEntries(SUBS.map((x) => [x.id, x]));

// Names compared without case, accents, spaces or punctuation; the id of a tool is a hash of its name and producer.
export const norm = (s) => String(s ?? '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
export const toolId = (name, vendor) => createHash('sha256').update(`${norm(name)}|${norm(vendor)}`).digest('hex').slice(0, 16);

// atlas/tools.json: sorted by name, one tool per line.
export const readCatalogue = () => JSON.parse(readFileSync('atlas/tools.json', 'utf8'));
export function writeCatalogue(catalogue) {
  catalogue.sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));
  writeFileSync('atlas/tools.json', '[\n' + catalogue.map((t) => JSON.stringify(t)).join(',\n') + '\n]\n');
}

// --- Claude with web search ------------------------------------------------------------------------------
const taxonomyText = SUBS.map((x) => `${x.id}: ${x.sectionName} › ${x.group} › ${x.name} (${x.desc})`).join('\n');
export const SYSTEM = `You maintain the IT4ESM Atlas on javc.nl, a directory of IT management tools, business applications, workplace platforms and technology platforms for IT architects and consultants.

Source policy:
- Research the actual product with web search and web fetch. Use the producer's own website and official documentation first; use credible specialist publications or clearly identifiable software directories only when producer information is unavailable or insufficient.
- Match the exact product and producer. Never substitute a generic category description and never invent features.
- Descriptions are short, factual English paraphrases of what the product does (one to three sentences, at most 450 characters), not marketing copy.
- Record the exact page that supports the description (sourceUrl), whether it is the producer's own content (descriptionSource "producer") or a third party's ("third-party"), and a sourceNote: what was checked, on which page, and any limitations (for example an acquisition or a renamed product). The note must not claim independent testing.
- Keep the producer's website in url (https). Only use https URLs that you actually opened or found in search results.
- Classify by the product's supported purpose, using only subcategory ids from the taxonomy below. A product may have several subcategories when it clearly serves each of them.
- A missing or moved page alone is not a reason to call a product discontinued; only clear evidence (an end-of-life notice, a statement by the producer) is.

Taxonomy (subcategory id: section › group › subcategory):
${taxonomyText}`;

let client; // created on first use, so that --dry runs need no API key
export async function research(prompt, maxUses) {
  client ??= new Anthropic();
  const messages = [{ role: 'user', content: prompt }];
  for (let round = 0; round < 6; round++) {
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

// --- checking answers before they go into the catalogue ---------------------------------------------------
export const https = (u) => { try { const x = new URL(u); return x.protocol === 'https:' && x.hostname.includes('.') && !x.username && !x.password; } catch { return false; } };
export const text = (s, max) => typeof s === 'string' && s.trim().length > 0 && s.length <= max;
export function fields(answer, base) {
  const r = Object.fromEntries(Object.entries(answer).filter(([, v]) => v !== null && v !== ''));
  const out = {};
  if (r.name !== undefined) { if (!text(r.name, 200)) throw new Error('bad name'); out.name = r.name.trim(); }
  if (r.vendor !== undefined) { if (!text(r.vendor, 200)) throw new Error('bad vendor'); out.vendor = r.vendor.trim(); }
  if (r.url !== undefined) { if (!https(r.url)) throw new Error('bad url'); out.url = r.url; }
  if (r.sourceUrl !== undefined) { if (!https(r.sourceUrl)) throw new Error('bad sourceUrl'); out.sourceUrl = r.sourceUrl; }
  if (r.description !== undefined) { if (!text(r.description, 600)) throw new Error('bad description'); out.description = r.description.trim(); }
  if (r.descriptionSource !== undefined) { if (!['producer', 'third-party'].includes(r.descriptionSource)) throw new Error('bad descriptionSource'); out.descriptionSource = r.descriptionSource; }
  if (r.sourceNote !== undefined) { if (!text(r.sourceNote, 1500)) throw new Error('bad sourceNote'); out.sourceNote = r.sourceNote.trim(); }
  if (r.subcategoryIds !== undefined) {
    const ids = [...new Set(r.subcategoryIds)].filter((s) => SUB[s]);
    if (!ids.length) throw new Error('no valid subcategory');
    out.subcategoryIds = ids;
  }
  const merged = { ...base, ...out };
  out.catalogueViewIds = [...new Set(merged.subcategoryIds.map((s) => SUB[s].section))];
  return out;
}

// A new catalogue entry from checked fields (see fields()), as the nightly update adds them.
export function newTool(f) {
  for (const k of ['name', 'vendor', 'url', 'sourceUrl', 'description', 'sourceNote']) if (!f[k]) throw new Error(`missing ${k}`);
  return {
    id: toolId(f.name, f.vendor),
    ...f,
    descriptionSource: f.descriptionSource ?? 'producer',
    tags: f.subcategoryIds.map((s) => SUB[s].name),
    status: 'listed',
    verifiedAt: TODAY,
    addedAt: TODAY,
    gartnerMagicQuadrants: [],
    it4itValueStreams: [],
  };
}

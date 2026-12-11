// Daily maintenance of the IT4ESM Atlas (atlas/tools.json), run by the GitHub Action "Update IT4ESM Atlas"
// every night; the result goes live straight away. With Claude and web search it:
//   - re-checks the tools whose last check is oldest (ATLAS_CHECK, default 40): description, producer, links, source,
//     classification; a product that has clearly been discontinued is hidden (status "discontinued", kept in the data);
//     products the editor removed on the site (status "removed") are never re-checked nor added again;
//   - looks for notable products missing from the subcategories that were searched longest ago (ATLAS_NEW_SUBS, default 3);
//   - records what changed in atlas/activity.json (shown on /it4esm-atlas/changes/); the Worker e-mails that report at
//     07:30 Amsterdam time to Jeroen and the subscribers (worker/atlas-subscribers.js).
// Same source policy as the original Atlas: producer content first, then credible third-party sources; exact products,
// no invented descriptions; the evidence URL, research date and a source note are kept for every tool.
//   node scripts/maintain-atlas.mjs           needs ANTHROPIC_API_KEY
//   node scripts/maintain-atlas.mjs --dry     only list what would be checked
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { TODAY, SUBS, readCatalogue, writeCatalogue, norm, research, text, fields, newTool } from './atlas-shared.mjs';

const CHECK = Number(process.env.ATLAS_CHECK || 40);
const NEW_SUBS = Number(process.env.ATLAS_NEW_SUBS || 3);
const PER_CALL = 5; // tools re-checked in one conversation with Claude
const PARALLEL = 3;
const DRY = process.argv.includes('--dry');

const catalogue = readCatalogue();
const state = existsSync('atlas/maintenance.json') ? JSON.parse(readFileSync('atlas/maintenance.json', 'utf8')) : { searched: {} };
const activity = existsSync('atlas/activity.json') ? JSON.parse(readFileSync('atlas/activity.json', 'utf8')) : [];
// --- what to do today ----------------------------------------------------------------------------------
const listed = catalogue.filter((t) => t.status === 'listed');
const lastLook = (t) => [t.verifiedAt, t.lastChecked].filter(Boolean).sort().pop() ?? '';
const toCheck = [...listed].sort((a, b) => lastLook(a).localeCompare(lastLook(b)) || a.id.localeCompare(b.id)).slice(0, CHECK);
const toSearch = [...SUBS].sort((a, b) => (state.searched[a.id] ?? '').localeCompare(state.searched[b.id] ?? '') || a.id.localeCompare(b.id)).slice(0, NEW_SUBS);

console.log(`Re-check ${toCheck.length} tools (last checked ${lastLook(toCheck[0]) || 'never'} … ${lastLook(toCheck.at(-1)) || 'never'})`);
console.log(`Look for missing tools in: ${toSearch.map((x) => x.name).join('; ')}`);
if (DRY) process.exit(0);
if (!process.env.ANTHROPIC_API_KEY) {
  console.log('::warning::ANTHROPIC_API_KEY is not set, so the Atlas was not updated. Add it as a repository secret.');
  process.exit(0);
}

// Claude with web search (research()), the source policy and the checks on its answers (fields()): scripts/atlas-shared.mjs.
const brief = (t) => ({ id: t.id, name: t.name, vendor: t.vendor, url: t.url, sourceUrl: t.sourceUrl, description: t.description, subcategoryIds: t.subcategoryIds, verifiedAt: t.verifiedAt });

const report = { date: TODAY, checked: 0, confirmed: 0, unverified: 0, updated: [], added: [], discontinued: [], errors: 0 };

async function checkBatch(batch) {
  const answer = await research(`Re-check these ${batch.length} catalogue entries (JSON). For each, research the product now and decide:
- "confirmed": the entry is still correct (you may still give a better sourceUrl/sourceNote);
- "updated": something is wrong or outdated; give only the corrected fields (name, vendor, url, sourceUrl, description, descriptionSource, sourceNote, subcategoryIds);
- "discontinued": clear evidence that the product is no longer offered;
- "unverified": you could not find reliable information.
Always give "change": one short English sentence on what you found or changed (shown in the public daily report).

Entries:
${JSON.stringify(batch.map(brief), null, 1)}

Answer with a JSON array between <json> and </json>, one object per entry: {"id", "verdict", "change", ...corrected fields}.`, batch.length * 4);
  for (const r of Array.isArray(answer) ? answer : []) {
    const t = catalogue.find((x) => x.id === r.id && batch.includes(x));
    if (!t) continue;
    try {
      t.lastChecked = TODAY;
      const change = text(r.change, 400) ? r.change.trim() : '';
      if (r.verdict === 'confirmed') {
        try { Object.assign(t, fields({ sourceUrl: r.sourceUrl, sourceNote: r.sourceNote, descriptionSource: r.descriptionSource }, t)); } catch { /* keep the old evidence */ }
        t.verifiedAt = TODAY;
        report.confirmed++;
      } else if (r.verdict === 'updated') {
        const before = { name: t.name, description: t.description };
        Object.assign(t, fields(r, t), { verifiedAt: TODAY });
        report.updated.push({ id: t.id, name: t.name, was: before.name !== t.name ? before.name : undefined, change });
      } else if (r.verdict === 'discontinued') {
        Object.assign(t, { status: 'discontinued', verifiedAt: TODAY }, text(r.sourceNote, 1500) ? { sourceNote: r.sourceNote.trim() } : {});
        report.discontinued.push({ id: t.id, name: t.name, change });
      } else report.unverified++;
      report.checked++;
    } catch (err) {
      report.errors++;
      console.log(`::warning::${t.name}: ${err.message}`);
    }
  }
}

async function searchSub(sub) {
  const known = catalogue.filter((t) => t.status !== 'removed' && t.subcategoryIds.includes(sub.id)).map((t) => `${t.name} (${t.vendor})`);
  // Products the editor removed with the bin on the site (status "removed"): never added again.
  const removed = catalogue.filter((t) => t.status === 'removed').map((t) => `${t.name} (${t.vendor})`);
  const answer = await research(`Find up to 3 notable, currently offered products that belong in the subcategory "${sub.name}" (${sub.id}: ${sub.desc}) and are missing from the catalogue. Prefer widely used or recognised products. Skip anything already listed below, also under another name or edition.

Already in this subcategory:
${known.join('\n') || '(none)'}

All other product names in the catalogue (also skip these):
${catalogue.filter((t) => t.status !== 'removed' && !t.subcategoryIds.includes(sub.id)).map((t) => t.name).join('; ')}
${removed.length ? `\nRemoved by the editor because they do not belong in the Atlas (never suggest these, nor other editions of them):\n${removed.join('; ')}\n` : ''}
Answer with a JSON array between <json> and </json> (empty when nothing notable is missing), each {"name", "vendor", "url", "sourceUrl", "description", "descriptionSource", "sourceNote", "subcategoryIds", "change"} where "change" is one short English sentence on why it was added.`, 10);
  const names = new Set(catalogue.map((t) => norm(t.name)));
  for (const r of (Array.isArray(answer) ? answer : []).slice(0, 3)) {
    try {
      if (!text(r.name, 200) || names.has(norm(r.name))) continue;
      const base = { subcategoryIds: [sub.id] };
      const t = newTool(fields({ ...r, subcategoryIds: r.subcategoryIds ?? [sub.id] }, base));
      catalogue.push(t);
      names.add(norm(t.name));
      report.added.push({ id: t.id, name: t.name, vendor: t.vendor, sub: sub.name, change: text(r.change, 400) ? r.change.trim() : '' });
    } catch (err) {
      report.errors++;
      console.log(`::warning::new tool in ${sub.name}: ${err.message}`);
    }
  }
  state.searched[sub.id] = TODAY;
}

const jobs = [];
for (let i = 0; i < toCheck.length; i += PER_CALL) jobs.push(() => checkBatch(toCheck.slice(i, i + PER_CALL)));
for (const sub of toSearch) jobs.push(() => searchSub(sub));
await Promise.all(Array.from({ length: PARALLEL }, async () => {
  for (let job; (job = jobs.shift());) {
    try { await job(); } catch (err) { report.errors++; console.log(`::warning::${err.message}`); }
  }
}));

// --- save -----------------------------------------------------------------------------------------------
writeCatalogue(catalogue);
writeFileSync('atlas/maintenance.json', JSON.stringify(state, null, 2) + '\n');
report.searched = toSearch.map((x) => x.name);
report.summary = `Checked ${report.checked} tools: ${report.confirmed} confirmed, ${report.updated.length} updated, ${report.discontinued.length} discontinued, ${report.unverified} could not be verified. Searched ${report.searched.join(', ')} for missing products: ${report.added.length} added.`;
activity.unshift(report);
writeFileSync('atlas/activity.json', JSON.stringify(activity.slice(0, 52), null, 2) + '\n');
console.log(report.summary);
if (report.errors) console.log(`${report.errors} problems, see the warnings above.`);

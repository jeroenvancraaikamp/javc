// Adds the products of submitted vendor websites to the IT4ESM Atlas (atlas/tools.json), run by the GitHub Action
// "Add vendors to the IT4ESM Atlas" when the editor submits websites on /it4esm-atlas/add/. That page stores each
// submission as atlas/submissions/<UTC time>-<random>.json: { "urls": [...], "submittedAt", "submittedBy" }.
// For every URL Claude reads the vendor's site (same model, source policy and taxonomy as the nightly update,
// scripts/atlas-shared.mjs) and lists its products that belong in the Atlas; new ones go live straight away, the
// editor removes unwanted ones with the bin on the card. Products already in the catalogue (by name, any status) are
// skipped, so tools the editor removed are never added again.
// What was added is recorded in atlas/activity.json (today's report, shown on /it4esm-atlas/changes/) and, per
// submission, in atlas/submissions-log.json, which the page reads to show the result. Processed submissions are deleted.
//   node scripts/atlas-add-vendors.mjs           needs ANTHROPIC_API_KEY
//   node scripts/atlas-add-vendors.mjs --dry     only list the pending submissions
import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync } from 'node:fs';
import { TODAY, readCatalogue, writeCatalogue, norm, research, https, text, fields, newTool } from './atlas-shared.mjs';

const DIR = 'atlas/submissions';
const LOG = 'atlas/submissions-log.json';
const MAX_URLS = 10; // per submission, as on the page
const PER_URL = 15; // new tools per vendor website at most
const PARALLEL = 3;
const DRY = process.argv.includes('--dry');

// --- pending submissions ----------------------------------------------------------------------------------
const files = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.json')).sort() : [];
const submissions = [];
for (const f of files) {
  const id = f.replace(/\.json$/, '');
  try {
    const s = JSON.parse(readFileSync(`${DIR}/${f}`, 'utf8'));
    const urls = [...new Set((Array.isArray(s.urls) ? s.urls : []).map((u) => String(u).trim()).filter(https))].slice(0, MAX_URLS);
    submissions.push({ id, file: f, urls, submittedAt: s.submittedAt ?? '', submittedBy: s.submittedBy ?? '' });
  } catch (err) {
    submissions.push({ id, file: f, urls: [], submittedAt: '', submittedBy: '', error: `unreadable submission: ${err.message}` });
  }
}

console.log(submissions.length ? `${submissions.length} pending submission(s):` : 'No pending submissions.');
for (const s of submissions) console.log(`  ${s.file}${s.submittedBy ? ` by ${s.submittedBy}` : ''}: ${s.urls.join(', ') || s.error || '(no valid https URLs)'}`);
if (DRY || !submissions.length) process.exit(0);
if (!process.env.ANTHROPIC_API_KEY) {
  // The submissions stay where they are, so they are processed once the secret is there.
  console.log('::warning::ANTHROPIC_API_KEY is not set, so the submissions were not processed. Add it as a repository secret.');
  process.exit(0);
}

// --- research every vendor website ------------------------------------------------------------------------
const catalogue = readCatalogue();
const names = new Set(catalogue.map((t) => norm(t.name)));
const ids = new Set(catalogue.map((t) => t.id));
const added = []; // for today's report in atlas/activity.json
let errors = 0;

async function vendor(url) {
  const result = { url, added: [], skipped: [] };
  const removed = catalogue.filter((t) => t.status === 'removed').map((t) => `${t.name} (${t.vendor})`);
  const answer = await research(`Open the vendor website ${url} and list the products this vendor currently offers that belong in the IT4ESM Atlas: IT management, enterprise service management, business applications, workplace platforms or technology platforms that fit a subcategory of the taxonomy. List each sellable product (or clearly separate product edition) once, at most ${PER_URL}; leave out services, consulting, hardware without its own management software, and features that are only part of another listed product. Research each product on the producer's own pages, with credible third-party sources only where those are insufficient.

Products already in the catalogue (skip these, also under another name or edition):
${catalogue.filter((t) => t.status !== 'removed').map((t) => t.name).join('; ')}
${removed.length ? `\nRemoved by the editor because they do not belong in the Atlas (never suggest these, nor other editions of them):\n${removed.join('; ')}\n` : ''}
Answer with a JSON array between <json> and </json> (empty when the site offers nothing that belongs in the Atlas or everything is already listed), each {"name", "vendor", "url", "sourceUrl", "description", "descriptionSource", "sourceNote", "subcategoryIds", "change"} where "change" is one short English sentence on why it was added.`, 20);
  for (const r of (Array.isArray(answer) ? answer : []).slice(0, PER_URL)) {
    try {
      if (!text(r?.name, 200)) continue;
      if (names.has(norm(r.name))) { result.skipped.push(r.name.trim()); continue; }
      if (!Array.isArray(r.subcategoryIds)) throw new Error('no subcategory');
      const t = newTool(fields(r, {}));
      if (ids.has(t.id)) { result.skipped.push(t.name); continue; }
      catalogue.push(t);
      names.add(norm(t.name));
      ids.add(t.id);
      result.added.push({ id: t.id, name: t.name, vendor: t.vendor });
      added.push({ id: t.id, name: t.name, vendor: t.vendor, sub: t.tags[0], change: text(r.change, 400) ? r.change.trim() : `Found on the submitted vendor website ${new URL(url).hostname}.` });
    } catch (err) {
      errors++;
      console.log(`::warning::${url}: ${r?.name ?? 'product'}: ${err.message}`);
    }
  }
  return result;
}

const jobs = submissions.flatMap((s) => (s.results = s.urls.map((u) => ({ url: u }))));
const queue = [...jobs];
await Promise.all(Array.from({ length: PARALLEL }, async () => {
  for (let job; (job = queue.shift());) {
    try { Object.assign(job, await vendor(job.url)); } catch (err) {
      errors++;
      Object.assign(job, { added: [], skipped: [], error: err.message });
      console.log(`::warning::${job.url}: ${err.message}`);
    }
  }
}));

// --- save -------------------------------------------------------------------------------------------------
writeCatalogue(catalogue);

if (added.length) {
  const activity = existsSync('atlas/activity.json') ? JSON.parse(readFileSync('atlas/activity.json', 'utf8')) : [];
  const hosts = [...new Set(jobs.filter((j) => j.added?.length).map((j) => new URL(j.url).hostname.replace(/^www\./, '')))].join(', ');
  const note = `Added ${added.length} product${added.length === 1 ? '' : 's'} from submitted vendor websites (${hosts}).`;
  let report = activity.find((r) => r.date === TODAY);
  if (report) {
    report.added.push(...added);
    report.summary = `${report.summary ?? ''} ${note}`.trim();
  } else {
    report = { date: TODAY, checked: 0, confirmed: 0, unverified: 0, updated: [], added, discontinued: [], errors: 0, searched: [], summary: note };
    activity.unshift(report);
  }
  writeFileSync('atlas/activity.json', JSON.stringify(activity.slice(0, 52), null, 2) + '\n');
}

const log = existsSync(LOG) ? JSON.parse(readFileSync(LOG, 'utf8')) : [];
const processedAt = new Date().toISOString();
for (const s of submissions) {
  log.unshift({ id: s.id, urls: s.urls, submittedAt: s.submittedAt, submittedBy: s.submittedBy, processedAt, results: s.results, ...(s.error ? { error: s.error } : {}) });
  unlinkSync(`${DIR}/${s.file}`);
}
writeFileSync(LOG, JSON.stringify(log.slice(0, 50), null, 2) + '\n');

console.log(`Processed ${submissions.length} submission(s) with ${jobs.length} website(s): ${added.length} product(s) added.`);
if (errors) console.log(`${errors} problems, see the warnings above.`);

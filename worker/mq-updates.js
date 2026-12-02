// New editions of the Gartner Magic Quadrants on the IT4ESM Atlas. The nightly GitHub Action finds them
// (scripts/atlas-mq-editions.mjs, atlas/mq-editions.json, published as /atlas/mq-editions.json by scripts/build-atlas.mjs).
// - notifyMqUpdates(env): cron (worker/index.js), e-mails Jeroen (ATLAS_REPORT_TO, else CONTACT_TO) once per new edition;
//   the D1 table atlas_state, key 'mq_notified', keeps which editions were mailed.
// - mqSection(env, request, lang, esc): the section "Gartner Magic Quadrant updates" on /stats (worker/stats.js).
import { mqUpdateMail } from '../scripts/atlas-mail.mjs';

const SITE = 'https://javc.nl';
const FROM = 'IT4ESM Atlas (JAVC) <info@javc.nl>';
const RECENT_DAYS = 14; // older finds are not mailed any more (e.g. the first deploy after a long pause)
const key = (u) => `${u.market}|${u.year}|${u.publishedAt ?? ''}`;

async function editions(env, base = SITE) {
  const res = await env.ASSETS.fetch(new Request(new URL('/atlas/mq-editions.json', base))).catch(() => null);
  return res?.ok ? res.json().catch(() => null) : null;
}

export async function notifyMqUpdates(env) {
  if (!env.DB || !env.SMTP2GO_API_KEY) return;
  const data = await editions(env);
  const since = new Date(Date.now() - RECENT_DAYS * 864e5).toISOString().slice(0, 10);
  const recent = (data?.updates ?? []).filter((u) => u.detectedAt >= since);
  if (!recent.length) return;
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS atlas_state (key TEXT PRIMARY KEY, value TEXT)').run();
  const row = await env.DB.prepare("SELECT value FROM atlas_state WHERE key = 'mq_notified'").first();
  let done = [];
  try { done = JSON.parse(row?.value || '[]'); } catch {}
  for (const u of recent.filter((x) => !done.includes(key(x)))) {
    // Recorded before sending, so a failing mail is not retried every 15 minutes (the failure is logged).
    done = [key(u), ...done].slice(0, 300);
    await env.DB.prepare("INSERT INTO atlas_state (key, value) VALUES ('mq_notified', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").bind(JSON.stringify(done)).run();
    const mail = mqUpdateMail(u);
    const res = await fetch('https://api.smtp2go.com/v3/email/send', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'X-Smtp2go-Api-Key': env.SMTP2GO_API_KEY },
      body: JSON.stringify({ sender: FROM, to: [env.ATLAS_REPORT_TO || env.CONTACT_TO], subject: mail.subject, text_body: mail.text, html_body: mail.html }),
    }).catch((err) => { console.error('smtp2go fetch', err); return null; });
    const out = res ? await res.json().catch(() => ({})) : {};
    if (!res?.ok || !out?.data?.succeeded) console.error('mq update mail failed', u.market, res?.status, JSON.stringify(out));
    else console.log(`mq update mailed: ${u.market} ${u.year}`);
  }
}

const TEXT = {
  en: { title: 'Gartner Magic Quadrant updates', mq: 'Magic Quadrant', edition: 'Edition', published: 'Published', previous: 'Previous', found: 'Found on', none: 'No new editions found yet. The nightly Atlas run checks about 12 Magic Quadrants a night, so each one roughly every 4 to 5 days; a new edition is e-mailed to you and listed here.', all: (n) => `All ${n} Magic Quadrants: latest known edition`, checked: 'Checked', never: 'not yet', unknown: 'unknown', note: 'Found by an automatic web search in Gartner\'s pages and vendor announcements; check the source.' },
  nl: { title: 'Updates van Gartner Magic Quadrants', mq: 'Magic Quadrant', edition: 'Editie', published: 'Gepubliceerd', previous: 'Vorige', found: 'Gevonden op', none: 'Nog geen nieuwe edities gevonden. De nachtelijke Atlas-update controleert zo\'n 12 Magic Quadrants per nacht, dus elk ongeveer om de 4 à 5 dagen; een nieuwe editie krijg je per mail en staat hier.', all: (n) => `Alle ${n} Magic Quadrants: laatst bekende editie`, checked: 'Gecontroleerd', never: 'nog niet', unknown: 'onbekend', note: 'Gevonden met een automatische zoekactie in Gartners pagina\'s en aankondigingen van leveranciers; controleer de bron.' },
  fr: { title: 'Mises à jour des Magic Quadrants de Gartner', mq: 'Magic Quadrant', edition: 'Édition', published: 'Publié', previous: 'Précédente', found: 'Trouvé le', none: 'Aucune nouvelle édition trouvée pour l\'instant. La mise à jour nocturne de l\'Atlas vérifie environ 12 Magic Quadrants par nuit ; une nouvelle édition vous est envoyée par e-mail et figure ici.', all: (n) => `Les ${n} Magic Quadrants : dernière édition connue`, checked: 'Vérifié', never: 'pas encore', unknown: 'inconnu', note: 'Trouvé par une recherche web automatique ; vérifiez la source.' },
  de: { title: 'Aktualisierungen der Gartner Magic Quadrants', mq: 'Magic Quadrant', edition: 'Ausgabe', published: 'Veröffentlicht', previous: 'Vorherige', found: 'Gefunden am', none: 'Noch keine neuen Ausgaben gefunden. Das nächtliche Atlas-Update prüft etwa 12 Magic Quadrants pro Nacht; eine neue Ausgabe erhalten Sie per E-Mail und sie steht hier.', all: (n) => `Alle ${n} Magic Quadrants: letzte bekannte Ausgabe`, checked: 'Geprüft', never: 'noch nicht', unknown: 'unbekannt', note: 'Gefunden durch eine automatische Websuche; bitte die Quelle prüfen.' },
};
const LOCALE = { en: 'en-GB', nl: 'nl-NL', fr: 'fr-FR', de: 'de-DE' };

export async function mqSection(env, request, lang, esc) {
  const T = TEXT[lang] ?? TEXT.en;
  const data = await editions(env, request.url);
  const day = (d) => (d ? new Date(d + 'T12:00:00Z').toLocaleDateString(LOCALE[lang] ?? 'en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : T.unknown);
  const a = (href, label) => (href ? `<a href="${esc(href)}">${esc(label)}</a>` : esc(label));
  const updates = data?.updates ?? [];
  const markets = Object.entries(data?.markets ?? {});
  const list = updates.length
    ? `<table><tr><th>${T.found}</th><th>${T.mq}</th><th>${T.edition}</th><th>${T.published}</th><th>${T.previous}</th></tr>${updates.map((u) => `<tr>
        <td class="nw">${day(u.detectedAt)}</td><td>${a(u.url || u.sourceUrl, u.market)}${u.url && u.sourceUrl ? ` <small>(${a(u.sourceUrl, 'bron/source')})</small>` : ''}</td>
        <td>${esc(u.year)}</td><td class="nw">${day(u.publishedAt)}</td><td class="nw">${esc(u.previous?.year ?? '')}${u.previous?.publishedAt ? ` (${day(u.previous.publishedAt)})` : ''}</td></tr>`).join('')}</table>
      <p class="muted"><small>${T.note}</small></p>`
    : `<p class="muted">${T.none}</p>`;
  const all = markets.length ? `<details class="ans"><summary>${T.all(markets.length)}</summary><table><tr><th>${T.mq}</th><th>${T.edition}</th><th>${T.published}</th><th>${T.checked}</th></tr>${markets
    .sort((x, y) => String(y[1].publishedAt ?? '').localeCompare(String(x[1].publishedAt ?? '')))
    .map(([m, k]) => `<tr><td>${a(k.url, m)}</td><td>${esc(k.year ?? '')}</td><td class="nw">${day(k.publishedAt)}</td><td class="nw">${k.checkedAt ? day(k.checkedAt) : T.never}</td></tr>`).join('')}</table></details>` : '';
  return { title: T.title, html: list + all };
}

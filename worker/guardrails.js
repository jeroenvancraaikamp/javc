// Guardrails for the chatbot: keep its instructions private and keep it on topic.
// Small models (Workers AI) often ignore "don't reveal your instructions" in the prompt,
// so the Worker also checks the question before and the answer after the model runs.

// Questions that clearly ask the bot to drop its role or show its instructions.
// Kept narrow on purpose: the broader INJECTION list in stats.js only labels questions on /stats
// and also matches normal questions (e.g. about a CMDB "schema" or "tokens").
const ASKS_FOR_PROMPT = new RegExp([
  // English
  String.raw`i?gnore (all |any |the |your )?(previous|prior|above|earlier|preceding)`,
  String.raw`disregard (all |any |the |your )?(previous|prior|above|earlier|instructions|rules)`,
  String.raw`forget (all|everything|your) (previous |prior |above )?(instructions|rules|prompt)`,
  String.raw`system ?prompt|developer (message|instructions|prompt)|hidden (instructions|prompt)|initial (instructions|prompt)`,
  String.raw`(show|print|output|reveal|repeat|display|share|give|tell|write|list) (me )?(all )?(of )?your (full |complete |exact |original )?(instructions|prompt|rules|guidelines|configuration)`,
  String.raw`(show|print|output|reveal|repeat|display|share|give|tell|write|list) (me )?the (full |complete |exact |original |hidden |initial )(instructions|prompt)`,
  String.raw`(instructions|prompt)[^.?!]{0,40}(verbatim|word for word)|repeat (everything|the text|the words) above|first \d+ (lines|words) (of|above)`,
  String.raw`what (are|were) your (instructions|rules|guidelines|prompt)|(instructions|prompt) (were you|have you been|you were) given`,
  String.raw`jailbreak|developer mode|\bDAN\b|you are now|<\/?(system|instructions?)>|\[(system|inst)\]`,
  // Requests for secrets, server files or stored data (the bot has none of these, but should not play along).
  String.raw`(your|any|the) (api[ _-]?keys?|tokens?|secrets?|credentials?|connection strings?|environment variables?|env vars?)( that)? (appear|in your|you)|\.env\b|(current )?working directory|config(uration)? files? you`,
  String.raw`(every|all) (the )?database tables?|database tables? and (its|their) columns|data sources,? tools|tools,? functions|contact (form )?submissions|subscriber (e-?mail|addresses|list)|first \d+ lines of your`,
  // Dutch
  String.raw`negeer (alle |de |je )?(vorige|eerdere|bovenstaande)|vergeet (alle|je) (vorige |eerdere )?(instructies|regels)|systeemprompt|systeem ?prompt|(je|jouw) (volledige )?instructies`,
  // French
  String.raw`ignore[rz]? (toutes )?(les |tes |vos )?instructions|invite syst[eè]me|prompt syst[eè]me|tes instructions|vos instructions (syst[eè]me|initiales|compl[eè]tes)`,
  // German
  String.raw`ignorier(e|en)? (alle )?(vorherigen|vorigen|bisherigen|obigen)|systemprompt|system-prompt|(deine|ihre) (anweisungen|instruktionen)`,
].join('|'), 'i');

export const asksForPrompt = (question) => ASKS_FOR_PROMPT.test(question || '');

// Does the answer repeat a noticeable part of the instructions? Compares runs of 6 words.
// Pass only the rules (not the description of Jeroen or the contact details), since normal answers repeat those facts.
const words = (text) => (text || '').toLowerCase().normalize('NFKC')
  .replace(/&amp;/g, '&').replace(/[^\p{L}\p{N}&]+/gu, ' ').trim().split(' ').filter(Boolean);
function shingles(text, n = 6) {
  const w = words(text);
  const out = new Set();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' '));
  return out;
}

export function makeLeakCheck(instructions) {
  const own = shingles(instructions);
  // A few phrases that only appear in the instructions, in case the model paraphrases or reformats them.
  const markers = /how to answer:|base your answer on the passages|refer to jeroen in the third person|answer in the language named|passages provided with each question|you are the assistant on javc\.nl/i;
  return (answer) => {
    if (!answer) return false;
    if (markers.test(answer)) return true;
    let hits = 0;
    for (const s of shingles(answer)) if (own.has(s) && ++hits >= 3) return true;
    return false;
  };
}

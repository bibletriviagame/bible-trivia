// QUESTION CHECKER: checks that every answer appears in the verse it cites.
// Run it from the bible-trivia folder with:  node tools/check-questions.js
// It lists questions to read over by hand. A listed question can still be fine
// when the verse says the same thing in other words.
const dir = require("path").resolve(__dirname, "..");
global.window = {}; const B = {};
window.bibleLoaded = (t, b, ch) => B[b] = ch;
require(dir + '/data/bible/books.js');
for (const b of window.BIBLE_BOOKS) require(dir + '/data/bible/BSB/' + b.file + '.js');
require(dir + '/data/topics.js');
require(dir + '/data/questions.js');
for (const f of require('fs').readdirSync(dir + '/data').filter(f => /^questions-.+\.js$/.test(f))) require(dir + '/data/' + f);
const Q = window.QUESTIONS;
const ids = new Set(); for (const t of window.TOPICS) { ids.add(t.id); (t.parts||[]).forEach(p => ids.add(t.id + ':' + p.id)); }
const norm = s => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[“”"“”!.,?]/g, '');
const stop = new Set(['the','a','an','and','in','of','to','his','her','he','was','on','with','at','it','all','who','what','one','s']);
let flagged = 0; const seen = new Set();
for (const q of Q) {
  if (seen.has(q.question)) console.log('DUPLICATE', q.question); seen.add(q.question);
  if (q.wrong.length !== 3 || q.wrong.includes(q.answer)) console.log('BAD CHOICES', q.question);
  for (const t of q.topics || []) if (!ids.has(t)) console.log('BAD TOPIC', t, q.question);
  const m = q.ref.match(/^(.+) (\d+):(\d+)(?:-(\d+))?$/);
  if (!m || !B[m[1]] || !B[m[1]][m[2]-1]) { console.log('BAD REF', q.ref); continue; }
  const text = B[m[1]][m[2]-1].slice(m[3]-1, +(m[4]||m[3])).join(' ');
  if (!text) { console.log('EMPTY', q.ref); continue; }
  const words = norm(q.answer).split(/\s+/).map(w => w.replace(/'s$/, '')).filter(w => w && !stop.has(w));
  const missing = words.filter(w => !norm(text).includes(w));
  if (missing.length && process.argv[3] !== 'quiet') { flagged++; console.log(`\n[${q.ref}] Q: ${q.question}\n  A: ${q.answer}  (missing: ${missing.join(', ')})\n  V: ${text}`); }
}
const c = {}; Q.forEach(q => { c[q.level] = (c[q.level]||0)+1; });
const t = {}; Q.forEach(q => (q.topics||[]).forEach(x => { const k = x.split(':')[0]; t[k] = (t[k]||0)+1; }));
console.log('\nTOTAL', Q.length, c, 'by topic', t, 'flagged', flagged);

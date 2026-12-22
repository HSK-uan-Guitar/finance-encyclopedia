// Run with node check-study.cjs from this directory. No packages or network needed.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const html = readFileSync('index.html', 'utf8');
const study = readFileSync('study-v2.js', 'utf8');
const app = html.split('<script>')[1].split('</script>')[0];
const scope = {};
runInNewContext(study + app.split('const STORAGE_KEY')[0] + `
  Object.assign(this, {CHAPTERS, ALL_TERMS, TERM_MAP, QUIZ_BANK, FORMULA_GUIDE, READINGS,
    STUDY_TERMS, STUDY_SOURCES, STUDY_QUESTIONS, JOURNAL_DRILLS, CALC_DRILLS, CASE_STUDIES});
`, scope);
const { CHAPTERS, ALL_TERMS, TERM_MAP, QUIZ_BANK, FORMULA_GUIDE, READINGS,
  STUDY_TERMS, STUDY_SOURCES, STUDY_QUESTIONS, JOURNAL_DRILLS, CALC_DRILLS, CASE_STUDIES } = scope;
for (const group of [CHAPTERS, ALL_TERMS, QUIZ_BANK, READINGS]) {
  assert.equal(group.length, new Set(group.map(x => x.id)).size, 'Duplicate ID');
}
for (const t of ALL_TERMS) {
  assert(CHAPTERS.some(c => c.id === t.chapter && c.domain === t.domain), t.id);
  assert(QUIZ_BANK.some(q => q.termId === t.id), t.id);
}
for (const t of STUDY_TERMS) {
  assert(t.related.every(id => TERM_MAP[id] && id !== t.id), t.id);
  assert(t.formula && t.example && t.def && t.pitfall && t.understand, t.id);
  assert(STUDY_SOURCES[t.source] || STUDY_SOURCES[t.source[0]], t.id);
  assert(READINGS.some(a => a.terms.includes(t.id)), t.id);
}
for (const a of READINGS) {
  assert(a.terms.every(id => TERM_MAP[id]), a.id);
  assert(a.refs.every(code => STUDY_SOURCES[code]), a.id);
  assert(a.body.filter(p => p.startsWith('#')).length >= 2, a.id);
}
for (const q of STUDY_QUESTIONS) {
  assert(TERM_MAP[q.termId] && q.q && q.explain && q.options[q.ans], q.id);
  assert.equal(new Set(q.options).size, 4, q.id);
  assert(['觀念題', '計算題', '情境判讀'].includes(q.type), q.id);
}
assert.equal(new Set(STUDY_QUESTIONS.map(q => q.q)).size, STUDY_QUESTIONS.length);
const exercises = QUIZ_BANK.length + JOURNAL_DRILLS.length + CALC_DRILLS.length
  + CASE_STUDIES.reduce((sum, c) => sum + c.questions.length, 0);
const counts = [ALL_TERMS.length, Object.keys(FORMULA_GUIDE).length, READINGS.length, exercises];
const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
for (const count of counts) assert(manifest.description.includes(String(count)), count);
assert(readFileSync('sw.js', 'utf8').includes("'./study-v2.js'"));
console.log({ terms: counts[0], formulas: counts[1], articles: counts[2], exercises });

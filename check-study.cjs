// Run with node check-study.cjs from this directory. No packages or network needed.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const html = readFileSync('index.html', 'utf8');
const study = readFileSync('study-v4.js', 'utf8');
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
assert(readFileSync('sw.js', 'utf8').includes("'./study-v4.js'"));
console.log({ terms: counts[0], formulas: counts[1], articles: counts[2], exercises });

const sw = readFileSync('sw.js', 'utf8');
for (const file of ['study-v4.js', 'tax.js', 'rich-index.js']) {
  assert(html.includes('./' + file) && sw.includes('./' + file), file);
}
const index = runInNewContext(readFileSync('rich-index.js', 'utf8') + '\nRICH_INDEX');
assert.equal(index.length, 2404);
assert.equal(new Set(index.map(row => row[0])).size, index.length);
for (const [url, title, categories] of index) {
  assert.equal(new URL(url).origin, 'https://rich01.com');
  assert(title.trim() && categories.length && categories.every(Boolean));
}
const dedicated = STUDY_QUESTIONS.filter(q => q.reading);
assert.equal(new Set(dedicated.map(q => q.reading)).size, READINGS.length);
for (const q of dedicated) {
  assert(READINGS.find(a => a.id === q.reading)?.terms.includes(q.termId), q.id);
}
const tax = runInNewContext(readFileSync('tax.js','utf8') + '\nTaiwanTax');
for (const [net, expected] of [[-5000,0],[610000,30500],[620000,31700],[1380000,122900],
  [1500000,146900],[2770000,400900],[5190000,1126900],[5200000,1130900]]) {
  assert.equal(tax.progressive(net), expected);
}
assert.equal(tax.dividends(550000,200000).combined,2800);
assert.equal(tax.dividends(300000,200000).combined,-7000);
assert.equal(tax.dividends(5500000,1000000).credit,80000);
assert.equal(tax.dividends(5500000,1000000).separate,280000);
assert.equal(tax.dividends(-150000,100000).increase,0);
for (const [payment, fee] of [[19999,0],[20000,422],[45000,950],[12000000,211000]]) {
  assert.equal(tax.premium(payment),fee);
}
for (const [year,kind,gross,less,due] of [
  [115,'estate',30000000,8030000,864000],[116,'estate',30000000,8030000,705000],
  [115,'gift',3000000,0,56000],[116,'gift',3000000,0,27000],
  [115,'estate',13330000,0,0],[116,'gift',2730000,0,0],
  [115,'estate',13330000+60000000,0,6189500],[115,'gift',2440000+30000000,0,3094500],
  [116,'estate',14920000+120000000,0,15568500],[116,'gift',2730000+60000000,0,7784000]
]) assert.equal(tax.transfer(year,kind,gross,less).tax,due);
console.log('Catalog, article quizzes, income tax, dividends, NHI, estate and gift checks passed.');

for (const ref of ['E','G','L']) {
  const lectures = READINGS.filter(a => a.scope && a.refs.includes(ref));
  assert.equal(lectures.length, ref === 'E' ? 3 : 1);
  for (const a of lectures) {
    assert(a.body.join('').length >= 1600, a.id);
    assert(dedicated.filter(q => q.reading === a.id).length >= 4, a.id);
    assert(a.body.some(x => x.startsWith('|')), a.id);
  }
}
for (const a of READINGS) {
  let cols = 0;
  assert(a.body.some(x => x.startsWith('=')), a.id);
  for (const line of a.body) {
    if (line.startsWith('|')) {
      const count = line.split('|').length - 1;
      assert(count > 1 && (!cols || cols === count), a.id);
      cols = count;
    } else cols = 0;
  }
}
assert(!STUDY_TERMS.some(t => /^E\d/.test(t.source) && !['E1','E2','E3'].includes(t.source)));
console.log('Lecture sources, dedicated questions and tables passed.');

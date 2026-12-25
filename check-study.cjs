// Run with node check-study.cjs from this directory. No packages or network needed.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const html = readFileSync('index.html', 'utf8');
const study = readFileSync('study-v4.js', 'utf8') + '\n' + readFileSync('courses-v5.js', 'utf8') + '\n' + readFileSync('market-v7.js','utf8') + '\n' + readFileSync('guides-v8.js','utf8') + '\n' + readFileSync('analyst-v9.js','utf8');
const app = html.split('<script>')[1].split('</script>')[0];
const scope = {};
runInNewContext(study + app.split('const STORAGE_KEY')[0] + `
  Object.assign(this, {ANALYST_UNITS, EXAM_ESSAYS, MARKET_GUIDES, MARKET_QUESTIONS, MARKET_TOPICS, marketTopicFor, COURSES, CHAPTERS, ALL_TERMS, TERM_MAP, QUIZ_BANK, FORMULA_GUIDE, READINGS,
    STUDY_TERMS, STUDY_SOURCES, STUDY_QUESTIONS, JOURNAL_DRILLS, CALC_DRILLS, CASE_STUDIES});
`, scope);
const { COURSES, CHAPTERS, ALL_TERMS, TERM_MAP, QUIZ_BANK, FORMULA_GUIDE, READINGS,
  STUDY_TERMS, STUDY_SOURCES, STUDY_QUESTIONS, JOURNAL_DRILLS, CALC_DRILLS, CASE_STUDIES } = scope;
for (const group of [CHAPTERS, ALL_TERMS, QUIZ_BANK, READINGS, COURSES, CALC_DRILLS]) {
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
const exercises = scope.EXAM_ESSAYS.length + QUIZ_BANK.length + JOURNAL_DRILLS.length + CALC_DRILLS.length
  + CASE_STUDIES.reduce((sum, c) => sum + c.questions.length, 0);
const counts = [ALL_TERMS.length, Object.keys(FORMULA_GUIDE).length, READINGS.length, exercises];
const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
for (const count of counts) assert(manifest.description.includes(String(count)), count);
assert(readFileSync('sw.js', 'utf8').includes("'./study-v4.js'"));
console.log({ terms: counts[0], formulas: counts[1], articles: counts[2], exercises });

const sw = readFileSync('sw.js', 'utf8');
for (const file of ['study-v4.js', 'courses-v5.js', 'tax.js', 'rich-index.js', 'market-v7.js', 'guides-v8.js', 'reader-v8.js', 'analyst-v9.js', 'exam-v9.js']) {
  assert(html.includes('./' + file) && sw.includes('./' + file), file);
}
const index = runInNewContext(readFileSync('rich-index.js', 'utf8') + '\nRICH_INDEX');
assert.equal(index.length, 2404);
assert.equal(new Set(index.map(row => row[0])).size, index.length);
for (const [url, title, categories] of index) {
  assert.equal(new URL(url).origin, 'https://rich01.com');
  assert(title.trim() && categories.length && categories.every(Boolean));
}
// Check every internal route without downloading any remote articles.
const reader = runInNewContext(readFileSync('reader-v8.js', 'utf8') + '\nRichReader', { RICH_INDEX:index, URL });
const links = new Set();
for (const [url] of index) {
  const hash = reader.hashFor(url);
  assert(hash?.startsWith('#read/rich01/'), url);
  assert.equal(reader.fromHash(hash).url, url);
  links.add(hash);
}
assert.equal(links.size, index.length);
for (const ref of Object.values(STUDY_SOURCES)) {
  if (ref.url?.startsWith('https://rich01.com/')) assert(reader.hashFor(ref.url), ref.url);
}
assert(!reader.fromHash('#read/rich01/unknown-article'));
assert(!reader.fromHash('#read/rich01/%'));
assert(!reader.hashFor('https://example.org/dif-retire-insurance/'));
assert.equal(reader.fromHash(reader.hashFor('https://rich01.com/blog-page_5/')).type,'pages');
console.log('Reader routes passed for all', links.size, 'titles and the Rich01 references.');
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

// Each row independently recomputes the exercise answers in lesson order.
const courseAnswers = {
  law: [(930-60)*2/3,35-26,100*(26-18),1140*.8],
  invest: [100*24**2/(12**2+24**2),12-3-1.4*8,3*1.04/.06,-8000000*4.5*.003,4000*.6/300],
  reports: [32-(24-29),960*2/3+750-1080*2/3,(960+100*.8)/400,7-1-40*.12,800/200],
  economy: [75*.8/(1-.8*.75+.1),(97.4-4*.95)/104,500*1.25/.4,32.4*1.02/1.08],
  acct: [80+32-27, 36*8/12, 80*(35-36+3+2), 65-48+21, 950*1.08-50, 90+18+7-12, 78-300*.04, 480+.25*(120-40), 85+12-9],
  fin: [1000*.36-800*.4-15, (3650*8-2190*5)/365, 150*.8-900*.09, (720+200+60-80)/150, 200*1.02/.06, 300000/(150-90), (200*9+160*3)/12, 200-(880-760)],
  macro: [(84+68/2)/2, 100*(1.071/1.05-1), 110-75, 312000/10400, 500+120-20+90+80-110, 36/(2000-1880)*100, 80/.4, 2400000/160*32],
  tx: [(21200-20960)*150, 22000+245-160, (18000-17650-110-90)*50, 80*1.25-97, 20000+(30+100)/10, 19800-19250, 30*.4, 220-200-12+5, (2-.25*5)/.75, .4*120-.6*60-9],
  port: [(200/160-1)*100, .84/.14, 800000*.0075/3, 60*.15+4, 100*6/(24+6), 100*(1.12*.95-1), 6*.004*100, 140*.55-72, .6*20+.4*10,90000*.98-100,(38.8+2.4-40)/40*100,500*12*.04/12],
  wealth: [(54-14)/5, Math.min(80000,1200000*.085), (900-750)*.2-22, 100*(15/50-6/40), (Math.sqrt(1.1025)-1)*100, 12000*.01+240, 1200-1100*.8+45, 250+360-110-200, (5-1.8)*30+6, (384-244)*.1-6, 60/1200>.04*1.2?60*.9:60,20000*1.005-250,5*4+4800*.0025+8]
};
for (const [track,answers] of Object.entries(courseAnswers)) {
  const list = COURSES.filter(c => c.track === track);
  assert.equal(list.length, answers.length);
  list.forEach((c,i) => {
    assert.equal(c.id, 'c-'+track+'-'+(i+1));
    assert(c.goal && c.question && c.answer && c.title, c.id);
    assert(c.terms.every(t => TERM_MAP[t]), c.id);
    assert(c.readings.length && c.readings.every(r => READINGS.some(a => a.id === r)), c.id);
    assert(c.body.filter(line => line.startsWith('#')).length >= 4, c.id);
    let width = 0;
    for (const line of c.body) {
      const cells = line.startsWith('|') ? line.split('|').length-1 : 0;
      if (width && cells) assert.equal(width, cells, c.id);
      width = cells;
    }
    const d = c.calc;
    assert(CALC_DRILLS.includes(d) && d.domain === (c.domain || track) && c.terms.includes(d.termId), c.id);
    assert(d.steps && d.prompt && d.unit && Math.abs(d.answer-answers[i])<1e-6, c.id);
  });
}
assert.equal(COURSES.length,78);
assert.equal(new Set(COURSES.map(c => c.calc.prompt)).size,COURSES.length);
assert.equal(CALC_DRILLS.length,96);
assert(manifest.description.includes(COURSES.length+' 堂'));
console.log('Course IDs, readings, tables and all 78 calculation answers passed.');

const {MARKET_QUESTIONS, MARKET_TOPICS, marketTopicFor} = scope;
assert.equal(MARKET_TOPICS.length,25);
assert.equal(MARKET_QUESTIONS.length,87);
assert.equal(new Set(MARKET_QUESTIONS.map(q=>q.q)).size,87);
const tags = new Set(MARKET_TOPICS.flatMap(t=>t.tags));
const bySlug = index.map(([url])=>reader.fromHash(reader.hashFor(url)));
for (const row of bySlug) {
  assert(row.tags.every(tag=>tags.has(tag)),row.slug);
  assert(MARKET_TOPICS.includes(marketTopicFor(row)),row.slug);
}
for (const t of MARKET_TOPICS) {
  assert(bySlug.some(row=>marketTopicFor(row)===t), t.id);
  assert(COURSES.find(c=>c.id===t.course), t.course);
  const questions = MARKET_QUESTIONS.filter(q=>q.topic===t.id);
  assert.equal(questions.filter(q=>!q.slug).length,3);
  if (t.slug) {
    assert.equal(marketTopicFor(bySlug.find(row=>row.slug===t.slug)), t);
    assert.equal(questions.filter(q=>q.slug===t.slug).length,2);
  }
}
for (const q of MARKET_QUESTIONS) {
  assert(TERM_MAP[q.termId] && q.explain && q.options[q.ans],q.id);
  assert.equal(new Set(q.options).size,4);
}
console.log('All 81 tags mapped to 25 topics, with 75 topic and 12 article questions.');

const guides = scope.MARKET_GUIDES;
assert.equal(guides.length,8);
assert.equal(new Set(guides.map(g=>g.slug)).size,guides.length);
assert.equal(new Set(guides.map(g=>g.course)).size,guides.length);
for (const guide of guides) {
  const entry = bySlug.find(row=>row.slug===guide.slug);
  assert.equal(marketTopicFor(entry).course,guide.course);
  assert(guide.refs.some(code=>STUDY_SOURCES[code].url === entry.url));
  assert(guide.body.join('').length >= 1200,guide.id);
  assert(guide.body.filter(x=>x.startsWith('#')).length>=5,guide.id);
  assert(guide.body.some(x=>x.startsWith('|')),guide.id);
  assert.equal(dedicated.filter(q=>q.reading===guide.id).length,3);
}
assert(!/RichOffline|offline-v7|rich-download|rich-pictures/.test(html+sw));
console.log('All eight offline guides link to an online source, course and three original questions.');

assert.equal(exercises,909);
assert.equal(QUIZ_BANK.length,775);
assert.equal(READINGS.length,81);
assert.equal(CHAPTERS.length,42);
assert.equal(ALL_TERMS.length,391);
assert.equal(Object.keys(FORMULA_GUIDE).length,355);
assert.equal(scope.ANALYST_UNITS.reduce((n,u)=>n+u.practice.length,0),54);
assert(!/innerHTML\s*=\s*paper\.drafts/.test(readFileSync('exam-v9.js','utf8')));
assert.equal(scope.ANALYST_UNITS.length,18);
assert.equal(new Set(scope.EXAM_ESSAYS.map(w=>w.id)).size,12);
for(const [subject,count] of Object.entries({law:28,invest:28,reports:35,economy:35})) {
  const paper = QUIZ_BANK.filter(q=>q.subject===subject);
  assert.equal(paper.length,count);
  assert(paper.every(q=>READINGS.find(a=>a.id===q.reading)?.track===subject && q.options[q.ans] && q.explain));
  const written = scope.EXAM_ESSAYS.filter(w=>w.subject===subject);
  assert.equal(written.length,3);
  assert(written.every(w=>w.rubric.length===3 && w.rubric.every(Boolean) && READINGS.find(a=>a.id===w.reading)?.track===subject));
  for (const a of READINGS.filter(a=>a.track===subject)) {
    assert(a.body.join('').length>=950 && a.caseBody.length>4,a.id);
    assert.equal(dedicated.filter(q=>!q.subject && q.reading===a.id).length,3);
    assert(paper.filter(q=>q.reading===a.id).length>=5,a.id);
    assert(COURSES.find(c=>c.id===a.course)?.readings.includes(a.id),a.id);
  }
}
console.log('Four timed papers match the 115-3 format. All 126 choices and 12 rubrics are linked.');

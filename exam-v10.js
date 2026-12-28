// Drafts and rubric marks stay on this device. Only submitted MCQs update study progress.
const AnalystExam = (() => {
  const dialog = document.getElementById('exam-dialog');
  const sheet = document.getElementById('exam-sheet');
  const summary = document.getElementById('exam-score');
  const action = document.getElementById('exam-action');
  const maxima = [3,4,3];
  const esc = escapeHtmlText;
  let subject, questions, written, paper, ticker;
  const key = code => 'finance-analyst-v9-'+code;
  const bank = code => QUIZ_BANK.filter(q => q.subject===code);

  const formats = {};
  for (const [track,name] of Object.entries(EXAM_SUBJECTS)) {
    formats[track] = {name, label:'模考', minutes:90, choicePoints:70, essays:3};
    formats[track+'-focus'] = {name, label:'專題卷', minutes:30, choicePoints:30, essays:2};
  }
  const essayBank = code => EXAM_ESSAYS.filter(w=>w.subject===code);

  function read(code) {
    try {
      const p = JSON.parse(localStorage.getItem(key(code)));
      if (p && Number.isFinite(p.deadline) && p.choices && p.drafts && p.marks) return p;
    } catch {}
    return null;
  }

  function store() {
    try { localStorage.setItem(key(subject),JSON.stringify(paper)); }
    catch { document.getElementById('exam-warning').textContent = '此裝置無法保存草稿，請在本頁完成作答。'; }
  }

  function result(code, p) {
    const items = bank(code);
    const right = items.filter(q => p.choices[q.id]===q.ans).length;
    const objective = right * (formats[code].choicePoints/items.length);
    let points = 0, remaining = 0;
    for (const item of essayBank(code)) {
      maxima.forEach((max,j) => {
        const mark = p.marks[item.id+'-'+j];
        if (Number.isInteger(mark) && mark>=0 && mark<=max) points+=mark;
        else remaining++;
      });
    }
    return {right,objective,points,remaining,total:objective+points};
  }

  function refresh() {
    const review = [];
    for (const [code,{name,label,minutes,essays,choicePoints}] of Object.entries(formats)) {
      const count = bank(code).length;
      const p = read(code);
      const r = p?.submitted && result(code,p);
      const caption = label+' · '+(!p ? minutes+' 分鐘' : !r ? (Date.now()<p.deadline ? '繼續作答' : '時間到，查看結果') :
        r.remaining ? '選擇 '+r.objective+' 分 · 待自評' : '查看成績 · '+r.total+' / '+(choicePoints+essays*10));
      for (const b of document.querySelectorAll('[data-mock="'+code+'"]')) {
        b.textContent = caption;
        b.setAttribute('aria-label',name+' '+count+' 題選擇與 '+essays+' 題申論或計算 · '+caption);
        b.onclick = () => open(code);
      }
      if (r) review.push(...topics(code,p).filter(t=>t.missed || t.lost || t.pending));
    }
    const panel = document.getElementById('exam-review');
    panel.hidden = review.length===0;
    review.sort((a,b)=>b.loss-a.loss || b.pending-a.pending);
    panel.innerHTML = '<h3 class="font-bold ed-ink">優先複習 · 各卷最近一次交卷</h3>'+
      '<p class="ed-muted text-xs">按已知失分排序，單選含未答。點選課名回讀講義與課後題，申論請回原卷自評。</p>'+
      review.map(t=>'<a class="block underline" href="#read/'+t.id+'">'+esc(t.title)+' · '+t.label+
        '　單選錯漏 '+t.missed+'/'+t.count+(t.lost?'　申論失 '+t.lost+' 分':'')+
        (t.pending?'　申論待評':'')+'</a>').join('');
  }

  function topics(code,p) {
    const items = bank(code);
    const fmt = formats[code];
    return [...new Set(items.map(q=>q.reading))].map(id=>{
      const set = items.filter(q=>q.reading===id);
      const missed = set.filter(q=>q.ans!==p.choices[q.id]).length;
      let lost=0, pending=0;
      for (const w of essayBank(code).filter(w=>w.reading===id)) {
        maxima.forEach((max,i)=>{
          const mark = p.marks[w.id+'-'+i];
          if (Number.isInteger(mark) && mark>=0 && mark<=max) lost+=max-mark;
          else pending++;
        });
      }
      return {id, title:readingFor(id).title, label:fmt.label, count:set.length, missed, lost, pending,
        loss:missed*(fmt.choicePoints/items.length)+lost};
    });
  }

  function tick() {
    if (!dialog.open || paper.submitted) return;
    const left = Math.ceil((paper.deadline-Date.now())/1000);
    if (left<=0) { submit(); return; }
    const answered = questions.filter(q=>Number.isInteger(paper.choices[q.id])).length;
    const drafted = written.filter(q=>paper.drafts[q.id]?.trim()).length;
    summary.textContent = Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+
      '　選擇 '+answered+'/'+questions.length+'　申論 '+drafted+'/'+written.length;
  }

  function grade() {
    const r = result(subject,paper);
    const fmt = formats[subject];
    const verdict = fmt.label==='模考' ? (r.total>=60?' · 達模擬門檻':' · 未達 60 分') : '';
    summary.textContent = '選擇 '+r.objective+'/'+fmt.choicePoints+'　申論 '+r.points+'/'+written.length*10+'　'+
      (r.remaining ? '尚有 '+r.remaining+' 項待自評' : '合計 '+r.total+' / '+(fmt.choicePoints+written.length*10)+verdict);
    refresh();
  }

  function answerSheet() {
    const review = paper.submitted;
    clearInterval(ticker);
    document.getElementById('exam-name').textContent=formats[subject].name+' · '+formats[subject].label;
    action.textContent = review ? '重考' : '交卷';
    action.onclick = () => {
      if (review) {
        if (confirm('重新計時作答？本機這一卷的答案和自評會被取代，錯題紀錄保留。')) start();
      } else if (confirm('確定交卷？未答題以零分計，交卷後不能修改答案。')) submit();
    };
    const writtenPart = written.map((w,i)=>'<section id="essay-'+i+'" class="ed-card p-4 rounded-xl space-y-3">'+
      '<h3 class="ed-ink font-bold">申論或計算 '+(i+1)+' · 10 分</h3><p>'+esc(w.prompt)+'</p>'+
      '<textarea aria-label="第 '+(i+1)+' 題作答" rows="6" maxlength="5000" class="ed-surface ed-ink p-3 rounded-lg w-full border ed-border" placeholder="寫下列式、推理與結論…" data-written="'+w.id+'" '+(review?'readonly':'')+'></textarea>'+
      (review?'<div class="font-bold">參考解法與自評</div>'+w.rubric.map((line,j)=>{
        const id = w.id+'-'+j;
        return '<div class="ed-subtle p-3 rounded-lg"><p>'+esc(line)+'</p><label class="block mt-2">本步得分　<select data-mark="'+id+'" class="ed-surface ed-ink p-2 rounded-lg" '+(!paper.drafts[w.id]?.trim()?'disabled':'')+'><option value="">待評</option>'+
          Array.from({length:maxima[j]+1},(_,m)=>'<option '+(paper.marks[id]===m?'selected':'')+' value="'+m+'">'+m+' / '+maxima[j]+'</option>').join('')+'</select></label></div>';
      }).join('')+related(w):'')+'</section>').join('');
    const breakdown = review ? '<div class="ed-subtle text-sm rounded-xl p-4 space-y-2"><h3 class="font-bold">各課選擇題答對數 · 點選回讀</h3>'+
      topics(subject,paper).map(t=>'<a class="block underline" href="#read/'+t.id+'">'+
        (t.count-t.missed)+' / '+t.count+'　'+esc(t.title)+'</a>').join('')+'</div>' : '';
    const mcq = questions.map((q,i)=>{
      const pick = paper.choices[q.id];
      const letters = 'ABCD';
      return '<fieldset class="ed-card p-4 rounded-xl min-w-0 space-y-2" id="exam-q-'+i+'"><legend class="font-bold ed-ink">'+(i+1)+'　'+(review?(pick===q.ans?'✓ 答對':pick==null?'未答':'✗ 答錯'):'')+'</legend>'+
        '<p class="mb-2">'+esc(q.q)+'</p>'+q.options.map((v,j)=>
          '<label class="flex items-start gap-2 p-2 rounded-lg ed-subtle cursor-pointer"><input class="mt-1.5 shrink-0" type="radio" name="'+q.id+'" value="'+j+'" '+(pick===j?'checked ':'')+(review?'disabled':'')+'><span>'+letters[j]+'　'+esc(v)+'</span></label>').join('')+
        (review?'<p class="ed-ink font-semibold pt-2">答案 '+letters[q.ans]+'</p><p>'+esc(q.explain)+'</p>'+related(q):'')+'</fieldset>';
    }).join('');
    sheet.innerHTML = '<p class="text-sm">'+(review?
      '選擇題答對 '+result(subject,paper).right+' 題。申論依下列參考步驟自評，空白題為零分。此為練習估分，非官方評分。':
      '單選每題 '+formats[subject].choicePoints/questions.length+' 分。申論或計算共 '+written.length+' 題，請保留運算過程。關閉仍計時，本機每種卷別各保留最近一份作答。')+
      '</p><button class="underline" data-jump="essay-0">直接到申論區 ↓</button>'+
      (review?'<div class="flex gap-3 flex-wrap text-sm">'+questions.map((q,i)=>q.ans===paper.choices[q.id]?'':'<button class="underline" data-jump="exam-q-'+i+'">複習 '+(i+1)+'</button>').join('')+'</div>':'')+
      breakdown+mcq+writtenPart+'<button class="ed-btn-primary rounded-lg p-3" id="exam-end">'+(review?'回到成績':'交卷核對')+'</button>';
    for (const el of sheet.querySelectorAll('[data-written]')) el.value=paper.drafts[el.dataset.written]||'';
    sheet.querySelector('#exam-end').onclick = () => review ? sheet.scrollTop=0 : action.click();
    sheet.scrollTop=0;
    if (review) grade();
    else { ticker=setInterval(tick,1000); tick(); }
  }

  function related(item) {
    return '<a class="block underline text-sm" href="#read/'+item.reading+'">複習講義 · '+esc(readingFor(item.reading).title)+'</a>';
  }

  sheet.onclick = e => {
    if (e.target.closest('a')) dialog.close();
    if (e.target.dataset.jump) document.getElementById(e.target.dataset.jump).scrollIntoView({block:'start'});
  };
  sheet.oninput = e => {
    const el = e.target;
    if (paper.submitted) {
      if (!el.dataset.mark) return;
      if (el.value==='') delete paper.marks[el.dataset.mark];
      else paper.marks[el.dataset.mark]=Number(el.value);
      store(); grade();
    } else {
      if (Date.now()>=paper.deadline) return submit();
      if (el.dataset.written) paper.drafts[el.dataset.written]=el.value;
      else if (el.type==='radio') paper.choices[el.name]=Number(el.value);
      else return;
      store(); tick();
    }
  };

  function submit() {
    if (paper.submitted) return;
    paper.submitted = true;
    for (const w of written) if (!paper.drafts[w.id]?.trim()) {
      maxima.forEach((_,j)=>{paper.marks[w.id+'-'+j]=0;});
    }
    for (const q of questions) {
      if (paper.choices[q.id]==null) continue;
      recordQuizChoice(q,paper.choices[q.id]===q.ans);
    }
    store(); saveState(); updateQuizStats(); answerSheet();
  }
  function start() {
    paper = {choices:{},drafts:{},marks:{},deadline:Date.now()+formats[subject].minutes*60000,submitted:false};
    store(); answerSheet();
  }
  function open(code) {
    subject=code;
    questions=bank(code);
    written=essayBank(code);
    const fmt = formats[code];
    paper=read(code);
    if (!paper && !confirm(fmt.name+' · '+fmt.label+' · 共 '+questions.length+' 題單選、'+written.length+' 題申論或計算。包含隱藏詞條。開始後計時 '+fmt.minutes+' 分鐘，離開仍計時。確定開始？')) return;
    dialog.showModal();
    if (paper) answerSheet();
    else start();
  }
  dialog.onclose=()=>{ clearInterval(ticker);refresh(); };
  document.getElementById('exam-close').onclick=()=>dialog.close();
  return {refresh};
})();

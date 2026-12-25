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
    const objective = right * (70/items.length);
    let points = 0, remaining = 0;
    for (const item of EXAM_ESSAYS.filter(q=>q.subject===code)) {
      maxima.forEach((max,j) => {
        const mark = p.marks[item.id+'-'+j];
        if (Number.isInteger(mark) && mark>=0 && mark<=max) points+=mark;
        else remaining++;
      });
    }
    return {right,objective,points,remaining,total:objective+points};
  }

  function refresh() {
    for (const [code,name] of Object.entries(EXAM_SUBJECTS)) {
      const count = bank(code).length;
      const p = read(code);
      const r = p?.submitted && result(code,p);
      const caption = !p ? '開始模考' : !r ? (Date.now()<p.deadline ? '繼續作答' : '時間到，查看結果') :
        r.remaining ? '選擇 '+r.objective+' 分 · 待自評' : '查看成績 · '+r.total+' 分';
      for (const b of document.querySelectorAll('[data-mock="'+code+'"]')) {
        b.textContent = caption;
        b.setAttribute('aria-label',name+' '+count+' 題選擇與 3 題申論或計算 · '+caption);
        b.onclick = () => open(code);
      }
    }
  }

  function tick() {
    if (!dialog.open || paper.submitted) return;
    const left = Math.ceil((paper.deadline-Date.now())/1000);
    if (left<=0) { submit(); return; }
    const answered = questions.filter(q=>Number.isInteger(paper.choices[q.id])).length;
    const drafted = written.filter(q=>paper.drafts[q.id]?.trim()).length;
    summary.textContent = Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+
      '　選擇 '+answered+'/'+questions.length+'　申論 '+drafted+'/3';
  }

  function grade() {
    const r = result(subject,paper);
    summary.textContent = '選擇 '+r.objective+'/70　申論 '+r.points+'/30　'+
      (r.remaining ? '尚有 '+r.remaining+' 項待自評' : '合計 '+r.total+' 分 · '+(r.total>=60?'達模擬門檻':'未達 60 分'));
    refresh();
  }

  function answerSheet() {
    const review = paper.submitted;
    clearInterval(ticker);
    document.getElementById('exam-name').textContent=EXAM_SUBJECTS[subject];
    action.textContent = review ? '重考' : '交卷';
    action.onclick = () => {
      if (review) {
        if (confirm('重新計時作答？本機這一科的答案和自評會被取代，錯題紀錄保留。')) start();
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
      ANALYST_UNITS.filter(u=>u.track===subject).map(u=>{
        const set=questions.filter(q=>q.reading==='analyst-'+u.key);
        const score=set.filter(q=>paper.choices[q.id]===q.ans).length;
        return '<a class="block underline" href="#read/analyst-'+u.key+'">'+score+' / '+set.length+'　'+esc(u.title)+'</a>';
      }).join('')+'</div>' : '';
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
      '單選每題 '+70/questions.length+' 分。申論或計算共三題，請保留運算過程。關閉仍計時，本機僅保留每科最近一份作答。')+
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
    paper = {choices:{},drafts:{},marks:{},deadline:Date.now()+90*60000,submitted:false};
    store(); answerSheet();
  }
  function open(code) {
    subject=code;
    questions=bank(code);
    written=EXAM_ESSAYS.filter(w=>w.subject===code);
    paper=read(code);
    if (!paper && !confirm(EXAM_SUBJECTS[code]+' · 共 '+questions.length+' 題單選、3 題申論或計算。題目與章節練習共用，包含隱藏詞條。開始後計時 90 分鐘，離開仍計時。確定開始？')) return;
    dialog.showModal();
    if (paper) answerSheet();
    else start();
  }
  dialog.onclose=()=>{ clearInterval(ticker);refresh(); };
  document.getElementById('exam-close').onclick=()=>dialog.close();
  return {refresh};
})();

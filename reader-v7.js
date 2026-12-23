// Fetch one public post on demand. Only known Rich01 slugs may start a request.
const RichReader = (() => {
  const base = 'https://rich01.com';
  const prefix = '#read/rich01/';
  const entries = new Map();
  let pending;

  function slugOf(value) {
    try {
      const url = new URL(value, base);
      if (url.hostname !== 'rich01.com' || !['http:', 'https:'].includes(url.protocol)) return '';
      return decodeURIComponent(url.pathname.replace(/^\/|\/$/g, '')).toLowerCase();
    } catch { return ''; }
  }

  function register([url, title, tags], type) {
    const slug = slugOf(url);
    if (!slug || slug.includes('/') || entries.has(slug)) return;
    entries.set(slug, {url, title, tags, type, slug, hash:prefix + encodeURIComponent(slug)});
  }
  RICH_INDEX.forEach(row => register(row, 'posts'));
  // This reference is a WordPress page, separate from the post catalogue.
  register([base + '/blog-page_5/', '投資統計研究', ['投資研究']], 'pages');

  function hashFor(url) {
    return entries.get(slugOf(url))?.hash;
  }

  function fromHash(hash) {
    if (!hash.startsWith(prefix)) return null;
    try {
      return entries.get(decodeURIComponent(hash.slice(prefix.length)).toLowerCase());
    } catch { return null; }
  }

  const make = (name, className, text) => {
    const el = document.createElement(name);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  };

  function imageFor(node,resolve) {
    const src = node.getAttribute('data-src') || node.getAttribute('src');
    if (!src) return null;
    let url;
    try { url = new URL(src, base); } catch { return null; }
    if (url.hostname !== 'rich01.com' || !url.pathname.startsWith('/wp-content/uploads/') ||
        !['http:', 'https:'].includes(url.protocol) || url.port || url.username || url.password) return null;
    url.protocol = 'https:';
    const img = make('img');
    img.alt = node.getAttribute('alt') || '市場先生文章插圖';
    img.loading = 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'no-referrer';
    if (node.width > 0 && node.height > 0 && node.width <= 10000 && node.height <= 10000) {
      img.width = node.width;
      img.height = node.height;
    }
    img.addEventListener('error', () => img.replaceWith(make('span','ed-muted text-xs','圖片未載入 · ' + img.alt)));
    const source = resolve(url.href);
    if (!source) return make('span','ed-muted text-xs','圖片未下載 · ' + img.alt);
    img.src = source;
    return img;
  }

  // Parse in an inert template. Never insert the source nodes or copy raw attributes.
  const drop = new Set('script style noscript template iframe object embed form input button select textarea nav svg math canvas audio video link base meta'.split(' '));
  const keep = new Set('p br blockquote h2 h3 h4 h5 h6 strong em b i s del sup sub code pre ul ol li figure figcaption table thead tbody tfoot tr td th caption hr dl dt dd div'.split(' '));
  function format(html, entry, resolve) {
    const parsed = make('template');
    parsed.innerHTML = html;
    const content = make('div', 'rich-prose');
    const headings = [];
    function copy(node, parent, depth) {
      if (node.nodeType === 3) {
        parent.append(document.createTextNode(node.data));
        return;
      }
      if (node.nodeType !== 1 || depth > 70 || node.namespaceURI !== 'http://www.w3.org/1999/xhtml') return;
      const tag = node.localName;
      if (drop.has(tag) || node.hasAttribute('hidden') || node.id === 'ez-toc-container') return;
      if (tag === 'img') {
        const img = imageFor(node,resolve);
        if (img) parent.append(img);
        return;
      }
      let target = parent;
      if (tag === 'a') {
        const hash = hashFor(node.getAttribute('href') || '');
        if (hash && hash !== entry.hash) {
          target = make('a');
          target.href = hash;
        }
      } else if (keep.has(tag) || tag === 'h1') {
        target = make(tag === 'h1' ? 'h2' : tag);
        if (tag === 'td' || tag === 'th') {
          target.rowSpan = Math.min(node.rowSpan, 100);
          target.colSpan = Math.min(node.colSpan, 50);
        }
        if (tag === 'table') {
          const wrap = make('div', 'rich-table');
          wrap.tabIndex = 0;
          wrap.setAttribute('role','region');
          wrap.setAttribute('aria-label','文章表格，可左右捲動');
          parent.append(wrap);
          parent = wrap;
        }
      }
      for (const child of node.childNodes) copy(child, target, depth + 1);
      if (target === parent) return;
      if (/^h[1234]$/.test(tag) && target.textContent.trim()) {
        target.id = 'rich-part-' + headings.length;
        target.tabIndex = -1;
        headings.push(target);
      }
      parent.append(target);
    }
    for (const child of parsed.content.childNodes) copy(child, content, 0);
    if (!content.textContent.trim() && !content.querySelector('img')) throw new Error('empty');
    const result = document.createDocumentFragment();
    if (headings.length) {
      const nav = make('details','rounded-xl p-4 ed-subtle text-sm');
      nav.id = 'rich-toc';
      nav.tabIndex = -1;
      nav.append(make('summary','cursor-pointer font-bold ed-ink','文章目錄 · ' + headings.length + ' 節'));
      for (const h of headings) {
        const button = make('button','block text-left underline ed-soft mt-3 leading-relaxed',h.textContent.trim());
        button.onclick = () => jumpLectureSection(h.id);
        nav.append(button);
      }
      result.append(nav);
    }
    result.append(content);
    return result;
  }

  let objectUrls = [];
  function stop() {
    pending?.abort();
    pending = null;
    for (const url of objectUrls) URL.revokeObjectURL(url);
    objectUrls = [];
  }

  function backLink() {
    const a = make('a','text-sm ed-soft underline','← 市場先生文章清單');
    a.href = '#read/rich01';
    return a;
  }

  async function fetchPost(entry, signal) {
    if (!navigator.onLine) throw new Error('offline');
    const controller = new AbortController();
    const cancel = () => controller.abort();
    signal?.addEventListener('abort',cancel,{once:true});
    const timer = setTimeout(cancel,25000);
    try {
      const api = base + '/wp-json/wp/v2/' + entry.type + '?slug=' +
        encodeURIComponent(entry.slug) + '&_fields=title,link,content,modified';
      const response = await fetch(api, {
        signal:controller.signal, credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer', redirect:'error'
      });
      if (!response.ok) throw new Error('http-'+response.status);
      const data = await response.json();
      const post = data.find(p => slugOf(p.link) === entry.slug);
      if (!post || post.content?.protected || typeof post.content?.rendered !== 'string') throw new Error('unavailable');
      const html = post.content.rendered;
      const sources = new Set();
      // Validate renderability and collect only the same allowlisted images the reader will display.
      format(html,entry,src => { sources.add(src); return ''; });
      const title = make('template');
      title.innerHTML = typeof post.title?.rendered === 'string' ? post.title.rendered : '';
      return {slug:entry.slug, title:title.content.textContent.trim() || entry.title, html,
        modified:post.modified?.match(/^\d{4}-\d{2}-\d{2}/)?.[0] || '',
        sources:[...sources], images:new Map(), savedAt:Date.now()};
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort',cancel);
    }
  }

  async function download(entry, photos, signal) {
    const previous = await RichOffline.get(entry.slug);
    if (signal.aborted) return;
    if (previous && (!photos || previous.images.size === previous.sources.length)) return;
    const post = previous || await fetchPost(entry,signal);
    if (!signal.aborted) await RichOffline.save(post,photos,signal);
  }

  function storagePanel(entry,post,panel,detail,controller) {
    const store = RichOffline;
    const message = make('div','text-sm ed-soft leading-relaxed');
    message.setAttribute('role','status');
    const buttons = make('div','flex gap-3 flex-wrap text-sm');
    panel.replaceChildren(message,buttons);
    const button = (text,action) => {
      const btn = make('button','underline ed-ink',text);
      btn.onclick = action;
      buttons.append(btn);
    };
    function paint(note='') {
      if (controller !== pending) return;
      buttons.replaceChildren();
      const info = store.books.get(entry.slug);
      const busy = store.jobs.get(entry.slug);
      const summary = info ? store.label(info)+(info.total && !info.pictures ? ' · '+info.total+' 張圖未存' : '')+' · '+store.size(info.bytes)+' · '+new Date(info.savedAt).toLocaleDateString('zh-TW') : '';
      message.textContent = note || (busy ? '正在儲存到這台裝置…' : summary || '本機尚未儲存這篇文章。');
      if (busy) {
        busy.then(() => paint(), () => paint(store.books.has(entry.slug) ? '本機仍有副本，更新未完成。請檢查空間。' : '無法儲存，請檢查裝置空間與網站資料權限。'));
        return;
      }
      if (info) {
        if (info.pictures < info.total) button('補存圖片',async () => {
          if (!navigator.onLine) return paint('連線後才能補存圖片，正文已可離線閱讀。');
          const saved = await store.get(entry.slug).catch(() => null);
          if (!saved || controller !== pending) return;
          store.save(saved,true).catch(() => {});
          paint();
        });
        if (info.pictures) button('只留文字與表格',() => {
          store.save({...post,images:new Map()},false).catch(() => {});
          paint();
        });
        button('更新原文',() => open(entry,detail,true));
        button('移除下載', async () => {
          if (!confirm('移除本機的這篇文章與圖片？學習紀錄會保留。')) return;
          try { await store.remove(entry.slug); paint('已移除本機下載，學習紀錄已保留。'); }
          catch { paint('無法移除，請稍後重試。'); }
        });
      } else {
        button('儲存到本機',() => {
          store.save(post,store.pictures).catch(() => {});
          paint();
        });
      }
    }
    return paint;
  }

  async function open(entry, detail, refresh=false) {
    stop();
    const controller = new AbortController();
    pending = controller;
    const header = make('div','space-y-3');
    const title = make('h1','text-2xl sm:text-3xl ed-ink font-bold leading-snug',entry.title);
    const date = make('p','text-xs ed-muted');
    const panel = make('div','ed-subtle rounded-xl p-3 space-y-2');
    header.append(make('div','text-sm ed-muted','Mr.Market 市場先生 · ' + entry.tags.join(' · ')), title, date);
    const status = make('div','rounded-xl p-4 ed-subtle text-sm ed-soft','正在讀取文章…');
    status.setAttribute('role','status');
    const footer = make('div','border-t ed-border pt-4 space-y-3 text-sm ed-muted');
    footer.append(make('p', '', '原文與圖片著作權歸原作者及各權利人所有。閱讀模式省略站外連結、影片及互動元件。'),
      make('p','text-xs','來源　' + decodeURIComponent(entry.url)), backLink());
    const lesson = make('div','space-y-3 border-t ed-border pt-5');
    lesson.id = 'rich-practice';
    lesson.tabIndex = -1;
    renderRichPractice(entry,lesson);
    detail.replaceChildren(backLink(), header, status, lesson, footer);
    try {
      const saved = await RichOffline.get(entry.slug).catch(() => null);
      if (controller !== pending) return;
      let post = saved;
      let note = '';
      if (!saved || refresh) {
        try { post = await fetchPost(entry, controller.signal); }
        catch (e) {
          if (!saved) throw e;
          note = '無法更新，仍顯示已下載的版本。';
        }
      }
      if (controller !== pending) return;
      if (saved && post !== saved) {
        for (const src of post.sources) if (saved.images.has(src)) post.images.set(src,saved.images.get(src));
      }
      const body = format(post.html,entry,src => {
        const blob = post.images.get(src);
        if (!blob) return navigator.onLine ? src : '';
        const url = URL.createObjectURL(blob);
        objectUrls.push(url);
        return url;
      });
      title.textContent = post.title;
      date.textContent = (post.modified ? '原文更新 ' + post.modified + ' · ' : '') + (post === saved ? '本機版本' : '連線閱讀');
      header.append(panel);
      const jump = make('button','text-sm ed-soft underline','前往主題練習與課程 ↓');
      jump.onclick = () => jumpLectureSection('rich-practice');
      header.append(jump);
      status.replaceWith(body);
      if (detail.querySelector('#rich-toc')) {
        const top = make('button','block underline','↑ 回到文章目錄');
        top.onclick = () => jumpLectureSection('rich-toc');
        footer.prepend(top);
      }
      if (post !== saved && (saved || RichOffline.auto)) RichOffline.save(post,RichOffline.pictures).catch(() => {});
      storagePanel(entry,post,panel,detail,controller)(note);
    } catch {
      if (controller !== pending) return;
      status.textContent = !navigator.onLine ? '這台裝置還沒有這篇文章。請連線下載後再離線閱讀。下方的練習和課程現在就能用。' :
        '暫時讀不到這篇原文。可能是網路逾時、原站調整文章或尚未提供公開內容。';
      const retry = make('button','ed-btn-primary px-4 py-2 rounded-lg text-sm','重新讀取');
      retry.onclick = () => open(entry, detail);
      const local = make('a','ed-soft text-sm underline','閱讀離線專題');
      local.href = '#read';
      const actions = make('div','mt-3 flex items-center flex-wrap gap-4');
      actions.append(retry, local);
      status.append(actions);
    }
  }
  return {fromHash, hashFor, open, stop, download};
})();

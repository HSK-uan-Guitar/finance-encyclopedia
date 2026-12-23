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

  function imageFor(node) {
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
    img.src = url.href;
    return img;
  }

  // Parse in an inert template. Never insert the source nodes or copy raw attributes.
  const drop = new Set('script style noscript template iframe object embed form input button select textarea nav svg math canvas audio video link base meta'.split(' '));
  const keep = new Set('p br blockquote h2 h3 h4 h5 h6 strong em b i s del sup sub code pre ul ol li figure figcaption table thead tbody tfoot tr td th caption hr dl dt dd div'.split(' '));
  function format(html, entry) {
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
        const img = imageFor(node);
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

  function stop() {
    pending?.abort();
    pending = null;
  }

  function backLink() {
    const a = make('a','text-sm ed-soft underline','← 市場先生文章清單');
    a.href = '#read/rich01';
    return a;
  }

  async function open(entry, detail) {
    stop();
    const controller = new AbortController();
    pending = controller;
    const header = make('div','space-y-3');
    const title = make('h1','text-2xl sm:text-3xl ed-ink font-bold leading-snug',entry.title);
    const date = make('p','text-xs ed-muted');
    header.append(make('div','text-sm ed-muted','Mr.Market 市場先生 · ' + entry.tags.join(' · ')), title, date);
    const status = make('div','rounded-xl p-4 ed-subtle text-sm ed-soft','正在讀取市場先生原文…');
    status.setAttribute('role','status');
    const footer = make('div','border-t ed-border pt-4 space-y-3 text-sm ed-muted');
    footer.append(make('p', '', '原文與圖片著作權歸原作者及各權利人所有。閱讀模式省略站外連結、影片及互動元件。'),
      make('p','text-xs','來源　' + decodeURIComponent(entry.url)), backLink());
    detail.replaceChildren(backLink(), header, status, footer);
    const timer = setTimeout(() => controller.abort(), 25000);
    try {
      if (!navigator.onLine) throw new Error('offline');
      const api = base + '/wp-json/wp/v2/' + entry.type + '?slug=' +
        encodeURIComponent(entry.slug) + '&_fields=title,link,content,modified';
      const response = await fetch(api, {
        signal:controller.signal, credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer', redirect:'error'
      });
      if (!response.ok) throw new Error('http');
      const data = await response.json();
      if (controller !== pending) return;
      const post = data.find(p => slugOf(p.link) === entry.slug);
      if (!post || post.content?.protected || typeof post.content?.rendered !== 'string') throw new Error('unavailable');
      const body = format(post.content.rendered, entry);
      if (typeof post.title?.rendered === 'string') {
        const titleText = make('template');
        titleText.innerHTML = post.title.rendered;
        title.textContent = titleText.content.textContent.trim() || entry.title;
      }
      const modified = post.modified?.match(/^\d{4}-\d{2}-\d{2}/)?.[0];
      date.textContent = (modified ? '原文更新 ' + modified + ' · ' : '') + '連線閱讀';
      status.replaceWith(body);
      if (detail.querySelector('#rich-toc')) {
        const top = make('button','block underline','↑ 回到文章目錄');
        top.onclick = () => jumpLectureSection('rich-toc');
        footer.prepend(top);
      }
    } catch {
      if (controller !== pending) return;
      status.textContent = !navigator.onLine ? '目前離線。原文需要網路，連線後可直接重試。' :
        '暫時讀不到這篇原文。可能是網路逾時、原站調整文章或尚未提供公開內容。';
      const retry = make('button','ed-btn-primary px-4 py-2 rounded-lg text-sm','重新讀取');
      retry.onclick = () => open(entry, detail);
      const local = make('a','ed-soft text-sm underline','閱讀離線專題');
      local.href = '#read';
      const actions = make('div','mt-3 flex items-center flex-wrap gap-4');
      actions.append(retry, local);
      status.append(actions);
    } finally {
      clearTimeout(timer);
      if (controller === pending) pending = null;
    }
  }
  return {fromHash, hashFor, open, stop};
})();

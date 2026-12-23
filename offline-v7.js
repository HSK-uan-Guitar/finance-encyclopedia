// Personal reading library. Separate from learning progress, Gist and versioned shell caches.
const RichOffline = (() => {
  const books = new Map();
  const jobs = new Map();
  let database;
  let autoSave = true;
  try { autoSave = localStorage.getItem('finance-reader-auto') !== 'no'; } catch {}
  let includePictures = false;
  try { includePictures = localStorage.getItem('finance-reader-images') === 'yes'; } catch {}

  async function transaction(write, action) {
    if (!database) {
      database = await new Promise((resolve,reject) => {
        const request = indexedDB.open('finance-encyclopedia-reader', 1);
        request.onupgradeneeded = () => {
          request.result.createObjectStore('posts');
          request.result.createObjectStore('summaries');
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
        request.onblocked = () => reject(new Error('blocked'));
      });
      database.onversionchange = () => { database.close(); database = null; };
      database.onclose = () => { database = null; };
    }
    return new Promise((resolve,reject) => {
      const tx = database.transaction(['posts','summaries'], write ? 'readwrite' : 'readonly');
      tx.onabort = () => reject(tx.error || new Error('aborted'));
      let request;
      try { request = action(tx.objectStore('posts'), tx.objectStore('summaries')); }
      catch (error) { tx.abort(); reject(error); return; }
      tx.oncomplete = () => resolve(request?.result);
    });
  }

  const notify = () => window.dispatchEvent(new Event('librarychange'));
  const ready = transaction(false, (_,meta) => meta.getAll()).then(rows => {
    for (const row of rows) books.set(row.slug,row);
    return true;
  }).catch(() => false);

  async function get(slug) {
    await ready;
    return transaction(false, posts => posts.get(slug));
  }

  async function remove(slug) {
    if (jobs.has(slug)) return;
    await transaction(true, (posts,meta) => { posts.delete(slug); meta.delete(slug); });
    books.delete(slug);
    notify();
  }

  async function put(post) {
    const {slug, images, sources, savedAt} = post;
    const summary = {slug, savedAt, total:sources.length, pictures:images.size,
      bytes:new Blob([post.html,post.title]).size + Array.from(images.values()).reduce((n,b) => n + b.size,0)};
    await transaction(true, (posts,meta) => {
      posts.put(post,slug);
      meta.put(summary,slug);
    });
    books.set(slug,summary);
    notify();
  }

  async function picture(url, signal) {
    const controller = new AbortController();
    const cancel = () => controller.abort();
    signal?.addEventListener('abort',cancel,{once:true});
    const timer = setTimeout(cancel,20000);
    try {
      const response = await fetch(url, {signal:controller.signal,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
      if (!response.ok) throw new Error('image');
      const blob = await response.blob();
      if (!blob.size || !/^image\/(jpeg|png|webp|gif|avif)$/i.test(blob.type)) throw new Error('image');
      return blob;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort',cancel);
    }
  }

  // Text is committed first so a failed image or interrupted batch never loses it.
  function save(post, photos, signal) {
    if (jobs.has(post.slug)) return jobs.get(post.slug);
    const job = (async () => {
      await put(post);
      if (!photos || !navigator.onLine) return;
      const images = new Map(post.images);
      for (const src of post.sources) {
        if (signal?.aborted || !navigator.onLine) break;
        if (images.has(src)) continue;
        try { images.set(src,await picture(src,signal)); } catch { /* keep the text */ }
      }
      if (images.size > post.images.size) await put({...post,images});
    })().finally(() => { jobs.delete(post.slug); notify(); });
    jobs.set(post.slug,job);
    notify();
    return job;
  }

  function size(bytes) {
    return bytes >= 1048576 ? (bytes/1048576).toFixed(1)+' MB' : Math.ceil(bytes/1024)+' KB';
  }
  function label(info) {
    if (!info) return '連線閱讀';
    if (!info.total || info.pictures === info.total) return '已離線儲存';
    return info.pictures ? '已存正文 · 圖片 '+info.pictures+'/'+info.total : '已存正文與表格';
  }
  return {books,ready,get,remove,save,size,label,jobs,
    get auto(){ return autoSave; },
    set auto(v) {
      autoSave = v;
      try { localStorage.setItem('finance-reader-auto',v?'yes':'no'); } catch {}
    },
    get pictures(){ return includePictures; },
    set pictures(v) {
      includePictures = v;
      try { localStorage.setItem('finance-reader-images',v?'yes':'no'); } catch {}
    }
  };
})();

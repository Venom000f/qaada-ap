// ===== ذاكرة مؤقتة للبيانات: ترجع فوراً وتتحدث في الخلفية =====
// يجب تحميله قبل app.js
(() => {
  const real = window.fetch.bind(window), saved = new Map();
  const AGE = 2 * 60 * 1000;
  let version = 0, late;
  // ما يبقى على الهاتف لفتح التطبيق فوراً
  const DISK = 'turbo-disk';
  let disk = {};
  try { disk = JSON.parse(localStorage.getItem(DISK)) || {}; } catch {}
  const keepDisk = () => { try { localStorage.setItem(DISK, JSON.stringify(Object.fromEntries(Object.entries(disk).slice(-40)))); } catch {} };
  const opened = Date.now();
  const who = auth => { try { return JSON.parse(atob(auth.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub; } catch { return auth; } };
  // الرسائل وكل ما هو لحظي لا يُحفظ أبداً
  const TABLES = /\/rest\/v1\/(posts|profiles|follows|saved_posts|custom_badges|fon_verified|blocks|font_owned)\?/;
  const READS = /\/rest\/v1\/rpc\/(fon_boosted|fon_public)$/;
  const HARMLESS = /\/rest\/v1\/rpc\/(see_posts|fon_balance|fon_boosted|fon_public|notify_poll)$/;

  window.fetch = async (input, init = {}) => {
    const url = typeof input === 'string' ? input : input.url || String(input);
    const method = (init.method || input.method || 'GET').toUpperCase();
    if (url.includes('/auth/v1/logout')) { disk = {}; saved.clear(); keepDisk(); }
    if (!url.includes('/rest/v1/')) return real(input, init);
    const read = ((method === 'GET' || method === 'HEAD') && TABLES.test(url)) || (method === 'POST' && READS.test(url));
    if (!read) {
      // أي تعديل (إعجاب، متابعة، نشر…) يمسح المحفوظ حتى لا تظهر بيانات قديمة
      const write = method !== 'GET' && method !== 'HEAD' && !HARMLESS.test(url);
      if (write) { version++; saved.clear(); }
      try { return await real(input, init); }
      finally { if (write) { version++; saved.clear(); } }
    }
    const h = new Headers(init.headers);
    const key = [method, url, init.body || '', h.get('authorization'), h.get('accept'), h.get('prefer'), h.get('range')].join('|');
    const dk = [url, init.body || '', who(h.get('authorization') || ''), h.get('accept')].join('|');
    const load = async () => {
      const at = version, res = await real(input, init);
      if (res.ok && at === version) {
        saved.set(key, { res: res.clone(), time: Date.now() });
        const body = await res.clone().text();
        if (body.length < 2e5) { delete disk[dk]; disk[dk] = { body, type: res.headers.get('content-type'), time: Date.now() }; keepDisk(); }
      }
      return res;
    };
    const hit = saved.get(key);
    if (hit && Date.now() - hit.time < AGE) {
      load().catch(() => {});
      return hit.res.clone();
    }
    // أول ثوانٍ بعد الفتح: نعرض المحفوظ ثم نحدّث الصفحة
    const old = disk[dk];
    if (!hit && old && version === 0 && Date.now() - opened < 4000 && Date.now() - old.time < 864e5) {
      load().then(r => r.clone().text()).then(body => {
        if (body === old.body) return;
        clearTimeout(late); late = setTimeout(() => dispatchEvent(new Event('turbo-fresh')), 400);
      }).catch(() => {});
      return new Response(old.body, { headers: { 'content-type': old.type } });
    }
    return load();
  };
})();

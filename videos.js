// ===== فيديوهات عشوائية من Pixabay =====
const PIXABAY_KEY = '59429706-de1a4c4dbcaf9ae3c461c7582';
const V_CATS = ['animals', 'nature', 'sports', 'travel', 'transportation', 'people', 'food', 'places', 'science', 'music'];
const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

for (const [ar, fr, en, es] of [['فيديوهات', 'Vidéos', 'Videos', 'Videos'], ['تعذر تحميل الفيديوهات', 'Impossible de charger les vidéos', 'Could not load videos', 'No se pudieron cargar los videos'], ['اضغط للصوت', 'Touchez pour le son', 'Tap for sound', 'Toca para el sonido']]) {
  FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es;
}

// النتائج تُحفظ 24 ساعة (شرط Pixabay)
async function vBatch(page = 1 + Math.floor(Math.random() * 3)) {
  const cat = V_CATS[Math.floor(Math.random() * V_CATS.length)], key = `vids-${cat}-${page}`;
  try { const c = JSON.parse(localStorage.getItem(key)); if (c && Date.now() - c.t < 864e5) return mix(c.list); } catch {}
  const r = await fetch(`https://pixabay.com/api/videos/?key=${PIXABAY_KEY}&category=${cat}&page=${page}&per_page=30&safesearch=true`);
  if (!r.ok) throw new Error(r.status);
  const list = (await r.json()).hits.map(x => { const v = x.videos.small.url ? x.videos.small : x.videos.tiny; return { src: v.url, poster: v.thumbnail, user: x.user, page: x.pageURL }; });
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), list })); } catch {}
  return mix(list);
}

let vMuted = false; // الصوت مفتوح من البداية
async function videosPage() {
  chat = null; nav.hidden = false; tab(0);
  const box = h('div', { className: 'vfeed' });
  const hint = h('small', { className: 'vhint', textContent: 'اضغط للصوت', hidden: true });
  show(h('div', { className: 'vpage' }, box, h('div', { className: 'vtop' }, ib('back', 'رجوع', feed), h('b', { textContent: 'فيديوهات' })), hint));
  let busy = false;
  const seen = new Set();
  // يشغّل الفيديو الظاهر فقط
  const watch = new IntersectionObserver(list => list.forEach(e => {
    const v = e.target.firstChild;
    if (e.intersectionRatio >= .6) {
      if (!v.src) v.src = v.dataset.src;
      v.muted = vMuted;
      // إذا منع الجهاز التشغيل بالصوت يشتغل صامتاً، وضغطة واحدة تفتح الصوت
      v.play().catch(err => { if (err.name !== 'NotAllowedError' || v.muted) return; v.muted = true; hint.hidden = false; v.play().catch(() => {}); });
      if (!e.target.nextElementSibling?.nextElementSibling) more();
    } else v.pause();
  }), { root: box, threshold: [0, .6] });
  const slide = x => {
    const v = h('video', { loop: true, playsInline: true, preload: 'none', poster: x.poster });
    v.dataset.src = x.src;
    v.onclick = () => { if (v.paused) return v.play(); vMuted = !v.muted; v.muted = vMuted; hint.hidden = true; };
    const s = h('div', { className: 'vslide' }, v, h('a', { href: x.page, target: '_blank', rel: 'noopener', dir: 'ltr', textContent: `${x.user} · Pixabay` }));
    watch.observe(s);
    return s;
  };
  async function more() {
    if (busy) return;
    busy = true;
    try {
      const list = (await vBatch().catch(() => vBatch(1))).filter(x => !seen.has(x.src));
      list.forEach(x => seen.add(x.src));
      if (box.isConnected) box.append(...list.map(slide));
    } catch { say('تعذر تحميل الفيديوهات'); }
    busy = false;
  }
  more();
}

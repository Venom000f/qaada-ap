// ===== فيديوهات عشوائية من Pixabay =====
const PIXABAY_KEY = '59429706-de1a4c4dbcaf9ae3c461c7582';
const COVERR_KEY = 'e09109ee9e0065d06325627bb9cb4a3a';
const YT_KEY = 'AIzaSyAZORsIJEutzmK4enDhmB4iz1DeQBW-rTs'; // مقيّد بموقع التطبيق
const V_CATS = ['animals', 'nature', 'sports', 'travel', 'transportation', 'people', 'food', 'places', 'science', 'music'];
const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

for (const [ar, fr, en, es] of [['فيديوهات', 'Vidéos', 'Videos', 'Videos'], ['تعذر تحميل الفيديوهات', 'Impossible de charger les vidéos', 'Could not load videos', 'No se pudieron cargar los videos'], ['اضغط للصوت', 'Touchez pour le son', 'Tap for sound', 'Toca para el sonido'], ['عشوائي', 'Aléatoire', 'Random', 'Aleatorio'], ['الصق رابط يوتيوب', 'Collez un lien YouTube', 'Paste a YouTube link', 'Pega un enlace de YouTube'], ['تشغيل', 'Lire', 'Play', 'Reproducir'], ['الرابط غير صحيح', 'Lien invalide', 'Invalid link', 'Enlace no válido'], ['التالي', 'Suivant', 'Next', 'Siguiente'], ['السابق', 'Précédent', 'Previous', 'Anterior']]) {
  FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es;
}

// يجلب القائمة ويحفظها مؤقتاً حتى لا نتجاوز حدود المواقع
async function vCached(key, hours, url, pick) {
  try { const c = JSON.parse(localStorage.getItem(key)); if (c && Date.now() - c.t < hours * 36e5) return c.list; } catch {}
  const r = await fetch(url);
  if (!r.ok) throw new Error(r.status);
  const list = pick(await r.json());
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), list })); } catch {}
  return list;
}
const vPage = () => 1 + Math.floor(Math.random() * 3);
const vCat = () => V_CATS[Math.floor(Math.random() * V_CATS.length)];
function pixabay(cat = vCat(), page = vPage()) {
  return vCached(`vids-${cat}-${page}`, 24, `https://pixabay.com/api/videos/?key=${PIXABAY_KEY}&category=${cat}&page=${page}&per_page=30&safesearch=true`,
    j => j.hits.map(x => { const v = x.videos.small.url ? x.videos.small : x.videos.tiny; return { src: v.url, poster: v.thumbnail, by: `${x.user} · Pixabay`, page: x.pageURL }; }));
}
function coverr(cat = vCat(), page = vPage() - 1) {
  return vCached(`covr-${cat}-${page}`, 1, `https://api.coverr.co/videos?api_key=${COVERR_KEY}&urls=true&query=${cat}&page=${page}&page_size=20`,
    j => j.hits.filter(x => x.urls?.mp4).map(x => ({ src: x.urls.mp4, poster: x.thumbnail || x.poster, by: 'Videos by Coverr', page: 'https://coverr.co' })));
}
// خليط من المصدرين، ولو تعطل أحدهما يكمل الآخر
async function vBatch() {
  const got = await Promise.allSettled([pixabay(), coverr()]);
  const list = got.flatMap(r => r.value || []);
  return mix(list.length ? list : await pixabay('nature', 1));
}

// ===== YouTube Shorts =====
const YT_TOPICS = ['funny', 'football', 'anime', 'cats', 'cars', 'gaming', 'food', 'مضحك', 'ترند'];
const seconds = iso => { const [, h = 0, m = 0, sec = 0] = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/) || []; return h * 3600 + +m * 60 + +sec; };
async function shorts() {
  const topic = YT_TOPICS[Math.floor(Math.random() * YT_TOPICS.length)], key = `yt-shorts-${topic}`;
  try { const c = JSON.parse(localStorage.getItem(key)); if (c && Date.now() - c.t < 864e5) return mix(c.list); } catch {}
  const get = async url => { const r = await fetch(`https://www.googleapis.com/youtube/v3/${url}&key=${YT_KEY}`); if (!r.ok) throw new Error(r.status); return r.json(); };
  const found = await get(`search?part=id&type=video&videoDuration=short&videoEmbeddable=true&safeSearch=strict&maxResults=50&q=${encodeURIComponent('#shorts ' + topic)}`);
  // البحث لا يفرّق بين الفيديو والـ Short، فنأخذ ما مدته 3 دقائق أو أقل
  const info = await get(`videos?part=contentDetails&id=${found.items.map(v => v.id.videoId).join(',')}`);
  const list = info.items.filter(v => seconds(v.contentDetails.duration) <= 180).map(v => v.id);
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), list })); } catch {}
  return mix(list);
}
async function youtubePage() {
  const stage = h('div', { className: 'ytstage' });
  let list = [], at = 0, busy = false;
  const play = () => stage.replaceChildren(h('iframe', { src: `https://www.youtube.com/embed/${list[at]}?autoplay=1&playsinline=1&rel=0&fs=0&loop=1&playlist=${list[at]}`, allow: 'autoplay; encrypted-media; picture-in-picture', title: 'YouTube' }));
  const more = async () => {
    const got = await shorts().catch(() => shorts());
    list.push(...got.filter(id => !list.includes(id)));
  };
  const step = async d => {
    if (busy || at + d < 0) return;
    busy = true;
    try {
      if (at + d >= list.length) await more();
      if (at + d < list.length && stage.isConnected) { at += d; play(); }
    } catch { say('تعذر تحميل الفيديوهات'); }
    busy = false;
  };
  // السحب يكون على الشريط السفلي، لأن مشغّل يوتيوب يأخذ اللمس لنفسه
  let y = null;
  const bar = h('div', { className: 'ytbar', onpointerdown: e => { y = e.clientY; }, onpointerup: e => { if (y !== null && Math.abs(e.clientY - y) > 30) step(e.clientY < y ? 1 : -1); y = null; } },
    btn('السابق', () => step(-1)), btn('التالي', () => step(1)));
  show(h('div', { className: 'vpage ytpage' }, h('div', { className: 'ythead' }, vTabs('yt')), stage, bar));
  try { await more(); if (stage.isConnected && list.length) play(); } catch { say('تعذر تحميل الفيديوهات'); }
}
const vTabs = on => h('div', { className: 'vtabs' }, ib('back', 'رجوع', feed),
  ...[['all', 'عشوائي', videosPage], ['yt', 'Shorts', youtubePage]].map(([id, label, run]) => h('button', { type: 'button', className: on === id ? 'chip on' : 'chip', textContent: label, onclick: run })));

let vMuted = false; // الصوت مفتوح من البداية
async function videosPage() {
  chat = null; nav.hidden = false; tab(0);
  const box = h('div', { className: 'vfeed' });
  const hint = h('small', { className: 'vhint', textContent: 'اضغط للصوت', hidden: true });
  show(h('div', { className: 'vpage' }, box, h('div', { className: 'vtop' }, vTabs('all')), hint));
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
    const s = h('div', { className: 'vslide' }, v, h('a', { href: x.page, target: '_blank', rel: 'noopener', dir: 'ltr', textContent: x.by }));
    watch.observe(s);
    return s;
  };
  async function more() {
    if (busy) return;
    busy = true;
    try {
      const list = (await vBatch()).filter(x => !seen.has(x.src));
      list.forEach(x => seen.add(x.src));
      if (box.isConnected) box.append(...list.map(slide));
    } catch { say('تعذر تحميل الفيديوهات'); }
    busy = false;
  }
  more();
}

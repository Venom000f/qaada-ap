// ===== فيديوهات يوتيوب القصيرة: سحب مثل تيك توك، حسب بلد المشاهد =====
for (const [ar, fr, en, es] of [['فيديوهات', 'Vidéos', 'Videos', 'Videos'], ['تعذر تحميل الفيديوهات', 'Impossible de charger les vidéos', 'Could not load videos', 'No se pudieron cargar los videos'], ['إعادة المحاولة', 'Réessayer', 'Retry', 'Reintentar'], ['جارٍ التحميل…', 'Chargement…', 'Loading…', 'Cargando…'], ['المنطقة', 'Région', 'Region', 'Región'], ['غير معروفة', 'Inconnue', 'Unknown', 'Desconocida']]) {
  FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es;
}

const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lsGet = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

// ---- المنطقة: من اتصال الإنترنت، بدون إذن الموقع ----
let region = lsGet('region')?.cc || '';
async function findRegion() {
  const old = lsGet('region');
  if (old && Date.now() - old.t < 6 * 36e5) return (region = old.cc);
  for (const url of ['https://api.country.is/', 'https://get.geojs.io/v1/ip/country.json']) {
    try {
      const cc = (await (await fetch(url, { signal: AbortSignal.timeout(4000) })).json()).country;
      if (/^[A-Z]{2}$/.test(cc)) { lsSet('region', { cc, t: Date.now() }); return (region = cc); }
    } catch {}
  }
  return region;
}
const regionName = () => {
  if (!region) return L('غير معروفة');
  try { return new Intl.DisplayNames([lang], { type: 'region' }).of(region); } catch { return region; }
};
findRegion();

// ---- خليط الفيديوهات ----
const ARAB = 'DZ MA TN LY EG SD SA AE QA KW BH OM YE IQ SY JO LB PS MR'.split(' ');
const HOME = { FR: 'FR', BE: 'FR', CH: 'FR', ES: 'ES', MX: 'ES', AR: 'ES', CO: 'ES', DE: 'DE', AT: 'DE', IT: 'IT', TR: 'TR', BR: 'BR', PT: 'BR' };
// حصة كل مصدر من كل 100 فيديو (بدون مصدر ASIA)
function shares(cc) {
  if (ARAB.includes(cc)) return ['DZ', 'MA', 'TN'].includes(cc) ? { AR: 60, FR: 20, US: 20 } : { AR: 75, US: 25 };
  if (HOME[cc]) return { [HOME[cc]]: 55, US: 25, AR: 20 };
  return { US: 75, AR: 25 };
}
// حذف الفيديوهات الهندية (والأوردو والآسيوية): بالحروف، أو بكلمات هندية مكتوبة بحروف لاتينية، أو باسم القناة
const BAD_SCRIPT = /[\u0900-\u0DFF\u0E00-\u0E7F\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF\u0679\u0688\u0691\u06BA\u06C1\u06D2]/;
const BAD_WORDS = /(^|[^a-z])(hindi|indian?|desi|bhoot|bhootiya|bhai|bhabhi|ghar|wala|wali|dhasu|pyaar|pyar|shaadi|paisa|kahani|dosti|yaar|sasural|saas|bahu|bollywood|bhojpuri|punjabi|haryanvi|tamil|telugu|pakistani?|bangla)(?![a-z])/i;
const BLOCKED = ['PK DHASU ORIGINAL'];
const wanted = v => { const t = `${v.by} ${v.title}`; return !BLOCKED.includes(v.by) && !BAD_SCRIPT.test(t) && !BAD_WORDS.test(t); };

async function bucket(name) {
  const key = 'yt3-' + name, c = lsGet(key);
  if (c && Date.now() - c.t < 36e5) return c.list;
  const list = ok(await sb.rpc('yt_feed', { b: name })) || [];
  if (list.length) lsSet(key, { t: Date.now(), list });
  return list;
}
// دفعة من 20 فيديو: كل مصدر حسب حصته، والذي لم تشاهده أولاً
async function vBatch(used) {
  const want = shares(await findRegion());
  const names = Object.keys(want);
  const got = await Promise.allSettled(names.map(bucket));
  const seen = new Set(lsGet('yt-seen') || []);
  const pools = {};
  names.forEach((n, i) => {
    const list = mix((got[i].value || []).filter(v => !used.has(v.id) && wanted(v)));
    pools[n] = [...list.filter(v => !seen.has(v.id)), ...list.filter(v => seen.has(v.id))];
  });
  const out = [];
  for (const n of names) out.push(...pools[n].splice(0, Math.round(want[n] / 5)));
  // لو نقص مصدر يكمل الباقي (ما عدا ASIA حتى تبقى قليلة)
  const rest = mix(names.filter(n => n !== 'ASIA').flatMap(n => pools[n]));
  out.push(...rest.slice(0, Math.max(0, 20 - out.length)));
  out.forEach(v => used.add(v.id));
  return mix(out);
}

// ---- الصفحة ----
const likesText = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n);
async function videosPage() {
  chat = null; nav.hidden = false; tab(0);
  const box = h('div', { className: 'vfeed' });
  const note = h('div', { className: 'vnote' }, h('span', { textContent: 'جارٍ التحميل…' }));
  show(h('div', { className: 'vpage' }, box, h('div', { className: 'vtop' }, ib('back', 'رجوع', feed)), note));
  const used = new Set();
  let busy = false;

  // مشغّلان فقط: الحالي، والتالي يُحمَّل مسبقاً وهو يعمل بدون صوت حتى يبدأ فوراً عند السحب
  let current = null;
  const send = (s, func, ...args) => s.frame?.contentWindow?.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
  const load = (s, muted) => {
    if (s.frame) return;
    const id = s.video.id;
    s.frame = h('iframe', { src: `https://www.youtube.com/embed/${id}?autoplay=1&mute=${muted ? 1 : 0}&playsinline=1&controls=0&rel=0&fs=0&iv_load_policy=3&enablejsapi=1`, allow: 'autoplay; encrypted-media; picture-in-picture', title: 'YouTube' });
    s.needsSound = muted;
    // نطلب من المشغّل أن يخبرنا متى يصبح جاهزاً
    s.frame.onload = () => s.frame?.contentWindow?.postMessage(JSON.stringify({ event: 'listening' }), '*');
    s.insertBefore(s.frame, s.querySelector('.vtouch'));
  };
  const sound = s => { send(s, 'setPlaybackRate', 1); send(s, 'unMute'); send(s, 'playVideo'); };
  const activate = s => {
    if (current === s) return;
    current = s;
    const next = s.nextElementSibling;
    [...box.children].forEach(o => {
      if (o !== s && o !== next) { o.frame?.remove(); o.frame = null; }
      else if (o === next && o.frame) { send(o, 'mute'); send(o, 'setPlaybackRate', .25); send(o, 'playVideo'); }
      o.classList.remove('paused');
    });
    if (s.frame) sound(s); else load(s, false);
    if (next) load(next, true);
    const seen = (lsGet('yt-seen') || []).filter(id => id !== s.video.id);
    lsSet('yt-seen', [...seen, s.video.id].slice(-500));
  };
  // المشغّل أصبح جاهزاً بعد السحب: نشغّل الصوت
  const heard = e => {
    if (!box.isConnected) return removeEventListener('message', heard);
    const s = [...box.children].find(o => o.frame && e.source === o.frame.contentWindow);
    if (!s) return;
    let state;
    try { state = JSON.parse(e.data).info?.playerState; } catch {}
    // التالي يشتغل بدون صوت وببطء، حتى تختفي أزرار يوتيوب قبل الوصول إليه
    if (s !== current) {
      if (state === 1) send(s, 'setPlaybackRate', .25);
      if (state === 0) { send(s, 'seekTo', 0, true); send(s, 'playVideo'); }
      return;
    }
    if (s.needsSound) { s.needsSound = false; sound(s); }
    // انتهى الفيديو: نعيده بدون قائمة تشغيل
    if (state === 0) { send(s, 'seekTo', 0, true); send(s, 'playVideo'); }
  };
  addEventListener('message', heard);
  const watch = new IntersectionObserver(list => list.forEach(e => {
    const s = e.target;
    if (!s.isConnected || e.intersectionRatio < .6) return;
    activate(s);
    if (!s.nextElementSibling?.nextElementSibling) more();
  }), { root: box, threshold: [.6] });

  const slide = v => {
    const s = h('div', { className: 'vslide' });
    // طبقة شفافة: السحب يغيّر الفيديو، والضغطة توقفه أو تشغله
    const touch = h('div', { className: 'vtouch', onclick: () => {
      const paused = s.classList.toggle('paused');
      send(s, paused ? 'pauseVideo' : 'playVideo');
    } });
    s.append(h('img', { className: 'vposter', src: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, alt: '', loading: 'lazy' }), touch);
    s.video = v;
    watch.observe(s);
    return s;
  };
  const fail = () => {
    note.hidden = false;
    note.replaceChildren(h('span', { textContent: 'تعذر تحميل الفيديوهات' }), btn('إعادة المحاولة', videosPage));
  };
  async function more() {
    if (busy) return;
    busy = true;
    try {
      let list = await vBatch(used);
      // انتهت القائمة: نعيدها من جديد
      if (!list.length && used.size) { used.clear(); list = await vBatch(used); }
      if (box.isConnected) {
        if (list.length) { note.hidden = true; box.append(...list.map(slide)); if (current?.nextElementSibling) load(current.nextElementSibling, true); }
        else if (!box.children.length) fail();
      }
    } catch { if (!box.children.length) fail(); }
    busy = false;
  }
  more();
}

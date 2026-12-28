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
// حصة كل مصدر من كل 100 فيديو. ASIA (صيني وهندي) قليلة جداً
function shares(cc) {
  if (ARAB.includes(cc)) return ['DZ', 'MA', 'TN'].includes(cc) ? { AR: 55, FR: 20, US: 20, ASIA: 5 } : { AR: 70, US: 25, ASIA: 5 };
  if (HOME[cc]) return { [HOME[cc]]: 50, US: 25, AR: 20, ASIA: 5 };
  return { US: 70, AR: 25, ASIA: 5 };
}
async function bucket(name) {
  const key = 'yt2-' + name, c = lsGet(key);
  if (c && Date.now() - c.t < 6 * 36e5) return c.list;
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
    const list = mix((got[i].value || []).filter(v => !used.has(v.id)));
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

  const stop = s => { s.querySelector('iframe')?.remove(); s.classList.remove('paused'); };
  const play = (s, v) => {
    if (s.querySelector('iframe')) return;
    const frame = h('iframe', { src: `https://www.youtube.com/embed/${v.id}?autoplay=1&playsinline=1&controls=0&rel=0&fs=0&loop=1&playlist=${v.id}&enablejsapi=1`, allow: 'autoplay; encrypted-media; picture-in-picture', title: 'YouTube' });
    s.insertBefore(frame, s.querySelector('.vtouch'));
    const seen = (lsGet('yt-seen') || []).filter(id => id !== v.id);
    lsSet('yt-seen', [...seen, v.id].slice(-500));
  };
  const watch = new IntersectionObserver(list => list.forEach(e => {
    const s = e.target;
    if (!s.isConnected) return;
    if (e.intersectionRatio >= .6) {
      play(s, s.video);
      if (!s.nextElementSibling?.nextElementSibling) more();
    } else stop(s);
  }), { root: box, threshold: [0, .6] });

  const slide = v => {
    const s = h('div', { className: 'vslide' });
    // طبقة شفافة: السحب يغيّر الفيديو، والضغطة توقفه أو تشغله
    const touch = h('div', { className: 'vtouch', onclick: () => {
      const paused = s.classList.toggle('paused');
      s.querySelector('iframe')?.contentWindow.postMessage(JSON.stringify({ event: 'command', func: paused ? 'pauseVideo' : 'playVideo', args: [] }), '*');
    } });
    s.append(h('img', { className: 'vposter', src: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, alt: '', loading: 'lazy' }), touch,
      h('div', { className: 'vinfo' }, h('b', { dir: 'auto', textContent: v.by }), h('span', { dir: 'auto', textContent: v.title }), h('small', { textContent: '♥ ' + likesText(v.likes) })));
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
        if (list.length) { note.hidden = true; box.append(...list.map(slide)); }
        else if (!box.children.length) fail();
      }
    } catch { if (!box.children.length) fail(); }
    busy = false;
  }
  more();
}

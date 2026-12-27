// الستوري + Lovia Studio
var viewFrom = 'home', hotIds = new Set();
const track = (post, k, src) => sb.rpc('studio_track', { post, k, src }).then(() => {}, () => {});

// ===== الستوري =====
const seenStories = () => new Set(kept('st-seen') || []);
function storiesRow() {
  const box = h('div', { className: 'stories' });
  loadStories(box).catch(() => {});
  return box;
}
async function loadStories(box) {
  const { data, error } = await sb.from('stories').select('*,profiles!user_id(username,avatar)').order('created_at');
  if (error) return;
  const by = new Map();
  data.forEach(s => by.set(s.user_id, [...(by.get(s.user_id) || []), s]));
  const seen = seenStories();
  const circle = (label, avatar, fresh, onclick, plus) => h('button', { type: 'button', className: fresh ? 'st new' : 'st', onclick },
    h('i', {}, pic(avatar), plus && h('b', { textContent: '+' })), h('small', { dir: 'auto', textContent: label }));
  const own = by.get(me.id);
  box.replaceChildren(
    circle(L('قصتك'), me.avatar, own?.some(s => !seen.has(s.id)), () => own ? viewStories(own) : composeStory(), !own),
    ...[...by].filter(([id]) => id !== me.id).map(([, list]) =>
      circle(list[0].profiles.username, list[0].profiles.avatar, list.some(s => !seen.has(s.id)), () => viewStories(list))));
}
function viewStories(list, i = 0) {
  const s = list[i];
  if (!s) return feed();
  const own = s.user_id === me.id;
  let timer;
  const box = h('div', { className: 'story' });
  const leave = next => { clearTimeout(timer); box.remove(); next ? viewStories(list, i + 1) : feed(); };
  const bar = h('i'), mid = h('div', { className: 'mid', onclick: () => leave(true) });
  if (s.url) {
    const m = s.video ? h('video', { src: s.url, autoplay: true, playsInline: true }) : h('img', { src: s.url, alt: '' });
    if (s.video) m.onended = () => leave(true);
    mid.append(m);
  }
  if (s.body) mid.append(h('p', { dir: 'auto', textContent: s.body }));
  const secs = s.video ? 30 : 5;
  bar.style.animationDuration = secs + 's';
  const views = h('b', {});
  const foot = h('div', { className: 'sfoot' });
  if (own) {
    sb.from('story_views').select('profiles!user_id(username)').eq('story_id', s.id).then(r => {
      const v = r.data || [];
      views.textContent = `👁 ${v.length}${v.length ? ': ' + v.map(x => x.profiles.username).join(', ') : ''}`;
    });
    foot.append(views, btn('+ قصة', () => { clearTimeout(timer); box.remove(); composeStory(); }), btn('حذف', async () => {
      clearTimeout(timer);
      ok(await sb.from('stories').delete().eq('id', s.id));
      if (s.path) await sb.storage.from('media').remove([s.path]);
      box.remove(); feed();
    }));
  } else sb.from('story_views').insert({ story_id: s.id }).then(() => {});
  box.append(h('div', { className: 'bar' }, bar),
    h('div', { className: 'shead' }, h('b', { textContent: `${own ? L('قصتك') : s.profiles.username} · ${ago(s.created_at)}` }), btn('✕', () => leave(false))),
    mid, foot);
  document.body.append(box);
  keep('st-seen', [...seenStories().add(s.id)].slice(-300));
  timer = setTimeout(() => leave(true), secs * 1000);
}
const composeTabs = story => {
  const tab = (on, label, run) => { const b = btn(label, run); b.className = on ? 'ib on' : 'ib'; return b; };
  return h('div', { className: 'tabs' }, tab(!story, 'منشور', () => compose()), tab(story, 'ستوري', composeStory));
};
function composeStory() {
  tab(2);
  const text = h('textarea', { placeholder: 'اكتب شيئاً على القصة', maxLength: 200, rows: 3, dir: 'auto' });
  const preview = h('div', {});
  const file = h('input', { type: 'file', accept: 'image/*,video/*', hidden: true, onchange: () => {
    const f = file.files[0]; if (!f) return;
    const src = URL.createObjectURL(f);
    preview.replaceChildren(f.type.startsWith('video') ? h('video', { src, controls: true, playsInline: true }) : h('img', { src, alt: '' }));
  } });
  const go = btn('أضف إلى قصتك', async () => {
    const f = file.files[0], body = text.value.trim();
    if (!f && !body) return say('أضف صورة أو اكتب شيئاً');
    go.disabled = true;
    try {
      const m = f ? await up(f) : {};
      ok(await sb.from('stories').insert({ ...m, video: !!f?.type.startsWith('video'), body: body || null }));
      await feed(); say('تمت إضافة القصة');
    } finally { go.disabled = false; }
  });
  show(h('div', { className: 'threads' }, topBar('قصة جديدة', feed), composeTabs(true),
    h('div', { className: 'page storyform' }, text, preview, btn('📷 إضافة صورة أو فيديو', () => file.click()),
      h('small', { textContent: 'يشوفها متابعوك فقط، وتختفي بعد 24 ساعة' }), go, file)));
}

// ===== المشاركة =====
async function sharePost(p) {
  const url = `${location.origin}${location.pathname}?post=${p.id}`;
  try {
    if (navigator.share) await navigator.share({ url });
    else { await navigator.clipboard.writeText(url); say('تم نسخ الرابط'); }
  } catch (e) {
    if (e.name === 'AbortError') return;
    prompt('انسخ الرابط', url);
  }
  track(p.id, 'share', viewFrom);
}
async function openShared(id) {
  const list = (await sb.from('posts').select(POSTS).eq('id', id)).data || [];
  if (!list.length) return say('المنشور غير متاح');
  viewFrom = 'share';
  show(h('div', { className: 'threads' }, topBar('المنشورات', feed), ...await cards(list)));
}

// ===== Lovia Studio =====
const nf = n => Number(n).toLocaleString('en');
async function studio() {
  tab(4);
  const { data: sum, error } = await sb.rpc('studio_summary');
  if (error) return say(error.message);
  const col = (label, key, sign) => {
    const now = sum.now[key], prev = sum.prev[key];
    const change = prev > 0 ? `${now >= prev ? '▲' : '▼'} ${Math.round(Math.abs(now - prev) / prev * 100)}% · ` : '';
    return h('div', {}, h('span', { textContent: label }), h('b', { dir: 'ltr', textContent: (sign && now > 0 ? '+' : '') + nf(now) }), h('small', { textContent: change + '7 أيام' }));
  };
  show(h('div', { className: 'page' }, topBar('Lovia Studio', () => profile()),
    h('div', { className: 'tabs' }, h('button', { type: 'button', className: 'ib on', textContent: 'المنشورات' })),
    h('button', { type: 'button', className: 'card an', onclick: pickPost },
      h('div', { className: 'anh' }, h('b', { textContent: 'البيانات التحليلية' }), h('span', { textContent: '‹' })),
      h('div', { className: 'three' }, col('مشاهدات المنشورات', 'views'), col('صافي المتابعين', 'followers', true), col('الإعجابات', 'likes'))),
    ...await verifyCard()));
}
async function pickPost() {
  const list = ok(await sb.from('posts').select(POSTS).eq('user_id', me.id).is('highlight', null).order('created_at', { ascending: false }));
  show(h('div', { className: 'page' }, topBar('اختر منشور', studio), h('small', { textContent: 'الأحدث أولاً' }),
    ...list.map(p => h('button', { type: 'button', className: 'vid', onclick: () => postStats(p, 7) },
      h('span', { className: 'thumb' }, p.url ? photoOf(p) : '📝'),
      h('span', {}, h('b', { dir: 'auto', textContent: p.caption?.slice(0, 40) || (p.video ? L('فيديو') : L('صورة')) }), h('small', { textContent: ago(p.created_at) })))),
    !list.length && h('p', { textContent: 'لا توجد منشورات بعد' })));
}
const SOURCES = { home: 'الرئيسية', profile: 'ملفك الشخصي', promo: 'الترويج', share: 'المشاركات', search: 'البحث', saved: 'المحفوظات' };
async function postStats(p, days) {
  const s = ok(await sb.rpc('studio_post', { post: p.id, days }));
  const box = (label, n) => h('div', { className: 'kpi' }, h('small', { textContent: label }), h('b', { textContent: nf(n) }));
  const total = Object.values(s.sources).reduce((a, b) => a + b, 0);
  const rows = Object.entries(SOURCES).map(([id, label]) => [label, total ? Math.round((s.sources[id] || 0) / total * 100) : 0]).sort((a, b) => b[1] - a[1]);
  show(h('div', { className: 'page' }, topBar('التحليلات', pickPost), h('b', { dir: 'auto', textContent: p.caption?.slice(0, 60) || ago(p.created_at) }),
    h('div', { className: 'chips' }, ...[7, 28, 60, 365].map(d => { const b = btn(`${d} يوم`, () => postStats(p, d)); b.className = d === days ? 'chip on' : 'chip'; return b; })),
    h('div', { className: 'kpis' }, box('مشاهدات المنشور', s.views), box('زيارات الملف', s.visits), box('الإعجابات', s.likes), box('التعليقات', s.comments), box('المشاركات', s.shares)),
    h('div', { className: 'card src' }, h('h2', { textContent: 'مصادر الزيارات' }), ...rows.map(([label, n]) => {
      const bar = h('i'); bar.style.width = n + '%'; bar.style.background = '#2f8cff';
      return h('div', {}, h('div', { className: 'srow' }, h('span', { textContent: label }), h('span', { textContent: n + '%' })), h('div', { className: 'lovebar' }, bar));
    })),
    h('small', { textContent: 'الأرقام تُحسب من يوم تشغيل الستوديو' })));
}

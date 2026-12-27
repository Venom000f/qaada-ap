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
    ...[...by].filter(([id]) => id !== me.id).sort((x, y) => +y[1].some(t => new Date(t.boost_until) > Date.now()) - +x[1].some(t => new Date(t.boost_until) > Date.now())).map(([, list]) =>
      circle(list[0].profiles.username, list[0].profiles.avatar, list.some(s => !seen.has(s.id)), () => viewStories(list))));
}
function viewStories(list, i = 0) {
  const s = list[i];
  if (!s) return feed();
  const own = s.user_id === me.id;
  const meta = s.meta || {};
  const secs = s.video ? 30 : typeof meta.music === 'string' || meta.items?.some(x => ['q', 'poll', 'slider'].includes(x.t)) ? 15 : 5;
  let timer;
  const box = h('div', { className: 'story tall' });
  const leave = next => { clearTimeout(timer); box.remove(); next ? viewStories(list, i + 1) : feed(); };
  const bar = h('i'), mid = h('div', { className: 'mid', onclick: () => leave(true) });
  let left = secs * 1000, since = 0;
  const pause = () => { clearTimeout(timer); if (since) { left -= Date.now() - since; since = 0; } bar.style.animationPlayState = 'paused'; };
  const run = () => {
    if (!box.isConnected || since) return;
    since = Date.now(); timer = setTimeout(() => leave(true), Math.max(left, 300));
    bar.style.animationPlayState = 'running'; view.media?.play?.()?.catch(() => {});
  };
  const hold = e => { e.addEventListener('click', ev => { ev.stopPropagation(); if (!own) pause(); }); };
  const answer = async (k, v) => {
    const r = await sb.from('story_answers').insert({ story_id: s.id, k, v: String(v) });
    if (r.error) return say(r.error.code === '23505' ? 'أجبت من قبل' : r.error.message);
    say('تم الإرسال'); run();
  };
  const tally = async k => ((await sb.rpc('story_tally', { sid: s.id })).data || []).filter(x => x.k === k);
  const live = {
    pause,
    mention: (e, it) => { hold(e); e.addEventListener('click', () => { pause(); box.remove(); profile({ id: it.id, username: it.v }); }); },
    question: (e, k) => {
      hold(e);
      if (own) return;
      const input = h('input', { placeholder: 'اكتب ردك…', maxLength: 200, dir: 'auto' });
      input.onfocus = pause;
      e.append(input, btn('إرسال', () => input.value.trim() && answer(k, input.value.trim()).then(() => input.value = '')));
    },
    poll: (e, k, opts) => {
      hold(e);
      const results = async () => {
        const t = await tally(k), total = t.reduce((a, x) => a + Number(x.n), 0);
        [...opts.children].forEach((b, j) => { const n = Number(t.find(x => x.v === String(j))?.n || 0); b.textContent = `${b.textContent.split(' · ')[0]} · ${total ? Math.round(n / total * 100) : 0}%`; });
      };
      [...opts.children].forEach((b, j) => b.onclick = async () => { if (!own) { await answer(k, j); results(); } });
      if (own) results();
    },
    slider: (e, k, r) => {
      hold(e);
      if (own) { r.disabled = true; tally(k).then(t => { const n = t.reduce((a, x) => a + Number(x.n), 0); if (n) r.value = t.reduce((a, x) => a + Number(x.v) * Number(x.n), 0) / n; }); return; }
      r.oninput = pause; r.onchange = () => answer(k, r.value);
    }
  };
  const view = stage(s.url, s.video, meta, live);
  if (s.video) view.media.onended = () => leave(true);
  mid.append(view.box);
  view.media?.addEventListener(s.video ? 'loadedmetadata' : 'load', () => { const m = view.media; if ((m.videoHeight || m.naturalHeight) > (m.videoWidth || m.naturalWidth) * 1.3) m.style.objectFit = 'cover'; });
  if (s.body) mid.append(h('p', { dir: 'auto', textContent: s.body }));
  const song = typeof meta.music === 'string' && h('audio', { src: meta.music, autoplay: true, loop: true });
  if (song) { if (view.media && s.video) view.media.muted = true; mid.append(song); }
  bar.style.animationDuration = secs + 's';
  const ar = L('إغلاق') === 'إغلاق', T = (a, f) => ar ? a : f;
  const I = { users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 5a3.3 3.3 0 010 6.4M18 14.5c2 .8 3.2 2.6 3.5 5.5"/>', send: '<path d="M21.5 3l-19 7.5 8 3 3 8zM10.5 13.5L21.5 3"/>', boost: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>', at: '<rect x="3" y="3" width="18" height="18" rx="6"/><circle cx="12" cy="12" r="3.2"/><path d="M15.2 9v4.5c0 2 3 2 3-1"/>', dots: '<path d="M12 5h.01M12 12h.01M12 19h.01" stroke-width="3.2"/>', x: '<path d="M5 5l14 14M19 5L5 19"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>', eye: '<path d="M3 3l18 18M10 5.2A10 10 0 0122 12a13 13 0 01-3 3.5M6 7a14 14 0 00-4 5c2 4.5 6 7 10 7 1.5 0 3-.3 4-1"/>', star: '<path d="M12 3l2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>' };
  const svg = n => { const i = h('i', { className: 'ico' }); i.innerHTML = `<svg viewBox="0 0 24 24">${I[n]}</svg>`; return i; };
  const el = (tag, className, onclick, ...c) => h(tag, { className, ...(onclick && { onclick }), ...(tag === 'button' && { type: 'button' }) }, ...c.filter(Boolean));
  const txt = (tag, textContent, className = '') => h(tag, { textContent, className });
  const foot = el('div', 'sfoot ig');
  const stop = () => { pause(); view.media?.pause?.(); };
  let veil;
  const shut = () => { veil?.remove(); veil = null; run(); };
  const sheet = (title, ...c) => { stop(); veil?.remove(); veil = el('div', 'veil', e => { if (e.target === veil) shut(); }, el('div', 'isheet', null, txt('h2', title), ...c)); box.append(veil); };
  const item = (icon, text, run, cls = '') => el('button', 'irow ' + cls, run, svg(icon), txt('span', text, 't'));
  const person = (u, end) => el('div', 'irow', null, el('b', 'face', null, pic(u.avatar)), txt('span', u.username, 't'), end);
  const friends = async () => (await relations()).filter(r => r.accepted).map(r => r.a === me.id ? r.to : r.from);
  const msg = async (receiver, body) => ok(await sb.from('messages').insert({ receiver, body }));
    const none = () => txt('p', T('لا يوجد أصدقاء بعد', 'Aucun ami'), 'empty');
  const sendTo = async (title, label, done, note) => {
    stop();
    const list = await friends();
    const rows = list.map(u => { const b = el('button', 'pill', async () => { b.disabled = true; await msg(u.id, '::sty::' + s.id); await msg(u.id, note); b.textContent = done; b.classList.add('done'); }); b.textContent = label; return person(u, b); });
    const find = h('input', { type: 'search', placeholder: T('بحث', 'Rechercher'), oninput: () => rows.forEach((r, i) => r.hidden = !list[i].username.toLowerCase().includes(find.value.toLowerCase())) });
    sheet(title, find, ...(rows.length ? rows : [none()]));
  };
  const checks = async (title, on, set) => {
    const list = await friends();
    sheet(title, ...list.map(u => { const c = h('input', { type: 'checkbox', checked: on.has(u.id), onchange: async () => { c.checked ? on.add(u.id) : on.delete(u.id); await set(u.id, c.checked, on); } }); return person(u, c); }), !list.length && none());
  };
  const change = async patch => { ok(await sb.from('stories').update(patch).eq('id', s.id)); Object.assign(s, patch); };
  const act = (icon, label, run) => el('button', 'act', run, svg(icon), txt('small', label));
  if (own) {
    let seen = [];
    sb.from('story_views').select('profiles!user_id(id,username,avatar)').eq('story_id', s.id).then(r => { seen = (r.data || []).map(x => x.profiles); });
    const boost = async () => {
      stop();
      const coins = ok(await sb.rpc('fon_balance'));
      const b = el('button', 'pill wide', async () => { b.disabled = true; const { error } = await sb.rpc('fon_boost_story', { sid: String(s.id) }); say(error ? error.message : T('تم الترويج', 'Story boostée')); shut(); });
      b.textContent = T('روّج', 'Booster');
      sheet(T('ترويج القصة', 'Booster la story'), txt('p', T('تظهر أولاً عند أصدقائك 24 ساعة • 100 FON', 'En premier chez vos amis pendant 24 h • 100 FON'), 'empty'), txt('p', `${T('رصيدك', 'Solde')} : ${coins} FON`, 'empty'), b);
    };
    const activity = () => sheet(`${seen.length} ${T('مشاهدة', 'vues')}`, item('boost', T('روّج هذه القصة', 'Booster cette story'), boost), txt('h3', T('من شاهد قصتك', 'Qui a vu votre story')),
      ...seen.map(u => person(u, el('button', 'plain', () => { clearTimeout(timer); box.remove(); openChat(u); }, svg('send')))));
    const replies = async () => {
      const data = (await sb.from('story_answers').select('k,v,profiles!user_id(username)').eq('story_id', s.id)).data || [];
      sheet(T('الردود', 'Réponses'), ...data.filter(x => meta.items[x.k]?.t === 'q').map(x => txt('p', `${x.profiles.username}: ${x.v}`, 'empty')));
    };
    const drop = async () => {
      ok(await sb.from('stories').delete().eq('id', s.id));
      const gone = [s.path, meta.musicPath, ...(meta.items || []).map(x => x.path)].filter(Boolean);
      if (gone.length) await sb.storage.from('media').remove(gone);
      box.remove(); feed();
    };
    const closeList = async () => checks(T('الأصدقاء المقرّبون', 'Amis proches'), new Set(ok(await sb.from('close_friends').select('friend_id').eq('user_id', me.id)).map(x => x.friend_id)), async (id, v) => ok(await (v ? sb.from('close_friends').insert({ friend_id: id }) : sb.from('close_friends').delete().match({ user_id: me.id, friend_id: id }))));
    const more = () => sheet(T('المزيد', 'Plus'),
      meta.items?.some(x => x.t === 'q') && item('at', T('الردود', 'Réponses'), replies),
      item('eye', T('إخفاء القصة عن…', 'Masquer la story à…'), () => checks(T('إخفاء القصة عن', 'Masquer à'), new Set(s.hidden), (id, v, on) => change({ hidden: [...on] }))),
      item('star', s.close_only ? T('للمقرّبين فقط: مفعّل', 'Amis proches uniquement : activé') : T('للمقرّبين فقط', 'Amis proches uniquement'), async () => { await change({ close_only: !s.close_only }); more(); }, s.close_only ? 'okgreen' : ''),
      item('users', T('قائمة المقرّبين', 'Liste d’amis proches'), closeList),
      item('trash', T('حذف', 'Supprimer'), () => sheet(T('حذف هذه القصة؟', 'Supprimer cette story ?'), item('trash', T('حذف', 'Supprimer'), drop, 'danger'), item('x', T('إلغاء', 'Annuler'), shut)), 'danger'));
    foot.append(act('users', T('النشاط', 'Activité'), activity),
      act('send', T('إرسال', 'Envoyer'), () => sendTo(T('إرسال إلى', 'Envoyer à'), T('إرسال', 'Envoyer'), T('تم', 'Envoyé'), '📖 شاهد قصتي')),
      act('boost', T('بوست', 'Booster'), boost),
      act('at', T('منشن', 'Mentionner'), () => sendTo(T('الإشارة إلى', 'Mentionner'), T('إشارة', 'Mentionner'), T('تم', 'Mentionné'), '🏷️ أشرت إليك في قصتي')),
      act('dots', T('المزيد', 'Plus'), more));
  } else {
    sb.from('story_views').insert({ story_id: s.id }).then(() => {});
    const reply = h('input', { placeholder: T('قل شيئاً…', 'Envoyer un message…'), dir: 'auto', onfocus: stop, onblur: () => setTimeout(run, 400) });
    foot.append(reply, el('button', 'act', async () => { const v = reply.value.trim(); if (!v) return; await msg(s.user_id, '↩️ رد على قصتك: ' + v); reply.value = ''; say(T('تم الإرسال', 'Envoyé')); }, svg('send')));
  }
  const face = el('i', 'av', () => { if (own) { clearTimeout(timer); box.remove(); composeStory(); } }, pic(own ? me.avatar : s.profiles.avatar), own && txt('b', '+'));
  box.append(h('div', { className: 'bar' }, ...list.map((_, j) => h('b', { className: j < i ? 'done' : '' }, j === i && bar))),
    h('div', { className: 'shead' }, face, h('b', { textContent: own ? L('قصتك') : s.profiles.username }), h('small', { textContent: ago(s.created_at) }), el('button', 'xbtn', () => leave(false), svg('x'))),
    mid, foot);
  document.body.append(box);
  keep('st-seen', [...seenStories().add(s.id)].slice(-300));
  run();
}
const composeTabs = story => {
  const tab = (on, label, run) => { const b = btn(label, run); b.className = on ? 'ib on' : 'ib'; return b; };
  return h('div', { className: 'tabs' }, tab(!story, 'منشور', () => compose()), tab(story, 'ستوري', composeStory));
};

// ===== محتوى القصة (نفسه في المحرر والعرض) =====
const FILTERS = [['عادي', 'none'], ['دافئ', 'sepia(.35) saturate(1.3)'], ['بارد', 'hue-rotate(15deg) saturate(1.1) brightness(1.05)'], ['أبيض وأسود', 'grayscale(1)'], ['زاهي', 'saturate(1.8) contrast(1.1)'], ['قديم', 'sepia(.8) contrast(.9)'], ['ناعم', 'brightness(1.12) contrast(.88)']];
const INKS = ['#ffffff', '#000000', '#ff3b5c', '#ffc531', '#34c759', '#2f8cff', '#b05cff'];
const STORY_BG = ['linear-gradient(160deg,#6228d7,#ee2a7b,#f9ce34)', 'linear-gradient(160deg,#0b3a75,#29b6f6)', 'linear-gradient(160deg,#14532d,#7cc653)', 'linear-gradient(160deg,#111,#555)'];
const STICKERS = ['❤️', '😂', '😍', '🔥', '🥳', '😎', '😢', '👏', '💯', '✨', '🌹', '⚽', '☕', '🎉', '🌙', '📍'];
const num = (v, d) => Number.isFinite(v) ? v : d;
const FONTS_ST = [['عادي', 'system-ui'], ['عريض', 'Lalezar'], ['رقعة', 'Aref Ruqaa'], ['مرح', 'Marhey'], ['كوفي', 'Reem Kufi']];
const ANIMS = [['ثابت', ''], ['نبض', 'a-pulse'], ['قفز', 'a-bounce'], ['وميض', 'a-blink']];
const ALIGNS = ['center', 'right', 'left'];
const CUTS = ['', 'circle(50%)', 'inset(0 round 22%)', 'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)', 'polygon(50% 100%,5% 55%,0 30%,12% 8%,32% 5%,50% 22%,68% 5%,88% 8%,100% 30%,95% 55%)'];
const FRAMES = ['', 'fr-white', 'fr-gold', 'fr-neon', 'fr-polaroid'];
const webUrl = v => typeof v === 'string' && /^https?:\/\/[^\s]+\.[^\s]+$/i.test(v);
function drawLines(svg, lines) {
  svg.replaceChildren(...(lines || []).map(l => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    e.setAttribute('points', l.p.map(([x, y]) => `${num(x, 0)},${num(y, 0) * 16 / 9}`).join(' '));
    e.setAttribute('stroke', INKS.includes(l.c) ? l.c : '#fff');
    return e;
  }));
}
const left = at => {
  const m = Math.max(0, Math.floor((num(at, 0) - Date.now()) / 60000));
  return m ? `${Math.floor(m / 1440)}ي ${Math.floor(m / 60) % 24}س ${m % 60}د` : '🎉';
};
// عنصر فوق القصة. live: أدوات التفاعل أثناء العرض
function itemEl(it, live, k) {
  const e = h('div', { className: 'sitem', dir: 'auto' });
  const say_ = t => h('span', { dir: 'auto', textContent: String(t ?? '') });
  e.style.left = num(it.x, 50) + '%'; e.style.top = num(it.y, 50) + '%';
  e.style.fontSize = num(it.s, 6) + 'cqw';
  e.style.transform = itemCss(it.z);
  if (it.t === 'loc') { e.classList.add('tag'); e.append(say_('📍 ' + it.v)); }
  else if (it.t === 'tag') { e.classList.add('tag'); e.append(say_('#' + it.v)); }
  else if (it.t === 'mention') { e.classList.add('tag'); e.append(say_('@' + it.v)); live?.mention(e, it); }
  else if (it.t === 'link') {
    e.classList.add('tag');
    e.append(live && webUrl(it.v) ? h('a', { href: it.v, target: '_blank', rel: 'noopener noreferrer', textContent: '🔗 ' + it.v.replace(/^https?:\/\//i, '').slice(0, 30), onclick: ev => { ev.stopPropagation(); live.pause(); } }) : say_('🔗 ' + String(it.v).replace(/^https?:\/\//i, '').slice(0, 30)));
  }
  else if (it.t === 'count') { e.classList.add('widget'); e.append(say_(it.v), h('b', { textContent: left(it.at) })); }
  else if (it.t === 'q') { e.classList.add('widget'); e.append(say_(it.v)); live ? live.question(e, k) : e.append(h('small', { textContent: 'اكتب ردك…' })); }
  else if (it.t === 'poll') {
    e.classList.add('widget');
    const opts = h('div', { className: 'opts' }, ...(it.o || []).slice(0, 2).map(o => h('button', { type: 'button', dir: 'auto', textContent: String(o) })));
    e.append(say_(it.v), opts); live?.poll(e, k, opts);
  }
  else if (it.t === 'slider') {
    e.classList.add('widget');
    const r = h('input', { type: 'range', min: 0, max: 100, value: 30, disabled: !live });
    e.append(say_(it.v), r); live?.slider(e, k, r);
  }
  else if (it.t === 'photo') { if (/^(https:|blob:|data:image)/.test(it.src)) e.append(h('img', { src: it.src, alt: '' })); e.classList.add('pic'); if (CUTS[it.cut]) e.firstChild && (e.firstChild.style.clipPath = CUTS[it.cut]); }
  else if (it.t === 'yours') { e.classList.add('widget'); e.append(say_(it.v), h('button', { type: 'button', textContent: '📷 أضف صورتك', onclick: ev => { if (!live) return; ev.stopPropagation(); live.pause(); composeStory(); } })); }
  else {
    e.textContent = String(it.v);
    if (it.box) e.classList.add('box');
    if (it.glow) e.classList.add('glow');
    e.style.color = INKS.includes(it.c) ? it.c : '#fff';
    e.style.fontFamily = `"${(FONTS_ST[it.font] || FONTS_ST[0])[1]}", system-ui`;
    e.style.textAlign = ALIGNS[it.al] || 'center';
    if (ANIMS[it.an]?.[1]) e.classList.add(ANIMS[it.an][1]);
  }
  return e;
}
const zoomCss = ([z, x, y] = [1, 0, 0], mirror) => `translate(${num(x, 0)}%, ${num(y, 0)}%) scale(${num(z, 1)})${mirror ? ' scaleX(-1)' : ''}`;
const itemCss = z => `translate(-50%,-50%) scale(${num(z, 1)})`;
function storyCard(id) {
  const card = h('button', { type: 'button', className: 'stcard' });
  sb.from('stories').select('*,profiles!user_id(username,avatar)').eq('id', id).maybeSingle().then(({ data }) => {
    if (!data) return card.replaceChildren(h('small', { textContent: 'القصة لم تعد متاحة' }));
    const view = stage(data.url, data.video, data.meta || {});
    if (view.media && data.video) { view.media.autoplay = false; view.media.muted = true; view.media.preload = 'metadata'; }
    card.replaceChildren(view.box, ...(data.body ? [h('p', { dir: 'auto', textContent: data.body })] : []), h('small', { textContent: '📖 ' + data.profiles.username }));
    card.onclick = () => viewStories([data]);
  });
  return card;
}
function stage(url, video, meta = {}, live) {
  const box = h('div', { className: 'stage' });
  let media = null;
  if (url) {
    media = video ? h('video', { src: url, autoplay: true, playsInline: true }) : h('img', { src: url, alt: '' });
    box.append(media);
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 177.78');
  svg.setAttribute('preserveAspectRatio', 'none');
  if (meta.ar > .3 && meta.ar < 1) { box.style.aspectRatio = meta.ar; box.style.width = `min(100vw, calc((100dvh - 150px) * ${meta.ar}))`; }
  const layer = h('div', { className: 'layer' }), frame = h('div', {});
  box.append(svg, layer, frame);
  const paint = make => {
    if (media) { media.style.filter = (FILTERS[meta.f] || FILTERS[0])[1]; media.style.transform = zoomCss(meta.zoom, meta.mirror); }
    else box.style.background = STORY_BG[meta.bg] || STORY_BG[0];
    frame.className = 'frame ' + (FRAMES[meta.frame] || '');
    drawLines(svg, meta.lines);
    layer.replaceChildren(...(meta.items || []).map((it, k) => make ? make(it) : itemEl(it, live, k)));
  };
  paint();
  return { box, media, svg, paint };
}

// ===== 1) الاختيار: كاميرا أو معرض =====
const overlay = (...c) => { const o = h('div', { className: 'story studio-story' }, ...c); document.body.append(o); return o; };
const round = (label, text, run) => h('button', { type: 'button', className: 'rb', ariaLabel: label, title: label, textContent: text, onclick: run });
function picker_(accept, done) {
  const i = h('input', { type: 'file', accept, hidden: true, onchange: () => { if (i.files[0]) done(i.files[0]); i.value = ''; } });
  return i;
}
function composeStory() {
  const pickFile = f => {
    if (f.size > 50e6) return say('الملف أكبر من 50 ميغا');
    box.remove(); editStory({ file: f, video: f.type.startsWith('video') });
  };
  // ملفان منفصلان: منتقي أندرويد يعرض نوعاً واحداً فقط
  const photo = picker_('image/*', pickFile), clip = picker_('video/*', pickFile);
  const tile = (mark, label, run) => h('button', { type: 'button', className: 'tile_', onclick: run }, h('span', { textContent: mark }), h('b', { textContent: label }));
  const box = overlay(
    h('div', { className: 'shead' }, round('إغلاق', '✕', () => box.remove()), h('b', { textContent: 'أضف إلى القصة' }), h('span', {})),
    h('div', { className: 'tiles' },
      tile('📷', 'الكاميرا', () => { box.remove(); camera(); }),
      tile('🖼️', 'صورة من المعرض', () => photo.click()),
      tile('🎞️', 'فيديو من المعرض', () => clip.click()),
      tile('Aa', 'كتابة', () => { box.remove(); editStory({}); })),
    photo, clip);
}

// ===== 2) الكاميرا: ضغطة للصورة، ضغط مطوّل للفيديو =====
async function camera(facing = 'user') {
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: true }); }
  catch { say('اسمح للتطبيق باستعمال الكاميرا والميكروفون'); return composeStory(); }
  const mirror = facing === 'user';
  const live = h('video', { autoplay: true, muted: true, playsInline: true });
  live.srcObject = stream;
  if (mirror) live.style.transform = 'scaleX(-1)';
  let rec = null, hold = 0, limit = 0, cancelled = false;
  const close = () => { cancelled = true; clearTimeout(hold); clearTimeout(limit); if (rec?.state === 'recording') rec.stop(); stream.getTracks().forEach(t => t.stop()); box.remove(); };
  const next = o => { close(); editStory(o); };
  const shot = () => {
    if (!live.videoWidth) return;
    const c = h('canvas', { width: live.videoWidth, height: live.videoHeight }), g = c.getContext('2d');
    if (mirror) { g.translate(c.width, 0); g.scale(-1, 1); }
    g.drawImage(live, 0, 0);
    c.toBlob(b => next({ file: new File([b], 'story.jpg', { type: 'image/jpeg' }) }), 'image/jpeg', .9);
  };
  const record = () => {
    const parts = [];
    rec = new MediaRecorder(stream);
    rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = () => {
      if (cancelled) return;
      const type = rec.mimeType.split(';')[0] || 'video/webm';
      next({ file: new File(parts, 'story.' + (type.includes('mp4') ? 'mp4' : 'webm'), { type }), video: true, mirror });
    };
    rec.start(); shutter.classList.add('rec');
    limit = setTimeout(() => rec.stop(), 15000);
  };
  const shutter = h('button', { type: 'button', className: 'shutter', ariaLabel: 'تصوير' });
  shutter.onpointerdown = e => { shutter.setPointerCapture(e.pointerId); hold = setTimeout(() => { hold = 0; record(); }, 350); };
  shutter.onpointerup = () => { if (hold) { clearTimeout(hold); hold = 0; shot(); } else if (rec?.state === 'recording') rec.stop(); };
  shutter.onpointercancel = () => { clearTimeout(hold); hold = 0; if (rec?.state === 'recording') rec.stop(); };
  shutter.oncontextmenu = e => e.preventDefault();
  const box = overlay(
    h('div', { className: 'stage' }, live),
    h('div', { className: 'camtop' }, round('إغلاق', '✕', () => { close(); composeStory(); }), round('قلب الكاميرا', '🔄', () => { close(); camera(mirror ? 'environment' : 'user'); })),
    h('div', { className: 'cambar' }, shutter, h('small', { textContent: 'اضغط للصورة، واستمر بالضغط للفيديو' })));
}

// ===== 3) التعديل =====
const TRACKS = [{"n": "هدوء", "c": "هادئة", "src": "music1.mp3"}, {"n": "وثائقي هادئ", "c": "هادئة", "src": "music2.mp3"}, {"n": "رياضة وحماس", "c": "حماسية", "src": "music3.mp3"}, {"n": "راب الشارع", "c": "حماسية", "src": "music4.mp3"}, {"n": "راب السيارة", "c": "حماسية", "src": "music5.mp3"}, {"n": "فونك", "c": "حماسية", "src": "music6.mp3"}, {"n": "تيك توك 1", "c": "ترند", "src": "music7.mp3"}, {"n": "تيك توك 2", "c": "ترند", "src": "music8.mp3"}, {"n": "عربي", "c": "عربية", "src": "music9.mp3"}, {"n": "رمضان كريم", "c": "رمضان", "src": "music10.mp3"}, {"n": "رمضان 2", "c": "رمضان", "src": "music11.mp3"}];
const ICONS = { add: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>', send: '<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.800z"/>' };
function iconBtn(label, icon, run) {
  const b = h('button', { type: 'button', className: 'icbtn ' + icon, ariaLabel: label, title: label, onclick: run });
  b.innerHTML = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[icon]}</svg>`;
  return b;
}
function editStory({ file = null, video = false, mirror = false }) {
  const meta = { items: [], lines: [], f: 0, bg: 0, frame: 0, mirror, zoom: [1, 0, 0] };
  const url = file && URL.createObjectURL(file);
  const s = stage(url, video, meta);
  if (video) s.media.loop = true;
  let drawing = false, ink = INKS[0], music = null;
  const photos = new Map(); // ملصقات الصور قبل رفعها
  const audio = h('audio', { loop: true });
  const tray = h('div', { className: 'tray' });
  const trash = h('div', { className: 'trash', textContent: '🗑️', hidden: true });
  const at = e => { const r = s.box.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000) / 10, Math.round((e.clientY - r.top) / r.height * 1000) / 10]; };

  // تراجع وإعادة
  const past = [], future = [];
  const snap = () => JSON.stringify(meta);
  const marks = () => { undo.disabled = !past.length; redo.disabled = !future.length; };
  const remember = (before = snap()) => { past.push(before); if (past.length > 50) past.shift(); future.length = 0; marks(); };
  const restore = (from, to) => { if (!from.length) return; to.push(snap()); Object.assign(meta, JSON.parse(from.pop())); render(); marks(); };
  const undo = round('تراجع', '↶', () => restore(past, future));
  const redo = round('إعادة', '↷', () => restore(future, past));

  // تحريك العنصر، الضغط على النص يعدّله، وسحبه إلى السلة يحذفه
  const make = it => {
    const e = itemEl(it);
    e.onpointerdown = ev => {
      if (drawing) return;
      ev.stopPropagation(); e.setPointerCapture(ev.pointerId);
      const before = snap(), [sx, sy] = at(ev), ox = it.x, oy = it.y;
      let moved = false;
      e.onpointermove = m => {
        const [x, y] = at(m);
        if (!moved && Math.hypot(x - sx, y - sy) < 2) return;
        moved = true; trash.hidden = false;
        it.x = ox + x - sx; it.y = oy + y - sy;
        e.style.left = it.x + '%'; e.style.top = it.y + '%';
        e.style.opacity = it.y > 85 ? .3 : 1; trash.classList.toggle('over', it.y > 85);
      };
      e.onpointerup = e.onpointercancel = up_ => {
        e.onpointermove = null; trash.hidden = true;
        if (!moved) { if (!it.t && up_.type === 'pointerup') write(it);
          else if (it.t === 'photo' && up_.type === 'pointerup') { remember(before); it.cut = ((it.cut || 0) + 1) % CUTS.length; render(); }
          return; }
        remember(before);
        if (it.y > 85) { meta.items.splice(meta.items.indexOf(it), 1); render(); }
      };
    };
    return e;
  };
  const render = () => s.paint(make);
  const add = it => { if (meta.items.length >= 30) return say('وصلت للحد الأقصى من العناصر'); remember(); meta.items.push({ x: 50, y: 45, s: 6, ...it }); render(); };
  const set = (key, v) => { if (meta[key] === v) return; remember(); meta[key] = v; render(); };

  s.box.onpointerdown = ev => {
    if (!drawing || meta.lines.length >= 100) return;
    s.box.setPointerCapture(ev.pointerId);
    remember();
    const line = { c: ink, p: [at(ev)] };
    meta.lines.push(line);
    s.box.onpointermove = m => { if (line.p.length < 300) { line.p.push(at(m)); drawLines(s.svg, meta.lines); } };
    s.box.onpointerup = () => { s.box.onpointermove = null; };
  };

  // إصبعان: على عنصر يغيّران حجمه، وعلى الخلفية يكبّران الصورة ويحركانها
  const fingers = new Map();
  let pinch = null, first = null;
  const gap = () => { const [a, b] = [...fingers.values()]; return { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 }; };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  s.box.addEventListener('pointerdown', ev => {
    fingers.set(ev.pointerId, [ev.clientX, ev.clientY]);
    if (fingers.size === 1) { first = ev.target.closest('.sitem'); return; }
    ev.stopPropagation();
    if (pinch || fingers.size !== 2) return;
    if (drawing) { s.box.onpointermove = null; meta.lines.pop(); past.pop(); drawLines(s.svg, meta.lines); }
    for (const e of s.box.querySelectorAll('.sitem')) e.onpointermove = e.onpointerup = e.onpointercancel = null;
    trash.hidden = true;
    const el = first?.isConnected ? first : null, it = el && meta.items[[...el.parentNode.children].indexOf(el)];
    pinch = { before: snap(), start: gap(), el, it, z: it?.z || 1, m: meta.zoom || [1, 0, 0] };
  }, true);
  s.box.addEventListener('pointermove', ev => {
    if (!fingers.has(ev.pointerId)) return;
    fingers.set(ev.pointerId, [ev.clientX, ev.clientY]);
    if (!pinch) return;
    ev.stopPropagation();
    if (fingers.size < 2) return;
    const now = gap(), by = now.d / pinch.start.d, r = s.box.getBoundingClientRect();
    if (pinch.it) { pinch.it.z = clamp(pinch.z * by, .4, 6); pinch.el.style.transform = itemCss(pinch.it.z); }
    else if (s.media) {
      const [z, x, y] = pinch.m;
      meta.zoom = [clamp(z * by, .3, 5), x + (now.x - pinch.start.x) / r.width * 100, y + (now.y - pinch.start.y) / r.height * 100];
      s.media.style.transform = zoomCss(meta.zoom, meta.mirror);
    }
  }, true);
  const lift = ev => {
    fingers.delete(ev.pointerId);
    if (!pinch) return;
    ev.stopPropagation();
    if (!fingers.size) { if (snap() !== pinch.before) remember(pinch.before); pinch = null; render(); }
  };
  s.box.addEventListener('pointerup', lift, true);
  s.box.addEventListener('pointercancel', lift, true);

  const colors = pick => h('div', { className: 'colors' }, ...INKS.map(c => { const b = h('button', { type: 'button', ariaLabel: c, onclick: () => pick(c) }); b.style.background = c; return b; }));
  const picks = (list, run) => h('div', { className: 'picks' }, ...list.map((name, i) => h('button', { type: 'button', className: 'pick', textContent: name, onclick: () => run(i, name) })));
  const closeTray = () => { drawing = false; s.box.classList.remove('drawing'); tray.dataset.mode = ''; tray.replaceChildren(); };
  const mode = (name, ...c) => {
    if (tray.dataset.mode === name) return closeTray();
    closeTray(); tray.dataset.mode = name;
    drawing = name === 'draw'; s.box.classList.toggle('drawing', drawing);
    tray.replaceChildren(...c, btn('تم', closeTray));
  };
  const panel_ = (...c) => {
    const sheet = h('div', { className: 'writer', onclick: e => { if (e.target === sheet) sheet.remove(); } }, ...c);
    box.append(sheet); return sheet;
  };

  // محرر النص
  function write(old) {
    const it = { v: '', s: 8, c: INKS[0], font: 0, al: 0, an: 0, box: false, glow: false, ...old };
    const input = h('textarea', { placeholder: 'اكتب…', maxLength: 150, rows: 3, dir: 'auto', value: it.v });
    const look = () => {
      input.style.color = it.c; input.style.fontFamily = `"${FONTS_ST[it.font][1]}", system-ui`;
      input.style.textAlign = ALIGNS[it.al]; input.style.fontSize = it.s + 'cqw';
      input.className = [it.box && 'box', it.glow && 'glow', ANIMS[it.an][1]].filter(Boolean).join(' ');
    };
    const size = h('input', { type: 'range', className: 'vsize', min: 4, max: 18, value: it.s, ariaLabel: 'حجم الخط', oninput: () => { it.s = Number(size.value); look(); } });
    const opts = h('div', { className: 'picks' });
    const show_ = (list, key) => () => opts.replaceChildren(...list.map((n, i) => h('button', { type: 'button', className: it[key] === i ? 'pick on' : 'pick', textContent: n, onclick: () => { it[key] = i; look(); show_(list, key)(); } })));
    const bar = h('div', { className: 'textbar' },
      round('الخط', 'Aa', show_(FONTS_ST.map(f => f[0]), 'font')),
      round('اللون', '🎨', () => opts.replaceChildren(colors(c => { it.c = c; look(); }))),
      round('الحركة', '//A', show_(ANIMS.map(a => a[0]), 'an')),
      round('توهج', '✺', () => { it.glow = !it.glow; look(); }),
      round('المحاذاة', '≡', () => { it.al = (it.al + 1) % ALIGNS.length; look(); }),
      round('خلفية للنص', '▣', () => { it.box = !it.box; look(); }));
    const done = btn('✓ تم', () => {
      const v = input.value.trim();
      if (old) { remember(); if (v) Object.assign(old, it, { v }); else meta.items.splice(meta.items.indexOf(old), 1); render(); }
      else if (v) add({ ...it, v });
      sheet.remove();
    });
    const extra = h('div', { className: 'textbar' },
      btn('@ إشارة', () => { sheet.remove(); mention(); }),
      btn('📍 مكان', () => { sheet.remove(); ask('loc', 'المكان', 40); }),
      old && btn('🗑️ حذف', () => { remember(); meta.items.splice(meta.items.indexOf(old), 1); render(); sheet.remove(); }));
    const sheet = panel_(h('div', { className: 'shead' }, round('إلغاء', '✕', () => sheet.remove()), done), size, input, opts, bar, extra);
    look(); show_(FONTS_ST.map(f => f[0]), 'font')(); input.focus();
  }

  // نافذة إدخال لملصق
  function form(title, fields, done) {
    const inputs = fields.map(f => h('input', { dir: 'auto', ...f }));
    const sheet = panel_(h('form', { className: 'sform', onsubmit: e => {
      e.preventDefault();
      const v = inputs.map(i => i.value.trim());
      if (done(v) !== false) sheet.remove();
    } }, h('b', { textContent: title }), ...inputs, h('button', { textContent: 'إضافة' }), btn('إلغاء', () => sheet.remove())));
    inputs[0].focus();
  }
  const ask = (t, title, max) => form(title, [{ placeholder: title, maxLength: max, required: true }], ([v]) => add({ t, v: t === 'tag' ? v.replace(/^#+|\s+/g, '') : v }));
  async function mention() {
    const ids = ((await sb.from('follows').select('following_id').eq('follower_id', me.id)).data || []).map(x => x.following_id);
    const list = ids.length ? (await sb.from('profiles').select().in('id', ids)).data || [] : [];
    if (!list.length) return say('تابع أحداً أولاً لتشير إليه');
    const sheet = panel_(h('div', { className: 'sform' }, h('b', { textContent: 'إشارة إلى' }),
      ...list.map(u => { const r = row(u); r.onclick = () => { add({ t: 'mention', v: u.username, id: u.id }); sheet.remove(); }; return r; }), btn('إلغاء', () => sheet.remove())));
  }

  const songs = picker_('audio/*', f => {
    if (f.size > 10e6) return say('الأغنية أكبر من 10 ميغا');
    music = f; play(srcOf(f)); say('🎵 ' + f.name);
  });
  // مكتبة الموسيقى: استماع ثم اختيار
  const play = src => { audio.src = src; audio.play().catch(() => {}); };
  const srcOf = m => m.src || (m.url ||= URL.createObjectURL(m));
  function musicTray() {
    closeTray();
    let cat = 'الكل';
    const done = () => { if (music) play(srcOf(music)); else { audio.pause(); audio.removeAttribute('src'); } sheet.remove(); };
    const find = h('input', { type: 'search', placeholder: 'ابحث عن موسيقى', oninput: () => draw() });
    const cats = h('div', { className: 'mcats' }), list = h('div', { className: 'mlist' });
    const draw = () => {
      cats.replaceChildren(...['الكل', ...new Set(TRACKS.map(t => t.c))].map(c => { const x = btn(c, () => { cat = c; draw(); }); x.className = c === cat ? 'on' : ''; return x; }));
      list.replaceChildren(...TRACKS.filter(t => (cat === 'الكل' || t.c === cat) && L(t.n).toLowerCase().includes(find.value.trim().toLowerCase())).map(t => {
        const name = btn((music?.src === t.src ? '✓ ' : '▶ ') + L(t.n), () => play(t.src));
        return h('div', {}, name, btn('اختيار', () => { music = { name: t.n, src: t.src }; done(); }));
      }));
    };
    const sheet = panel_(h('div', { className: 'bottom_' }, find, cats, list,
      h('div', { className: 'mcats' }, btn('📁 من هاتفي', () => { done(); songs.click(); }), music && btn('إزالة الموسيقى', () => { music = null; done(); }), btn('إغلاق', done))));
    sheet.onclick = e => { if (e.target === sheet) done(); };
    draw();
  }
  const pictures = picker_('image/*', f => {
    if (f.size > 10e6) return say('الصورة أكبر من 10 ميغا');
    const src = URL.createObjectURL(f); photos.set(src, f); add({ t: 'photo', src, s: 8 });
  });

  // لوحة الملصقات مع البحث
  function stickers() {
    closeTray();
    const items = [
      ['📍 مكان', () => ask('loc', 'المكان', 40)], ['@ إشارة', mention], ['🎵 موسيقى', musicTray],
      ['🖼️ صورة', () => pictures.click()], ['🔲 إطار', () => mode('frames', picks(['بدون', 'أبيض', 'ذهبي', 'نيون', 'بولارويد'], i => set('frame', i)))],
      ['❓ أسئلة', () => form('سؤال لمتابعيك', [{ placeholder: 'اسألني أي شيء', maxLength: 80, required: true }], ([v]) => add({ t: 'q', v }))],
      ['📊 تصويت', () => form('تصويت', [{ placeholder: 'السؤال', maxLength: 80 }, { placeholder: 'الخيار الأول', maxLength: 20, value: L('نعم'), required: true }, { placeholder: 'الخيار الثاني', maxLength: 20, value: L('لا'), required: true }], ([v, a, b]) => add({ t: 'poll', v, o: [a, b] }))],
      ['😍 شريط تفاعل', () => form('شريط تفاعل', [{ placeholder: 'السؤال', maxLength: 60 }, { placeholder: 'الإيموجي', maxLength: 4, value: '😍' }], ([v, em]) => add({ t: 'slider', v: `${v} ${em}`.trim() }))],
      ['🔗 رابط', () => form('رابط', [{ placeholder: 'https://', type: 'url', dir: 'ltr', maxLength: 200, required: true }], ([v]) => { if (!webUrl(v)) { say('ضع رابطاً يبدأ بـ https://'); return false; } add({ t: 'link', v }); })],
      ['✂️ قصاصة', () => { say('بعد إضافة الصورة اضغط عليها لتغيير شكل القص'); pictures.click(); }],
      ['🧑 أفاتار', () => me.avatar ? add({ t: 'photo', src: me.avatar, s: 8, cut: 1 }) : say('ضع صورة لملفك أولاً')],
      ['📷 أضف لك', () => form('أضف لك', [{ placeholder: 'مثال: صورة من مدينتك', maxLength: 60, required: true }], ([v]) => add({ t: 'yours', v }))],
      ['# وسم', () => ask('tag', 'وسم', 30)],
      ['⏳ عد تنازلي', () => form('عد تنازلي', [{ placeholder: 'اسم الحدث', maxLength: 40, required: true }, { type: 'datetime-local', required: true }], ([v, when]) => { const t = new Date(when).getTime(); if (!(t > Date.now())) { say('اختر وقتاً في المستقبل'); return false; } add({ t: 'count', v, at: t }); })]
    ];
    const list = h('div', { className: 'chipsheet' });
    const find = h('input', { type: 'search', placeholder: 'بحث' });
    const draw = () => {
      const t = find.value.trim();
      list.replaceChildren(...items.filter(([n]) => L(n).toLowerCase().includes(t.toLowerCase())).map(([n, run]) => btn(n, () => { sheet.remove(); run(); })),
        ...(t ? [] : STICKERS.map(v => { const b = btn(v, () => { sheet.remove(); add({ v, s: 18 }); }); b.className = 'emo'; return b; })));
    };
    find.oninput = draw; draw();
    const sheet = panel_(h('div', { className: 'bottom_' }, find, list));
  }

  const tool = (label, mark, run) => h('button', { type: 'button', className: 'tool', onclick: run }, h('span', { textContent: label }), h('i', { textContent: mark }));
  const tools = h('div', { className: 'tools' },
    tool('نص', 'Aa', () => { closeTray(); write(); }),
    tool('ملصقات', '😊', stickers),
    tool('موسيقى', '🎵', musicTray),
    file ? tool('تأثيرات', '✨', () => mode('filters', picks(FILTERS.map(f => f[0]), i => set('f', i))))
      : tool('الخلفية', '🎨', () => set('bg', (meta.bg + 1) % STORY_BG.length)),
    tool('إشارة', '@', () => { closeTray(); mention(); }),
    tool('رسم', '✏️', () => mode('draw', colors(c => ink = c))),
    tool('حفظ', '⬇️', () => saveStory({ file, video, box: s.box, meta })));
  const fold = round('طي الأدوات', '⌃', () => { fold.textContent = tools.classList.toggle('folded') ? '⌄' : '⌃'; });

  const close = () => { audio.pause(); box.remove(); if (url) URL.revokeObjectURL(url); };
  const back = () => {
    if ((past.length || music) && !confirm(L('تجاهل التعديلات؟'))) return;
    close(); composeStory();
  };
  const send = iconBtn('نشر', 'send', async () => {
    if (!file && !music && !meta.items.length && !meta.lines.length) return say('أضف صورة أو اكتب شيئاً');
    send.disabled = true;
    try {
      const out = JSON.parse(snap());
      out.ar = Math.round(s.box.clientWidth / s.box.clientHeight * 1000) / 1000;
      for (const it of out.items) if (it.t === 'photo' && photos.has(it.src)) { const p = await up(photos.get(it.src)); it.src = p.url; it.path = p.path; }
      const m = file ? await up(file) : {};
      if (music?.src) out.music = music.src;
      else if (music) { const a = await up(music); out.music = a.url; out.musicPath = a.path; }
      ok(await sb.from('stories').insert({ ...m, video, body: null, meta: out }));
      close(); await feed(); say('تمت إضافة القصة');
    } finally { send.disabled = false; }
  });
  const box = overlay(s.box,
    h('div', { className: 'camtop edit' }, h('div', { className: 'undos' }, round('رجوع', '←', back), undo, redo), h('div', { className: 'side' }, tools, fold)),
    trash, tray, h('div', { className: 'editbar' }, send), songs, pictures, audio);
  box.classList.add('editing');
  render(); marks();
}

// حفظ القصة على الهاتف كما تظهر
async function saveStory({ file, video, box, meta }) {
  if (window.Android) return say('الحفظ غير متاح داخل التطبيق حالياً');
  const give = (blob, name) => {
    const a = h('a', { href: URL.createObjectURL(blob), download: name });
    document.body.append(a); a.click(); a.remove(); say('تم الحفظ');
  };
  if (video) return give(file, file.name);
  await document.fonts.ready;
  const r = box.getBoundingClientRect(), k = 1080 / r.width;
  const c = h('canvas', { width: 1080, height: Math.round(r.height * k) }), g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
  const rect = el => { const b = el.getBoundingClientRect(); return [(b.left - r.left) * k, (b.top - r.top) * k, b.width * k, b.height * k]; };
  const img = box.querySelector(':scope>img');
  if (img) {
    const [x, y, w, ht] = rect(img), z = Math.min(w / img.naturalWidth, ht / img.naturalHeight);
    const dw = img.naturalWidth * z, dh = img.naturalHeight * z;
    g.filter = getComputedStyle(img).filter; g.drawImage(img, x + (w - dw) / 2, y + (ht - dh) / 2, dw, dh); g.filter = 'none';
  } else {
    const stops = (STORY_BG[meta.bg] || STORY_BG[0]).match(/#[0-9a-f]+/gi), gr = g.createLinearGradient(0, 0, c.width, c.height);
    stops.forEach((col, i) => gr.addColorStop(i / (stops.length - 1), col)); g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height);
  }
  g.lineWidth = c.width / 100; g.lineCap = g.lineJoin = 'round';
  for (const l of meta.lines) { g.strokeStyle = l.c; g.beginPath(); l.p.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x * c.width / 100, y * c.height / 100)); g.stroke(); }
  for (const el of box.querySelectorAll('.layer>.sitem')) {
    const [x, y, w, ht] = rect(el), pic = el.querySelector('img'), st = getComputedStyle(el);
    if (pic) {
      const safe = new Image(); safe.crossOrigin = 'anonymous'; safe.src = pic.src;
      try { await safe.decode(); g.drawImage(safe, x, y, w, ht); } catch { }
      continue;
    }
    const size = parseFloat(st.fontSize) * k * (new DOMMatrix(st.transform).a || 1), lines = el.innerText.split('\n').filter(Boolean);
    g.font = `${st.fontWeight} ${size}px ${st.fontFamily}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
    if (st.backgroundColor !== 'rgba(0, 0, 0, 0)') { g.fillStyle = st.backgroundColor; g.beginPath(); g.roundRect(x, y, w, ht, size / 3); g.fill(); }
    g.fillStyle = st.color; lines.forEach((t, i) => g.fillText(t, x + w / 2, y + ht / 2 + (i - (lines.length - 1) / 2) * size * 1.3, w));
  }
  c.toBlob(b => b ? give(b, 'lovia-story.jpg') : say('تعذر الحفظ'), 'image/jpeg', .92);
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
    return h('div', {}, h('span', { textContent: label }), h('b', { dir: 'ltr', textContent: (sign && now > 0 ? '+' : '') + nf(now) }), h('small', { textContent: change + L('7 أيام') }));
  };
  show(h('div', { className: 'page' }, topBar('استوديو Lovia', () => profile()),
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
    h('div', { className: 'chips' }, ...[7, 28, 60, 365].map(d => { const b = btn(`${d} ${L('يوم')}`, () => postStats(p, d)); b.className = d === days ? 'chip on' : 'chip'; return b; })),
    h('div', { className: 'kpis' }, box('مشاهدات المنشور', s.views), box('زيارات الملف', s.visits), box('الإعجابات', s.likes), box('التعليقات', s.comments), box('المشاركات', s.shares)),
    h('div', { className: 'card src' }, h('h2', { textContent: 'مصادر الزيارات' }), ...rows.map(([label, n]) => {
      const bar = h('i'); bar.style.width = n + '%'; bar.style.background = '#2f8cff';
      return h('div', {}, h('div', { className: 'srow' }, h('span', { textContent: label }), h('span', { textContent: n + '%' })), h('div', { className: 'lovebar' }, bar));
    })),
    h('small', { textContent: 'الأرقام تُحسب من يوم تشغيل الستوديو' })));
}

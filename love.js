// مؤشر الاهتمام بين الحبيبين / الزوجين
const ROMANTIC = ['love', 'spouse'];
const romantic = id => ROMANTIC.includes(prefs(id).rel);

async function syncRel(id) {
  const rel = prefs(id).rel;
  const r = ROMANTIC.includes(rel)
    ? await sb.from('chat_rel').upsert({ user_id: me.id, other_id: id, rel })
    : await sb.from('chat_rel').delete().match({ user_id: me.id, other_id: id });
  if (r.error) console.warn(r.error.message);
}

function loveButton(u) {
  const b = h('button', { type: 'button', className: 'ib lovebtn', ariaLabel: 'مؤشر الاهتمام', title: 'مؤشر الاهتمام', textContent: '💞', hidden: !romantic(u.id), onclick: () => loveSheet(u) });
  b.dataset.love = u.id;
  return b;
}

// نصيبي من كل خاصية (بين 0 و 1)، ثم معدل موزون
function loveScore(a, b) {
  const share = (x, y) => x + y > 0 ? x / (x + y) : .5;
  const speed = a.reply == null || b.reply == null ? .5 : share(b.reply + 1, a.reply + 1);
  return Math.round(100 * (.3 * share(a.starts, b.starts) + .3 * speed + .25 * share(a.msgs, b.msgs) + .15 * share(a.len, b.len)));
}
const duration = s => s == null ? '—' : s < 60 ? `${s} ${L('ثا')}` : s < 3600 ? `${Math.round(s / 60)} ${L('د')}` : `${(s / 3600).toFixed(1)} ${L('س')}`;

async function loveSheet(u) {
  const box = h('form', { className: 'support', onsubmit: e => e.preventDefault() });
  const sheet = h('div', { className: 'sheet', onclick: e => { if (e.target === sheet) sheet.remove(); } }, box);
  const close = Object.assign(btn('إغلاق', () => sheet.remove()), { className: 'tier' });
  const title = h('b', { textContent: '💞 مؤشر الاهتمام' });
  box.append(title, h('p', { textContent: '…' }), close);
  document.body.append(sheet);
  await syncRel(u.id);
  const { data, error } = await sb.rpc('love_stats', { other: u.id });
  if (error) return box.replaceChildren(title, h('p', { textContent: 'تعذر تحميل الإحصائيات' }), close);
  if (!data.ready) return box.replaceChildren(title, h('p', { className: 'lovenote', textContent: 'تظهر الإحصائيات عندما يصنّفك الطرف الآخر أيضاً «حبيبي» أو «زوجي».' }), close);
  const a = data.me, b = data.other;
  const line = (label, x, y) => h('div', { className: 'loverow' }, h('b', { textContent: x }), h('span', { textContent: label }), h('b', { textContent: y }));
  const head = line('', 'أنت', u.username); head.classList.add('lovehead');
  const parts = [title, head,
    line('💬 الرسائل', a.msgs, b.msgs),
    line('✍️ متوسط طول الرسالة', a.len, b.len),
    line('👋 بدأ الحوار', a.starts, b.starts),
    line('⚡ سرعة الرد', duration(a.reply), duration(b.reply)),
    line('🗑️ المحذوفة', a.deleted, b.deleted)];
  if (a.msgs + b.msgs < 20) parts.push(h('p', { className: 'lovenote', textContent: 'تظهر النسبة بعد 20 رسالة على الأقل.' }));
  else {
    const mine = loveScore(a, b), fill = h('i'); fill.style.width = mine + '%';
    parts.push(line('نسبة الاهتمام', mine + '%', 100 - mine + '%'), h('div', { className: 'lovebar' }, fill));
  }
  parts.push(h('small', { textContent: 'للتسلية فقط، الحب لا يُقاس بالأرقام ❤️' }), close);
  box.replaceChildren(...parts);
}

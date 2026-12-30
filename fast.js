// ===== فتح فوري: تظهر آخر نسخة من الصفحة حالاً ثم تتحدث في الخلفية =====
(() => {
  const kept = new Map(), waiting = new Set();
  const draw = view.replaceChildren.bind(view);
  let openId = null;

  view.replaceChildren = (...c) => {
    const next = c[0];
    for (const w of waiting) {
      // تحديث متأخر لصفحة غادرها المستخدم: نتجاهله
      if (next !== w.node && next?.matches?.(w.page) && !view.firstElementChild?.matches(w.page)) {
        if (view.firstElementChild?.matches('.chat')) { chat = openId; nav.hidden = true; }
        return;
      }
    }
    if (next?.matches?.('.chat')) openId = chat;
    draw(...c);
  };

  const instant = (load, page, when = () => true) => async (...args) => {
    if (!when(args)) return load(...args);
    const old = kept.get(page);
    const wait = old && { page, node: old.nodes[0] };
    if (old) {
      show(...old.nodes);
      view.scrollTop = old.top;
      waiting.add(wait);
    }
    try {
      await load(...args);
      if (view.firstElementChild?.matches(page)) {
        if (old) view.scrollTop = old.top;
        kept.set(page, { nodes: [...view.childNodes], top: 0 });
      }
    } finally { waiting.delete(wait); }
  };

  // نحفظ مكان التمرير لكل صفحة
  view.addEventListener('scroll', () => {
    const first = view.firstElementChild;
    for (const [page, saved] of kept) if (first?.matches(page)) saved.top = view.scrollTop;
  }, { passive: true });

  feed = instant(feed, '.threads');
  chats = instant(chats, '.page:has(> .brandbar)');
  profile = instant(profile, '.profile', a => !a[0] || a[0].id === me?.id);
  addEventListener('turbo-fresh', () => { if (view.firstElementChild?.matches('.threads') && view.scrollTop < 100) feed(); });
  // عند الخروج من الحساب نمسح المحفوظ
  sb.auth.onAuthStateChange(event => { if (event === 'SIGNED_OUT') kept.clear(); });
})();

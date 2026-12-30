// ارسم وخمّن
(() => {
  const WORDS = [['شمس','soleil','sun','sol'],['بيت','maison','house','casa'],['سمكة','poisson','fish','pez'],['شجرة','arbre','tree','árbol'],['سيارة','voiture','car','coche'],['قلب','coeur','heart','corazón'],['دراجة','vélo','bicycle','bicicleta'],['مظلة','parapluie','umbrella','paraguas'],['طائرة','avion','plane','avión']];
  for (const [ar, fr, en, es] of [...WORDS, ['ارسم وخمّن','Dessine et devine','Draw and guess','Dibuja y adivina'], ['سهل','Facile','Easy','Fácil'], ['متوسط','Moyen','Medium','Medio'], ['صعب','Difficile','Hard','Difícil'], ['ثانية','s','s','s'], ['محاولات','essais','tries','intentos'], ['ابدأ','Commencer','Start','Empezar'], ['انتهيت','Terminé','Done','Listo'], ['ارسم','Dessinez','Draw','Dibuja'], ['خمّن','Deviner','Guess','Adivinar'], ['اكتب تخمينك…','Votre réponse…','Your guess…','Tu respuesta…'], ['خطأ، حاول','Faux, réessayez','Wrong, try again','Mal, intenta otra vez'], ['بانتظار التخمين','En attente de la réponse','Waiting for the guess','Esperando respuesta'], ['ما خمّنها','Pas trouvé','Not guessed','No acertado'], ['انتهت اللعبة','Partie terminée','Game over','Partida terminada'], ['الفائز','Gagnant','Winner','Ganador'], ['أنت','Vous','You','Tú'], ['انسحب','Abandonner','Resign','Rendirse']]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }
  document.head.append(h('style', { textContent: `.dr{padding:8px 14px 40px;display:grid;grid-template-columns:minmax(0,1fr);gap:10px;justify-items:center;text-align:center}.dr [hidden]{display:none!important}
.dr .pad{position:relative;width:100%;max-width:380px;overflow:hidden;border-radius:24px}.dr canvas{display:block;width:100%;background:#fff;touch-action:none}.dr .pen{position:absolute;font-size:52px;pointer-events:none;transform:translate(-8px,-58px)}
.chips{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.chips button{min-height:0;width:auto;margin:0;padding:7px 14px;border-radius:99px;border:1px solid #8885;background:#8881;color:inherit}.chips button.on,.chips button.go{background:#e6c065;color:#122019;font-weight:700}
.chips .c{width:30px;height:30px;padding:0}.chips .c.on{outline:3px solid #e6c065}.dr .pls{width:100%;display:flex;justify-content:space-between;align-items:center}.dr .pls span{display:flex;gap:8px;align-items:center}.dr .pls .av{width:52px;height:52px}.dr .pls b.n{padding:4px 12px;border-radius:99px;border:1.5px solid #27a35a;background:#27a35a26}` }));
  const btn = (textContent, onclick, className = '') => h('button', { type: 'button', textContent, onclick, className });
  const rpc = async (name, args) => { const r = await sb.rpc(name, args); if (r.error) throw r.error; return r.data; };
  const fail = () => say('تعذر بدء اللعبة');
  const COLS = 'id,drawer,guesser,level,secs,tries,used,strokes,done,winner,created_at';
  const get = async id => (await sb.from('draws').select(COLS).eq('id', id).single()).data;
  const pair = async u => (await sb.from('draws').select(COLS).or(`and(drawer.eq.${me.id},guesser.eq.${u.id}),and(drawer.eq.${u.id},guesser.eq.${me.id})`)).data || [];
  const word = async id => { const w = await rpc('draw_word', { game: id }); return w == null ? '' : L(WORDS[w][0]); };
  const paint = (x, s) => { x.lineCap = x.lineJoin = 'round'; x.strokeStyle = s.c; x.lineWidth = s.c === '#ffffff' ? 36 : 8; x.beginPath(); x.moveTo(s.p[0], s.p[1]); for (let i = 0; i < s.p.length; i += 2) x.lineTo(s.p[i], s.p[i + 1]); x.stroke(); };

  function setup(u) {
    const opt = { lvl: 0, secs: 60, tries: 3 }, box = h('div', { className: 'row2' });
    box.style.flexDirection = 'column';
    const row = (key, list) => { const r = h('div', { className: 'chips' }, ...list.map(([v, t]) => btn(t, e => { opt[key] = v; [...r.children].forEach(c => c.classList.toggle('on', c === e.currentTarget)); }, opt[key] === v ? 'on' : ''))); return r; };
    const go = btn('ابدأ', async () => { go.disabled = true; try { const r = await rpc('draw_new', { friend: u.id, lvl: opt.lvl, secs: opt.secs, tries: opt.tries }); await open(u, r.id); } catch { go.disabled = false; fail(); } }, 'go');
    box.append(row('lvl', [[0, 'سهل'], [1, 'متوسط'], [2, 'صعب']]), row('secs', [30, 60, 90].map(v => [v, `${v} ${L('ثانية')}`])), row('tries', [1, 3, 5].map(v => [v, `${v} ${L('محاولات')}`])), h('div', { className: 'chips' }, go));
    return box;
  }

  async function open(u, id) {
    stopRecording(false); leaveTyping(); chat = null; nav.hidden = true;
    const g = await get(id), drawer = g.drawer === me.id;
    const status = h('b'), cv = h('canvas', { width: 600, height: 600 }), x = cv.getContext('2d'), pen = h('span', { className: 'pen', textContent: '✏️' });
    const body = h('div', { className: 'dr' }), tools = h('div', { className: 'chips' }), foot = h('div', { className: 'chips' });
    const score = [h('b', { className: 'n', textContent: '0' }), h('b', { className: 'n', textContent: '0' })];
    body.append(h('div', { className: 'pls' }, h('span', {}, pic(me.avatar), score[0]), status, h('span', {}, score[1], pic(u.avatar))), h('div', { className: 'pad' }, cv, pen), tools, foot);
    show(h('div', {}, topBar('ارسم وخمّن', () => openChat(u)), body));
    const strokes = g.strokes || []; strokes.forEach(s => paint(x, s));
    let timer, over = false;
    const tick = fn => { clearInterval(timer); timer = setInterval(() => { if (!body.isConnected) return clearInterval(timer); fn(); }, 1000); };
    pair(u).then(rows => { const day = rows.filter(r => r.done && Date.now() - Date.parse(r.created_at) < 3600000); score[0].textContent = day.filter(r => r.winner === me.id).length; score[1].textContent = day.filter(r => r.winner === u.id).length; });
    const result = async () => {
      over = true; clearInterval(timer); const n = await get(id); tools.replaceChildren(); foot.replaceChildren(); pen.hidden = true;
      status.textContent = `${await word(id)} · ${n.winner ? L('الفائز') + ': ' + (n.winner === me.id ? L('أنت') : u.username) : L('ما خمّنها')}`;
    };
    if (g.done) return result();
    if (drawer && !g.strokes) {
      let color = '#111111', now = null, left = g.secs;
      const label = await word(id);
      const send = async () => {
        clearInterval(timer);
        try {
          await rpc('draw_send', { game: id, s: strokes });
          await sb.from('messages').insert({ receiver: u.id, body: `🎨 ارسم وخمّن #${id}` });
          open(u, id);
        } catch { fail(); }
      };
      const at = e => { const r = cv.getBoundingClientRect(), k = 600 / r.width; return [(e.clientX - r.left - 30) * k, (e.clientY - r.top + 30) * k].map(v => Math.round(Math.max(0, Math.min(600, v)))); };
      const move = p => { const k = cv.clientWidth / 600; pen.style.left = p[0] * k + 'px'; pen.style.top = p[1] * k + 'px'; };
      cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); const p = at(e); now = { c: color, p: [...p] }; strokes.push(now); move(p); paint(x, now); };
      cv.onpointermove = e => { if (!now) return; const p = at(e); now.p.push(...p); move(p); paint(x, now); };
      cv.onpointerup = cv.onpointercancel = () => { now = null; };
      requestAnimationFrame(() => move([300, 300]));
      tools.append(...['#111111', '#e53935', '#1e88e5', '#43a047', '#fbc02d', '#8e24aa', '#ffffff'].map((c, i) => { const b = btn(c === '#ffffff' ? '⌫' : '', () => { color = c; [...tools.children].forEach(t => t.classList.toggle('on', t === b)); }, 'c' + (i ? '' : ' on')); b.style.background = c; return b; }));
      foot.append(btn('انتهيت', () => strokes.length && send(), 'go'));
      const draw = () => { status.textContent = `${L('ارسم')}: ${label} · ${left}`; };
      draw(); tick(() => { if (--left <= 0) { if (strokes.length) send(); else { clearInterval(timer); rpc('draw_end', { game: id, resign: false }).then(result); } } else draw(); });
    } else if (drawer) {
      pen.hidden = true; status.textContent = L('بانتظار التخمين');
      let n = 0; tick(async () => { if (++n % 3 === 0 && !over && (await get(id))?.done) result(); });
    } else {
      pen.hidden = true;
      let left = await rpc('draw_open', { game: id }), tries = g.tries - g.used, wrong = '';
      const input = h('input', { placeholder: L('اكتب تخمينك…'), maxLength: 30 });
      const guess = btn('خمّن', async () => {
        if (!input.value.trim()) return;
        guess.disabled = true;
        try {
          const ok = await rpc('draw_guess', { game: id, answer: input.value });
          if (ok || --tries <= 0) return result();
          wrong = L('خطأ، حاول'); input.value = ''; draw();
        } catch { fail(); }
        guess.disabled = false;
      }, 'go');
      foot.append(input, guess, btn('انسحب', () => rpc('draw_end', { game: id, resign: true }).then(result)));
      const draw = () => { status.textContent = `${wrong || L('خمّن')} · ${left} · ${tries} ${L('محاولات')}`; };
      draw(); tick(() => { if (--left <= 0) rpc('draw_end', { game: id, resign: false }).then(result); else draw(); });
    }
  }

  async function log(u) {
    const rows = (await pair(u)).filter(r => r.done && r.winner).sort((a, b) => b.created_at.localeCompare(a.created_at));
    const items = rows.map(r => h('div', { className: 'glog' }, h('b', { textContent: `🏆 ${L('الفائز')}: ${r.winner === me.id ? L('أنت') : u.username}` }), h('span'), h('small', { textContent: new Date(r.created_at).toLocaleString(lang, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) })));
    show(h('div', {}, topBar('ارسم وخمّن', () => openChat(u)), h('div', { className: 'gm' }, ...(items.length ? items : [h('p', { textContent: L('لا توجد ألعاب بعد') })]))));
  }

  // بطاقة الرسمة في المحادثة
  let friend = null;
  const plain = bubble;
  bubble = (m, reacts = [], all = []) => {
    const p = plain(m, reacts, all), found = /^🎨 ارسم وخمّن #(\d+)/.exec(m.body), u = friend;
    const text = found && u && [...p.childNodes].find(n => n.nodeType === 3 && n.data === m.body);
    if (!text) return p;
    const box = h('span', { className: 'gres' }, h('h4', { textContent: L('ارسم وخمّن') }));
    p.classList.add('gcard'); text.replaceWith(box);
    get(Number(found[1])).then(g => {
      if (!g) return;
      if (g.done) return box.append(h('b', { textContent: g.winner ? `🏆 ${L('الفائز')}: ${g.winner === me.id ? L('أنت') : u.username}` : L('انتهت اللعبة') }));
      box.append(h('span', { className: 'chips' }, g.guesser === me.id ? btn('خمّن', e => { e.stopPropagation(); open(u, g.id).catch(fail); }, 'go') : h('b', { textContent: L('بانتظار التخمين') })));
    });
    return p;
  };
  const chatOpen = openChat;
  openChat = u => { friend = u; chatOpen(u); };
  window.drawGame = { setup, log };
})();

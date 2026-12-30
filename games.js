// ألعاب المحادثة: إكس أو + مايك
(() => {
  document.head.append(h('style', { textContent: `.gm{padding:8px 14px 40px;display:grid;gap:10px;justify-items:center}.gm [hidden]{display:none!important}
.gm button{min-height:0;border:1px solid #8884;background:#8881;color:inherit;border-radius:99px;padding:9px 18px}
.gm .main{background:#a64dff;border-color:#a64dff;color:#fff}.gm .item{width:100%;animation:gmin .3s both}@keyframes gmin{from{opacity:0;translate:0 -10px}}
.gm .row2{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}.gm input{width:88px;margin:0;text-align:center;border-radius:99px}
.gm .grid3{display:grid;grid-template-columns:repeat(3,92px);gap:8px;direction:ltr}.gm .grid3 button{height:92px;border-radius:20px;padding:0;font-size:2.5rem;font-weight:700}.gm .grid3 button.x{color:#c77dff}.gm svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gm .ic{width:52px;height:52px;padding:0;border-radius:50%;display:grid;place-items:center}.gm .ic.on{background:#1fae78;border-color:#1fae78;color:#fff}
.gm .players{width:100%;max-width:400px;display:flex;justify-content:space-between;align-items:center;gap:6px}.gm .players>b{flex:1;text-align:center}
.gm .p{display:flex;align-items:center;gap:8px}.gm .who{display:grid;justify-items:center;gap:4px;font-size:.85rem}.gm .who span{max-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gm .who img{width:66px;height:66px;border-radius:50%;object-fit:cover;border:4px solid transparent}.gm .turn img{border-color:#ffd54a;box-shadow:0 0 18px #ffd54a99}.gm .gone img{visibility:hidden}
.gm .score{min-width:40px;padding:5px 10px;border-radius:99px;border:1.5px solid #27a35a;background:#27a35a26;font-size:1.4rem;text-align:center}
.gm .grid3 button.o{color:#4cc2ff}.gm .grid3 button.w{border-color:#ffd54a;background:#ffd54a26}
.again{width:42px;height:42px;padding:0;border-radius:50%;border:1.5px solid #1c78d0;background:#1c78d033;color:inherit;display:grid;place-items:center}.again:disabled{opacity:.35}.again svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}` }));
  for (const [ar, fr, en, es] of [['أنا', 'Moi', 'Me', 'Yo'], ['دورك', 'À vous', 'Your turn', 'Tu turno'], ['دور صاحبك…', 'À votre ami…', 'Friend’s turn…', 'Turno de tu amigo…'], ['فزت 🎉', 'Gagné 🎉', 'You won 🎉', 'Ganaste 🎉'], ['فاز صاحبك', 'Votre ami a gagné', 'Your friend won', 'Ganó tu amigo'], ['تعادل', 'Égalité', 'Draw', 'Empate'], ['نقطة', 'points', 'points', 'puntos'], ['انسحب', 'Abandonner', 'Resign', 'Rendirse'], ['إعادة اللعب', 'Rejouer', 'Play again', 'Jugar otra vez'], ['المايك', 'Micro', 'Microphone', 'Micrófono'], ['إكس أو', 'Morpion', 'Tic-tac-toe', 'Tres en raya'], ['دخول', 'Entrer', 'Enter', 'Entrar'], ['أنت', 'Vous', 'You', 'Tú'], ['الفائز', 'Vainqueur', 'Winner', 'Ganador'], ['جولات', 'manches', 'rounds', 'rondas'], ['تعادل، ما ربح أحد', 'Égalité, aucun gagnant', 'Draw, no winner', 'Empate, sin ganador'], ['الصوت', 'Son', 'Sound', 'Sonido']]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }
  const svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
  const MIC = '<path d="M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3"/>', SPK = '<path d="M4 9h4l5-4v14l-5-4H4z"/>';
  const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const b = (textContent, className, onclick) => h('button', { type: 'button', textContent, className, onclick });
  const leave = () => { stopRecording(false); leaveTyping(); chat = null; nav.hidden = true; };
  const uid = async () => (await sb.auth.getUser()).data.user.id;

  // بطاقة اللعبة داخل المحادثة
  let card = null; // رقم أول جولة في البطاقة الحالية
  document.head.append(h('style', { textContent: `p.gcard{background:linear-gradient(135deg,#12382f,#0a201b)!important;color:#fff!important;border:1.5px solid #e6c064;border-radius:22px;padding:8px 10px;min-width:230px}p.gcard.done{border-color:#e6c06466}
.gc{display:flex;align-items:center;gap:10px}.gc .gi{width:40px;height:40px;flex:none;border-radius:50%;border:1.5px solid #e6c064;color:#e6c064;display:grid;place-items:center}.gc svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gc .gt{flex:1;display:grid;line-height:1.35}.gc small{opacity:.65}.gc button{background:#e6c064;color:#12261f;border:0;border-radius:99px;padding:8px 18px;min-height:0;font-weight:700}.gc .won{color:#e6c064;font-size:1.1rem}` }));
  const PAD = '<path d="M7 7h10a5 5 0 015 5v1a4 4 0 01-7 2.5H9A4 4 0 012 13v-1a5 5 0 015-5zM7 10v4M5 12h4M16 11h.01M18 13h.01"/>';
  const CUP = '<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4a4 4 0 004 5M16 6h4a4 4 0 01-4 5M12 13v4M8 20h8M10 17h4v3h-4z"/>';
  const ping = (game, here) => card && sb.rpc('gm_ping', { p_card: card, p_game: String(game), p_here: here }).then(() => {});
  const lastCard = async u => (await sb.from('messages').select('body').like('body', '::gm::%').or(`and(sender.eq.${me.id},receiver.eq.${u.id}),and(sender.eq.${u.id},receiver.eq.${me.id})`).order('id', { ascending: false }).limit(1)).data?.[0]?.body.split(':')[4] || null;

  function gameCard(body) {
    const [id, stake] = body.slice(6).split(':'), u = chatUser;
    const icon = h('span', { className: 'gi' }), title = h('b', { dir: 'auto' }), sub = h('small'), end = h('span');
    const box = h('span', { className: 'gc' }, icon, h('span', { className: 'gt' }, title, sub), end);
    let shown = '';
    const enter = async () => {
      const st = (await sb.rpc('gm_state', { p_card: id })).data || [];
      const ids = [id, ...st.flatMap(x => x.games)];
      const r = await sb.from('games').select('*').in('id', ids);
      const rows = (r.data || []).sort((a, b) => Number(a.id) - Number(b.id));
      const g = rows.find(x => !x.done) || rows.find(x => String(x.id) === ids.at(-1)) || rows.at(-1);
      if (!g) return say('تعذر فتح الألعاب');
      card = id; play(u, g, me.id);
    };
    const draw = async () => {
      const st = (await sb.rpc('gm_state', { p_card: id })).data || [];
      let done = [];
      if (st.length === 2 && !st.some(x => x.here)) {
        const r = await sb.from('games').select('winner').eq('done', true).in('id', [...new Set(st.flatMap(x => x.games))]);
        done = r.data || [];
      }
      const mine = done.filter(x => x.winner === me.id).length, his = done.filter(x => x.winner === u.id).length;
      const key = done.length ? `${mine}-${his}-${done.length}` : 'open';
      if (key === shown) return;
      shown = key;
      icon.innerHTML = `<svg viewBox="0 0 24 24">${done.length ? CUP : PAD}</svg>`;
      box.closest('p')?.classList.toggle('done', !!done.length);
      if (!done.length) {
        title.textContent = L('إكس أو');
        sub.textContent = `${stake} ${L('نقطة')}`;
        end.replaceChildren(h('button', { type: 'button', textContent: 'دخول', onpointerdown: e => e.stopPropagation(), onclick: () => enter().catch(() => say('تعذر فتح الألعاب')) }));
        return;
      }
      const net = Math.abs(mine - his) * Number(stake);
      title.textContent = mine === his ? L('تعادل، ما ربح أحد') : `${L('الفائز')}: ${mine > his ? L('أنت') : u.username}`;
      sub.textContent = `${done.length} ${L('جولات')} · ${mine} - ${his}`;
      end.replaceChildren(...(net ? [h('b', { className: 'won', dir: 'ltr', textContent: `+${net}` })] : []));
    };
    draw();
    // تتحدث عند الطرفين ما دامت المحادثة مفتوحة
    let seen = false;
    const t = setInterval(() => { if (box.isConnected) { seen = true; draw(); } else if (seen) clearInterval(t); }, 4000);
    return box;
  }
  const plainBubble = bubble;
  bubble = (m, reacts, all) => {
    const p = plainBubble(m, reacts, all);
    if (!/^::gm::[\w-]+:\d+$/.test(m.body)) return p;
    const raw = [...p.childNodes].find(n => n.nodeType === 3);
    raw?.replaceWith(gameCard(m.body));
    p.classList.add('gcard');
    return p;
  };

  async function lobby(u) {
    leave();
    const my = await uid();
    const open = ok(await sb.from('games').select('*').eq('done', false).or(`and(x.eq.${my},o.eq.${u.id}),and(x.eq.${u.id},o.eq.${my})`));
    const g = (open.data || open)[0];
    const resume = async () => { card = await lastCard(u); play(u, g, my); };
    let stake = 0;
    const inp = h('input', { type: 'number', value: 0, min: 0, max: 1000, step: 100 });
    const set = v => { stake = Math.max(0, Math.min(1000, Math.floor(+v || 0))); inp.value = stake; };
    inp.onchange = () => set(inp.value);
    const start = b('بدأ', 'main', async () => {
      start.disabled = true;
      try {
        set(inp.value);
        const r = ok(await sb.rpc('xo_new', { friend: u.id, points: stake })), game = r.data || r;
        await sb.from('messages').insert({ receiver: u.id, body: `::gm::${game.id}:${game.stake}` });
        card = String(game.id); play(u, game, my);
      } catch { start.disabled = false; say('تعذر بدء اللعبة'); }
    });
    const panel = h('div', { className: 'row2', dir: 'ltr', hidden: true }, b('−', '', () => set(+inp.value - 100)), inp, b('+', '', () => set(+inp.value + 100)), start);
    const items = ['إكس أو', 'لعبة الذاكرة', 'ارسم وخمّن'].map((t, i) => {
      const el = b(t, 'item', () => { if (i) return say('قريباً'); if (g) return resume(); panel.hidden = !panel.hidden; });
      el.style.animationDelay = i * .12 + 's'; return el;
    });
    const box = h('div', { className: 'gm' });
    if (g) box.append(b('ارجع للعبة', 'main', () => resume()));
    box.append(items[0], panel, items[1], items[2]);
    show(h('div', {}, topBar('الألعاب', () => openChat(u)), box));
  }

  function play(u, g, my) {
    leave();
    const status = h('b'), cells = [...Array(9)].map((_, i) => b('', '', () => move(i)));
    let busy = false;
    const player = (user, label, first) => {
      const score = h('b', { className: 'score', textContent: '0' });
      const who = h('div', { className: 'who' }, pic(user.avatar), h('span', { dir: 'auto', textContent: label }));
      return { score, el: h('div', { className: 'p' }, ...(first ? [who, score] : [score, who])) };
    };
    const mine = player(me, L('أنا'), true), his = player(u, u.username, false);
    // عدد مرات فوز كل واحد من كل الألعاب المنتهية بينكما
    const count = async () => {
      const r = await sb.from('games').select('winner').eq('done', true).or(`and(x.eq.${my},o.eq.${u.id}),and(x.eq.${u.id},o.eq.${my})`);
      const rows = r.data || [];
      mine.score.textContent = rows.filter(x => x.winner === my).length;
      his.score.textContent = rows.filter(x => x.winner === u.id).length;
    };
    const again = h('button', { type: 'button', className: 'again', ariaLabel: L('إعادة اللعب') });
    again.innerHTML = svg('<path d="M20 12a8 8 0 11-2.5-5.8M20 4v5h-5"/>');
    const render = n => {
      const ended = n.done && !g.done; g = n;
      const win = g.done && LINES.find(l => g.board[l[0]] !== '-' && l.every(i => g.board[i] === g.board[l[0]]));
      cells.forEach((c, i) => { const m = g.board[i]; c.textContent = m === '-' ? '' : m; c.className = (m === 'X' ? 'x' : m === 'O' ? 'o' : '') + (win && win.includes(i) ? ' w' : ''); });
      const turn = g.board.replace(/-/g, '').length % 2 ? g.o : g.x;
      status.textContent = g.done ? L(!g.winner ? 'تعادل' : g.winner === my ? 'فزت 🎉' : 'فاز صاحبك') : L(turn === my ? 'دورك' : 'دور صاحبك…') + (g.stake ? ` · ${g.stake} ${L('نقطة')}` : '');
      mine.el.classList.toggle('turn', !g.done && turn === my);
      his.el.classList.toggle('turn', !g.done && turn === u.id);
      quit.hidden = g.done; again.disabled = !g.done;
      if (ended) count();
    };
    async function move(cell) {
      if (busy || g.done) return; busy = true;
      try { const r = ok(await sb.rpc('xo_move', { game: g.id, cell })); render(r.data || r); } catch { say('ليس دورك أو تعذرت الحركة'); }
      busy = false;
    }
    const quit = b('انسحب', '', () => move(-1));

    // المايك: يبدأ مغلقاً، مع إلغاء الصدى وتقليل الضجيج
    const audio = h('audio', { autoplay: true }), offerer = g.x === my;
    let pc, sender, track, open = false, ice = [];
    const tx = (event, data = {}) => ch.send({ type: 'broadcast', event, payload: { from: my, ...data } });
    const peer = () => {
      pc?.close(); ice = [];
      pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
      pc.onicecandidate = e => e.candidate && tx('ice', { c: e.candidate });
      pc.ontrack = e => { audio.srcObject = new MediaStream([e.track]); audio.play().catch(() => {}); };
    };
    const flush = async () => { for (const c of ice.splice(0)) await pc.addIceCandidate(c); };
    const on = (event, fn) => ch.on('broadcast', { event }, ({ payload: p }) => { if (p.from === u.id) fn(p); });
    const ch = sb.channel('game:' + g.id, { config: { presence: { key: my } } });
    ch.on('presence', { event: 'sync' }, () => { his.el.classList.toggle('gone', !(u.id in ch.presenceState())); });
    on('hi', async () => {
      if (!offerer) return tx('hi');
      peer(); sender = pc.addTransceiver('audio', { direction: 'sendrecv' }).sender;
      if (track) await sender.replaceTrack(track);
      await pc.setLocalDescription(await pc.createOffer()); tx('sdp', { d: pc.localDescription });
    });
    on('sdp', async ({ d }) => {
      if (d.type === 'offer') {
        peer(); await pc.setRemoteDescription(d);
        const t = pc.getTransceivers()[0]; t.direction = 'sendrecv'; sender = t.sender;
        if (track) await sender.replaceTrack(track);
        await pc.setLocalDescription(await pc.createAnswer()); tx('sdp', { d: pc.localDescription });
      } else await pc.setRemoteDescription(d);
      await flush();
    });
    on('ice', async ({ c }) => { if (pc?.remoteDescription) await pc.addIceCandidate(c); else ice.push(c); });
    const refresh = async () => { const r = await sb.from('games').select('*').eq('id', g.id).single(); if (r.data) render(r.data); };
    ch.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'games', filter: 'id=eq.' + g.id }, p => render(p.new))
      .subscribe(s => { if (s === 'SUBSCRIBED') { ch.track({}); tx('hi'); refresh(); } });

    const spk = b('', 'ic on', () => {
      audio.muted = !audio.muted;
      spk.className = audio.muted ? 'ic' : 'ic on';
      spk.innerHTML = svg(SPK + (audio.muted ? '<path d="M3 3l18 18"/>' : '<path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12"/>'));
    });
    spk.innerHTML = svg(SPK + '<path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12"/>'); spk.ariaLabel = L('الصوت');
    const mic = b('', 'ic', async () => {
      if (!track) {
        try { track = (await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })).getAudioTracks()[0]; }
        catch { return say('اسمح باستعمال الميكروفون'); }
        if (!mic.isConnected) return track.stop();
        await sender?.replaceTrack(track);
      }
      open = !open; track.enabled = open;
      mic.className = open ? 'ic on' : 'ic'; mic.innerHTML = svg(MIC + (open ? '' : '<path d="M3 3l18 18"/>'));
    });
    mic.innerHTML = svg(MIC + '<path d="M3 3l18 18"/>'); mic.ariaLabel = L('المايك');

    // إعادة اللعب بنفس النقاط، وصاحبك ينتقل معك للجولة الجديدة
    again.onclick = async () => {
      if (g.stake && !confirm(`${L('سيتم خصم')} ${g.stake} ${L('نقطة')}. ${L('متأكد؟')}`)) return;
      again.disabled = true;
      try {
        const r = ok(await sb.rpc('xo_new', { friend: u.id, points: g.stake })), game = r.data || r;
        await tx('again', { id: game.id });
        play(u, game, my);
      } catch { again.disabled = false; say('تعذر بدء اللعبة'); }
    };
    on('again', async ({ id }) => { const r = await sb.from('games').select('*').eq('id', id).single(); if (r.data && view_.isConnected) play(u, r.data, my); });

    const bar = topBar('إكس أو', () => lobby(u), again);
    const view_ = h('div', {}, bar, h('div', { className: 'gm' },
      h('div', { className: 'players' }, mine.el, status, his.el),
      h('div', { className: 'grid3' }, ...cells), h('div', { className: 'row2' }, spk, mic), quit, audio));
    show(view_); render(g); count();
    his.el.classList.add('gone');
    ping(g.id, true);
    const beat = setInterval(() => ping(g.id, true), 15000);
    const watch = setInterval(() => {
      if (view_.isConnected) return;
      clearInterval(watch); clearInterval(beat); track?.stop(); pc?.close(); sb.removeChannel(ch);
      if (!document.querySelector('.gm .grid3')) ping(g.id, false); // خرج من اللعبة وليس إلى جولة جديدة
    }, 700);
  }

  const chatOpen = openChat;
  openChat = u => {
    chatOpen(u);
    const form = document.querySelector('.chat form.composer');
    form?.prepend(h('button', { type: 'button', className: 'ib', textContent: '🎮', ariaLabel: 'الألعاب', onclick: () => lobby(u).catch(() => say('تعذر فتح الألعاب')) }));
  };
})();

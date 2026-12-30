// ألعاب المحادثة: إكس أو + مايك
(() => {
  document.head.append(h('style', { textContent: `.gm{padding:8px 14px 40px;display:grid;gap:10px;justify-items:center}.gm [hidden]{display:none!important}
.gm button{min-height:0;border:1px solid #8884;background:#8881;color:inherit;border-radius:99px;padding:9px 18px}
.gm .main{background:#a64dff;border-color:#a64dff;color:#fff}.gm .item{width:100%;animation:gmin .3s both}@keyframes gmin{from{opacity:0;translate:0 -10px}}
.gm .row2{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}.gm input{width:88px;margin:0;text-align:center;border-radius:99px}
.gm .grid3{display:grid;grid-template-columns:repeat(3,92px);gap:8px;direction:ltr}.gm .grid3 button{height:92px;border-radius:20px;padding:0;font-size:2.5rem;font-weight:700}.gm .grid3 button.x{color:#c77dff}.gm .ptt{touch-action:none;user-select:none}` }));
  const b = (textContent, className, onclick) => h('button', { type: 'button', textContent, className, onclick });
  const leave = () => { stopRecording(false); leaveTyping(); chat = null; nav.hidden = true; };
  const uid = async () => (await sb.auth.getUser()).data.user.id;

  async function lobby(u) {
    leave();
    const my = await uid();
    const open = ok(await sb.from('games').select('*').eq('done', false).or(`and(x.eq.${my},o.eq.${u.id}),and(x.eq.${u.id},o.eq.${my})`));
    const g = (open.data || open)[0];
    let stake = 0;
    const inp = h('input', { type: 'number', value: 0, min: 0, max: 1000, step: 100 });
    const set = v => { stake = Math.max(0, Math.min(1000, Math.floor(+v || 0))); inp.value = stake; };
    inp.onchange = () => set(inp.value);
    const start = b('بدأ', 'main', async () => {
      start.disabled = true;
      try {
        set(inp.value);
        const r = ok(await sb.rpc('xo_new', { friend: u.id, points: stake })), game = r.data || r;
        await sb.from('messages').insert({ receiver: u.id, body: `🎮 تحدّيتك في إكس أو على ${game.stake} نقطة. افتح زر الألعاب` });
        play(u, game, my);
      } catch { start.disabled = false; say('تعذر بدء اللعبة'); }
    });
    const panel = h('div', { className: 'row2', dir: 'ltr', hidden: true }, b('−', '', () => set(+inp.value - 100)), inp, b('+', '', () => set(+inp.value + 100)), start);
    const items = ['إكس أو', 'لعبة الذاكرة', 'ارسم وخمّن'].map((t, i) => {
      const el = b(t, 'item', () => { if (i) return say('قريباً'); if (g) return play(u, g, my); panel.hidden = !panel.hidden; });
      el.style.animationDelay = i * .12 + 's'; return el;
    });
    const box = h('div', { className: 'gm' });
    if (g) box.append(b('ارجع للعبة', 'main', () => play(u, g, my)));
    box.append(items[0], panel, items[1], items[2]);
    show(h('div', {}, topBar('الألعاب', () => openChat(u)), box));
  }

  function play(u, g, my) {
    leave();
    const status = h('b'), cells = [...Array(9)].map((_, i) => b('', '', () => move(i)));
    let busy = false;
    const render = n => {
      g = n;
      cells.forEach((c, i) => { const m = g.board[i]; c.textContent = m === '-' ? '' : m; c.className = m === 'X' ? 'x' : ''; });
      const turn = g.board.replace(/-/g, '').length % 2 ? g.o : g.x;
      status.textContent = g.done ? (!g.winner ? 'تعادل' : (g.winner === my ? 'فزت 🎉 +' : 'فاز صاحبك، النقاط له: ') + g.stake) : (turn === my ? 'دورك' : 'دور صاحبك…') + ` · ${g.stake} نقطة`;
      quit.hidden = g.done;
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
    const ch = sb.channel('game:' + g.id);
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
      .subscribe(s => { if (s === 'SUBSCRIBED') { tx('hi'); refresh(); } });

    const mic = b('🎤 المايك مسكّر', '', async () => {
      if (!track) {
        try { track = (await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })).getAudioTracks()[0]; }
        catch { return say('اسمح باستعمال الميكروفون'); }
        if (!mic.isConnected) return track.stop();
        await sender?.replaceTrack(track);
      }
      open = !open; track.enabled = open;
      mic.className = open ? 'main' : ''; mic.textContent = open ? '🎤 المايك مفتوح' : '🎤 المايك مسكّر';
    });
    const hold = v => { if (track && !open) track.enabled = v; };
    const ptt = b('اضغط وتكلم', 'ptt', null);
    ptt.onpointerdown = async () => { if (!track) { await mic.onclick(); if (open) mic.onclick(); return say('المايك جاهز، اضغط مطوّلاً للكلام'); } hold(true); };
    ptt.onpointerup = ptt.onpointercancel = ptt.onpointerleave = () => hold(false);

    const view_ = h('div', {}, topBar('إكس أو · ' + u.username, () => lobby(u)),
      h('div', { className: 'gm' }, status, h('div', { className: 'grid3' }, ...cells), h('div', { className: 'row2' }, mic, ptt), quit, audio));
    show(view_); render(g);
    const watch = setInterval(() => { if (view_.isConnected) return; clearInterval(watch); track?.stop(); pc?.close(); sb.removeChannel(ch); }, 700);
  }

  const chatOpen = openChat;
  openChat = u => {
    chatOpen(u);
    const form = document.querySelector('.chat form.composer');
    form?.prepend(h('button', { type: 'button', className: 'ib', textContent: '🎮', ariaLabel: 'الألعاب', onclick: () => lobby(u).catch(() => say('تعذر فتح الألعاب')) }));
  };
})();

// ألعاب المحادثة: إكس أو + مايك
(() => {
  document.head.append(h('style', { textContent: `.gm{padding:8px 14px 40px;display:grid;gap:10px;justify-items:center}.gm [hidden]{display:none!important}
.gm button{min-height:0;border:1px solid #8884;background:#8881;color:inherit;border-radius:99px;padding:9px 18px}
.gm .main{background:#e6c065;border-color:#e6c065;color:#122019;font-weight:700}.gm .item{width:100%;animation:gmin .3s both}@keyframes gmin{from{opacity:0;translate:0 -10px}}
.gm .row2{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap}.gm input{width:88px;margin:0;text-align:center;border-radius:99px}
.gm .grid3{display:grid;grid-template-columns:repeat(3,92px);gap:8px;direction:ltr}.gm .grid3 button{height:92px;border-radius:20px;padding:0;font-size:2.5rem;font-weight:700}.gm .grid3 button.x{color:#c77dff}.gm svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gm .ic,.dr .ic{width:52px;height:52px;min-height:0;margin:0;padding:0;border:1px solid #8884;background:#8881;color:inherit;border-radius:50%;display:grid;place-items:center}.mk{position:relative;display:inline-block;line-height:0;margin-bottom:8px}.mk .vb{position:absolute;left:50%;bottom:-10px;translate:-50% 0;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#c0392b;color:#fff;border:2px solid #081c17}.mk .vb.on{background:#1fae78}.mk .vb.talk{box-shadow:0 0 0 4px #1fae7866}.mk .vb svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.gone .vb{visibility:hidden}.dr .ic svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.gm .ic.on,.dr .ic.on{background:#1fae78;border-color:#1fae78;color:#fff}
.gm .players{width:100%;max-width:400px;display:flex;justify-content:space-between;align-items:center;gap:6px}.gm .players>b{flex:1;text-align:center}
.gm .p{display:flex;align-items:center;gap:8px}.gm .who{display:grid;justify-items:center;gap:4px;font-size:.85rem}.gm .who>span:not(.mk){max-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gm .who img{width:66px;height:66px;border-radius:50%;object-fit:cover;border:4px solid transparent}.gm .turn img{border-color:#ffd54a;box-shadow:0 0 18px #ffd54a99}.gm .gone img{visibility:hidden}
.gm .score{min-width:40px;padding:5px 10px;border-radius:99px;border:1.5px solid #27a35a;background:#27a35a26;font-size:1.4rem;text-align:center}
.gm .grid3 button.o{color:#4cc2ff}.gm .grid3 button.w{border-color:#ffd54a;background:#ffd54a26}
.again{width:42px;height:42px;padding:0;border-radius:50%;border:1.5px solid #1c78d0;background:#1c78d033;color:inherit;display:grid;place-items:center}.again:disabled{opacity:.35}.again svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}` }));
  for (const [ar, fr, en, es] of [['أنا', 'Moi', 'Me', 'Yo'], ['دورك', 'À vous', 'Your turn', 'Tu turno'], ['دور صاحبك…', 'À votre ami…', 'Friend’s turn…', 'Turno de tu amigo…'], ['فزت 🎉', 'Gagné 🎉', 'You won 🎉', 'Ganaste 🎉'], ['فاز صاحبك', 'Votre ami a gagné', 'Your friend won', 'Ganó tu amigo'], ['تعادل', 'Égalité', 'Draw', 'Empate'], ['نقطة', 'points', 'points', 'puntos'], ['انسحب', 'Abandonner', 'Resign', 'Rendirse'], ['إعادة اللعب', 'Rejouer', 'Play again', 'Jugar otra vez'], ['المايك', 'Micro', 'Microphone', 'Micrófono'], ['الصوت', 'Son', 'Sound', 'Sonido']]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }
  const svg = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
  const MIC = '<path d="M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5 11a7 7 0 0014 0M12 18v3"/>', SPK = '<path d="M4 9h4l5-4v14l-5-4H4z"/>';
  const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  const b = (textContent, className, onclick) => h('button', { type: 'button', textContent, className, onclick });
  const leave = () => { stopRecording(false); leaveTyping(); chat = null; nav.hidden = true; };
  const uid = async () => (await sb.auth.getUser()).data.user.id;

  // المايك: يبدأ مغلقاً، مع إلغاء الصدى وتقليل الضجيج
  function voiceKit(ch, my, other, offerer) {
    const audio = h('audio', { autoplay: true });
    let pc, sender, track, open = false, ice = [], dead = false;
    // علامة المايك تحت كل صورة: مفتوح أو مقفول، وتنبض وقت الكلام
    const badge = () => h('i', { className: 'vb' });
    const myBadge = badge(), hisBadge = badge();
    const paintBadge = (el, on) => { el.classList.toggle('on', on); el.innerHTML = svg(MIC + (on ? '' : '<path d="M3 3l18 18"/>')); };
    paintBadge(myBadge, false); paintBadge(hisBadge, false);
    const wrap = (img, el) => h('span', { className: 'mk' }, img, el);
    const meter = setInterval(async () => {
      if (!pc) return;
      let a = 0, b2 = 0;
      (await pc.getStats().catch(() => new Map())).forEach(r => { if (r.kind !== 'audio') return; if (r.type === 'media-source') a = r.audioLevel || 0; if (r.type === 'inbound-rtp') b2 = r.audioLevel || 0; });
      myBadge.classList.toggle('talk', open && a > .02); hisBadge.classList.toggle('talk', b2 > .02);
    }, 300);
    const tx = (event, data = {}) => ch.send({ type: 'broadcast', event, payload: { from: my, ...data } });
    const on = (event, fn) => ch.on('broadcast', { event }, ({ payload: p }) => { if (p.from === other) fn(p); });
    const peer = () => {
      pc?.close(); ice = [];
      pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
      pc.onicecandidate = e => e.candidate && tx('ice', { c: e.candidate });
      pc.ontrack = e => { audio.srcObject = new MediaStream([e.track]); audio.play().catch(() => {}); };
    };
    const flush = async () => { for (const c of ice.splice(0)) await pc.addIceCandidate(c); };
    on('mic', p => paintBadge(hisBadge, !!p.on));
    on('hi', async () => {
      tx('mic', { on: open });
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

    const WAVES = '<path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12"/>';
    const spk = b('', 'ic on', () => {
      audio.muted = !audio.muted;
      spk.className = audio.muted ? 'ic' : 'ic on';
      spk.innerHTML = svg(SPK + (audio.muted ? '<path d="M3 3l18 18"/>' : WAVES));
    });
    spk.innerHTML = svg(SPK + WAVES); spk.ariaLabel = L('الصوت');
    const mic = b('', 'ic', async () => {
      if (!track) {
        try { track = (await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })).getAudioTracks()[0]; }
        catch { return say('اسمح باستعمال الميكروفون'); }
        if (dead) return track.stop();
        await sender?.replaceTrack(track);
      }
      open = !open; track.enabled = open; paintBadge(myBadge, open); tx('mic', { on: open });
      mic.className = open ? 'ic on' : 'ic'; mic.innerHTML = svg(MIC + (open ? '' : '<path d="M3 3l18 18"/>'));
    });
    mic.innerHTML = svg(MIC + '<path d="M3 3l18 18"/>'); mic.ariaLabel = L('المايك');
    return { spk, mic, audio, tx, on, myBadge, hisBadge, wrap, hello: () => tx('hi'), stop: () => { dead = true; clearInterval(meter); track?.stop(); pc?.close(); } };
  }
  window.voiceKit = voiceKit;

  let round = new Set();
  async function lobby(u) {
    leave();
    round = new Set();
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
    const items = ['إكس أو', 'لعبة الذاكرة', 'ارسم وخمّن', ...(window.advGame ? ['المغامرة'] : [])].map((t, i) => {
      const el = b(t, 'item', () => { if (i === 3) { advPanel.hidden = !advPanel.hidden; return; } if (i === 2) { drawPanel.hidden = !drawPanel.hidden; return; } if (i) { if (memoPanel) memoPanel.hidden = !memoPanel.hidden; else say('قريباً'); return; } if (g) return play(u, g, my); panel.hidden = !panel.hidden; });
      el.style.animationDelay = i * .12 + 's'; return el;
    });
    const box = h('div', { className: 'gm' });
    if (g) box.append(b('ارجع للعبة', 'main', () => play(u, g, my)));
    const rows = items.map((el, i) => {
      const past = h('button', { type: 'button', className: 'past', ariaLabel: L('السجل'), onclick: () => log(u, i).catch(() => say('تعذر فتح الألعاب')) });
      past.innerHTML = svg('<path d="M3 12a9 9 0 109-9 9 9 0 00-7 3.5M5 3v4h4M12 8v4l3 2"/>');
      return h('div', { className: 'gwrap' }, h('div', { className: 'gbox' }, h('div', { className: 'grow' }, el, past)));
    });
    const memoPanel = window.memoGame?.setup(u);
    if (memoPanel) { memoPanel.hidden = true; rows[1].append(memoPanel); }
    const advPanel = window.advGame?.setup(u);
    if (advPanel) { advPanel.hidden = true; rows[3].append(advPanel); }
    const drawPanel = window.drawGame.setup(u);
    drawPanel.hidden = true;
    rows[2].append(drawPanel);
    rows[0].append(panel);
    box.append(...rows);
    show(h('div', {}, topBar('الألعاب', () => openChat(u)), box));
  }

  function play(u, g, my) {
    leave();
    round.add(g.id);
    const ids = round;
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
      const r = await sb.from('games').select('id,winner').eq('done', true).or(`and(x.eq.${my},o.eq.${u.id}),and(x.eq.${u.id},o.eq.${my})`);
      const rows = (r.data || []).filter(x => ids.has(x.id));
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

    const ch = sb.channel('game:' + g.id, { config: { presence: { key: my } } });
    ch.on('presence', { event: 'sync' }, () => { his.el.classList.toggle('gone', !(u.id in ch.presenceState())); });
    const voice = voiceKit(ch, my, u.id, g.x === my), { tx, on } = voice;
    [[mine, voice.myBadge], [his, voice.hisBadge]].forEach(([p, badge]) => { const img = p.el.querySelector('.who img'); img.replaceWith(h('span', { className: 'mk' })); p.el.querySelector('.who .mk').append(img, badge); });
    const refresh = async () => { const r = await sb.from('games').select('*').eq('id', g.id).single(); if (r.data) render(r.data); };
    ch.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'games', filter: 'id=eq.' + g.id }, p => render(p.new))
      .subscribe(s => { if (s === 'SUBSCRIBED') { ch.track({}); voice.hello(); refresh(); } });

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
      h('div', { className: 'grid3' }, ...cells), h('div', { className: 'row2' }, voice.spk, voice.mic), quit, voice.audio));
    show(view_); render(g); count();
    his.el.classList.add('gone');
    const watch = setInterval(() => { if (view_.isConnected) return; clearInterval(watch); voice.stop(); sb.removeChannel(ch); }, 700);
  }

  // بطاقة التحدي: زر الدخول قبل اللعب، ثم النتيجة بدون زر
  for (const [ar, fr, en, es] of [['انضم', 'Rejoindre', 'Join', 'Entrar'], ['الفائز', 'Gagnant', 'Winner', 'Ganador'], ['أنت', 'Vous', 'You', 'Tú'], ['جولات', 'manches', 'rounds', 'rondas'], ['تعادل، ما ربح أحد', 'Égalité, personne ne gagne', 'Draw, nobody won', 'Empate, nadie ganó'], ['انتهت اللعبة', 'Partie terminée', 'Game over', 'Partida terminada'], ['إكس أو', 'Morpion', 'Tic-tac-toe', 'Tres en raya'], ['ضد', 'contre', 'vs', 'contra'], ['الجولات', 'Manches', 'Rounds', 'Rondas'], ['النتيجة', 'Score', 'Score', 'Marcador'], ['الكوينز', 'Coins', 'Coins', 'Monedas'], ['السجل', 'Historique', 'History', 'Historial'], ['لا توجد ألعاب بعد', 'Aucune partie pour le moment', 'No games yet', 'Aún no hay partidas'], ['الألعاب', 'Jeux', 'Games', 'Juegos'], ['لعبة الذاكرة', 'Jeu de mémoire', 'Memory game', 'Juego de memoria'], ['ارسم وخمّن', 'Dessine et devine', 'Draw and guess', 'Dibuja y adivina'], ['بدأ', 'Commencer', 'Start', 'Empezar'], ['ارجع للعبة', 'Revenir au jeu', 'Back to game', 'Volver al juego'], ['تعذر بدء اللعبة', 'Impossible de lancer la partie', 'Could not start the game', 'No se pudo iniciar la partida'], ['تعذر فتح الألعاب', 'Impossible d’ouvrir les jeux', 'Could not open games', 'No se pudieron abrir los juegos'], ['ليس دورك أو تعذرت الحركة', 'Ce n’est pas ton tour ou le coup a échoué', 'Not your turn or the move failed', 'No es tu turno o falló la jugada']]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }
  document.head.append(h('style', { textContent: `.chat .msgs p.gcard,.chat .msgs p.gcard.mine{width:290px;max-width:88%;flex:none;padding:10px 12px 4px;border:1.5px solid #e6c065;border-radius:24px;background:linear-gradient(135deg,#123a31,#081c17);color:#fff}
.gc{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:10px;align-items:center;text-align:start}.gc i{width:44px;height:44px;border-radius:50%;border:2px solid #e6c065;background:#e6c06522;color:#e6c065;display:grid;place-items:center}
.gc svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.gc b,.gc small{display:block}.gc small{opacity:.7}
.gres{display:grid;gap:6px;text-align:center}.gc h4,.gres h4{margin:0;color:#e6c065;font-size:.85rem}
.gres .stats{display:flex;justify-content:space-around;border-top:1px solid #fff2;padding-top:6px}.gres .stats span{display:grid}.gres small{opacity:.65;font-size:.72rem}.gres .gcoin{color:#e6c065}
.glog{width:100%;display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:10px 14px;border-radius:18px;background:#8881;border:1px solid #8884}.glog small{grid-column:1/-1;opacity:.55;font-size:.7rem}
.gm .gbox{width:100%;border:1px solid #8885;background:#8881;border-radius:26px;padding:5px}.grow{display:flex;gap:6px;align-items:center}.gm .gbox .item{flex:1;width:auto;border:0!important;background:none!important;box-shadow:none!important;text-align:start}
.gm .grow .past{flex:none;width:34px;height:34px;min-height:0;margin:0;margin-inline-end:4px;padding:0;border-radius:50%;display:grid;place-items:center;border:1px solid #27a35a;background:#27a35a26;color:#4fd17d}.gm .past svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gm .gwrap{width:100%}.gm .gwrap:has(>.row2:not([hidden])){border:1.5px solid #e6c065aa;background:#e6c06514;border-radius:34px;padding:10px}
.gm .gwrap>.row2{padding:12px 0 4px}
.gc button{min-height:0;width:auto;margin:0;border:0;border-radius:99px;padding:9px 20px;background:#e6c065;color:#122019;font-weight:700}.gc .pts{color:#e6c065;font-size:1.1rem;font-weight:700}` }));
  const PAD = '<path d="M7 8h10a5 5 0 014 8c-2 2-4-1-5-1H8c-1 0-3 3-5 1a5 5 0 014-8zM8 10v3M6.5 11.5h3M15 11h.01M17 12.500h.01"/>';
  const CUP = '<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4c0 3 2 4 4 4M16 6h4c0 3-2 4-4 4M12 13v5M8 20h8"/>';
  const CHALLENGE = /^🎮 تحدّيتك في إكس أو على (\d+) نقطة/;
  let friend = null, cache = null;
  const history = (my, id) => {
    if (!cache || cache.id !== id || Date.now() - cache.at > 1500) cache = { id, at: Date.now(), rows: sb.from('games').select('*').or(`and(x.eq.${my},o.eq.${id}),and(x.eq.${id},o.eq.${my})`).then(r => r.data || []) };
    return cache.rows;
  };
  async function fill(box, m, all, u, stake) {
    const my = me.id, rows = await history(my, u.id);
    // جولات هذا التحدي: من وقته حتى التحدي الذي بعده
    const from = Date.parse(m.created_at) - 30000;
    const next = Math.min(Infinity, ...all.filter(x => CHALLENGE.test(x.body) && Date.parse(x.created_at) > Date.parse(m.created_at)).map(x => Date.parse(x.created_at) - 30000));
    const games = rows.filter(g => Date.parse(g.created_at) >= from && Date.parse(g.created_at) < next);
    const done = games.filter(g => g.done);
    // الزر يبقى فقط ما دام صاحبك لم يدخل بعد
    const waiting = !done.length && games.find(g => !g.done && g.board.replace(/-/g, '').length < 2);
    const name = h('h4', { textContent: L('إكس أو') });
    if (waiting) {
      const icon = h('i'); icon.innerHTML = svg(PAD);
      box.className = 'gc';
      box.replaceChildren(icon, h('span', {}, name, h('small', { textContent: `${stake} ${L('نقطة')}` })),
        h('button', { type: 'button', textContent: lang === 'ar' ? 'دخول' : L('انضم'), onclick: e => { e.stopPropagation(); play(u, waiting, my); } }));
      return;
    }
    box.className = 'gres';
    const won = done.filter(g => g.winner);
    if (done.length && !won.length) return box.replaceChildren(name, h('b', { textContent: L('تعادل') }));
    if (!done.length) return box.replaceChildren(name, h('b', { textContent: L('انتهت اللعبة') }));
    const mine = done.filter(g => g.winner === my).length, his = done.filter(g => g.winner === u.id).length;
    const [first, second] = his > mine ? [u.username, L('أنت')] : [L('أنت'), u.username];
    const cell = (label, value, cls = '') => h('span', {}, h('small', { textContent: label }), h('b', { className: cls, dir: 'ltr', textContent: value }));
    const points = Math.abs(mine - his) * stake;
    box.replaceChildren(name,
      h('b', { textContent: mine === his ? `${first} ${L('ضد')} ${second} · ${L('تعادل')}` : `🏆 ${first} ${L('ضد')} ${second}` }),
      h('span', { className: 'stats' }, cell(L('الجولات'), won.length), cell(L('النتيجة'), `${Math.max(mine, his)} - ${Math.min(mine, his)}`),
        ...(points ? [cell(L('الكوينز'), '+' + points, 'gcoin')] : [])));
  }
  // سجل المباريات المنتهية بينكما
  async function log(u, game) {
    if (game === 2) return window.drawGame.log(u);
    if (game === 3) return window.advGame.log(u);
    if (game === 1 && window.memoGame) return window.memoGame.log(u);
    leave();
    const my = await uid();
    const r = await sb.from('games').select('*').eq('done', true).or(`and(x.eq.${my},o.eq.${u.id}),and(x.eq.${u.id},o.eq.${my})`);
    if (r.error) throw r.error;
    const played = game ? [] : (r.data || []).filter(g => g.winner);
    let mine = 0, his = 0;
    const rows = played.sort((p, q) => String(p.created_at || '').localeCompare(String(q.created_at || ''))).map(g => {
      if (g.winner === my) mine++; else his++;
      const when = g.created_at ? new Date(g.created_at).toLocaleString(lang, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) : '';
      return h('div', { className: 'glog' },
        h('b', { textContent: `🏆 ${L('الفائز')}: ${g.winner === my ? L('أنت') : u.username}` }),
        h('span', { dir: 'ltr', textContent: `${mine} - ${his}` }),
        h('small', { textContent: [L('إكس أو'), g.stake ? `+${g.stake}` : '', when].filter(Boolean).join(' · ') }));
    }).reverse();
    show(h('div', {}, topBar(L('السجل') + ' · ' + L(['إكس أو', 'لعبة الذاكرة', 'ارسم وخمّن'][game]), () => lobby(u)), h('div', { className: 'gm' }, ...(rows.length ? rows : [h('p', { textContent: L('لا توجد ألعاب بعد') })]))));
  }

  const plain = bubble;
  bubble = (m, reacts = [], all = []) => {
    const p = plain(m, reacts, all), found = CHALLENGE.exec(m.body), u = friend;
    const text = found && u && [...p.childNodes].find(n => n.nodeType === 3 && n.data === m.body);
    if (!text) return p;
    const box = h('span', { className: 'gc' });
    p.classList.add('gcard'); p.dir = document.documentElement.dir || 'rtl';
    text.replaceWith(box);
    fill(box, m, all.length ? all : [m], u, Number(found[1])).catch(() => {});
    return p;
  };

  const chatOpen = openChat;
  openChat = u => {
    friend = u; cache = null; round = new Set();
    chatOpen(u);
    const form = document.querySelector('.chat form.composer');
    form?.prepend(h('button', { type: 'button', className: 'ib', textContent: '🎮', ariaLabel: 'الألعاب', onclick: () => lobby(u).catch(() => say('تعذر فتح الألعاب')) }));
  };
})();

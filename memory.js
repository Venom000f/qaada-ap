// لعبة الذاكرة: بالدور، من يجمع أزواجاً أكثر يفوز
(() => {
  for (const [ar, fr, en, es] of [['لعبة الذاكرة','Jeu de mémoire','Memory game','Juego de memoria'], ['سهل','Facile','Easy','Fácil'], ['متوسط','Moyen','Medium','Medio'], ['صعب','Difficile','Hard','Difícil'], ['ابدأ','Commencer','Start','Empezar'], ['أنا','Moi','Me','Yo'], ['أنت','Vous','You','Tú'], ['دورك','À vous','Your turn','Tu turno'], ['دور صاحبك…','À votre ami…','Friend’s turn…','Turno de tu amigo…'], ['فزت 🎉','Gagné 🎉','You won 🎉','Ganaste 🎉'], ['فاز صاحبك','Votre ami a gagné','Your friend won','Ganó tu amigo'], ['تعادل','Égalité','Draw','Empate'], ['انسحب','Abandonner','Resign','Rendirse'], ['إعادة اللعب','Rejouer','Play again','Jugar otra vez'], ['التالي','Suivant','Next','Siguiente'], ['دخول','Rejoindre','Join','Entrar'], ['الفائز','Gagnant','Winner','Ganador'], ['انتهت اللعبة','Partie terminée','Game over','Partida terminada'], ['بانتظار دخول صاحبك…','En attente de votre ami…','Waiting for your friend to join…','Esperando a tu amigo…'], ['تعذر بدء اللعبة','Impossible de lancer la partie','Could not start the game','No se pudo iniciar la partida'], ['ليس دورك أو تعذرت الحركة','Ce n’est pas ton tour ou le coup a échoué','Not your turn or the move failed','No es tu turno o falló la jugada'], ['لا توجد ألعاب بعد','Aucune partie pour le moment','No games yet','Aún no hay partidas'], ['أزواج','paires','pairs','parejas'], ['عدد البطاقات','Nombre de cartes','Number of cards','Número de cartas'], ['الرهان (كوين)','Mise (coins)','Stake (coins)','Apuesta (monedas)'], ['كوين','coins','coins','monedas'], ['بطاقة','cartes','cards','cartas'], ['سيتم خصم','Montant débité :','You will be charged','Se cobrarán'], ['متأكد؟','Confirmer ?','Continue?','¿Continuar?'], ['رصيدك غير كاف','Solde insuffisant','Not enough balance','Saldo insuficiente']]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }
  document.head.append(h('style', { textContent: `.mm{padding:4px 10px 6px;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;justify-items:center;text-align:center}.mm [hidden]{display:none!important}
.mm .players{width:100%;max-width:400px;display:flex;justify-content:space-between;align-items:center;gap:6px}.mm .players>b{flex:1;min-width:0}
.mm .p{display:flex;align-items:center;gap:8px}.mm .who{display:grid;justify-items:center;gap:4px;font-size:.85rem}.mm .who>span:not(.mk){max-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mm .who img{width:54px;height:54px;border-radius:50%;object-fit:cover;border:4px solid transparent}.mm .turn img{border-color:#ffd54a;box-shadow:0 0 18px #ffd54a99}.mm .gone img{visibility:hidden}
.mm .score{min-width:40px;padding:5px 10px;border-radius:99px;border:1.5px solid #27a35a;background:#27a35a26;font-size:1.4rem}
.mm .mm-grid{display:grid;justify-content:center;direction:ltr}
.mm .mm-grid button{width:100%;height:100%;min-width:0;min-height:0;margin:0;padding:0;border:0;background:none;box-shadow:none;perspective:500px}
.mm .bar{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap}
.mm-in{display:block;position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .35s}.mm-up .mm-in{transform:rotateY(180deg)}
.mm-in i,.mm-in em{position:absolute;inset:0;display:grid;place-items:center;border-radius:calc(var(--s) * .18);backface-visibility:hidden;-webkit-backface-visibility:hidden;font-style:normal}
.mm-in i{background:linear-gradient(135deg,#123a31,#081c17);border:1.5px solid #e6c065aa;color:#e6c065;font-size:calc(var(--s) * .32)}
.mm-in em{transform:rotateY(180deg);background:#fff;font-size:calc(var(--s) * .56);border:2px solid transparent}.mm-a .mm-in em{border-color:#27a35a;background:#dcf5e5}.mm-b .mm-in em{border-color:#1c78d0;background:#dcebfb}
.mm .ic{width:52px;height:52px;min-height:0;margin:0;padding:0;border:1px solid #8884;background:#8881;color:inherit;border-radius:50%;display:grid;place-items:center}.mm .ic.on{background:#1fae78;border-color:#1fae78;color:#fff}.mm .ic svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.gm .row2.mm-set{flex-direction:column;gap:8px}.mm-set small{opacity:.7}.mm-stake{display:flex;gap:6px;align-items:center;direction:ltr}.mm-stake input{width:88px;margin:0;text-align:center;border-radius:99px}.mm-stake button{min-height:0;width:auto;margin:0;padding:9px 18px;border-radius:99px;border:1px solid #8884;background:#8881;color:inherit}
.mm .voice{display:flex;gap:10px;justify-content:center}.mm small.wait{opacity:.7}` }));
  const FACES = ['🦊','🐼','🦁','🐙','🦋','🐢','🦒','🐳','🦉','🍓','🚀','🎸','⚓','🔑','⏳','🎲','🐸','🍉','⚽','🎈','🌵','🍄','🚲','☂️'];
  const SHAPE = { 16: 4, 24: 4, 30: 5, 48: 6 };
  const btn = (textContent, onclick, className = '') => h('button', { type: 'button', textContent, onclick, className });
  const rpc = async (name, args) => { const r = await sb.rpc(name, args); if (r.error) throw r.error; return r.data; };
  const fail = e => say(/رصيدك/.test(e?.message) ? 'رصيدك غير كاف' : 'تعذر بدء اللعبة');
  // ترتيب الأوراق لا يُرسل للهاتف، فقط الأوراق المكشوفة
  const COLS = 'id,x,o,stake,joined,pairs,faces,own,first,peek,turn,moves,done,winner,created_at';
  const get = async id => (await sb.from('memos').select(COLS).eq('id', id).single()).data;
  const pairGames = async u => (await sb.from('memos').select(COLS).or(`and(x.eq.${me.id},o.eq.${u.id}),and(x.eq.${u.id},o.eq.${me.id})`)).data || [];
  const invite = (u, id) => sb.from('messages').insert({ receiver: u.id, body: `🧠 لعبة الذاكرة #${id}` });
  const create = async (u, pairs, stake) => { const r = await rpc('memo_new', { friend: u.id, pairs, stake }); await invite(u, r.id); return r.id; };

  function setup(u) {
    let pairs = 8, stake = 0;
    const chips = h('div', { className: 'chips' }, ...[8, 12, 15, 24].map(v => btn(String(v * 2), e => { pairs = v; [...chips.children].forEach(c => c.classList.toggle('on', c === e.currentTarget)); }, v === pairs ? 'on' : '')));
    const inp = h('input', { type: 'number', value: 0, min: 0, max: 1000, step: 100 });
    const set = v => { stake = Math.max(0, Math.min(1000, Math.floor(+v || 0))); inp.value = stake; };
    inp.onchange = () => set(inp.value);
    const go = btn('ابدأ', async () => { go.disabled = true; try { set(inp.value); await open(u, await create(u, pairs, stake)); } catch (e) { go.disabled = false; fail(e); } }, 'cta');
    return h('div', { className: 'row2 mm-set' }, h('small', { textContent: 'عدد البطاقات' }), chips, h('small', { textContent: 'الرهان (كوين)' }),
      h('div', { className: 'mm-stake' }, btn('−', () => set(+inp.value - 100)), inp, btn('+', () => set(+inp.value + 100))), h('div', { className: 'chips' }, go));
  }

  // غرفة واحدة للصديقين: المايك يبقى شغالاً بين الجولات
  let room = null, screen = null;
  function join(u) {
    if (room?.u.id === u.id) return room;
    leaveRoom();
    const ch = sb.channel('memo:' + [me.id, u.id].sort().join(':'), { config: { presence: { key: me.id } } });
    ch.on('presence', { event: 'sync' }, () => screen?.presence());
    const voice = window.voiceKit(ch, me.id, u.id, me.id < u.id);
    voice.on('flip', p => screen?.id === p.id && screen.refresh());
    voice.on('next', p => screen && screen.id !== p.id && open(u, p.id).catch(fail));
    ch.subscribe(s => { if (s === 'SUBSCRIBED') { ch.track({}); voice.hello(); } });
    const watch = setInterval(() => { if (!document.querySelector('.mm')) leaveRoom(); }, 700);
    return room = { u, ch, voice, watch };
  }
  function leaveRoom() {
    if (!room) return;
    clearInterval(room.watch); room.voice.stop(); sb.removeChannel(room.ch); room = screen = null;
  }

  async function open(u, id) {
    stopRecording(false); leaveTyping(); chat = null; nav.hidden = true;
    let g = await get(id);
    // دخول صاحبك هو موافقته على الرهان
    if (g.o === me.id && !g.joined && !g.done) {
      if (g.stake && !confirm(`${L('سيتم خصم')} ${g.stake} ${L('كوين')}. ${L('متأكد؟')}`)) return openChat(u);
      try { await rpc('memo_join', { game: id }); } catch (e) { fail(e); return openChat(u); }
      g = await get(id);
    }
    const player = (user, label, first) => {
      const score = h('b', { className: 'score', textContent: '0' });
      const who = h('div', { className: 'who' }, pic(user.avatar), h('span', { dir: 'auto', textContent: label }));
      return { score, el: h('div', { className: 'p' }, ...(first ? [who, score] : [score, who])) };
    };
    const mine = player(me, L('أنا'), true), his = player(u, u.username, false), status = h('b');
    let busy = false, hide, seen = -1;
    const cards = g.faces.map((_, i) => {
      const c = h('button', { type: 'button', ariaLabel: String(i + 1), onclick: () => flip(i) });
      c.innerHTML = '<span class="mm-in"><i>♥</i><em></em></span>';
      return c;
    });
    const wait = h('small', { className: 'wait', textContent: 'بانتظار دخول صاحبك…' });
    const quit = btn('انسحب', async () => { try { await rpc('memo_quit', { game: id }); tell(); await refresh(); } catch { fail(); } });
    const again = btn('التالي', async () => {
      if (g.stake && !confirm(`${L('سيتم خصم')} ${g.stake} ${L('كوين')}. ${L('متأكد؟')}`)) return;
      again.disabled = true;
      try {
        // إذا سبقك صاحبك وبدأ جولة، ادخل إليها
        const newer = (await pairGames(u)).filter(r => r.id > id && !r.done).sort((a, b) => b.id - a.id)[0];
        const nid = newer?.id ?? await create(u, g.pairs, g.stake);
        room?.voice.tx('next', { id: nid }); await open(u, nid);
      } catch (e) { again.disabled = false; fail(e); }
    }, 'cta');
    const voiceRow = h('div', { className: 'voice' });
    const grid = h('div', { className: 'mm-grid' }, ...cards), bar = h('div', { className: 'bar' }, h('div', { className: 'chips' }, quit, again), voiceRow);
    const body = h('div', { className: 'mm' }, h('div', { className: 'players' }, mine.el, status, his.el),
      grid, wait, bar);
    show(h('div', {}, topBar('لعبة الذاكرة', () => openChat(u)), body));
    const { voice, ch } = join(u), here = () => u.id in ch.presenceState();
    voiceRow.append(voice.spk, voice.mic, voice.audio);
    [[mine, voice.myBadge], [his, voice.hisBadge]].forEach(([p, badge]) => { const img = p.el.querySelector('.who img'); const mk = h('span', { className: 'mk' }); img.replaceWith(mk); mk.append(img, badge); });
    // كل البطاقات تظهر في الشاشة بدون سحب: نحسب حجمها من المساحة المتاحة
    const fit = () => {
      if (!body.isConnected) return removeEventListener('resize', fit);
      const cols = SHAPE[cards.length] || 4, rows = cards.length / cols, gap = cards.length > 24 ? 5 : 8;
      const free = innerHeight - grid.getBoundingClientRect().top - scrollY - (body.getBoundingClientRect().bottom - grid.getBoundingClientRect().bottom) - 4;
      const w = Math.min((Math.min(body.clientWidth - 20, 380) - gap * (cols - 1)) / cols, (free - gap * (rows - 1)) / rows);
      const height = Math.min(w * 1.25, (free - gap * (rows - 1)) / rows);
      const size = Math.floor(Math.max(30, w));
      grid.style.cssText = `grid-template-columns:repeat(${cols},${size}px);grid-auto-rows:${Math.floor(Math.max(30, height))}px;gap:${gap}px;--s:${size}px`;
    };
    addEventListener('resize', fit);
    const tell = () => voice.tx('flip', { id });

    const face = (i, v, owner) => {
      const c = cards[i];
      if (v != null) c.querySelector('em').textContent = FACES[v];
      c.className = v == null ? '' : 'mm-up' + (owner ? (owner === me.id ? ' mm-a' : ' mm-b') : '');
    };
    const render = () => {
      const turn = !g.done && g.turn === me.id;
      clearTimeout(hide);
      g.faces.forEach((v, i) => face(i, v, g.own[i]));
      // ورقتان غير متطابقتين: تظهران لحظة ثم تنقلبان
      if (g.peek && !g.done) {
        const [a, b, va, vb] = g.peek; face(a, va); face(b, vb);
        hide = setTimeout(() => { face(a, null); face(b, null); }, seen === g.moves ? 0 : 1600);
      }
      seen = g.moves;
      mine.score.textContent = g.own.filter(x => x === me.id).length / 2;
      his.score.textContent = g.own.filter(x => x === u.id).length / 2;
      mine.el.classList.toggle('turn', turn);
      his.el.classList.toggle('turn', !g.done && !turn);
      his.el.classList.toggle('gone', !here());
      status.textContent = g.done ? L(!g.winner ? 'تعادل' : g.winner === me.id ? 'فزت 🎉' : 'فاز صاحبك') : L(turn ? 'دورك' : 'دور صاحبك…');
      if (g.stake) status.textContent += g.done ? (g.winner === me.id ? ` +${g.stake} ${L('كوين')}` : '') : ` · ${g.stake} ${L('كوين')}`;
      wait.hidden = g.done || (g.joined && here()); quit.hidden = g.done; again.hidden = !g.done;
      fit();
    };
    const refresh = async () => {
      const n = await get(id);
      if (n && body.isConnected && n.moves + n.done >= g.moves + g.done) { const changed = n.moves !== g.moves || n.done !== g.done || n.joined !== g.joined; g = n; if (changed) render(); }
    };
    async function flip(i) {
      if (busy || g.done || !g.joined || g.turn !== me.id || !here() || g.faces[i] != null) return;
      busy = true;
      try { await rpc('memo_flip', { game: id, card: i }); await refresh(); tell(); } catch { say('ليس دورك أو تعذرت الحركة'); }
      busy = false;
    }
    screen = { id, refresh, presence: () => { render(); refresh(); } };
    if (g.joined) tell();
    render();
    const timer = setInterval(() => { if (!body.isConnected) return clearInterval(timer); if (!g.done && (!g.joined || g.turn !== me.id)) refresh(); }, 2500);
  }

  async function log(u) {
    const rows = (await pairGames(u)).filter(r => r.done).sort((a, b) => b.created_at.localeCompare(a.created_at));
    const items = rows.map(r => h('div', { className: 'glog' }, h('b', { textContent: r.winner ? `🏆 ${L('الفائز')}: ${r.winner === me.id ? L('أنت') : u.username}` : L('تعادل') }),
      h('span', { dir: 'ltr', textContent: `${r.own.filter(x => x === me.id).length / 2} - ${r.own.filter(x => x === u.id).length / 2}` }),
      h('small', { textContent: new Date(r.created_at).toLocaleString(lang, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }) })));
    show(h('div', {}, topBar('لعبة الذاكرة', () => openChat(u)), h('div', { className: 'gm' }, ...(items.length ? items : [h('p', { textContent: L('لا توجد ألعاب بعد') })]))));
  }

  // بطاقة الدعوة في المحادثة
  let friend = null;
  const plain = bubble;
  bubble = (m, reacts = [], all = []) => {
    const p = plain(m, reacts, all), found = /^🧠 لعبة الذاكرة #(\d+)/.exec(m.body), u = friend;
    const text = found && u && [...p.childNodes].find(n => n.nodeType === 3 && n.data === m.body);
    if (!text) return p;
    const box = h('span', { className: 'gres' }, h('h4', { textContent: L('لعبة الذاكرة') }));
    p.classList.add('gcard'); text.replaceWith(box);
    get(Number(found[1])).then(g => {
      if (!g) return;
      if (g.done) return box.append(h('b', { textContent: g.winner ? `🏆 ${L('الفائز')}: ${g.winner === me.id ? L('أنت') : u.username}` : L('تعادل') }));
      const icon = h('i', { textContent: '🧠' });
      box.className = 'gc';
      box.replaceChildren(icon, h('span', {}, h('h4', { textContent: L('لعبة الذاكرة') }), h('small', { textContent: `${g.pairs * 2} ${L('بطاقة')}${g.stake ? ` · ${g.stake} ${L('كوين')}` : ''}` })),
        btn(L('دخول'), e => { e.stopPropagation(); open(u, g.id).catch(fail); }));
    });
    return p;
  };
  const chatOpen = openChat;
  openChat = u => { friend = u; chatOpen(u); };
  window.memoGame = { setup, log };
})();

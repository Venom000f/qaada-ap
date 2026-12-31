// المغامرة: لوحة لولبية فيها أسئلة التوافق وأكشن أو فيريتي، وأول من يصل للمركز يفوز
(() => {
  for (const [ar, fr, en, es] of [['المغامرة','L’aventure','The adventure','La aventura'], ['ارمِ النرد','Lancer le dé','Roll the die','Tirar el dado'], ['دورك','À vous','Your turn','Tu turno'], ['دور صاحبك…','À votre ami…','Friend’s turn…','Turno de tu amigo…'], ['أنا','Moi','Me','Yo'], ['اكتب جوابك…','Votre réponse…','Your answer…','Tu respuesta…'], ['إرسال','Envoyer','Send','Enviar'], ['خمّن جواب صاحبك','Devinez la réponse de votre ami','Guess your friend’s answer','Adivina la respuesta'], ['صاحبك يخمّنك، اكتب جوابك الحقيقي','Votre ami devine : écrivez la vraie réponse','Your friend is guessing: write your real answer','Tu amigo adivina: escribe la verdad'], ['بانتظار صاحبك…','En attente de votre ami…','Waiting for your friend…','Esperando a tu amigo…'], ['تطابق! تبقى مكانك','Pareil ! Vous restez','Match! You stay','¡Coinciden! Te quedas'], ['مختلف! القرار لصاحبك','Différent ! Votre ami décide','Different! Your friend decides','¡Distinto! Decide tu amigo'], ['نفس المعنى ✅','Même sens ✅','Same meaning ✅','Mismo sentido ✅'], ['غلط، يرجع ❌','Faux, il recule ❌','Wrong, go back ❌','Mal, retrocede ❌'], ['أكشن','Action','Dare','Reto'], ['فيريتي','Vérité','Truth','Verdad'], ['اختر','Choisissez','Choose','Elige'], ['صاحبك يختار…','Votre ami choisit…','Your friend is choosing…','Tu amigo elige…'], ['اكتب له سؤالاً','Posez-lui une question','Ask a question','Hazle una pregunta'], ['اكتب له تحدياً','Donnez-lui un défi','Give a dare','Ponle un reto'], ['🎲 اقتراح','🎲 Idée','🎲 Suggest','🎲 Idea'], ['صاحبك يكتب لك…','Votre ami vous écrit…','Your friend is writing…','Tu amigo escribe…'], ['جاوبت','J’ai répondu','I answered','Respondí'], ['سويت التحدي','Défi fait','Done it','Hecho'], ['صاحبك ينفّذ…','Votre ami le fait…','Your friend is on it…','Tu amigo lo hace…'], ['هل جاوب؟','A-t-il répondu ?','Did they answer?','¿Respondió?'], ['هل نفّذ التحدي؟','A-t-il fait le défi ?','Did they do it?','¿Cumplió el reto?'], ['نعم ✅','Oui ✅','Yes ✅','Sí ✅'], ['لا ❌','Non ❌','No ❌','No ❌'], ['ارجع للخلف','Reculez','Go back','Retrocede'], ['فزت 🎉','Gagné 🎉','You won 🎉','Ganaste 🎉'], ['فاز صاحبك','Votre ami a gagné','Your friend won','Ganó tu amigo'], ['انسحب','Abandonner','Resign','Rendirse'], ['ابدأ','Commencer','Start','Empezar'], ['دخول','Rejoindre','Join','Entrar'], ['الرهان (كوين)','Mise (coins)','Stake (coins)','Apuesta (monedas)'], ['كوين','coins','coins','monedas'], ['بانتظار دخول صاحبك…','En attente de votre ami…','Waiting for your friend to join…','Esperando a tu amigo…'], ['تعذر بدء اللعبة','Impossible de lancer la partie','Could not start the game','No se pudo iniciar la partida'], ['الفائز','Gagnant','Winner','Ganador'], ['أنت','Vous','You','Tú'], ['انتهت اللعبة','Partie terminée','Game over','Partida terminada']]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }
  // أسئلة عن الطرف الذي ليس عليه الدور
  const QUESTIONS = [['ما أكلة صاحبك المفضلة؟','Le plat préféré de votre ami ?','Your friend’s favourite food?','¿Comida favorita de tu amigo?'], ['ما لونه المفضل؟','Sa couleur préférée ?','Their favourite colour?','¿Su color favorito?'], ['أين يحب أن يسافر؟','Où aimerait-il voyager ?','Where would they love to travel?','¿A dónde le gustaría viajar?'], ['ما مشروبه المفضل؟','Sa boisson préférée ?','Their favourite drink?','¿Su bebida favorita?'], ['ما فريقه المفضل؟','Son équipe préférée ?','Their favourite team?','¿Su equipo favorito?'], ['ما أكثر شيء يزعجه؟','Qu’est-ce qui l’énerve le plus ?','What annoys them most?','¿Qué le molesta más?'], ['ما فصله المفضل؟','Sa saison préférée ?','Their favourite season?','¿Su estación favorita?'], ['ما حيوانه المفضل؟','Son animal préféré ?','Their favourite animal?','¿Su animal favorito?'], ['ماذا يفعل أول ما يستيقظ؟','Sa première chose au réveil ?','First thing they do after waking?','¿Qué hace al despertar?'], ['ما مهنة أحلامه؟','Le métier de ses rêves ?','Their dream job?','¿Su trabajo soñado?']];
  const IDEAS = { truth: [['ما أكثر موقف أحرجك؟','Votre moment le plus gênant ?','Your most embarrassing moment?','¿Tu momento más vergonzoso?'], ['ما أول انطباع أخذته عني؟','Votre première impression de moi ?','Your first impression of me?','¿Tu primera impresión de mí?'], ['متى آخر مرة كذبت عليّ؟','Votre dernier mensonge envers moi ?','When did you last lie to me?','¿Cuándo me mentiste por última vez?'], ['ما الشيء الذي تتمنى تغيّره فيّ؟','Que changeriez-vous chez moi ?','What would you change about me?','¿Qué cambiarías de mí?']], dare: [['غنِّ مقطعاً في المايك','Chantez un passage au micro','Sing a line on the mic','Canta un trozo al micro'], ['قلّد صوت حيوان','Imitez un animal','Imitate an animal','Imita a un animal'], ['قل نكتة وأضحكني','Faites-moi rire avec une blague','Make me laugh with a joke','Hazme reír con un chiste'], ['امدحني عشر ثوانٍ بدون توقف','Complimentez-moi 10 secondes sans pause','Praise me for 10 seconds nonstop','Halágame 10 segundos sin parar']] };
  const loc = t => t[{ fr: 1, en: 2, es: 3 }[lang] || 0];
  const END = 35;
  // طريق متعرج يدور حول الكرة السحرية: مواقع المربعات بمسافات متساوية (لوحة 320×320)
  const PATH = (() => {
    const pts = Array.from({ length: 700 }, (_, i) => {
      const t = i / 699, a = Math.PI * .75 + t * Math.PI * 2 * 1.62, r = 147 - 50 * t + 3.5 * Math.sin(t * Math.PI * 15);
      const bend = v => Math.sign(v) * Math.abs(v) ** .78;
      return [160 + r * bend(Math.cos(a)), 160 + r * bend(Math.sin(a))];
    });
    let len = 0; const at = pts.map((p, i) => len += i ? Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0);
    return { step: len / (END - 1), line: pts.map(p => p.map(v => v.toFixed(1)).join()).join(' '), spots: Array.from({ length: END }, (_, i) => pts[at.findIndex(v => v >= len * i / (END - 1) - .01)]) };
  })();
  document.head.append(h('style', { textContent: `.av-g{padding:4px 10px 8px;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;justify-items:center;text-align:center}.av-g [hidden]{display:none!important}
.av-g .players{width:100%;max-width:380px;display:flex;justify-content:space-between;align-items:center;gap:6px}.av-g .players>b{flex:1;min-width:0}.av-g .who{display:grid;justify-items:center;gap:2px;font-size:.8rem}
.av-g .who img{width:50px;height:50px;border-radius:50%;object-fit:cover;border:3px solid transparent}.av-g .turn img{border-color:#ffd54a;box-shadow:0 0 16px #ffd54a99}.av-g .gone img,.av-g .gone .vb{visibility:hidden}
.av-board{position:relative;width:min(100%,360px,max(270px,calc(100dvh - 420px)));aspect-ratio:1;container-type:inline-size;direction:ltr;border-radius:28px;background:radial-gradient(circle at 50% 50%,#1d5a46,#0a211b 72%);border:2px solid #e6c065aa}
.av-board svg{position:absolute;inset:0;width:100%;height:100%}.av-board polyline{fill:none;stroke-linecap:round;stroke-linejoin:round}
.av-c{position:absolute;width:8.4%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;color:#5a461b;display:grid;place-items:center;font-size:2.7cqw;font-weight:700}
.av-c:first-of-type{background:#7fe0b6}.av-c{z-index:1}
.av-c .tok,.av-orb .tok{position:absolute;width:125%;height:125%;border-radius:50%;border:2px solid #12b886;object-fit:cover;z-index:3;animation:avpop .3s}.av-c .tok.him,.av-orb .tok.him{border-color:#ff5c93}.av-c .tok+.tok{translate:32% 32%}@keyframes avpop{from{scale:1.8;opacity:0}}
.av-orb{position:absolute;left:25%;top:25%;width:50%;height:50%;border-radius:50%;background:radial-gradient(circle at 34% 26%,#4a5560,#0b0d10 38%,#000 75%);border:3px solid #e6c065;box-shadow:0 0 22px #e6c06599,inset 0 0 24px #7fe0b633;color:#fff;display:grid;place-content:center;justify-items:center;gap:1.2cqw;padding:3cqw;box-sizing:border-box;overflow:hidden;line-height:1.35;direction:rtl}
.av-orb i.big{font-size:12cqw;font-style:normal}.av-orb b{font-size:4.3cqw;max-width:40cqw;overflow-wrap:anywhere}.av-orb small{font-size:3.3cqw;opacity:.75}.av-orb.shuffle{animation:avglow .3s infinite alternate}@keyframes avglow{to{box-shadow:0 0 36px #e6c065,inset 0 0 30px #7fe0b688}}.av-orb .tok{position:static;width:13cqw;height:13cqw}.av-orb .toks{display:flex;gap:2cqw}
.av-panel{width:100%;max-width:380px;min-height:104px;display:grid;gap:6px;justify-items:center;align-content:center;padding:10px;border-radius:18px;border:1.5px solid #e6c065aa;background:#e6c06514;box-sizing:border-box}
.av-panel input{width:100%;margin:0;border-radius:99px;text-align:center}.av-panel .ans{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}.av-panel .ans span{padding:5px 14px;border-radius:99px;background:#8883}
.av-die{width:21cqw;height:21cqw;border-radius:4.5cqw;background:#fff;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:2.6cqw;box-sizing:border-box}.av-die i{width:4.2cqw;height:4.2cqw;border-radius:50%;place-self:center}.av-die i.on{background:#122019}.av-die.spin{animation:avroll .45s linear infinite}@keyframes avroll{25%{rotate:90deg;scale:.8}50%{rotate:180deg;scale:1.1}75%{rotate:270deg;scale:.85}to{rotate:360deg;scale:1}}.av-orb i.num{font-size:15cqw;font-style:normal;font-weight:800;color:#e6c065;line-height:1}
.av-g .bar{display:flex;gap:10px;align-items:center;justify-content:center}.av-g .voice{display:flex;gap:10px}.av-g .ic{width:48px;height:48px;min-height:0;margin:0;padding:0;border:1px solid #8884;background:#8881;color:inherit;border-radius:50%;display:grid;place-items:center}.av-g .ic.on{background:#1fae78;border-color:#1fae78;color:#fff}.av-g .ic svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}` }));
  const btn = (textContent, onclick, className = '') => h('button', { type: 'button', textContent, onclick, className });
  const rpc = async (name, args) => { const r = await sb.rpc(name, args); if (r.error) throw r.error; return r.data; };
  const fail = e => say(/رصيدك/.test(e?.message) ? 'رصيدك غير كاف' : 'تعذر بدء اللعبة');
  const get = async id => (await sb.from('adventures').select('*').eq('id', id).single()).data;
  const invite = (u, id) => sb.from('messages').insert({ receiver: u.id, body: `🗺️ المغامرة #${id}` });

  function setup(u) {
    let stake = 0;
    const inp = h('input', { type: 'number', value: 0, min: 0, max: 1000, step: 100 });
    const set = v => { stake = Math.max(0, Math.min(1000, Math.floor(+v || 0))); inp.value = stake; };
    const go = btn('ابدأ', async () => { go.disabled = true; try { set(inp.value); const r = await rpc('adv_new', { friend: u.id, stake }); await invite(u, r.id); await open(u, r.id); } catch (e) { go.disabled = false; fail(e); } }, 'cta');
    return h('div', { className: 'row2 mm-set' }, h('small', { textContent: 'الرهان (كوين)' }), h('div', { className: 'mm-stake' }, btn('−', () => set(+inp.value - 100)), inp, btn('+', () => set(+inp.value + 100))), h('div', { className: 'chips' }, go));
  }

  let room = null, screen = null;
  function join(u) {
    if (room?.u.id === u.id) return room;
    leaveRoom();
    const ch = sb.channel('adv:' + [me.id, u.id].sort().join(':'), { config: { presence: { key: me.id } } });
    ch.on('presence', { event: 'sync' }, () => screen?.presence());
    const voice = window.voiceKit(ch, me.id, u.id, me.id < u.id);
    voice.on('step', p => screen?.id === p.id && screen.refresh());
    ch.subscribe(s => { if (s === 'SUBSCRIBED') { ch.track({}); voice.hello(); } });
    const watch = setInterval(() => { if (!document.querySelector('.av-g')) leaveRoom(); }, 700);
    return room = { u, ch, voice, watch };
  }
  function leaveRoom() {
    if (!room) return;
    clearInterval(room.watch); room.voice.stop(); sb.removeChannel(room.ch); room = screen = null;
  }

  async function open(u, id) {
    stopRecording(false); leaveTyping(); chat = null; nav.hidden = true;
    let g = await get(id);
    if (g.o === me.id && !g.joined && !g.done) {
      if (g.stake && !confirm(`${L('الرهان (كوين)')}: ${g.stake}`)) return openChat(u);
      try { await rpc('adv_join', { game: id }); } catch (e) { fail(e); return openChat(u); }
      g = await get(id);
    }
    const iAmX = g.x === me.id;
    const player = (user, label) => { const img = pic(user.avatar); return { img, el: h('div', { className: 'who' }, img, h('span', { dir: 'auto', textContent: label })) }; };
    const mine = player(me, L('أنا')), his = player(u, u.username), status = h('b');
    const cells = PATH.spots.map(([x, y], i) => {
      const c = h('div', { className: 'av-c', textContent: i ? '' : '▶' }); c.style.left = x / 3.2 + '%'; c.style.top = y / 3.2 + '%'; return c;
    });
    const orb = h('div', { className: 'av-orb' });
    const road = document.createElement('div');
    const road_ = (color, width, more = '') => `<polyline points="${PATH.line}" stroke="${color}" stroke-width="${width}" ${more}/>`;
    road.innerHTML = `<svg viewBox="0 0 320 320">${road_('#e6c065', 25)}${road_('#f1e4bd', 22)}${road_('#8a6f36', 22, `style="stroke-linecap:butt" stroke-dasharray="1.6 ${PATH.step - 1.6}" stroke-dashoffset="${-PATH.step / 2}"`)}</svg>`;
    const tokMe = pic(me.avatar), tokHim = pic(u.avatar); tokMe.classList.add('tok'); tokHim.classList.add('tok', 'him');
    const die = h('div', { className: 'av-die' }, ...Array.from({ length: 9 }, () => h('i')));
    const panel = h('div', { className: 'av-panel' }), voiceRow = h('div', { className: 'voice' });
    const quit = btn('انسحب', () => act('adv_quit', {}));
    const body = h('div', { className: 'av-g' }, h('div', { className: 'players' }, mine.el, status, his.el),
      h('div', { className: 'av-board' }, road.firstChild, ...cells, orb), panel, h('div', { className: 'bar' }, h('div', { className: 'chips' }, quit), voiceRow));
    show(h('div', {}, topBar('المغامرة', () => openChat(u)), body));
    const { voice, ch } = join(u), here = () => u.id in ch.presenceState();
    voiceRow.append(voice.spk, voice.mic, voice.audio);
    for (const [p, badge] of [[mine, voice.myBadge], [his, voice.hisBadge]]) { const mk = h('span', { className: 'mk' }); p.img.replaceWith(mk); mk.append(p.img, badge); }
    let shown = '', busy = false;
    const act = async (name, args) => {
      if (busy) return; busy = true;
      try { await rpc(name, { game: id, ...args }); await refresh(); voice.tx('step', { id }); } catch (e) { fail(e); }
      busy = false;
    };
    const face = n => { const on = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]][n]; [...die.children].forEach((d, i) => d.className = on.includes(i) ? 'on' : ''); };
    const field = (label, send, extra) => {
      const input = h('input', { placeholder: L('اكتب جوابك…'), maxLength: 120, dir: 'auto' });
      const ok = btn('إرسال', () => input.value.trim() && send(input.value.trim()), 'cta');
      return [h('b', { textContent: label }), input, h('div', { className: 'chips' }, ok, ...(extra ? [btn('🎲 اقتراح', () => input.value = extra())] : []))];
    };
    const wait = t => h('span', { textContent: t });
    function drawPanel() {
      const my = g.turn === me.id, answered = iAmX ? g.xdone : g.odone;
      if (g.done) return [h('b', { textContent: g.winner === me.id ? 'فزت 🎉' : 'فاز صاحبك' }), g.stake && g.winner === me.id ? wait(`+${g.stake} ${L('كوين')}`) : ''];
      if (!g.joined || !here()) return [wait('بانتظار دخول صاحبك…')];
      if (g.phase === 'roll') return my ? [h('div', { className: 'chips' }, btn('ارمِ النرد', () => act('adv_roll', {}), 'cta'))] : [wait('دور صاحبك…')];
      if (g.phase === 'answer') {
        if (answered) return [wait('بانتظار صاحبك…')];
        return [...field(my ? 'خمّن جواب صاحبك' : 'صاحبك يخمّنك، اكتب جوابك الحقيقي', t => act('adv_answer', { answer: t }))];
      }
      if (g.phase === 'reveal') {
        const guess = g.turn === g.x ? g.xa : g.oa, real = g.turn === g.x ? g.oa : g.xa;
        return [h('div', { className: 'ans' }, h('span', { dir: 'auto', textContent: (my ? L('أنا') : u.username) + ': ' + guess }), h('span', { dir: 'auto', textContent: (my ? u.username : L('أنا')) + ': ' + real })),
          ...(g.match ? [wait('تطابق! تبقى مكانك')] : my ? [wait('مختلف! القرار لصاحبك')] : [h('div', { className: 'chips' }, btn('نفس المعنى ✅', () => act('adv_judge', { ok: true }), 'cta'), btn('غلط، يرجع ❌', () => act('adv_judge', { ok: false })))])];
      }
      const dare = g.kind === 'dare';
      if (g.phase === 'choose') return my ? [h('b', { textContent: 'اختر' }), h('div', { className: 'chips' }, btn('أكشن', () => act('adv_choose', { kind: 'dare' }), 'cta'), btn('فيريتي', () => act('adv_choose', { kind: 'truth' }), 'cta'))] : [wait('صاحبك يختار…')];
      if (g.phase === 'ask') return my ? [h('b', { textContent: dare ? 'أكشن' : 'فيريتي' }), wait('صاحبك يكتب لك…')] : field(dare ? 'اكتب له تحدياً' : 'اكتب له سؤالاً', t => act('adv_ask', { task: t }), () => loc(IDEAS[g.kind][Math.floor(Math.random() * IDEAS[g.kind].length)]));
      if (g.phase === 'do') {
        if (!my) return [wait('صاحبك ينفّذ…')];
        if (dare) return [h('div', { className: 'chips' }, btn('سويت التحدي', () => act('adv_reply', { reply: '' }), 'cta'))];
        return [...field('', t => act('adv_reply', { reply: t }))];
      }
      return [g.reply ? h('span', { dir: 'auto', textContent: '💬 ' + g.reply }) : '', ...(my ? [wait('بانتظار صاحبك…')] : [h('span', { textContent: dare ? 'هل نفّذ التحدي؟' : 'هل جاوب؟' }), h('div', { className: 'chips' }, btn('نعم ✅', () => act('adv_judge', { ok: true }), 'cta'), btn('لا ❌', () => act('adv_judge', { ok: false })))])];
    }
    // الكرة السوداء تعرض ما طاح لك
    const big = t => h('i', { className: 'big', textContent: t });
    function orbParts() {
      if (g.done) return [big('🏆'), h('b', { textContent: g.winner === me.id ? 'فزت 🎉' : 'فاز صاحبك' })];
      if (g.phase === 'roll') { face(g.dice || 6); return [die, h('small', { textContent: g.dice && g.last === 'free' ? '🍀 استراحة' : 'المغامرة' })]; }
      if (g.phase === 'answer' || g.phase === 'reveal') return [big('❓'), h('b', { textContent: loc(QUESTIONS[g.q]) })];
      if (g.phase === 'choose') return [big('🎭'), h('b', { textContent: `${L('أكشن')} / ${L('فيريتي')}` })];
      if (g.phase === 'ask') return [big(g.kind === 'dare' ? '🔥' : '💬'), h('b', { textContent: g.kind === 'dare' ? 'أكشن' : 'فيريتي' })];
      return [big(g.kind === 'dare' ? '🔥' : '💬'), h('b', { dir: 'auto', textContent: g.task })];
    }
    let moving = false, rolled = null;
    const at = [null, null];
    const wait_ = ms => new Promise(r => setTimeout(r, ms * (window.avSpeed || 1)));
    const spots = () => [iAmX ? g.px : g.po, iAmX ? g.po : g.px];
    const place = (i, pos) => {
      const tok = [tokMe, tokHim][i]; at[i] = pos;
      // المربع 35 هو الكرة نفسها: من يصل إليها يفوز
      const home = pos < END ? cells[pos] : orb; if (tok.parentNode !== home) home.append(tok);
    };
    // الشخصية تقفز مربعاً مربعاً
    const hop = async (i, to) => {
      while (at[i] !== to && body.isConnected) {
        place(i, at[i] + Math.sign(to - at[i]));
        [tokMe, tokHim][i].animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-110%) scale(1.35)' }, { transform: 'translateY(0)' }], { duration: 340 * (window.avSpeed || 1), easing: 'ease-in-out' });
        await wait_(380);
      }
    };
    const throwDie = async () => {
      orb.replaceChildren(die); die.classList.add('spin');
      for (let n = 0; n < 16; n++) { face(1 + Math.floor(Math.random() * 6)); await wait_(110); }
      die.classList.remove('spin'); face(g.dice);
      orb.replaceChildren(die, h('i', { className: 'num', textContent: String(g.dice) })); await wait_(1500);
    };
    // خمس ثوانٍ تقريباً، تبطؤ شيئاً فشيئاً قبل أن تتوقف
    const shuffle = async () => {
      orb.classList.add('shuffle');
      for (let ms = 90, total = 0, n = 0; total < 5000; total += ms, ms *= 1.09, n++) { orb.replaceChildren(big(['❓', '🎭', '🍀'][n % 3])); await wait_(ms); }
      orb.classList.remove('shuffle');
    };
    const play = async () => {
      moving = true; panel.style.visibility = 'hidden';
      const fresh = g.spin !== rolled; rolled = g.spin;
      if (fresh) await throwDie();
      const to = spots();
      for (const i of [0, 1]) await hop(i, to[i]);
      if (fresh && !g.done) await shuffle();
      moving = false; panel.style.visibility = ''; shown = '';
      if (body.isConnected) render();
    };
    const render = () => {
      if (moving) return;
      const my = g.turn === me.id;
      tokHim.hidden = !here(); his.el.classList.toggle('gone', !here());
      mine.el.classList.toggle('turn', !g.done && my); his.el.classList.toggle('turn', !g.done && !my);
      status.textContent = (g.done ? L('انتهت اللعبة') : L(my ? 'دورك' : 'دور صاحبك…')) + (g.stake ? ` · ${g.stake} ${L('كوين')}` : '');
      quit.hidden = g.done;
      // لا نعيد رسم اللوحة السفلية إلا عند تغيّر شيء، حتى لا يضيع ما تكتبه
      // جواب صاحبك لا يعيد رسم لوحتك
      const key = JSON.stringify([g.phase, g.turn, g.spin, g.done, g.joined, here(), iAmX ? g.xdone : g.odone]);
      if (key !== shown) {
        shown = key; panel.replaceChildren(...drawPanel().filter(x => x));
        const to = spots();
        if (rolled === null) { rolled = g.spin; to.forEach((p, i) => place(i, p)); }
        else if (g.spin !== rolled || to.some((p, i) => p !== at[i])) return void play();
        orb.replaceChildren(...orbParts(), ...[tokMe, tokHim].filter((t, i) => at[i] >= END));
        if (g.phase === 'reveal' && g.match && !g.done) setTimeout(() => body.isConnected && act('adv_next', {}), 4000);
      }
    };
    const refresh = async () => { const n = await get(id); if (n && body.isConnected) { g = n; render(); } };
    screen = { id, refresh, presence: () => { render(); refresh(); } };
    render(); voice.tx('step', { id });
    const timer = setInterval(() => { if (!body.isConnected) return clearInterval(timer); if (!g.done) refresh(); }, 2500);
  }

  async function log(u) {
    const r = await sb.from('adventures').select('*').eq('done', true);
    if (r.error) throw r.error;
    let mine = 0, his = 0;
    const items = (r.data || []).filter(g => g.winner && [g.x, g.o].includes(u.id) && [g.x, g.o].includes(me.id))
      .sort((a, b) => a.created_at.localeCompare(b.created_at)).map(g => {
        if (g.winner === me.id) mine++; else his++;
        return h('div', { className: 'glog' }, h('b', { textContent: `🏆 ${L('الفائز')}: ${g.winner === me.id ? L('أنت') : u.username}` }),
          h('span', { dir: 'ltr', textContent: `${mine} - ${his}` }),
          h('small', { textContent: [g.stake ? `${g.stake} ${L('كوين')}` : '', new Date(g.created_at).toLocaleString(lang, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })].filter(Boolean).join(' · ') }));
      }).reverse();
    show(h('div', {}, topBar('المغامرة', () => openChat(u)), h('div', { className: 'gm' }, ...(items.length ? items : [h('p', { textContent: L('لا توجد ألعاب بعد') })]))));
  }

  // بطاقة الدعوة في المحادثة
  let friend = null;
  const plain = bubble;
  bubble = (m, reacts = [], all = []) => {
    const p = plain(m, reacts, all), found = /^🗺️ المغامرة #(\d+)/.exec(m.body), u = friend;
    const text = found && u && [...p.childNodes].find(n => n.nodeType === 3 && n.data === m.body);
    if (!text) return p;
    const box = h('span', { className: 'gres' }, h('h4', { textContent: L('المغامرة') }));
    p.classList.add('gcard'); text.replaceWith(box);
    get(Number(found[1])).then(g => {
      if (!g) return;
      if (g.done) return box.append(h('b', { textContent: g.winner ? `🏆 ${L('الفائز')}: ${g.winner === me.id ? L('أنت') : u.username}` : L('انتهت اللعبة') }));
      box.className = 'gc';
      box.replaceChildren(h('i', { textContent: '🗺️' }), h('span', {}, h('h4', { textContent: L('المغامرة') }), h('small', { textContent: g.stake ? `${g.stake} ${L('كوين')}` : '' })),
        btn(L('دخول'), e => { e.stopPropagation(); open(u, g.id).catch(fail); }));
    });
    return p;
  };
  const chatOpen = openChat;
  openChat = u => { friend = u; chatOpen(u); };
  window.advGame = { setup, log };
})();

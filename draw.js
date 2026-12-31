// ارسم وخمّن
(() => {
  const WORDS = [['شمس','soleil','sun','sol'],['بيت','maison','house','casa'],['سمكة','poisson','fish','pez'],['شجرة','arbre','tree','árbol'],['سيارة','voiture','car','coche'],['قلب','coeur','heart','corazón'],['دراجة','vélo','bicycle','bicicleta'],['مظلة','parapluie','umbrella','paraguas'],['طائرة','avion','plane','avión'],
    // من 9: سهل (20) ثم متوسط (20) ثم صعب (20): حيوانات وأدوات وأثاث وجماد
    ['زرافة','girafe','giraffe','jirafa'],['سلحفاة','tortue','turtle','tortuga'],['أخطبوط','pieuvre','octopus','pulpo'],['فراشة','papillon','butterfly','mariposa'],['حلزون','escargot','snail','caracol'],['مطرقة','marteau','hammer','martillo'],['مقص','ciseaux','scissors','tijeras'],['سلم','échelle','ladder','escalera'],['مفتاح','clé','key','llave'],['مكنسة','balai','broom','escoba'],['كرسي','chaise','chair','silla'],['طاولة','table','table','mesa'],['سرير','lit','bed','cama'],['مصباح','lampe','lamp','lámpara'],['نظارة','lunettes','glasses','gafas'],['ساعة','horloge','clock','reloj'],['شمعة','bougie','candle','vela'],['مقلاة','poêle','pan','sartén'],['حقيبة','sac','bag','bolso'],['هاتف','téléphone','phone','teléfono'],['كنغر','kangourou','kangaroo','canguro'],['بطريق','pingouin','penguin','pingüino'],['تمساح','crocodile','crocodile','cocodrilo'],['قنفذ','hérisson','hedgehog','erizo'],['خفاش','chauve-souris','bat','murciélago'],['جمل','chameau','camel','camello'],['عقرب','scorpion','scorpion','escorpión'],['منشار','scie','saw','sierra'],['مفك','tournevis','screwdriver','destornillador'],['مثقاب','perceuse','drill','taladro'],['فأس','hache','axe','hacha'],['صنارة','canne à pêche','fishing rod','caña de pescar'],['خزانة','armoire','wardrobe','armario'],['أريكة','canapé','sofa','sofá'],['مرآة','miroir','mirror','espejo'],['رف','étagère','shelf','estante'],['بوصلة','boussole','compass','brújula'],['مكواة','fer à repasser','iron','plancha'],['مرساة','ancre','anchor','ancla'],['ميزان','balance','scale','balanza'],['حرباء','caméléon','chameleon','camaleón'],['قنديل البحر','méduse','jellyfish','medusa'],['طاووس','paon','peacock','pavo real'],['فرس النهر','hippopotame','hippopotamus','hipopótamo'],['وحيد القرن','rhinocéros','rhinoceros','rinoceronte'],['سنجاب','écureuil','squirrel','ardilla'],['نعامة','autruche','ostrich','avestruz'],['كماشة','pince','pliers','alicates'],['عربة يد','brouette','wheelbarrow','carretilla'],['مجرفة','pelle','shovel','pala'],['كرسي هزاز','chaise à bascule','rocking chair','mecedora'],['مدفأة','cheminée','fireplace','chimenea'],['ثريا','lustre','chandelier','candelabro'],['منظار','jumelles','binoculars','prismáticos'],['ساعة رملية','sablier','hourglass','reloj de arena'],['مظلة هبوط','parachute','parachute','paracaídas'],['منارة','phare','lighthouse','faro'],['طاحونة هوائية','moulin à vent','windmill','molino de viento'],['مجهر','microscope','microscope','microscopio'],['غواصة','sous-marin','submarine','submarino']];
  for (const [ar, fr, en, es] of [['ارسم وخمّن','Dessine et devine','Draw and guess','Dibuja y adivina'], ['سهل','Facile','Easy','Fácil'], ['متوسط','Moyen','Medium','Medio'], ['صعب','Difficile','Hard','Difícil'], ['ثانية','s','s','s'], ['محاولات','essais','tries','intentos'], ['ابدأ','Commencer','Start','Empezar'], ['انتهيت','Terminé','Done','Listo'], ['ارسم','Dessinez','Draw','Dibuja'], ['خمّن','Deviner','Guess','Adivinar'], ['اكتب تخمينك…','Votre réponse…','Your guess…','Tu respuesta…'], ['خطأ، حاول','Faux, réessayez','Wrong, try again','Mal, intenta otra vez'], ['بانتظار التخمين','En attente de la réponse','Waiting for the guess','Esperando respuesta'], ['ما خمّنها','Pas trouvé','Not guessed','No acertado'], ['انتهت اللعبة','Partie terminée','Game over','Partida terminada'], ['الفائز','Gagnant','Winner','Ganador'], ['أنت','Vous','You','Tú'], ['انسحب','Abandonner','Resign','Rendirse'], ['ابدأ الرسم','Commencer à dessiner','Start drawing','Empezar a dibujar'], ['التالي','Suivant','Next','Siguiente'], ['بانتظار أن يبدأ صاحبك الجولة التالية','En attente de la manche suivante','Waiting for your friend to start the next round','Esperando la siguiente ronda'], ['وصلت الفكرة','Idée transmise','The idea got through','La idea llegó'], ['إجابات صاحبك','Réponses de votre ami','Your friend’s answers','Respuestas de tu amigo'], ['إجاباتك','Vos réponses','Your answers','Tus respuestas'], ['بانتظار الرسم','En attente du dessin','Waiting for the drawing','Esperando el dibujo'], ['بانتظار دخول صاحبك…','En attente de votre ami…','Waiting for your friend to join…','Esperando a tu amigo…'], ['دخول','Rejoindre','Join','Entrar']]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }
  document.head.append(h('style', { textContent: `.dr{padding:8px 14px 40px;display:grid;grid-template-columns:minmax(0,1fr);gap:10px;justify-items:center;text-align:center}.dr [hidden]{display:none!important}
.dr .pad{position:relative;width:100%;max-width:380px;overflow:hidden;border-radius:24px}.dr canvas{display:block;width:100%;background:#fff;touch-action:none}.dr .pen{position:absolute;font-size:46px;line-height:1;pointer-events:none;transform:translate(-45%,-6%)}
.dr .said{width:100%;display:flex;flex-wrap:wrap;gap:6px;justify-content:center}.dr .said:empty{display:none}.dr .said small{width:100%;opacity:.65}.dr .said span{padding:5px 14px;border-radius:99px;border:1.5px solid #e5484d;background:#e5484d22}.dr .said span.ok{border-color:#27a35a;background:#27a35a33}.dr .voice{display:flex;gap:10px;justify-content:center}.dr .gone img{visibility:hidden}.dr small.wait{opacity:.7}.chips button.cta:disabled{opacity:.45}
.chips{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.chips button{min-height:0;width:auto;margin:0;padding:7px 14px;border-radius:99px;border:1px solid #8885;background:#8881;color:inherit}.chips button.on,.chips button.cta{background:#e6c065;color:#122019;font-weight:700}.chips button.cta{padding:10px 30px;opacity:1}
.chips .c{width:30px;height:30px;padding:0}.chips .c.picked{outline:3px solid #e6c065;outline-offset:2px}.dr .pls{width:100%;display:flex;justify-content:space-between;align-items:center}.dr .pls span{display:flex;gap:8px;align-items:center}.dr .pls .av{width:52px;height:52px}.dr .pls b.n{padding:4px 12px;border-radius:99px;border:1.5px solid #27a35a;background:#27a35a26}` }));
  const btn = (textContent, onclick, className = '') => h('button', { type: 'button', textContent, onclick, className });
  const rpc = async (name, args) => { const r = await sb.rpc(name, args); if (r.error) throw r.error; return r.data; };
  const fail = () => say('تعذر بدء اللعبة');
  const COLS = 'id,drawer,guesser,level,secs,tries,used,strokes,done,winner,created_at';
  const get = async id => (await sb.from('draws').select(COLS).eq('id', id).single()).data;
  const pair = async u => (await sb.from('draws').select(COLS).or(`and(drawer.eq.${me.id},guesser.eq.${u.id}),and(drawer.eq.${u.id},guesser.eq.${me.id})`)).data || [];
  const word = async id => { const w = await rpc('draw_word', { game: id }); return w == null ? '' : WORDS[w][{ fr: 1, en: 2, es: 3 }[lang] || 0]; };
  const paint = (x, s) => { x.lineCap = x.lineJoin = 'round'; x.strokeStyle = s.c; x.lineWidth = s.c === '#ffffff' ? 36 : 8; x.beginPath(); x.moveTo(s.p[0], s.p[1]); for (let i = 0; i < s.p.length; i += 2) x.lineTo(s.p[i], s.p[i + 1]); x.stroke(); };

  const invite = (u, id) => sb.from('messages').insert({ receiver: u.id, body: `🎨 ارسم وخمّن #${id}` });

  function setup(u) {
    const opt = { lvl: 0, secs: 60, tries: 3 }, box = h('div', { className: 'row2' });
    box.style.flexDirection = 'column';
    const row = (key, list) => { const r = h('div', { className: 'chips' }, ...list.map(([v, t]) => btn(t, e => { opt[key] = v; [...r.children].forEach(c => c.classList.toggle('on', c === e.currentTarget)); }, opt[key] === v ? 'on' : ''))); return r; };
    const go = btn('ابدأ', async () => { go.disabled = true; try { const r = await rpc('draw_new', { friend: u.id, lvl: opt.lvl, secs: opt.secs, tries: opt.tries }); await invite(u, r.id); await open(u, r.id); } catch { go.disabled = false; fail(); } }, 'cta');
    box.append(row('lvl', [[0, 'سهل'], [1, 'متوسط'], [2, 'صعب']]), row('secs', [30, 60, 90].map(v => [v, `${v} ${L('ثانية')}`])), row('tries', [1, 3, 5].map(v => [v, `${v} ${L('محاولات')}`])), h('div', { className: 'chips' }, go));
    return box;
  }

  // غرفة واحدة للصديقين: المايك يبقى شغالاً بين الجولات
  let room = null, screen = null;
  function join(u) {
    if (room?.u.id === u.id) return room;
    leaveRoom();
    const ch = sb.channel('draw:' + [me.id, u.id].sort().join(':'), { config: { presence: { key: me.id } } });
    ch.on('presence', { event: 'sync' }, () => screen?.presence());
    const voice = window.voiceKit(ch, me.id, u.id, me.id < u.id);
    voice.on('turn', p => screen?.id === p.id && screen.turn(p));
    voice.on('next', p => screen && screen.id !== p.id && open(u, p.id).catch(fail));
    ch.subscribe(s => { if (s === 'SUBSCRIBED') { ch.track({}); voice.hello(); } });
    const watch = setInterval(() => { if (!document.querySelector('.dr')) leaveRoom(); }, 700);
    return room = { u, ch, voice, watch };
  }
  function leaveRoom() {
    if (!room) return;
    clearInterval(room.watch); room.voice.stop(); sb.removeChannel(room.ch); room = screen = null;
  }

  // إجابات المخمّن محفوظة حتى يشوفها الرسام ولو دخل متأخراً
  const answers = async id => (await sb.from('draws').select('said').eq('id', id).single()).data?.said || [];

  async function open(u, id) {
    stopRecording(false); leaveTyping(); chat = null; nav.hidden = true;
    const g = await get(id), drawer = g.drawer === me.id;
    const status = h('b'), cv = h('canvas', { width: 600, height: 600 }), x = cv.getContext('2d'), pen = h('span', { className: 'pen', textContent: '👆', hidden: true });
    const body = h('div', { className: 'dr' }), tools = h('div', { className: 'chips' }), foot = h('div', { className: 'chips' }), said = h('div', { className: 'said' });
    const score = [h('b', { className: 'n', textContent: '0' }), h('b', { className: 'n', textContent: '0' })];
    const voiceRow = h('div', { className: 'voice' });
    body.append(h('div', { className: 'pls' }, h('span', {}, pic(me.avatar), score[0]), status, h('span', {}, score[1], pic(u.avatar))), h('div', { className: 'pad' }, cv, pen), tools, said, foot, voiceRow);
    show(h('div', {}, topBar('ارسم وخمّن', () => openChat(u)), body));
    const { voice, ch } = join(u), here = () => u.id in ch.presenceState();
    const his = body.querySelector('.pls span:last-child');
    his.classList.toggle('gone', !here());
    voiceRow.append(voice.spk, voice.mic, voice.audio);
    body.querySelectorAll('.pls > span > .av').forEach((img, i) => { const mk = h('span', { className: 'mk' }); img.replaceWith(mk); mk.append(img, i ? voice.hisBadge : voice.myBadge); });
    const strokes = g.strokes || []; strokes.forEach(s => paint(x, s));
    let timer, over = false, heard = [];
    const tick = fn => { clearInterval(timer); timer = setInterval(() => { if (!body.isConnected) return clearInterval(timer); fn(); }, 1000); };
    const list = items => {
      heard = items;
      said.replaceChildren(...(items.length ? [h('small', { textContent: drawer ? 'إجابات صاحبك' : 'إجاباتك' }), ...items.map(a => h('span', { dir: 'auto', className: a.startsWith('✓') ? 'ok' : '', textContent: a.slice(1) }))] : []));
    };
    const scores = () => pair(u).then(rows => { const day = rows.filter(r => r.done && Date.now() - Date.parse(r.created_at) < 3600000); score[0].textContent = day.filter(r => r.winner === me.id).length; score[1].textContent = day.filter(r => r.winner === u.id).length; });
    // الجولة التالية: المخمّن يصير هو الرسام
    const newer = async () => (await pair(u)).filter(r => r.id > id).sort((a, b) => b.id - a.id)[0];
    const nextRound = () => {
      if (!drawer) {
        const next = btn('التالي', async () => {
          next.disabled = true;
          try {
            const nid = (await newer())?.id ?? (await rpc('draw_new', { friend: u.id, lvl: g.level, secs: g.secs, tries: g.tries })).id;
            await invite(u, nid); voice.tx('next', { id: nid }); await open(u, nid);
          } catch { next.disabled = false; fail(); }
        }, 'cta');
        return foot.replaceChildren(next);
      }
      foot.replaceChildren(h('b', { textContent: 'بانتظار أن يبدأ صاحبك الجولة التالية' }));
      tick(async () => { const n = await newer(); if (n && body.isConnected) { clearInterval(timer); open(u, n.id).catch(fail); } });
    };
    const result = async () => {
      if (over) return;
      over = true; clearInterval(timer); const n = await get(id); tools.replaceChildren(); pen.hidden = true;
      const items = await answers(id); if (items.length) list(items);
      status.textContent = `${await word(id)} · ${n.winner ? `${L('الفائز')}: ${n.winner === me.id ? L('أنت') : u.username}` : L('ما خمّنها')}`;
      scores(); nextRound();
    };
    // صورة صاحبك لا تظهر إلا وهو داخل اللعبة، والرسم لا يبدأ بدونه
    let onPresence = () => {};
    screen = { id, presence: () => { his.classList.toggle('gone', !here()); onPresence(); }, turn: p => { if (p.text && !heard.includes(p.text)) list([...heard, p.text]); if (p.end) result(); } };
    scores(); answers(id).then(list);
    if (g.done) return result();
    if (drawer && !g.strokes) {
      let color = '#111111', now = null, left = g.secs, started = false;
      const label = await word(id);
      const send = async () => {
        clearInterval(timer); cv.onpointerdown = cv.onpointermove = null;
        try {
          await rpc('draw_send', { game: id, s: strokes });
          voice.tx('turn', { id, sent: true });
          open(u, id);
        } catch { fail(); }
      };
      const at = e => { const r = cv.getBoundingClientRect(), k = 600 / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k].map(v => Math.round(Math.max(0, Math.min(600, v)))); };
      const move = p => { const k = cv.clientWidth / 600; pen.style.left = p[0] * k + 'px'; pen.style.top = p[1] * k + 'px'; };
      cv.onpointerdown = e => { if (!started) return; cv.setPointerCapture(e.pointerId); const p = at(e); now = { c: color, p: [...p] }; strokes.push(now); move(p); paint(x, now); };
      cv.onpointermove = e => { if (!now) return; const p = at(e); now.p.push(...p); move(p); paint(x, now); };
      cv.onpointerup = cv.onpointercancel = () => { now = null; };
      const draw = () => { status.textContent = `${L('ارسم')}: ${label} · ${left}`; };
      const begin = () => {
        started = true; pen.hidden = false; move([300, 300]);
        tools.append(...['#111111', '#e53935', '#1e88e5', '#43a047', '#fbc02d', '#8e24aa', '#ffffff'].map((c, i) => { const b = btn(c === '#ffffff' ? '⌫' : '', () => { color = c; [...tools.children].forEach(t => t.classList.toggle('picked', t === b)); }, 'c' + (i ? '' : ' picked')); b.style.background = c; if (c === '#ffffff') b.style.color = '#111'; return b; }));
        foot.replaceChildren(btn('انتهيت', () => strokes.length && send(), 'cta'));
        draw(); tick(() => { if (--left <= 0) { if (strokes.length) send(); else { clearInterval(timer); rpc('draw_end', { game: id, resign: false }).then(result); } } else draw(); });
      };
      const startBtn = btn('ابدأ الرسم', () => here() && begin(), 'cta'), wait = h('small', { className: 'wait', textContent: 'بانتظار دخول صاحبك…' });
      onPresence = () => { if (started) return; startBtn.disabled = !here(); wait.hidden = here(); };
      draw(); foot.append(startBtn, wait); onPresence();
    } else if (drawer) {
      status.textContent = L('بانتظار التخمين');
      let n = 0; tick(async () => {
        if (++n % 3 || over) return;
        const items = await answers(id); if (items.length > heard.length) list(items);
        if ((await get(id))?.done) result();
      });
    } else if (!g.strokes) {
      status.textContent = L('بانتظار الرسم');
      screen.turn = () => open(u, id).catch(fail);
      let n = 0; tick(async () => { if (++n % 3 === 0 && (await get(id))?.strokes) { clearInterval(timer); open(u, id).catch(fail); } });
    } else {
      let left = await rpc('draw_open', { game: id }), tries = g.tries - g.used, wrong = '';
      const input = h('input', { placeholder: L('اكتب تخمينك…'), maxLength: 30 });
      const guess = btn('خمّن', async () => {
        const answer = input.value.trim();
        if (!answer) return;
        guess.disabled = true;
        try {
          const ok = await rpc('draw_guess', { game: id, answer });
          const text = (ok ? '✓' : '✗') + answer, end = ok || --tries <= 0;
          list([...heard, text]); voice.tx('turn', { id, text, end });
          if (end) return result();
          wrong = L('خطأ، حاول'); input.value = ''; draw();
        } catch { fail(); }
        guess.disabled = false;
      }, 'cta');
      const stop = resign => rpc('draw_end', { game: id, resign }).then(() => { voice.tx('turn', { id, end: true }); result(); });
      foot.append(input, guess, btn('انسحب', () => stop(true)));
      const draw = () => { status.textContent = `${wrong || L('خمّن')} · ${left} · ${tries} ${L('محاولات')}`; };
      draw(); tick(() => { if (--left <= 0) { clearInterval(timer); stop(false); } else draw(); });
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
      const icon = h('i'); icon.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 20l4-1L20 7a2.1 2.1 0 00-3-3L5 16zM14 7l3 3"/></svg>';
      box.className = 'gc';
      box.replaceChildren(icon, h('span', {}, h('h4', { textContent: L('ارسم وخمّن') }), h('small', { textContent: `${g.secs} ${L('ثانية')}` })),
        btn(L('دخول'), e => { e.stopPropagation(); open(u, g.id).catch(fail); }));
    });
    return p;
  };
  const chatOpen = openChat;
  openChat = u => { friend = u; chatOpen(u); };
  window.drawGame = { setup, log };
})();

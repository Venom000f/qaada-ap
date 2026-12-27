// الشارات: [الرمز، عربي، فرنسي، إنجليزي، إسباني]
const FREE = {
  taken: ['💞','مرتبط','En couple','Taken','En pareja'], married: ['💍','متزوج','Marié(e)','Married','Casado/a'],
  single: ['🕊️','سنقل','Célibataire','Single','Soltero/a'], gamer: ['🎮','قيمر','Gamer','Gamer','Gamer'],
  travel: ['✈️','مسافر','Voyageur','Traveler','Viajero'], student: ['🎓','طالب','Étudiant','Student','Estudiante'],
  artist: ['🎨','فنان','Artiste','Artist','Artista'], sport: ['⚽','رياضي','Sportif','Athlete','Deportista']
};
const SHOP = {
  online: ['🛒','بائع أونلاين','Vendeur en ligne','Online seller','Vendedor online'],
  store: ['🏪','عنده محل','Boutique physique','Physical shop','Tienda física']
};
const VERIFIED = {
  youtuber: ['▶️','يوتيوبر','YouTubeur','YouTuber','YouTuber'], tiktoker: ['🎵','تيك توكر','TikTokeur','TikToker','TikToker'],
  streamer: ['📡','ستريمر','Streamer','Streamer','Streamer']
};
const RELATION = ['taken', 'married', 'single'];
const tr = a => a[{ ar: 1, fr: 2, en: 3, es: 4 }[lang]];
const isUrl = s => /^https?:\/\/[^\s]+\.[^\s]+$/i.test(s);
const text = (tag, t, p = {}) => h(tag, { dir: 'auto', ...p, textContent: t });

// صف الشارات ورابط المتجر في الملف الشخصي
function badgeRow(full) {
  const box = h('div', { className: 'badges' }), all = { ...FREE, ...SHOP, ...VERIFIED };
  const add = id => all[id] && box.append(text('span', `${all[id][0]} ${tr(all[id])}`));
  const mine = full.badges || [];
  mine.filter(id => !VERIFIED[id]).forEach(add);
  sb.from('badge_requests').select('badge').eq('user_id', full.id).eq('approved', true).then(r => (r.data || []).forEach(x => add(x.badge)));
  sb.from('custom_badges').select('emoji,name').eq('user_id', full.id).then(r => (r.data || []).forEach(x => box.append(text('span', `${x.emoji} ${x.name}`, { className: 'custom' }))));
  const link = full.link && isUrl(full.link) && mine.some(id => SHOP[id]) && h('a', { href: full.link, target: '_blank', rel: 'noopener noreferrer', dir: 'ltr', textContent: '🔗 ' + full.link });
  return h('div', {}, box, ...(link ? [link] : []));
}

async function badgesPage() {
  const reqs = ok(await sb.from('badge_requests').select('badge,approved').eq('user_id', me.id));
  let mine = [...(me.badges || [])];
  const chip = (id, a) => {
    const b = text('button', `${a[0]} ${tr(a)}`, { type: 'button', className: 'chip' + (mine.includes(id) ? ' on' : '') });
    b.onclick = () => {
      const had = mine.includes(id);
      mine = mine.filter(x => x !== id && !(RELATION.includes(id) && RELATION.includes(x)));
      if (!had) mine.push(id);
      [...document.querySelectorAll('[data-badge]')].forEach(e => e.classList.toggle('on', mine.includes(e.dataset.badge)));
    };
    b.dataset.badge = id; return b;
  };
  const group = o => h('div', { className: 'badges' }, ...Object.entries(o).map(([id, a]) => chip(id, a)));
  const link = h('input', { type: 'url', dir: 'ltr', placeholder: 'https://', value: me.link || '' });
  const save = btn('حفظ', async () => {
    const url = link.value.trim();
    if (mine.some(id => SHOP[id]) && !isUrl(url)) return say('ضع رابط موقعك أو محلك يبدأ بـ https://');
    ok(await sb.from('profiles').update({ badges: mine, link: url || null }).eq('id', me.id));
    Object.assign(me, { badges: mine, link: url }); profile();
  });
  const verified = Object.entries(VERIFIED).map(([id, a]) => {
    const r = reqs.find(x => x.badge === id), proof = h('input', { type: 'url', dir: 'ltr', placeholder: 'https://' });
    const head = text('b', `${a[0]} ${tr(a)}${r ? (r.approved ? ' ✅' : ' ⏳') : ' 🔒 1000+'}`);
    if (r) return head;
    return h('details', {}, h('summary', {}, head), proof, btn('اطلب التوثيق', async () => {
      if (!isUrl(proof.value.trim())) return say('ضع رابط قناتك يبدأ بـ https://');
      ok(await sb.from('badge_requests').insert({ user_id: me.id, badge: id, proof: proof.value.trim() })); badgesPage();
    }));
  });
  const emoji = h('input', { placeholder: '⭐', maxLength: 8 }), name = h('input', { dir: 'auto', placeholder: 'اسم الشارة', maxLength: 20 });
  const make = btn(`اصنعها بـ ${cut(1000)} FON`, async () => {
    const e = emoji.value.trim(), n = name.value.trim();
    if (!e || n.length < 2) return say('اكتب رمزاً واسماً من حرفين على الأقل');
    if (!confirm(`سيتم خصم ${cut(1000)} FON، متأكد؟`)) return;
    make.disabled = true;
    try {
      if (ok(await sb.rpc('fon_badge', { emoji: e, name: n }))) { say('تم الشراء'); profile(); } else say('رصيدك غير كاف');
    } finally { make.disabled = false; }
  });
  subPage('الشارات', text('h2', L('مجانية')), group(FREE), text('h2', L('البيع')), group(SHOP), link,
    text('h2', L('موثقة (1000 متابع أو أكثر)')), ...verified, save,
    text('h2', L('شارتك الخاصة')), emoji, name, make);
}

// ترجمة نصوص صفحة الشارات
for (const [ar, fr, en, es] of [
  ['شارتك الخاصة','Votre badge','Your own badge','Tu insignia'], ['اسم الشارة','Nom du badge','Badge name','Nombre de la insignia'],
  ['اصنعها بـ 1000 FON','Créer pour 1000 FON','Create for 1000 FON','Crear por 1000 FON'],
  ['اكتب رمزاً واسماً من حرفين على الأقل','Ajoutez un emoji et un nom (2 lettres min.)','Add an emoji and a name (2+ letters)','Añade un emoji y un nombre (mín. 2 letras)'],
  ['سيتم خصم 1000 FON، متأكد؟','1000 FON seront débités. Confirmer ?','1000 FON will be charged. Continue?','Se cobrarán 1000 FON. ¿Continuar?'],
  ['إعدادات المنشور','Réglages de la publication','Post settings','Ajustes de la publicación'],
  ['إخفاء عدد المشاهدات','Masquer le nombre de vues','Hide view count','Ocultar vistas'],
  ['منع الحفظ','Interdire l’enregistrement','Disable saving','Impedir guardar'],
  ['إغلاق التعليقات','Fermer les commentaires','Turn off comments','Desactivar comentarios'],
  ['محتوى بالذكاء الاصطناعي','Contenu créé par IA','AI-generated content','Contenido creado con IA'],
  ['🤖 ذكاء اصطناعي','🤖 IA','🤖 AI','🤖 IA'],
  ['تم النشر دون ترويج: رصيدك غير كاف','Publié sans promotion : solde insuffisant','Posted without promotion: not enough balance','Publicado sin promoción: saldo insuficiente'],
  ['اكتب عدد المشاهدات','Nombre de vues','Number of views','Número de vistas'], ['السعر','Prix','Price','Precio'],
  ['العدد من 10 إلى 100000','Entre 10 et 100000','Between 10 and 100000','Entre 10 y 100000'],
  ['معدّلة','modifié','edited','editado'], ['نسخ','Copier','Copy','Copiar'], ['تم النسخ','Copié','Copied','Copiado'], ['تعديل','Modifier','Edit','Editar'],
  ['حذف الرسالة عند الطرفين؟','Supprimer le message pour vous deux ?','Delete this message for both?','¿Eliminar el mensaje para ambos?'],
  ['المزيد', 'Plus', 'More', 'Más'],
  ['تعيين تذكير', 'Définir un rappel', 'Set reminder', 'Crear recordatorio'],
  ['تم ضبط التذكير', 'Rappel défini', 'Reminder set', 'Recordatorio creado'],
  ['بعد ساعة', 'Dans 1 heure', 'In 1 hour', 'En 1 hora'],
  ['بعد 3 ساعات', 'Dans 3 heures', 'In 3 hours', 'En 3 horas'],
  ['غداً', 'Demain', 'Tomorrow', 'Mañana'],
  ['اختر وقتاً في المستقبل', 'Choisissez une heure future', 'Pick a future time', 'Elige una hora futura'],
  ['تثبيت', 'Épingler', 'Pin', 'Fijar'],
  ['إلغاء التثبيت', 'Désépingler', 'Unpin', 'Desfijar'],
  ['تحويل', 'Transférer', 'Forward', 'Reenviar'],
  ['تحويل إلى', 'Transférer à', 'Forward to', 'Reenviar a'],
  ['⏰ تذكير', '⏰ Rappel', '⏰ Reminder', '⏰ Recordatorio'],
  ['حبيبي', 'Amour', 'Partner', 'Pareja'],
  ['أمي', 'Maman', 'Mom', 'Mamá'],
  ['أبي', 'Papa', 'Dad', 'Papá'],
  ['أخ / أخت', 'Frère / sœur', 'Sibling', 'Hermano/a'],
  ['أعز الأصدقاء', 'Meilleur ami', 'Best friend', 'Mejor amigo'],
  ['مقرّب', 'Proche', 'Close', 'Cercano'],
  ['صديق', 'Ami', 'Friend', 'Amigo'],
  ['من معارفي', 'Connaissance', 'Acquaintance', 'Conocido'],
  ['غريب', 'Inconnu', 'Stranger', 'Desconocido'],
  ['إعدادات المحادثة', 'Réglages du chat', 'Chat settings', 'Ajustes del chat'],
  ['من يكون بالنسبة لك؟', 'Qui est-ce pour vous ?', 'Who is this to you?', '¿Quién es para ti?'],
  ['لون رسائلك', 'Couleur de vos messages', 'Your message color', 'Color de tus mensajes'],
  ['خلفية المحادثة', 'Fond de la discussion', 'Chat background', 'Fondo del chat'],
  ['الشارات','Badges','Badges','Insignias'], ['مجانية','Gratuits','Free','Gratis'], ['البيع','Vente','Selling','Ventas'],
  ['موثقة (1000 متابع أو أكثر)','Vérifiés (1000 abonnés ou plus)','Verified (1000+ followers)','Verificadas (1000+ seguidores)'],
  ['اطلب التوثيق','Demander la vérification','Request verification','Solicitar verificación'],
  ['ضع رابط موقعك أو محلك يبدأ بـ https://','Ajoutez le lien de votre site ou boutique (https://)','Add your site or shop link (https://)','Añade el enlace de tu web o tienda (https://)'],
  ['ضع رابط قناتك يبدأ بـ https://','Ajoutez le lien de votre chaîne (https://)','Add your channel link (https://)','Añade el enlace de tu canal (https://)']
]) { FR[ar] = fr; EN[ar] = en; ES[ar] = es; }

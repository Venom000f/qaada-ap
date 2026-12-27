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

// ترجمة الستوري والستوديو والتوثيق
for (const [ar, fr, en, es] of [["الخط", "Police", "Font", "Fuente"], ["الإيموجي", "Emoji", "Emoji", "Emoji"], ["بحث", "Rechercher", "Search", "Buscar"], ["الخلفية", "Arrière-plan", "Background", "Fondo"], ["فيديو", "Vidéo", "Video", "Vídeo"], ["صورة", "Photo", "Photo", "Foto"], ["الترويج", "Promotion", "Promotion", "Promoción"], ["إلغاء", "Annuler", "Cancel", "Cancelar"], ["موثق", "Vérifié", "Verified", "Verificado"], ["رصيدي", "Mon solde", "My balance", "Mi saldo"], ["تم توثيق حسابك", "Votre compte est vérifié", "Your account is verified", "Tu cuenta está verificada"], ["قصتك", "Votre story", "Your story", "Tu historia"], ["أجبت من قبل", "Déjà répondu", "Already answered", "Ya respondiste"], ["اكتب ردك…", "Écrivez votre réponse…", "Write your answer…", "Escribe tu respuesta…"], ["الردود", "Réponses", "Replies", "Respuestas"], ["لا توجد ردود بعد", "Aucune réponse", "No replies yet", "Sin respuestas"], ["+ قصة", "Ajouter une story", "Add story", "Añadir historia"], ["نشر", "Publier", "Share", "Publicar"], ["ستوري", "Story", "Story", "Historia"], ["عادي", "Normal", "Normal", "Normal"], ["دافئ", "Chaud", "Warm", "Cálido"], ["بارد", "Froid", "Cool", "Frío"], ["أبيض وأسود", "Noir et blanc", "Black and white", "Blanco y negro"], ["زاهي", "Vif", "Vivid", "Vivo"], ["قديم", "Ancien", "Vintage", "Antiguo"], ["ناعم", "Doux", "Soft", "Suave"], ["عريض", "Gras", "Bold", "Negrita"], ["رقعة", "Ruqaa", "Ruqaa", "Ruqaa"], ["مرح", "Fun", "Fun", "Divertido"], ["كوفي", "Koufi", "Kufi", "Cúfico"], ["ثابت", "Fixe", "Still", "Fijo"], ["نبض", "Pulsation", "Pulse", "Pulso"], ["قفز", "Rebond", "Bounce", "Rebote"], ["وميض", "Clignotement", "Blink", "Parpadeo"], ["📷 أضف صورتك", "📷 Ajoutez la vôtre", "📷 Add yours", "📷 Añade la tuya"], ["الملف أكبر من 50 ميغا", "Fichier de plus de 50 Mo", "File over 50 MB", "Archivo de más de 50 MB"], ["أضف إلى القصة", "Ajouter à la story", "Add to story", "Añadir a la historia"], ["الكاميرا", "Caméra", "Camera", "Cámara"], ["صورة من المعرض", "Photo de la galerie", "Photo from gallery", "Foto de la galería"], ["فيديو من المعرض", "Vidéo de la galerie", "Video from gallery", "Vídeo de la galería"], ["كتابة", "Écrire", "Write", "Escribir"], ["اسمح للتطبيق باستعمال الكاميرا والميكروفون", "Autorisez la caméra et le micro", "Allow camera and microphone", "Permite la cámara y el micrófono"], ["تصوير", "Capturer", "Capture", "Capturar"], ["قلب الكاميرا", "Retourner la caméra", "Flip camera", "Girar cámara"], ["اضغط للصورة، واستمر بالضغط للفيديو", "Touchez pour une photo, maintenez pour une vidéo", "Tap for photo, hold for video", "Toca para foto, mantén para vídeo"], ["تراجع", "Annuler", "Undo", "Deshacer"], ["إعادة", "Rétablir", "Redo", "Rehacer"], ["وصلت للحد الأقصى من العناصر", "Nombre maximal d’éléments atteint", "Item limit reached", "Límite de elementos"], ["تم", "OK", "Done", "Listo"], ["اكتب…", "Écrivez…", "Type…", "Escribe…"], ["حجم الخط", "Taille du texte", "Text size", "Tamaño del texto"], ["اللون", "Couleur", "Color", "Color"], ["الحركة", "Animation", "Animation", "Animación"], ["توهج", "Éclat", "Glow", "Brillo"], ["المحاذاة", "Alignement", "Alignment", "Alineación"], ["خلفية للنص", "Fond du texte", "Text background", "Fondo del texto"], ["✓ تم", "✓ OK", "✓ Done", "✓ Listo"], ["@ إشارة", "@ Mention", "@ Mention", "@ Mención"], ["📍 مكان", "📍 Lieu", "📍 Location", "📍 Lugar"], ["المكان", "Lieu", "Location", "Lugar"], ["🗑️ حذف", "🗑️ Supprimer", "🗑️ Delete", "🗑️ Eliminar"], ["تابع أحداً أولاً لتشير إليه", "Suivez quelqu’un pour le mentionner", "Follow someone to mention them", "Sigue a alguien para mencionarlo"], ["إشارة إلى", "Mentionner", "Mention", "Mencionar a"], ["الأغنية أكبر من 10 ميغا", "Chanson de plus de 10 Mo", "Song over 10 MB", "Canción de más de 10 MB"], ["ابحث عن موسيقى", "Rechercher une musique", "Search music", "Buscar música"], ["اختيار", "Choisir", "Select", "Elegir"], ["📁 من هاتفي", "📁 Mon téléphone", "📁 My phone", "📁 Mi teléfono"], ["إزالة الموسيقى", "Retirer la musique", "Remove music", "Quitar música"], ["الصورة أكبر من 10 ميغا", "Image de plus de 10 Mo", "Image over 10 MB", "Imagen de más de 10 MB"], ["🎵 موسيقى", "🎵 Musique", "🎵 Music", "🎵 Música"], ["🖼️ صورة", "🖼️ Photo", "🖼️ Photo", "🖼️ Foto"], ["🔲 إطار", "🔲 Cadre", "🔲 Frame", "🔲 Marco"], ["أبيض", "Blanc", "White", "Blanco"], ["ذهبي", "Doré", "Gold", "Dorado"], ["نيون", "Néon", "Neon", "Neón"], ["بولارويد", "Polaroïd", "Polaroid", "Polaroid"], ["❓ أسئلة", "❓ Questions", "❓ Questions", "❓ Preguntas"], ["سؤال لمتابعيك", "Question à vos abonnés", "Ask your followers", "Pregunta a tus seguidores"], ["اسألني أي شيء", "Demandez-moi ce que vous voulez", "Ask me anything", "Pregúntame lo que quieras"], ["📊 تصويت", "📊 Sondage", "📊 Poll", "📊 Encuesta"], ["تصويت", "Sondage", "Poll", "Encuesta"], ["السؤال", "Question", "Question", "Pregunta"], ["الخيار الأول", "Premier choix", "First option", "Primera opción"], ["نعم", "Oui", "Yes", "Sí"], ["الخيار الثاني", "Deuxième choix", "Second option", "Segunda opción"], ["لا", "Non", "No", "No"], ["😍 شريط تفاعل", "😍 Curseur emoji", "😍 Emoji slider", "😍 Deslizador"], ["شريط تفاعل", "Curseur emoji", "Emoji slider", "Deslizador"], ["🔗 رابط", "🔗 Lien", "🔗 Link", "🔗 Enlace"], ["رابط", "Lien", "Link", "Enlace"], ["ضع رابطاً يبدأ بـ https://", "Mettez un lien commençant par https://", "Use a link starting with https://", "Usa un enlace con https://"], ["✂️ قصاصة", "✂️ Découpage", "✂️ Cutout", "✂️ Recorte"], ["بعد إضافة الصورة اضغط عليها لتغيير شكل القص", "Touchez la photo pour changer sa forme", "Tap the photo to change its shape", "Toca la foto para cambiar su forma"], ["🧑 أفاتار", "🧑 Avatar", "🧑 Avatar", "🧑 Avatar"], ["ضع صورة لملفك أولاً", "Ajoutez d’abord une photo de profil", "Add a profile photo first", "Añade primero una foto de perfil"], ["📷 أضف لك", "📷 Ajoutez la vôtre", "📷 Add yours", "📷 Añade la tuya"], ["أضف لك", "Ajoutez la vôtre", "Add yours", "Añade la tuya"], ["مثال: صورة من مدينتك", "Ex. : une photo de votre ville", "E.g. a photo of your city", "Ej.: una foto de tu ciudad"], ["# وسم", "# Hashtag", "# Hashtag", "# Hashtag"], ["وسم", "Hashtag", "Hashtag", "Hashtag"], ["⏳ عد تنازلي", "⏳ Compte à rebours", "⏳ Countdown", "⏳ Cuenta atrás"], ["عد تنازلي", "Compte à rebours", "Countdown", "Cuenta atrás"], ["اسم الحدث", "Nom de l’évènement", "Event name", "Nombre del evento"], ["نص", "Texte", "Text", "Texto"], ["ملصقات", "Stickers", "Stickers", "Stickers"], ["تأثيرات", "Effets", "Effects", "Efectos"], ["إشارة", "Mention", "Mention", "Mención"], ["رسم", "Dessiner", "Draw", "Dibujar"], ["طي الأدوات", "Réduire les outils", "Collapse tools", "Contraer"], ["تجاهل التعديلات؟", "Abandonner les modifications ?", "Discard changes?", "¿Descartar cambios?"], ["أضف صورة أو اكتب شيئاً", "Ajoutez une photo ou du texte", "Add a photo or text", "Añade una foto o texto"], ["تمت إضافة القصة", "Story publiée", "Story shared", "Historia publicada"], ["الحفظ غير متاح داخل التطبيق حالياً", "L’enregistrement n’est pas encore disponible dans l’application", "Saving is not available in the app yet", "Guardar aún no está disponible en la app"], ["تم الحفظ", "Enregistré", "Saved", "Guardado"], ["تعذر الحفظ", "Échec de l’enregistrement", "Could not save", "No se pudo guardar"], ["تم نسخ الرابط", "Lien copié", "Link copied", "Enlace copiado"], ["انسخ الرابط", "Copiez le lien", "Copy the link", "Copia el enlace"], ["المنشور غير متاح", "Publication indisponible", "Post unavailable", "Publicación no disponible"], ["7 أيام", "7 jours", "7 days", "7 días"], ["يوم", "jours", "days", "días"], ["باقي", "Reste", "Left:", "Quedan"], ["البيانات التحليلية", "Statistiques", "Analytics", "Estadísticas"], ["مشاهدات المنشورات", "Vues des publications", "Post views", "Vistas"], ["صافي المتابعين", "Abonnés (net)", "Net followers", "Seguidores netos"], ["الإعجابات", "J’aime", "Likes", "Me gusta"], ["اختر منشور", "Choisissez une publication", "Choose a post", "Elige una publicación"], ["الأحدث أولاً", "Plus récentes d’abord", "Newest first", "Más recientes"], ["ملفك الشخصي", "Votre profil", "Your profile", "Tu perfil"], ["المشاركات", "Partages", "Shares", "Compartidos"], ["التحليلات", "Statistiques", "Analytics", "Estadísticas"], ["مشاهدات المنشور", "Vues", "Views", "Vistas"], ["زيارات الملف", "Visites du profil", "Profile visits", "Visitas al perfil"], ["التعليقات", "Commentaires", "Comments", "Comentarios"], ["مصادر الزيارات", "Sources des visites", "Traffic sources", "Fuentes de visitas"], ["الأرقام تُحسب من يوم تشغيل الستوديو", "Chiffres comptés depuis l’activation du Studio", "Counted since Studio was enabled", "Desde la activación del Studio"], ["توثيق الحساب", "Vérification du compte", "Account verification", "Verificación de la cuenta"], ["توثيق الحساب ", "Vérification du compte ", "Account verification ", "Verificación de la cuenta "], ["حسابك موثق", "Votre compte est vérifié", "Your account is verified", "Tu cuenta está verificada"], ["دفعة واحدة", "Paiement unique", "One-time payment", "Pago único"], ["نجمة زرقاء جنب اسمك", "Étoile bleue à côté de votre nom", "Blue star next to your name", "Estrella azul junto a tu nombre"], ["اسمك باللون الذهبي", "Votre nom en doré", "Your name in gold", "Tu nombre en dorado"], ["تظهر أول نتائج البحث", "En tête des résultats de recherche", "Top of search results", "Primero en la búsqueda"], ["رقم توثيق خاص بك", "Votre numéro de vérification", "Your verification number", "Tu número de verificación"], ["خصم 30% على مشتريات التطبيق", "-30 % sur les achats dans l’application", "30% off in-app purchases", "30 % de descuento en la app"], ["منشوراتك تظهر أكثر بنسبة 5%", "Vos publications apparaissent 5 % plus souvent", "Your posts appear 5% more often", "Tus publicaciones aparecen un 5 % más"], ["30 يوم", "30 jours", "30 days", "30 días"], ["انتهت", "Expiré", "Expired", "Caducado"], ["المتجر بعد الخصم", "Boutique après remise", "Store with discount", "Tienda con descuento"], ["لون المحيط", "Couleur océan", "Ocean color", "Color océano"], ["خلفية الفضاء", "Fond espace", "Space background", "Fondo espacial"], ["اسم العلاقة", "Nom de la relation", "Relationship name", "Nombre de la relación"], ["هدوء", "Calme", "Calm", "Calma"], ["وثائقي هادئ", "Documentaire calme", "Calm documentary", "Documental tranquilo"], ["رياضة وحماس", "Sport et énergie", "Sport energy", "Deporte y energía"], ["راب الشارع", "Rap de rue", "Street rap", "Rap callejero"], ["راب السيارة", "Rap auto", "Car rap", "Rap de coche"], ["فونك", "Phonk", "Phonk", "Phonk"], ["تيك توك 1", "TikTok 1", "TikTok 1", "TikTok 1"], ["تيك توك 2", "TikTok 2", "TikTok 2", "TikTok 2"], ["عربي", "Arabe", "Arabic", "Árabe"], ["رمضان كريم", "Ramadan Karim", "Ramadan Kareem", "Ramadán Karim"], ["رمضان 2", "Ramadan 2", "Ramadan 2", "Ramadán 2"], ["هادئة", "Calme", "Calm", "Tranquila"], ["حماسية", "Énergique", "Energetic", "Enérgica"], ["ترند", "Tendance", "Trending", "Tendencia"], ["عربية", "Arabe", "Arabic", "Árabe"], ["رمضان", "Ramadan", "Ramadan", "Ramadán"]]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }

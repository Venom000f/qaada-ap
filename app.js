const $ = s => document.querySelector(s), view = $('#view'), nav = $('#nav');
const FR = Object.fromEntries(`البريد الإلكتروني=E-mail|كلمة السر (6 أحرف على الأقل)=Mot de passe (6 caractères min.)|دخول=Se connecter|إنشاء حساب جديد=Créer un compte|أكمل حسابك=Complétez votre compte|اسم المستخدم=Nom d’utilisateur|صورة الحساب=Photo de profil|حفظ=Enregistrer|موجود مسبقاً=Déjà utilisé|جارٍ الرفع…=Envoi…|رسالة جديدة=Nouveau message|الرئيسية=Accueil|البحث=Recherche|نشر=Publier|الرسائل=Messages|حسابي=Profil|إعجاب=J’aime|تعليقات=Commentaires|أضف تعليقاً=Ajouter un commentaire|إغلاق=Fermer|حذف=Supprimer|حذف المنشور؟=Supprimer la publication ?|كن أول من يعلّق=Soyez le premier à commenter|ما الجديد؟=Quoi de neuf ?|لا توجد منشورات بعد=Aucune publication|منشور جديد=Nouvelle publication|إزالة=Retirer|إضافة صورة أو فيديو=Ajouter photo ou vidéo|تم النشر=Publié|رجوع=Retour|إضافة=Ajouter|قبول=Accepter|بانتظار القبول=En attente|ابحث=Rechercher|لا يوجد حساب بهذا الاسم=Aucun compte trouvé|ابحث عن أصدقائك وأضفهم لتبدأ المحادثة=Ajoutez des amis pour discuter|رسالة…=Message…|إرسال=Envoyer|إرسال صورة=Envoyer une image|رسالة صوتية=Message vocal|مكالمة صوتية=Appel audio|مكالمة فيديو=Appel vidéo|إنهاء=Raccrocher|رد=Répondre|جارٍ الاتصال…=Appel en cours…|متصل=Connecté|انتهت المكالمة=Appel terminé|لا يوجد رد=Pas de réponse|متابعة=Suivre|إلغاء المتابعة=Ne plus suivre|رسالة=Message|منشور=publications|متابِع=followers|يتابع=suivi(e)s|تعديل الملف=Modifier le profil|الاسم=Nom|النبذة=Bio|تغيير الصورة=Changer la photo|تغيير الخلفية=Changer la bannière|الإعدادات=Paramètres|اللغة=Langue|لون خلفية التطبيق=Couleur de fond|اللون الافتراضي=Couleur par défaut|تسجيل الخروج=Se déconnecter|جديد=Nouveau|اسم القصة المميزة=Nom de la story à la une|المنشورات=Publications|الفيديوهات=Vidéos|المحفوظات=Enregistrés|د=min|س=h|ي=j|الآن=maintenant|لون التطبيق=Couleur de l’application|خلفية التطبيق=Arrière-plan|الخلفيات=Arrière-plans|ترويج=Promouvoir|اشترِ مشاهدات=Acheter des vues|مشاهدات متبقية=Vues restantes|ليس الآن=Plus tard|تم الترويج=Promotion activée|تغيير الاسم يكلف 100 FON=Changer de nom coûte 100 FON|بدون=Aucun|قلوب=Cœurs|نجوم=Étoiles|كرة=Ballons|ورود=Roses|قمر=Lunes|فضاء=Espace|ألعاب=Jeux|قطط=Chats|ثلج=Neige|موسيقى=Musique|صباحي=Jour|ليلي=Nuit|الطبيعة=Nature|المحيط=Océan|الحب=Amour|مجاني=Gratuit|مفعّل=Activé|مملوك=Acheté|اضغط للشراء=Toucher pour acheter|تم الشراء=Acheté|متابَع=Abonné|دعم=Soutenir|رصيدك=Votre solde|العدد=Montant|سبب الإرسال (اختياري)=Message (facultatif)|أرسل=Envoyer|محفظة FON=Portefeuille FON|خذ الهدية اليومية=Cadeau du jour|أخذت هدية اليوم، ارجع غداً=Déjà pris, revenez demain|أرسل 10=Envoyer 10|رصيدك غير كاف=Solde insuffisant|أرسل لأصدقائك=Envoyer à vos amis|تم الإرسال=Envoyé|المظهر=Thème|الحالي=Actuel|أبيض (نهاري)=Blanc (jour)|أسود (ليلي)=Noir (nuit)|مشاهدة=vues`.split('|').map(x => x.split('=')));
const EN = Object.fromEntries(`Email|Password (min. 6 characters)|Sign in|Create new account|Complete your account|Username|Profile photo|Save|Already taken|Uploading…|New message|Home|Search|Post|Messages|Profile|Like|Comments|Add a comment|Close|Delete|Delete post?|Be the first to comment|What's new?|No posts yet|New post|Remove|Add photo or video|Posted|Back|Add|Accept|Pending|Search|No account with this name|Find and add friends to start chatting|Message…|Send|Send image|Voice message|Voice call|Video call|End|Answer|Calling…|Connected|Call ended|No answer|Follow|Unfollow|Message|posts|followers|following|Edit profile|Name|Bio|Change photo|Change banner|Settings|Language|Background color|Default color|Log out|New|Highlight name|Posts|Videos|Saved|m|h|d|now|App color|App background|Backgrounds|Promote|Buy views|Views left|Not now|Promoted|Changing name costs 100 FON|None|Hearts|Stars|Balls|Roses|Moons|Space|Games|Cats|Snow|Music|Day|Night|Nature|Ocean|Love|Free|Active|Owned|Tap to buy|Purchased|Following|Support|Your balance|Amount|Reason (optional)|Send|FON wallet|Claim daily gift|Already claimed, come back tomorrow|Send 10|Not enough balance|Send to friends|Sent|Theme|Current|White (day)|Black (night)|views`.split('|').map((v, i) => [Object.keys(FR)[i], v]));
const ES = Object.fromEntries(`Correo|Contraseña (mín. 6 caracteres)|Entrar|Crear cuenta|Completa tu cuenta|Nombre de usuario|Foto de perfil|Guardar|Ya existe|Subiendo…|Nuevo mensaje|Inicio|Buscar|Publicar|Mensajes|Perfil|Me gusta|Comentarios|Añade un comentario|Cerrar|Eliminar|¿Eliminar publicación?|Sé el primero en comentar|¿Qué hay de nuevo?|Aún no hay publicaciones|Nueva publicación|Quitar|Añadir foto o video|Publicado|Atrás|Añadir|Aceptar|Pendiente|Buscar|No hay cuenta con ese nombre|Agrega amigos para chatear|Mensaje…|Enviar|Enviar imagen|Mensaje de voz|Llamada de voz|Videollamada|Colgar|Responder|Llamando…|Conectado|Llamada finalizada|Sin respuesta|Seguir|Dejar de seguir|Mensaje|publicaciones|seguidores|seguidos|Editar perfil|Nombre|Biografía|Cambiar foto|Cambiar portada|Ajustes|Idioma|Color de fondo|Color predeterminado|Cerrar sesión|Nuevo|Nombre del destacado|Publicaciones|Videos|Guardados|min|h|d|ahora|Color de la app|Fondo de la app|Fondos|Promocionar|Comprar vistas|Vistas restantes|Ahora no|Promocionado|Cambiar el nombre cuesta 100 FON|Ninguno|Corazones|Estrellas|Globos|Rosas|Lunas|Espacio|Juegos|Gatos|Nieve|Música|Día|Noche|Naturaleza|Océano|Amor|Gratis|Activo|Comprado|Toca para comprar|Compra realizada|Siguiendo|Apoyar|Tu saldo|Cantidad|Motivo (opcional)|Enviar|Cartera FON|Recibir regalo diario|Ya lo recibiste, vuelve mañana|Enviar 10|Saldo insuficiente|Enviar a amigos|Enviado|Tema|Actual|Blanco (día)|Negro (noche)|vistas`.split('|').map((v, i) => [Object.keys(FR)[i], v]));
const DICT = { fr: FR, en: EN, es: ES }, NAMES = { ar: 'العربية', fr: 'Français', en: 'English', es: 'Español' };
let lang = 'en';
try {
  lang = localStorage.getItem('lang');
  // الإنجليزية عند أول تنزيل؛ من هو مسجل دخوله من قبل يبقى على العربية
  if (!lang) { lang = Object.keys(localStorage).some(k => k.startsWith('sb-')) ? 'ar' : 'en'; localStorage.setItem('lang', lang); }
} catch { lang ||= 'en'; }
for (const [ar, fr, en, es] of [['ابحث عن محادثة', 'Chercher une discussion', 'Search chats', 'Buscar chat'], ['الكل', 'Tout', 'All', 'Todo'], ['غير مقروءة', 'Non lus', 'Unread', 'No leídos'], ['المفضلة', 'Favoris', 'Favorites', 'Favoritos'], ['أمس', 'Hier', 'Yesterday', 'Ayer'], ['لا توجد محادثات هنا', 'Aucune discussion', 'No chats here', 'No hay chats']]) {
  FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es;
}
for (const [ar, fr, en, es] of [
  ['إعدادات الخصوصية', 'Confidentialité', 'Privacy settings', 'Privacidad'],
  ['حساب خاص', 'Compte privé', 'Private account', 'Cuenta privada'],
  ['فقط من تقبلهم يشوفون منشوراتك', 'Seuls les abonnés acceptés voient vos publications', 'Only approved followers see your posts', 'Solo quienes aceptes ven tus publicaciones'],
  ['إخفاء الصورة الشخصية', 'Masquer la photo de profil', 'Hide profile photo', 'Ocultar foto de perfil'],
  ['الناس تشوف صورة افتراضية وخلفية بيضاء', 'Les autres voient une photo par défaut et un fond blanc', 'Others see a default photo and a white cover', 'Los demás ven una foto genérica y fondo blanco'],
  ['إظهار رصيدي للآخرين', 'Afficher mon solde', 'Show my balance', 'Mostrar mi saldo'],
  ['الناس تشوف رصيد FON في ملفك', 'Les autres voient votre solde FON', 'Others see your FON balance', 'Los demás ven tu saldo FON'],
  ['طلبات المتابعة', 'Demandes d’abonnement', 'Follow requests', 'Solicitudes de seguimiento'],
  ['طلب متابعة', 'Demander à suivre', 'Request to follow', 'Solicitar seguir'],
  ['تم إرسال الطلب', 'Demande envoyée', 'Request sent', 'Solicitud enviada'],
  ['رفض', 'Refuser', 'Decline', 'Rechazar'],
  ['هذا الحساب خاص', 'Ce compte est privé', 'This account is private', 'Esta cuenta es privada'],
  ['تابع الحساب وانتظر القبول لتشوف المنشورات', 'Demandez à suivre pour voir les publications', 'Follow and wait for approval to see posts', 'Solicita seguir para ver las publicaciones']]) {
  FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es;
}
const L = t => DICT[lang]?.[t] || t;
function setDir() { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; }
setDir();
const h = (t, p = {}, ...c) => {
  const q = { ...p };
  if (q.dir !== 'auto') for (const k of ['textContent', 'placeholder', 'ariaLabel', 'title']) if (typeof q[k] === 'string') q[k] = L(q[k]);
  const e = Object.assign(document.createElement(t), q); e.append(...c.filter(Boolean).map(x => typeof x === 'string' ? L(x) : x)); return e;
};
const say = t => { $('#toast').textContent = L(t); $('#toast').hidden = false; clearTimeout(say.t); say.t = setTimeout(() => $('#toast').hidden = true, 4000); };
const ok = r => { if (r.error) { say(r.error.code === '23505' ? 'موجود مسبقاً' : r.error.message); throw r.error; } return r.data; };
const show = (...c) => {
  // إذا غادرنا المحادثة بأي طريقة يرجع الشريط السفلي
  if (chat && !c[0]?.classList?.contains('chat')) { chat = null; nav.hidden = false; }
  view.replaceChildren(...c);
};
const tab = i => [...nav.children].forEach((b, j) => b.classList.toggle('on', i === j));
const btn = (textContent, onclick) => h('button', { type: 'button', textContent, onclick });
const NOPIC = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#1877ff"/><circle cx="50" cy="39" r="17" fill="#fff"/><path d="M19 79c2-17 15-21 31-21s29 4 31 21c-9 7-53 7-62 0z" fill="#fff"/></svg>');
const pic = u => h('img', { loading: 'lazy', decoding: 'async', src: u || NOPIC, className: 'av', alt: '' });
const row = (u, ...x) => h('div', { className: 'row' }, pic(u.avatar), named(h('b', { textContent: u.username }), u.id), ...x);

// توثيق الحساب: نجمة واسم ذهبي دائماً، وأول البحث وخصم 30% لمدة 30 يوماً
const VERIFY_PRICE = 10000;
let stars = new Map();
const starDays = id => { const v = stars.get(id); return v ? Math.min(30, Math.max(0, 30 - Math.floor((Date.now() - new Date(v.at)) / 864e5))) : 0; };
const starred = id => starDays(id) > 0;
const cut = n => me && starred(me.id) ? Math.round(n * 7 / 10) : n; // نفس حساب fon_price بالسيرفر
const vstar = () => h('span', { className: 'vstar', textContent: '★', title: 'موثق' });
function named(el, id) {
  if (stars.has(id)) { el.classList.add('gold'); el.append(' ', vstar()); }
  return el;
}
async function loadStars() {
  const { data } = await sb.from('fon_verified').select('user_id,num,at');
  if (data) stars = new Map(data.map(v => [v.user_id, v]));
}
async function verifyCard() {
  await loadStars();
  const balance = ok(await sb.rpc('fon_balance'));
  const mine = stars.get(me.id), days = starDays(me.id);
  const perks = [['★', 'نجمة زرقاء جنب اسمك'], ['🟡', 'اسمك باللون الذهبي'], ['🔎', 'تظهر أول نتائج البحث', true], ['🔢', 'رقم توثيق خاص بك'], ['🏷️', 'خصم 30% على مشتريات التطبيق', true], ['📈', 'منشوراتك تظهر أكثر بنسبة 5%']];
  const buy = btn(`${VERIFY_PRICE} FON`, async () => {
    if (balance < VERIFY_PRICE) return say('رصيدك غير كاف');
    if (!confirm(`${L('توثيق الحساب')} (${VERIFY_PRICE} FON)`)) return;
    buy.disabled = true;
    try {
      if (ok(await sb.rpc('fon_verify'))) { await studio(); say('تم توثيق حسابك'); } else say('رصيدك غير كاف');
    } finally { buy.disabled = false; }
  });
  buy.dir = 'ltr';
  const shop = [['لون المحيط', 250], ['خلفية الفضاء', 150], ['اسم العلاقة', 250]];
  return [
    h('div', { className: 'card verify' },
      h('div', { className: 'vhead' }, h('b', {}, 'توثيق الحساب ', vstar()), h('small', { textContent: mine ? 'حسابك موثق' : 'دفعة واحدة' })),
      ...perks.map(([i, t, limited]) => h('div', { className: 'perk' }, h('span', { textContent: i }), h('span', { textContent: t }),
        limited && h('em', { textContent: !mine ? '30 يوم' : days ? `${L('باقي')} ${days} ${L('يوم')}` : 'انتهت' }))),
      mine ? h('b', { className: 'gold vnum', dir: 'ltr', textContent: '#' + mine.num }) : buy),
    mine && days > 0 && h('div', { className: 'card perks' }, h('b', { textContent: 'المتجر بعد الخصم' }), ...shop.map(([n, p]) => h('div', { className: 'srow' }, h('span', { textContent: n }), h('span', {}, h('s', { textContent: p }), ' ', h('b', { textContent: `${Math.round(p * 7 / 10)} FON` }))))),
    !mine && h('small', { textContent: `${L('رصيدك')}: ${balance} FON` })
  ].filter(Boolean);
}
let sb, me, chat = null, chatUser = null;

const keep = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const kept = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };

async function up(file) {
  if (file.size > 50e6) { say('الملف أكبر من 50 ميغا'); throw new Error('size'); }
  say('جارٍ الرفع…');
  if (file.type === 'image/jpeg' && file.size > 3e5) try {
    const bm = await createImageBitmap(file), k = Math.min(1, 1440 / Math.max(bm.width, bm.height));
    const c = Object.assign(document.createElement('canvas'), { width: Math.round(bm.width * k), height: Math.round(bm.height * k) });
    c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
    const small = await new Promise(done => c.toBlob(done, 'image/jpeg', 0.82));
    if (small && small.size < file.size) file = new File([small], 'photo.jpg', { type: 'image/jpeg' });
  } catch {}
  const path = `${me.id}/${crypto.randomUUID()}.${file.name.split('.').pop()}`;
  ok(await sb.storage.from('media').upload(path, file));
  return { path, url: sb.storage.from('media').getPublicUrl(path).data.publicUrl };
}

for (const [ar, fr, en, es] of [
  ['الاسم أو اسم المستخدم أو البريد', 'Nom, pseudo ou e-mail', 'Name, username or email', 'Nombre, usuario o correo'], ['كلمة السر', 'Mot de passe', 'Password', 'Contraseña'],
  ['تسجيل الدخول', 'Se connecter', 'Log in', 'Iniciar sesión'], ['أو', 'ou', 'or', 'o'], ['قريباً', 'Bientôt', 'Soon', 'Pronto'],
  
  ['إنشاء حساب', 'Créer un compte', 'Create account', 'Crear cuenta'], ['استمرار', 'Continuer', 'Continue', 'Continuar'], ['لدي حساب بالفعل', 'J’ai déjà un compte', 'I already have an account', 'Ya tengo cuenta'],
  ['المتابعة باسم', 'Continuer en tant que', 'Continue as', 'Continuar como'], ['استخدام حساب آخر', 'Utiliser un autre compte', 'Use another account', 'Usar otra cuenta'],
  ['إظهار', 'Voir', 'Show', 'Ver'], ['إخفاء', 'Masquer', 'Hide', 'Ocultar'], ['الاسم', 'Nom', 'Name', 'Nombre'],
  ['المعلومات أو كلمة السر غير صحيحة', 'Identifiant ou mot de passe incorrect', 'Wrong login or password', 'Usuario o contraseña incorrectos'],
  ['الدخول بالاسم غير مفعّل بعد، استعمل البريد', 'Connexion par nom pas encore activée, utilisez l’e-mail', 'Name login not enabled yet, use your email', 'Usa tu correo: el acceso por nombre aún no está activo']
]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }

const authHead = () => h('div', { className: 'brand' }, h('img', { src: 'icon-512.png', alt: '' }), h('h1', { textContent: 'Lovia' }));
function passField() {
  const input = h('input', { type: 'password', placeholder: 'كلمة السر', minLength: 6, required: true });
  const eye = btn('إظهار', () => { const hidden = input.type === 'password'; input.type = hidden ? 'text' : 'password'; eye.textContent = L(hidden ? 'إخفاء' : 'إظهار'); });
  eye.className = 'eye';
  return { input, el: h('div', { className: 'pass' }, input, eye) };
}

for (const [ar, fr, en, es] of [
  ['حدّث التطبيق حتى تدخل بـ Google', 'Mettez à jour l’application pour utiliser Google', 'Update the app to use Google', 'Actualiza la app para usar Google'],
  ['تعذر الدخول بـ Google', 'Connexion Google impossible', 'Google sign-in failed', 'No se pudo entrar con Google']
]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }

// Google لا يسمح بالدخول داخل التطبيق، لذلك يُفتح في المتصفح ثم يرجع إلى lovia://auth
async function googleLogin() {
  const app = !!window.Android;
  if (app && !window.Android.oauth) return say('حدّث التطبيق حتى تدخل بـ Google');
  const r = await sb.auth.signInWithOAuth({ provider: 'google', options: {
    redirectTo: app ? 'lovia://auth' : location.origin + location.pathname, skipBrowserRedirect: app, queryParams: { prompt: 'select_account' } } });
  if (r.error) return say('تعذر الدخول بـ Google');
  if (app) window.Android.oauth(r.data.url);
}
// يناديها التطبيق بعد الرجوع من المتصفح. الرمز لا يعمل إلا على الجهاز الذي بدأ الدخول (PKCE)
window.oauthDone = async link => {
  const q = new URLSearchParams(String(link).split(/[?#]/).slice(1).join('&'));
  const code = q.get('code');
  // نعرض السبب الحقيقي حتى نعرف أين الخلل
  const fail = why => say(L('تعذر الدخول بـ Google') + (why ? ': ' + why : ''));
  if (!code) return fail(q.get('error_description'));
  const { data: { session } } = await sb.auth.getSession();
  if (session) return;
  const r = await sb.auth.exchangeCodeForSession(code);
  if (r.error) return fail(r.error.message);
  await start();
};

for (const [ar, fr, en, es] of [
  ['المتابعة عبر Google', 'Continuer avec Google', 'Continue with Google', 'Continuar con Google'], ['المتابعة عبر Facebook', 'Continuer avec Facebook', 'Continue with Facebook', 'Continuar con Facebook'],
  ['اختر حساباً', 'Choisissez un compte', 'Choose an account', 'Elige una cuenta'], ['إضافة حساب', 'Ajouter un compte', 'Add account', 'Añadir cuenta'],
  ['تبديل الحساب', 'Changer de compte', 'Switch account', 'Cambiar de cuenta'], ['إزالة', 'Retirer', 'Remove', 'Quitar'], ['إلغاء', 'Annuler', 'Cancel', 'Cancelar'],
  ['إزالة هذا الحساب من الجهاز؟', 'Retirer ce compte de l’appareil ?', 'Remove this account from the device?', '¿Quitar esta cuenta del dispositivo?'],
  ['انتهت الجلسة، ادخل من جديد', 'Session expirée, reconnectez-vous', 'Session expired, log in again', 'La sesión caducó, vuelve a entrar']
]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }

// ===== الحسابات المحفوظة على هذا الجهاز: التبديل بدون كلمة سر =====
const accounts = () => { try { return JSON.parse(localStorage.getItem('accounts')) || []; } catch { return []; } };
const saveAccounts = list => { try { localStorage.setItem('accounts', JSON.stringify(list)); } catch {} };
function keepAccount(session) {
  const old = accounts().find(x => x.id === session.user.id) || {};
  const mine = me?.id === session.user.id ? { u: me.username, a: me.avatar } : {};
  const acc = { ...old, ...mine, used: Date.now(), id: session.user.id, at: session.access_token, rt: session.refresh_token };
  if (!acc.u) return;
  saveAccounts(accounts().some(x => x.id === acc.id) ? accounts().map(x => x.id === acc.id ? acc : x) : [...accounts(), acc]);
}
// رسائل الحساب السابق لا تبقى على الشاشة
const clearCache = () => { try { Object.keys(localStorage).filter(k => k === 'me' || /^(msgs|u)-/.test(k)).forEach(k => localStorage.removeItem(k)); } catch {} };
// الخروج مع بقاء الحساب محفوظاً: نمسح الجلسة من التطبيق دون إلغائها في السيرفر
function leaveAccount() {
  window.Android?.notify?.('', '', ''); clearCache();
  try { localStorage.removeItem(`sb-${new URL(SUPABASE_URL).host.split('.')[0]}-auth-token`); } catch {}
  location.reload();
}
async function enterAccount(acc) {
  if (acc.id === me?.id) return feed();
  const r = await sb.auth.setSession({ access_token: acc.at, refresh_token: acc.rt });
  if (r.error) { saveAccounts(accounts().filter(x => x.id !== acc.id)); say('انتهت الجلسة، ادخل من جديد'); return auth(true); }
  keepAccount(r.data.session);
  window.Android?.notify?.('', '', ''); clearCache(); location.reload();
}
// إزالة نهائية: تلغى الجلسة في السيرفر أيضاً
async function removeAccount(acc) {
  saveAccounts(accounts().filter(x => x.id !== acc.id));
  if (acc.id === me?.id) { window.Android?.notify?.('', '', ''); clearCache(); await sb.auth.signOut({ scope: 'local' }); return location.reload(); }
  const temp = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, storageKey: 'removing' } });
  const r = await temp.auth.setSession({ access_token: acc.at, refresh_token: acc.rt });
  if (!r.error) await temp.auth.signOut({ scope: 'local' });
}
function askRemove(acc) {
  const sheet = h('div', { className: 'sheet', onclick: e => { if (e.target === sheet) sheet.remove(); } });
  sheet.append(h('form', { className: 'support', onsubmit: e => e.preventDefault() }, h('b', { textContent: 'إزالة هذا الحساب من الجهاز؟' }),
    btn('إزالة', async () => { sheet.remove(); await removeAccount(acc); if (acc.id !== me?.id) accountsPage(); }), btn('إلغاء', () => sheet.remove())));
  document.body.append(sheet);
}
function accountsPage() {
  nav.hidden = true;
  const top = accounts().find(x => x.id === me?.id) || [...accounts()].sort((x, y) => y.used - x.used)[0];
  const rows = accounts().map(acc => h('div', { className: 'accrow' },
    h('button', { type: 'button', className: 'accgo', onclick: () => enterAccount(acc) }, pic(acc.a), h('b', { dir: 'auto', textContent: acc.u }), acc.id === me?.id && h('i', { textContent: '✓' })),
    Object.assign(btn('✕', () => askRemove(acc)), { className: 'accdel', ariaLabel: L('إزالة') })));
  show(h('div', { className: 'page auth' }, langButton(accountsPage), top && h('button', { type: 'button', className: 'bigacc', ariaLabel: top.u, onclick: () => enterAccount(top) }, pic(top.a)), h('h2', { textContent: 'اختر حساباً' }), ...rows,
    Object.assign(btn('إضافة حساب', () => { if (!me) return auth(true); sessionStorage.setItem('add', '1'); leaveAccount(); }), { className: 'main' }),
    me && Object.assign(btn('رجوع', () => { nav.hidden = false; feed(); }), { className: 'link' })));
}

// زر صغير في الزاوية لتغيير اللغة قبل الدخول
function langButton(redraw) {
  const menu = h('div', { className: 'langmenu', hidden: true }, ...Object.entries(NAMES).map(([id, name]) => h('button', { type: 'button', className: id === lang ? 'on' : '', textContent: name, onclick: () => {
    lang = id; try { localStorage.setItem('lang', id); } catch {}
    setDir(); redraw();
  } })));
  const b = h('button', { type: 'button', className: 'globe', ariaLabel: 'اللغة', onclick: () => menu.hidden = !menu.hidden });
  b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9S14.500 18.500 12 21c-2.500-2.500-3.800-5.500-3.800-9S9.500 5.500 12 3z"/></svg>';
  return h('div', { className: 'langpick' }, b, menu);
}

function auth(other) {
  // بعد «إضافة حساب» نفتح صفحة الدخول مباشرة
  if (sessionStorage.getItem('add')) { sessionStorage.removeItem('add'); other = true; }
  if (!other && accounts().length) return accountsPage();
  const who = h('input', { placeholder: 'الاسم أو اسم المستخدم أو البريد', required: true, autocapitalize: 'none', autocomplete: 'username' });
  const pass = passField();
  const submit = h('button', { className: 'main', textContent: 'تسجيل الدخول' });
  const login = async () => {
    let email = who.value.trim();
    if (!email.includes('@')) {
      const r = await sb.rpc('login_email', { who: email, pw: pass.input.value });
      if (r.error) return say('الدخول بالاسم غير مفعّل بعد، استعمل البريد');
      if (!r.data) return say('المعلومات أو كلمة السر غير صحيحة');
      email = r.data;
    }
    const r = await sb.auth.signInWithPassword({ email, password: pass.input.value });
    if (r.error) return say(/credentials/i.test(r.error.message) ? 'المعلومات أو كلمة السر غير صحيحة' : r.error.message);
    await start();
  };
  const social = (name, label, onclick) => h('button', { type: 'button', className: 'soc', onclick }, h('img', { src: name + '.png', alt: '' }), h('span', { textContent: label }));
  show(h('form', { className: 'page auth', onsubmit: async e => {
    e.preventDefault(); submit.disabled = true;
    try { await login(); } finally { submit.disabled = false; }
  } }, langButton(() => auth(other)), authHead(), who, pass.el, submit, h('div', { className: 'or' }, h('span', { textContent: 'أو' })),
    social('google', 'المتابعة عبر Google', googleLogin), social('facebook', 'المتابعة عبر Facebook', () => say('قريباً')),
    Object.assign(btn('إنشاء حساب', signupPage), { className: 'link bottom' }),
    accounts().length ? Object.assign(btn('رجوع', () => accountsPage()), { className: 'link' }) : null));
}

for (const [ar, fr, en, es] of [
  ['تاريخ الميلاد', 'Date de naissance', 'Date of birth', 'Fecha de nacimiento'], ['اختر ما تحب', 'Choisissez ce que vous aimez', 'Pick what you like', 'Elige lo que te gusta'],
  ['تأكيد', 'Confirmer', 'Confirm', 'Confirmar'], ['إلغاء', 'Annuler', 'Cancel', 'Cancelar'],
  ['لازم يكون عمرك 13 سنة أو أكثر', 'Vous devez avoir au moins 13 ans', 'You must be at least 13', 'Debes tener al menos 13 años']
]) { FR[ar] ||= fr; EN[ar] ||= en; ES[ar] ||= es; }

const LIKES = ['anime', 'sport', 'music', 'artist', 'comedy', 'gamer', 'travel', 'student'];
// أيقونات الاهتمامات نفسها التي تظهر في الملف الشخصي
function likePicker() {
  const picked = new Set();
  const el = h('div', { className: 'badges likes' }, ...LIKES.map(id => {
    const [color, path] = TRAIT_ICONS[id], icon = h('i', {});
    icon.innerHTML = `<svg viewBox="0 0 24 24">${path}</svg>`;
    const b = h('button', { type: 'button', className: 'itag', ariaLabel: tr(FREE[id]), ariaPressed: 'false', onclick: () => {
      picked.has(id) ? picked.delete(id) : picked.add(id);
      b.ariaPressed = String(b.classList.toggle('open', picked.has(id)));
    } }, icon, h('em', { dir: 'auto', textContent: tr(FREE[id]) }));
    icon.style.color = color;
    b.style.setProperty('--c', color);
    return b;
  }));
  return { picked, el };
}

// اختيار تاريخ الميلاد بستايل التطبيق بدل نافذة الهاتف
function birthPicker() {
  const loc = lang === 'ar' ? 'ar-DZ' : lang;
  let value = '';
  const field = h('button', { type: 'button', className: 'datefield', textContent: 'تاريخ الميلاد' });
  field.onclick = () => {
    const last = new Date().getFullYear() - 13;
    const [y0, m0, d0] = value ? value.split('-').map(Number) : [2000, 1, 1];
    const wheel = (list, index) => {
      const col = h('div', { className: 'wheel' }, ...list.map((t, i) => h('button', { type: 'button', dir: 'auto', textContent: String(t), onclick: () => col.scrollTo({ top: i * 40, behavior: 'smooth' }) })));
      const pos = () => Math.max(0, Math.min(list.length - 1, Math.round(col.scrollTop / 40)));
      const mark = () => [...col.children].forEach((b, i) => b.classList.toggle('on', i === pos()));
      col.onscroll = mark;
      return { col, pos, set: () => { col.scrollTop = index * 40; mark(); } };
    };
    const day = wheel(Array.from({ length: 31 }, (_, i) => i + 1), d0 - 1);
    const month = wheel(Array.from({ length: 12 }, (_, i) => new Date(2000, i, 1).toLocaleDateString(loc, { month: 'long' })), m0 - 1);
    const year = wheel(Array.from({ length: last - 1919 }, (_, i) => last - i), last - y0);
    const close = () => sheet.remove();
    const done = () => {
      const y = last - year.pos(), m = month.pos() + 1, d = Math.min(day.pos() + 1, new Date(y, m, 0).getDate());
      value = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      field.textContent = new Date(y, m - 1, d).toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric' });
      field.classList.add('set'); close();
    };
    const sheet = h('div', { className: 'datesheet', onclick: e => { if (e.target === sheet) close(); } },
      h('div', {}, h('b', { textContent: 'تاريخ الميلاد' }), h('div', { className: 'wheels' }, day.col, month.col, year.col),
        h('button', { type: 'button', className: 'dok', textContent: 'تأكيد', onclick: done }), h('button', { type: 'button', className: 'dno', textContent: 'إلغاء', onclick: close })));
    document.body.append(sheet);
    day.set(); month.set(); year.set();
  };
  return { el: field, get value() { return value; } };
}

function signupPage() {
  const full = h('input', { placeholder: 'الاسم', required: true, maxLength: 30, autocomplete: 'name' });
  const birth = birthPicker();
  const email = h('input', { type: 'email', placeholder: 'البريد الإلكتروني', required: true, autocomplete: 'email' });
  const pass = passField();
  const likes = likePicker();
  const submit = h('button', { className: 'main', textContent: 'استمرار' });
  show(h('form', { className: 'page auth signup', onsubmit: async e => {
    e.preventDefault();
    const limit = new Date(); limit.setFullYear(limit.getFullYear() - 13);
    if (!birth.value || new Date(birth.value) > limit) return say('لازم يكون عمرك 13 سنة أو أكثر');
    submit.disabled = true;
    try {
      // تاريخ الميلاد يبقى في بيانات الحساب الخاصة، لا يراه الآخرون
      const d = ok(await sb.auth.signUp({ email: email.value.trim(), password: pass.input.value,
        options: { data: { full_name: full.value.trim(), birth_date: birth.value, likes: [...likes.picked] } } }));
      if (!d.session) return say('أوقف خيار Confirm email في Supabase');
      await start();
    } finally { submit.disabled = false; }
  } }, h('h2', { textContent: 'إنشاء حساب' }), full, birth.el, email, pass.el,
    h('b', { textContent: 'اختر ما تحب' }), likes.el, submit,
    Object.assign(btn('لدي حساب بالفعل', () => auth()), { className: 'link' })));
}

// صورة الحساب: دائرة تضغطها، ثم تحرّك الصورة وتكبّرها داخلها
for (const [ar, fr, en, es] of [['إضافة صورة', 'Ajouter une photo', 'Add a photo', 'Añadir foto'], ['حرّك الصورة وكبّرها', 'Déplacez et zoomez', 'Move and zoom', 'Mueve y amplía'], ['استعمال', 'Utiliser', 'Use', 'Usar'], ['إلغاء إنشاء الحساب', 'Annuler la création du compte', 'Cancel account creation', 'Cancelar la creación de la cuenta']]) {
  FR[ar] = fr; EN[ar] = en; ES[ar] = es;
}
function avatarPicker() {
  const out = { file: null }, S = 640;
  const input = h('input', { type: 'file', accept: 'image/*', hidden: true });
  const face = h('span', { className: 'face' }), cam = h('span', { className: 'cam' }), hint = h('small', { textContent: 'إضافة صورة' });
  face.innerHTML = '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.5"/><path d="M3.5 21c0-8 17-8 17 0z"/></svg>';
  cam.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 100-7 3.5 3.5 0 000 7z"/></svg>';
  const crop = img => {
    const cv = h('canvas', { width: S, height: S }), g = cv.getContext('2d');
    const zoom = h('input', { type: 'range', min: 1, max: 4, step: .01, value: 1, ariaLabel: 'حرّك الصورة وكبّرها' });
    const base = S / Math.min(img.width, img.height);
    let z = 1, x = (S - img.width * base) / 2, y = (S - img.height * base) / 2, last = null;
    const draw = (mask = true) => {
      const w = img.width * base * z, hh = img.height * base * z;
      // الصورة تبقى تغطي الدائرة كلها
      x = Math.min(0, Math.max(S - w, x)); y = Math.min(0, Math.max(S - hh, y));
      g.clearRect(0, 0, S, S); g.drawImage(img, x, y, w, hh);
      if (!mask) return;
      g.fillStyle = '#000a'; g.beginPath(); g.rect(0, 0, S, S); g.moveTo(S - 4, S / 2); g.arc(S / 2, S / 2, S / 2 - 4, 0, 2 * Math.PI); g.fill('evenodd');
      g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(S / 2, S / 2, S / 2 - 4, 0, 2 * Math.PI); g.stroke();
    };
    zoom.oninput = () => { const k = zoom.value / z; z = +zoom.value; x = S / 2 - (S / 2 - x) * k; y = S / 2 - (S / 2 - y) * k; draw(); };
    cv.onpointerdown = e => { last = e; cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = e => { if (!last) return; const k = S / cv.clientWidth; x += (e.clientX - last.clientX) * k; y += (e.clientY - last.clientY) * k; last = e; draw(); };
    cv.onpointerup = cv.onpointercancel = () => { last = null; };
    const box = h('div', { className: 'avcrop' }, h('b', { textContent: 'حرّك الصورة وكبّرها' }), cv, zoom, h('div', {},
      h('button', { type: 'button', textContent: 'إلغاء', onclick: () => box.remove() }),
      h('button', { type: 'button', className: 'ok', textContent: 'استعمال', onclick: () => {
        draw(false);
        cv.toBlob(blob => {
          out.file = new File([blob], 'avatar.jpg', { type: 'image/jpeg' });
          face.replaceChildren(); face.style.backgroundImage = `url(${cv.toDataURL('image/jpeg', .9)})`;
          hint.textContent = L('تغيير الصورة'); box.remove();
        }, 'image/jpeg', .9);
      } })));
    document.body.append(box); draw();
  };
  input.onchange = () => {
    const f = input.files[0]; input.value = '';
    if (!f) return;
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => { URL.revokeObjectURL(url); crop(img); };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  };
  out.el = h('div', { className: 'avpick' }, h('button', { type: 'button', ariaLabel: 'إضافة صورة', onclick: () => input.click() }, face, cam), hint, input);
  return out;
}
async function setup(id) {
  const info = (await sb.auth.getSession()).data.session?.user.user_metadata || {};
  const full = h('input', { placeholder: 'الاسم', maxLength: 30, value: (info.full_name || '').slice(0, 30) });
  const name = h('input', { placeholder: 'اسم المستخدم', minLength: 2, maxLength: 20, required: true, pattern: '[^@]+' });
  const photo = avatarPicker();
  // من دخل بـ Google لم يختر اهتماماته بعد
  const likes = info.likes ? null : likePicker();
  show(h('form', { className: 'page auth finish', onsubmit: async e => {
    e.preventDefault(); me = { id };
    let avatar = null;
    if (photo.file) try { avatar = (await up(photo.file)).url; } catch { say('تعذر رفع الصورة، يمكنك إضافتها لاحقاً'); }
    ok(await sb.from('profiles').insert({ id, username: name.value.trim(), avatar }));
    const extra = { badges: likes ? [...likes.picked] : info.likes.filter(x => LIKES.includes(x)) };
    if (full.value.trim()) extra.display_name = full.value.trim();
    await sb.from('profiles').update(extra).eq('id', id);
    start();
  } }, authHead(), h('h2', { textContent: 'أكمل حسابك' }), photo.el, full, name,
    likes && h('b', { textContent: 'اختر ما تحب' }), likes?.el, h('button', { className: 'main', textContent: 'حفظ' }),
    // للرجوع إلى شاشة الدخول دون إكمال الحساب
    h('button', { type: 'button', className: 'link', textContent: 'إلغاء إنشاء الحساب', onclick: async () => { clearCache(); await sb.auth.signOut({ scope: 'local' }); location.reload(); } })));
}

const seen = new IntersectionObserver(es => es.forEach(x => x.isIntersecting ? x.target.play().catch(() => {}) : x.target.pause()), { threshold: .6 });
const P = {
  reply: 'M10 8V4l-7 7 7 7v-4c5 0 8 1.500 11 6-1-8-5-11-11-11z',
  forward: 'M14 8V4l7 7-7 7v-4c-5 0-8 1.500-11 6 1-8 5-11 11-11z',
  copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 018 0v4',
  gear: 'M10 2h4l.5 3 2 1.200 2.900-1.100 2 3.500-2.400 2v2.800l2.400 2-2 3.500-2.900-1.100-2 1.200-.5 3h-4l-.5-3-2-1.200-2.900 1.100-2-3.500 2.400-2v-2.800l-2.400-2 2-3.500 2.900 1.100 2-1.200zM12 9a3 3 0 100 6 3 3 0 000-6z',
  pin: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.800 7 11 7 11zM12 12.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5z',
  globe: 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  palette: 'M12 3a9 9 0 100 18c2 0 2-1.500 1.500-2.500s0-2.500 1.500-2.500h2c2.500 0 4-1.500 4-4 0-5-4-9-9-9zM7.500 11h.01M10 7.500h.01M15 7.500h.01',
  logout: 'M10 4H4v16h6M9 12h11M16 8l4 4-4 4',
  grid: 'M3 3h18v18H3zM9 3v18M15 3v18M3 9h18M3 15h18',
  play: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM10 8.500l6 3.500-6 3.500z',
  trash: 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6',
  ban: 'M12 3a9 9 0 100 18 9 9 0 000-18zM5.6 5.6l12.8 12.8',
  bell: 'M6 16v-5a6 6 0 1112 0v5l2 2H4zM10 21h4',
  heart: 'M12 20S4 15 4 9a4 4 0 018-1 4 4 0 018 1c0 6-8 11-8 11z',
  pin: 'M12 21v-6M7 15h10l-2-3V5h1V3H8v2h1v7z',
  bubbles: 'M15 10a6 6 0 11-12 0 6 6 0 0112 0zM15.5 8.200a6 6 0 11-6.800 9.500',
  gift: 'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7c-5 0-6-4-3.5-4S12 7 12 7zM12 7c5 0 6-4 3.5-4S12 7 12 7z',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  back: 'M4 12h16M13 5l7 7-7 7',
  phone: 'M5 3h4l2 5-2.500 1.500a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z',
  video: 'M3 6h12v12H3zM15 10l6-3v10l-6-3z',
  photo: 'M3 4h18v16H3zM3 17l5-5 4 4 3-3 6 6M15.500 8.500h.01',
  mic: 'M9 6a3 3 0 016 0v5a3 3 0 01-6 0zM5 11a7 7 0 0014 0M12 18v3',
  send: 'M21 3L3 10l7 3 3 7z',
  home: 'M3 11l9-8 9 8v10h-6v-7H9v7H3z',
  search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5',
  add: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 8v8M8 12h8',
  user: 'M12 3a4.5 4.5 0 100 9 4.5 4.5 0 000-9zM4 21c0-4 3.5-6 8-6s8 2 8 6',
  heart: 'M12 20S3 14.5 3 8.5C3 5.5 5.2 4 7.5 4c2 0 3.5 1.2 4.500 2.800C13 5.2 14.500 4 16.500 4 18.800 4 21 5.500 21 8.500 21 14.500 12 20 12 20z',
  comment: 'M21 12a9 9 0 01-13.5 7.8L3 21l1.2-4.5A9 9 0 1121 12z',
  save: 'M6 3h12v18l-6-5-6 5z'
};
const icon = n => { const s = h('span', { className: 'ic' }); s.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`; return s; };
const ib = (name, label, onclick) => { const b = h('button', { type: 'button', className: 'ib', ariaLabel: label, title: label, onclick }, icon(name)); return b; };
const link = (u, ...x) => { const r = row(u, ...x); r.querySelectorAll('.av, b').forEach(e => { e.style.cursor = 'pointer'; e.onclick = () => profile(u); }); return r; };

// زر تبديل: إعجاب أو حفظ
function toggle(table, p, on, count) {
  const n = h('small', { textContent: count || '' });
  const b = ib(table === 'post_likes' ? 'heart' : 'save', table === 'post_likes' ? 'إعجاب' : 'حفظ', async () => {
    // يتغير الزر فوراً، ويرجع كما كان إذا فشل الإرسال
    b.disabled = true;
    const flip = () => {
      on = !on; b.classList.toggle('full', on);
      if (count !== undefined) { count += on ? 1 : -1; n.textContent = count || ''; }
    };
    flip();
    try {
      const key = { post_id: p.id, user_id: me.id };
      ok(on ? await sb.from(table).insert(key) : await sb.from(table).delete().match(key));
    } catch (e) { flip(); throw e; }
    finally { b.disabled = false; }
  });
  b.classList.toggle('full', on); b.classList.add(table);
  if (count !== undefined) b.append(n);
  return b;
}

async function comments(p, counter) {
  const list = h('div', { className: 'clist' });
  const text = h('input', { placeholder: 'أضف تعليقاً', maxLength: 500 });
  const sheet = h('div', { className: 'sheet', onclick: e => { if (e.target === sheet) sheet.remove(); } });
  const load = async () => {
    const c = ok(await sb.from('post_comments').select().eq('post_id', p.id).order('created_at'));
    const us = c.length ? ok(await sb.from('profiles').select().in('id', [...new Set(c.map(x => x.user_id))])) : [];
    counter.textContent = c.length || '';
    list.replaceChildren(...c.map(x => {
      const u = us.find(y => y.id === x.user_id) || { username: 'مستخدم' };
      const del = x.user_id === me.id && btn('حذف', async () => { ok(await sb.from('post_comments').delete().eq('id', x.id)); load(); });
      return h('div', { className: 'row' }, pic(u.avatar), h('div', { className: 'ctext' }, named(h('b', { textContent: u.username, onclick: () => { sheet.remove(); profile(u); } }), x.user_id), h('span', { dir: 'auto', textContent: x.body })), del);
    }));
    if (!c.length) list.append(h('p', { textContent: 'كن أول من يعلّق' }));
  };
  sheet.append(h('div', {}, btn('إغلاق', () => sheet.remove()), list, h('form', { className: 'row', onsubmit: async e => {
    e.preventDefault(); const body = text.value.trim(); if (!body) return;
    ok(await sb.from('post_comments').insert({ post_id: p.id, user_id: me.id, body })); text.value = ''; load();
  } }, text, h('button', { textContent: 'نشر' }))));
  document.body.append(sheet); load();
}

async function cards(list) {
  if (!list.length) return [];
  const ids = list.map(p => p.id);
  const [l, c, s, f] = (await Promise.all([
    sb.from('post_likes').select('post_id,user_id').in('post_id', ids),
    sb.from('post_comments').select('post_id').in('post_id', ids),
    sb.from('saved_posts').select('post_id').in('post_id', ids).eq('user_id', me.id),
    sb.from('follows').select('following_id').eq('follower_id', me.id)
  ])).map(ok);
  return list.map(p => post(p, l.filter(x => x.post_id === p.id), c.filter(x => x.post_id === p.id).length, s.some(x => x.post_id === p.id), f.some(x => x.following_id === p.user_id)));
}

const watch = new IntersectionObserver(list => list.forEach(async e => {
  if (!e.isIntersecting) return;
  watch.unobserve(e.target);
  track(e.target.post, 'view', e.target.from);
  const { data } = await sb.rpc('see_posts', { ids: [e.target.post] });
  if (data?.[0]) e.target.views.textContent = `${data[0].views} ${L('مشاهدة')}`;
}), { threshold: .5 });
const ago = d => {
  const m = Math.floor((Date.now() - new Date(d)) / 60000);
  return m < 1 ? L('الآن') : m < 60 ? `${m} ${L('د')}` : m < 1440 ? `${Math.floor(m / 60)} ${L('س')}` : `${Math.floor(m / 1440)} ${L('ي')}`;
};
const coin = () => h('img', { className: 'fn coinimg', src: 'coin.png', alt: 'FON' });
// شاشة شراء العملات
const PACKS = [['70', '150'], ['350', '700'], ['700', '1,400'], ['1,400', '2,750'], ['3,500', '6,800'], ['7,000', '13,500']];
function buyCoins() {
  let price = PACKS[0][1];
  let pick = 0;
  const go = h('button', { type: 'button', className: 'buygo', textContent: `شحن · ${price} DA`, onclick: () => paySheet(PACKS[pick].map(v => Number(v.replace(/,/g, '')))) });
  const cards = PACKS.map(([n, p], i) => h('button', { type: 'button', className: i ? 'buypack' : 'buypack on', onclick: () => {
    cards.forEach((c, j) => c.classList.toggle('on', j === i)); price = p; pick = i; go.textContent = `شحن · ${price} DA`;
  } }, coin(), h('b', { textContent: n }), h('small', { textContent: p + ' DA' })));
  show(h('div', { className: 'page' }, topBar('شراء العملات', () => profile()), h('div', { className: 'buygrid' }, ...cards), go));
}
async function support(u) {
  let balance = ok(await sb.rpc('fon_balance'));
  const amount = h('input', { type: 'number', min: 1, step: 1, value: 10, required: true, inputMode: 'numeric' });
  const note = h('input', { placeholder: 'سبب الإرسال (اختياري)', maxLength: 100, dir: 'auto' });
  const sheet = h('div', { className: 'sheet', onclick: e => { if (e.target === sheet) sheet.remove(); } });
  const go = h('button', { textContent: 'أرسل' });
  sheet.append(h('form', { className: 'support', onsubmit: async e => {
    e.preventDefault(); go.disabled = true;
    try {
      if (ok(await sb.rpc('fon_send', { to_id: u.id, amount: Number(amount.value), note: note.value.trim() || null }))) { sheet.remove(); say('تم الإرسال'); }
      else say('رصيدك غير كاف');
    } finally { go.disabled = false; }
  } }, coin(), h('b', { textContent: `${L('دعم')} ${u.username}` }), h('small', { textContent: `${L('رصيدك')}: ${balance} FON` }),
    h('div', { className: 'chips' }, ...[10, 50, 100].map(n => h('button', { type: 'button', textContent: n, onclick: () => amount.value = n }))),
    h('label', {}, 'العدد', amount), note, go, btn('إغلاق', () => sheet.remove())));
  document.body.append(sheet);
}
function followButton(u, followed) {
  if (u.id === me.id) return null;
  const b = h('button', { type: 'button', onclick: async () => {
    const on = b.dataset.on === '1', key = { follower_id: me.id, following_id: u.id };
    b.disabled = true;
    try {
      if (on) ok(await sb.from('follows').delete().match(key));
      else {
        const r = await sb.from('follows').insert(key);
        if (r.error?.code === '42501') { ok(await sb.from('follow_requests').upsert({ requester: me.id, target: u.id }, { ignoreDuplicates: true })); return say('تم إرسال الطلب'); }
        ok(r);
      }
      document.querySelectorAll(`[data-follow="${u.id}"]`).forEach(x => mark(x, !on));
    } finally { b.disabled = false; }
  } });
  const mark = (x, on) => { x.dataset.on = on ? '1' : ''; x.textContent = L(on ? 'متابَع' : 'متابعة'); x.className = on ? 'mini on' : 'mini'; };
  mark(b, followed); b.dataset.follow = u.id;
  const gift = h('button', { type: 'button', className: 'mini', ariaLabel: 'دعم', onclick: () => support(u) }, coin());
  return h('span', { className: 'social' }, b, gift);
}
function post(p, likes, total, saved, followed) {
  const u = { ...p.profiles, id: p.user_id };
  if (u.id === me.id) u.avatar = me.avatar;
  const from = hotIds.has(p.id) ? 'promo' : viewFrom;
  const open = () => { track(p.id, 'visit', from); profile(u); };
  const avatar = pic(u.avatar); avatar.onclick = open;
  let m = null;
  if (p.url) {
    m = p.video ? h('video', { src: p.url, loop: true, muted: true, playsInline: true, controls: true }) : h('img', { loading: 'lazy', decoding: 'async', src: p.url, alt: p.caption || '', loading: 'lazy' });
    if (p.video) seen.observe(m);
  }
  const el = h('article', {});
  const views = h('small', { className: 'views' });
  const own = p.user_id === me.id;
  const del = p.user_id === me.id && btn('حذف', async () => {
    if (!confirm(L('حذف المنشور؟'))) return;
    ok(await sb.from('posts').delete().eq('id', p.id));
    if (p.path) await sb.storage.from('media').remove([p.path]);
    el.remove();
  });
  if (del) del.className = 'quiet';
  const n = h('small', { textContent: total || '' });
  const talk = ib('comment', 'تعليقات', () => comments(p, n)); talk.append(n);
  el.append(avatar, h('div', { className: 'body' },
    h('header', {}, named(h('b', { textContent: u.username, onclick: open }), u.id), ...[followButton(u, followed)].filter(Boolean), h('small', { textContent: ago(p.created_at) }), p.ai && h('small', { className: 'ai', textContent: '🤖 ذكاء اصطناعي' }), h('span', { className: 'grow' }), ...[del].filter(Boolean)),
    ...[p.caption && h('p', { dir: 'auto', textContent: p.caption }), m].filter(Boolean),
    h('footer', {}, toggle('post_likes', p, likes.some(x => x.user_id === me.id), likes.length), !p.no_comments && talk, (own || !p.no_save) && toggle('saved_posts', p, saved), ib('send', 'مشاركة', () => sharePost(p)), ...[p.user_id === me.id && Object.assign(btn('ترويج', () => boost(p.id)), { className: 'mini' })].filter(Boolean), h('span', { className: 'grow' }), views)));
  el.post = p.id; el.from = from; el.views = p.hide_views && !own ? h('small') : views; watch.observe(el);
  return el;
}

// 1500 ← 1.5K و 1000000 ← 1M (بدون تقريب للأعلى)
const short = n => n >= 1e6 ? Math.floor(n / 1e5) / 10 + 'M' : n >= 1e3 ? Math.floor(n / 100) / 10 + 'K' : String(n);
const POSTS = '*,profiles!user_id(username,avatar)';
async function feed() {
  tab(0); viewFrom = 'home';
  const newest = () => sb.from('posts').select(POSTS).is('highlight', null).order('created_at', { ascending: false });
  const [first, boost] = await Promise.all([newest().limit(10).then(ok), sb.rpc('fon_boosted'), loadStars().catch(() => {})]);
  let list = first;
  const hot = boost.data || [];
  hotIds = new Set(hot);
  const [top, vip] = await Promise.all([
    hot.length ? sb.from('posts').select(POSTS).in('id', hot).then(ok) : [],
    stars.size ? newest().in('user_id', [...stars.keys()]).limit(2).then(r => r.data || []) : []
  ]);
  if (hot.length) list = [...top, ...list.filter(p => !hot.includes(p.id))];
  // 5%: منشور من كل 20 لحساب موثق
  vip.forEach((p, i) => { list = list.filter(x => x.id !== p.id); list.splice(i * 20 + 4, 0, p); });
  const ask = h('div', { className: 'ask', onclick: compose }, pic(me.avatar), h('span', { textContent: 'ما الجديد؟' }));
  show(h('div', { className: 'threads' }, h('h1', { className: 'homebar' }, 'Lovia', ib('play', 'فيديوهات', () => videosPage())), storiesRow(), ask, ...await cards(list), !list.length && h('p', { className: 'page', textContent: 'لا توجد منشورات بعد' })));
  if (first.length === 10) more(view.firstElementChild, first[9].created_at, new Set(list.map(p => p.id)));
}
function more(box, before, have) {
  const end = h('div', { className: 'more', textContent: '…' });
  const io = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    try {
      const next = ok(await sb.from('posts').select(POSTS).is('highlight', null).lt('created_at', before).order('created_at', { ascending: false }).limit(10));
      end.replaceWith(...await cards(next.filter(p => !have.has(p.id))));
      if (next.length === 10) more(box, next[9].created_at, have);
    } catch { end.remove(); }
  }, { rootMargin: '600px' });
  box.append(end); io.observe(end);
}

// نفس حساب السعر الموجود في دالة fon_boost بالسيرفر
const price = n => n < 100 ? Math.min(n * 10, 850) : n < 500 ? Math.min(Math.ceil(n * 8.5), 4000) : n * 8;
function viewPicker() {
  const input = h('input', { type: 'number', inputMode: 'numeric', min: 10, max: 100000, placeholder: 'اكتب عدد المشاهدات' });
  const total = h('b', { className: 'total' });
  const get = () => input.validity.badInput ? -1 : Number(input.value || 0);
  const valid = () => { const n = get(); return n === 0 || (Number.isInteger(n) && n >= 10 && n <= 100000); };
  const update = () => {
    const n = get();
    total.textContent = !valid() ? L('العدد من 10 إلى 100000') : n ? `${L('السعر')}: ${cut(price(n))} FON` : '';
    [...tiers.children].forEach(b => b.classList.toggle('on', Number(b.value) === n));
  };
  const tiers = h('div', { className: 'tiers' }, ...[10, 100, 500].map(n => h('button', { type: 'button', className: 'tile', value: n, onclick: () => { input.value = get() === n ? '' : n; update(); } },
    h('b', { textContent: `👁 ${n}` }), h('small', { textContent: `${cut(price(n))} FON` }))));
  input.oninput = update;
  return { el: h('div', { className: 'picker' }, tiers, input, total), get, valid };
}
function compose() {
  tab(2);
  const text = h('textarea', { placeholder: L('ما الجديد؟'), maxLength: 500, rows: 3, dir: 'auto' });
  const preview = h('div', {});
  let chosen = null;
  const clear = () => { chosen = null; file.value = ''; preview.replaceChildren(); check(); };
  const file = h('input', { type: 'file', accept: 'image/*,video/*', hidden: true, onchange: () => {
    chosen = file.files[0]; if (!chosen) return clear();
    const src = URL.createObjectURL(chosen);
    const m = chosen.type.startsWith('video') ? h('video', { src, controls: true, playsInline: true }) : h('img', { src, alt: '' });
    const x = btn('إزالة', clear); x.className = 'quiet';
    preview.replaceChildren(m, x); check();
  } });
  const flags = {}, sw = (key, emoji, label) => {
    const i = h('input', { type: 'checkbox', className: 'sw' }); flags[key] = i;
    return h('label', { className: 'opt' }, h('span', { textContent: emoji }), h('b', { textContent: label }), i);
  };
  const options = h('div', { className: 'card' }, sw('hide_views', '👁', 'إخفاء عدد المشاهدات'), sw('no_save', '🔖', 'منع الحفظ'), sw('no_comments', '💬', 'إغلاق التعليقات'), sw('ai', '🤖', 'محتوى بالذكاء الاصطناعي'));
  const pick = viewPicker();
  const balance = h('small', {});
  sb.rpc('fon_balance').then(r => { if (!r.error) balance.textContent = `${L('رصيدك')}: ${r.data} FON`; });
  const go = btn('نشر', async () => {
    const views = pick.get();
    if (!pick.valid()) return say('العدد من 10 إلى 100000');
    go.disabled = true;
    try {
      const m = chosen ? await up(chosen) : { url: null, path: null };
      const made = ok(await sb.from('posts').insert({ ...m, ...Object.fromEntries(Object.entries(flags).filter(([, i]) => i.checked).map(([k]) => [k, true])), video: !!chosen?.type.startsWith('video'), caption: text.value.trim() || null }).select().single());
      const paid = !views || (await sb.rpc('fon_boost', { post: made.id, views })).data;
      await feed(); say(paid ? 'تم النشر' : 'تم النشر دون ترويج: رصيدك غير كاف');
    } finally { go.disabled = false; }
  });
  const check = () => go.disabled = !chosen && !text.value.trim();
  text.oninput = check; check();
  show(h('div', { className: 'threads' },
    h('div', { className: 'top' }, ib('back', 'رجوع', feed), h('b', { textContent: 'منشور جديد' })), composeTabs(false),
    h('article', {}, pic(me.avatar), h('div', { className: 'body' }, h('b', { textContent: me.username }), text, preview, ib('photo', 'إضافة صورة أو فيديو', () => file.click()))),
    h('div', { className: 'setup' }, h('h2', { textContent: 'إعدادات المنشور' }), options,
      h('h2', { textContent: 'اشترِ مشاهدات' }), balance, pick.el, go), file));
}

const relations = async () => ok(await sb.from('friends').select('a,b,accepted,from:profiles!friends_a_fkey(*),to:profiles!friends_b_fkey(*)'));
function action(u, rows, refresh) {
  const r = rows.find(x => x.a === u.id || x.b === u.id);
  if (!r) return btn('إضافة', async () => { ok(await sb.from('friends').insert({ b: u.id })); refresh(); });
  if (r.accepted) return false;
  if (r.b === me.id) return btn('قبول', async () => { ok(await sb.from('friends').update({ accepted: true }).match({ a: r.a, b: r.b })); refresh(); });
  return h('small', { textContent: 'بانتظار القبول' });
}
const tapRow = (u, open, ...x) => { const r = row(u, ...x); r.style.cursor = 'pointer'; r.onclick = e => { if (!e.target.closest('button')) open(u); }; return r; };


const GONE = 'تم حذف هذه الرسالة';
const preview = body => body === '::del::' ? L(GONE) : body.startsWith('::gm::') ? `🎮 ${L('إكس أو')}` : body.startsWith('::img::') ? '📷 صورة' : body.startsWith('::aud::') ? '🎤 رسالة صوتية' : body.startsWith('::sty::') ? '📖 قصة' : body;
// إعدادات خاصة بكل صديق، محفوظة في هذا الجهاز فقط
const RELS = { love: ['❤️', 'حبيبي'], spouse: ['💍', 'زوجي / زوجتي'], mom: ['👩', 'أمي'], dad: ['👨', 'أبي'], bro: ['🤝', 'أخ / أخت'], best: ['⭐', 'أعز الأصدقاء'], close: ['💛', 'مقرّب'], friend: ['🙂', 'صديق'], known: ['👋', 'من معارفي'], stranger: ['❔', 'غريب'] };
const COLORS = ['', '#0f6b5c', '#7b4dd6', '#d6336c', '#d9480f', '#1c6fd1', '#495057'];
const BACKS = { '': 'none', night: 'linear-gradient(#141a3a,#05060f)', forest: 'linear-gradient(#16382a,#07140e)', rose: 'linear-gradient(#ffd9e6,#fff1e0)', sky: 'linear-gradient(#d6ecff,#f4f9ff)', sunset: 'linear-gradient(#4a1f4f,#a8453a)' };
const chatKey = id => `chat-${me.id}-${id}`;
const prefs = id => { try { return JSON.parse(localStorage.getItem(chatKey(id))) || {}; } catch { return {}; } };
const relTag = id => { const r = relOf(prefs(id)); return r && h('span', { className: 'rel' }, r[0] + ' ', r[1]); };
function styleChat(id) {
  const box = document.querySelector('.chat'), p = prefs(id);
  box.style.setProperty('--mine', p.color || 'var(--brand)');
  box.style.setProperty('--mineText', p.color ? '#fff' : 'var(--on,#fff)');
  // الخلفية تغطي المحادثة كلها: الرأس والرسائل وأسفل الشاشة
  let own = null; try { own = localStorage.getItem(bgKey(id)); } catch {}
  const t = p.bg?.startsWith('t:') && CHAT_THEMES[p.bg.slice(2)] ? p.bg.slice(2) : '';
  box.style.backgroundImage = t ? themeBg(t) : p.bg === 'img' && own ? `url(${own})` : BACKS[p.bg] || 'none';
  box.style.backgroundSize = t ? '96px 96px, cover' : 'cover'; box.style.backgroundPosition = 'center';
  box.style.setProperty('--font', FONTS[p.font || '']);
  const q = box.querySelector('.quickbtn'); if (q) q.textContent = p.quick || '👍';
  box.classList.toggle('hasbg', !!p.bg);
  box.querySelector('.rel')?.remove();
  const tag = relTag(id); if (tag) box.querySelector('.row b').append(tag);
}
const QUICK = ['👍', '❤️', '😂', '😘', '🥰', '😍', '🔥', '😮', '😢'];
const FONTS = { '': 'inherit', serif: 'serif', mono: 'monospace', hand: 'cursive' };
const savePrefs = (id, more) => { try { localStorage.setItem(chatKey(id), JSON.stringify({ ...prefs(id), ...more })); return true; } catch { say('تعذر الحفظ'); return false; } };
const bgKey = id => chatKey(id) + '-bg';
function panel(title, ...items) {
  const s = h('div', { className: 'sheet', onclick: e => { if (e.target === s) s.remove(); } });
  s.append(h('form', { className: 'support', onsubmit: e => e.preventDefault() }, h('b', { textContent: title }), ...items,
    Object.assign(btn('إغلاق', () => s.remove()), { className: 'tier' })));
  document.body.append(s);
}
const between = (q, id) => q.or(`and(sender.eq.${me.id},receiver.eq.${id}),and(sender.eq.${id},receiver.eq.${me.id})`);
async function mediaPanel(u) {
  const rows = ok(await between(sb.from('messages').select(), u.id).or('body.like.::img::*,body.like.::aud::*,body.like.*http*').order('id', { ascending: false }).limit(100));
  const pics = [], rest = [];
  for (const { body } of rows) {
    const url = body.slice(7), safe = url.startsWith(`${SUPABASE_URL}/storage/v1/object/public/media/`);
    if (body.startsWith('::img::') && safe) pics.push(h('img', { src: url, alt: 'صورة', loading: 'lazy', onclick: () => viewImage(url) }));
    else if (body.startsWith('::aud::') && safe) rest.push(h('audio', { src: url, controls: true, preload: 'none' }));
    else for (const link of body.match(/https?:\/\/\S+/g) || []) rest.push(h('a', { href: link, target: '_blank', rel: 'noopener', textContent: link, dir: 'ltr' }));
  }
  panel('الوسائط والملفات والروابط', h('div', { className: 'grid' }, ...pics), ...rest, !pics.length && !rest.length && h('p', { textContent: 'لا يوجد شيء بعد' }));
}
async function pinsPanel(u) {
  const rows = ok(await between(sb.from('messages').select().eq('pinned', true), u.id).order('id', { ascending: false }));
  panel('الرسائل المثبتة', ...rows.map(m => h('p', { dir: 'auto', textContent: msgText(m) })), !rows.length && h('p', { textContent: 'لا توجد رسائل مثبتة' }));
}
async function shareContact(u) {
  try {
    if (navigator.share) await navigator.share({ text: u.username });
    else { await navigator.clipboard.writeText(u.username); say('تم نسخ اسم المستخدم'); }
  } catch {}
}
function pickBackground(u) {
  const f = h('input', { type: 'file', accept: 'image/*', onchange: async () => {
    if (!f.files[0]) return;
    const img = await createImageBitmap(f.files[0]), k = Math.min(1, 1280 / Math.max(img.width, img.height));
    const c = h('canvas', { width: img.width * k, height: img.height * k });
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    try { localStorage.setItem(bgKey(u.id), c.toDataURL('image/jpeg', .7)); } catch { return say('الصورة كبيرة جداً'); }
    savePrefs(u.id, { bg: 'img' }); styleChat(u.id);
  } });
  f.click();
}
function effectsPanel(u) {
  const list = h('div', { className: 'fxlist' });
  const word = h('input', { placeholder: 'كلمة أو عبارة', maxLength: 60 }), emo = h('input', { placeholder: 'الإيموجي', maxLength: 8 });
  const draw = () => list.replaceChildren(...(prefs(u.id).fx || []).map(([w, e], i) =>
    btn(`${e}  ${w}  ✕`, () => { savePrefs(u.id, { fx: prefs(u.id).fx.filter((_, j) => j !== i) }); draw(); })));
  draw();
  panel('تأثيرات الكلمات', list, word, emo, btn('إضافة', () => {
    if (!word.value.trim() || !emo.value.trim()) return;
    savePrefs(u.id, { fx: [...(prefs(u.id).fx || []), [word.value.trim(), emo.value.trim()]] });
    word.value = emo.value = ''; draw();
  }));
}
let fxSeen = {};
function playEffect(id, m) {
  if (!m) return;
  const before = fxSeen[id]; fxSeen[id] = m.id;
  if (before === undefined || m.id <= before) return;
  const hit = (prefs(id).fx || []).find(([w]) => m.body.toLowerCase().includes(w.toLowerCase()));
  if (!hit) return;
  for (let i = 0; i < 24; i++) {
    const s = h('span', { className: 'fx', textContent: hit[1] });
    s.style.left = Math.random() * 90 + '%'; s.style.animationDelay = Math.random() + 's';
    document.body.append(s); setTimeout(() => s.remove(), 3500);
  }
}
const CHAT_THEMES = { hearts: ['قلوب', '♥', '#d6336c', '#4a0d24', '#1c040e'], stars: ['نجوم', '★', '#7b4dd6', '#1b1444', '#07051a'], flowers: ['ورود', '✿', '#c2255c', '#3d1b35', '#150a13'], moon: ['ليل', '☾', '#1c6fd1', '#0d2142', '#040a16'], nature: ['طبيعة', '❀', '#0f6b5c', '#123a2c', '#05140f'], fire: ['لهب', '✦', '#d9480f', '#47180a', '#160703'] };
const themeBg = id => {
  const [, mark, , a, b] = CHAT_THEMES[id];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" fill="white" fill-opacity=".13"><text x="10" y="34" font-size="28">${mark}</text><text x="58" y="80" font-size="18">${mark}</text></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}"), linear-gradient(${a},${b})`;
};
const relOf = p => p.rel === 'custom' && p.custom ? ['✨', p.custom] : RELS[p.rel];
function themePanel(u) {
  const card = (name, background, color, set) => {
    const b = h('button', { type: 'button', className: 'ct' }, h('i'), h('i'), h('small', { textContent: name }));
    b.style.background = background; b.style.setProperty('--c', color || 'var(--brand)');
    b.onclick = () => { savePrefs(u.id, set); styleChat(u.id); b.closest('.sheet').remove(); };
    return b;
  };
  panel('ثيم المحادثة',
    h('div', { className: 'ctgrid' }, card('الافتراضي', 'var(--p)', '', { bg: '', color: '' }),
      ...Object.entries(CHAT_THEMES).map(([id, t]) => card(t[0], themeBg(id), t[2], { bg: 't:' + id, color: t[2] }))),
    h('b', { textContent: 'لون رسائلك' }),
    h('div', { className: 'colors' }, ...COLORS.map(c => { const b = h('button', { type: 'button', ariaLabel: 'لون رسائلك', onclick: () => { savePrefs(u.id, { color: c }); styleChat(u.id); } }); b.style.background = c || 'var(--brand)'; return b; })),
    btn('📷 خلفية من صورك', () => pickBackground(u)));
}
function relPanel(u) {
  const choose = more => {
    savePrefs(u.id, more); styleChat(u.id); syncRel(u.id);
    document.querySelectorAll(`[data-love="${u.id}"]`).forEach(x => x.hidden = !romantic(u.id));
  };
  const item = (icon, label, on, run) => h('button', { type: 'button', className: on ? 'relrow on' : 'relrow', onclick: run }, h('span', { textContent: icon }), h('b', { textContent: label }));
  const now = prefs(u.id);
  const name = h('input', { placeholder: 'اسم خاص بك (8 حروف)', maxLength: 8 });
  const buy = btn(`${L('شراء')} ${cut(250)} FON`, async () => {
    const value = name.value.trim(); if (!value || [...value].length > 8) return say('اكتب من 1 إلى 8 حروف');
    buy.disabled = true;
    await sb.rpc('fon_balance');
    const r = await sb.rpc('fon_buy_label', { label: value });
    buy.disabled = false;
    if (r.error) return say(r.error.message);
    choose({ rel: 'custom', custom: value }); buy.closest('.sheet').remove(); say('تم الشراء');
  });
  panel('من يكون بالنسبة لك؟',
    ...Object.entries(RELS).map(([id, [icon, label]]) => item(icon, label, now.rel === id, e => { choose({ rel: id }); e.currentTarget.closest('.sheet').remove(); })),
    now.custom && item('✨', now.custom, now.rel === 'custom', e => { choose({ rel: 'custom' }); e.currentTarget.closest('.sheet').remove(); }),
    item('✖', 'بدون', !now.rel, e => { choose({ rel: '' }); e.currentTarget.closest('.sheet').remove(); }),
    h('b', { textContent: 'اصنع علاقتك الخاصة' }), name, buy);
}
const notifOn = id => prefs(id).notif !== false;
// مفعّلة تلقائياً (مع التطبيق الجديد) ما لم تُطفأ؛ التطبيق القديم يبقى كما كان حتى لا يفتح الإعدادات من نفسه
const bubbleOn = id => prefs(id).auto ?? (window.Android?.canBubble ? notifOn(id) : prefs(id).notif ?? false);
const FONT_NAMES = { '': 'الأساسي', serif: 'كلاسيكي', mono: 'آلة كاتبة', hand: 'خط اليد' };
function chatSettings(u) {
  const page = h('div', { className: 'chatpage' });
  page.style.backgroundColor = getComputedStyle(document.body).backgroundColor;
  const close = () => page.remove();
  const draw = () => {
    const p = prefs(u.id), theme = p.bg?.startsWith('t:') ? CHAT_THEMES[p.bg.slice(2)]?.[0] : '';
    const pick = (title, key, items, label) => () => panel(title, ...items.map(v => btn(label(v), e => { savePrefs(u.id, { [key]: v }); styleChat(u.id); e.currentTarget.closest('.sheet').remove(); draw(); })));
    const row = (name, label, value, run) => item(name, label, value, async () => { await run(); });
    const toggle = (name, label, checked, change) => h('label', { className: 'item' }, icon(name), h('b', { textContent: label }), h('span', { className: 'grow' }),
      h('input', { type: 'checkbox', className: 'sw', checked, onchange: e => change(e.target.checked) }));
    page.replaceChildren(h('div', { className: 'page' }, topBar('إعدادات المحادثة', close),
      h('div', { className: 'glass menu' },
        toggle('bell', 'الإشعارات', notifOn(u.id), on => { savePrefs(u.id, { notif: on, auto: bubbleOn(u.id) }); window.Android?.mute?.(u.id, !on); }),
        toggle('bubbles', 'فقاعة تلقائية', bubbleOn(u.id), on => { savePrefs(u.id, { auto: on }); window.Android?.friend?.(u.id, u.avatar || '', on); if (on && !window.Android) say('هذا الخيار يعمل في تطبيق أندرويد فقط'); })),
      h('div', { className: 'glass menu' },
        row('heart', 'من يكون بالنسبة لك', relOf(p)?.[1] || 'بدون', () => relPanel(u)),
        row('palette', 'ثيم المحادثة', theme || '', () => themePanel(u)),
        row('gear', 'الخط', FONT_NAMES[p.font || ''], pick('الخط', 'font', Object.keys(FONTS), v => FONT_NAMES[v])),
        row('add', 'التفاعل السريع', p.quick || '👍', pick('التفاعل السريع', 'quick', QUICK, v => v)),
        row('gift', 'تأثيرات الكلمات', '', () => effectsPanel(u))),
      h('div', { className: 'glass menu' },
        row('photo', 'الوسائط والملفات والروابط', '', () => mediaPanel(u)),
        row('pin', 'الرسائل المثبتة', '', () => pinsPanel(u)),
        row('bubbles', 'فتح فقاعة المحادثة', '', () => window.Android?.bubble ? openBubble(u) : say('هذا الخيار يعمل في تطبيق أندرويد فقط')),
        row('send', 'مشاركة جهة الاتصال', '', () => shareContact(u)))));
  };
  // تتحدث القيم بعد إغلاق أي نافذة فرعية
  const watch = new MutationObserver(list => {
    if (!page.isConnected) return watch.disconnect();
    if (list.some(m => [...m.removedNodes].some(n => n.className === 'sheet'))) draw();
  });
  draw(); document.body.append(page); watch.observe(document.body, { childList: true });
}
// رقم أحمر على زر الرسائل
function setBadge(n) {
  const b = nav.children[3]; if (!b) return;
  b.querySelector('.navbadge')?.remove();
  if (n > 0) b.append(h('i', { className: 'navbadge', textContent: n > 99 ? '99+' : String(n) }));
}
async function navBadge() {
  const { data } = await sb.from('messages').select('id,sender').eq('receiver', me.id).order('id', { ascending: false }).limit(200);
  const got = data || [];
  for (const id of new Set(got.map(m => m.sender))) if (lastRead(id) === null) markRead(id, got.find(m => m.sender === id).id);
  setBadge(got.filter(m => m.id > lastRead(m.sender)).length);
}
const favKey = () => `fav-${me.id}`;
let chatFilter = 'all';
const chatTime = t => {
  if (!t) return '';
  const d = new Date(t), loc = lang === 'ar' ? 'ar-DZ' : lang;
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(d).setHours(0, 0, 0, 0)) / 864e5);
  if (days === 0) return d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
  if (days === 1) return L('أمس');
  return d.toLocaleDateString(loc, days < 7 ? { weekday: 'long' } : { day: 'numeric', month: 'numeric' });
};
async function chats() {
  tab(3);
  const [rows, msgs] = await Promise.all([relations(), sb.from('messages').select().order('id', { ascending: false }).limit(200).then(ok)]);
  const favs = new Set(kept(favKey()) || []);
  const list = rows.map(r => {
    const u = r.a === me.id ? r.to : r.from;
    const m = msgs.find(m => m.sender === u.id || m.receiver === u.id);
    const got = msgs.filter(m => m.sender === u.id);
    if (lastRead(u.id) === null) markRead(u.id, got[0]?.id || 0);
    return { u, r, m, n: got.filter(m => m.id > lastRead(u.id)).length };
  }).sort((x, y) => (y.m?.id || 0) - (x.m?.id || 0));
  const found = h('div', { className: 'chatlist' });
  const q = h('input', { type: 'search', className: 'chatsearch', placeholder: 'ابحث عن محادثة' });
  const card = ({ u, r, m, n }) => {
    const el = tapRow(u, r.accepted ? openChat : profile, action(u, rows, chats));
    if (r.accepted) { el.style.userSelect = 'none'; el.oncontextmenu = e => { e.preventDefault(); friendMenu(u); }; }
    el.classList.add('friend');
    const name = el.querySelector('b');
    const tag = relTag(u.id); if (tag) name.append(tag);
    if (m) name.append(h('small', { className: 'last', dir: 'auto', textContent: preview(m.body) }));
    const star = h('button', { type: 'button', className: favs.has(u.id) ? 'star on' : 'star', textContent: favs.has(u.id) ? '★' : '☆', ariaLabel: 'المفضلة', onclick: () => {
      favs.has(u.id) ? favs.delete(u.id) : favs.add(u.id);
      keep(favKey(), [...favs]); star.textContent = favs.has(u.id) ? '★' : '☆'; star.classList.toggle('on', favs.has(u.id));
      if (chatFilter === 'fav') draw();
    } });
    el.append(h('div', { className: 'meta' }, h('time', { textContent: chatTime(m?.created_at) }),
      h('div', {}, n > 0 && h('i', { textContent: n > 99 ? '99+' : String(n) }), star)));
    return el;
  };
  const draw = () => {
    const t = q.value.trim().toLowerCase();
    const shown = list.filter(x => (chatFilter !== 'unread' || x.n > 0) && (chatFilter !== 'fav' || favs.has(x.u.id)) &&
      `${x.u.username} ${x.u.display_name || ''}`.toLowerCase().includes(t));
    found.replaceChildren(...shown.map(card));
    if (!shown.length) found.append(h('p', { textContent: list.length ? 'لا توجد محادثات هنا' : 'ابحث عن أصدقائك وأضفهم لتبدأ المحادثة' }));
  };
  const chips = [['all', 'الكل'], ['unread', 'غير مقروءة'], ['fav', 'المفضلة']].map(([id, label]) => {
    const c = btn(label, () => { chatFilter = id; chips.forEach(x => x.classList.toggle('on', x === c)); draw(); });
    c.className = chatFilter === id ? 'chip on' : 'chip';
    return c;
  });
  q.oninput = draw;
  draw();
  show(h('div', { className: 'page' }, h('div', { className: 'brandbar' }, h('h2', { textContent: 'الرسائل' }), h('span', { className: 'grow' }), ib('search', 'البحث', search), h('img', { src: 'icon-192.png', alt: '' })), q, h('div', { className: 'filters' }, ...chips), found));
}

let recorder = null;
const send = async (to, body, reply) => { ok(await sb.from('messages').insert({ receiver: to, body, ...(reply && { reply_to: reply }) })); load(); };
// الرد على رسالة
let replying = null;
function setReply(m) {
  const bar = $('#reply'); if (!bar) return;
  replying = m; bar.hidden = !m;
  if (!m) return bar.replaceChildren();
  const x = h('button', { type: 'button', className: 'ib', ariaLabel: 'إلغاء', textContent: '✕', onclick: () => setReply(null) });
  bar.replaceChildren(h('div', {}, h('b', { textContent: m.sender === me.id ? 'الرد على نفسك' : `${L('الرد على')} ${chatUser.username}` }), h('span', { dir: 'auto', textContent: quoteImg(m) ? '📷 صورة' : msgText(m) })), quoteImg(m) || '', x);
  $('.composer input[maxlength]')?.focus();
}
function stopRecording(keep) {
  if (!recorder) return;
  recorder.keep = keep; recorder.stop(); recorder = null;
}
// «يكتب الآن»: قناة مشتركة بين الصديقين، لا يُحفظ فيها شيء
let typingCh = null, typingSent = 0, typingTimer;
function showTyping(on) {
  clearTimeout(typingTimer);
  const el = $('#typing'), box = $('#msgs'); if (!el || !box) return;
  const bottom = box.scrollHeight - box.scrollTop - box.clientHeight < 40;
  el.hidden = !on;
  if (bottom) box.scrollTop = box.scrollHeight;
  if (on) typingTimer = setTimeout(() => showTyping(false), 4000);
}
function leaveTyping() {
  clearTimeout(typingTimer);
  if (typingCh) sb.removeChannel(typingCh);
  typingCh = null; typingSent = 0;
}
function joinTyping(id) {
  leaveTyping();
  typingCh = sb.channel('typing-' + [me.id, id].sort().join('-'))
    .on('broadcast', { event: 'typing' }, ({ payload }) => { if (payload.from === id && chat === id) showTyping(payload.on); });
  typingCh.subscribe();
}
// إشارة كل ثانيتين على الأكثر أثناء الكتابة
function sendTyping(on) {
  if (!typingCh || (on && Date.now() - typingSent < 2000) || (!on && !typingSent)) return;
  typingSent = on ? Date.now() : 0;
  typingCh.send({ type: 'broadcast', event: 'typing', payload: { from: me.id, on } });
}
// المحادثة تبقى على آخر رسالة: عند فتح لوحة المفاتيح، وتحميل الصور، ووصول رسائل
// وإذا صعد المستخدم ليقرأ القديم لا نُنزله
function stickBottom(box) {
  let stick = true, last = 0;
  const down = () => { if (stick) box.scrollTop = box.scrollHeight; };
  box.addEventListener('scroll', () => {
    const near = box.scrollHeight - box.scrollTop - box.clientHeight < 60;
    if (near) stick = true; else if (box.scrollTop < last) stick = false;
    last = box.scrollTop;
  }, { passive: true });
  new ResizeObserver(down).observe(box);
  new MutationObserver(down).observe(box, { childList: true, subtree: true });
  box.addEventListener('load', down, true);
  box.addEventListener('loadedmetadata', down, true);
}
function openChat(u) {
  replying = null;
  chat = u.id; chatUser = u; nav.hidden = true;
  const text = h('input', { placeholder: 'رسالة…', maxLength: 2000, oninput: () => sendTyping(!!text.value.trim()), onblur: () => sendTyping(false) });
  const file = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: async () => {
    if (file.files[0]) await send(u.id, '::img::' + (await up(file.files[0])).url);
    file.value = '';
  } });
  const mic = ib('mic', 'رسالة صوتية', async () => {
    if (recorder) { mic.classList.remove('rec'); return stopRecording(true); }
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return say('اسمح باستعمال الميكروفون'); }
    if (chat !== u.id || recorder) return stream.getTracks().forEach(t => t.stop());
    const rec = new MediaRecorder(stream), parts = [];
    rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = async () => {
      stream.getTracks().forEach(t => t.stop());
      if (!rec.keep) return;
      const type = rec.mimeType.split(';')[0] || 'audio/webm';
      const f = new File(parts, 'voice.' + (type.includes('mp4') ? 'm4a' : 'webm'), { type });
      await send(u.id, '::aud::' + (await up(f)).url);
    };
    rec.start(); recorder = rec; mic.classList.add('rec'); say('جارٍ التسجيل… اضغط الميكروفون مرة أخرى للإرسال');
  });
  const back = ib('back', 'رجوع', () => { stopRecording(false); leaveTyping(); chat = null; nav.hidden = false; chats(); });
  const head = row(u, ib('phone', 'مكالمة صوتية', () => startCall(u, false)), ib('video', 'مكالمة فيديو', () => startCall(u, true)), ib('gear', 'إعدادات المحادثة', () => chatSettings(u)), loveButton(u));
  head.prepend(back);
  // أصناف لشكل الفقاعة (مثل مسنجر)
  head.classList.add('tophead'); back.classList.add('backbtn'); head.querySelector('[aria-label="' + L('إعدادات المحادثة') + '"]').classList.add('gearbtn');
  document.documentElement.style.setProperty('--peer', u.avatar ? `url(${JSON.stringify(u.avatar)})` : 'none');
  show(h('div', { className: 'chat' }, h('div', { id: 'heads' }), head, h('button', { type: 'button', id: 'pins', hidden: true }), h('div', { className: 'msgs', id: 'msgs' }), h('div', { id: 'typing', hidden: true, role: 'status', ariaLabel: 'يكتب الآن' }, h('span', { textContent: '✍️' })), h('div', { id: 'reply', hidden: true }),
    h('form', { className: 'row composer', onsubmit: async e => {
      e.preventDefault(); const body = text.value.trim(); if (!body) return;
      // تظهر الرسالة فوراً، وتُرسل في الخلفية
      const to = replying; setReply(null);
      text.value = ''; sendTyping(false);
      const temp = h('p', { dir: 'auto', className: 'mine pending', textContent: body }), box = $('#msgs');
      box.append(temp); box.scrollTop = box.scrollHeight;
      try { await send(u.id, body, to?.id); temp.classList.remove('pending'); }
      catch { if (to && !replying) setReply(to); temp.remove(); text.value = text.value ? `${body} ${text.value}` : body; say('تعذر الإرسال'); }
    } }, ib('photo', 'إرسال صورة', () => file.click()), mic, text, h('button', { type: 'button', className: 'ib quickbtn', ariaLabel: 'التفاعل السريع', onclick: () => send(u.id, prefs(u.id).quick || '👍').catch(() => say('تعذر الإرسال')) }), Object.assign(ib('send', 'إرسال'), { type: 'submit', className: 'ib sendbtn' })), file));
  stickBottom($('#msgs'));
  joinTyping(u.id);
  // التطبيق 2.4 يرسم الفقاعة فوق النافذة بنفسه
  if (document.documentElement.classList.contains('bubble') && window.Android?.head) {
    document.documentElement.classList.add('nativehead');
    Android.head(u.avatar || '');
  }
  styleChat(u.id);
  keep('u-' + u.id, u);
  const old = kept(`msgs-${me.id}-${u.id}`);
  if (old?.length) { const box = $('#msgs'); box.append(...old.reverse().map(m => bubble(m, [], old))); box.scrollTop = box.scrollHeight; }
  drawHeads();
  if (romantic(u.id)) syncRel(u.id);
  load();
}
function bubble(m, reacts = [], all = []) {
  const mine = m.sender === me.id;
  const p = h('p', { dir: 'auto', className: mine ? 'mine' : '' });
  if (m.body === '::del::') { p.id = 'm' + m.id; p.classList.add('gone'); p.textContent = L(GONE); return p; }
  const kind = m.body.slice(0, 7), url = m.body.slice(7);
  const safe = url.startsWith(`${SUPABASE_URL}/storage/v1/object/public/media/`);
  if (kind === '::sty::' || (kind === '::img::' && safe)) p.classList.add('media'); // الصور بدون إطار
  if (kind === '::img::' && safe) {
    // لمسة قصيرة تفتح الصورة، أما الضغط المطوّل والسحب فللقائمة والرد
    let at = 0, sx = 0, sy = 0;
    p.append(h('img', { src: url, alt: 'صورة', draggable: false,
      onpointerdown: e => { at = Date.now(); sx = e.clientX; sy = e.clientY; },
      onclick: e => { if (Date.now() - at < 450 && Math.hypot(e.clientX - sx, e.clientY - sy) < 10) viewImage(url); } }));
  }
  else if (kind === '::sty::') p.append(storyCard(url));
  else if (kind === '::aud::' && safe) p.append(h('audio', { src: url, controls: true, preload: 'metadata' }));
  else p.textContent = m.body;
  if (m.created_at) p.append(h('time', { textContent: new Date(m.created_at).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' }) }));
  p.id = 'm' + m.id;
  if (m.edited) p.append(h('small', { className: 'edited', textContent: 'معدّلة' }));
  if (reacts.length) p.append(h('span', { className: 'rx', textContent: reacts.map(r => r.emoji).join(' ') }));
  if (m.reply_to) {
    const q = all.find(x => x.id === m.reply_to);
    const img = q && quoteImg(q);
    p.prepend(h('span', { className: img ? 'quote photo' : 'quote', dir: 'auto', onclick: () => document.getElementById('m' + m.reply_to)?.scrollIntoView({ block: 'center', behavior: 'smooth' }) }, img || (q ? msgText(q) : L('رسالة سابقة'))));
  }
  let timer, x0 = null, y0 = 0;
  const stop = () => clearTimeout(timer);
  const open = () => { stop(); messageMenu(m, reacts); };
  const rest = () => { stop(); x0 = null; p.style.transform = ''; };
  p.onpointerdown = e => { stop(); x0 = e.clientX; y0 = e.clientY; timer = setTimeout(open, 450); };
  // السحب جانباً للرد مثل مسنجر
  p.onpointermove = e => {
    if (x0 === null) return;
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 10 || Math.abs(e.clientY - y0) > 10) stop();
    if (Math.abs(dx) > Math.abs(e.clientY - y0)) p.style.transform = `translateX(${Math.max(-60, Math.min(60, dx))}px)`;
  };
  p.onpointerup = e => { const go = x0 !== null && Math.abs(e.clientX - x0) > 50 && Math.abs(e.clientY - y0) < 40; rest(); if (go) setReply(m); };
  p.onpointercancel = p.onpointerleave = rest;
  p.oncontextmenu = e => { e.preventDefault(); open(); };
  return p;
}
// عارض الصور بملء الشاشة: تكبير بإصبعين أو بلمستين، وتحريك بإصبع
function viewImage(src) {
  if (document.querySelector('.viewer, .sheet')) return;
  const img = h('img', { src, alt: 'صورة', draggable: false });
  const box = h('div', { className: 'viewer' }, img);
  let s = 1, x = 0, y = 0, lastTap = 0, moved = false;
  const points = new Map();
  const limit = (v, size, view) => { const max = Math.max(0, (size * s - view) / 2); return Math.min(max, Math.max(-max, v)); };
  const draw = () => {
    x = limit(x, img.offsetWidth, box.clientWidth); y = limit(y, img.offsetHeight, box.clientHeight);
    img.style.transform = `translate(${x}px,${y}px) scale(${s})`;
  };
  // يكبّر مع إبقاء النقطة التي تحت الأصابع في مكانها
  const zoom = (next, px, py) => {
    next = Math.min(6, Math.max(1, next));
    const cx = px - box.clientWidth / 2, cy = py - box.clientHeight / 2;
    x = cx - (cx - x) * next / s; y = cy - (cy - y) * next / s; s = next; draw();
  };
  const two = () => { const [a, b] = [...points.values()]; return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  box.onpointerdown = e => {
    if (e.target.tagName === 'BUTTON') return;
    if (!points.size) moved = false;
    points.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
    box.setPointerCapture(e.pointerId);
  };
  box.onpointermove = e => {
    const pt = points.get(e.pointerId); if (!pt) return;
    const dx = e.clientX - pt.x, dy = e.clientY - pt.y;
    const before = points.size === 2 && two();
    pt.x = e.clientX; pt.y = e.clientY;
    if (Math.hypot(pt.x - pt.sx, pt.y - pt.sy) > 10) moved = true;
    if (before) {
      moved = true;
      const now = two();
      x += now.x - before.x; y += now.y - before.y;
      if (before.d) zoom(s * now.d / before.d, now.x, now.y);
    } else if (points.size === 1) { x += dx; y += dy; draw(); }
  };
  box.onpointerup = e => {
    if (!points.delete(e.pointerId) || points.size || moved) return;
    if (Date.now() - lastTap < 300) { zoom(s > 1 ? 1 : 2.5, e.clientX, e.clientY); lastTap = 0; }
    else lastTap = Date.now();
  };
  box.onpointercancel = e => points.delete(e.pointerId);
  // زر الرجوع في الهاتف يغلق الصورة ولا يخرج من المحادثة
  const close = () => { removeEventListener('popstate', close); box.remove(); };
  addEventListener('popstate', close);
  history.pushState({ viewer: 1 }, '');
  box.append(h('button', { type: 'button', textContent: '✕', ariaLabel: 'إغلاق', onclick: () => history.back() }));
  document.body.append(box);
}
function messageMenu(m, reacts) {
  if (document.querySelector('.sheet')) return;
  const mine = m.sender === me.id, isText = !/^::(img|aud|sty)::/.test(m.body);
  const sheet = h('div', { className: 'sheet' });
  const born = Date.now();
  // رفع الإصبع بعد الضغط المطوّل لا يغلق القائمة
  sheet.onclick = e => { if (e.target === sheet && Date.now() - born > 500) sheet.remove(); };
  const box = h('form', { className: 'support mmenu', onsubmit: e => e.preventDefault() });
  const done = async request => { ok(await request); sheet.remove(); load(); };
  const group = () => { const g = h('div', { className: 'mgroup' }); box.append(g); return g; };
  const act = (g, label, name, fn, danger) => g.append(h('button', { type: 'button', className: danger ? 'mact danger' : 'mact', onclick: fn }, h('b', { textContent: label }), icon(name)));
  const step = title => box.replaceChildren(h('i', { className: 'grab' }), h('b', { textContent: title }));
  const main = () => {
    const current = reacts.find(r => r.user_id === me.id)?.emoji;
    box.replaceChildren(h('i', { className: 'grab' }), h('div', { className: 'emojis' }, ...['❤️', '😂', '😮', '😢', '👍', '🔥'].map(emoji => h('button', { type: 'button', textContent: emoji, className: emoji === current ? 'on' : '', onclick: () => done(emoji === current
      ? sb.from('message_reactions').delete().match({ message_id: m.id, user_id: me.id })
      : sb.from('message_reactions').upsert({ message_id: m.id, user_id: me.id, emoji })) }))));
    const g = group();
    act(g, 'رد', 'reply', () => { sheet.remove(); setReply(m); });
    if (isText) act(g, 'نسخ', 'copy', async () => {
      try { await navigator.clipboard.writeText(m.body); }
      catch { const t = h('textarea', { value: m.body }); document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); }
      sheet.remove(); say('تم النسخ');
    });
    if (mine && isText) act(g, 'تعديل', 'edit', () => {
      step('تعديل');
      const input = h('input', { dir: 'auto', value: m.body, maxLength: 2000 });
      box.append(input, Object.assign(btn('حفظ', () => { const body = input.value.trim(); if (body) done(sb.rpc('msg_edit', { mid: m.id, new_body: body })); }), { className: 'tier' }));
      input.focus();
    });
    act(g, 'تحويل', 'forward', async () => {
      const friends = (await relations()).filter(r => r.accepted).map(r => r.a === me.id ? r.to : r.from);
      step('تحويل إلى');
      box.append(...friends.map(u => {
        const send_ = btn('إرسال', async () => { send_.disabled = true; ok(await sb.from('messages').insert({ receiver: u.id, body: m.body })); send_.textContent = '✓'; load(); });
        return row(u, send_);
      }));
    });
    act(g, m.pinned ? 'إلغاء التثبيت' : 'تثبيت', 'pin', () => done(sb.rpc('msg_pin', { mid: m.id, pin: !m.pinned })));
    act(g, 'تعيين تذكير', 'clock', () => {
      step('تعيين تذكير');
      const set = at => { saveReminders([...reminders(), { at, text: msgText(m), from: chat }]); sheet.remove(); say('تم ضبط التذكير'); };
      const times = group();
      for (const [label, hours] of [['بعد ساعة', 1], ['بعد 3 ساعات', 3], ['غداً', 24]]) act(times, label, 'clock', () => set(Date.now() + hours * 36e5));
      const when = h('input', { type: 'datetime-local' });
      box.append(when, Object.assign(btn('حفظ', () => { const at = new Date(when.value).getTime(); if (at > Date.now()) set(at); else say('اختر وقتاً في المستقبل'); }), { className: 'tier' }));
    });
    if (mine) act(group(), 'حذف', 'trash', () => {
      step('حذف الرسالة عند الطرفين؟');
      const g2 = group();
      act(g2, 'حذف', 'trash', () => done(sb.rpc('msg_unsend', { mid: m.id })), true);
      act(g2, 'إلغاء', 'back', main);
    }, true);
  };
  main(); sheet.append(box); document.body.append(sheet);
}
const msgText = m => m.body === '::del::' ? L(GONE) : m.body.startsWith('::img::') ? '📷' : m.body.startsWith('::aud::') ? '🎤' : m.body.startsWith('::sty::') ? '📖' : m.body.slice(0, 80);
// صورة مصغّرة للرسالة المردود عليها
const quoteImg = m => {
  const url = m.body.slice(7);
  return m.body.startsWith('::img::') && url.startsWith(`${SUPABASE_URL}/storage/v1/object/public/media/`) && h('img', { src: url, alt: 'صورة', className: 'qimg' });
};
// التذكيرات محفوظة في الجهاز وتظهر عندما يكون التطبيق مفتوحاً
const reminders = () => { try { return JSON.parse(localStorage.getItem('rem-' + me.id)) || []; } catch { return []; } };
const saveReminders = list => { try { localStorage.setItem('rem-' + me.id, JSON.stringify(list)); } catch {} };
setInterval(() => {
  if (!me || document.querySelector('.sheet')) return;
  const list = reminders(), i = list.findIndex(r => r.at <= Date.now());
  if (i < 0) return;
  const [r] = list.splice(i, 1); saveReminders(list);
  const sheet = h('div', { className: 'sheet' });
  sheet.append(h('form', { className: 'support', onsubmit: e => e.preventDefault() }, h('b', { textContent: '⏰ تذكير' }), h('p', { dir: 'auto', textContent: r.text }),
    Object.assign(btn('إغلاق', () => sheet.remove()), { className: 'tier' })));
  document.body.append(sheet);
}, 15000);
async function load() {
  const id = chat; if (!id) return;
  const d = ok(await sb.from('messages').select().or(`and(sender.eq.${me.id},receiver.eq.${id}),and(sender.eq.${id},receiver.eq.${me.id})`).order('id', { ascending: false }).limit(100));
  const box = $('#msgs'); if (!box || chat !== id) return;
  keep(`msgs-${me.id}-${id}`, d.slice(0, 30));
  // الطلبات الثلاثة معاً بدل واحد بعد الآخر
  const [rxr, pinr, seenr] = await Promise.all([
    d.length ? sb.from('message_reactions').select().in('message_id', d.map(m => m.id)) : { data: [] },
    sb.from('messages').select().eq('pinned', true).or(`and(sender.eq.${me.id},receiver.eq.${id}),and(sender.eq.${id},receiver.eq.${me.id})`),
    sb.from('chat_seen').select('last_id').match({ reader: id, other: me.id }).maybeSingle()
  ]);
  const rx = rxr.data || [];
  const pins = (pinr.data || []).filter(m => m.pinned);
  // ما قرأه الطرف الآخر، وتسجيل ما قرأته أنا
  const got = d.find(m => m.sender === id);
  if (got && document.visibilityState === 'visible') { markRead(id, got.id); navBadge(); }
  if (got && document.visibilityState === 'visible') sb.rpc('mark_seen', { peer: id, upto: got.id }).then(() => {});
  const seenId = seenr.data?.last_id || 0;
  if (chat !== id) return;
  const bar = $('#pins'), last = pins.at(-1);
  bar.hidden = !last;
  if (last) { bar.textContent = `📌 ${msgText(last)}`; bar.onclick = () => document.getElementById('m' + last.id)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  const atEnd = !box.childElementCount || box.scrollHeight - box.scrollTop - box.clientHeight < 80, top = box.scrollTop;
  box.replaceChildren(...d.reverse().map(m => bubble(m, rx.filter(r => r.message_id === m.id), d)));
  playEffect(d.at(-1) && (d.at(-1).sender === me.id ? d.at(-1).receiver : d.at(-1).sender), d.at(-1));
  const lastSeen = d.filter(m => m.sender === me.id && m.id <= seenId).at(-1);
  if (lastSeen) {
    const mark = pic(chatUser.avatar); mark.classList.add('seen');
    box.querySelector('#m' + lastSeen.id)?.after(mark);
  }
  box.scrollTop = atEnd ? box.scrollHeight : top;
}

// المكالمات: WebRTC، والإشارات عبر Supabase Realtime
let call = null;
const signal = async (to, data) => {
  const c = sb.channel('call-' + to);
  await c.send({ type: 'broadcast', event: 'sig', payload: { ...data, from: me.id } });
  sb.removeChannel(c);
};
function endCall(tell = true) {
  const c = call; if (!c) return; call = null;
  clearTimeout(c.timer);
  if (tell) signal(c.peer, { kind: 'end', id: c.id });
  c.pc?.close(); c.stream?.getTracks().forEach(t => t.stop()); c.el.remove();
}
function newCall(u, id, video, text) {
  const c = call = { peer: u.id, id, video };
  c.status = h('p', { textContent: text });
  c.remote = h('video', { autoplay: true, playsInline: true });
  c.local = h('video', { autoplay: true, playsInline: true, muted: true, className: 'self' });
  c.buttons = h('div', { className: 'row' }, Object.assign(btn('إنهاء', () => endCall()), { className: 'red' }));
  c.el = h('div', { className: video ? 'call' : 'call audio' }, pic(u.avatar), h('h2', { textContent: u.username }), c.status, c.remote, c.local, c.buttons);
  c.timer = setTimeout(() => { say('لا يوجد رد'); endCall(); }, 45000);
  document.body.append(c.el);
  return c;
}
async function connect(c) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: c.video });
  if (call !== c) { stream.getTracks().forEach(t => t.stop()); return false; }
  c.stream = stream; c.local.srcObject = stream;
  c.pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
  stream.getTracks().forEach(t => c.pc.addTrack(t, stream));
  c.pc.ontrack = e => c.remote.srcObject = e.streams[0];
  c.pc.onconnectionstatechange = () => {
    if (c.pc.connectionState === 'connected') { clearTimeout(c.timer); c.status.textContent = L('متصل'); }
    if (c.pc.connectionState === 'failed') { say('تعذر الاتصال بين الشبكتين'); endCall(); }
  };
  return true;
}
const gathered = pc => new Promise(done => {
  if (pc.iceGatheringState === 'complete') return done();
  setTimeout(done, 3000);
  pc.addEventListener('icegatheringstatechange', () => pc.iceGatheringState === 'complete' && done());
});
async function negotiate(c, offer) {
  try {
    if (!await connect(c)) return;
    if (offer) await c.pc.setRemoteDescription({ type: 'offer', sdp: offer });
    await c.pc.setLocalDescription(offer ? await c.pc.createAnswer() : await c.pc.createOffer());
    await gathered(c.pc);
    if (call === c) await signal(c.peer, { kind: offer ? 'answer' : 'offer', id: c.id, video: c.video, sdp: c.pc.localDescription.sdp });
  } catch { say('تعذرت المكالمة، اسمح بالميكروفون والكاميرا'); endCall(); }
}
function startCall(u, video) {
  if (call) return;
  stopRecording(false);
  negotiate(newCall(u, crypto.randomUUID(), video, 'جارٍ الاتصال…'));
}
async function onSignal({ payload: s }) {
  if (s.kind === 'offer') {
    const r = (await relations()).find(x => x.accepted && (x.a === s.from || x.b === s.from));
    if (!r) return;
    if (call) return signal(s.from, { kind: 'end', id: s.id });
    const c = newCall(r.a === me.id ? r.to : r.from, s.id, s.video, s.video ? 'مكالمة فيديو واردة' : 'مكالمة صوتية واردة');
    const yes = btn('رد', () => { yes.remove(); c.status.textContent = L('جارٍ الاتصال…'); negotiate(c, s.sdp); });
    c.buttons.prepend(yes);
  } else if (call && s.id === call.id && s.from === call.peer) {
    if (s.kind === 'answer') await call.pc.setRemoteDescription({ type: 'answer', sdp: s.sdp });
    else { say('انتهت المكالمة'); endCall(false); }
  }
}

var SKIN_ICONS = { 'bg-hearts': '💗', 'bg-stars': '⭐', 'bg-ball': '⚽', 'bg-rose': '🌹', 'bg-moon': '🌙', 'bg-space': '🪐', 'bg-game': '🎮', 'bg-cat': '🐱', 'bg-snow': '❄️', 'bg-music': '🎵' };
function paint() {
  let theme = '';
  try { theme = localStorage.getItem('theme') || ''; } catch {}
  theme ||= 'dark';
  document.documentElement.dataset.theme = theme;
  let skin = '';
  try { skin = localStorage.getItem('skin') || ''; } catch {}
  document.documentElement.dataset.skin = skin;
  const found = typeof SKIN_ICONS === 'object' && SKIN_ICONS[skin];
  document.body.style.backgroundImage = found ? `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="90" height="90" opacity=".16"><text x="8" y="32" font-size="24">${found}</text><text x="52" y="76" font-size="18">${found}</text></svg>`)}")` : '';
}
paint();
async function save(v) { ok(await sb.from('profiles').update(v).eq('id', me.id)); Object.assign(me, v); paint(); profile(); }
async function wallet() {
  const balance = ok(await sb.rpc('fon_balance'));
  const friends = (await relations()).filter(r => r.accepted).map(r => r.a === me.id ? r.to : r.from);
  const inbox = ok(await sb.rpc('fon_inbox'));
  const daily = btn('خذ الهدية اليومية', async () => {
    daily.disabled = true;
    if (ok(await sb.rpc('fon_daily'))) { say('+50 FON'); wallet(); } else say('أخذت هدية اليوم، ارجع غداً');
  });
  show(h('div', { className: 'page' }, topBar('محفظة FON', () => profile()),
    h('div', { className: 'coin' }, coin(), h('b', { textContent: `${balance} FON` })), daily,
    ...inbox.map(x => h('p', { dir: 'auto', textContent: `🪙 +${x.amount} @${x.username}${x.note ? ' — ' + x.note : ''}` })),
    h('h2', { textContent: 'أرسل لأصدقائك' }),
    ...friends.map(u => row(u, btn('أرسل 10', async () => {
      if (ok(await sb.rpc('fon_send', { to_id: u.id, amount: 10 }))) { say('تم الإرسال'); wallet(); } else say('رصيدك غير كاف');
    })))));
}

const topBar = (title, back, end) => h('div', { className: 'top' }, back && ib('back', 'رجوع', back), h('b', { textContent: title }), h('span', { className: 'grow' }), end);
const photoOf = p => p.video ? h('video', { src: p.url, muted: true, preload: 'metadata' }) : p.url ? h('img', { loading: 'lazy', decoding: 'async', src: p.url, alt: '' }) : h('span', { dir: 'auto', textContent: p.caption });

async function profile(u = me, src = 'profile') {
  const own = u.id === me.id;
  chat = null; nav.hidden = false; tab(own ? 4 : -1);
  const count = async col => (await sb.from('follows').select('*', { count: 'exact', head: true }).eq(col, u.id)).count || 0;
  const [full, all, followers, following, mine, rows] = await Promise.all([
    sb.from('profiles').select().eq('id', u.id).single().then(ok),
    sb.from('posts').select(POSTS).eq('user_id', u.id).order('created_at', { ascending: false }).then(ok),
    count('following_id'), count('follower_id'),
    sb.from('follows').select().match({ follower_id: me.id, following_id: u.id }).then(ok),
    own ? [] : relations()
  ]);
  if (own) Object.assign(full, { avatar: me.avatar, wallpaper: me.wallpaper });
  const locked = !own && full.is_private && !mine.length;
  const posts = bySaved(all.filter(p => !p.highlight), u.id === me.id ? me.grid : u.grid);
  const shared = !own && !locked && full.show_fon ? (await sb.rpc('fon_public', { who: u.id })).data : null;
  const fon = own ? h('div', { className: 'fonpill' },
      h('button', { type: 'button', className: 'fonplus', textContent: '+', ariaLabel: 'شراء العملات', onclick: buyCoins }),
      h('button', { type: 'button', className: 'fonnum', textContent: short(ok(await sb.rpc('fon_balance'))), onclick: wallet }),
      coin())
    : shared != null && h('div', { className: 'fon' }, coin(), short(shared));
  const from = src;
  const open = async (list, src = 'profile') => { viewFrom = src === 'profile' && from === 'search' ? 'search' : src; show(h('div', { className: 'threads' }, topBar('المنشورات', () => profile(u)), ...await cards(list))); };
  const cover = h('div', { className: 'banner' });
  // صورة الخلفية تظهر كاملة
  if (!own && full.hide_avatar) cover.style.background = '#fff';
  else if (locked) cover.style.background = 'var(--p)';
  else if (full.wallpaper) cover.append(h('img', { src: full.wallpaper, alt: '' }));
  const corner = own ? ib('gear', 'الإعدادات', settings) : ib('back', 'رجوع', search);
  corner.classList.add('corner', own ? 'end' : 'start');
  const stat = (n, t) => h('div', {}, h('b', { textContent: n }), h('small', { textContent: t }));

  let actions, studioHint;
  if (own) {
    const made = me.pro ? (await sb.from('posts').select('id', { count: 'exact', head: true }).eq('user_id', me.id).is('highlight', null)).count || 0 : 0;
    actions = [btn('تعديل الملف', editProfile), ...(made >= 3 ? [btn('🎬 استوديو Lovia', studio)] : [])];
    if (me.pro && made < 3) studioHint = h('small', { textContent: `${L('يظهر استوديو Lovia بعد نشر 3 منشورات')} (${made}/3)` });
  }
  else {
    const ask = { requester: me.id, target: u.id };
    const asked = locked && ok(await sb.from('follow_requests').select().match(ask)).length;
    const follow = btn(mine.length ? 'إلغاء المتابعة' : asked ? 'تم إرسال الطلب' : full.is_private ? 'طلب متابعة' : 'متابعة', async () => {
      const key = { follower_id: me.id, following_id: u.id };
      if (mine.length) ok(await sb.from('follows').delete().match(key));
      else if (asked) ok(await sb.from('follow_requests').delete().match(ask));
      else if (full.is_private) ok(await sb.from('follow_requests').insert(ask));
      else ok(await sb.from('follows').insert(key));
      profile(u);
    });
    const r = rows.find(x => x.a === u.id || x.b === u.id);
    actions = [follow, r?.accepted ? btn('رسالة', () => openChat(full)) : action(full, rows, () => profile(u))];
  }

  // القصص المميزة
  const circle = (label, inside, onclick) => h('button', { type: 'button', className: 'hl', onclick }, h('span', { className: 'ring' }, inside), h('small', { dir: 'auto', textContent: label }));
  const file = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: async () => {
    if (!file.files[0]) return;
    const name = prompt(L('اسم القصة المميزة'))?.trim().slice(0, 20);
    if (name) { ok(await sb.from('posts').insert({ ...await up(file.files[0]), video: false, highlight: name })); profile(); }
    file.value = '';
  } });
  const names = [...new Set(all.map(p => p.highlight).filter(Boolean))];
  const highlights = h('div', { className: 'hls' },
    own && circle(L('جديد'), '+', () => file.click()),
    ...names.map(name => { const list = all.filter(p => p.highlight === name); return circle(name, photoOf(list[0]), () => open(list)); }), file);

  const grid = h('div', { className: 'grid' });
  const fill = (list, b) => {
    [...tabs.children].forEach(x => x.classList.toggle('on', x === b));
    grid.replaceChildren(...list.map(p => h('button', { type: 'button', onclick: () => open([p], b === saved ? 'saved' : 'profile') }, photoOf(p))));
    if (!list.length) grid.append(h('p', { textContent: 'لا توجد منشورات بعد' }));
  };
  const first = ib('grid', 'المنشورات', () => fill(posts, first));
  const videos = ib('play', 'الفيديوهات', () => fill(posts.filter(p => p.video), videos));
  const saved = own && ib('save', 'المحفوظات', async () => {
    const ids = ok(await sb.from('saved_posts').select('post_id').eq('user_id', me.id)).map(x => x.post_id);
    fill(ids.length ? ok(await sb.from('posts').select(POSTS).in('id', ids)) : [], saved);
  });
  const tabs = h('div', { className: 'tabs' }, first, videos, saved);

  show(h('div', { className: 'profile' },
    cover, corner,
    h('div', { className: 'info' }, pic(full.avatar),
      named(h('h2', { dir: 'auto', textContent: (full.display_name || full.username) + (full.is_private ? ' 🔒' : ''), style: 'font-family:' + fontOf(full) }), u.id), /^https?:\/\//i.test(full.link || '') ? h('a', { className: 'plink', href: full.link, target: '_blank', rel: 'noopener', textContent: full.link.replace(/^https?:\/\//i, ''), dir: 'ltr' }) : '', h('div', { className: 'glass' }, !locked && badgeRow(full), fon,
      !locked && full.bio && h('p', { dir: 'auto', textContent: full.bio }),
      h('div', { className: 'stats' }, !locked && stat(posts.length, 'منشور'), stat(followers, 'متابِع'), stat(following, 'يتابع'))),
      h('div', { className: 'acts' }, ...actions.filter(Boolean)), studioHint),
    ...(locked ? [h('div', { className: 'lock' }, h('span', { textContent: '🔒' }), h('b', { textContent: 'هذا الحساب خاص' }), h('small', { textContent: 'تابع الحساب وانتظر القبول لتشوف المنشورات' }))] : [highlights, tabs, grid])));
  fill(posts, first);
}

const NAME_FONTS = { '': ['Normal', 'inherit'], pacifico: ['Pacifico', "'Pacifico', cursive"], caveat: ['Caveat', "'Caveat', cursive"], playfair: ['Playfair', "'Playfair Display', serif"], lobster: ['Lobster', "'Lobster', cursive"], cairo: ['Cairo', "'Cairo', sans-serif"] };
const FONT_PRICE = 500; // سعر الخط الواحد
const fontOf = u => NAME_FONTS[u.name_font]?.[1] || 'inherit';
Object.assign(FR, Object.fromEntries(`تغيير نمط الاسم=Changer le style du nom|شراء=Acheter|الخاصية لم تُفعّل بعد=Fonction pas encore activée|الروابط=Liens|إضافة رابط=Ajouter un lien|البنرات=Bannières|غيّر صورة خلفية ملفك=Changez l’image de fond du profil|الجنس=Genre|أفضل عدم الإجابة=Préfère ne pas répondre|ذكر=Homme|أنثى=Femme|إعادة ترتيب الشبكة=Réorganiser la grille|المس منشورين لتبديل مكانهما=Touchez deux publications pour les échanger|ملف منشأ بالذكاء الاصطناعي=Profil généré par l’IA|فعّلها إذا كان ملفك يمثل شخصاً أنشأه الذكاء الاصطناعي=Ajoutez cette mention si votre profil représente une personne générée par l’IA.|التحويل إلى حساب احترافي=Passer à un compte professionnel|ضروري لاستوديو Lovia=Nécessaire pour le Studio Lovia`.split('|').map(v => v.split('='))));
const bySaved = (list, order) => { const at = p => (order || []).indexOf(p.id); return list.sort((x, y) => at(x) - at(y)); };
async function reorderGrid() {
  const list = bySaved(ok(await sb.from('posts').select(POSTS).eq('user_id', me.id).order('created_at', { ascending: false })).filter(p => !p.highlight), me.grid);
  let first = null;
  const grid = h('div', { className: 'grid' });
  const draw = () => grid.replaceChildren(...list.map((p, i) => h('button', { type: 'button', className: i === first ? 'picked' : '', onclick: async () => {
    if (first === null) { first = i; return draw(); }
    [list[first], list[i]] = [list[i], list[first]]; first = null; draw();
    const order = list.map(v => v.id), r = await sb.from('profiles').update({ grid: order }).eq('id', me.id);
    if (r.error) say(L('الخاصية لم تُفعّل بعد')); else me.grid = order;
  } }, photoOf(p))));
  draw();
  show(h('div', { className: 'page' }, topBar('إعادة ترتيب الشبكة', editProfile), h('small', { textContent: L('المس منشورين لتبديل مكانهما') }), grid));
}
function editProfile() {
  const name = h('input', { value: me.display_name || '', maxLength: 30 });
  const user = h('input', { value: me.username, minLength: 2, maxLength: 20, required: true });
  const bio = h('textarea', { value: me.bio || '', maxLength: 190, rows: 3, dir: 'auto' });
  const picker = () => h('input', { type: 'file', accept: 'image/*', hidden: true });
  const avatar = picker(), wall = picker();
  const face = h('div', { className: 'eface' }, pic(me.avatar));
  avatar.onchange = () => avatar.files[0] && face.replaceChildren(pic(URL.createObjectURL(avatar.files[0])));
  wall.onchange = () => wall.files[0] && say(wall.files[0].name);
  let font = me.name_font || '';
  const preview = h('div', { className: 'ename', dir: 'auto', textContent: me.display_name || me.username });
  preview.style.fontFamily = fontOf(me);
  name.oninput = () => { preview.textContent = name.value || me.username; };
  const chips = h('div', { className: 'chips' });
  const owns = id => !id || (me.owned_fonts || []).includes(id);
  let pick = font;
  const buy = btn('', async () => {
    const id = pick; buy.disabled = true;
    const r = await sb.rpc('fon_font', { font: id });
    buy.disabled = false;
    if (r.error) return say(r.error.code === 'PGRST202' ? L('الخاصية لم تُفعّل بعد') : r.error.message);
    if (!r.data) return say('رصيدك غير كاف');
    me.owned_fonts = [...(me.owned_fonts || []), id]; font = id; drawChips();
  });
  buy.className = 'unlock';
  const drawChips = () => {
    chips.replaceChildren(...Object.entries(NAME_FONTS).map(([id, [label, family]]) => {
      const b = h('button', { type: 'button', className: id === pick ? 'on' : '', textContent: (owns(id) ? '' : '🔒 ') + label, onclick: () => {
        pick = id; if (owns(id)) font = id;   // الخط المقفل للمعاينة فقط حتى تشتريه
        preview.style.fontFamily = family; drawChips();
      } });
      b.style.fontFamily = family;
      return b;
    }));
    buy.hidden = owns(pick);
    buy.textContent = `${L('شراء')} ${NAME_FONTS[pick]?.[0]} · ${cut(FONT_PRICE)} FON`;
  };
  drawChips();
  sb.from('font_owned').select('font').then(({ data }) => { if (data) { me.owned_fonts = data.map(v => v.font); drawChips(); } });
  const styles = h('details', { className: 'fontpick' }, h('summary', {}, h('span', { textContent: L('تغيير نمط الاسم') }), h('i', { textContent: '›' })), chips, buy);
  const link = h('input', { type: 'url', value: me.link || '', placeholder: 'https://', maxLength: 200, dir: 'ltr', hidden: !me.link });
  const addLink = h('button', { type: 'button', className: 'erow', onclick: () => { link.hidden = false; link.focus(); } }, h('b', { textContent: L('الروابط') }), h('small', { textContent: L('إضافة رابط') }));
  const nav_ = (title, note, run) => h('button', { type: 'button', className: 'erow', onclick: run }, h('span', {}, h('b', { textContent: L(title) }), h('small', { textContent: L(note) })), h('i', { textContent: '›' }));
  const gender = h('select', {}, ...[['', 'أفضل عدم الإجابة'], ['m', 'ذكر'], ['f', 'أنثى']].map(([value, t]) => h('option', { value, textContent: L(t), selected: value === (me.gender || '') })));
  const toggle = (title, note, checked, cls) => { const i = h('input', { type: 'checkbox', className: 'sw', checked: !!checked }); return [h('label', { className: 'erow ' + cls }, h('span', {}, h('b', { textContent: L(title) }), h('small', { textContent: L(note) })), i), i]; };
  const [aiRow, ai] = toggle('ملف منشأ بالذكاء الاصطناعي', 'فعّلها إذا كان ملفك يمثل شخصاً أنشأه الذكاء الاصطناعي', me.ai_profile, '');
  const [proRow, pro] = toggle('التحويل إلى حساب احترافي', 'يظهر استوديو Lovia بعد نشر 3 منشورات', me.pro, 'blue');
  const done = h('button', { textContent: 'حفظ', className: 'esave' });
  show(h('form', { className: 'page eprofile', onsubmit: async e => {
    e.preventDefault(); done.disabled = true;
    try {
      const v = { display_name: name.value.trim() || null, username: user.value.trim(), bio: bio.value.trim() || null };
      if ((v.username !== me.username || v.display_name !== (me.display_name || null)) && !ok(await sb.rpc('fon_rename'))) return say('رصيدك غير كاف');
      if (avatar.files[0]) v.avatar = (await up(avatar.files[0])).url;
      if (wall.files[0]) v.wallpaper = (await up(wall.files[0])).url;
      const more = { name_font: font || null, link: link.value.trim() || null, gender: gender.value || null, ai_profile: ai.checked, pro: pro.checked };
      const r = await sb.from('profiles').update({ ...v, ...more }).eq('id', me.id);
      if (r.error && /column|PGRST204|42703/i.test(r.error.message + r.error.code)) {
        ok(await sb.from('profiles').update(v).eq('id', me.id));
        say('حُفظ الأساسي فقط. شغّل ملف lovia.sql في Supabase');
      } else { ok(r); Object.assign(v, more); }
      Object.assign(me, v); profile();
    } finally { done.disabled = false; }
  } }, topBar('تعديل الملف', () => profile()), face, preview,
    Object.assign(btn('تغيير الصورة', () => avatar.click()), { className: 'link' }),
    h('label', {}, 'الاسم', name, h('small', { className: 'namecost', textContent: `${L('تغيير الاسم يكلف')} ${cut(100)} FON` })), styles,
    h('label', {}, 'اسم المستخدم', user), h('label', {}, 'النبذة', bio), addLink, link,
    nav_('البنرات', 'غيّر صورة خلفية ملفك', () => wall.click()),
    h('label', {}, L('الجنس'), gender),
    nav_('إعادة ترتيب الشبكة', 'المس منشورين لتبديل مكانهما', () => reorderGrid()),
    aiRow, proRow, done, avatar, wall));
}

const THEMES = [['light', 'صباحي', '☀️', 0], ['dark', 'ليلي', '🌙', 0], ['nature', 'الزمرد', '🌿', 250], ['ocean', 'المحيط', '🌊', 250], ['love', 'روز جولد', '🌹', 250], ['royal', 'ملكي', '👑', 250], ['burgundy', 'عنابي', '🍷', 250], ['amethyst', 'أميثيست', '🔮', 250], ['onyx', 'أسود وذهب', '🏆', 250], ['pearl', 'لؤلؤي', '🤍', 250]];
const SKINS = [['', 'بدون', '🚫', 0], ['bg-hearts', 'قلوب', '💗', 0], ['bg-stars', 'نجوم', '⭐', 0], ['bg-ball', 'كرة', '⚽', 150], ['bg-rose', 'ورود', '🌹', 150], ['bg-moon', 'قمر', '🌙', 150], ['bg-space', 'فضاء', '🪐', 150], ['bg-game', 'ألعاب', '🎮', 150], ['bg-cat', 'قطط', '🐱', 150], ['bg-snow', 'ثلج', '❄️', 150], ['bg-music', 'موسيقى', '🎵', 150]];
async function picker(box, items, key, trying) {
  const [owned, balance] = await Promise.all([sb.rpc('fon_themes').then(ok), sb.rpc('fon_balance').then(ok)]);
  paint();
  const active = document.documentElement.dataset[key] || '';
  if (trying) tryOn(key, trying);
  // إذا خرج دون شراء يرجع اللون المحفوظ
  if (!box.watch) {
    box.watch = new MutationObserver(() => { if (!box.isConnected) { box.watch.disconnect(); paint(); } });
    box.watch.observe(document.body, { childList: true, subtree: true });
  }
  const use = id => { try { localStorage.setItem(key, id); } catch {} paint(); picker(box, items, key); };
  box.replaceChildren(h('p', { className: 'bal' }, coin(), `${balance} FON`), ...items.map(([id, name, icon, price]) => {
    const has = !price || owned.includes(id);
    const note = id === active ? L('مفعّل') : has ? L(price ? 'مملوك' : 'مجاني') : id === trying ? L('تجربة') : '';
    const row = h('button', { type: 'button', className: id === (trying || active) ? 'theme on' : 'theme', onclick: () => has ? use(id) : picker(box, items, key, id) },
      h('span', { className: `dot ${id}`, textContent: icon }), h('b', { textContent: name }), h('small', { textContent: note }));
    if (has) return row;
    let sure = false;
    const text = h('span', { textContent: `${L('شراء')} • ${cut(price)}` });
    const buy = h('button', { type: 'button', className: 'tbuy', onclick: async () => {
      if (!sure) { sure = true; text.textContent = L('تأكيد الشراء'); return; }
      buy.disabled = true;
      if (!ok(await sb.rpc('fon_buy', { theme: id }))) { buy.disabled = false; return say('رصيدك غير كاف'); }
      say('تم الشراء'); use(id);
    } }, text, coin());
    return h('div', { className: id === trying ? 'trow on' : 'trow' }, row, buy);
  }));
}
function tryOn(key, id) {
  try {
    const old = localStorage.getItem(key);
    localStorage.setItem(key, id); paint();
    if (old === null) localStorage.removeItem(key); else localStorage.setItem(key, old);
  } catch { document.documentElement.dataset[key] = id; }
}
async function boost(post) {
  const [balance, left] = await Promise.all([sb.rpc('fon_balance').then(ok), sb.rpc('fon_boost_left', { post }).then(ok)]);
  const pick = viewPicker();
  const buy = btn('اشترِ مشاهدات', async () => {
    const views = pick.get();
    if (!views || !pick.valid()) return say('العدد من 10 إلى 100000');
    buy.disabled = true;
    try {
      if (ok(await sb.rpc('fon_boost', { post, views }))) { sheet.remove(); say('تم الترويج'); } else say('رصيدك غير كاف');
    } finally { buy.disabled = false; }
  });
  const sheet = h('div', { className: 'sheet', onclick: e => { if (e.target === sheet) sheet.remove(); } });
  sheet.append(h('form', { className: 'support', onsubmit: e => { e.preventDefault(); buy.click(); } }, coin(), h('b', { textContent: 'اشترِ مشاهدات' }),
    h('small', { textContent: `${L('رصيدك')}: ${balance} FON${left ? ` · ${L('مشاهدات متبقية')}: ${left}` : ''}` }),
    pick.el, buy, btn('ليس الآن', () => sheet.remove())));
  document.body.append(sheet);
}
function codeSheet() {
  const code = h('input', { placeholder: 'اكتب الكود', maxLength: 30, required: true, autocomplete: 'off', autocapitalize: 'characters', dir: 'ltr' });
  const sheet = h('div', { className: 'sheet', onclick: e => { if (e.target === sheet) sheet.remove(); } });
  const go = h('button', { textContent: 'تفعيل' });
  sheet.append(h('form', { className: 'support', onsubmit: async e => {
    e.preventDefault(); go.disabled = true;
    try {
      const n = ok(await sb.rpc('redeem_code', { c: code.value }));
      if (n > 0) { sheet.remove(); say(`+${short(n)} FON 🎉`); }
      else say(n < 0 ? 'استعملت هذا الكود من قبل' : 'الكود غير صحيح');
    } finally { go.disabled = false; }
  } }, h('b', { textContent: '🎁 إدخال كود' }), code, go, btn('إغلاق', () => sheet.remove())));
  document.body.append(sheet);
}
const item = (name, label, value, onclick) => h('button', { type: 'button', className: 'item', onclick }, icon(name), h('b', { textContent: label }), h('span', { className: 'grow' }), h('small', { textContent: value }), h('span', { className: 'go', textContent: '›' }));
const subPage = (title, ...x) => show(h('div', { className: 'page' }, topBar(title, settings), ...x));
function storePage(title, items, key) {
  const box = h('div', { className: 'themes' });
  subPage(title, box); picker(box, items, key);
}
function languagePage() {
  subPage('اللغة', ...Object.entries(NAMES).map(([id, name]) => h('button', { type: 'button', className: 'item', onclick: () => {
    lang = id; try { localStorage.setItem('lang', id); } catch {}
    setDir(); drawNav(); tab(4); languagePage();
  } }, h('b', { textContent: name }), h('span', { className: 'grow' }), h('span', { textContent: lang === id ? '✓' : '' }))));
}
async function privacyPage() {
  const reqs = ok(await sb.from('follow_requests').select('requester,user:profiles!follow_requests_requester_fkey(*)').eq('target', me.id));
  const sw = (key, title, note) => h('label', { className: 'opt' }, h('b', {}, title, h('small', { className: 'note', textContent: note })),
    h('input', { type: 'checkbox', className: 'sw', checked: !!me[key], onchange: async e => {
      const box = e.target; box.disabled = true;
      try {
        ok(await sb.from('profiles').update({ [key]: box.checked }).eq('id', me.id));
        me[key] = box.checked; keep('me', me);
        if (key === 'is_private' && !box.checked) privacyPage();
      } catch { box.checked = !box.checked; } finally { box.disabled = false; }
    } }));
  const ask = r => Object.assign(row(r.user,
    btn('قبول', async () => { ok(await sb.rpc('accept_follow', { who: r.requester })); privacyPage(); }),
    Object.assign(btn('رفض', async () => { ok(await sb.from('follow_requests').delete().match({ requester: r.requester, target: me.id })); privacyPage(); }), { className: 'alt' })), { className: 'row request' });
  subPage('إعدادات الخصوصية', h('div', { className: 'card' },
    sw('is_private', 'حساب خاص', 'فقط من تقبلهم يشوفون منشوراتك'),
    sw('hide_avatar', 'إخفاء الصورة الشخصية', 'الناس تشوف صورة افتراضية وخلفية بيضاء'),
    sw('show_fon', 'إظهار رصيدي للآخرين', 'الناس تشوف رصيد FON في ملفك')),
    ...(reqs.length ? [h('h2', { textContent: 'طلبات المتابعة' }), ...reqs.map(ask)] : []));
}
function settings() {
  const nameOf = (items, key) => L(items.find(x => x[0] === (document.documentElement.dataset[key] || ''))?.[1] || '');
  show(h('div', { className: 'page' }, topBar('الإعدادات', () => profile()),
    h('div', { className: 'glass menu' }, item('globe', 'اللغة', NAMES[lang], languagePage),
    item('pin', 'المنطقة', regionName(), async () => { await findRegion(); settings(); }),
    item('palette', 'لون التطبيق', nameOf(THEMES, 'theme'), () => storePage('لون التطبيق', THEMES, 'theme')),
    item('photo', 'خلفية التطبيق', nameOf(SKINS, 'skin'), () => storePage('خلفية التطبيق', SKINS, 'skin')),
    item('lock', 'إعدادات الخصوصية', '', privacyPage),
    item('user', 'الشارات', '', badgesPage),
    item('ban', 'المحظورون', '', blockedPage),
    item('user', 'تعديل الملف', '', editProfile),
    item('gift', 'إدخال كود', '', codeSheet),
    item('user', 'تبديل الحساب', '', accountsPage),
    item('logout', 'تسجيل الخروج', '', leaveAccount))));
}

function drawNav() {
  nav.replaceChildren(ib('home', 'الرئيسية', feed), ib('heart', 'الإشعارات', activity), ib('add', 'نشر', () => camera()), ib('send', 'الرسائل', chats), ib('user', 'حسابي', () => profile()));
}
if (location.search.includes('bubble')) document.documentElement.classList.add('bubble');
async function start() {
  const { data: { session } } = await sb.auth.getSession();
  nav.hidden = true;
  if (!session) return auth();
  // حسابي المحفوظ يظهر فوراً، ثم يتحدث في الخلفية
  const fetchMe = async () => {
    const r = await sb.from('profiles').select().eq('id', session.user.id).maybeSingle();
    if (r.data?.hide_avatar) {
      const m = (await sb.from('hidden_media').select().maybeSingle()).data;
      if (m) Object.assign(r.data, { avatar: m.avatar, wallpaper: m.wallpaper });
    }
    return r;
  };
  const saved = kept('me');
  if (saved?.id === session.user.id) {
    me = saved;
    fetchMe().then(r => { if (r.data) { Object.assign(me, r.data); keep('me', me); } });
  } else {
    me = ok(await fetchMe());
    if (!me) return setup(session.user.id);
    keep('me', me);
  }
  keepAccount(session);
  loadStars().catch(() => {});
  paint(); drawNav(); nav.hidden = false; navBadge(); actBadge().catch(() => {}); if (!document.documentElement.classList.contains('bubble')) {
    const shared = Number(new URLSearchParams(location.search).get('post'));
    shared ? openShared(shared) : feed();
  }
  sb.realtime.setAuth(session.access_token);
  sb.channel('call-' + me.id).on('broadcast', { event: 'sig' }, onSignal).subscribe();
  sb.channel('m').on('postgres_changes', { event: '*', schema: 'public', table: 'messages' }, p => {
    if (p.eventType === 'UPDATE' || p.eventType === 'DELETE') { if (chat) load(); }
    else { if (p.new.sender !== me.id && lastRead(p.new.sender) === null) markRead(p.new.sender, p.new.id - 1); if (p.new.sender !== chat) navBadge(); if (p.new.sender !== me.id) autoBubble(p.new.sender, p.new.id); if (p.new.sender === chat) { showTyping(false); load(); } else if (p.new.sender !== me.id) { say('رسالة جديدة'); drawHeads(); } }
  }).subscribe();
  sb.channel('seen').on('postgres_changes', { event: '*', schema: 'public', table: 'chat_seen' }, p => { if (chat && p.new.reader === chat) load(); }).subscribe();
  if (window.Android?.bubble && !document.documentElement.classList.contains('bubble')) warmBadges().catch(() => {});
  // إشعارات تطبيق الأندرويد
  if (window.Android?.notify) sb.rpc('notify_token').then(r => { if (r.data) Android.notify(SUPABASE_URL, SUPABASE_KEY, r.data); });
  sb.channel('rx').on('postgres_changes', { event: '*', schema: 'public', table: 'message_reactions' }, () => { if (chat) load(); }).subscribe();
}
if (SUPABASE_URL && SUPABASE_KEY) { sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: 'pkce' } });
  sb.auth.onAuthStateChange((event, session) => { if (session && (event === 'TOKEN_REFRESHED' || event === 'SIGNED_IN')) setTimeout(() => keepAccount(session)); });
  start(); }
else show(h('p', { className: 'page', textContent: 'التطبيق غير مربوط بعد: أضف الرابط والمفتاح في config.js' }));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && chat) load(); });

// تطبيق أندرويد: ضغطة مطولة على صديق تعرض خيار الفقاعة
window.openById = async id => {
  for (let i = 0; i < 50 && !me; i++) await new Promise(r => setTimeout(r, 200));
  if (me) setBubble(id, true);
  if (!me || chat === id) return;
  const u = kept('u-' + id) || (await sb.from('profiles').select().eq('id', id).maybeSingle()).data;
  if (u) openChat(u);
};
function friendMenu(u) {
  if (document.querySelector('.sheet')) return;
  const born = Date.now();
  const sheet = h('div', { className: 'sheet' });
  // رفع الإصبع بعد الضغط المطوّل لا يغلق القائمة
  sheet.onclick = e => { if (e.target === sheet && Date.now() - born > 500) sheet.remove(); };
  const box = h('form', { className: 'support fmenu', onsubmit: e => e.preventDefault() });
  const head = back => h('div', { className: 'fhead' }, ib('back', 'رجوع', back), pic(u.avatar), h('b', { dir: 'auto', textContent: u.username }));
  const option = (name, label, fn, danger) => h('button', { type: 'button', className: danger ? 'fopt danger' : 'fopt', onclick: fn }, h('span', { className: 'fic' }, icon(name)), h('b', { textContent: label }));
  const confirmStep = (question, hint, label, run) => {
    const yes = Object.assign(btn(label, async () => {
      yes.disabled = true;
      try { await run(); sheet.remove(); chats(); } finally { yes.disabled = false; }
    }), { className: 'tier red' });
    box.replaceChildren(head(menu), h('b', { textContent: question }), h('small', { textContent: hint }), yes);
  };
  const menu = () => box.replaceChildren(head(() => sheet.remove()),
    option('trash', 'مسح', () => confirmStep('مسح هذا الصديق؟', 'سيختفي من قائمة أصدقائك', 'مسح', () => removeFriend(u.id)), true),
    option('ban', 'حظر', () => confirmStep('حظر هذا الشخص؟', 'لن يستطيع مراسلتك أو إضافتك', 'حظر', async () => {
      ok(await sb.from('blocks').insert({ blocked: u.id }));
      await removeFriend(u.id);
    }), true),
    option('bubbles', 'فقاعة المحادثة', () => {
      sheet.remove();
      if (window.Android) openBubble(u);
      else say('هذا الخيار يعمل في تطبيق أندرويد فقط');
    }));
  menu(); sheet.append(box); document.body.append(sheet);
}
async function removeFriend(id) {
  const gone = ok(await sb.from('friends').delete().or(`and(a.eq.${me.id},b.eq.${id}),and(a.eq.${id},b.eq.${me.id})`).select());
  if (!gone.length) { say('تعذر المسح'); throw new Error('delete'); }
}
async function blockedPage() {
  const list = ok(await sb.from('blocks').select('blocked,user:profiles!blocks_blocked_fkey(*)'));
  show(h('div', { className: 'page' }, topBar('المحظورون', settings),
    ...list.map(x => row(x.user, btn('إلغاء الحظر', async () => { ok(await sb.from('blocks').delete().match({ blocker: me.id, blocked: x.blocked })); blockedPage(); }))),
    !list.length && h('p', { textContent: 'لا يوجد محظورون' })));
}

// الأصدقاء الذين صُنعت لهم فقاعة
const bubbleList = () => { try { return JSON.parse(localStorage.getItem('bubbles-' + me.id)) || []; } catch { return []; } };
const setBubble = (id, on) => { try { localStorage.setItem('bubbles-' + me.id, JSON.stringify([...bubbleList().filter(x => x !== id), ...(on ? [id] : [])])); } catch {} };
function openBubble(u) {
  setBubble(u.id, true);
  Android.bubble(u.id, u.username, u.avatar || '');
}
// رسالة والتطبيق في الخلفية: تُفتح الفقاعة تلقائياً إن كانت إشعارات المحادثة مفعّلة
// صورة الفقاعة وعليها عدد الرسائل الجديدة (كود الأندرويد يعرض الصورة داخل دائرة)
// الصورة أصغر قليلاً من الدائرة حتى يبرز الرقم على حافتها مثل مسنجر
const avatars = new Map();
function drawBadge(pic, n) {
  const c = Object.assign(document.createElement('canvas'), { width: 192, height: 192 }), g = c.getContext('2d');
  g.save(); g.beginPath(); g.arc(87, 105, 81, 0, Math.PI * 2); g.clip();
  g.fillStyle = '#d5d8dc'; g.fillRect(0, 0, 192, 192);
  if (pic) {
    const s = Math.min(pic.width, pic.height);
    g.drawImage(pic, (pic.width - s) / 2, (pic.height - s) / 2, s, s, 6, 24, 162, 162);
  } else { g.font = '100px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('👤', 87, 112); }
  g.restore();
  const label = n > 99 ? '99+' : String(n);
  const w = [54, 62, 74][label.length - 1], x = 144 - (w - 54) / 2;
  g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, 21, w, 54, 27) : g.arc(x, 48, 27, 0, Math.PI * 2);
  g.fillStyle = '#e41e3f'; g.fill();
  g.fillStyle = '#fff'; g.font = 'bold 34px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'ltr';
  g.fillText(label, x, 50);
  return c;
}
// الرابط يُحفظ في الجهاز، فتظهر الفقاعة فوراً دون رفع الصورة من جديد
async function badgeAvatar(u, n) {
  n = Math.min(n, 100);
  const tag = [...(u.avatar || '')].reduce((x, ch) => (x * 31 + ch.charCodeAt(0)) >>> 0, 7).toString(36);
  const path = `${me.id}/badge2-${u.id}-${tag}-${n}.png`;
  try { if (localStorage.getItem(path)) return localStorage.getItem(path); } catch {}
  if (!avatars.has(u.avatar)) {
    try { avatars.set(u.avatar, await createImageBitmap(await (await fetch(u.avatar)).blob())); } catch {}
  }
  const blob = await new Promise(done => drawBadge(avatars.get(u.avatar), n).toBlob(done, 'image/png'));
  const { error } = await sb.storage.from('media').upload(path, blob, { contentType: 'image/png' });
  if (error && !/exist|duplicate/i.test(error.message)) return u.avatar || '';
  const url = sb.storage.from('media').getPublicUrl(path).data.publicUrl;
  if (!u.avatar || avatars.has(u.avatar)) try { localStorage.setItem(path, url); } catch {}
  return url;
}
// تجهيز الأرقام الأولى مسبقاً للأصدقاء المفعّلة إشعاراتهم
async function warmBadges() {
  for (const r of await relations()) {
    const u = r.a === me.id ? r.to : r.from;
    if (!r.accepted) continue;
    window.Android.friend?.(u.id, u.avatar || '', bubbleOn(u.id)); // ليعرفه التطبيق وهو مغلق
    if (!bubbleOn(u.id)) continue;
    keep('u-' + u.id, u);
    for (let n = 1; n <= 3; n++) await badgeAvatar(u, n);
  }
}
const badgeKey = () => 'badged-' + me.id;
const bubbleOpen = () => { try { return Date.now() - Number(localStorage.getItem('bubble-open')) < 2500; } catch { return false; } };
let autoRun = 0;
async function autoBubble(id, msg) {
  if (!window.Android?.bubble || document.visibilityState !== 'hidden' || document.documentElement.classList.contains('bubble') || !bubbleOn(id) || bubbleOpen() || (window.Android.canBubble && !window.Android.canBubble())) return;
  const run = ++autoRun;
  if (lastRead(id) === null && msg) markRead(id, msg - 1);
  const [u, got] = await Promise.all([
    sb.from('profiles').select().eq('id', id).maybeSingle().then(r => r.data),
    sb.from('messages').select('id', { count: 'exact', head: true }).eq('sender', id).eq('receiver', me.id).gt('id', lastRead(id) ?? 0)
  ]);
  if (!u) return;
  const image = await badgeAvatar(u, got.count || 1);
  if (run !== autoRun || bubbleOpen()) return;
  setBubble(id, true);
  Android.bubble(u.id, u.username, image);
  try { localStorage.setItem(badgeKey(), id); } catch {}
}
// داخل الفقاعة: نسجل أنها مفتوحة، وعند إغلاقها بعد القراءة نعيد الصورة بدون رقم
if (location.search.includes('bubble')) {
  setInterval(() => { if (document.visibilityState === 'visible') try { localStorage.setItem('bubble-open', Date.now()); } catch {} }, 1000);
  document.addEventListener('visibilitychange', () => {
    try {
      if (document.visibilityState !== 'hidden' || !me || !chat || localStorage.getItem(badgeKey()) !== chat || !window.Android?.bubble) return;
      localStorage.removeItem(badgeKey()); localStorage.removeItem('bubble-open');
      Android.bubble(chat, chatUser.username, chatUser.avatar || '');
    } catch {}
  });
}

// الفقاعة: صف الأصدقاء أعلى المحادثة مع عدد الرسائل الجديدة
const readKey = id => `read-${me.id}-${id}`;
const lastRead = id => { try { const v = localStorage.getItem(readKey(id)); return v === null ? null : Number(v); } catch { return null; } };
const markRead = (id, upto) => { try { if (upto > (lastRead(id) ?? -1)) localStorage.setItem(readKey(id), upto); } catch {} };
let headsRun = 0;
async function drawHeads() {
  if (!document.documentElement.classList.contains('bubble') || !chat) return;
  const run = ++headsRun;
  const [rows, msgs] = await Promise.all([relations(), sb.from('messages').select('id,sender,receiver').order('id', { ascending: false }).limit(200).then(ok)]);
  const box = $('#heads'); if (!box || run !== headsRun) return;
  const list = rows.filter(r => r.accepted && (bubbleList().includes(r.a === me.id ? r.b : r.a) || chat === (r.a === me.id ? r.b : r.a))).map(r => {
    const u = r.a === me.id ? r.to : r.from;
    const got = msgs.filter(m => m.sender === u.id);
    if (lastRead(u.id) === null) markRead(u.id, got[0]?.id || 0);
    const n = u.id === chat ? 0 : got.filter(m => m.id > lastRead(u.id)).length;
    return { u, n, at: msgs.find(m => m.sender === u.id || m.receiver === u.id)?.id || 0 };
  }).sort((x, y) => (y.u.id === chat) - (x.u.id === chat) || y.at - x.at).slice(0, 4);
  // في الفقاعة تظهر المحادثة الحالية فقط، ومن أرسل رسالة لم تُقرأ
  box.replaceChildren(...list.filter(({ u, n }) => u.id === chat || n > 0).map(({ u, n }) => h('button', { oncontextmenu: e => { e.preventDefault(); if (u.id !== chat) { setBubble(u.id, false); drawHeads(); } }, type: 'button', className: u.id === chat ? 'head on' : 'head', ariaLabel: u.username, onclick: () => { if (u.id !== chat) { stopRecording(false); openChat(u); } } },
    pic(u.avatar), n > 0 && h('i', { textContent: n > 99 ? '99+' : String(n) }))));
}


// ===== الإشعارات (القلب) =====
for (const [ar, fr, en, es] of [
  ['الإشعارات', 'Notifications', 'Notifications', 'Notificaciones'], ['أعجب بمنشورك', 'a aimé votre publication', 'liked your post', 'le gustó tu publicación'],
  ['علّق:', 'a commenté :', 'commented:', 'comentó:'], ['بدأ بمتابعتك', 's’est abonné à vous', 'started following you', 'empezó a seguirte'],
  ['أرسل طلب صداقة', 'vous a envoyé une demande d’ami', 'sent you a friend request', 'te envió una solicitud de amistad'],
  ['طلب متابعتك', 'demande à vous suivre', 'requested to follow you', 'quiere seguirte'], ['إعجابات', 'J’aime', 'Likes', 'Me gusta'], ['تعليقات', 'Commentaires', 'Comments', 'Comentarios'],
  ['متابعون', 'Abonnés', 'Followers', 'Seguidores'], ['جديد', 'Nouveau', 'New', 'Nuevo'], ['سابقاً', 'Plus tôt', 'Earlier', 'Antes'],
  ['لا توجد إشعارات بعد', 'Aucune notification', 'No notifications yet', 'Aún no hay notificaciones'], ['رد المتابعة', 'Suivre en retour', 'Follow back', 'Seguir también']
]) { FR[ar] = fr; EN[ar] = en; ES[ar] = es; }

let actFilter = 'all';
const actKey = () => `act-${me.id}`;
const actSeen = () => kept(actKey());
const rowsOf = async q => (await q).data || [];
async function activityItems() {
  const posts = await rowsOf(sb.from('posts').select('*').eq('user_id', me.id).order('id', { ascending: false }).limit(100));
  const mine = new Map(posts.map(p => [p.id, p])), ids = [...mine.keys()];
  const [likes, comments, follows, friends, asks] = await Promise.all([
    ids.length ? rowsOf(sb.from('post_likes').select('*').in('post_id', ids).neq('user_id', me.id).limit(300)) : [],
    ids.length ? rowsOf(sb.from('post_comments').select('*').in('post_id', ids).neq('user_id', me.id).order('created_at', { ascending: false }).limit(200)) : [],
    rowsOf(sb.from('follows').select('*').eq('following_id', me.id).limit(200)),
    rowsOf(sb.from('friends').select('*').eq('b', me.id).eq('accepted', false)),
    rowsOf(sb.from('follow_requests').select('*').eq('target', me.id))
  ]);
  const items = [
    ...likes.map(x => ({ key: `l${x.post_id}:${x.user_id}`, kind: 'like', who: x.user_id, at: x.created_at, post: mine.get(x.post_id) })),
    ...comments.map(x => ({ key: `c${x.id}`, kind: 'comment', who: x.user_id, at: x.created_at, post: mine.get(x.post_id), body: x.body })),
    ...follows.map(x => ({ key: `f${x.follower_id}`, kind: 'follow', who: x.follower_id, at: x.created_at })),
    ...friends.map(x => ({ key: `r${x.a}`, kind: 'friend', who: x.a, at: x.created_at })),
    ...asks.map(x => ({ key: `q${x.requester}`, kind: 'ask', who: x.requester, at: x.created_at }))
  ];
  return items.sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
}
function setActBadge(n) {
  const b = nav.children[1]; if (!b) return;
  b.querySelector('.navbadge')?.remove();
  if (n > 0) b.append(h('i', { className: 'navbadge', textContent: n > 99 ? '99+' : String(n) }));
}
async function actBadge() {
  if (!me) return;
  const { items } = await actLoad(), seen = actSeen();
  // أول مرة: القديم كله يعتبر مقروءاً
  if (!seen) { keep(actKey(), items.map(i => i.key)); return setActBadge(0); }
  const old = new Set(seen);
  setActBadge(items.filter(i => !old.has(i.key)).length);
}
setInterval(() => { if (me && !document.hidden) actBadge().catch(() => {}); }, 45000);

// ===== تصميم البحث والإشعارات =====
for (const [ar, fr, en, es] of [
  ['قبول','Accepter','Accept','Aceptar'], ['بحث','Rechercher','Search','Buscar'], ['الأخيرة','Récents','Recent','Recientes'], ['مسح','Effacer','Clear','Borrar'], ['أشخاص قد تعرفهم','Suggestions','Suggested','Sugerencias'], ['النتائج','Résultats','Results','Resultados'],
  ['لا توجد نتائج','Aucun résultat','No results','Sin resultados'], ['صديق','Ami','Friend','Amigo'], ['الإشعارات','Notifications','Notifications','Notificaciones'], ['الكل','Tout','All','Todo'], ['إعجابات','J’aime','Likes','Me gusta'],
  ['تعليقات','Commentaires','Comments','Comentarios'], ['متابعون','Abonnés','Followers','Seguidores'], ['اليوم','Aujourd’hui','Today','Hoy'], ['هذا الأسبوع','Cette semaine','This week','Esta semana'], ['أقدم','Plus ancien','Older','Antes'],
  ['أعجب بمنشورك','a aimé votre publication','liked your post','le gustó tu publicación'], ['علّق:','a commenté :','commented:','comentó:'], ['بدأ بمتابعتك','s’est abonné à vous','started following you','te sigue'],
  ['أرسل طلب صداقة','vous demande en ami','sent a friend request','quiere ser tu amigo'], ['طلب متابعتك','demande à vous suivre','wants to follow you','quiere seguirte'], ['رد المتابعة','Suivre','Follow back','Seguir'], ['لا توجد إشعارات بعد','Aucune notification','No notifications yet','Sin notificaciones']
]) { FR[ar] = fr; EN[ar] = en; ES[ar] = es; }

const xHead = (back, ...x) => h('div', { className: 'xhead' }, ib('back', 'رجوع', back), ...x);
const xRow = (u, sub, end, open, mark) => {
  const face = h('div', { className: 'xface' }, pic(u.avatar), mark && h('i', { className: 'xmark ' + mark[1], textContent: mark[0] }));
  const el = h('div', { className: 'xrow' }, face, h('div', { className: 'xtext' }, named(h('b', { textContent: u.username }), u.id), sub), end);
  el.onclick = e => { if (!e.target.closest('button')) open(); };
  return el;
};
const recentKey = () => `recent-${me.id}`;

async function search() {
  chat = null; nav.hidden = false; tab(3);
  const rows = await relations();
  const box = h('div', { className: 'xlist' }), recent = h('div', {});
  const q = h('input', { type: 'search', placeholder: L('بحث') });
  const visit = u => { keep(recentKey(), [u, ...(kept(recentKey()) || []).filter(x => x.id !== u.id)].slice(0, 8)); profile(u, 'search'); };
  const drawRecent = () => {
    const list = kept(recentKey()) || [];
    recent.replaceChildren(...(list.length && !q.value ? [
      h('div', { className: 'xtitle' }, h('b', { textContent: 'الأخيرة' }), h('button', { type: 'button', textContent: 'مسح', onclick: () => { keep(recentKey(), []); drawRecent(); } })),
      h('div', { className: 'xrecent' }, ...list.map(u => h('div', { onclick: () => visit(u) }, pic(u.avatar), h('small', { textContent: u.username }))))] : []));
  };
  let last = 0;
  const run = async () => {
    const mine = ++last, t = q.value.trim().replace(/[\\%_]/g, '\\$&').replace(/\s+/g, '%');
    let query = sb.from('profiles').select().neq('id', me.id).order('username').limit(30);
    if (t) query = query.ilike('username', `%${t}%`);
    let found = ok(await query);
    // الحسابات الموثقة تبقى في أعلى النتائج
    await loadStars();
    const top = [...stars.keys()].filter(id => id !== me.id && starred(id));
    if (top.length) {
      let first = sb.from('profiles').select().in('id', top).order('username').limit(30);
      if (t) first = first.ilike('username', `%${t}%`);
      const vip = ok(await first);
      found = [...vip, ...found.filter(u => !vip.some(x => x.id === u.id))];
    }
    if (mine !== last) return;
    drawRecent();
    box.replaceChildren(h('div', { className: 'xtitle' }, h('b', { textContent: t ? 'النتائج' : 'أشخاص قد تعرفهم' })),
      ...(found.length ? found.map(u => {
        const friend = rows.some(r => r.accepted && (r.a === u.id || r.b === u.id));
        return xRow(u, friend && h('small', { textContent: 'صديق' }), action(u, rows, search), () => visit(u));
      }) : [h('p', { className: 'xempty', textContent: 'لا توجد نتائج' })]));
  };
  q.oninput = run;
  show(h('div', { className: 'xpage' }, xHead(chats, h('label', { className: 'xsearch' }, icon('search'), q)), recent, box));
  view.scrollTop = 0;
  await run();
}

// آخر إشعارات محمّلة، حتى تفتح الصفحة فوراً
let actCache;
async function actLoad() {
  const [items, followed] = await Promise.all([activityItems(), rowsOf(sb.from('follows').select('following_id').eq('follower_id', me.id))]);
  const who = [...new Set(items.map(i => i.who))];
  const users = new Map((who.length ? await rowsOf(sb.from('profiles').select('*').in('id', who)) : []).map(u => [u.id, u]));
  return actCache = { of: me.id, items, followed, users };
}
async function activity() {
  const had = actCache?.of === me.id && actCache;
  const data = had || await actLoad();
  const seen = actSeen();
  paintActivity(data, seen);
  if (!had) return;
  const page = view.firstElementChild, sign = d => d.items.map(i => i.key).join() + d.followed.length;
  const fresh = await actLoad();
  if (page.isConnected && sign(fresh) !== sign(had)) paintActivity(fresh, seen);
}
function paintActivity({ items, followed, users }, seen) {
  const following = new Set(followed.map(f => f.following_id));
  const old = new Set(seen || items.map(i => i.key));
  keep(actKey(), items.map(i => i.key)); setActBadge(0);
  const text = { like: 'أعجب بمنشورك', comment: 'علّق:', follow: 'بدأ بمتابعتك', friend: 'أرسل طلب صداقة', ask: 'طلب متابعتك' };
  const marks = { like: ['♥', 'red'], comment: ['💬', 'blue'], follow: ['+', 'violet'], friend: ['+', 'green'], ask: ['?', 'violet'] };
  const card = i => {
    const u = users.get(i.who); if (!u) return null;
    let end = null;
    if (i.post) end = i.post.url && !i.post.video ? h('img', { src: i.post.url, className: 'xthumb', alt: '' }) : h('span', { className: 'xthumb', textContent: i.post.video ? '▶' : '📝' });
    if (i.kind === 'follow' && !following.has(u.id)) end = btn('رد المتابعة', async () => {
      const r = await sb.from('follows').insert({ follower_id: me.id, following_id: u.id });
      if (r.error) return profile(u);
      end.remove();
    });
    if (i.kind === 'friend') end = btn('قبول', async () => { ok(await sb.from('friends').update({ accepted: true }).match({ a: u.id, b: me.id })); activity(); });
    const sub = h('div', {}, h('span', { textContent: text[i.kind] }), i.body && h('span', { dir: 'auto', textContent: ' ' + i.body.slice(0, 80) }), i.at && h('small', { textContent: ' · ' + ago(i.at) }));
    const el = xRow(u, sub, end, () => i.post ? openShared(i.post.id) : i.kind === 'ask' ? privacyPage() : profile(u), marks[i.kind]);
    if (!old.has(i.key)) el.classList.add('fresh');
    return el;
  };
  const list = h('div', { className: 'xlist' });
  const age = i => { const d = (Date.now() - new Date(i.at || 0)) / 864e5; return d < 1 ? 0 : d < 7 ? 1 : 2; };
  const draw = () => {
    const shown = items.filter(i => actFilter === 'all' || (actFilter === 'follow' ? ['follow', 'friend', 'ask'].includes(i.kind) : i.kind === actFilter));
    const parts = ['اليوم', 'هذا الأسبوع', 'أقدم'].flatMap((title, n) => {
      const cards = shown.filter(i => age(i) === n).map(card).filter(Boolean);
      return cards.length ? [h('div', { className: 'xtitle' }, h('b', { textContent: title })), ...cards] : [];
    });
    list.replaceChildren(...(parts.length ? parts : [h('p', { className: 'xempty', textContent: 'لا توجد إشعارات بعد' })]));
  };
  const chips = [['all', 'الكل'], ['like', 'إعجابات'], ['comment', 'تعليقات'], ['follow', 'متابعون']].map(([id, label]) => {
    const c = btn(label, () => { actFilter = id; chips.forEach(x => x.classList.toggle('on', x === c)); draw(); });
    c.className = actFilter === id ? 'on' : '';
    return c;
  });
  draw();
  show(h('div', { className: 'xpage' }, xHead(feed, h('h2', { textContent: 'الإشعارات' })), h('div', { className: 'xchips' }, ...chips), list));
  view.scrollTop = 0;
}

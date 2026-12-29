// ===== شحن العملات عبر Chargily =====
for (const [ar, fr, en, es] of [
  ['شحن العملات','Acheter des pièces','Buy coins','Comprar monedas'], ['شحن','Recharger','Top up','Recargar'], ['اختر طريقة الدفع','Choisissez le paiement','Choose payment method','Elige cómo pagar'],
  ['بريد الجزائر','Algérie Poste','Algérie Poste','Algérie Poste'], ['البطاقة البنكية','Carte bancaire','Bank card','Tarjeta bancaria'], ['امسح الرمز من تطبيق البنك','Scannez avec l’application','Scan with the app','Escanea con la app'],
  ['قريباً','Bientôt','Soon','Pronto'], ['ادفع','Payer','Pay','Pagar'], ['تعذر فتح صفحة الدفع','Impossible d’ouvrir le paiement','Could not open payment','No se pudo abrir el pago'],
  ['تم الدفع، ستصل العملات خلال لحظات','Paiement reçu, vos pièces arrivent','Payment received, coins on the way','Pago recibido, tus monedas llegan'], ['لم يتم الدفع','Paiement non effectué','Payment not completed','Pago no completado']
]) { FR[ar] = fr; EN[ar] = en; ES[ar] = es; }

const PAY_PACKS = [[70, 150], [350, 700], [700, 1400], [1400, 2750], [3500, 6800], [7000, 13500]];
const WAYS = [['edahabia', 'الذهبية', 'بريد الجزائر', '💳', '#e8b023'], ['cib', 'CIB', 'البطاقة البنكية', '🏦', '#1c7ed6'], ['chargily_app', 'QR', 'امسح الرمز من تطبيق البنك', '▦', '#0f9d76'],
  ['', 'PayPal', '', 'P', '#0a4fbf'], ['', 'Visa / Mastercard', '', '🌍', '#7048e8']];
document.head.append(h('style', { textContent: `
.packs{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;padding:12px}.packs button{display:grid;gap:2px;justify-items:center;min-height:0;padding:12px 4px;border-radius:16px;background:var(--p);color:var(--ink);border:1px solid #8884}.packs button.on{border-color:#a855f7;background:#a855f722}
button.paygo{width:calc(100% - 24px);margin:10px 12px;border:0;border-radius:99px;padding:13px;font-weight:700;color:#fff;background:linear-gradient(90deg,#c73bff,#6d2bff)}
.support button.way{display:flex;align-items:center;gap:12px;width:100%;min-height:0;padding:10px 12px;border-radius:16px;background:none;color:inherit;border:1px solid #8885;text-align:start}.support button.way.on{border-color:#a855f7;background:#a855f71f}
.way .wi{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;color:#fff;font-weight:800}.way .wt{flex:1}.way .wt small{display:block;opacity:.65}
.way i{width:20px;height:20px;border-radius:50%;border:2px solid #888}.way.on i{border:6px solid #a855f7;background:#fff}.way:disabled{opacity:.45}.support .paygo{width:100%;margin:6px 0 0}` }));

function payPage() {
  let pick = 0;
  const go = h('button', { type: 'button', className: 'paygo', onclick: () => paySheet(PAY_PACKS[pick]) });
  const grid = h('div', { className: 'packs' });
  const draw = () => {
    grid.replaceChildren(...PAY_PACKS.map(([c, d], i) => h('button', { type: 'button', className: i === pick ? 'on' : '', onclick: () => { pick = i; draw(); } },
      coin(), h('b', { textContent: c.toLocaleString('en') }), h('small', { textContent: `${d.toLocaleString('en')} DA` }))));
    go.textContent = `${L('شحن')} · ${PAY_PACKS[pick][1].toLocaleString('en')} DA`;
  };
  draw();
  show(h('div', { className: 'page' }, topBar('شحن العملات', wallet), grid, go));
}

function paySheet([coins, amount]) {
  let way = 'edahabia';
  const sheet = h('div', { className: 'sheet', onclick: e => { if (e.target === sheet) sheet.remove(); } });
  const list = WAYS.map(([id, name, sub, icon, color]) => {
    const i = h('span', { className: 'wi', textContent: icon }); i.style.background = color;
    const b = h('button', { type: 'button', className: 'way', disabled: !id }, i,
      h('span', { className: 'wt' }, h('b', { textContent: name }), h('small', { textContent: id ? sub : 'قريباً' })), id && h('i', {}));
    b.dataset.way = id;
    b.onclick = () => { way = id; mark(); };
    return b;
  });
  const mark = () => list.forEach(b => b.classList.toggle('on', b.dataset.way === way));
  const pay = h('button', { type: 'button', className: 'paygo', textContent: `🔒 ${L('ادفع')} ${amount.toLocaleString('en')} DA` });
  pay.onclick = async () => {
    pay.disabled = true;
    const { data, error } = await sb.functions.invoke('pay', { body: { coins, method: way } });
    if (error || !data?.url) {
      pay.disabled = false;
      const res = error?.context, info = await res?.clone?.().json().catch(() => null);
      return say(`${L('تعذر فتح صفحة الدفع')} [${res?.status || error?.name || '?'}: ${info?.error || info?.message || error?.message || ''}]`);
    }
    location.href = data.url;
  };
  mark();
  sheet.append(h('form', { className: 'support', onsubmit: e => e.preventDefault() }, h('b', { textContent: 'اختر طريقة الدفع' }),
    h('small', { textContent: `${coins.toLocaleString('en')} FON · ${amount.toLocaleString('en')} DA` }), ...list, pay));
  document.body.append(sheet);
}

// زر الشحن داخل المحفظة
new MutationObserver(() => {
  const box = document.querySelector('#view .coin');
  if (box && !box.parentNode.querySelector('.topup')) box.after(h('button', { type: 'button', className: 'paygo topup', textContent: 'شحن العملات', onclick: payPage }));
}).observe(document.getElementById('view'), { childList: true, subtree: true });

// الرجوع من صفحة الدفع
const paid = new URLSearchParams(location.search).get('paid');
if (paid !== null) {
  history.replaceState(null, '', location.pathname);
  setTimeout(() => say(paid === '1' ? 'تم الدفع، ستصل العملات خلال لحظات' : 'لم يتم الدفع'), 2500);
}

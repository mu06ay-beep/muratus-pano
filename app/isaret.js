/* Muratus Pano - Muratus Fare'nin işaretleri sayfanın İÇİNDE durur: yazıya yapışır, sayfa kayınca onunla birlikte kayar.
   Muratus Fare mu-ra OS > Pano > isaret.json dosyasına yazar:
   { "id": "her seferinde yeni", "adimlar": [{ "metin": "sayfadaki yazı", "n": 1, "etiket": "Başla", "bekle": 1500, "kaydir": false }] }
   İşaretler kendiliğinden SİLİNMEZ ve süre sınırı yoktur. Yalnızca şunlarla kalkar:
   - işarete (rozete ya da çerçeveli yazıya) tıklamak
   - sağ üstteki "İşaretleri temizle" düğmesi ya da Esc
   - yeni bir isaret.json gelmesi (eskiler silinir; "temizle": false ise silinmez) */
(() => {
  const st = document.createElement('style');
  st.textContent = `
  .isr { outline:3px solid #ff8a1f; outline-offset:4px; border-radius:6px; box-shadow:0 0 22px #ff8a1f77; animation:isrp 1.6s ease-in-out 2; cursor:pointer; }
  @keyframes isrp { 50% { box-shadow:0 0 4px #ff8a1f33; } }
  .isr-node { cursor:pointer; }
  .isr-node rect, .isr-node polygon, .isr-node circle, .isr-node path { stroke:#ff8a1f !important; stroke-width:4px !important; filter:drop-shadow(0 0 8px #ff8a1f); }
  .isr-rozet { position:absolute; z-index:5; background:#ff8a1f; color:#111; font-weight:700; font-size:12.5px; border-radius:12px; padding:2px 9px; box-shadow:0 2px 10px #0008; pointer-events:auto; cursor:pointer; white-space:nowrap; }
  .isr-rozet:hover { background:#ffa54d; }
  .isr-rozet.n { width:24px; height:24px; padding:0; border-radius:50%; text-align:center; line-height:24px; font-size:13px; }
  #isr-temizle { position:fixed; top:10px; right:14px; z-index:99999; background:#ff8a1f; color:#111; font:600 12.5px system-ui,'Segoe UI',sans-serif; border:0; border-radius:14px; padding:6px 14px; box-shadow:0 2px 12px #000a; cursor:pointer; display:none; }
  #isr-temizle:hover { background:#ffa54d; }`;
  document.head.appendChild(st);

  let zamanlar = [], sayac = 0;
  const VAR = '.isr, .isr-node, .isr-rozet';
  const btn = document.createElement('button');
  btn.id = 'isr-temizle'; btn.type = 'button'; btn.dataset.noi18n = '1';
  btn.textContent = 'İşaretleri temizle (Esc)'; btn.title = 'Sayfadaki bütün işaretleri kaldır';
  btn.addEventListener('click', () => temizle());
  document.body.appendChild(btn);
  const say = () => { btn.style.display = document.querySelector(VAR) ? 'block' : 'none'; };

  const norm = s => String(s || '').replace(/\s+/g, '').toLocaleLowerCase('tr');
  function temizle() {
    zamanlar.forEach(clearTimeout); zamanlar = [];
    document.querySelectorAll('.isr').forEach(e => e.classList.remove('isr'));
    document.querySelectorAll('.isr-node').forEach(e => e.classList.remove('isr-node'));
    document.querySelectorAll('.isr-rozet').forEach(e => e.remove());
    document.querySelectorAll('[data-isr]').forEach(e => e.removeAttribute('data-isr'));
    say();
  }
  function kaldir(id) {
    document.querySelectorAll('[data-isr="' + id + '"]').forEach(e => {
      if (e.classList.contains('isr-rozet')) e.remove();
      else { e.classList.remove('isr', 'isr-node'); e.removeAttribute('data-isr'); }
    });
    say();
  }
  function bagla(e, id) { e.dataset.isr = id; e.addEventListener('click', () => kaldir(id), { once: true }); }
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && document.querySelector(VAR)) temizle(); });

  function bul(metin) {
    const ara = norm(metin);
    if (!ara) return null;
    const sirali = active ? [active, ...tabs.filter(t => t !== active)] : tabs;
    for (const t of sirali) {
      const aday = [...t.body.querySelectorAll('*')].filter(e => !e.closest('.isr-rozet') && norm(e.textContent).includes(ara));
      const en = aday.find(e => ![...e.children].some(k => norm(k.textContent).includes(ara)));
      if (en) return { t, el: en };
    }
    return null;
  }
  function rozet(hedef, kutu, yazi, sayi, id) {
    if (getComputedStyle(kutu).position === 'static') kutu.style.position = 'relative';
    const r = hedef.getBoundingClientRect(), c = kutu.getBoundingClientRect();
    const b = document.createElement('span'); b.className = 'isr-rozet' + (sayi ? ' n' : ''); b.dataset.noi18n = '1'; b.textContent = yazi;
    b.title = 'Kaldırmak için tıkla'; bagla(b, id);
    kutu.appendChild(b);
    const x = r.left - c.left + kutu.scrollLeft, y = r.top - c.top + kutu.scrollTop;
    if (sayi) { b.style.left = Math.max(4, x - 34) + 'px'; b.style.top = (y + r.height / 2 - 12) + 'px'; }
    else { b.style.left = (x + r.width + 12) + 'px'; b.style.top = (y + r.height / 2 - 11) + 'px'; }
  }
  function isaretle(a, tekrar = 0) {
    const f = bul(a.metin); if (!f) { console.warn('İşaret: bulunamadı', a.metin); return; }
    if (f.t !== active) { activate(f.t); if (tekrar < 2) setTimeout(() => isaretle(a, tekrar + 1), 1200); return; }
    const node = f.el.closest('g.node');
    const hedef = node || f.el;
    const id = 'i' + (++sayac);
    if (!a.kaydir) { hedef.classList.add(node ? 'isr-node' : 'isr'); bagla(hedef, id); }
    hedef.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (a.kaydir) return;
    const kutu = hedef.closest('.blk') || f.t.body;
    if (a.n) rozet(hedef, kutu, String(a.n), true, id);
    if (a.etiket) rozet(hedef, kutu, a.etiket, false, id);
    say();
  }
  function oynat(is) {
    if (!is) return;
    if (is.temizle !== false) temizle(); else { zamanlar.forEach(clearTimeout); zamanlar = []; }
    let gec = 0;
    (is.adimlar || []).forEach(a => { zamanlar.push(setTimeout(() => isaretle(a), gec)); gec += (a.bekle != null ? a.bekle : 3000); });
  }
  if (window.pano && window.pano.onIsaret) window.pano.onIsaret(oynat);
  window.isaretOynat = oynat;
  window.isaretTemizle = temizle;
})();

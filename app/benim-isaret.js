/* Muratus Pano - mu-ra'nın KENDİ işaretleri.
   Yazıyı seç, renk seç: beyaz, kırmızı (önemli yerler), sarı (bakılacak yerler), turuncu (Muratus Fare'nin rengi).
   Bu işaretler Muratus Fare'nin isaret.json işaretlerinden AYRIdır: "İşaretleri temizle" bunlara dokunmaz.
   Kalıcıdır: mu-ra OS > Pano > benim-isaretlerim.json dosyasına kaydedilir; Pano kapanıp açılınca durur.
   Süre ya da sınır yoktur; yalnızca mu-ra kaldırır: işarete tıkla > "Kaldır", ya da "Benim işaretlerimi sil". */
(() => {
  if (!window.CSS || !CSS.highlights || typeof Highlight === 'undefined') { console.warn('Benim işaretlerim: bu Pano sürümü yazı vurgulamayı desteklemiyor'); return; }
  const RENKLER = [
    { k: 'beyaz', ad: 'Beyaz', r: '#ffffff' },
    { k: 'kirmizi', ad: 'Kırmızı (önemli)', r: '#ff4d4f' },
    { k: 'sari', ad: 'Sarı (bakılacak)', r: '#ffd93d' },
    { k: 'turuncu', ad: 'Turuncu', r: '#ff8a1f' },
  ];
  let liste = [];          // { id, anahtar, metin, sira, renk }
  let yuklendi = false;

  const st = document.createElement('style');
  st.textContent = RENKLER.map(c => `::highlight(benim-${c.k}) { background-color:${c.r}; color:#111; }`).join('\n') + `
  #isr-bar { position:fixed; top:10px; right:14px; z-index:99999; display:flex; gap:8px; align-items:center; }
  #isr-bar #isr-temizle { position:static; }
  #benim-sil { background:#1b1f27; color:#ffb35c; font:600 12.5px system-ui,'Segoe UI',sans-serif; border:1px solid #ff8a1f; border-radius:14px; padding:6px 14px; box-shadow:0 2px 12px #000a; cursor:pointer; display:none; }
  #benim-sil:hover { background:#262b34; }
  #benim-pop { position:fixed; z-index:99998; display:none; background:#181c23; border:1px solid #333b47; border-radius:12px; padding:6px 8px; box-shadow:0 6px 24px #000c; gap:6px; align-items:center; font:12.5px system-ui,'Segoe UI',sans-serif; color:#ddd; }
  #benim-pop .c { width:22px; height:22px; border-radius:50%; border:2px solid #0008; cursor:pointer; padding:0; }
  #benim-pop .c:hover { transform:scale(1.18); border-color:#fff; }
  #benim-pop .kal { background:#2a1d1d; color:#ff8f8f; border:1px solid #6a3030; border-radius:8px; padding:3px 10px; cursor:pointer; font:inherit; }
  #benim-pop .kal:hover { background:#3a2222; }
  #benim-pop .et { color:#999; margin-right:2px; }`;
  document.head.appendChild(st);

  /* ---- üst köşe düğmeleri ---- */
  const bar = document.createElement('div'); bar.id = 'isr-bar'; bar.dataset.noi18n = '1';
  const sil = document.createElement('button'); sil.id = 'benim-sil'; sil.type = 'button'; sil.dataset.noi18n = '1';
  sil.textContent = 'Benim işaretlerimi sil'; sil.title = 'Senin elle koyduğun bütün renkli işaretleri kaldırır';
  bar.appendChild(sil);
  document.body.appendChild(bar);
  const fareBtn = document.getElementById('isr-temizle'); if (fareBtn) bar.appendChild(fareBtn);
  const say = () => { sil.style.display = liste.length ? 'block' : 'none'; };

  /* ---- açılır küçük pencere (renk seç / kaldır) ---- */
  const pop = document.createElement('div'); pop.id = 'benim-pop'; pop.dataset.noi18n = '1';
  document.body.appendChild(pop);
  pop.addEventListener('mousedown', e => e.preventDefault());   // seçimi bozma
  function popGoster(x, y, secili, mevcut) {
    pop.innerHTML = '';
    const et = document.createElement('span'); et.className = 'et'; et.textContent = mevcut ? 'İşaret:' : 'İşaretle:'; pop.appendChild(et);
    RENKLER.forEach(c => {
      const b = document.createElement('button'); b.className = 'c'; b.type = 'button'; b.style.background = c.r; b.title = c.ad;
      b.onclick = () => { if (mevcut) { mevcut.renk = c.k; kaydet(); uygula(); } else ekle(secili, c.k); popKapat(); };
      pop.appendChild(b);
    });
    if (mevcut) {
      const k = document.createElement('button'); k.className = 'kal'; k.type = 'button'; k.textContent = 'Kaldır';
      k.onclick = () => { liste = liste.filter(m => m !== mevcut); kaydet(); uygula(); popKapat(); };
      pop.appendChild(k);
    }
    pop.style.display = 'flex';
    const w = pop.offsetWidth, h = pop.offsetHeight;
    pop.style.left = Math.max(6, Math.min(innerWidth - w - 6, x - w / 2)) + 'px';
    pop.style.top = Math.max(6, Math.min(innerHeight - h - 6, y)) + 'px';
  }
  function popKapat() { pop.style.display = 'none'; }

  /* ---- sekme anahtarı ve yazı eşleme ---- */
  const anahtar = t => t.sayfa ? 'sayfa:' + t.sayfa : 'baslik:' + t.title;
  const tabBul = a => tabs.find(t => anahtar(t) === a);
  const tabimi = n => { const el = n && (n.nodeType === 1 ? n : n.parentElement); if (!el) return null; const b = el.closest('.wbody'); return b ? tabs.find(t => t.body === b) : null; };
  function dugumler(kok) {
    const w = document.createTreeWalker(kok, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement && n.parentElement.closest('.isr-rozet, script, style, #benim-pop, .ytb') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    const liste = []; let tum = '', n;
    while ((n = w.nextNode())) { liste.push({ n, bas: tum.length }); tum += n.nodeValue; }
    return { liste, tum };
  }
  function ofset(d, node, off) {
    const e = d.liste.find(x => x.n === node);
    if (e) return e.bas + off;
    // element sınırı: ilk metin düğümüne göre
    const f = d.liste.find(x => node.contains && node.contains(x.n) && (node.childNodes[off] ? (node.childNodes[off].contains(x.n) || node.childNodes[off].compareDocumentPosition(x.n) & 4) : false));
    if (f) return f.bas;
    const son = [...d.liste].reverse().find(x => node.contains && node.contains(x.n)); return son ? son.bas + son.n.nodeValue.length : -1;
  }
  function aralik(d, bas, son) {
    const bul = (o, sonMu) => d.liste.find(x => sonMu ? (o > x.bas && o <= x.bas + x.n.nodeValue.length) : (o >= x.bas && o < x.bas + x.n.nodeValue.length));
    const a = bul(bas, false), b = bul(son, true); if (!a || !b) return null;
    const r = document.createRange(); r.setStart(a.n, bas - a.bas); r.setEnd(b.n, son - b.bas); return r;
  }
  function yerBul(d, metin, sira) {
    let i = -1, k = 0; while (k <= sira) { i = d.tum.indexOf(metin, i + 1); if (i < 0) return -1; k++; }
    return i;
  }

  /* ---- kaydetme ---- */
  let yazZam = null;
  function kaydet() { clearTimeout(yazZam); yazZam = setTimeout(() => { if (yuklendi && window.pano && window.pano.benimYaz) window.pano.benimYaz(liste); }, 150); say(); }
  window.addEventListener('beforeunload', () => { if (yuklendi && window.pano && window.pano.benimYaz) window.pano.benimYaz(liste); });

  /* ---- çizim ---- */
  let aralikla = new Map();   // işaret -> Range (tıklamayı bulmak için)
  function uygula() {
    aralikla = new Map();
    const gruplar = {}; RENKLER.forEach(c => gruplar[c.k] = new Highlight());
    const onbellek = new Map();
    liste.forEach(m => {
      const t = tabBul(m.anahtar); if (!t) return;
      let d = onbellek.get(t); if (!d) { d = dugumler(t.body); onbellek.set(t, d); }
      const i = yerBul(d, m.metin, m.sira); if (i < 0) return;
      const r = aralik(d, i, i + m.metin.length); if (!r) return;
      aralikla.set(m, r); (gruplar[m.renk] || gruplar.sari).add(r);
    });
    RENKLER.forEach(c => CSS.highlights.set('benim-' + c.k, gruplar[c.k]));
  }
  let uyZam = null;
  const gec = () => { clearTimeout(uyZam); uyZam = setTimeout(uygula, 400); };
  new MutationObserver(gec).observe(document.getElementById('stack'), { childList: true, subtree: true, characterData: true });

  function ekle(secili, renk) {
    const m = { id: 'b' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), anahtar: secili.anahtar, metin: secili.metin, sira: secili.sira, renk };
    // aynı yere yeniden işaret: eskisini değiştir
    liste = liste.filter(x => !(x.anahtar === m.anahtar && x.metin === m.metin && x.sira === m.sira));
    liste.push(m); kaydet(); uygula();
    getSelection().removeAllRanges();
  }
  function seciliyi() {
    const s = getSelection(); if (!s || s.isCollapsed || !s.rangeCount) return null;
    const r = s.getRangeAt(0), t = tabimi(r.startContainer);
    if (!t || t !== tabimi(r.endContainer)) return null;
    const d = dugumler(t.body), bas = ofset(d, r.startContainer, r.startOffset), son = ofset(d, r.endContainer, r.endOffset);
    if (bas < 0 || son <= bas) return null;
    let metin = d.tum.slice(bas, son); if (!metin.trim()) return null;
    const lead = metin.length - metin.trimStart().length; metin = metin.trim();
    const b2 = bas + lead;
    let sira = 0, i = -1; while ((i = d.tum.indexOf(metin, i + 1)) >= 0 && i < b2) sira++;
    return { anahtar: anahtar(t), metin, sira, rect: r.getBoundingClientRect() };
  }

  document.addEventListener('mouseup', e => {
    if (pop.contains(e.target)) return;
    setTimeout(() => {
      const s = seciliyi();
      if (s) { popGoster(s.rect.left + s.rect.width / 2, s.rect.bottom + 8, s, null); return; }
      // tıklama: mevcut bir işaretin üstünde mi?
      const sel = getSelection(); if (sel && !sel.isCollapsed) return;
      const cr = document.caretRangeFromPoint && document.caretRangeFromPoint(e.clientX, e.clientY);
      if (cr) for (const [m, r] of aralikla) {
        try { if (r.isPointInRange(cr.startContainer, cr.startOffset) && !e.target.closest('button, a, input')) { const rc = r.getBoundingClientRect(); popGoster(e.clientX, Math.max(rc.bottom, e.clientY) + 8, null, m); return; } } catch (er) { }
      }
      popKapat();
    }, 0);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop.style.display !== 'none') popKapat(); });
  document.addEventListener('scroll', popKapat, true);

  sil.addEventListener('click', () => {
    if (!liste.length) return;
    if (!confirm('Senin koyduğun ' + liste.length + ' işaretin hepsi silinsin mi?')) return;
    liste = []; kaydet(); uygula();
  });

  /* ---- açılışta dosyadan yükle ---- */
  window.benimIsaretler = { liste: () => liste, uygula, ekle: (a, m, s, r) => ekle({ anahtar: a, metin: m, sira: s || 0 }, r), hepsiniSil: () => { liste = []; kaydet(); uygula(); } };
  if (window.pano && window.pano.benimOku) window.pano.benimOku().then(l => { liste = Array.isArray(l) ? l : []; yuklendi = true; say(); uygula(); });
})();

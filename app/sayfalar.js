/* Muratus Pano - boş yazma sayfaları: + Yeni sayfa, kendiliğinden kayıt, biçim düğmeleri, ? Yardım.
   Gösterme amaçlı ana sekme yerine açılışta kayıtlı sayfalar (yoksa boş bir sayfa) gelir. */
(() => {
  const T = window.T || (s => s);
  const PKEY = 'muratusPano.sayfalar';
  let sayfalar = [];
  try { sayfalar = JSON.parse(localStorage.getItem(PKEY) || localStorage.getItem('muratusPano.proto3.sayfalar') || '[]'); } catch (e) { }
  const yazHepsi = () => { try { localStorage.setItem(PKEY, JSON.stringify(sayfalar)); } catch (e) { } };
  const ust = id => sayfalar.find(s => s.id === id);

  const st = document.createElement('style');
  st.textContent = `
  .ib.yeni { background:var(--or,#ff8a1f); color:#111; font-weight:700; border-color:var(--or,#ff8a1f); }
  .ib.soru { min-width:30px; text-align:center; font-weight:700; }
  .ytb { display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
  .ytb button { background:#111; color:#ddd; border:1px solid #333; border-radius:7px; padding:4px 10px; font-size:12.5px; cursor:pointer; font-family:inherit; }
  .ytb button:hover { border-color:var(--or,#ff8a1f); color:var(--or2,#ffb36b); }
  .ytb .durum { margin-left:auto; font-size:12px; color:var(--mut,#888); }
  .ytb .durum.ok { color:var(--ok,#2ecc71); }
  .baslik { width:100%; background:transparent; border:none; outline:none; color:var(--or2,#ffb36b); font-size:26px; font-weight:700; font-family:inherit; padding:2px 0; }
  .baslik::placeholder { color:#555; }
  .ed { min-height:50vh; outline:none; font-size:15.5px; line-height:1.65; color:#e9e7e4; cursor:text; }
  .ed:empty:before { content:attr(data-ph); color:#555; }
  .ed h2 { font-size:19px; color:var(--or2,#ffb36b); margin:12px 0 4px; }
  .ed ul, .ed ol { padding-left:24px; margin:4px 0; }
  .ed ul.yk { list-style:none; padding-left:4px; }
  .ed ul.yk li { position:relative; padding-left:28px; }
  .ed ul.yk li:before { content:''; position:absolute; left:0; top:5px; width:15px; height:15px; border:1.5px solid var(--or,#ff8a1f); border-radius:4px; cursor:pointer; box-sizing:border-box; font-size:11px; line-height:13px; text-align:center; color:#111; }
  .ed ul.yk li.d { color:#777; text-decoration:line-through; }
  .ed ul.yk li.d:before { content:'✓'; background:var(--ok,#2ecc71); border-color:var(--ok,#2ecc71); }`;
  document.head.appendChild(st);

  const secUl = () => {
    const n = getSelection().anchorNode, el = n && (n.nodeType === 1 ? n : n.parentElement);
    return el && el.closest('.ed ul');
  };

  function sayfaAc(s, odak) {
    const t = newTab(s.baslik || T('Yeni sayfa'), '📝');
    t.sayfa = s.id; t.tb.dataset.noi18n = '1';
    t.body.innerHTML = `
      <div class="full ytb">
        <button data-c="bold"><b>K</b> ${T('Kalın')}</button>
        <button data-c="h2">${T('Başlık')}</button>
        <button data-c="ul">• ${T('Liste')}</button>
        <button data-c="yk">☑ ${T('Yapılacak')}</button>
        <button data-c="saat">🕒 ${T('Saat')}</button>
        <span class="durum"></span>
      </div>
      <div class="full"><input class="baslik" data-noi18n></div>
      <div class="blk full"><div class="ed" contenteditable="true" data-noi18n></div></div>`;
    t.body.querySelector('.ytb').dataset.noi18n = '1';
    const inp = t.body.querySelector('.baslik'), ed = t.body.querySelector('.ed'), durum = t.body.querySelector('.durum');
    inp.placeholder = T('Başlık yazın'); ed.dataset.ph = T('Buraya yazın (her şey kendiliğinden kaydedilir)');
    inp.value = s.baslik || ''; ed.innerHTML = s.html || '';
    let zam = null;
    const kaydet = () => {
      clearTimeout(zam); durum.className = 'durum'; durum.textContent = T('yazılıyor');
      zam = setTimeout(() => {
        if (!tabs.includes(t)) return;
        s.baslik = inp.value.trim(); s.html = ed.innerHTML; s.at = new Date().toISOString();
        if (!ust(s.id)) sayfalar.push(s);
        yazHepsi();
        durum.className = 'durum ok'; durum.textContent = '✓ ' + T('Kaydedildi') + ' ' + hm(new Date());
      }, 500);
    };
    inp.oninput = () => {
      const v = inp.value.trim() || T('Yeni sayfa');
      t.title = v; t.tb.querySelector('span').textContent = '📝 ' + v; pill.textContent = T('Şu an:') + ' ' + v; kaydet();
    };
    inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); ed.focus(); } };
    ed.oninput = () => { if (!ed.innerText.trim() && !ed.querySelector('li')) ed.innerHTML = ''; kaydet(); };
    ed.onclick = e => {
      const li = e.target.closest('ul.yk li');
      if (li && e.clientX - li.getBoundingClientRect().left < 24) { li.classList.toggle('d'); kaydet(); }
    };
    const tb = t.body.querySelector('.ytb');
    tb.onmousedown = e => { if (e.target.closest('button')) e.preventDefault(); };
    tb.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (document.activeElement !== ed) ed.focus();
      const c = b.dataset.c;
      if (c === 'bold') document.execCommand('bold');
      if (c === 'h2') document.execCommand('formatBlock', false, /h2/i.test(document.queryCommandValue('formatBlock')) ? 'div' : 'h2');
      if (c === 'ul') document.execCommand('insertUnorderedList');
      if (c === 'yk') { let ul = secUl(); if (!ul) { document.execCommand('insertUnorderedList'); ul = secUl(); } if (ul) ul.classList.toggle('yk'); }
      if (c === 'saat') document.execCommand('insertText', false, hm(new Date()) + ' ');
      kaydet();
    };
    if (odak) setTimeout(() => (inp.value ? ed : inp).focus(), 60);
    return t;
  }
  function yeniSayfa() { return sayfaAc({ id: 'p' + Date.now(), baslik: '', html: '', at: new Date().toISOString() }, true); }
  window.yeniSayfa = yeniSayfa;

  /* Üst çubuk: + Yeni sayfa ve ? (Yardım) */
  const yb = document.createElement('button'); yb.className = 'ib yeni'; yb.textContent = '+ ' + T('Yeni sayfa');
  yb.dataset.noi18n = '1'; yb.onclick = () => yeniSayfa();
  pill.after(yb);
  const q = document.createElement('button'); q.className = 'ib soru'; q.title = T('Yardım'); q.textContent = '?';
  $('save').after(q);
  q.onclick = () => { if (window.yardimAc) window.yardimAc(); };

  /* Kapatınca: dolu sayfa notlara geçer */
  const eskiKapat = closeTab;
  closeTab = function (t) {
    if (t.sayfa) {
      const ed = t.body.querySelector('.ed'), metin = ed ? ed.innerText.trim() : '';
      const baslik = t.body.querySelector('.baslik').value.trim();
      const durum = stateOf(t);
      if (durum === 'no') { /* Kaydetme denmiş: not oluşmaz */ }
      else if (durum === 'yes') { if (metin) saveNoteFor(t); }   /* kayıtlı not son hâline güncellenir */
      else if (metin) {   /* karar verilmemiş dolu sayfa kaybolmasın: eskisi gibi notlara geçer */
        if (active !== t) activate(t);
        addNote({ t: baslik || T('Sayfa'), key: planKey(t), at: new Date().toISOString(), p: metin.split('\n')[0].slice(0, 140), b: metin, h: cleanHtml(t), ic: t.icon }, t.el);
      }
      sayfalar = sayfalar.filter(x => x.id !== t.sayfa); yazHepsi();
    }
    if (tabs.length === 1) yeniSayfa();
    eskiKapat(t);
  };

  /* Açılış: kayıtlı sayfalar geri gelir, yoksa boş bir sayfa */
  const eski = sayfalar.slice().sort((a, b) => new Date(a.at) - new Date(b.at));
  if (eski.length) eski.forEach(s => sayfaAc(s)); else yeniSayfa();
  eskiKapat(main);
})();

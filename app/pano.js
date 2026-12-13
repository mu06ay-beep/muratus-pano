/* Muratus Pano – gerçek sürüm: sayfayı mu-ra OS klasörlerine bağlar (Electron preload: window.pano) */
(async () => {
  const api = window.pano;
  if (!api) return;

  const st = document.createElement('style');
  st.textContent = `
    .upd { display:none; color:#111; background:var(--ok); border:none; border-radius:8px; padding:5px 12px; font-size:12px; font-weight:700; cursor:pointer; box-shadow:0 0 14px #2ecc7166; }
    .upd.on { display:inline-block; }
    .prew { position:relative; margin:6px 0; }
    .cp2 { position:absolute; top:6px; right:8px; background:#111; color:var(--or); border:1px solid var(--or); border-radius:6px; padding:2px 9px; font-size:11.5px; cursor:pointer; opacity:.9; }
    .cp2:hover { background:var(--or); color:#111; }
    .cp2.ok { background:var(--ok); border-color:var(--ok); color:#111; }
    .tabx.glow { box-shadow: inset 0 2px 0 var(--or), 0 0 18px #ff8a1f88; color:var(--or2); }
    .flink { color:var(--or2); cursor:pointer; text-decoration:underline; }
    .blk .mermaid + p, .blk p + .mermaid { margin-top:8px; }`;
  document.head.appendChild(st);
  document.addEventListener('dragover', e => e.preventDefault());
  document.addEventListener('drop', e => e.preventDefault());

  const veri = await api.baslat();
  try { localStorage.removeItem(KEY); localStorage.removeItem(SKEY); } catch (e) { }
  document.querySelector('.proto').textContent = 'v' + veri.surum;
  document.title = 'Muratus Pano';
  const nf = document.querySelector('.nfoot');
  nf.innerHTML = 'Notlar <b>mu-ra OS › Günlük</b> klasörüne yazılır · <span class="flink">klasörü aç</span>';
  nf.querySelector('.flink').onclick = () => api.klasorAc('gunluk');
  notes = veri.notlar || [];
  renderNotes();

  /* ---------- Güncelleme düğmesi ---------- */
  const upd = document.createElement('button'); upd.className = 'ib upd';
  $('replay').before(upd);
  api.onGuncelleme(u => { upd.textContent = '⬆ Yeni sürüm v' + u.surum + ' · Güncelle'; upd.classList.add('on'); upd.disabled = false; });
  api.onIlerleme(y => { upd.textContent = '⬇ İniyor… %' + y; });
  upd.onclick = async () => {
    upd.disabled = true; upd.textContent = '⬇ İniyor…';
    try { await api.guncelle(); upd.textContent = 'Kuruluyor…'; }
    catch (e) { upd.textContent = 'Hata: ' + e.message; upd.disabled = false; }
  };

  /* ---------- Ana sekme ---------- */
  main.body.innerHTML = `
    <div class="full rise"><h1>Muratus Pano</h1><div class="meta"></div></div>
    <div class="blk rise"><button class="cp">Kopyala</button><h3>Nasıl çalışır</h3><ul>
      <li>Bir şey sorarsınız; Muratus Fare anlatımını <b>Pano › Gelen</b> klasörüne yazar, burada yeni sekme olarak açılır.</li>
      <li>Sekme siz <b>✕</b> ile kapatana kadar kalır; kapatınca Arşiv'e gider.</li>
      <li><b>💾 Notlara kaydet</b> sekmeyi sağa ve <b>mu-ra OS › Günlük</b>'e yazar.</li>
      <li><b>📎</b> ya da sürükle bırak: dosya <b>Pano › Ekler</b>'e kopyalanır; Muratus Fare'ye "bu dosyayı incele" deyin.</li>
      <li>Alttaki kutuya yazdıklarınız <b>Pano › Giden</b>'e kaydedilir; Muratus Fare'ye "panoya bak" deyin.</li>
      <li><b>🌙 Bugün yeter</b> günün kısa özetini <b>Gün Sonu</b>'na yazar; <b>📘 İlk bak</b> kuralları ve son özeti gösterir.</li>
    </ul></div>
    <div class="blk rise"><h3>Klasörler</h3><div class="modes">
      <button class="mode" data-k="gelen">📥 Gelen</button><button class="mode" data-k="ekler">📎 Ekler</button>
      <button class="mode" data-k="giden">📤 Giden</button><button class="mode" data-k="gunluk">📅 Günlük</button>
      <button class="mode" data-k="gunsonu">🌙 Gün Sonu</button><button class="mode" data-k="os">🧠 mu-ra OS</button></div>
      <p class="meta" style="margin-top:12px">Güncelleme GitHub'dan kendiliğinden kontrol edilir. <span class="flink" id="updChk">Şimdi bak</span> <span id="updRes"></span></p></div>
    <div class="blk full rise"><button class="cp">Kopyala</button><h3>Akış</h3><div class="mermaid">
flowchart LR
  A([Siz sorarsınız]) --> B[Muratus Fare Gelen'e yazar]
  B --> C[Pano yeni sekme açar]
  C --> D{Beğendiniz mi?}
  D -- Notlara kaydet --> E[mu-ra OS › Günlük]
  F([Bugün yeter]) --> G[Gün Sonu özeti]
  G --> H([Ertesi gün: İlk bak])
    </div></div>`;
  main.body.querySelector('.meta').textContent = 'v' + veri.surum + ' · klasör: ' + veri.yollar.os;
  const hk = document.createElement('div'); hk.className = 'blk full rise';
  hk.innerHTML = '<h3>Hakkında</h3><p>Muratus Pano v' + veri.surum + ' · © 2026 mu06ay-beep · GPL-3.0</p>' +
    '<p>Based on Muratus Pano by mu06ay-beep · <span class="flink" id="repoLink">github.com/mu06ay-beep/muratus-pano</span></p>';
  main.body.appendChild(hk);
  hk.querySelector('#repoLink').onclick = () => window.open('https://github.com/mu06ay-beep/muratus-pano');
  main.body.querySelectorAll('[data-k]').forEach(b => b.onclick = () => api.klasorAc(b.dataset.k));
  main.body.querySelectorAll('.mermaid').forEach(drawMermaid);
  $('updChk').onclick = async () => {
    $('updRes').textContent = 'bakılıyor…';
    const r = await api.guncellemeKontrol();
    $('updRes').textContent = r.hata ? 'bakılamadı (' + r.hata + ')' : r.guncel ? '✔ güncel (v' + r.surum + ')' : 'yeni sürüm var: v' + r.surum;
  };

  /* ---------- Kopyalama: Gelen kutularında ham Markdown ---------- */
  const eskiBlockText = blockText;
  blockText = b => (b.dataset && b.dataset.src != null) ? b.dataset.src : eskiBlockText(b);
  function preKopya(root) {
    root.querySelectorAll('.blk pre').forEach(p => {
      if (p.parentElement.classList.contains('prew')) return;
      const w = document.createElement('div'); w.className = 'prew';
      p.before(w); w.appendChild(p);
      const b = document.createElement('button'); b.className = 'cp2'; b.textContent = 'Kopyala';
      w.appendChild(b);
    });
  }
  bodies.addEventListener('click', e => {
    if (e.target.classList.contains('cp2')) { e.stopPropagation(); copyText(e.target.parentElement.querySelector('pre').innerText, e.target, 'Kopyala'); }
  });

  /* ---------- Gelen anlatımlar ---------- */
  const gelenTabs = new Map();
  function bolumler(text) {
    const lines = String(text).replace(/\r/g, '').split('\n');
    let title = null, intro = [], secs = [], cur = null, kod = false;
    for (const l of lines) {
      if (/^\s*```/.test(l)) kod = !kod;
      if (!kod && !title && !cur && /^#\s+/.test(l) && !intro.some(x => x.trim())) { title = l.replace(/^#\s+/, '').trim(); continue; }
      if (!kod && /^##\s+/.test(l)) { cur = { h: l.replace(/^##\s+/, '').trim(), body: [] }; secs.push(cur); continue; }
      (cur ? cur.body : intro).push(l);
    }
    return { title, intro: intro.join('\n').trim(), secs: secs.map(s => ({ h: s.h, body: s.body.join('\n').trim() })) };
  }
  function icerik(src) {
    let html = '', last = 0, m;
    const re = /```mermaid[^\n]*\n([\s\S]*?)```/g;
    while ((m = re.exec(src))) { html += md(src.slice(last, m.index)); html += '<div class="mermaid">' + esc(m[1].trim()) + '</div>'; last = re.lastIndex; }
    return html + md(src.slice(last));
  }
  const genis = s => /```/.test(s) || /^\s*\|/m.test(s) || s.length > 700;
  function gelenGoster(f) {
    const { title, intro, secs } = bolumler(f.text);
    const ad = title || f.ad.replace(/\.[^.]+$/, '');
    let t = gelenTabs.get(f.ad);
    if (!t || !tabs.includes(t)) { t = newTab(ad, '💬'); t.gelen = f.ad; gelenTabs.set(f.ad, t); }
    else { t.title = ad; t.tb.querySelector('span').textContent = '💬 ' + ad; activate(t); }
    const d = new Date(f.zaman);
    let html = `<div class="full rise"><h1></h1><div class="meta">Muratus Fare · ${trDate(d)} ${hm(d)}</div></div>`;
    if (intro) html += `<div class="blk full rise" data-i="-1"><button class="cp">Kopyala</button><h3>${secs.length ? 'Kısaca' : 'İçerik'}</h3>${icerik(intro)}</div>`;
    secs.forEach((s, i) => { html += `<div class="blk rise ${genis(s.body) ? 'full' : ''}" data-i="${i}"><button class="cp">Kopyala</button><h3></h3>${icerik(s.body)}</div>`; });
    t.body.innerHTML = html;
    t.body.querySelector('h1').textContent = ad;
    t.body.querySelectorAll('.blk[data-i]').forEach(b => {
      const i = +b.dataset.i;
      if (i < 0) b.dataset.src = intro;
      else { b.querySelector('h3').textContent = secs[i].h; b.dataset.src = secs[i].body; }
    });
    t.body.querySelectorAll('.mermaid').forEach(drawMermaid);
    preKopya(t.body);
    t.body.scrollTop = 0;
    if (!f.ilk) { t.tb.classList.add('glow'); setTimeout(() => t.tb.classList.remove('glow'), 3500); }
  }
  const eskiKapat = closeTab;
  closeTab = function (t) {
    if (t.gelen) { gelenTabs.delete(t.gelen); api.sekmeKapat(t.gelen); }
    eskiKapat(t);
  };
  api.onGelen(gelenGoster);
  api.onSilindi(ad => { const t = gelenTabs.get(ad); if (t && tabs.includes(t)) { gelenTabs.delete(ad); eskiKapat(t); } });

  /* ---------- Dosya ekleme: Ekler klasörüne kopya ---------- */
  const eskiAc = openFile;
  openFile = function (f) {
    eskiAc(f);
    const t = active;
    api.ekKaydet(f).then(p => {
      if (!p) return;
      t.ekYol = p;
      const m = t.body.querySelector('.meta');
      if (m) m.textContent += ' · Pano › Ekler\'e kaydedildi';
    }).catch(() => { });
  };

  /* ---------- Yazı kutusu: Giden klasörüne ---------- */
  send = async function () {
    const v = ask.value.trim(); if (!v) return;
    const b = document.createElement('div'); b.className = 'blk you full rise';
    b.innerHTML = '<button class="cp">Kopyala</button><h3>Sizden geldi</h3><p class="v"></p><div class="wait">⏳ Kaydediliyor…</div>';
    const pEl = b.querySelector('.v');
    if (/^https?:\/\/\S+$/i.test(v)) { const a = document.createElement('a'); a.href = v; a.target = '_blank'; a.textContent = v; pEl.appendChild(a); }
    else pEl.textContent = v;
    active.body.insertBefore(b, active.body.children[1] || null); active.body.scrollTop = 0;
    ask.value = ''; ask.style.height = '44px';
    const w = b.querySelector('.wait');
    try { await api.gonder(v); w.className = 'wait ok'; w.textContent = '✔ Pano › Giden\'e kaydedildi · Muratus Fare\'ye "panoya bak" deyin'; }
    catch (e) { w.textContent = 'Kaydedilemedi: ' + e.message; }
  };
  $('send').onclick = send;

  /* ---------- Notlar: mu-ra OS ---------- */
  addNote = function (n) {
    const from = active.body.getBoundingClientRect(), to = nlist.getBoundingClientRect();
    const g = document.createElement('div'); g.className = 'ghost'; g.textContent = '💾 ' + n.t;
    Object.assign(g.style, { left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px', opacity: .95 });
    document.body.appendChild(g);
    requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(g.style,
      { left: to.left + 'px', top: to.top + 'px', width: to.width + 'px', height: '70px', opacity: .6 })));
    setTimeout(async () => {
      g.remove();
      try { notes = await api.notKaydet(n); } catch (e) { alert('Not kaydedilemedi: ' + e.message); return; }
      $('nsearch').value = '';
      renderNotes('', notes.find(x => x.at === n.at && x.t === n.t));
      nlist.scrollTop = 0;
    }, 950);
  };

  /* ---------- İlk bak ---------- */
  $('ilkBak').onclick = async () => {
    const r = await api.ilkBak();
    let t = findTab('İlk bak'); if (t) eskiKapat(t);
    t = newTab('İlk bak', '📘');
    t.body.innerHTML = `<div class="full rise"><h1>📘 İlk bak</h1><div class="meta">mu-ra OS › ILK-BAK.md · Muratus Fare açılınca önce bunu okur</div></div>
      <div class="blk rule rise"><button class="cp">Kopyala</button><h3>Kurallar</h3>${md(String(r.ilk).replace(/^# .*\n/, ''))}</div>
      <div class="blk night rise"><button class="cp">Kopyala</button><h3>Son gün sonu özeti${r.ozet ? ' · ' + esc(r.ozet.gun) : ''}</h3>${r.ozet ? md(r.ozet.md.replace(/^# .*\n/, '')) : '<p>Henüz gün sonu özeti yok. Akşam "Bugün yeter" deyin.</p>'}</div>`;
    preKopya(t.body);
  };

  /* ---------- Bugün yeter ---------- */
  $('yeter').onclick = async () => {
    const today = dayKey(new Date());
    const todays = notes.filter(n => dayKey(new Date(n.at)) === today && !n.sum).sort((a, b) => new Date(a.at) - new Date(b.at));
    const mdText = `# Gün sonu – ${trDate(new Date())}\n\n` +
      (todays.length ? todays.map(n => `- ${hm(new Date(n.at))} ${n.t}${n.p ? ' – ' + n.p : ''}`).join('\n') : '- (bugün kaydedilmiş not yok)') +
      `\n\nYarım kalan:\n- (Muratus Fare buraya yarım kalanları yazar)`;
    try { await api.gunSonu(today, mdText); } catch (e) { alert('Gün sonu kaydedilemedi: ' + e.message); return; }
    let t = findTab('Gün sonu'); if (t) eskiKapat(t);
    t = newTab('Gün sonu', '🌙');
    t.body.innerHTML = `<div class="full rise"><h1>🌙 Gün sonu özeti</h1><div class="meta">Kaydedildi: mu-ra OS › Gün Sonu › ${today}.md · ertesi gün sadece buna bakılır</div></div>
      <div class="blk night full rise"><button class="cp">Kopyala</button><h3>Bugün ne yaptık</h3>${md(mdText.replace(/^# .*\n/, ''))}</div>`;
    setTimeout(() => addNote({ t: 'Gün sonu özeti', at: new Date().toISOString(), p: todays.length + ' iş, kısa liste', b: mdText, sum: true }), 400);
  };
})();

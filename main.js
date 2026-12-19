'use strict';
/* Muratus Pano – ana süreç
   mu-ra OS içinde Pano klasörünü izler; Muratus Fare'nin yazdığı anlatımları sekme olarak açar,
   notları Günlük'e, gün sonu özetini Gün Sonu'na yazar, GitHub'dan güncelleme çeker. */
const { app, BrowserWindow, ipcMain, shell, Tray, Menu, clipboard } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');
const https = require('https');
const { spawn } = require('child_process');
const yt = require('./youtube');
const GIZLI_BASLA = process.argv.includes('--gizli');
let tray = null, cikiliyor = false, baslangicDeneme = true;

const REPO = 'mu06ay-beep/muratus-pano';
if (!app.requestSingleInstanceLock()) { app.quit(); }

let win = null;

/* ---------- Klasörler ---------- */
const DOCS = app.getPath('documents');
function bulOS() {
  const c = [path.join(DOCS, 'Projeler', 'mu-ra OS'), path.join(DOCS, 'mu-ra OS')];
  return c.find(p => fs.existsSync(p)) || c[1];
}
const OSD = bulOS();
const P = {
  os: OSD,
  pano: path.join(OSD, 'Pano'),
  gelen: path.join(OSD, 'Pano', 'Gelen'),
  arsiv: path.join(OSD, 'Pano', 'Arsiv'),
  ekler: path.join(OSD, 'Pano', 'Ekler'),
  giden: path.join(OSD, 'Pano', 'Giden'),
  gunluk: path.join(OSD, 'Günlük'),
  gunsonu: path.join(OSD, 'Gün Sonu'),
  notlar: path.join(OSD, 'Pano', 'notlar.json'),
  isaret: path.join(OSD, 'Pano', 'isaret.json'),
  benim: path.join(OSD, 'Pano', 'benim-isaretlerim.json'),
  ilk: path.join(OSD, 'ILK-BAK.md'),
  benioku: path.join(OSD, 'Pano', 'BENIOKU.md'),
};
for (const k of ['pano', 'gelen', 'arsiv', 'ekler', 'giden', 'gunluk', 'gunsonu']) fs.mkdirSync(P[k], { recursive: true });

const pad = n => String(n).padStart(2, '0');
const gun = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const saat = (d = new Date()) => `${pad(d.getHours())}:${pad(d.getMinutes())}`;
const guvenliAd = s => String(s).replace(/[\\/:*?"<>|]/g, '_').slice(0, 120);
function oku(p, v = '') { try { return fs.readFileSync(p, 'utf8'); } catch { return v; } }
function notlariOku() { try { return JSON.parse(oku(P.notlar, '[]')); } catch { return []; } }
function notlariYaz(n) { fs.writeFileSync(P.notlar, JSON.stringify(n, null, 1), 'utf8'); }

const ILK_VARSAYILAN = `# Muratus Fare – önce bunu oku

Muratus Fare açılınca önce bu dosyayı okur.

## Kurallar
- Her zaman **Türkçe** konuş. Almanca sadece mu-ra isterse.
- mu-ra **"kur"** demeden hiçbir şey kurma. "Evet" kurulum izni değildir.
- Kurulumdan önce **bilgisayara bak**: neyin zaten kurulu olduğunu kontrol et, mu-ra'ya sadece **eksik olanı** söyle.
- Açtığın kartlar ve pencereler mu-ra kapatana kadar kalır.
- Kararı mu-ra verir; sen sadece gerekeni söylersin.
- Ekrana sadece "buraya bak" deyince bak; istenmeden hiçbir şeye dokunma.
- "Murat Bey"i sık söyleme.
- Önce not al, sonra hepsini tek seferde bitir; yarım iş bırakma.

## Muratus Pano
- Anlatımları Pano › Gelen klasörüne .md dosyası olarak yaz; Pano yeni sekmede açar (ayrıntı: Pano › BENIOKU.md).

## Sonra
- Gün Sonu klasöründeki en son tarihli dosyaya bak: dün ne yaptık, ne yarım kaldı.
- Bütün notları okuma; ayrıntı gerekirse Günlük klasöründe sadece o günün dosyasına bak.
`;

const BENIOKU = `# Muratus Pano – Muratus Fare için kullanım

Bu klasörü Muratus Pano programı izler.

- **Gelen/** – Anlatımını buraya \`kisa-ad.md\` olarak yaz. Pano hemen yeni sekmede açar.
  - \`# Başlık\` sekmenin adı olur.
  - Her \`## Bölüm\` ayrı bir kutu olur (Kopyala düğmeli).
  - \`\`\`mermaid … \`\`\` şema çizer; Markdown tablosu tablo olur; diğer kod blokları ayrı Kopyala düğmesiyle gelir.
  - Aynı dosyayı yeniden yazarsan açık sekme güncellenir.
  - mu-ra sekmeyi kapatınca dosya **Arsiv/<tarih>/** içine taşınır.
- **Ekler/<tarih>/** – mu-ra'nın Pano'ya sürükleyip bıraktığı dosyalar. "Bu dosyayı incele" derse buradan oku.
- **Giden/** – mu-ra'nın alttaki kutuya yazdıkları. "Panoya bak" derse en yeni dosyaya bak.
- **isaret.json** - Anlatırken Pano'nun içinde işaret koymak için: \`{ "id": "her seferinde yeni", "adimlar": [{ "metin": "sayfadaki yazı", "n": 1, "etiket": "Başla", "bekle": 1500 }] }\`. Pano öne gelir, yazıyı bulur, sekmesine geçer, oraya kayar ve işaretler. \`kaydir: true\` sadece kaydırır.
- **Ekler/<tarih>/youtube-<id>.md** - mu-ra alttaki kutuya YouTube linki yapıştırınca videonun altyazısı. "Panoda anlat" derse bunu oku, kısa özet ve şema yaz.
- **notlar.json** – sağdaki Kayıtlı Notlar. Her not ayrıca **mu-ra OS › Günlük › <tarih>.md** dosyasına eklenir.
- **mu-ra OS › Gün Sonu › <tarih>.md** – "Bugün yeter" özeti. Ertesi gün sadece en sonuncusunu oku.
`;

function dosyalariHazirla() {
  if (!fs.existsSync(P.ilk)) fs.writeFileSync(P.ilk, ILK_VARSAYILAN, 'utf8');
  fs.writeFileSync(P.benioku, BENIOKU, 'utf8');
}

function sonOzet() {
  let f = [];
  try { f = fs.readdirSync(P.gunsonu).filter(x => /^\d{4}-\d{2}-\d{2}\.md$/.test(x)).sort(); } catch { }
  return f.length ? { gun: f[f.length - 1].slice(0, 10), md: oku(path.join(P.gunsonu, f[f.length - 1])) } : null;
}

/* ---------- Gelen klasörünü izleme ---------- */
const bilinen = new Map();
const GELEN_RE = /\.(md|markdown|txt)$/i;
function oneGetir() {
  if (!win) return;
  if (win.isMinimized()) win.restore();
  win.show(); win.moveTop(); win.flashFrame(true);
  setTimeout(() => win && win.flashFrame(false), 4000);
}
function tara(sessiz) {
  if (!win) return;
  let dosyalar;
  try { dosyalar = fs.readdirSync(P.gelen).filter(f => GELEN_RE.test(f)); } catch { return; }
  let yeniVar = false;
  for (const f of dosyalar) {
    let st; try { st = fs.statSync(path.join(P.gelen, f)); } catch { continue; }
    if (bilinen.get(f) === st.mtimeMs) continue;
    bilinen.set(f, st.mtimeMs);
    win.webContents.send('gelen', { ad: f, text: oku(path.join(P.gelen, f)), zaman: st.mtime.toISOString(), ilk: !!sessiz });
    yeniVar = true;
  }
  for (const f of [...bilinen.keys()]) if (!dosyalar.includes(f)) { bilinen.delete(f); win.webContents.send('gelen-silindi', f); }
  if (yeniVar && !sessiz) oneGetir();
  isaretBak(sessiz);
}
let isaretZaman = null;
function isaretBak(sessiz) {
  let st; try { st = fs.statSync(P.isaret); } catch { return; }
  if (isaretZaman === st.mtimeMs) return;
  isaretZaman = st.mtimeMs;
  if (sessiz) return;   // açılışta eski işaret oynatılmaz
  let is; try { is = JSON.parse(oku(P.isaret, '{}')); } catch { return; }
  oneGetir();
  setTimeout(() => win && win.webContents.send('isaret', is), 400);
}

/* ---------- Pencere ↔ program ---------- */
ipcMain.handle('baslat', () => {
  bilinen.clear();
  setTimeout(() => tara(true), 300);
  return { surum: app.getVersion(), yollar: P, notlar: notlariOku() };
});
ipcMain.handle('ilk-bak', () => ({ ilk: oku(P.ilk, ILK_VARSAYILAN), ozet: sonOzet() }));
ipcMain.handle('sekme-kapat', (e, ad) => {
  const a = path.basename(String(ad)), src = path.join(P.gelen, a);
  bilinen.delete(a);
  if (!fs.existsSync(src)) return false;
  const d = path.join(P.arsiv, gun()); fs.mkdirSync(d, { recursive: true });
  let hedef = path.join(d, a);
  if (fs.existsSync(hedef)) hedef = path.join(d, saat().replace(':', '') + '_' + a);
  fs.renameSync(src, hedef);
  return true;
});
ipcMain.handle('not-kaydet', (e, n) => {
  let notlar = notlariOku();
  const d = new Date(n.at);
  if (n.sum) notlar = notlar.filter(x => !(x.sum && gun(new Date(x.at)) === gun(d)));
  notlar.push(n); notlariYaz(notlar);
  if (!n.sum) {
    const f = path.join(P.gunluk, gun(d) + '.md');
    fs.appendFileSync(f, (fs.existsSync(f) ? '' : `# ${gun(d)}\n\n`) + `## ${saat(d)} – ${n.t}\n\n${n.b}\n\n`, 'utf8');
  }
  return notlar;
});
ipcMain.handle('not-degistir', (e, n) => {
  let notlar = notlariOku();
  const i = notlar.findIndex(x => x.at === n.at && x.t === n.t);
  if (i >= 0) notlar[i] = n; else notlar.push(n);
  notlariYaz(notlar);
  return notlar;
});
ipcMain.handle('not-sil', (e, n) => {
  const notlar = notlariOku().filter(x => !(x.at === n.at && x.t === n.t));
  notlariYaz(notlar);
  return notlar;
});
ipcMain.handle('gun-sonu', (e, g, md) => {
  const f = path.join(P.gunsonu, guvenliAd(g) + '.md');
  fs.writeFileSync(f, md, 'utf8');
  return f;
});
ipcMain.handle('gonder', (e, t) => {
  const d = new Date();
  const f = path.join(P.giden, `${gun(d)}_${pad(d.getHours())}-${pad(d.getMinutes())}-${pad(d.getSeconds())}.md`);
  fs.writeFileSync(f, String(t), 'utf8');
  return f;
});
ipcMain.handle('ek-kaydet', (e, src, ad) => {
  if (!src || !fs.existsSync(src)) return null;
  const d = path.join(P.ekler, gun()); fs.mkdirSync(d, { recursive: true });
  let h = path.join(d, guvenliAd(ad));
  if (path.resolve(h) === path.resolve(src)) return h;
  if (fs.existsSync(h)) h = path.join(d, Date.now() + '_' + guvenliAd(ad));
  fs.copyFileSync(src, h);
  return h;
});
ipcMain.handle('youtube', async (e, link) => {
  const r = await yt.altyazi(link);
  const d = path.join(P.ekler, gun()); fs.mkdirSync(d, { recursive: true });
  const dk = sn => pad(Math.floor(sn / 60)) + ':' + pad(Math.floor(sn % 60));
  const md = `# ${r.baslik}\n\n- Kanal: ${r.kanal}\n- Link: https://www.youtube.com/watch?v=${r.id}\n- Altyazı dili: ${r.dil}${r.otomatik ? ' (otomatik)' : ''}\n\n## Altyazı\n\n` +
    r.parcalar.map(p => `[${dk(p.s)}] ${p.t}`).join('\n') + '\n';
  const f = path.join(d, 'youtube-' + r.id + '.md');
  fs.writeFileSync(f, md, 'utf8');
  return { ...r, dosya: f };
});
/* mu-ra'nın kendi işaretleri: Muratus Fare'nin isaret.json dosyasından ayrı, kalıcı dosya */
ipcMain.handle('benim-oku', () => { try { const j = JSON.parse(oku(P.benim, '[]')); return Array.isArray(j) ? j : []; } catch { return []; } });
ipcMain.handle('benim-yaz', (e, liste) => {
  if (!Array.isArray(liste)) return false;
  try { const gecici = P.benim + '.tmp'; fs.writeFileSync(gecici, JSON.stringify(liste, null, 1), 'utf8'); fs.renameSync(gecici, P.benim); return true; } catch { return false; }
});
ipcMain.handle('yenile', () => { if (win) win.webContents.reloadIgnoringCache(); return true; });
ipcMain.handle('klasor-ac', (e, k) => shell.openPath(P[k] || P.os));
ipcMain.handle('guncelleme-kontrol', () => guncellemeBak());
ipcMain.handle('guncelle', () => guncelle());

/* ---------- GitHub'dan güncelleme ---------- */
function istek(url, accept, cb) {
  https.get(url, { headers: { 'User-Agent': 'muratus-pano', 'Accept': accept } }, r => {
    if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) { r.resume(); return istek(r.headers.location, accept, cb); }
    cb(null, r);
  }).on('error', e => cb(e));
}
function json(url) {
  return new Promise((ok, no) => istek(url, 'application/vnd.github+json', (e, r) => {
    if (e) return no(e);
    let d = ''; r.setEncoding('utf8');
    r.on('data', c => d += c);
    r.on('end', () => { try { ok(JSON.parse(d)); } catch (x) { no(x); } });
  }));
}
function dahaYeni(a, b) {
  const x = a.split('.').map(Number), y = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) { if ((x[i] || 0) > (y[i] || 0)) return true; if ((x[i] || 0) < (y[i] || 0)) return false; }
  return false;
}
let bekleyen = null;
async function guncellemeBak() {
  try {
    const r = await json(`https://api.github.com/repos/${REPO}/releases/latest`);
    const v = String(r.tag_name || '').replace(/^v/i, '');
    const a = (r.assets || []).find(x => /setup.*\.exe$/i.test(x.name));
    bekleyen = v && a && dahaYeni(v, app.getVersion()) ? { surum: v, url: a.browser_download_url, ad: a.name, boyut: a.size } : null;
  } catch (e) { return { hata: String(e.message || e) }; }
  if (bekleyen && win) win.webContents.send('guncelleme', bekleyen);
  return bekleyen || { guncel: true, surum: app.getVersion() };
}
function guncelle() {
  return new Promise((ok, no) => {
    if (!bekleyen) return ok(false);
    const hedef = path.join(os.tmpdir(), guvenliAd(bekleyen.ad));
    istek(bekleyen.url, 'application/octet-stream', (e, r) => {
      if (e) return no(e);
      if (r.statusCode !== 200) { r.resume(); return no(new Error('İndirme hatası ' + r.statusCode)); }
      const top = +r.headers['content-length'] || bekleyen.boyut || 0; let al = 0, son = -1;
      const out = fs.createWriteStream(hedef);
      r.on('data', c => {
        al += c.length;
        const y = top ? Math.round(al * 100 / top) : 0;
        if (y !== son && win) { son = y; win.webContents.send('guncelleme-ilerleme', y); }
      });
      r.pipe(out);
      out.on('error', no);
      out.on('finish', () => out.close(() => {
        const q = hedef.replace(/'/g, "''");
        spawn('powershell.exe', ['-NoProfile', '-WindowStyle', 'Hidden', '-Command', `Start-Sleep -Seconds 2; Start-Process -FilePath '${q}'`],
          { detached: true, stdio: 'ignore', windowsHide: true }).unref();
        ok(true);
        setTimeout(() => app.quit(), 400);
      }));
    });
  });
}

/* ---------- Pencere ---------- */
function pencere() {
  win = new BrowserWindow({
    width: 1600, height: 960, minWidth: 1100, minHeight: 700,
    backgroundColor: '#07080a', title: 'Muratus Pano', icon: path.join(__dirname, 'app', 'icon.ico'),
    autoHideMenuBar: true, show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: false },
  });
  win.once('ready-to-show', () => { win.maximize(); if (!GIZLI_BASLA) win.show(); });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/i.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => {
    e.preventDefault();
    if (/^https?:/i.test(url)) shell.openExternal(url);
  });

  /* ---------- Sag tik menusu ---------- */
  win.webContents.on('context-menu', (e, p) => {
    const m = [];
    const ayrac = () => { if (m.length && m[m.length - 1].type !== 'separator') m.push({ type: 'separator' }); };
    if (p.linkURL && /^https?:/i.test(p.linkURL)) {
      m.push({ label: 'Linki tarayıcıda aç', click: () => shell.openExternal(p.linkURL) });
      m.push({ label: 'Linki kopyala', click: () => clipboard.writeText(p.linkURL) });
    }
    if (p.mediaType === 'image' && p.srcURL) {
      ayrac();
      m.push({ label: 'Resmi kopyala', click: () => win.webContents.copyImageAt(p.x, p.y) });
      m.push({ label: 'Resim adresini kopyala', click: () => clipboard.writeText(p.srcURL) });
    }
    if (p.isEditable) {
      ayrac();
      m.push({ label: 'Kes', role: 'cut', enabled: p.editFlags.canCut });
      m.push({ label: 'Kopyala', role: 'copy', enabled: p.editFlags.canCopy });
      m.push({ label: 'Yapıştır', role: 'paste', enabled: p.editFlags.canPaste });
    } else if (p.selectionText && p.selectionText.trim()) {
      ayrac();
      m.push({ label: 'Yazıyı kopyala', role: 'copy' });
    }
    ayrac();
    m.push({ label: 'Tümünü seç', role: 'selectAll' });
    Menu.buildFromTemplate(m).popup({ window: win });
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.on('close', e => { if (!cikiliyor) { e.preventDefault(); win.hide(); } });
  win.on('closed', () => { win = null; });
}

app.on('second-instance', () => {
  if (!win) return;
  if (win.isMinimized()) win.restore();
  win.show(); win.focus();
});
app.whenReady().then(() => {
  dosyalariHazirla();
  pencere();
  tepsi();
  setInterval(() => tara(false), 1200);
  if (app.isPackaged) { setTimeout(guncellemeBak, 6000); setInterval(guncellemeBak, 3 * 3600 * 1000); }
});
app.on('before-quit', () => { cikiliyor = true; });
app.on('window-all-closed', () => { if (cikiliyor) app.quit(); });

/* ---------- Tepsi (saat yanındaki simge) ve Windows ile başlama ---------- */
function tepsiYazi() {
  const d = (app.getLocale() || 'en').slice(0, 2);
  const Y = {
    tr: { ac: 'Pano\'yu aç', bas: 'Windows ile başlasın', cik: 'Tamamen kapat', ipucu: 'Muratus Pano: hazırda bekliyor' },
    de: { ac: 'Pano öffnen', bas: 'Mit Windows starten', cik: 'Ganz beenden', ipucu: 'Muratus Pano: bereit' },
    en: { ac: 'Open Pano', bas: 'Start with Windows', cik: 'Quit completely', ipucu: 'Muratus Pano: ready' },
  };
  return Y[d] || Y.en;
}
function baslangicAcikMi() {
  if (!app.isPackaged) return baslangicDeneme;
  return app.getLoginItemSettings({ args: ['--gizli'] }).openAtLogin;
}
function baslangicAyarla(acik) {
  if (!app.isPackaged) { baslangicDeneme = acik; return; } // deneme sürümünde Windows'a kayıt yapma
  app.setLoginItemSettings({ openAtLogin: acik, args: ['--gizli'] });
}
function tepsiMenu() {
  const y = tepsiYazi();
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: y.ac, click: oneGetir },
    { type: 'separator' },
    { label: y.bas, type: 'checkbox', checked: baslangicAcikMi(), click: m => { baslangicAyarla(m.checked); tepsiMenu(); } },
    { type: 'separator' },
    { label: y.cik, click: () => { cikiliyor = true; app.quit(); } },
  ]));
}
function tepsi() {
  tray = new Tray(path.join(__dirname, 'app', 'icon.ico'));
  tray.setToolTip(tepsiYazi().ipucu);
  tray.on('click', oneGetir);
  tray.on('double-click', oneGetir);
  // İlk açılışta bir kez "Windows ile başlasın" açık olsun (sonra kullanıcı menüden kapatabilir)
  const isaret = path.join(app.getPath('userData'), 'baslangic-ayarlandi');
  if (!fs.existsSync(isaret)) { baslangicAyarla(true); try { fs.writeFileSync(isaret, '1'); } catch { } }
  tepsiMenu();
}

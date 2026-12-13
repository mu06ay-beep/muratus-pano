'use strict';
/* Muratus Pano - YouTube altyazısı: linkten videonun altyazısını çeker (yapay zekâ ya da anahtar gerekmez).
   Sonuç: { id, baslik, kanal, dil, otomatik, parcalar: [{ s: saniye, t: yazı }] } */
const https = require('https');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';
const CEREZ = 'CONSENT=YES+cb; SOCS=CAI';

function istek(url, { method = 'GET', govde = null, basliklar = {} } = {}, kalan = 4) {
  return new Promise((ok, hata) => {
    const u = new URL(url);
    const r = https.request({ hostname: u.hostname, path: u.pathname + u.search, method,
      headers: { 'User-Agent': UA, 'Accept-Language': 'tr,de;q=0.9,en;q=0.8', Cookie: CEREZ, ...basliklar } }, res => {
      if ([301, 302, 303, 307, 308].includes(res.statusCode) && res.headers.location && kalan > 0) {
        res.resume(); return ok(istek(new URL(res.headers.location, url).href, { method, govde, basliklar }, kalan - 1));
      }
      let d = ''; res.setEncoding('utf8');
      res.on('data', c => d += c);
      res.on('end', () => res.statusCode >= 400 ? hata(new Error('HTTP ' + res.statusCode)) : ok(d));
    });
    r.on('error', hata);
    r.setTimeout(20000, () => r.destroy(new Error('zaman aşımı')));
    if (govde) r.write(govde);
    r.end();
  });
}

function videoId(link) {
  const s = String(link || '').trim();
  const m = s.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([\w-]{11})/i);
  return m ? m[1] : null;
}

const coz = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'").replace(/&#(\d+);/g, (a, n) => String.fromCodePoint(+n)).replace(/<[^>]+>/g, '');

function xmlParcala(xml) {
  const out = [];
  let m;
  const re1 = /<text start="([\d.]+)"[^>]*>([\s\S]*?)<\/text>/g;           // eski biçim
  while ((m = re1.exec(xml))) { const t = coz(m[2]).replace(/\s+/g, ' ').trim(); if (t) out.push({ s: +m[1], t }); }
  if (out.length) return out;
  const re2 = /<p t="(\d+)"[^>]*>([\s\S]*?)<\/p>/g;                          // srv3 biçimi
  while ((m = re2.exec(xml))) { const t = coz(m[2]).replace(/\s+/g, ' ').trim(); if (t) out.push({ s: +m[1] / 1000, t }); }
  return out;
}

function izSec(izler) {
  const tr = izler.find(i => (i.languageCode || '').startsWith('tr') && i.kind !== 'asr') || izler.find(i => (i.languageCode || '').startsWith('tr'));
  if (tr) return tr;
  const oto = izler.find(i => i.kind === 'asr');           // otomatik altyazı = videonun kendi dili
  if (oto) { const k = oto.languageCode.slice(0, 2); return izler.find(i => i.kind !== 'asr' && (i.languageCode || '').startsWith(k)) || oto; }
  return izler[0];
}

async function altyazi(link) {
  const id = videoId(link);
  if (!id) throw new Error('YouTube linki tanınmadı');
  const sayfa = await istek('https://www.youtube.com/watch?v=' + id + '&hl=tr');
  const anahtar = (sayfa.match(/"INNERTUBE_API_KEY":"([^"]+)"/) || [])[1];
  let baslik = (sayfa.match(/<meta name="title" content="([^"]*)"/) || [])[1] || '';
  let kanal = (sayfa.match(/"ownerChannelName":"([^"]*)"/) || [])[1] || '';
  let izler = [];
  if (anahtar) {
    try {
      const j = JSON.parse(await istek('https://www.youtube.com/youtubei/v1/player?key=' + anahtar, {
        method: 'POST', basliklar: { 'Content-Type': 'application/json' },
        govde: JSON.stringify({ context: { client: { clientName: 'ANDROID', clientVersion: '20.10.38', hl: 'tr' } }, videoId: id }),
      }));
      izler = (((j.captions || {}).playerCaptionsTracklistRenderer || {}).captionTracks) || [];
      if (j.videoDetails) { baslik = j.videoDetails.title || baslik; kanal = j.videoDetails.author || kanal; }
    } catch (e) { }
  }
  if (!izler.length) {
    const m = sayfa.match(/"captionTracks":(\[.*?\])/);
    if (m) try { izler = JSON.parse(m[1]); } catch (e) { }
  }
  if (!izler.length) throw new Error('Bu videonun altyazısı yok');
  const iz = izSec(izler);
  const xml = await istek(iz.baseUrl.replace(/&fmt=[^&]*/, ''));
  const parcalar = xmlParcala(xml);
  if (!parcalar.length) throw new Error('Altyazı boş geldi');
  return { id, baslik: coz(baslik), kanal: coz(kanal), dil: iz.languageCode, otomatik: iz.kind === 'asr', parcalar };
}

module.exports = { altyazi, videoId };

if (require.main === module) {
  altyazi(process.argv[2]).then(r => {
    console.log(r.baslik, '|', r.kanal, '|', r.dil, r.otomatik ? '(otomatik)' : '', '|', r.parcalar.length, 'parça');
    console.log(r.parcalar.slice(0, 5).map(p => Math.round(p.s) + 's ' + p.t).join('\n'));
  }).catch(e => console.log('HATA:', e.message));
}

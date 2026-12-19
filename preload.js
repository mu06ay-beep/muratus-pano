'use strict';
const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('pano', {
  baslat: () => ipcRenderer.invoke('baslat'),
  ilkBak: () => ipcRenderer.invoke('ilk-bak'),
  onGelen: cb => ipcRenderer.on('gelen', (e, f) => cb(f)),
  onSilindi: cb => ipcRenderer.on('gelen-silindi', (e, ad) => cb(ad)),
  onGuncelleme: cb => ipcRenderer.on('guncelleme', (e, u) => cb(u)),
  onIlerleme: cb => ipcRenderer.on('guncelleme-ilerleme', (e, y) => cb(y)),
  sekmeKapat: ad => ipcRenderer.invoke('sekme-kapat', ad),
  notKaydet: n => ipcRenderer.invoke('not-kaydet', n),
  notDegistir: n => ipcRenderer.invoke('not-degistir', n),
  notSil: n => ipcRenderer.invoke('not-sil', n),
  gunSonu: (g, md) => ipcRenderer.invoke('gun-sonu', g, md),
  gonder: t => ipcRenderer.invoke('gonder', t),
  ekKaydet: file => {
    let p = '';
    try { p = webUtils.getPathForFile(file); } catch (e) { p = ''; }
    return ipcRenderer.invoke('ek-kaydet', p, file.name);
  },
  klasorAc: k => ipcRenderer.invoke('klasor-ac', k),
  onIsaret: cb => ipcRenderer.on('isaret', (e, is) => cb(is)),
  youtube: link => ipcRenderer.invoke('youtube', link),
  benimOku: () => ipcRenderer.invoke('benim-oku'),
  benimYaz: l => ipcRenderer.invoke('benim-yaz', l),
  yenile: () => ipcRenderer.invoke('yenile'),
  guncellemeKontrol: () => ipcRenderer.invoke('guncelleme-kontrol'),
  guncelle: () => ipcRenderer.invoke('guncelle'),
});

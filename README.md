# Muratus Pano

Muratus Fare'nin anlatım panosu: Muratus Fare bir şey anlatınca ortada yeni sekme açılır (şema, tablo, kod, Kopyala düğmeli), beğenilen anlatım sağdaki notlara kaydedilir.

- Kişisel notlar bu depoda **yoktur**; her bilgisayarda `Belgeler\Projeler\mu-ra OS` (yoksa `Belgeler\mu-ra OS`) içinde durur.
- Muratus Fare için kullanım: [docs/MURATUS-FARE-ICIN.md](docs/MURATUS-FARE-ICIN.md)

## Diller / Languages

Türkçe · English · Deutsch · Español · Français · Italiano · Português · Русский · 中文 · 日本語

İlk açılışta Windows dili otomatik seçilir (listede yoksa English); üstteki 🌐 menüsünden değiştirilebilir.
Çeviriler `app/i18n.js` içinde; düzeltme önerileri memnuniyetle karşılanır.

## Geliştirme

```
npm install
npm start
```

## Yeni sürüm

1. `package.json` içinde `version` artır (ör. 1.0.1)
2. `npm run dist`
3. `gh release create v1.0.1 dist/Muratus-Pano-Setup-1.0.1.exe`

Açık olan her Pano (laptop dahil) yeni sürümü görür ve üstte **Güncelle** düğmesi çıkar.

## Lisans

GPL-3.0 + atıf şartı (bkz. [LICENSE](LICENSE) ve [NOTICE](NOTICE)).
Kendi bilgisayarınızda serbestçe kullanabilirsiniz. Geliştirip dağıtan ya da satan herkes
kodunu GPL-3.0 ile açmak ve programında "Based on Muratus Pano by mu06ay-beep" yazısını göstermek zorundadır.

© 2026 mu06ay-beep

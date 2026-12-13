# Muratus Pano

Muratus Fare'nin anlatım panosu: Muratus Fare bir şey anlatınca ortada yeni sekme açılır (şema, tablo, kod, Kopyala düğmeli), beğenilen anlatım sağdaki notlara kaydedilir.

- Kişisel notlar bu depoda **yoktur**; her bilgisayarda `Belgeler\Projeler\mu-ra OS` (yoksa `Belgeler\mu-ra OS`) içinde durur.
- Muratus Fare için kullanım: [docs/MURATUS-FARE-ICIN.md](docs/MURATUS-FARE-ICIN.md)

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

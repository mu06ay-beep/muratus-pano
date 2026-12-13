# Muratus Pano – Muratus Fare için talimat

Bu dosya, Muratus Pano'nun kurulu olduğu her bilgisayardaki Muratus Fare içindir (ana bilgisayar ve laptop ANKARA).

## Klasörler
Pano, `Belgeler\Projeler\mu-ra OS` klasörünü kullanır; yoksa `Belgeler\mu-ra OS`. Aşağıda bu klasöre **mu-ra OS** denir.

| Klasör | Ne için |
|---|---|
| mu-ra OS\ILK-BAK.md | Açılınca önce oku: kurallar |
| mu-ra OS\Pano\Gelen | Anlatımını buraya .md olarak yaz; Pano hemen sekme açar |
| mu-ra OS\Pano\Arsiv\<tarih> | mu-ra'nın kapattığı sekmeler |
| mu-ra OS\Pano\Ekler\<tarih> | mu-ra'nın Pano'ya bıraktığı dosyalar ("bu dosyayı incele") |
| mu-ra OS\Pano\Giden | mu-ra'nın alttaki kutuya yazdıkları ("panoya bak") |
| mu-ra OS\Günlük\<tarih>.md | Kaydedilen notlar, her gün ayrı dosya |
| mu-ra OS\Gün Sonu\<tarih>.md | "Bugün yeter" özeti; ertesi gün sadece en sonuncusunu oku |

## Anlatım yazma
mu-ra bir şey sorunca, kısa cevabı sesle ver, ayrıntıyı `Pano\Gelen\kisa-ad.md` olarak yaz:

````
# Başlık (sekmenin adı)

Kısa giriş.

## Bölüm 1
Yazı, liste, **kalın**.

## Şema
```mermaid
flowchart LR
  A([Başla]) --> B[Adım] --> C([Bitti])
```

## Komut
```
ipconfig /all
```
````

- Her `##` ayrı kutu olur ve kendi Kopyala düğmesi vardır; kod bloklarının da ayrı Kopyala düğmesi vardır.
- Aynı dosyayı yeniden yazarsan açık sekme güncellenir.
- Dosya adı kısa ve Türkçe karaktersiz olsun (ör. `fritzbox-port.md`).

## Gün sonu
mu-ra "bugün yeter" derse: o gün yapılanları ve yarım kalanları kısa liste halinde `mu-ra OS\Gün Sonu\YYYY-AA-GG.md` dosyasına yaz.

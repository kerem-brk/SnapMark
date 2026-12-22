# SnapMark

[English](README.md) | **Türkçe**

Kod, diff, alıntı, tweet ve terminal çıktılarını sosyal medyada paylaşılabilir görsel kartlara çeviren tarayıcı uygulaması.

![SnapMark ekran görüntüsü](public/screenshot.png)

## Özellikler

- Beş kart modu: Kod, Diff, Alıntı, Tweet (X) ve Terminal.
- Kod modunda Prism.js ile 23 dilde sözdizimi renklendirme.
- Diff modunda satır bazlı fark, tek sütun ya da yan yana görünüm.
- Birden çok slayt, sürükle-bırak sıralama ve ZIP olarak indirme.
- Degrade, desen ve görsel arka planlar; 16:9, 1:1, 4:5 oranları.
- PNG ve SVG dışa aktarma, panoya kopyalama, WebM video ve PDF.
- Kart ayarlarını URL içinde taşıyan paylaşım linki.
- Türkçe ve İngilizce arayüz.

## Kurulum

```bash
npm install
npm run dev
```

Uygulama `http://localhost:3000` adresinde açılır. Paylaşım linklerinin alan adı için `.env.example` dosyasını `.env.local` olarak kopyalayıp `NEXT_PUBLIC_SITE_URL` değerini doldurabilirsin.

## Komutlar

| Komut | İş |
|---|---|
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Üretim derlemesi |
| `npm start` | Derlenmiş sürümü çalıştırır |
| `npm test` | Birim testleri |
| `npm run lint` | ESLint |

## Bilinen sınırlar

- Testler birim düzeyinde. Dışa aktarma akışları tarayıcıda otomatik test edilmiyor.
- Ana stüdyo sayfası tek büyük dosya, bölünmesi planlanıyor.

## Teknoloji

Next.js 15, React, TypeScript, Tailwind CSS, Prism.js, html-to-image.

## Destek

Bu uygulama ücretsiz ve açık kaynak. İşine yararsa [GitHub Sponsors](https://github.com/sponsors/kerem-brk) üzerinden destek olabilirsin.

## Lisans

MIT. Ayrıntı [LICENSE](LICENSE) dosyasında.

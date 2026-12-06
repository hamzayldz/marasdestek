# Maraş Destek web

Türkçe, SEO odaklı Next.js ön yüzü. Her hizmetin kendine ait, statik olarak üretilebilen bir sayfası bulunur.

## Geliştirme

```bash
npm install
npm run dev
```

Üretim derlemesi ve tip kontrolü:

```bash
npm run typecheck
npm run build
```

## Hizmet sayfaları

- `/hizmetler/temizlik-hizmetleri`
- `/hizmetler/hali-yikama`
- `/hizmetler/koltuk-temizleme`
- `/hizmetler/petek-temizleme`
- `/hizmetler/dogalgaz-tesisati`
- `/hizmetler/evde-hemsirelik`
- `/hizmetler/ozel-ders`
- `/hizmetler/tercumanlik`
- `/hizmetler/e-ticaret-danismanligi`
- `/hizmetler/yazilim-gelistirme`
- `/hizmetler/yapay-zeka-otomasyon`

Her hizmet sayfasında kendine özgü kapsam açıklamaları, fiyatı etkileyen başlıklar, hizmet adımları ve sık sorulan sorular bulunur. Bu içerikler, başlıklar ve anahtar kelimeler `lib/services.ts` içinden yönetilir. Sayfalar mobil uyumludur; metadata, canonical URL'ler, sitemap, robots ve yapılandırılmış veriler hazırdır.

Bu ilk sürüm yalnızca ön yüzdür; talep toplama, sağlayıcı yönetimi, iletişim bilgileri ve gerçek hizmet akışları için backend/işletme verileri ayrıca bağlanmalıdır.

## GitHub Pages

Site, GitHub Pages'te yayınlanmak üzere statik olarak dışa aktarılır. `main` dalına gönderilen her değişiklik `.github/workflows/deploy.yml` iş akışıyla otomatik dağıtılır. Proje deposunun varsayılan adresinde çalışması için derlemede `NEXT_PUBLIC_BASE_PATH=/marasdestek` kullanılır.

GitHub Pages yalnızca statik dosyaları sunar; Next.js sunucu özellikleri, API rotaları ve sunucu tarafı görsel optimizasyonu burada çalışmaz. `marasdestek.com` gibi özel alan adı bağlamak için GitHub Pages ayarlarına alan adını ekleyip DNS kayıtlarını domain sağlayıcısında yapılandırmak gerekir.

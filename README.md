# Uğur Mermer – web sitesi

[mermerugur.com.tr](https://mermerugur.com.tr) · 1969'dan beri mezar yapımı, mezar taşı ve mermer işleri (Karacaahmet, Üsküdar).

Site statiktir ve **6 dilde** yayınlanır: Türkçe (kök), İngilizce `/en/`, Arapça `/ar/`, Almanca `/de/`, Rusça `/ru/`, Çince `/zh/`.
Sayfalar `src/` klasöründeki içerikten küçük bir Node betiğiyle üretilir ve GitHub Pages'e otomatik yayınlanır.

---

## Klasör yapısı

| Yol | Ne işe yarar |
| --- | --- |
| `index.html`, `gallery.html`, `services.html`, `contact.html` | Türkçe ana sayfalar (**otomatik üretilir**) |
| `sss.html`, `mezar-fiyatlari.html`, `karacaahmet-mezar-yapimi.html` | Türkçe bilgi sayfaları: SSS, fiyat rehberi, Karacaahmet rehberi (**otomatik üretilir**) |
| `mezar-tasi-yapimi.html`, `komple-mezar-yapimi.html`, `mezar-onarimi.html`, `mezar-temizligi.html`, `lahit-yapimi.html`, `hayrat-cesme-yapimi.html` | Hizmet başına ayrı sayfalar (**otomatik üretilir**) |
| `en/`, `ar/`, `de/`, `ru/`, `zh/` | Diğer dillerdeki sayfalar: ana sayfa, galeri, hizmetler, iletişim, SSS (`faq.html`), fiyat ve Karacaahmet rehberleri ve 6 hizmet sayfası (**otomatik üretilir**) |
| `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`, `site.webmanifest` | **Otomatik üretilir** |
| `src/i18n/*.json` | Bütün metinler, her dil için ayrı dosya |
| `src/site.json` | Telefon, WhatsApp, adres, konum, çalışma saatleri, harita, dile göre sayfa adresleri (slug), hizmet fotoğrafları, **güncelleme tarihi** (`updated`) |
| `src/gallery.json` | Galeri sırası, kategoriler, ana sayfada öne çıkan işler |
| `src/images.json` | Görsel ölçüleri (`npm run images` yazar, elle düzenlemeyin) |
| `assets/css/site.css` | Tüm stiller |
| `assets/js/site.js` | Menü, dil seçici, galeri, fotoğraf görüntüleyici, WhatsApp formu, harita |
| `assets/img/` | Web için üretilmiş görseller (AVIF + WebP), logo, paylaşım görseli |
| `assets/fonts/` | Yazı tipleri: Commissioner ve Noto Naskh Arabic (SIL OFL lisansı) |
| `images/` | Orijinal fotoğraflar. Kaynak olarak ve eski bağlantılar bozulmasın diye yerinde duruyor |
| `tools/` | `build.mjs` sayfaları, `images.mjs` görselleri üretir |

> Kökteki ve dil klasörlerindeki `.html` dosyalarını elle düzenlemeyin. Her yayında `src/` klasöründen yeniden üretilirler.

---

## Sık yapılan işler

Bilgisayarınızda [Node.js](https://nodejs.org) (18 veya üstü) kurulu olmalı.

### Bir metni değiştirmek
1. `src/i18n/tr.json` dosyasında metni bulun ve değiştirin (gerekirse diğer dillerde de).
2. `npm run build`
3. Değişiklikleri GitHub'a gönderin (push). Yayın birkaç dakika içinde güncellenir.

> GitHub'ın web arayüzünden yalnızca `src/` içindeki bir JSON dosyasını düzenlemek de yeterlidir: yayın sırasında sayfalar otomatik olarak yeniden üretilir.

### SSS'ye soru eklemek
`src/i18n/tr.json` içinde `faqPage.groups` altındaki ilgili konuya bir satır ekleyin:
```json
{ "id": "kisa-ad", "q": "Soru cümlesi?", "a": "Cevap. İlk cümle soruyu doğrudan cevaplasın." }
```
Cevaplarda `**kalın**`, `[bağlantı](@sayfa)` (ör. `@prices`, `@svc-onarim`, `@faq#izin`) ve normal bağlantılar kullanılabilir.
Sorular sayfada görünür ve yapay zekâ / arama motorları için `FAQPage` olarak işaretlenir.
SSS bütün dillerde vardır: aynı soruyu `en`, `ar`, `de`, `ru` ve `zh` dosyalarına da **aynı `id` ile** ekleyin (dil değiştirince aynı soruya gidilmesi bu `id`lerle sağlanır).

### Bir hizmet sayfasını değiştirmek
Metinler her dilin dosyasında `servicePages` altında, sayfa adresi ve fotoğrafları `src/site.json` → `services` altındadır.
Sayfa adresleri dile göre verilir: `{ "tr": "mezar-tasi-yapimi.html", "de": "grabsteine.html", "*": "headstones.html" }` (`*` = listede adı geçmeyen diller).
Yayındaki bir adresi değiştirmeyin; eski bağlantılar ve arama motoru kayıtları kırılır.
Her bölüm `h` (başlık), `p` (paragraflar), `ul`/`ol` (liste), `table` ve `after` alanlarından oluşur.

### İçeriği güncelledikten sonra
`src/site.json` içindeki `"updated"` tarihini değiştirin. Bu tarih sayfalardaki “Son güncelleme” satırında, site haritasında ve yapılandırılmış veride kullanılır.

### Telefon, adres veya çalışma saatleri değişirse
`src/site.json` dosyasını güncelleyin. Adres ve saatlerin görünen metinleri her dil dosyasında (`address`, `hours`, `facts`) da yer alır.

### Galeriye yeni fotoğraf eklemek
1. Fotoğrafı `images/` klasörüne yeni bir numarayla koyun, örneğin `images/photo130.jpg`.
2. `src/gallery.json` içindeki `items` listesine bir satır ekleyin (listedeki sıra = galerideki sıra):
   ```json
   { "id": 130, "cat": "grave", "mat": "marble" }
   ```
   - `cat`: `grave` (mezar), `headstone` (mezar taşı), `renovation` (önce/sonra), `fountain` (çeşme)
   - `mat`: `marble` (mermer), `granite` (granit), `mixed` (ikisi birlikte)
3. Bir kez `npm install`, ardından `npm run images` ve `npm run build`.

Ana sayfada öne çıkan beş iş `src/gallery.json` içindeki `featured` listesiyle seçilir.
Ziyaretçiler WhatsApp'tan "model 41" gibi numaralarla soru sorabilir; numara fotoğraf dosyasının numarasıdır.

### Bilgisayarda önizleme
```bash
npm run build
python3 -m http.server 8080
```
Ardından tarayıcıda `http://localhost:8080` adresini açın. Dosyalara çift tıklayarak açmak yerine bu yolu kullanın.

### Yayınlama
`main` dalına yapılan her push, `.github/workflows/static.yml` ile sayfaları `src/` klasöründen yeniden üretir ve GitHub Pages'e yayınlar.
Yayına yalnızca site dosyaları gider; `src/`, `tools/`, `README.md` ve `package.json` yayınlanmaz.
Depo ayarlarında **Settings → Pages → Source: GitHub Actions** seçili olmalıdır.
`CNAME` ve `googleb79c9e8686ce4cd4.html` (Google Search Console doğrulaması) dosyalarını silmeyin.

---

## Sürüm 2'de neler değişti

- **Çok dilli SEO:** Her dil için ayrı, taranabilir sayfalar; `hreflang`, canonical, dil başına başlık/açıklama, `sitemap.xml`, `robots.txt`.
- **Yapılandırılmış veri:** İşletme (adres, konum, saatler, kuruluş yılı, hizmetler), sayfa türleri, sık sorulan sorular ve sayfa konumu.
- **Hız:** Görseller AVIF/WebP ve cihaza göre boyutlandırılmış (ana görsel 1,5 MB → 60 KB). Yazı tipleri sitede barındırılıyor, sayfa kayması yok.
- **Tasarım:** Mermer, granit ve yaldızdan alınan renkler. Optima geleneğinde (mezar taşı yazısından doğan) uçları genişleyen harfler. Görsellerde mezar taşı omuzlarını andıran form. Arapça için tam sağdan sola düzen.
- **Galeri:** Kategoriler (mezar, mezar taşı, yenileme, çeşme), tam ekran görüntüleyici (kaydırma ve klavye desteği), paylaşılabilir model bağlantısı (`gallery.html#m41`), "Bu modeli WhatsApp'tan sorun".
- **İletişim:** WhatsApp mesaj formu, "şu an açık/kapalı" bilgisi (İstanbul saatiyle), yol tarifi. Harita tıklanınca yüklenir; o ana kadar Google'a bağlantı kurulmaz.
- **Erişilebilirlik:** Klavye ile kullanım, ekran okuyucu etiketleri, yeterli renk kontrastı, hareket azaltma tercihine uyum.
- **Güvenlik:** İçerik Güvenlik Politikası (CSP). Çerez ya da izleme kodu yok.
- **Temizlik:** Eksik `photo120`, tekrarlanan 7 fotoğraf, kullanılmayan `index.updated.html`, `Styles.updated.css` ve kökteki fotoğraf kopyaları kaldırıldı.

---

## Sürüm 3: AEO / GEO ve metin düzeltmeleri (Aralık 2026)

- **Sade dil:** Süslü ve edebi ifadeler kaldırıldı. Ana başlık “1969'dan beri deneyim”. Metinler 6 dilde güncellendi.
- **Yeni sayfalar:** SSS (23 soru, konulara ayrılmış), 6 ayrı hizmet sayfası, mezar fiyatları rehberi, Karacaahmet'te mezar yapımı rehberi. İngilizce SSS (`en/faq.html`).
- **Cevap odaklı yazım:** Her sayfa ilk cümlede soruyu cevaplar; başlıklar soru cümlesi; tablo ve adım listeleri.
- **Yapılandırılmış veri:** `FAQPage`, hizmet başına `Service`, 3 seviyeli `BreadcrumbList`, işletme için `hasOfferCatalog`, `knowsAbout`, `slogan`, Karacaahmet Mezarlığı için `Cemetery`, sayfalarda `dateModified`.
- **Yapay zekâ botları:** `robots.txt` içinde ChatGPT, Claude, Perplexity, Google, Apple vb. botlara açık izin; işletme özeti için `llms.txt`.
- **Site haritası:** Yeni sayfalar, görsel kayıtları (`image:image`) ve içerik tarihine göre `lastmod`.
- **İç bağlantılar:** Ana sayfa ve hizmetler sayfasında SSS bölümü, hizmet sayfalarında “Diğer hizmetler”, alt bilgide hizmetler sütunu.
- **Yayın:** GitHub Actions artık sayfaları her yayında yeniden üretiyor; kaynak dosyalar yayına çıkmıyor. `.DS_Store` kaldırıldı, `.gitignore` eklendi.

---

## Sürüm 4: çok dilli tamamlama, SEO / AEO / GEO (Aralık 2026)

- **Ana sayfa üst alanı:** Yeni ana başlık “Mezar Yapımı, Bakımı, Onarımı ve Mermer İşlerinde Kaliteli ve Güvenilir Hizmet” (kalın, büyük, açıklamadan yaldız çizgiyle ayrılmış) ve iki paragraflık açıklama; 6 dile çevrildi. Karacaahmet işletmenin merkezi olarak anlatılıyor; “yalnızca Karacaahmet” algısı veren ifadeler kaldırıldı.
- **SSS bütün dillerde:** Arapça, Almanca, Rusça ve Çinceye 24 soruluk SSS eklendi; menüde, alt bilgide, ana sayfa ve hizmetler sayfasında görünüyor. Yeni soru: “Mezar bakımı neleri kapsar?”.
- **Hizmet ve rehber sayfaları bütün dillerde:** 6 hizmet sayfası, mezar fiyatları ve Karacaahmet rehberi İngilizce, Arapça, Almanca, Rusça ve Çince olarak üretiliyor (Almancada Almanca adresler, diğerlerinde İngilizce adresler). Dil değiştirince aynı sayfanın, aynı bölümün karşılığı açılıyor.
- **Tutarlı işletme bilgisi:** Hizmet tanımları bütün dillerde Türkçe metinle aynı içeriğe getirildi; her dilde `summary` (işletme özeti) ve `knowsAbout`.
- **Yapılandırılmış veri:** İşletme `LocalBusiness` + `Organization`, `logo` ve `contactPoint`; hizmet ve rehber sayfalarında sayfanın kendi fotoğrafı ana görsel. `llms.txt` içinde İngilizce özet.
- **Düzeltmeler:** Arapça metinde telefon numarası ve Latin harfli terimlerin yönü; tablet ve küçük dizüstü ekranlarda giriş metninin fotoğraf üzerinde okunurluğu; 404 sayfasına dil bağlantıları; kullanılmayan metin anahtarları ve stil kaldırıldı.
- **Yayın:** GitHub Actions artık sayfaları gerçekten `src/` klasöründen üretiyor ve yalnızca site dosyalarını yayınlıyor (önceki iş akışı depoyu olduğu gibi yayınlıyordu). `.gitignore` eklendi.

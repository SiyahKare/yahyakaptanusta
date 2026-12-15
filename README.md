# YahyaKaptanUsta

Usta bulma ve eşya taşıma sitesi; kendi talep formu ve CRM paneliyle.

> Bir [SiyahKare](https://siyahkare.com) ürünü · Durum: geliştiriliyor · [Site](https://yahyakaptanusta.siyahkare.com) · [Ürün sayfası](https://siyahkare.com/#/products/yahyakaptanusta)

Site (`public/index.html`), talep API'si (`/api/talep`) ve CRM paneli (`/admin`, kullanıcı adı `admin`).

## Vercel
1. `npx vercel` ile projeyi oluştur.
2. Vercel panelinde Storage bölümünden bir Postgres (ör. Neon) ekle; `DATABASE_URL` tanımlı olsun.
3. Settings > Environment Variables: `ADMIN_SIFRE` (ve istersen Telegram değişkenleri).
4. `npx vercel --prod`

Tablolar ilk istekte kendiliğinden oluşur.

## VPS
Node 20.9+ ve Postgres kur, `.env.example` dosyasını `.env.local` olarak doldur, sonra
`npm ci && npm run build && npm start` (port 3000). Önüne HTTPS için Nginx ya da Caddy koy;
panel şifresi HTTPS olmadan açık gider.

## Hizmet sayfaları
Metinler `lib/hizmetler.ts` içinde. Sayfalar: `/boya`, `/tesisat`, `/elektrik`, `/cilingir`, `/esya-tasima`.

`public/gorsel/` altındakiler temsili çizimdir. Gerçek iş fotoğraflarını (müşteri izniyle; yüz, plaka ve adres görünmeden)
`public/foto/<sayfa>/` klasörüne koy; sonraki yayında "Yaptığımız işlerden" galerisi açılır.

Yayında `SITE_URL` değişkenini alan adınla tanımla, sonra Search Console'a `/sitemap.xml` gönder.

## GitHub Pages (statik sürüm)

`python3 scripts/pages.py` komutu `out-pages/` klasörünü üretir; bu klasör `gh-pages` dalına gönderilir.
Statik sürümde CRM ve API yoktur, talep WhatsApp mesajı olarak hazırlanır. Usta anlaşmaları yapılınca betikte `ANLASMA_VAR = True` yap.

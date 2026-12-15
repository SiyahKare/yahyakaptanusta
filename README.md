# YahyaKaptanUsta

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

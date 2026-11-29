# Caraka Transport — Website 2027

Website korporat **Caraka Transport** (jasa sewa truk, transportasi barang, dan supply chain management —
Jakarta & Cikarang, Bekasi), dibangun ulang dari arsip situs lama `caraka.co.id`.

> Sumber setiap fakta dan daftar hal yang perlu dikonfirmasi: **[CONTENT-SOURCES.md](CONTENT-SOURCES.md)**.

## Teknologi

- **Next.js 16** (App Router, Turbopack, Cache Components) + **React 19** + **TypeScript**
- **Tailwind CSS v4**, font **Plus Jakarta Sans**, ikon **lucide-react**
- Semua halaman **dirender statis** (SSG) — cepat dan murah di-hosting
- Gambar: `next/image` (AVIF/WebP otomatis, lazy-load)

## Halaman

| URL | Isi |
| --- | --- |
| `/` | Beranda: hero, fakta singkat, layanan, keunggulan, armada, pelanggan, FAQ |
| `/tentang-kami` | Sejarah, arti nama *Catur Wira Pusaka*, tonggak sejarah, komitmen |
| `/layanan-kami` | Ringkasan 3 layanan + alur kerja sama |
| `/layanan-kami/jasa-sewa-truk` · `/transport` · `/supply-chain-management` | Detail layanan + FAQ |
| `/armada` | 7 tipe truk dikelompokkan per kelas |
| `/pelanggan` | Pelanggan utama |
| `/faq` | Semua pertanyaan umum |
| `/hubungi-kami` | 2 kantor (telepon klik-untuk-panggil, Google Maps) + formulir penawaran |

URL lama dialihkan permanen (308): `/jasa-sewa-truk` → `/layanan-kami/jasa-sewa-truk`,
`/management` → `/tentang-kami`, `/home` → `/`.

## SEO, AEO & GEO

- **Metadata lengkap** per halaman: title, description, canonical, Open Graph, Twitter card, `lang="id"`.
- **Structured data (JSON-LD)**: `Organization`, `LocalBusiness`, `WebSite`, `WebPage`/`AboutPage`/`ContactPage`,
  `Service`, `FAQPage`, `BreadcrumbList`, `ItemList`.
- **AEO (Answer Engine Optimization)**: blok jawaban ringkas & "Fakta singkat" di beranda, FAQ dengan
  jawaban faktual singkat di setiap halaman layanan, heading berbentuk pertanyaan.
- **GEO (Generative Engine Optimization)**: `/llms.txt` (ringkasan Markdown untuk LLM), `robots.txt`
  yang secara eksplisit mengizinkan crawler AI (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, dll.),
  fakta konsisten di semua halaman dari satu sumber data (`src/lib/site.ts`).
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, favicon & apple-touch-icon, OG image 1200×630.
- HTML semantik, skip link, fokus keyboard terlihat, kontras warna AA, menu & dropdown aksesibel
  (`aria-expanded`, tombol Escape), `prefers-reduced-motion`.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start   # produksi
npm run lint
```

### Konfigurasi

Salin `.env.example` → `.env.local` bila domain berbeda:

```
NEXT_PUBLIC_SITE_URL=https://caraka.co.id
```

### Hosting (Hostinger Cloud)

Situs di-deploy sebagai aplikasi Node.js (Next.js) di Hostinger Cloud dengan environment variable:

| Variabel | Domain sementara | Setelah caraka.co.id aktif |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://<subdomain>.hostingersite.com` | `https://caraka.co.id` |
| `SITE_NOINDEX` | `true` (tidak diindeks Google) | `false` atau hapus |

Kedua variabel dibaca saat **build**, jadi setelah mengubahnya jalankan build ulang (deploy ulang).

Catatan build: `npm run build` memakai **webpack** (`next build --webpack`) dan output **standalone**.
Turbopack gagal di build server Hostinger karena tidak dapat menjalankan proses Node terpisah untuk
PostCSS/Tailwind; webpack memproses CSS di dalam proses yang sama. `npm run dev` tetap memakai Turbopack.

## Mengubah konten

Hampir semua teks, kontak, armada, pelanggan, layanan, dan FAQ ada di **`src/lib/site.ts`**.
Ubah di sana, dan semua halaman + structured data + `llms.txt` ikut diperbarui.

## Gambar & logo

Foto ilustrasi dan simbol logo dibuat dengan model **OpenAI `gpt-image-2.6-sunburst`** via OpenRouter.

```bash
# 1) generate gambar mentah (PNG) ke folder sementara — butuh OPENROUTER_API_KEY
OPENROUTER_API_KEY=... node scripts/generate-images.mjs ./generated            # semua
OPENROUTER_API_KEY=... node scripts/generate-images.mjs ./generated armada     # satu gambar
# 2) optimasi ke WebP + buat ikon (favicon, icon.png, apple-icon.png, public/brand/caraka-mark.png)
node scripts/optimize-images.mjs ./generated
```

Prompt setiap gambar ada di `scripts/generate-images.mjs`. Gambar OG (`src/app/opengraph-image.jpg`)
dirender dari template `scripts/og/og.html` dengan browser headless (Chrome/Edge):

```bash
msedge --headless=new --allow-file-access-from-files --window-size=1200,630 \
  --screenshot=og.png file:///<path-repo>/scripts/og/og.html
```

**Catatan:** foto adalah ilustrasi AI, bukan foto armada asli — sebaiknya diganti foto asli bila tersedia.

## Formulir kontak

Situs bersifat statis tanpa server email. Formulir "Minta Penawaran" menyusun email lengkap lalu
membukanya di aplikasi email pengunjung (`mailto:`), dan hal ini dijelaskan di bawah tombol kirim.
Untuk pengiriman langsung dari server, sambungkan ke layanan email (mis. Resend) melalui Server Action.

## Struktur

```
src/
  app/            # rute (page.tsx), sitemap, robots, manifest, llms.txt, ikon, OG image
  components/     # Header, SiteNav, Footer, PageHero, ServiceDetail, FaqList, ContactForm, ...
  lib/site.ts     # SATU sumber data perusahaan
  lib/seo.ts      # helper metadata & JSON-LD
public/images/    # foto (WebP)
public/brand/     # simbol logo
scripts/          # generator & optimasi gambar, template OG
```

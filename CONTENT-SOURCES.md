# Sumber Konten & Hal yang Perlu Dikonfirmasi

Website ini dibangun ulang dari arsip situs resmi lama **caraka.co.id** (WordPress, tema Porto) di
Internet Archive. Semua fakta tentang perusahaan diambil dari arsip tersebut; tidak ada data yang ditebak.

## Snapshot yang dipakai

| Halaman lama | Snapshot | Status |
| --- | --- | --- |
| Beranda `/` | [20170420082341](https://web.archive.org/web/20170420082341/http://caraka.co.id/) | ✅ Konten lengkap |
| `/tentang-kami/` | [20170405053210](https://web.archive.org/web/20170405053210/http://caraka.co.id/tentang-kami/) | ✅ Konten lengkap |
| `/jasa-sewa-truk/` | [20170405053107](https://web.archive.org/web/20170405053107/http://caraka.co.id/jasa-sewa-truk/) | ⚠️ Halaman ada, tetapi isinya kosong (hanya header/footer) |
| `/management/`, `/layanan-kami/`, `/layanan-kami/transport/`, `/layanan-kami/supply-chain-management/`, `/pelanggan/`, `/hubungi-kami/` | — | ❌ Tidak pernah diarsipkan |

Snapshot beranda 2018–2024 dicek juga: isinya sama atau lebih sedikit (tidak ada informasi baru).

## Fakta yang diambil dari arsip

- Caraka Transport — anak perusahaan **CARAKA Group**, berkecimpung di bisnis transporter **sejak 1998**.
- Awalnya perusahaan pengangkutan barang yang fokus pada pengiriman barang perusahaan secara **direct fleet**;
  kini berkembang menjadi penyedia **solusi logistik menyeluruh**.
- Janji layanan: **ketepatan waktu kirim dengan standar keselamatan yang tinggi**.
- Tagline (Inggris): *"We are specialist in local transport with various type of truck"*.
- Klaim: *"Lebih dari 100 pelanggan domestik dan internasional"*.
- Arti nama: **CARAKA = Catur Wira Pusaka** (sejarah keluarga WIRA sejak 1800-an).
- Layanan (menu): Jasa Sewa Truk, Transport, Supply Chain Management.
- Armada ("Fasilitas"): Isuzu Giga, Isuzu ELF, Hino Super Ranger, Hino Dutro, Toyota Dyna, Mitsubishi Fuso,
  Mitsubishi Colt Diesel.
- Kantor Pusat: Jl. Cempaka Putih Tengah 22, Jakarta Pusat 10510 — Telp 021-89834860, Fax 021-89834861.
- Kantor Operasional: Jl. Tapir Raya Blok Q.1 No 2, Kota Jababeka, Cikarang, Bekasi, Jawa Barat 17550 —
  Telp 021-99173860.
- Email: caraka01@cbn.net.id
- 10 "Pelanggan Utama" (lihat `src/lib/site.ts`).

## ⚠️ Mohon dikonfirmasi oleh pihak Caraka sebelum live

1. **Nomor telepon, faks, email, dan alamat** berasal dari tahun 2017 — pastikan masih aktif.
   Semua data kontak ada di satu tempat: `src/lib/site.ts`.
2. **Daftar pelanggan** berasal dari 2017. Pastikan masih relevan dan perusahaan tersebut tidak keberatan
   namanya ditampilkan. Ejaan dirapikan untuk dua salah ketik yang jelas ("Manufacturig" → "Manufacturing",
   "Pasific" → "Pacific"); "Dynaplas Tbk" dan "United Steel Centre" dibiarkan sesuai arsip.
3. **Halaman Management** tidak pernah diarsipkan, sehingga tidak dibuat (URL lama `/management`
   dialihkan ke `/tentang-kami`). Jika ingin ditampilkan, siapkan nama, jabatan, dan foto manajemen.
4. **Detail layanan Transport & Supply Chain Management** tidak tersedia di arsip. Teks di website hanya
   menjabarkan fakta umum di atas; ruang lingkup layanan (gudang, asuransi, pelacakan GPS, cakupan wilayah,
   dsb.) sengaja **tidak** diklaim. Tambahkan bila memang tersedia.
5. **Pengelompokan kelas truk** (ringan / menengah–berat / berat) adalah klasifikasi umum model kendaraan,
   bukan dari arsip. Kapasitas angkut tidak dicantumkan.
6. **Nama badan hukum** (mis. "PT ...") tidak tercantum di arsip, sehingga website memakai "Caraka Transport".
7. **Domain**: `NEXT_PUBLIC_SITE_URL` default `https://caraka.co.id`. Ubah jika domain berbeda.
8. **Media sosial**: tautan Facebook/Twitter/LinkedIn di situs lama hanya `#` (kosong), jadi tidak dipasang.

## Gambar

Semua foto dan simbol logo adalah **ilustrasi yang dibuat AI** (OpenAI `gpt-image-2.6-sunburst` via
OpenRouter) — **bukan foto armada atau karyawan Caraka yang sebenarnya**. Truk sengaja tanpa logo/tulisan.
Disarankan menggantinya dengan foto asli armada & kantor bila tersedia. Foto slider dan gambar
"tentang-kami" dari situs lama tidak tersimpan di arsip (404). Logo lama (wordmark biru-koral) tersimpan,
dan warnanya (#005193 & #E0695D) dipakai sebagai warna brand.

/**
 * Satu sumber data untuk seluruh website Caraka Transport.
 *
 * SEMUA fakta di file ini berasal dari arsip situs resmi lama
 * (https://web.archive.org/web/20170420082341/http://caraka.co.id/ dan
 * halaman /tentang-kami/ snapshot 2017-04-05). Lihat CONTENT-SOURCES.md.
 * Jangan menambahkan klaim (angka armada, sertifikasi, cakupan wilayah, dsb.)
 * yang belum dikonfirmasi oleh pihak Caraka.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://caraka.co.id").replace(/\/$/, "");

/**
 * true selama situs berjalan di domain sementara (mis. *.hostingersite.com):
 * semua halaman diberi `noindex` (meta + header X-Robots-Tag) agar URL sementara
 * tidak terindeks dan menjadi konten duplikat saat pindah ke caraka.co.id.
 */
export const NOINDEX = process.env.SITE_NOINDEX === "true";

/** Tanggal pembaruan konten terakhir (dipakai sitemap & schema). */
export const CONTENT_UPDATED = "2026-11-29";

export const company = {
  name: "Caraka Transport",
  brand: "CARAKA",
  legalNameNote: "Anak perusahaan CARAKA Group",
  parent: "CARAKA Group",
  foundingYear: 1998,
  acronym: "Catur Wira Pusaka",
  tagline: "Spesialis transportasi lokal dengan beragam jenis truk",
  shortDescription:
    "Caraka Transport adalah perusahaan transportasi dan logistik berbasis di Jakarta dan Cikarang, Bekasi, yang melayani pengiriman barang perusahaan sejak 1998 dengan armada truk milik sendiri (direct fleet).",
  promise:
    "Ketepatan waktu kirim dengan standar keselamatan yang tinggi.",
  customersClaim: "Lebih dari 100 pelanggan domestik dan internasional",
  email: "caraka01@cbn.net.id",
  offices: [
    {
      id: "pusat",
      name: "Kantor Pusat",
      street: "Jl. Cempaka Putih Tengah 22",
      locality: "Jakarta Pusat",
      region: "DKI Jakarta",
      postalCode: "10510",
      phones: [{ label: "Telepon", display: "(021) 8983 4860", tel: "+622189834860" }],
      fax: { display: "(021) 8983 4861", tel: "+622189834861" },
      mapsQuery: "Jl. Cempaka Putih Tengah 22, Jakarta Pusat 10510",
    },
    {
      id: "operasional",
      name: "Kantor Operasional",
      street: "Jl. Tapir Raya Blok Q.1 No. 2, Kota Jababeka",
      locality: "Cikarang, Bekasi",
      region: "Jawa Barat",
      postalCode: "17550",
      phones: [{ label: "Telepon", display: "(021) 9917 3860", tel: "+622199173860" }],
      fax: null,
      mapsQuery: "Jl. Tapir Raya Blok Q.1 No 2, Kota Jababeka, Cikarang, Bekasi 17550",
    },
  ],
} as const;

export type Office = (typeof company.offices)[number];

export const primaryPhone = company.offices[1].phones[0];

export function mapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Jenis armada sesuai daftar "Fasilitas" di situs lama. */
export const fleet = [
  { name: "Isuzu ELF", maker: "Isuzu", className: "Truk ringan" },
  { name: "Hino Dutro", maker: "Hino", className: "Truk ringan" },
  { name: "Toyota Dyna", maker: "Toyota", className: "Truk ringan" },
  { name: "Mitsubishi Colt Diesel", maker: "Mitsubishi", className: "Truk ringan" },
  { name: "Hino Super Ranger", maker: "Hino", className: "Truk menengah–berat" },
  { name: "Mitsubishi Fuso", maker: "Mitsubishi", className: "Truk menengah–berat" },
  { name: "Isuzu Giga", maker: "Isuzu", className: "Truk berat" },
] as const;

/**
 * Daftar "Pelanggan Utama" di situs lama (snapshot 2017).
 * Ejaan dipertahankan sesuai arsip, kecuali dua salah ketik yang jelas:
 * "Manufacturig" -> "Manufacturing", "Pasific" -> "Pacific".
 */
export const clients = [
  { name: "PT Super Steel Karawang", short: "SSK" },
  { name: "PT United Steel Centre Indonesia", short: "USC" },
  { name: "PT Posco Marubeni Indonesia", short: "POSMI" },
  { name: "PT Smalto Chimica Asia", short: null },
  { name: "PT Ferro Ceramics Colour Indonesia", short: null },
  { name: "PT Fero Mas Dinamika", short: null },
  { name: "PT Asia Pacific Fibers Tbk", short: null },
  { name: "PT Cikarang Perkasa Manufacturing", short: null },
  { name: "PT Dynaplas Tbk", short: null },
  { name: "PT Surya Renggo Containers", short: null },
] as const;

export type ServiceSlug = "jasa-sewa-truk" | "transport" | "supply-chain-management";

export type Service = {
  slug: ServiceSlug;
  title: string;
  navTitle: string;
  summary: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  intro: string[];
  points: { title: string; text: string }[];
  suitableFor: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "jasa-sewa-truk",
    title: "Jasa Sewa Truk",
    navTitle: "Jasa Sewa Truk",
    summary:
      "Sewa truk untuk kebutuhan pengiriman perusahaan, dengan pilihan unit dari truk ringan hingga truk berat.",
    metaDescription:
      "Jasa sewa truk Caraka Transport di Jakarta & Cikarang, Bekasi: Isuzu ELF, Hino Dutro, Colt Diesel, Hino Ranger, Fuso hingga Isuzu Giga. Minta penawaran sekarang.",
    image: "/images/jasa-sewa-truk.webp",
    imageAlt: "Truk box putih melaju di jalan tol",
    intro: [
      "Jasa sewa truk Caraka Transport ditujukan bagi perusahaan yang membutuhkan armada pengiriman tanpa harus memiliki dan merawat kendaraan sendiri.",
      "Anda dapat memilih jenis truk sesuai volume dan karakter muatan — dari Isuzu ELF dan Hino Dutro untuk muatan ringan, hingga Hino Super Ranger, Mitsubishi Fuso, dan Isuzu Giga untuk muatan yang lebih besar.",
    ],
    points: [
      {
        title: "Pilihan unit beragam",
        text: "Tujuh tipe truk dari empat merek — Isuzu, Hino, Toyota, dan Mitsubishi — sehingga ukuran kendaraan bisa disesuaikan dengan muatan.",
      },
      {
        title: "Armada milik sendiri",
        text: "Caraka melayani pengiriman perusahaan secara direct fleet, sehingga koordinasi unit dan jadwal dilakukan langsung oleh tim kami.",
      },
      {
        title: "Tepat waktu & aman",
        text: "Komitmen utama kami adalah ketepatan waktu kirim dengan standar keselamatan yang tinggi.",
      },
    ],
    suitableFor: [
      "Pengiriman rutin dari pabrik ke gudang atau distributor",
      "Kebutuhan tambahan armada saat volume produksi meningkat",
      "Pengiriman proyek dengan jadwal tertentu",
    ],
    faqs: [
      {
        q: "Jenis truk apa saja yang bisa disewa di Caraka Transport?",
        a: "Pilihan unit meliputi Isuzu ELF, Hino Dutro, Toyota Dyna, Mitsubishi Colt Diesel, Hino Super Ranger, Mitsubishi Fuso, dan Isuzu Giga. Ketersediaan unit pada tanggal tertentu dikonfirmasi saat Anda meminta penawaran.",
      },
      {
        q: "Bagaimana cara mendapatkan harga sewa truk?",
        a: "Hubungi kantor operasional kami di Cikarang melalui telepon (021) 9917 3860 atau email caraka01@cbn.net.id dengan menyebutkan jenis muatan, perkiraan berat/volume, rute, dan jadwal. Tim kami akan menyiapkan penawaran sesuai kebutuhan.",
      },
    ],
  },
  {
    slug: "transport",
    title: "Transport",
    navTitle: "Transport",
    summary:
      "Layanan pengangkutan barang perusahaan secara direct fleet dengan fokus pada ketepatan waktu dan keselamatan.",
    metaDescription:
      "Layanan transportasi barang (trucking) Caraka Transport sejak 1998: pengiriman barang perusahaan dengan armada sendiri, tepat waktu, dan standar keselamatan tinggi.",
    image: "/images/transport.webp",
    imageAlt: "Iring-iringan truk kargo di jalan raya dekat kawasan industri",
    intro: [
      "Sejak didirikan pada 1998, Caraka berfokus pada jasa pengangkutan barang perusahaan secara direct fleet — barang Anda diangkut oleh armada yang kami operasikan sendiri.",
      "Dengan kantor operasional di Kota Jababeka, Cikarang, kami berada di tengah kawasan industri Bekasi sehingga dekat dengan lokasi muat banyak pelanggan manufaktur.",
    ],
    points: [
      {
        title: "Spesialis transportasi lokal",
        text: "Kami adalah spesialis transportasi lokal dengan berbagai jenis truk untuk muatan industri.",
      },
      {
        title: "Pengalaman sejak 1998",
        text: "Lebih dari dua dekade melayani pengiriman barang untuk perusahaan industri dan manufaktur.",
      },
      {
        title: "Keselamatan sebagai standar",
        text: "Ketepatan waktu kirim selalu dijalankan bersama standar keselamatan yang tinggi.",
      },
    ],
    suitableFor: [
      "Pengiriman bahan baku dan barang jadi antar-fasilitas",
      "Distribusi barang industri dari kawasan Cikarang dan sekitarnya",
      "Perusahaan yang membutuhkan mitra pengangkutan jangka panjang",
    ],
    faqs: [
      {
        q: "Apa yang dimaksud dengan layanan direct fleet?",
        a: "Direct fleet berarti pengiriman dilakukan dengan armada yang dioperasikan langsung oleh Caraka, bukan dialihkan ke pihak lain. Sejak awal berdiri, Caraka memfokuskan layanan pada pengiriman barang perusahaan dengan cara ini.",
      },
    ],
  },
  {
    slug: "supply-chain-management",
    title: "Supply Chain Management",
    navTitle: "Supply Chain Management",
    summary:
      "Solusi logistik menyeluruh yang dirancang bersama Anda, berbekal pengalaman Caraka di bidang transportasi sejak 1998.",
    metaDescription:
      "Supply chain management Caraka Transport: solusi logistik menyeluruh untuk perusahaan, dibangun dari pengalaman transportasi sejak 1998 di Jakarta & Cikarang.",
    image: "/images/supply-chain-management.webp",
    imageAlt: "Pengawas logistik memeriksa inventaris di gudang modern",
    intro: [
      "Berawal dari perusahaan pengangkutan barang, Caraka kini telah berkembang menjadi perusahaan yang dapat memberikan solusi di bidang logistik secara menyeluruh.",
      "Kami mempelajari alur barang Anda — dari titik muat hingga tujuan — lalu menyusun solusi pengiriman yang sesuai dengan kebutuhan operasional perusahaan.",
    ],
    points: [
      {
        title: "Solusi menyeluruh",
        text: "Pendekatan yang melihat rantai pasok secara utuh, bukan hanya satu kali pengiriman.",
      },
      {
        title: "Berbasis pengalaman",
        text: "Dibangun dari pengalaman dan keahlian Caraka sebagai transporter sejak 1998.",
      },
      {
        title: "Disesuaikan per pelanggan",
        text: "Ruang lingkup layanan dibahas dan disepakati bersama sesuai kebutuhan masing-masing perusahaan.",
      },
    ],
    suitableFor: [
      "Perusahaan yang ingin menyederhanakan pengelolaan pengiriman",
      "Kebutuhan logistik berulang dengan banyak titik muat atau tujuan",
      "Perencanaan pengiriman jangka panjang",
    ],
    faqs: [
      {
        q: "Apakah Caraka hanya menyediakan truk?",
        a: "Tidak. Selain transportasi dan sewa truk, Caraka telah berkembang untuk memberikan solusi logistik secara menyeluruh. Ruang lingkup layanan supply chain dibahas langsung bersama tim kami sesuai kebutuhan perusahaan Anda.",
      },
    ],
  },
];

export function getService(slug: ServiceSlug) {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service: ${slug}`);
  return s;
}

/** FAQ umum — setiap jawaban hanya memuat fakta dari arsip situs resmi. */
export const generalFaqs = [
  {
    q: "Apa itu Caraka Transport?",
    a: "Caraka Transport adalah perusahaan transportasi dan logistik, anak perusahaan CARAKA Group, yang berkecimpung dalam bisnis transporter sejak 1998. Kami melayani pengiriman barang perusahaan dengan armada truk sendiri dan menyediakan solusi logistik menyeluruh.",
  },
  {
    q: "Sejak kapan Caraka Transport beroperasi?",
    a: "Caraka telah berkecimpung dalam bisnis transporter sejak tahun 1998.",
  },
  {
    q: "Layanan apa saja yang disediakan Caraka Transport?",
    a: "Tiga layanan utama: Jasa Sewa Truk, Transport (pengangkutan barang perusahaan secara direct fleet), dan Supply Chain Management (solusi logistik menyeluruh).",
  },
  {
    q: "Jenis truk apa saja yang dimiliki Caraka Transport?",
    a: "Armada Caraka terdiri dari Isuzu Giga, Isuzu ELF, Hino Super Ranger, Hino Dutro, Toyota Dyna, Mitsubishi Fuso, dan Mitsubishi Colt Diesel.",
  },
  {
    q: "Di mana lokasi kantor Caraka Transport?",
    a: "Kantor pusat berada di Jl. Cempaka Putih Tengah 22, Jakarta Pusat 10510. Kantor operasional berada di Jl. Tapir Raya Blok Q.1 No. 2, Kota Jababeka, Cikarang, Bekasi, Jawa Barat 17550.",
  },
  {
    q: "Apa arti nama CARAKA?",
    a: "CARAKA adalah kependekan dari Catur Wira Pusaka. Nama ini dipilih pendiri sebagai penghormatan kepada leluhurnya, keluarga besar WIRA, yang telah mendirikan usaha sejak tahun 1800-an. Kata Pusaka melambangkan komitmen untuk meneruskan warisan keluarga tersebut melalui perusahaan yang memberi kontribusi bagi masyarakat luas.",
  },
  {
    q: "Bagaimana cara meminta penawaran harga?",
    a: "Hubungi kantor operasional di (021) 9917 3860, kantor pusat di (021) 8983 4860, atau kirim email ke caraka01@cbn.net.id. Sertakan jenis muatan, perkiraan berat/volume, rute, dan jadwal pengiriman agar penawaran dapat disiapkan dengan tepat.",
  },
] as const;

/** Menu utama. "Beranda" hanya ditampilkan di menu seluler (logo = tautan beranda). */
export const nav = [
  { href: "/tentang-kami", label: "Tentang Kami" },
  {
    href: "/layanan-kami",
    label: "Layanan",
    children: services.map((s) => ({
      href: `/layanan-kami/${s.slug}`,
      label: s.navTitle,
      description: s.summary,
    })),
  },
  { href: "/armada", label: "Armada" },
  { href: "/pelanggan", label: "Pelanggan" },
  { href: "/faq", label: "FAQ" },
  { href: "/hubungi-kami", label: "Hubungi Kami" },
] as const;

export const COPYRIGHT_YEAR = 2026;

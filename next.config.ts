import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  /** Server mandiri (standalone) — format yang dideteksi & dijalankan Hostinger Node.js. */
  output: "standalone",
  experimental: {
    // Batasi worker build agar tidak melebihi batas proses akun hosting bersama.
    cpus: 4,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  /** Pertahankan URL situs lama (caraka.co.id, WordPress) agar tautan lama tetap berfungsi. */
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/jasa-sewa-truk", destination: "/layanan-kami/jasa-sewa-truk", permanent: true },
      { source: "/management", destination: "/tentang-kami", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Domain sementara: cegah pengindeksan (lihat SITE_NOINDEX di .env.example)
          ...(process.env.SITE_NOINDEX === "true" ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
        ],
      },
    ];
  },
};

export default nextConfig;

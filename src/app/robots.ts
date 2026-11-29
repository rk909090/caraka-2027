import type { MetadataRoute } from "next";
import { NOINDEX, SITE_URL } from "@/lib/site";

/**
 * Mengizinkan mesin pencari dan crawler AI (untuk visibilitas di jawaban AI / GEO).
 * Hapus user-agent tertentu dari daftar `allow` bila perusahaan tidak ingin
 * kontennya dipakai oleh layanan AI tersebut.
 *
 * Saat SITE_NOINDEX=true (domain sementara) crawling tetap diizinkan supaya
 * crawler dapat membaca tag/header `noindex`; sitemap tidak diumumkan.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    ...(NOINDEX ? {} : { sitemap: `${SITE_URL}/sitemap.xml` }),
  };
}

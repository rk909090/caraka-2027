import type { MetadataRoute } from "next";
import { CONTENT_UPDATED, services } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/layanan-kami", priority: 0.9 },
    ...services.map((s) => ({ path: `/layanan-kami/${s.slug}`, priority: 0.9 })),
    { path: "/armada", priority: 0.8 },
    { path: "/tentang-kami", priority: 0.7 },
    { path: "/pelanggan", priority: 0.6 },
    { path: "/faq", priority: 0.6 },
    { path: "/hubungi-kami", priority: 0.8 },
  ];
  return pages.map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: p.priority,
  }));
}

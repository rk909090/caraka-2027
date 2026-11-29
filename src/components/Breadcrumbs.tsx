import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export type Crumb = { name: string; path: string };

/** Breadcrumb visual + BreadcrumbList JSON-LD. Item terakhir = halaman aktif. */
export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const all = [{ name: "Beranda", path: "/" }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${light ? "text-brand-100" : "text-muted"}`}>
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.path} className="inline-flex items-center gap-1.5">
                {i > 0 && <ChevronRight aria-hidden className="size-3.5 opacity-70" />}
                {last ? (
                  <span aria-current="page" className={`font-semibold ${light ? "text-white" : "text-ink"}`}>
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className={`underline-offset-4 hover:underline ${light ? "hover:text-white" : "hover:text-brand-600"}`}>
                    {c.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}

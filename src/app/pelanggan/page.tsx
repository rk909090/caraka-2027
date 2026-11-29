import type { Metadata } from "next";
import { Building2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { clients, company } from "@/lib/site";
import { pageMetadata, webPageSchema } from "@/lib/seo";

const TITLE = "Pelanggan";
const DESCRIPTION =
  "Caraka Transport melayani lebih dari 100 pelanggan domestik dan internasional, termasuk perusahaan dari sektor industri dan manufaktur.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/pelanggan",
});

export default function ClientsPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/pelanggan", name: TITLE, description: DESCRIPTION })} />
      <PageHero
        eyebrow="Pelanggan"
        title="Dipercaya perusahaan industri"
        lead={<p>{company.customersClaim}.</p>}
        crumbs={[{ name: "Pelanggan", path: "/pelanggan" }]}
        image="/images/transport.webp"
        imageAlt="Iring-iringan truk kargo melintas di dekat kawasan industri"
      />

      <Section aria-labelledby="pelanggan-utama">
        <SectionHeading
          id="pelanggan-utama"
          eyebrow="Pelanggan utama"
          title="Sebagian perusahaan yang kami layani"
          lead="Caraka melayani perusahaan dari berbagai sektor industri dan manufaktur, di antaranya:"
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((c) => (
            <li
              key={c.name}
              className="flex items-start gap-4 rounded-[var(--radius-card)] border border-slate-200 bg-white p-5 shadow-[var(--shadow-card)]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Building2 aria-hidden className="size-5" />
              </span>
              <span>
                <span className="block font-bold leading-snug text-ink">{c.name}</span>
                {c.short && <span className="mt-0.5 block text-sm text-muted">({c.short})</span>}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          Nama perusahaan disebutkan sebagai referensi pelanggan dan merupakan milik masing-masing pemiliknya.
        </p>
      </Section>

      <CtaBand title="Bergabung bersama pelanggan kami" />
    </>
  );
}

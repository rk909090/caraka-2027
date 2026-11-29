import Image from "next/image";
import type { Metadata } from "next";
import { Info, Truck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { fleet } from "@/lib/site";
import { pageMetadata, webPageSchema } from "@/lib/seo";

const TITLE = "Armada Truk";
const DESCRIPTION =
  "Armada Caraka Transport: Isuzu Giga, Isuzu ELF, Hino Super Ranger, Hino Dutro, Toyota Dyna, Mitsubishi Fuso, dan Mitsubishi Colt Diesel — dari truk ringan hingga truk berat.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/armada",
});

const groups = [
  {
    id: "ringan",
    name: "Truk ringan",
    text: "Lincah untuk pengiriman muatan ringan hingga sedang dan rute dengan akses jalan terbatas.",
  },
  {
    id: "menengah-berat",
    name: "Truk menengah–berat",
    text: "Kapasitas lebih besar untuk muatan industri dan pengiriman dalam volume.",
  },
  {
    id: "berat",
    name: "Truk berat",
    text: "Untuk muatan besar dan berat yang membutuhkan unit berkapasitas tinggi.",
  },
] as const;

export default function FleetPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/armada", name: TITLE, description: DESCRIPTION }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Jenis armada truk Caraka Transport",
            itemListElement: fleet.map((f, i) => ({ "@type": "ListItem", position: i + 1, name: f.name })),
          },
        ]}
      />
      <PageHero
        eyebrow="Fasilitas"
        title="Armada truk Caraka"
        lead={<p>Tujuh tipe truk dari Isuzu, Hino, Toyota, dan Mitsubishi untuk berbagai ukuran muatan.</p>}
        crumbs={[{ name: "Armada", path: "/armada" }]}
        image="/images/armada.webp"
        imageAlt="Deretan truk box putih dari ukuran ringan hingga berat"
      />

      <Section aria-label="Jenis armada">
        <div className="space-y-12">
          {groups.map((g) => {
            const items = fleet.filter((f) => f.className === g.name);
            return (
              <section key={g.name} aria-labelledby={`grup-${g.id}`} className="grid gap-6 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <h2 id={`grup-${g.id}`} className="text-2xl font-extrabold tracking-tight text-ink">
                    {g.name}
                  </h2>
                  <p className="mt-2 leading-relaxed text-muted">{g.text}</p>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                  {items.map((f) => (
                    <li
                      key={f.name}
                      className="flex items-center gap-4 rounded-[var(--radius-card)] border border-slate-200 bg-white p-5 shadow-[var(--shadow-card)]"
                    >
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                        <Truck aria-hidden className="size-6" />
                      </span>
                      <span>
                        <span className="block text-lg font-bold text-ink">{f.name}</span>
                        <span className="block text-sm text-muted">Merek {f.maker}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <div className="mt-14 flex gap-4 rounded-[var(--radius-card)] border border-brand-100 bg-brand-50 p-6">
          <Info aria-hidden className="mt-0.5 size-6 shrink-0 text-brand-600" />
          <p className="leading-relaxed text-ink">
            Spesifikasi, kapasitas angkut, dan ketersediaan unit dikonfirmasi oleh tim kami saat Anda meminta
            penawaran, agar jenis truk benar-benar sesuai dengan muatan dan rute Anda.
          </p>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="memilih-truk">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="memilih-truk"
              eyebrow="Panduan"
              title="Bingung memilih jenis truk?"
              lead="Sampaikan saja informasi berikut kepada tim kami, dan kami bantu merekomendasikan unit yang tepat:"
            />
            <ul className="mt-6 space-y-3 text-lg text-ink">
              {["Jenis muatan dan cara pengemasannya", "Perkiraan berat dan volume", "Alamat muat dan tujuan", "Tanggal dan frekuensi pengiriman"].map(
                (x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-accent-500" />
                    {x}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src="/images/jasa-sewa-truk.webp"
              alt="Truk box putih melaju di jalan tol"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      <CtaBand title="Butuh rekomendasi unit?" lead="Tim kami siap membantu memilih jenis truk yang sesuai dengan muatan, rute, dan jadwal Anda." />
    </>
  );
}

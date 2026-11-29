import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { services } from "@/lib/site";
import { pageMetadata, serviceSchema, webPageSchema } from "@/lib/seo";

const TITLE = "Layanan Kami";
const DESCRIPTION =
  "Layanan Caraka Transport: jasa sewa truk, transportasi barang perusahaan (direct fleet), dan supply chain management untuk industri di Jakarta dan Cikarang, Bekasi.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/layanan-kami",
});

const steps = [
  { title: "Hubungi kami", text: "Telepon, email, atau isi formulir permintaan penawaran." },
  { title: "Diskusikan kebutuhan", text: "Sampaikan jenis muatan, perkiraan berat/volume, rute, dan jadwal." },
  { title: "Terima penawaran", text: "Tim kami menyiapkan usulan unit dan penawaran sesuai kebutuhan." },
  { title: "Pengiriman berjalan", text: "Barang diangkut oleh armada Caraka sesuai jadwal yang disepakati." },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/layanan-kami", name: TITLE, description: DESCRIPTION, type: "CollectionPage" }),
          ...services.map(serviceSchema),
        ]}
      />
      <PageHero
        eyebrow="Layanan"
        title="Layanan transportasi & logistik"
        lead={<p>Tiga layanan utama untuk mendukung kelancaran pengiriman barang perusahaan Anda.</p>}
        crumbs={[{ name: "Layanan Kami", path: "/layanan-kami" }]}
        image="/images/transport.webp"
        imageAlt="Iring-iringan truk kargo di jalan raya dekat kawasan industri"
      />

      <Section aria-label="Daftar layanan">
        <ul className="space-y-8">
          {services.map((s, i) => (
            <li
              key={s.slug}
              className="grid overflow-hidden rounded-[var(--radius-card)] border border-slate-200 bg-white shadow-[var(--shadow-card)] lg:grid-cols-2"
            >
              <div className={`relative min-h-64 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="eyebrow">Layanan {String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{s.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{s.summary}</p>
                <ul className="mt-6 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p.title} className="flex gap-3">
                      <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                      <span className="font-medium text-ink">{p.title}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/layanan-kami/${s.slug}`}
                  className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-bold text-white transition hover:bg-brand-700"
                >
                  Pelajari {s.title} <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="muted" aria-labelledby="cara-kerja">
        <SectionHeading
          id="cara-kerja"
          eyebrow="Cara bekerja sama"
          title="Empat langkah memulai pengiriman"
          align="center"
        />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((st, i) => (
            <li key={st.title} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <span aria-hidden className="text-4xl font-extrabold text-accent-500">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-lg font-bold text-ink">{st.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{st.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import { ExternalLink, Mail, MapPin, Phone, Printer } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { company, mapsUrl } from "@/lib/site";
import { localBusinessSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const TITLE = "Hubungi Kami";
const DESCRIPTION =
  "Kontak Caraka Transport: kantor pusat Jl. Cempaka Putih Tengah 22, Jakarta Pusat (021) 8983 4860 dan kantor operasional Kota Jababeka, Cikarang (021) 9917 3860. Email caraka01@cbn.net.id.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/hubungi-kami",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/hubungi-kami", name: TITLE, description: DESCRIPTION, type: "ContactPage" }),
          localBusinessSchema(),
        ]}
      />
      <PageHero
        eyebrow="Kontak"
        title="Hubungi Caraka Transport"
        lead={<p>Minta penawaran, tanyakan ketersediaan unit, atau diskusikan kebutuhan logistik perusahaan Anda.</p>}
        crumbs={[{ name: "Hubungi Kami", path: "/hubungi-kami" }]}
        image="/images/hero.webp"
        imageAlt="Truk box putih di dok muat gudang kawasan industri"
      />

      <Section aria-labelledby="kantor">
        <SectionHeading id="kantor" eyebrow="Kantor kami" title="Dua lokasi untuk melayani Anda" />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {company.offices.map((o) => (
            <article
              key={o.id}
              className="flex flex-col rounded-[var(--radius-card)] border border-slate-200 bg-white p-7 shadow-[var(--shadow-card)]"
              aria-labelledby={`kantor-${o.id}`}
            >
              <h3 id={`kantor-${o.id}`} className="text-xl font-bold text-ink">
                {o.name}
              </h3>
              <address className="mt-5 flex-1 space-y-4 not-italic">
                <p className="flex gap-3">
                  <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                  <span className="leading-relaxed text-ink">
                    {o.street}
                    <br />
                    {o.locality}, {o.region} {o.postalCode}
                  </span>
                </p>
                {o.phones.map((p) => (
                  <p key={p.tel} className="flex gap-3">
                    <Phone aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    <a href={`tel:${p.tel}`} className="font-semibold text-brand-700 hover:underline">
                      {p.label}: {p.display}
                    </a>
                  </p>
                ))}
                {o.fax && (
                  <p className="flex gap-3 text-ink">
                    <Printer aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    Faks: {o.fax.display}
                  </p>
                )}
                <p className="flex gap-3">
                  <Mail aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                  <a href={`mailto:${company.email}`} className="font-semibold text-brand-700 hover:underline">
                    {company.email}
                  </a>
                </p>
              </address>
              <a
                href={mapsUrl(o.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 font-semibold text-ink transition hover:border-brand-600 hover:text-brand-600"
              >
                Buka di Google Maps <ExternalLink aria-hidden className="size-4" />
                <span className="sr-only">(tab baru)</span>
              </a>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="muted" id="formulir" aria-labelledby="judul-formulir">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              id="judul-formulir"
              eyebrow="Permintaan penawaran"
              title="Ceritakan kebutuhan pengiriman Anda"
              lead="Semakin lengkap informasi yang Anda berikan, semakin cepat tim kami dapat menyiapkan penawaran yang tepat."
            />
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)] sm:p-9 lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}

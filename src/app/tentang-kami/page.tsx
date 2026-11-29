import Image from "next/image";
import type { Metadata } from "next";
import { Clock3, Handshake, ShieldCheck, Sprout } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading, ButtonLink } from "@/components/ui";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { company } from "@/lib/site";
import { pageMetadata, webPageSchema } from "@/lib/seo";

const TITLE = "Tentang Kami";
const DESCRIPTION =
  "Profil Caraka Transport: anak perusahaan CARAKA Group yang berkecimpung di bisnis transporter sejak 1998. Sejarah, arti nama Catur Wira Pusaka, dan komitmen kami.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/tentang-kami",
});

const milestones = [
  {
    when: "1800-an",
    title: "Warisan keluarga WIRA",
    text: "Keluarga besar WIRA — kakek buyut pendiri — telah mendirikan usaha sejak masa penjajahan Belanda di Indonesia.",
  },
  {
    when: "1998",
    title: "CARAKA berdiri",
    text: "Didirikan sebagai perusahaan pengangkutan barang yang fokus pada pengiriman barang perusahaan secara direct fleet.",
  },
  {
    when: "Kini",
    title: "Solusi logistik menyeluruh",
    text: "Berbekal pengalaman dan keahlian, Caraka berkembang menjadi perusahaan yang memberikan solusi logistik secara menyeluruh.",
  },
];

const values = [
  { icon: Clock3, title: "Tepat waktu", text: "Ketepatan waktu kirim adalah inti layanan kami kepada pelanggan." },
  { icon: ShieldCheck, title: "Keselamatan", text: "Setiap pengiriman dijalankan dengan standar keselamatan yang tinggi." },
  { icon: Handshake, title: "Amanah", text: "Meneruskan warisan keluarga dengan menjaga kepercayaan pelanggan." },
  { icon: Sprout, title: "Berkontribusi", text: "Hadir sebagai perusahaan yang memberi kontribusi bagi masyarakat luas." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/tentang-kami", name: TITLE, description: DESCRIPTION, type: "AboutPage" })} />
      <PageHero
        eyebrow="Profil perusahaan"
        title="Tentang Caraka Transport"
        lead={
          <p>
            Anak perusahaan {company.parent} yang telah berkecimpung dalam bisnis transporter sejak{" "}
            {company.foundingYear}.
          </p>
        }
        crumbs={[{ name: "Tentang Kami", path: "/tentang-kami" }]}
        image="/images/tentang-kami.webp"
        imageAlt="Tim logistik berompi keselamatan memuat kardus ke dalam truk box"
      />

      <Section aria-labelledby="cerita">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="cerita" eyebrow="Cerita kami" title="Dari pengangkutan barang menuju solusi logistik" />
            <div className="prose-body mt-6">
              <p>
                <strong>CARAKA Transport</strong> merupakan anak perusahaan dari {company.parent} yang telah
                berkecimpung dalam bisnis transporter sejak tahun {company.foundingYear}.
              </p>
              <p>
                Pada awalnya CARAKA didirikan sebagai perusahaan pengangkutan barang yang memfokuskan layanan pada jasa
                pengiriman barang perusahaan secara <em>direct fleet</em>.
              </p>
              <p>
                Kini, dengan bekal pengalaman dan keahlian yang dimiliki, CARAKA telah berkembang menjadi perusahaan
                yang dapat memberikan solusi dalam bidang logistik secara menyeluruh.
              </p>
              <p>
                Dalam memberikan pelayanan kepada pelanggannya, CARAKA menawarkan{" "}
                <strong>ketepatan waktu kirim dengan standar keselamatan yang tinggi</strong>.
              </p>
            </div>
          </div>
          <div className="relative min-h-80 overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src="/images/tentang-kami.webp"
              alt="Petugas logistik memeriksa daftar muatan sementara rekan memuat barang ke truk"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* Arti nama */}
      <Section tone="dark" aria-labelledby="arti-nama">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading id="arti-nama" light eyebrow="Arti nama" title="CARAKA = Catur Wira Pusaka" />
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-brand-100 lg:col-span-7">
            <p>
              Nama CARAKA merupakan kependekan dari <strong className="text-white">Catur Wira Pusaka</strong>. Nama ini
              dipilih oleh pendiri perusahaan sebagai penghormatan kepada leluhurnya yang telah memberi inspirasi
              menjadi pengusaha.
            </p>
            <p>
              Keluarga besar WIRA (kakek buyut pendiri) telah mendirikan perusahaan sejak tahun 1800-an, saat penjajahan
              Belanda masih berlangsung di Indonesia.
            </p>
            <p>
              Kata <strong className="text-white">Pusaka</strong> disematkan sebagai komitmen pendiri untuk menerima
              warisan keluarga WIRA dan melanjutkan perjuangannya dengan mendirikan perusahaan baru, yang dapat memberi
              kontribusi bagi masyarakat luas.
            </p>
          </div>
        </div>
      </Section>

      {/* Perjalanan */}
      <Section aria-labelledby="perjalanan">
        <SectionHeading id="perjalanan" eyebrow="Perjalanan" title="Tonggak sejarah" align="center" />
        <ol className="relative mx-auto mt-14 grid max-w-5xl gap-8 md:grid-cols-3">
          {milestones.map((m, i) => (
            <li key={m.when} className="relative rounded-[var(--radius-card)] border border-slate-200 p-6 pt-8">
              <span className="absolute -top-4 left-6 rounded-full bg-brand-600 px-4 py-1.5 text-sm font-bold text-white">
                {m.when}
              </span>
              <span className="sr-only">Tahap {i + 1}: </span>
              <h3 className="text-lg font-bold text-ink">{m.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{m.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Nilai */}
      <Section tone="muted" aria-labelledby="nilai">
        <SectionHeading
          id="nilai"
          eyebrow="Komitmen"
          title="Yang kami pegang dalam setiap pengiriman"
          align="center"
        />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-card)]">
              <span className="grid size-12 place-items-center rounded-xl bg-accent-50 text-accent-600">
                <v.icon aria-hidden className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink">{v.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <ButtonLink href="/layanan-kami" variant="secondary" arrow>
            Lihat layanan kami
          </ButtonLink>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

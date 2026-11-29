import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Building2, CalendarCheck, Clock3, ShieldCheck, Truck, Users } from "lucide-react";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { clients, company, fleet, generalFaqs, services } from "@/lib/site";
import { faqSchema, localBusinessSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const TITLE = "Caraka Transport — Jasa Sewa Truk & Logistik di Jakarta dan Cikarang, Bekasi";
const DESCRIPTION =
  "Caraka Transport: jasa sewa truk, transportasi barang perusahaan, dan supply chain management sejak 1998. Armada Isuzu, Hino, Toyota & Mitsubishi. Kantor di Jakarta Pusat dan Kota Jababeka, Cikarang.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/",
  absoluteTitle: true,
});

const homeFaqs = generalFaqs.slice(0, 5);

const facts = [
  { value: String(company.foundingYear), label: "Berkecimpung di bisnis transporter sejak" },
  { value: "100+", label: "Pelanggan domestik dan internasional" },
  { value: String(fleet.length), label: "Tipe truk, dari ringan hingga berat" },
  { value: "2", label: "Kantor: Jakarta Pusat & Cikarang" },
];

const reasons = [
  {
    icon: Clock3,
    title: "Ketepatan waktu kirim",
    text: "Jadwal pengiriman adalah komitmen. Kami merencanakan setiap perjalanan agar barang tiba sesuai waktu yang disepakati.",
  },
  {
    icon: ShieldCheck,
    title: "Standar keselamatan tinggi",
    text: "Ketepatan waktu tidak boleh mengorbankan keselamatan — bagi pengemudi, muatan, dan pengguna jalan lain.",
  },
  {
    icon: Truck,
    title: "Armada milik sendiri",
    text: "Sejak awal, Caraka melayani pengiriman barang perusahaan secara direct fleet dengan armada yang kami operasikan sendiri.",
  },
  {
    icon: Building2,
    title: "Dekat kawasan industri",
    text: "Kantor operasional kami berada di Kota Jababeka, Cikarang — dekat dengan pabrik dan gudang di kawasan industri Bekasi.",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path: "/", name: TITLE, description: DESCRIPTION }),
          localBusinessSchema(),
          faqSchema(homeFaqs),
        ]}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-brand-950">
        <Image
          src="/images/hero.webp"
          alt="Deretan truk box putih di dok muat gudang kawasan industri pada pagi hari"
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[70%_center]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/10 lg:via-brand-950/70"
        />
        <div className="container-page pb-16 pt-20 sm:pb-20 sm:pt-28 lg:pb-28 lg:pt-36">
          <div className="max-w-2xl">
            <p className="eyebrow eyebrow-light">Caraka Transport · Sejak {company.foundingYear}</p>
            <h1 className="mt-4 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Jasa sewa truk &amp; transportasi barang untuk perusahaan
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-brand-100 sm:text-xl">
              Spesialis transportasi lokal dengan beragam jenis truk. Kami menawarkan{" "}
              <strong className="font-semibold text-white">ketepatan waktu kirim</strong> dengan{" "}
              <strong className="font-semibold text-white">standar keselamatan yang tinggi</strong>.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/hubungi-kami#formulir" arrow>
                Minta Penawaran
              </ButtonLink>
              <ButtonLink href="/layanan-kami" variant="ghost-light">
                Lihat Layanan
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 bg-brand-950/70 backdrop-blur">
          <dl className="container-page grid grid-cols-2 gap-x-6 gap-y-6 py-7 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse gap-1">
                <dt className="text-sm leading-snug text-brand-100">{f.label}</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-white">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* SEKILAS — blok jawaban ringkas (AEO/GEO) */}
      <Section aria-labelledby="sekilas">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              id="sekilas"
              eyebrow="Sekilas tentang kami"
              title="Mitra pengiriman barang perusahaan sejak 1998"
            />
            <div className="prose-body mt-6">
              <p>
                <strong>Caraka Transport</strong> adalah perusahaan transportasi dan logistik, anak perusahaan{" "}
                {company.parent}, yang telah berkecimpung dalam bisnis transporter sejak {company.foundingYear}.
                Pada awalnya Caraka didirikan sebagai perusahaan pengangkutan barang yang memfokuskan layanan pada
                pengiriman barang perusahaan secara <em>direct fleet</em>.
              </p>
              <p>
                Kini, berbekal pengalaman dan keahlian tersebut, Caraka telah berkembang menjadi perusahaan yang
                dapat memberikan solusi di bidang logistik secara menyeluruh — dari sewa truk, transportasi barang,
                hingga <em>supply chain management</em>.
              </p>
            </div>
            <Link
              href="/tentang-kami"
              className="mt-6 inline-flex items-center gap-2 font-bold text-brand-600 underline-offset-4 hover:underline"
            >
              Kenali Caraka lebih jauh <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <aside className="lg:col-span-5" aria-label="Fakta singkat perusahaan">
            <div className="rounded-[var(--radius-card)] border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-wider text-brand-600">Fakta singkat</p>
              <dl className="mt-5 divide-y divide-slate-200 text-[0.95rem]">
                {[
                  ["Nama", company.name],
                  ["Induk usaha", company.parent],
                  ["Mulai beroperasi", String(company.foundingYear)],
                  ["Kantor pusat", "Cempaka Putih, Jakarta Pusat"],
                  ["Kantor operasional", "Kota Jababeka, Cikarang, Bekasi"],
                  ["Layanan", services.map((s) => s.title).join(", ")],
                  ["Merek armada", "Isuzu, Hino, Toyota, Mitsubishi"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 py-3">
                    <dt className="font-semibold text-ink">{k}</dt>
                    <dd className="text-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </Section>

      {/* LAYANAN */}
      <Section tone="muted" aria-labelledby="layanan">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="layanan"
            eyebrow="Layanan kami"
            title="Satu mitra untuk kebutuhan pengiriman Anda"
            lead="Pilih layanan sesuai kebutuhan operasional perusahaan — dari sewa unit hingga solusi logistik menyeluruh."
          />
          <ButtonLink href="/layanan-kami" variant="outline" arrow className="shrink-0">
            Semua layanan
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/layanan-kami/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-slate-200 bg-white shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 flex-1 leading-relaxed text-muted">{s.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-bold text-brand-600">
                    Selengkapnya
                    <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* MENGAPA CARAKA */}
      <Section aria-labelledby="mengapa">
        <SectionHeading
          id="mengapa"
          eyebrow="Mengapa Caraka"
          title="Tepat waktu, aman, dan dikelola langsung"
          lead={company.promise}
          align="center"
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <li key={r.title} className="rounded-[var(--radius-card)] border border-slate-200 p-6">
              <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <r.icon aria-hidden className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-ink">{r.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{r.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* ARMADA */}
      <Section tone="dark" aria-labelledby="armada">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="armada"
              light
              eyebrow="Fasilitas armada"
              title="Tujuh tipe truk dari empat merek tepercaya"
              lead="Ukuran kendaraan disesuaikan dengan muatan Anda — dari truk ringan untuk pengiriman lincah hingga truk berat untuk muatan besar."
            />
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {fleet.map((f) => (
                <li
                  key={f.name}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[0.95rem] font-semibold text-white"
                >
                  {f.name}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <ButtonLink href="/armada" variant="ghost-light" arrow>
                Detail armada
              </ButtonLink>
            </div>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-card)] ring-1 ring-white/10">
            <Image
              src="/images/armada.webp"
              alt="Ilustrasi deretan truk box putih dari ukuran ringan hingga berat di halaman gudang"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </Section>

      {/* PELANGGAN */}
      <Section aria-labelledby="pelanggan">
        <SectionHeading
          id="pelanggan"
          eyebrow="Pelanggan"
          title={company.customersClaim}
          lead="Beberapa pelanggan utama kami dari sektor industri dan manufaktur:"
          align="center"
        />
        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {clients.slice(0, 9).map((c) => (
            <li
              key={c.name}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 font-semibold text-ink"
            >
              <Users aria-hidden className="size-5 shrink-0 text-brand-400" />
              <span>{c.name}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center">
          <Link href="/pelanggan" className="inline-flex items-center gap-2 font-bold text-brand-600 underline-offset-4 hover:underline">
            Lihat semua pelanggan utama <ArrowRight aria-hidden className="size-4" />
          </Link>
        </p>
      </Section>

      {/* FAQ */}
      <Section tone="muted" aria-labelledby="faq">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              id="faq"
              eyebrow="Pertanyaan umum"
              title="Yang sering ditanyakan"
              lead="Jawaban singkat seputar Caraka Transport dan layanan kami."
            />
            <div className="mt-8 flex items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-slate-200">
              <CalendarCheck aria-hidden className="size-6 shrink-0 text-accent-600" />
              <p className="text-sm text-muted">
                Pertanyaan lain?{" "}
                <Link href="/faq" className="font-bold text-brand-600 hover:underline">
                  Lihat semua FAQ
                </Link>{" "}
                atau{" "}
                <Link href="/hubungi-kami" className="font-bold text-brand-600 hover:underline">
                  hubungi kami
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <FaqList faqs={homeFaqs} />
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

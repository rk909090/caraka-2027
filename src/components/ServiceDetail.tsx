import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Phone, Truck } from "lucide-react";
import { PageHero } from "./PageHero";
import { Section, SectionHeading, ButtonLink } from "./ui";
import { FaqList } from "./FaqList";
import { CtaBand } from "./CtaBand";
import { JsonLd } from "./JsonLd";
import { fleet, getService, primaryPhone, services, type ServiceSlug } from "@/lib/site";
import { faqSchema, pageMetadata, serviceSchema, webPageSchema } from "@/lib/seo";

export function serviceMetadata(slug: ServiceSlug): Metadata {
  const s = getService(slug);
  return pageMetadata({
    title: s.title,
    description: s.metaDescription,
    path: `/layanan-kami/${s.slug}`,
  });
}

export function ServiceDetail({ slug }: { slug: ServiceSlug }) {
  const s = getService(slug);
  const path = `/layanan-kami/${s.slug}`;
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ path, name: s.title, description: s.metaDescription }),
          serviceSchema(s),
          faqSchema(s.faqs),
        ]}
      />
      <PageHero
        eyebrow="Layanan"
        title={s.title}
        lead={<p>{s.summary}</p>}
        crumbs={[
          { name: "Layanan Kami", path: "/layanan-kami" },
          { name: s.title, path },
        ]}
        image={s.image}
        imageAlt={s.imageAlt}
      >
        <ButtonLink href="/hubungi-kami#formulir" arrow>
          Minta Penawaran
        </ButtonLink>
        <ButtonLink href={`tel:${primaryPhone.tel}`} variant="ghost-light">
          <Phone aria-hidden className="size-4" /> {primaryPhone.display}
        </ButtonLink>
      </PageHero>

      <Section aria-labelledby="ringkasan">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading id="ringkasan" eyebrow="Ringkasan" title={`Tentang layanan ${s.title}`} />
            <div className="prose-body mt-6">
              {s.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-5" aria-labelledby="cocok-untuk">
            <div className="rounded-[var(--radius-card)] border border-brand-100 bg-brand-50 p-6 sm:p-8">
              <h2 id="cocok-untuk" className="text-lg font-bold text-ink">
                Cocok untuk
              </h2>
              <ul className="mt-4 space-y-3">
                {s.suitableFor.map((x) => (
                  <li key={x} className="flex gap-3 text-ink">
                    <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="keunggulan">
        <SectionHeading id="keunggulan" eyebrow="Keunggulan" title={`Mengapa memilih ${s.title} Caraka`} align="center" />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {s.points.map((p) => (
            <li key={p.title} className="rounded-[var(--radius-card)] bg-white p-7 shadow-[var(--shadow-card)]">
              <h3 className="text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section aria-labelledby="armada-layanan">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-card)]">
            <Image
              src="/images/armada.webp"
              alt="Ilustrasi deretan truk box putih berbagai ukuran"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading id="armada-layanan" eyebrow="Armada" title="Unit yang tersedia" />
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {fleet.map((f) => (
                <li key={f.name} className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                  <Truck aria-hidden className="size-5 shrink-0 text-brand-600" />
                  <span className="font-semibold text-ink">{f.name}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted">
              Ketersediaan unit pada tanggal tertentu dikonfirmasi saat permintaan penawaran.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="muted" aria-labelledby="faq-layanan">
        <div className="mx-auto max-w-3xl">
          <SectionHeading id="faq-layanan" eyebrow="FAQ" title={`Pertanyaan seputar ${s.title}`} align="center" />
          <div className="mt-10">
            <FaqList faqs={s.faqs} />
          </div>
        </div>
      </Section>

      <Section aria-labelledby="layanan-lain">
        <SectionHeading id="layanan-lain" eyebrow="Layanan lain" title="Lihat juga" />
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/layanan-kami/${o.slug}`}
                className="group flex h-full items-center justify-between gap-6 rounded-[var(--radius-card)] border border-slate-200 p-6 transition hover:border-brand-300 hover:shadow-[var(--shadow-card-hover)]"
              >
                <span>
                  <span className="block text-xl font-bold text-ink">{o.title}</span>
                  <span className="mt-1 block leading-relaxed text-muted">{o.summary}</span>
                </span>
                <ArrowRight aria-hidden className="size-6 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  );
}

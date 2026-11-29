import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/ui";
import { FaqList } from "@/components/FaqList";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { generalFaqs, services } from "@/lib/site";
import { faqSchema, pageMetadata, webPageSchema } from "@/lib/seo";

const TITLE = "FAQ — Pertanyaan Umum";
const DESCRIPTION =
  "Jawaban atas pertanyaan umum tentang Caraka Transport: profil perusahaan, layanan sewa truk dan transportasi, jenis armada, lokasi kantor, dan cara meminta penawaran.";

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/faq",
});

const allFaqs = [...generalFaqs, ...services.flatMap((s) => s.faqs)];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[webPageSchema({ path: "/faq", name: TITLE, description: DESCRIPTION }), faqSchema(allFaqs)]} />
      <PageHero
        eyebrow="Bantuan"
        title="Pertanyaan yang sering diajukan"
        lead={<p>Informasi singkat dan jelas seputar Caraka Transport dan layanan kami.</p>}
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        image="/images/hero.webp"
        imageAlt="Truk box putih di dok muat gudang"
      />

      <Section aria-labelledby="faq-umum">
        <div className="mx-auto max-w-3xl space-y-14">
          <div>
            <h2 id="faq-umum" className="text-2xl font-extrabold tracking-tight text-ink">
              Umum
            </h2>
            <div className="mt-6">
              <FaqList faqs={generalFaqs} />
            </div>
          </div>
          {services.map((s) => (
            <div key={s.slug}>
              <h2 id={`faq-${s.slug}`} className="text-2xl font-extrabold tracking-tight text-ink">
                <Link href={`/layanan-kami/${s.slug}`} className="hover:text-brand-600 hover:underline">
                  {s.title}
                </Link>
              </h2>
              <div className="mt-6">
                <FaqList faqs={s.faqs} openFirst={false} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title="Belum menemukan jawaban?" lead="Hubungi tim kami melalui telepon atau email — kami siap membantu." />
    </>
  );
}

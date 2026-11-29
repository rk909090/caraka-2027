import Image from "next/image";
import { Phone } from "lucide-react";
import { primaryPhone } from "@/lib/site";
import { ButtonLink } from "./ui";

export function CtaBand({
  title = "Butuh truk untuk pengiriman berikutnya?",
  lead = "Ceritakan jenis muatan, rute, dan jadwal Anda. Tim kami akan menyiapkan penawaran yang sesuai.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-brand-950 px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <Image src="/images/cta.webp" alt="" fill sizes="(min-width: 1280px) 1216px, 100vw" className="-z-20 object-cover opacity-50" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/90 to-brand-900/40" />
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-brand-100">{lead}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/hubungi-kami#formulir" arrow>
                Minta Penawaran
              </ButtonLink>
              <ButtonLink href={`tel:${primaryPhone.tel}`} variant="ghost-light">
                <Phone aria-hidden className="size-4" /> {primaryPhone.display}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

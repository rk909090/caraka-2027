import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

/** Hero halaman dalam: judul H1, ringkasan, breadcrumb, foto latar. */
export function PageHero({
  title,
  lead,
  eyebrow,
  crumbs,
  image,
  imageAlt,
  children,
}: {
  title: string;
  lead: ReactNode;
  eyebrow?: string;
  crumbs: Crumb[];
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover opacity-45"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/30"
      />
      <div className="container-page py-14 sm:py-20 lg:py-24">
        <Breadcrumbs items={crumbs} light />
        <div className="mt-8 max-w-3xl">
          {eyebrow && <p className="eyebrow eyebrow-light">{eyebrow}</p>}
          <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
          <div className="mt-5 text-pretty text-lg leading-relaxed text-brand-100 sm:text-xl">{lead}</div>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { company } from "@/lib/site";
import { Logo } from "./Logo";
import { SiteNav } from "./SiteNav";

export function Header() {
  const [pusat, ops] = company.offices;
  return (
    <header className="sticky top-0 z-50">
      {/* Bilah info kontak */}
      <div className="hidden bg-brand-950 text-sm text-brand-100 md:block">
        <div className="container-page flex h-10 items-center justify-between gap-6">
          <p className="truncate">
            Transportasi &amp; logistik untuk perusahaan sejak {company.foundingYear}
          </p>
          <ul className="flex shrink-0 items-center gap-5">
            <li>
              <a href={`tel:${ops.phones[0].tel}`} className="inline-flex items-center gap-1.5 hover:text-white">
                <Phone aria-hidden className="size-3.5" />
                <span className="sr-only">Telepon kantor operasional: </span>
                {ops.phones[0].display}
              </a>
            </li>
            <li>
              <a href={`tel:${pusat.phones[0].tel}`} className="inline-flex items-center gap-1.5 hover:text-white">
                <Phone aria-hidden className="size-3.5" />
                <span className="sr-only">Telepon kantor pusat: </span>
                {pusat.phones[0].display}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
                <Mail aria-hidden className="size-3.5" />
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-b border-slate-200/80 bg-white/90 backdrop-blur-md supports-[backdrop-filter]:bg-white/80">
        <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" aria-label={`${company.name} — Beranda`} className="rounded-xl">
            <Logo />
          </Link>
          <SiteNav />
        </div>
      </div>
    </header>
  );
}

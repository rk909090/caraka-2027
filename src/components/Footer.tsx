import Link from "next/link";
import { Mail, MapPin, Phone, Printer } from "lucide-react";
import { COPYRIGHT_YEAR, company, mapsUrl, services } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-100" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Informasi {company.name}
      </h2>
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" aria-label={`${company.name} — Beranda`} className="inline-block rounded-xl">
            <Logo variant="light" />
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed">{company.shortDescription}</p>
          <p className="mt-4 text-sm text-brand-200">{company.legalNameNote}.</p>
        </div>

        <nav aria-label="Layanan" className="lg:col-span-2">
          <p className="font-bold text-white">Layanan</p>
          <ul className="mt-4 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/layanan-kami/${s.slug}`} className="hover:text-white hover:underline">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/armada" className="hover:text-white hover:underline">
                Armada Truk
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Perusahaan" className="lg:col-span-2">
          <p className="font-bold text-white">Perusahaan</p>
          <ul className="mt-4 space-y-3">
            {[
              ["/tentang-kami", "Tentang Kami"],
              ["/pelanggan", "Pelanggan"],
              ["/faq", "FAQ"],
              ["/hubungi-kami", "Hubungi Kami"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-white hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          {company.offices.map((o) => (
            <address key={o.id} className="not-italic">
              <p className="font-bold text-white">{o.name}</p>
              <ul className="mt-3 space-y-2 text-[0.95rem]">
                <li className="flex gap-2.5">
                  <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-300" />
                  <a href={mapsUrl(o.mapsQuery)} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                    {o.street}, {o.locality} {o.postalCode}
                    <span className="sr-only"> (buka di Google Maps, tab baru)</span>
                  </a>
                </li>
                {o.phones.map((p) => (
                  <li key={p.tel} className="flex gap-2.5">
                    <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-300" />
                    <a href={`tel:${p.tel}`} className="hover:text-white hover:underline">
                      {p.display}
                    </a>
                  </li>
                ))}
                {o.fax && (
                  <li className="flex gap-2.5">
                    <Printer aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-300" />
                    <span>Faks {o.fax.display}</span>
                  </li>
                )}
              </ul>
            </address>
          ))}
          <p className="flex gap-2.5">
            <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-300" />
            <a href={`mailto:${company.email}`} className="hover:text-white hover:underline">
              {company.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-brand-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {COPYRIGHT_YEAR} {company.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>Transportasi &amp; logistik — Jakarta · Cikarang, Bekasi</p>
        </div>
      </div>
    </footer>
  );
}

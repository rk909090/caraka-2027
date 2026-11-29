import Link from "next/link";
import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-page max-w-2xl text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">Halaman tidak ditemukan</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="secondary">
            Kembali ke Beranda
          </ButtonLink>
          <ButtonLink href="/hubungi-kami" variant="outline">
            Hubungi Kami
          </ButtonLink>
        </div>
        <nav aria-label="Halaman populer" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-semibold text-brand-600">
            <li><Link href="/layanan-kami/jasa-sewa-truk" className="hover:underline">Jasa Sewa Truk</Link></li>
            <li><Link href="/armada" className="hover:underline">Armada</Link></li>
            <li><Link href="/faq" className="hover:underline">FAQ</Link></li>
          </ul>
        </nav>
      </div>
    </section>
  );
}

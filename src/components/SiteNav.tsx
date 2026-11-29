"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Menu, Phone, X, ArrowRight } from "lucide-react";
import { nav, primaryPhone } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const dropdownId = useId();
  const mobileId = useId();

  // Tutup semua menu ketika berpindah halaman
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
    setDropdownOpen(false);
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdownOpen(false);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const linkBase = "relative rounded-lg px-3 py-2 text-[0.95rem] font-semibold transition-colors hover:text-brand-600";

  return (
    <>
      {/* Desktop */}
      <nav aria-label="Navigasi utama" className="hidden lg:block">
        <ul className="flex items-center gap-1">
          {nav.map((item) =>
            "children" in item ? (
              <li
                key={item.href}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={dropdownOpen}
                  aria-controls={dropdownId}
                  onClick={() => setDropdownOpen((v) => !v)}
                  className={`${linkBase} inline-flex items-center gap-1 ${isActive(pathname, item.href) ? "text-brand-600" : "text-ink"}`}
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden
                    className={`size-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id={dropdownId}
                  hidden={!dropdownOpen}
                  className="absolute left-1/2 top-full z-50 w-[26rem] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[var(--shadow-card-hover)]">
                    <ul>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={pathname === c.href ? "page" : undefined}
                            className="block rounded-xl px-4 py-3 transition-colors hover:bg-brand-50 focus-visible:bg-brand-50"
                          >
                            <span className="block font-semibold text-ink">{c.label}</span>
                            <span className="mt-0.5 block text-sm leading-snug text-muted">{c.description}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={item.href}
                      className="mt-1 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-brand-600 hover:bg-brand-50"
                    >
                      Lihat semua layanan <ArrowRight aria-hidden className="size-4" />
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`${linkBase} ${isActive(pathname, item.href) ? "text-brand-600" : "text-ink"}`}
                >
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <Link
          href="/hubungi-kami#formulir"
          className="hidden items-center gap-2 rounded-full bg-accent-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-accent-700 sm:inline-flex"
        >
          Minta Penawaran
        </Link>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 text-ink lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls={mobileId}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
        </button>
      </div>

      {/* Mobile — dirender ke <body> via portal: backdrop-filter pada header
          membuat elemen fixed di dalamnya terkurung di area header. */}
      {mobileOpen &&
        createPortal(
          <div
            id={mobileId}
            className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto border-t border-slate-200 bg-white md:top-[7rem] lg:hidden"
          >
            <nav
              aria-label="Navigasi utama (seluler)"
              className="container-page py-6"
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) setMobileOpen(false);
              }}
            >
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/"
                    aria-current={pathname === "/" ? "page" : undefined}
                    className={`block rounded-xl px-4 py-3 text-lg font-semibold ${pathname === "/" ? "bg-brand-50 text-brand-600" : "text-ink hover:bg-slate-50"}`}
                  >
                    Beranda
                  </Link>
                </li>
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={`block rounded-xl px-4 py-3 text-lg font-semibold ${pathname === item.href ? "bg-brand-50 text-brand-600" : "text-ink hover:bg-slate-50"}`}
                    >
                      {item.label === "Layanan" ? "Semua Layanan" : item.label}
                    </Link>
                    {"children" in item && (
                      <ul className="ml-4 mt-1 space-y-1 border-l-2 border-brand-100 pl-3">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link
                              href={c.href}
                              aria-current={pathname === c.href ? "page" : undefined}
                              className={`block rounded-lg px-3 py-2.5 font-medium ${pathname === c.href ? "text-brand-600" : "text-muted hover:text-ink"}`}
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3">
                <Link
                  href="/hubungi-kami#formulir"
                  className="flex items-center justify-center rounded-full bg-accent-600 px-5 py-3.5 font-bold text-white"
                >
                  Minta Penawaran
                </Link>
                <a
                  href={`tel:${primaryPhone.tel}`}
                  className="flex items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-3.5 font-bold text-ink"
                >
                  <Phone aria-hidden className="size-5" /> {primaryPhone.display}
                </a>
              </div>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}

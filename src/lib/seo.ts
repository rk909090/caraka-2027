import type { Metadata } from "next";
import { CONTENT_UPDATED, SITE_URL, company, type Service } from "./site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function absoluteUrl(path = "/") {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  /** true = judul dipakai apa adanya (tanpa template "| Caraka Transport") */
  absoluteTitle?: boolean;
};

export function pageMetadata({ title, description, path, image, absoluteTitle }: PageMetaInput): Metadata {
  // Default: gambar OG bermerek (src/app/opengraph-image.jpg, dirender dari scripts/og/og.html). Harus diset eksplisit,
  // karena objek openGraph per halaman menggantikan (bukan menggabungkan) milik root.
  const ogImages = image
    ? [{ url: image.url, width: 1536, height: 1024, alt: image.alt }]
    : [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: `${company.name} — ${company.tagline}` }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: company.name,
      url: path,
      title: absoluteTitle ? title : `${title} | ${company.name}`,
      description,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${company.name}`,
      description,
      images: ogImages.map((i) => i.url),
    },
  };
}

/* ---------- JSON-LD (schema.org) ---------- */

function postalAddress(o: (typeof company.offices)[number]) {
  return {
    "@type": "PostalAddress",
    streetAddress: o.street,
    addressLocality: o.locality,
    addressRegion: o.region,
    postalCode: o.postalCode,
    addressCountry: "ID",
  };
}

export function organizationSchema() {
  const [pusat, ops] = company.offices;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: company.name,
    alternateName: ["CARAKA Transport", "CARAKA", company.acronym],
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/caraka-mark.png"),
      width: 512,
      height: 512,
    },
    image: absoluteUrl("/images/hero.webp"),
    description: company.shortDescription,
    slogan: company.tagline,
    foundingDate: String(company.foundingYear),
    parentOrganization: { "@type": "Organization", name: company.parent },
    email: company.email,
    telephone: pusat.phones[0].tel,
    faxNumber: pusat.fax?.tel,
    address: postalAddress(pusat),
    location: company.offices.map((o) => ({
      "@type": "Place",
      name: `${company.name} — ${o.name}`,
      address: postalAddress(o),
      telephone: o.phones[0].tel,
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: ops.phones[0].tel,
        email: company.email,
        availableLanguage: ["id", "en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: pusat.phones[0].tel,
        email: company.email,
        availableLanguage: ["id", "en"],
      },
    ],
    knowsAbout: [
      "Jasa sewa truk",
      "Transportasi barang",
      "Trucking",
      "Logistik",
      "Supply chain management",
    ],
  };
}

export function localBusinessSchema() {
  const ops = company.offices[1];
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#kantor-operasional`,
    name: `${company.name} — ${ops.name}`,
    image: absoluteUrl("/images/hero.webp"),
    url: absoluteUrl("/hubungi-kami"),
    telephone: ops.phones[0].tel,
    email: company.email,
    address: postalAddress(ops),
    parentOrganization: { "@id": ORG_ID },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: company.name,
    inLanguage: "id-ID",
    publisher: { "@id": ORG_ID },
  };
}

export function webPageSchema(opts: { path: string; name: string; description: string; type?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${absoluteUrl(opts.path)}#webpage`,
    url: absoluteUrl(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: "id-ID",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    dateModified: CONTENT_UPDATED,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqSchema(faqs: readonly { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(s: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(`/layanan-kami/${s.slug}`)}#service`,
    name: s.title,
    serviceType: s.title,
    description: s.summary,
    url: absoluteUrl(`/layanan-kami/${s.slug}`),
    image: absoluteUrl(s.image),
    provider: { "@id": ORG_ID },
  };
}

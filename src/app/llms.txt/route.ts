import { clients, company, fleet, generalFaqs, services } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";

/**
 * /llms.txt — ringkasan terstruktur untuk mesin jawaban & LLM (GEO).
 * Format mengikuti usulan https://llmstxt.org/ (Markdown).
 */
export function GET() {
  const [pusat, ops] = company.offices;
  const body = `# ${company.name}

> ${company.shortDescription} Komitmen: ${company.promise}

## Fakta perusahaan
- Nama: ${company.name} (${company.brand} = ${company.acronym})
- Induk usaha: ${company.parent}
- Berkecimpung di bisnis transporter sejak: ${company.foundingYear}
- Pelanggan: ${company.customersClaim}
- ${pusat.name}: ${pusat.street}, ${pusat.locality} ${pusat.postalCode}. Telepon ${pusat.phones[0].display}${pusat.fax ? `, faks ${pusat.fax.display}` : ""}
- ${ops.name}: ${ops.street}, ${ops.locality}, ${ops.region} ${ops.postalCode}. Telepon ${ops.phones[0].display}
- Email: ${company.email}

## Layanan
${services.map((s) => `- [${s.title}](${absoluteUrl(`/layanan-kami/${s.slug}`)}): ${s.summary}`).join("\n")}

## Armada
${fleet.map((f) => `- ${f.name} (${f.className.toLowerCase()})`).join("\n")}

## Pelanggan utama
${clients.map((c) => `- ${c.name}${c.short ? ` (${c.short})` : ""}`).join("\n")}

## Halaman
- [Beranda](${absoluteUrl("/")})
- [Tentang Kami](${absoluteUrl("/tentang-kami")})
- [Layanan Kami](${absoluteUrl("/layanan-kami")})
- [Armada](${absoluteUrl("/armada")})
- [Pelanggan](${absoluteUrl("/pelanggan")})
- [FAQ](${absoluteUrl("/faq")})
- [Hubungi Kami](${absoluteUrl("/hubungi-kami")})

## FAQ
${generalFaqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}

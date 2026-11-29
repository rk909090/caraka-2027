import { Plus } from "lucide-react";

/** Daftar FAQ dengan <details> native: aksesibel & tetap terbaca mesin pencari/AI. */
export function FaqList({ faqs, openFirst = true }: { faqs: readonly { q: string; a: string }[]; openFirst?: boolean }) {
  return (
    <div className="divide-y divide-slate-200 overflow-hidden rounded-[var(--radius-card)] border border-slate-200 bg-white">
      {faqs.map((f, i) => (
        <details key={f.q} className="group" open={openFirst && i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-5 py-5 text-left sm:px-7 [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-bold leading-snug text-ink">{f.q}</h3>
            <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform group-open:rotate-45">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <div className="px-5 pb-6 text-base leading-relaxed text-muted sm:px-7">
            <p>{f.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

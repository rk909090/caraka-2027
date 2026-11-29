"use client";

import { useState, type FormEvent } from "react";
import { Send, Info } from "lucide-react";
import { company, services } from "@/lib/site";

/**
 * Formulir permintaan penawaran.
 * Website ini statis (tanpa server email), jadi formulir menyusun email lengkap
 * lalu membukanya di aplikasi email pengguna (mailto:). Hal ini dijelaskan
 * secara terbuka kepada pengguna di bawah tombol kirim.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const subject = `Permintaan penawaran — ${get("layanan") || "Layanan Caraka"} — ${get("perusahaan") || get("nama")}`;
    const body = [
      `Nama: ${get("nama")}`,
      `Perusahaan: ${get("perusahaan")}`,
      `Telepon: ${get("telepon")}`,
      `Email: ${get("email")}`,
      `Layanan: ${get("layanan")}`,
      `Rute (asal → tujuan): ${get("asal")} → ${get("tujuan")}`,
      "",
      "Detail kebutuhan:",
      get("pesan"),
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "mt-2 block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-100";
  const label = "block text-sm font-semibold text-ink";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" aria-describedby="catatan-formulir">
      <div>
        <label htmlFor="nama" className={label}>
          Nama lengkap <span className="text-accent-600">*</span>
        </label>
        <input id="nama" name="nama" required autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="perusahaan" className={label}>
          Nama perusahaan <span className="text-accent-600">*</span>
        </label>
        <input id="perusahaan" name="perusahaan" required autoComplete="organization" className={field} />
      </div>
      <div>
        <label htmlFor="telepon" className={label}>
          Nomor telepon/WhatsApp <span className="text-accent-600">*</span>
        </label>
        <input id="telepon" name="telepon" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="email" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="layanan" className={label}>
          Layanan yang dibutuhkan
        </label>
        <select id="layanan" name="layanan" className={field} defaultValue="">
          <option value="">Pilih layanan (opsional)</option>
          {services.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
          <option value="Belum yakin / konsultasi">Belum yakin / konsultasi</option>
        </select>
      </div>
      <div>
        <label htmlFor="asal" className={label}>
          Lokasi muat (asal)
        </label>
        <input id="asal" name="asal" placeholder="Contoh: Cikarang" className={field} />
      </div>
      <div>
        <label htmlFor="tujuan" className={label}>
          Lokasi bongkar (tujuan)
        </label>
        <input id="tujuan" name="tujuan" placeholder="Contoh: Jakarta Utara" className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="pesan" className={label}>
          Detail kebutuhan <span className="text-accent-600">*</span>
        </label>
        <textarea
          id="pesan"
          name="pesan"
          rows={5}
          required
          placeholder="Jenis muatan, perkiraan berat/volume, jadwal, dan frekuensi pengiriman."
          className={field}
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent-600 px-7 py-3 text-base font-bold text-white shadow-sm transition hover:bg-accent-700 sm:w-auto"
        >
          <Send aria-hidden className="size-4" /> Kirim permintaan
        </button>
        <p id="catatan-formulir" className="mt-4 flex gap-2 text-sm leading-relaxed text-muted">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
          <span>
            Tombol ini membuka aplikasi email Anda dengan pesan yang sudah terisi, ditujukan ke{" "}
            <strong className="text-ink">{company.email}</strong>. Tanda <span className="text-accent-600">*</span>{" "}
            wajib diisi.
          </span>
        </p>
        <p role="status" aria-live="polite" className="mt-3 text-sm font-semibold text-brand-700">
          {sent &&
            `Jika aplikasi email tidak terbuka, kirim pesan Anda langsung ke ${company.email} atau hubungi kami melalui telepon.`}
        </p>
      </div>
    </form>
  );
}

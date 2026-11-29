import Image from "next/image";

type Props = { variant?: "dark" | "light"; className?: string };

/** Logo lockup: simbol (hasil generate) + wordmark teks agar selalu tajam. */
export function Logo({ variant = "dark", className = "" }: Props) {
  const light = variant === "light";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl ${light ? "bg-white" : "bg-white ring-1 ring-brand-100"}`}
      >
        <Image src="/brand/caraka-mark.png" alt="" width={32} height={32} className="size-8" priority />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.35rem] font-extrabold tracking-tight ${light ? "text-white" : "text-brand-600"}`}
        >
          CARAKA
        </span>
        <span
          className={`mt-0.5 text-[0.68rem] font-bold uppercase tracking-[0.28em] ${light ? "text-accent-300" : "text-accent-600"}`}
        >
          Transport
        </span>
      </span>
    </span>
  );
}

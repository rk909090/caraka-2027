import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "ghost-light" | "outline";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent-600 text-white hover:bg-accent-700 shadow-sm",
  secondary: "bg-brand-600 text-white hover:bg-brand-700 shadow-sm",
  outline: "border border-slate-300 bg-white text-ink hover:border-brand-600 hover:text-brand-600",
  "ghost-light": "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
  ...rest
}: { href: string; children: ReactNode; variant?: ButtonVariant; arrow?: boolean } & Omit<
  ComponentProps<"a">,
  "href"
>) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-bold transition ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />}
    </>
  );
  const external = /^(https?:|tel:|mailto:)/.test(href);
  return external ? (
    <a href={href} className={cls} {...rest}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  light = false,
  as: Tag = "h2",
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  as?: "h1" | "h2";
  id?: string;
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className={`eyebrow ${light ? "eyebrow-light" : ""}`}>{eyebrow}</p>}
      <Tag
        id={id}
        className={`mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl ${light ? "text-white" : "text-ink"}`}
      >
        {title}
      </Tag>
      {lead && (
        <p className={`mt-4 text-pretty text-lg leading-relaxed ${light ? "text-brand-100" : "text-muted"}`}>{lead}</p>
      )}
    </div>
  );
}

export function Section({
  children,
  className = "",
  tone = "white",
  ...rest
}: { children: ReactNode; tone?: "white" | "muted" | "dark" } & ComponentProps<"section">) {
  const tones = {
    white: "bg-white",
    muted: "bg-slate-50",
    dark: "bg-brand-950 text-white",
  };
  return (
    <section className={`py-16 sm:py-20 lg:py-24 ${tones[tone]} ${className}`} {...rest}>
      <div className="container-page">{children}</div>
    </section>
  );
}

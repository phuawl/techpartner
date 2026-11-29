import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

/* ── Layout ─────────────────────────────────────────────────── */

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}>{children}</div>;
}

type Tone = "white" | "canvas" | "dark" | "navy";

const toneClasses: Record<Tone, string> = {
  white: "bg-white text-ink",
  canvas: "bg-canvas text-ink",
  dark: "on-dark bg-midnight text-white",
  navy: "on-dark bg-navy text-white",
};

export function Section({
  tone = "white",
  className,
  children,
  id,
  labelledBy,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("relative py-20 sm:py-24 lg:py-28", toneClasses[tone], className)}
    >
      {children}
    </section>
  );
}

/* ── Typography ─────────────────────────────────────────────── */

export function Eyebrow({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p className={cn("label-mono flex items-center gap-3", dark ? "text-teal" : "text-teal-ink", className)}>
      <span aria-hidden="true" className={cn("h-px w-6", dark ? "bg-teal" : "bg-teal-ink")} />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  dark = false,
  align = "left",
  as: Heading = "h2",
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow dark={dark} className={cn("mb-5", align === "center" && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        id={id}
        className={cn(
          "text-3xl leading-[1.12] font-bold sm:text-4xl lg:text-[2.75rem]",
          dark ? "text-white" : "text-midnight",
        )}
      >
        {title}
      </Heading>
      {intro && (
        <div className={cn("mt-5 text-lg leading-relaxed", dark ? "text-mist" : "text-ink-muted")}>{intro}</div>
      )}
    </div>
  );
}

/* ── Buttons ────────────────────────────────────────────────── */

type ButtonVariant = "primary" | "dark" | "outline" | "outline-dark";

const buttonBase =
  "group inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-[0.9375rem] font-semibold leading-tight transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const buttonVariants: Record<ButtonVariant, string> = {
  /** Teal — for dark backgrounds. */
  primary: "bg-teal text-midnight hover:bg-teal-300",
  /** Midnight — primary action on light backgrounds. */
  dark: "bg-midnight text-white hover:bg-navy-700",
  /** Outline on light backgrounds. */
  outline: "border border-line-strong bg-white text-midnight hover:border-midnight",
  /** Outline on dark backgrounds. */
  "outline-dark": "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string) {
  return cn(buttonBase, buttonVariants[variant], className);
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  className?: string;
  arrow?: boolean;
};

export function ButtonLink({ variant = "primary", className, arrow = true, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, className)} {...props}>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </Link>
  );
}

/** External link styled as a button. Opens in a new tab with safe rel attributes. */
export function ExternalButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClasses(variant, className)}>
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

/** Inline text link with an arrow, for "read more" style actions. */
export function TextLink({
  href,
  children,
  dark = false,
  className,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold underline-offset-4 hover:underline",
        dark ? "text-teal" : "text-teal-ink",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

/* ── Lists ──────────────────────────────────────────────────── */

/** A list with small diamond markers — avoids pill-shaped tags. */
export function MarkerList({
  items,
  dark = false,
  className,
  columns = 1,
}: {
  items: ReactNode[];
  dark?: boolean;
  className?: string;
  columns?: 1 | 2;
}) {
  return (
    <ul className={cn("grid gap-x-8 gap-y-3", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 leading-relaxed">
          <span
            aria-hidden="true"
            className={cn(
              "mt-[0.6em] size-[7px] shrink-0 rotate-45 border-[1.5px]",
              dark ? "border-teal" : "border-teal-ink",
            )}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

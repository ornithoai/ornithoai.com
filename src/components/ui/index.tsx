import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon, type IconName } from "../Icon";
import { Reveal } from "../Reveal";
import { cn } from "@/lib/utils";

export type Tone = "light" | "dark";

/**
 * The site runs on a hairline grid: a fixed content column bounded by two
 * vertical rules that run continuously down the page, with horizontal rules
 * separating sections. Container draws the vertical pair; Section adds the
 * background and the rule beneath it.
 */
export function Container({
  tone = "light",
  className = "",
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1180px] border-x ${
        tone === "dark" ? "border-white/12" : "border-navy-950/10"
      } px-6 sm:px-10 lg:px-14 ${className}`}
    >
      {children}
    </div>
  );
}

export function Section({
  tone = "light",
  className = "",
  containerClassName = "",
  id,
  children,
}: {
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`border-b ${
        tone === "dark" ? "border-white/12 bg-navy-950" : "border-navy-950/10 bg-white"
      } ${className}`}
    >
      <Container tone={tone} className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}

type ButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "gold" | "outline" | "ghost";
  size?: "md" | "lg";
};

// The trailing-icon nudge is defined once here so every button gets it without
// callers having to decorate the icon they pass as a child.
const buttonBase =
  "group inline-flex items-center justify-center gap-2.5 rounded-md font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 [&>svg:last-child]:transition-transform hover:[&>svg:last-child]:translate-x-0.5";

const buttonVariants = {
  primary: "brand-gradient text-white hover:brightness-110",
  gold: "bg-gold-400 text-navy-950 hover:bg-gold-500",
  outline: "border border-navy-950/15 text-navy-950 hover:border-brand-600 hover:text-brand-600",
  ghost: "border border-white/25 text-white hover:border-white/60 hover:bg-white/5",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const sizing = size === "lg" ? "px-7 py-3.5 text-base" : "px-5 py-2.5 text-sm";
  return (
    // cn(), not template concatenation: callers pass display/padding overrides
    // (e.g. `hidden sm:inline-flex`) that have to beat the base utilities
    // rather than tie with them on specificity and lose to stylesheet order.
    <Link
      className={cn(buttonBase, buttonVariants[variant], sizing, className)}
      {...props}
    >
      {children}
    </Link>
  );
}

/** Square marker + label. Replaces the pill badge across the site. */
export function Eyebrow({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`flex items-center gap-3 text-sm font-medium ${
        tone === "dark" ? "text-white/70" : "text-navy-950/60"
      } ${className}`}
    >
      <span
        className={`size-2 shrink-0 ${tone === "dark" ? "bg-electric-400" : "bg-brand-600"}`}
        aria-hidden="true"
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  lead,
  tone = "light",
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  lead?: string;
  tone?: Tone;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <Reveal className={className}>
      <div
        className={`flex max-w-3xl flex-col gap-5 ${
          centered ? "mx-auto items-center text-center" : "items-start text-left"
        }`}
      >
        {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
        <h2
          className={`font-display text-3xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.9rem] ${
            tone === "dark" ? "text-white" : "text-navy-950"
          }`}
        >
          {title}{" "}
          {highlight ? (
            <span className={tone === "dark" ? "text-electric-400" : "text-brand-600"}>
              {highlight}
            </span>
          ) : null}
        </h2>
        {lead ? (
          <p
            className={`text-lg leading-relaxed text-pretty ${
              tone === "dark" ? "text-white/65" : "text-navy-950/60"
            }`}
          >
            {lead}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

/** Gradient icon tile used on service and module cells. */
export function IconChip({
  name,
  className = "size-12",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <span
      className={`brand-gradient inline-flex shrink-0 items-center justify-center rounded-md text-white ${className}`}
    >
      <Icon name={name} className="size-6" />
    </span>
  );
}

export function CheckList({
  items,
  tone = "light",
}: {
  items: readonly string[];
  tone?: Tone;
}) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span
            className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-sm ${
              tone === "dark" ? "bg-electric-400/15 text-electric-300" : "bg-brand-50 text-brand-600"
            }`}
          >
            <Icon name="check" className="size-3.5" strokeWidth={2.4} />
          </span>
          <span className={tone === "dark" ? "text-white/70" : "text-navy-950/70"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Row of cells separated by the same hairlines as the page grid — used for
 * stats and any other evenly-divided strip.
 */
export function CellGrid({
  tone = "light",
  cols = "sm:grid-cols-2 lg:grid-cols-4",
  className = "",
  children,
}: {
  tone?: Tone;
  cols?: string;
  className?: string;
  children: ReactNode;
}) {
  const line = tone === "dark" ? "border-white/12" : "border-navy-950/10";
  return (
    <Reveal className={className}>
      <div className={`grid border-t border-l ${line} ${cols}`}>{children}</div>
    </Reveal>
  );
}

export function Cell({
  tone = "light",
  className = "",
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  const line = tone === "dark" ? "border-white/12" : "border-navy-950/10";
  return (
    <div className={`border-r border-b transition-colors duration-300 ${line} ${className}`}>
      {children}
    </div>
  );
}

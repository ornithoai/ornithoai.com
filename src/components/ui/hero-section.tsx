"use client";

import { useEffect, useRef } from "react";
import { Button, Container } from ".";
import { LiquidMetalButton } from "./liquid-metal-button";

/**
 * Hero section adapted from the 21st.dev "word-appear" hero.
 *
 * Changes from the source component, and why:
 *  - Palette and copy swapped to ORNITHOAI (source shipped an earth-tone
 *    placeholder theme and "StackPilot" filler text).
 *  - Word stagger runs on CSS `animation-delay` instead of ~30 setTimeout
 *    calls, so nothing has to be torn down and it survives a fast unmount.
 *  - Hover glow is a CSS `:hover` rule rather than per-node JS listeners; the
 *    source added those listeners but never removed them.
 *  - Pointer gradient and click ripple are scoped to this section instead of
 *    `document`, so they don't fire on nav clicks or form fields site-wide.
 *  - Content sits inside Container to keep the site's vertical hairline grid
 *    running through the hero.
 */

const TOP_LINE = "Welcome to ORNITHOAI — turning innovative ideas into digital success.";
const HEADLINE = "We build web and mobile apps with AI built in.";
const SUBLINE =
  "New products from scratch, or AI added to the software you already run — designed, built, hosted and supported by one Hyderabad team.";
const BOTTOM_LINE = "100+ projects delivered · 50+ happy clients · 24×7 support";

/** Splits a line into individually animated words with a staggered delay. */
function Words({
  text,
  start,
  step = 70,
  className = "",
}: {
  text: string;
  start: number;
  step?: number;
  className?: string;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          className={`word ${className}`}
          style={{ animationDelay: `${start + i * step}ms` }}
        >
          {word}
        </span>
      ))}
    </>
  );
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const gradient = gradientRef.current;
    if (!section || !gradient) return;

    // Skip the pointer effects entirely for visitors who asked for less motion,
    // and for touch devices where there is no cursor to follow.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduced || !fine) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        gradient.style.transform = `translate3d(${event.clientX - 192}px, ${event.clientY - 192}px, 0)`;
        gradient.style.opacity = "1";
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      gradient.style.opacity = "0";
    };

    // Ripple lives inside the section so it is removed with it.
    const onClick = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "hero-ripple";
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      section.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    section.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("click", onClick);
      section.querySelectorAll(".hero-ripple").forEach((node) => node.remove());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden border-b border-white/12 bg-navy-950 text-white"
    >
      {/* Structural backdrop: static grid, then lines and dots that draw in. */}
      <svg className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <pattern id="hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgb(255 255 255 / 0.05)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-grid)" />

        <line x1="0" y1="22%" x2="100%" y2="22%" className="grid-line" style={{ animationDelay: "0.4s" }} />
        <line x1="0" y1="78%" x2="100%" y2="78%" className="grid-line" style={{ animationDelay: "0.8s" }} />
        <line x1="18%" y1="0" x2="18%" y2="100%" className="grid-line" style={{ animationDelay: "1.2s" }} />
        <line x1="82%" y1="0" x2="82%" y2="100%" className="grid-line" style={{ animationDelay: "1.6s" }} />

        <circle cx="18%" cy="22%" r="2.5" className="detail-dot" style={{ animationDelay: "2.4s" }} />
        <circle cx="82%" cy="22%" r="2.5" className="detail-dot" style={{ animationDelay: "2.6s" }} />
        <circle cx="18%" cy="78%" r="2.5" className="detail-dot" style={{ animationDelay: "2.8s" }} />
        <circle cx="82%" cy="78%" r="2.5" className="detail-dot" style={{ animationDelay: "3s" }} />
      </svg>

      {/* Drifting motes, echoing the constellation nodes in the bird mark. */}
      <span className="floating-element" style={{ top: "26%", left: "12%", animationDelay: "1.5s" }} />
      <span className="floating-element" style={{ top: "62%", left: "88%", animationDelay: "2.2s" }} />
      <span className="floating-element" style={{ top: "44%", left: "8%", animationDelay: "3s" }} />
      <span className="floating-element" style={{ top: "74%", left: "92%", animationDelay: "3.8s" }} />

      <Container tone="dark" className="relative z-10">
        <div className="flex min-h-[calc(100svh-4.5rem)] flex-col items-center justify-between gap-14 py-16 text-center lg:py-20">
          {/* Top tagline */}
          <div>
            <h2 className="font-mono text-[0.7rem] font-light tracking-[0.2em] text-electric-300/80 uppercase md:text-xs">
              <Words text={TOP_LINE} start={0} step={90} />
            </h2>
            <div className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-electric-400/60 to-transparent" />
          </div>

          {/* Main headline */}
          <div className="mx-auto max-w-5xl">
            <h1 className="font-display text-3xl leading-tight font-light tracking-tight text-balance text-white md:text-5xl lg:text-6xl">
              <Words text={HEADLINE} start={900} step={110} />
            </h1>
            <p className="mt-6 text-xl leading-relaxed font-light text-balance text-electric-300/85 md:text-2xl lg:text-3xl">
              <Words text={SUBLINE} start={2100} step={80} />
            </p>

            <div
              className="rise mt-10 flex flex-col justify-center gap-3 sm:flex-row"
              style={{ animationDelay: "3400ms" }}
            >
              <LiquidMetalButton href="/contact" label="Book a Free Demo" />
              <Button href="/services" variant="ghost" size="lg">
                Explore our services
              </Button>
            </div>
          </div>

          {/* Bottom tagline */}
          <div>
            <div className="mx-auto mb-5 h-px w-16 bg-gradient-to-r from-transparent via-electric-400/60 to-transparent" />
            <h2 className="font-mono text-[0.7rem] font-light tracking-[0.2em] text-electric-300/80 uppercase md:text-xs">
              <Words text={BOTTOM_LINE} start={3600} step={80} />
            </h2>
          </div>
        </div>
      </Container>

      {/* Cursor-following wash. Positioned via transform so it never lays out. */}
      <div
        ref={gradientRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-0 size-96 rounded-full opacity-0 blur-3xl transition-opacity duration-500 ease-out"
        style={{
          background:
            "radial-gradient(circle, rgb(47 107 255 / 0.16) 0%, rgb(115 20 212 / 0.08) 45%, transparent 70%)",
        }}
      />
    </section>
  );
}

/** 21st.dev components are published as `Component`; keep that name available. */
export { HeroSection as Component };

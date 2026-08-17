"use client";

import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { Icon, type IconName } from "@/components/Icon";
import { cn } from "@/lib/utils";

/**
 * Glass tech-stack card with a cursor-following light, adapted from the
 * 21st.dev tech-stack component.
 *
 * Changes from the source:
 *  - Imports from `motion/react`; this project already ships `motion`
 *    (framer-motion's successor, same API), so pulling in framer-motion too
 *    would bundle the library twice.
 *  - The backdrop was a remote Unsplash photo behind `next/image`. That throws
 *    at runtime unless the host is whitelisted in next.config images
 *    remotePatterns, and it made a decorative blur cost a network request. It
 *    is a brand gradient now — no config, no fetch.
 *  - Fixed w-96/h-60 replaced with a fluid card, since our groups hold up to
 *    five entries and would have overflowed.
 *  - Entries without a meaningful URL render as plain chips rather than links.
 */
export type Tech = {
  name: string;
  url?: string;
  color: string;
};

export const TechStackCard: React.FC<{
  title: string;
  icon: IconName;
  techStack: readonly Tech[];
  className?: string;
}> = ({ title, icon, techStack, className }) => {
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const lightSize = 120;

  const lightX = useTransform(x, (value) => value - lightSize / 2);
  const lightY = useTransform(y, (value) => value - lightSize / 2);

  const handleMouseMove = (event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  };

  return (
    <div
      className={cn(
        "relative min-h-52 overflow-hidden rounded-lg border border-white/12 bg-navy-950/60 shadow-lg",
        className,
      )}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Brand wash standing in for the source's remote photo. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(120% 120% at 20% 0%, rgb(115 20 212 / 0.45) 0%, transparent 55%), radial-gradient(120% 120% at 90% 100%, rgb(0 194 255 / 0.35) 0%, transparent 55%)",
        }}
      />
      <div className="absolute inset-0 rounded-lg bg-navy-950/70 backdrop-blur-xl" />

      {isHovered && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full"
          style={{
            width: lightSize,
            height: lightSize,
            background: "rgba(255, 255, 255, 0.18)",
            filter: "blur(30px)",
            x: lightX,
            y: lightY,
          }}
        />
      )}

      <div className="relative z-10 flex h-full flex-col gap-4 p-6">
        <div className="flex items-center gap-2 text-white">
          <Icon name={icon} className="size-[18px] text-electric-400" strokeWidth={1.8} />
          <p className="font-display text-base font-semibold">{title}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {techStack.map((tech) => {
            const chip = (
              <span className="inline-flex items-center rounded-full border border-white/15 px-2.5 py-1 text-xs text-white/85 transition-colors hover:bg-white/10">
                <span
                  className="mr-2 size-2 rounded-full"
                  style={{ backgroundColor: tech.color }}
                  aria-hidden="true"
                />
                {tech.name}
              </span>
            );

            return tech.url ? (
              <a
                key={tech.name}
                href={tech.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-400"
              >
                {chip}
              </a>
            ) : (
              <React.Fragment key={tech.name}>{chip}</React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/** 21st.dev components are published as `Component`; keep the name available. */
export { TechStackCard as Component };

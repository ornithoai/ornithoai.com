"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Giant outlined wordmark that reveals a colour gradient under the cursor.
 * Adapted from the 21st.dev hover-footer.
 *
 * Fixes applied to the source:
 *  - The `textGradient` was a <linearGradient> carrying cx/cy/r, which are
 *    radial-only attributes and get dropped with a React warning. It is a
 *    radialGradient now, which is what the effect actually wants.
 *  - Cursor tracking wrote state on every mousemove and then recomputed the
 *    mask in an effect — two renders per pixel of movement. Position is now
 *    computed in the handler and committed once per animation frame.
 *  - Gradient stops recoloured from the source rainbow to the brand ramp.
 *  - Marked aria-hidden: it is a decorative echo of the wordmark that already
 *    exists as real text in the footer, so screen readers shouldn't repeat it.
 *  - The stroke draw-in is skipped when the visitor prefers reduced motion.
 */
export const TextHoverEffect = ({
  text,
  highlight,
  duration,
  scale = 1,
  className,
}: {
  text: string;
  /** Optional trailing segment rendered in the accent colour, e.g. the "AI". */
  highlight?: string;
  duration?: number;
  /** Fraction of the box the wordmark fills, 1 = edge to edge. */
  scale?: number;
  className?: string;
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const frame = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });
  const reduceMotion = useReducedMotion();

  // The wordmark is stretched to fill its box edge to edge: `textLength` forces
  // the width, the font size fills the height, and preserveAspectRatio="none"
  // lets the viewBox map onto whatever the container's aspect happens to be.
  // vector-effect keeps the outline an even weight despite that stretch.
  const VIEW_W = 1000;
  const VIEW_H = 200;
  const fontSize = VIEW_H * 1.36 * scale;
  const full = `${text}${highlight ?? ""}`;

  /** Shared geometry for all three stacked layers. */
  const layer = {
    x: "50%",
    y: "52%",
    textAnchor: "middle" as const,
    dominantBaseline: "middle" as const,
    textLength: VIEW_W * 0.98 * scale,
    lengthAdjust: "spacingAndGlyphs" as const,
    style: { fontSize },
    vectorEffect: "non-scaling-stroke" as const,
  };

  const handleMove = (event: React.MouseEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = svg.getBoundingClientRect();
      setMaskPosition({
        cx: `${((clientX - rect.left) / rect.width) * 100}%`,
        cy: `${((clientY - rect.top) / rect.height) * 100}%`,
      });
    });
  };

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        cancelAnimationFrame(frame.current);
        setHovered(false);
      }}
      onMouseMove={handleMove}
      className={cn("cursor-pointer select-none uppercase", className)}
    >
      <defs>
        <radialGradient id="footerTextGradient" gradientUnits="userSpaceOnUse" r="35%">
          {hovered && (
            <>
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="35%" stopColor="#2f6bff" />
              <stop offset="70%" stopColor="#8b2fe8" />
              <stop offset="100%" stopColor="#ffc93c" />
            </>
          )}
        </radialGradient>

        <motion.radialGradient
          id="footerRevealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          initial={{ cx: "50%", cy: "50%" }}
          animate={maskPosition}
          transition={{ duration: duration ?? 0, ease: "easeOut" }}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </motion.radialGradient>

        <mask id="footerTextMask">
          <rect x="0" y="0" width="100%" height="100%" fill="url(#footerRevealMask)" />
        </mask>
      </defs>

      {/* Faint base outline, only visible on hover. */}
      <text
        {...layer}
        strokeWidth="1"
        className="font-display fill-transparent stroke-white/15 font-bold"
        style={{ ...layer.style, opacity: hovered ? 0.7 : 0 }}
      >
        {full}
      </text>

      {/* Outline that draws itself in on mount. The accent segment gets its own
          stroke so the "AI" reads separately, matching the header wordmark. */}
      <motion.text
        {...layer}
        strokeWidth="1.4"
        className="font-display fill-transparent font-bold"
        initial={
          reduceMotion
            ? { strokeDashoffset: 0, strokeDasharray: 1000 }
            : { strokeDashoffset: 1000, strokeDasharray: 1000 }
        }
        animate={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
        transition={{ duration: reduceMotion ? 0 : 4, ease: "easeInOut" }}
      >
        <tspan className="stroke-white/18">{text}</tspan>
        {highlight ? <tspan className="stroke-electric-400/45">{highlight}</tspan> : null}
      </motion.text>

      {/* Colour layer, revealed through the cursor-tracking mask. */}
      <text
        {...layer}
        stroke="url(#footerTextGradient)"
        strokeWidth="1.4"
        mask="url(#footerTextMask)"
        className="font-display fill-transparent font-bold"
      >
        {full}
      </text>
    </svg>
  );
};

/** Radial wash sitting behind the footer content. */
export const FooterBackgroundGradient = () => {
  return (
    <div
      className="absolute inset-0 z-0"
      aria-hidden="true"
      style={{
        background:
          "radial-gradient(125% 125% at 50% 10%, #050d2199 40%, #1b4be033 100%)",
      }}
    />
  );
};

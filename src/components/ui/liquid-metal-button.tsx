"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  getShaderColorFromString,
  liquidMetalFragmentShader,
  LiquidMetalShapes,
  ShaderFitOptions,
  ShaderMount,
} from "@paper-design/shaders";
import { cn } from "@/lib/utils";

/**
 * Liquid-metal CTA, adapted from the 21st.dev component.
 *
 * Corrections against @paper-design/shaders 0.0.80, whose API differs from the
 * snippet:
 *  - Teardown calls `dispose()`, not `destroy()`. The original used
 *    `shaderMount.current?.destroy()`, which optional-chains away to a no-op —
 *    so every unmount leaked a WebGL context. Browsers cap those at roughly a
 *    dozen, so it would eventually stop rendering.
 *  - The uniform set was incomplete: u_colorBack, u_colorTint, u_isImage,
 *    u_image and the whole ShaderSizingUniforms block are required.
 *
 * Product changes:
 *  - Sizes to its label instead of a hard-coded 142×46px. Our CTAs read
 *    "Book a Free Demo" / "Explore our services", which overflowed the fixed
 *    width with `white-space: nowrap`.
 *  - Renders a real <Link> when given href, so CTAs stay crawlable. The source
 *    was a JS-onClick <button>, which is wrong for a marketing call to action.
 *  - Restores a focus ring; the source set `outline: none` with no replacement,
 *    leaving keyboard users with no visible focus.
 *  - Tinted to the brand blue rather than grey chrome, and the shader only
 *    mounts once scrolled into view, to keep WebGL contexts down.
 */
interface LiquidMetalButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  viewMode?: "text" | "icon";
  className?: string;
}

export function LiquidMetalButton({
  label = "Get Started",
  href,
  onClick,
  viewMode = "text",
  className,
}: LiquidMetalButtonProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const shaderRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<ShaderMount | null>(null);
  const rippleId = useRef(0);
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    const host = hostRef.current;
    const target = shaderRef.current;
    if (!host || !target) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const baseSpeed = reduced ? 0 : 0.6;

    const start = () => {
      if (mountRef.current) return;
      try {
        mountRef.current = new ShaderMount(
          target,
          liquidMetalFragmentShader,
          {
            u_colorBack: getShaderColorFromString("#050d28"),
            u_colorTint: getShaderColorFromString("#2f6bff"),
            u_image: undefined,
            u_isImage: false,
            u_repetition: 4,
            u_softness: 0.5,
            u_shiftRed: 0.3,
            u_shiftBlue: 0.3,
            u_distortion: 0,
            u_contour: 0,
            u_angle: 45,
            u_shape: LiquidMetalShapes.circle,
            // ShaderSizingUniforms — omitted by the snippet, required here.
            u_fit: ShaderFitOptions.cover,
            u_scale: 8,
            u_rotation: 0,
            u_originX: 0.5,
            u_originY: 0.5,
            u_offsetX: 0.1,
            u_offsetY: -0.1,
            u_worldWidth: 0,
            u_worldHeight: 0,
          },
          undefined,
          baseSpeed,
        );
      } catch (error) {
        // No WebGL (or context limit hit) — the CSS gradient underneath stands in.
        console.warn("Liquid metal shader unavailable, falling back to gradient:", error);
      }
    };

    // Only spin up a GL context once the button is actually on screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            start();
            observer.disconnect();
          }
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(host);

    return () => {
      observer.disconnect();
      mountRef.current?.dispose();
      mountRef.current = null;
    };
  }, []);

  const setSpeed = (value: number) => mountRef.current?.setSpeed?.(value);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setSpeed(2.4);
    window.setTimeout(() => setSpeed(0.6), 300);

    const rect = event.currentTarget.getBoundingClientRect();
    const ripple = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      id: rippleId.current++,
    };
    setRipples((prev) => [...prev, ripple]);
    window.setTimeout(
      () => setRipples((prev) => prev.filter((r) => r.id !== ripple.id)),
      600,
    );

    onClick?.();
  };

  const shell = cn(
    "group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full p-[2px]",
    "bg-gradient-to-b from-brand-400/60 to-navy-950 shadow-[0_10px_30px_-10px_rgb(5_13_40/0.9)]",
    "transition-transform duration-200 active:scale-[0.98]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-400",
    className,
  );

  const inner = (
    <>
      {/* Shader fills the shell and shows through as the metallic rim. */}
      <span
        ref={shaderRef}
        aria-hidden="true"
        className="shader-pill absolute inset-0 -z-10 rounded-full"
      />
      <span
        className={cn(
          "relative flex items-center justify-center gap-2 rounded-full",
          "bg-gradient-to-b from-[#141b3d] to-[#050d28] text-white",
          "transition-colors duration-300 group-hover:from-[#1b2450] group-hover:to-[#07112f]",
          viewMode === "icon" ? "size-11" : "px-6 py-3 text-sm font-semibold",
        )}
      >
        {viewMode === "icon" ? (
          <Sparkles size={16} className="text-electric-300" />
        ) : (
          <span className="whitespace-nowrap drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            {label}
          </span>
        )}
      </span>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="metal-ripple"
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
    </>
  );

  return (
    <div ref={hostRef} className="inline-block">
      {href ? (
        <Link
          href={href}
          aria-label={label}
          onClick={handleClick}
          onMouseEnter={() => setSpeed(1)}
          onMouseLeave={() => setSpeed(0.6)}
          className={shell}
        >
          {inner}
        </Link>
      ) : (
        <button
          type="button"
          aria-label={label}
          onClick={handleClick}
          onMouseEnter={() => setSpeed(1)}
          onMouseLeave={() => setSpeed(0.6)}
          className={cn(shell, "cursor-pointer")}
        >
          {inner}
        </button>
      )}
    </div>
  );
}

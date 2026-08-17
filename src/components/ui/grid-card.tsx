import React from "react";
import { cn } from "@/lib/utils";
import { GridPattern } from "@/components/ui/grid-pattern";

/**
 * Card with a skewed grid backdrop that lifts on hover.
 *
 * The upstream version called Math.random() during render to scatter the
 * highlighted squares, which makes the server and client markup disagree and
 * throws a hydration mismatch under Next. The scatter is derived from a `seed`
 * string instead, so it stays varied per card but identical on both sides.
 * The conic accent is recoloured from the source's red/purple to the brand ramp.
 */
export function GridCard({
  className,
  children,
  seed = "",
  ...props
}: React.ComponentProps<"div"> & { seed?: string }) {
  return (
    <div
      className={cn(
        "group bg-navy-900/40 relative isolate z-0 flex h-full flex-col justify-between overflow-hidden rounded-sm border border-white/10 px-5 py-4 transition-colors duration-75",
        className,
      )}
      {...props}
    >
      <div className="absolute inset-0">
        <div className="absolute -inset-[25%] -skew-y-12 [mask-image:linear-gradient(225deg,black,transparent)]">
          <GridPattern
            width={30}
            height={30}
            x={0}
            y={0}
            squares={patternFromSeed(seed, 5)}
            className="absolute inset-0 size-full translate-y-2 fill-white/[0.06] stroke-white/[0.08] transition-transform duration-150 ease-out group-hover:translate-y-0"
          />
        </div>
        <div
          className={cn(
            "absolute -inset-[10%] opacity-0 blur-[50px] transition-opacity duration-150 group-hover:opacity-25",
            "bg-[conic-gradient(#7314d4_0deg,#1b4be0_120deg,#00c2ff_220deg,#7314d4_360deg)]",
          )}
        />
      </div>
      {children}
    </div>
  );
}

/** Deterministic stand-in for Math.random() — same seed always yields the same scatter. */
function patternFromSeed(seed: string, length: number): [x: number, y: number][] {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Array.from({ length }, (_, i) => {
    hash = Math.imul(hash ^ (i + 1), 16777619);
    const a = (hash >>> 8) % 4;
    const b = (hash >>> 16) % 6;
    return [a + 7, b + 1];
  });
}

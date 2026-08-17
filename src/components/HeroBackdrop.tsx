/**
 * Animated hero backdrop — concentric rings carrying orbiting nodes, echoing
 * the constellation network in the ORNITHOAI bird mark.
 *
 * Deliberately pure SVG + CSS keyframes: no canvas, no WebGL, no JavaScript, so
 * it costs nothing on the client and renders on the server. Rotation speeds are
 * very slow and alternate direction per ring, which reads as drift rather than
 * spin. The global prefers-reduced-motion rule in globals.css freezes it.
 */

type Ring = {
  /** Radius in viewBox units. */
  r: number;
  /** Seconds for a full revolution — slower on the outer rings. */
  duration: number;
  direction: "cw" | "ccw";
  /** Degrees around the ring where a node sits. */
  nodes: number[];
  /** Node colour, alternating across the brand ramp. */
  tone: string;
};

const CENTER = 500;

const RINGS: Ring[] = [
  { r: 140, duration: 150, direction: "cw", nodes: [12, 140, 264], tone: "var(--color-electric-400)" },
  { r: 218, duration: 190, direction: "ccw", nodes: [58, 200, 322], tone: "var(--color-brand-400)" },
  { r: 296, duration: 230, direction: "cw", nodes: [30, 176, 250, 340], tone: "var(--color-electric-400)" },
  { r: 378, duration: 280, direction: "ccw", nodes: [95, 214, 300], tone: "var(--color-violet-400)" },
  { r: 462, duration: 340, direction: "cw", nodes: [45, 160, 292], tone: "var(--color-brand-400)" },
];

function nodePosition(radius: number, degrees: number) {
  const radians = (degrees * Math.PI) / 180;
  return {
    cx: CENTER + radius * Math.cos(radians),
    cy: CENTER + radius * Math.sin(radians),
  };
}

export function HeroBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Drifting colour wash behind the rings. */}
      <div className="drift absolute top-1/2 left-1/2 size-[46rem] -translate-1/2 rounded-full bg-brand-600/20 blur-3xl" />
      <div className="drift-slow absolute top-1/3 left-1/4 size-[30rem] rounded-full bg-violet-600/15 blur-3xl" />
      <div className="drift-slow absolute right-1/5 bottom-0 size-[26rem] rounded-full bg-electric-500/10 blur-3xl" />

      <svg
        viewBox="0 0 1000 1000"
        className="absolute top-1/2 left-1/2 h-[130vh] w-[130vh] max-w-none -translate-1/2"
        fill="none"
      >
        <defs>
          <radialGradient id="hero-ring-fade" cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="white" stopOpacity="0.9" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="hero-ring-mask">
            <rect width="1000" height="1000" fill="url(#hero-ring-fade)" />
          </mask>
        </defs>

        <g mask="url(#hero-ring-mask)">
          {RINGS.map((ring) => (
            <g
              key={ring.r}
              className={`orbit ${ring.direction === "cw" ? "orbit-cw" : "orbit-ccw"}`}
              style={{ animationDuration: `${ring.duration}s` }}
            >
              <circle
                cx={CENTER}
                cy={CENTER}
                r={ring.r}
                stroke="currentColor"
                strokeWidth="1"
                className="text-white/10"
              />
              {ring.nodes.map((angle) => {
                const { cx, cy } = nodePosition(ring.r, angle);
                return (
                  <g key={angle}>
                    {/* Soft halo, then the node itself. */}
                    <circle cx={cx} cy={cy} r="9" fill={ring.tone} opacity="0.18" />
                    <circle cx={cx} cy={cy} r="3" fill={ring.tone} opacity="0.85" />
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

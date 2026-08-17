/**
 * Inline stroke icons — kept local so the site ships no icon-library payload.
 * All paths are drawn on a 24×24 grid and inherit `currentColor`.
 */

export type IconName =
  | "ai"
  | "school"
  | "web"
  | "mobile"
  | "cloud"
  | "shield"
  | "design"
  | "megaphone"
  | "attendance"
  | "exam"
  | "transport"
  | "fees"
  | "parent"
  | "staff"
  | "mail"
  | "phone"
  | "pin"
  | "arrow"
  | "check"
  | "menu"
  | "close"
  | "globe"
  | "clock"
  | "sparkle"
  | "code"
  | "database"
  | "model"
  | "workflow"
  | "plug"
  | "rocket";

const paths: Record<IconName, React.ReactNode> = {
  ai: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2.5" />
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.5 5.5 8 8M18.5 5.5 16 8M5.5 18.5 8 16M18.5 18.5 16 16" />
    </>
  ),
  school: (
    <>
      <path d="M3 9.5 12 5l9 4.5-9 4.5-9-4.5Z" />
      <path d="M7 11.7V16c0 1.4 2.2 2.6 5 2.6s5-1.2 5-2.6v-4.3" />
      <path d="M20 10.2V15" />
    </>
  ),
  web: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
      <path d="M3 9h18" />
      <path d="m10 12.5-2 2 2 2M14 12.5l2 2-2 2" />
    </>
  ),
  mobile: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18.5a4 4 0 0 1-.6-7.96 5.5 5.5 0 0 1 10.7-1.2A4.2 4.2 0 0 1 17.5 18.5H7Z" />
      <path d="M12 15.5v-4M12 11.5l-1.6 1.6M12 11.5l1.6 1.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8 4.8 5.8v5.4c0 4.4 3 8.4 7.2 9.9 4.2-1.5 7.2-5.5 7.2-9.9V5.8L12 2.8Z" />
      <path d="M9.6 12.1 11.3 14l3.4-3.6" />
    </>
  ),
  design: (
    <>
      <path d="M4 20c0-2 1-3.2 2.6-3.7l2.4 2.4C8.5 20.3 6.3 21 4 20Z" />
      <path d="m9 18.7 9.6-9.6a2.4 2.4 0 0 0 0-3.4l-.3-.3a2.4 2.4 0 0 0-3.4 0L5.3 15" />
      <path d="m13.5 7.5 3 3" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10.5v3a1.5 1.5 0 0 0 1.5 1.5H8l6.5 4V6.5L8 10.5H5.5A1.5 1.5 0 0 0 4 12" />
      <path d="M18 9.5a3.5 3.5 0 0 1 0 5" />
      <path d="M8 15v4.5" />
    </>
  ),
  attendance: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="m9 14 1.8 1.8L15 12" />
    </>
  ),
  exam: (
    <>
      <path d="M6 3.5h9l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19V5a1.5 1.5 0 0 1 1-1.5Z" />
      <path d="M14.5 3.5v4.5H19" />
      <path d="M8.5 13h7M8.5 16.5h4.5" />
    </>
  ),
  transport: (
    <>
      <rect x="4" y="4.5" width="16" height="11.5" rx="2.5" />
      <path d="M4 11h16" />
      <circle cx="8" cy="19" r="1.6" />
      <circle cx="16" cy="19" r="1.6" />
    </>
  ),
  fees: (
    <>
      <ellipse cx="12" cy="6.5" rx="7" ry="2.8" />
      <path d="M5 6.5v11c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-11" />
      <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
    </>
  ),
  parent: (
    <>
      <circle cx="8.5" cy="8" r="3" />
      <circle cx="16.5" cy="9.5" r="2.3" />
      <path d="M3.5 19.5c0-2.8 2.2-4.8 5-4.8s5 2 5 4.8" />
      <path d="M15 14.9c2.7-.4 5.5 1.3 5.5 4.6" />
    </>
  ),
  staff: (
    <>
      <circle cx="12" cy="8" r="3.3" />
      <path d="M5 20c0-3.4 3.1-5.8 7-5.8s7 2.4 7 5.8" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 5.5L20 7" />
    </>
  ),
  phone: (
    <path d="M6.4 3.5h2.2l1.6 4-1.9 1.4a12 12 0 0 0 5.3 5.3l1.4-1.9 4 1.6v2.2a2.4 2.4 0 0 1-2.6 2.4A15.5 15.5 0 0 1 4 6.1a2.4 2.4 0 0 1 2.4-2.6Z" />
  ),
  pin: (
    <>
      <path d="M12 21s6.5-5.4 6.5-10.2a6.5 6.5 0 1 0-13 0C5.5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.6" r="2.5" />
    </>
  ),
  arrow: <path d="M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M3.4 12h17.2" />
      <path d="M12 3.4c2.2 2.4 3.4 5.4 3.4 8.6S14.2 18.2 12 20.6c-2.2-2.4-3.4-5.4-3.4-8.6S9.8 5.8 12 3.4Z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7v5.3l3.4 2" />
    </>
  ),
  sparkle: (
    <path d="M12 3.5l1.9 4.9 4.9 1.9-4.9 1.9L12 17.1l-1.9-4.9-4.9-1.9 4.9-1.9L12 3.5Z" />
  ),
  code: <path d="m9 7-5 5 5 5M15 7l5 5-5 5M13.5 4.5l-3 15" />,
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7.5" ry="3" />
      <path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6" />
      <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
    </>
  ),
  model: (
    <>
      <rect x="8" y="8" width="8" height="8" rx="2" />
      <path d="M10 3v3M14 3v3M10 18v3M14 18v3M3 10h3M3 14h3M18 10h3M18 14h3" />
    </>
  ),
  workflow: (
    <>
      <rect x="3" y="3.5" width="7" height="6" rx="1.6" />
      <rect x="14" y="14.5" width="7" height="6" rx="1.6" />
      <path d="M6.5 9.5v5a3 3 0 0 0 3 3H14" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3v5M15 3v5" />
      <path d="M6.5 8h11v3a5.5 5.5 0 0 1-11 0V8Z" />
      <path d="M12 16.5V21" />
    </>
  ),
  rocket: (
    <>
      <path d="M13.5 3.5c3.5 1 6 4.5 6.5 9l-4 4c-4.5-.5-8-3-9-6.5l6.5-6.5Z" />
      <circle cx="14.5" cy="9.5" r="1.6" />
      <path d="M8.5 15.5 5 19M7 13l-2.5 1.5M11 17l-1.5 2.5" />
    </>
  ),
};

export function Icon({
  name,
  className = "size-6",
  strokeWidth = 1.6,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  const solid = name === "phone" || name === "sparkle";
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={solid ? "currentColor" : "none"}
      stroke={solid ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

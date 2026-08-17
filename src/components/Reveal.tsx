"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades its children up as they scroll into view, once.
 *
 * Children are passed through untouched, so everything inside stays a server
 * component — only this wrapper ships to the browser. The reduced-motion and
 * no-scripting fallbacks live in globals.css alongside the `.reveal` styles.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Older browsers just get the content, unanimated. Written straight to the
    // DOM rather than through state — this is a one-off fallback, and setting
    // state from an effect body would trigger a cascading render.
    if (typeof IntersectionObserver === "undefined") {
      el.dataset.visible = "true";
      return;
    }

    // The bottom margin extends the root box *below* the viewport so a block
    // starts fading in just before it scrolls into view. Without that lead-in a
    // fast scroll lands on content that is still at opacity 0.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px 15% 0px", threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      data-visible={visible}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

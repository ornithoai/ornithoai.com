"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Animated bento grid, adapted from the 21st.dev bento-product-features.
 *
 * Changes from the source:
 *  - Imports from `motion/react` rather than `framer-motion`. This project
 *    already ships `motion` (framer-motion's successor, same API); adding
 *    framer-motion would bundle a second copy of the same library.
 *  - Animates on scroll into view instead of on mount. The source used
 *    `animate="visible"`, so a grid placed below the fold finished its entrance
 *    before the visitor ever reached it.
 *  - Honours prefers-reduced-motion.
 */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 100, damping: 14 },
  },
};

interface BentoGridShowcaseProps {
  /** Tall card down the left, spanning all three rows. */
  integration: React.ReactNode;
  /** Top middle. */
  trackers: React.ReactNode;
  /** Top right. */
  statistic: React.ReactNode;
  /** Middle middle. */
  focus: React.ReactNode;
  /** Middle right. */
  productivity: React.ReactNode;
  /** Wide card across the bottom two columns. */
  shortcuts: React.ReactNode;
  className?: string;
}

export const BentoGridShowcase = ({
  integration,
  trackers,
  statistic,
  focus,
  productivity,
  shortcuts,
  className,
}: BentoGridShowcaseProps) => {
  const reduceMotion = useReducedMotion();

  const slots: Array<{ node: React.ReactNode; span: string }> = [
    { node: integration, span: "md:col-span-1 md:row-span-3" },
    { node: trackers, span: "md:col-span-1 md:row-span-1" },
    { node: statistic, span: "md:col-span-1 md:row-span-1" },
    { node: focus, span: "md:col-span-1 md:row-span-1" },
    { node: productivity, span: "md:col-span-1 md:row-span-1" },
    { node: shortcuts, span: "md:col-span-2 md:row-span-1" },
  ];

  return (
    <motion.section
      variants={containerVariants}
      initial={reduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      className={cn(
        "grid w-full grid-cols-1 gap-6 md:grid-cols-3 md:grid-rows-3",
        "auto-rows-[minmax(180px,auto)]",
        className,
      )}
    >
      {slots.map((slot, i) => (
        <motion.div key={i} variants={itemVariants} className={slot.span}>
          {slot.node}
        </motion.div>
      ))}
    </motion.section>
  );
};

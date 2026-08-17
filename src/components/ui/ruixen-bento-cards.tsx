import React from "react";
import { cn } from "@/lib/utils";

/**
 * Bento grid of dashed cards with corner plus-marks, adapted from the 21st.dev
 * ruixen-bento-cards.
 *
 * Changes from the source:
 *  - Every card was wrapped in `<Link href="https://ruixen.com/?utm_source=...">`.
 *    That is the component author's own marketing backlink — it would have sent
 *    our visitors off-site from five cards on the page, and it nested headings
 *    inside an anchor. Removed.
 *  - Recoloured from zinc/gray to the brand palette, and the `dark:` variants
 *    dropped: this site sets tone explicitly per section rather than toggling a
 *    dark class, so those rules would never have fired.
 *  - Takes its content as props instead of a hard-coded array, and the unused
 *    `next/image` import is gone.
 *
 * Expects five items — the grid spans are tuned for that shape.
 */
export type BentoItem = {
  title: string;
  description: string;
};

const PlusIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    width={22}
    height={22}
    strokeWidth="1"
    stroke="currentColor"
    aria-hidden="true"
    className={cn("size-5 text-brand-600/50", className)}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
  </svg>
);

const CornerPlusIcons = () => (
  <>
    <PlusIcon className="absolute -top-2.5 -left-2.5" />
    <PlusIcon className="absolute -top-2.5 -right-2.5" />
    <PlusIcon className="absolute -bottom-2.5 -left-2.5" />
    <PlusIcon className="absolute -bottom-2.5 -right-2.5" />
  </>
);

const PlusCard: React.FC<{
  className?: string;
  title: string;
  description: string;
}> = ({ className = "", title, description }) => (
  <div
    className={cn(
      "relative flex min-h-[200px] flex-col justify-between rounded-lg border border-dashed border-navy-950/25 bg-white p-6",
      "transition-colors duration-300 hover:border-brand-600/50 hover:bg-brand-50/40",
      className,
    )}
  >
    <CornerPlusIcons />
    <div className="relative z-10 space-y-2">
      <h3 className="font-display text-xl font-semibold text-navy-950">{title}</h3>
      <p className="leading-relaxed text-navy-950/65">{description}</p>
    </div>
  </div>
);

export default function RuixenBentoCards({
  items,
  heading,
  lead,
}: {
  items: BentoItem[];
  heading: string;
  lead: string;
}) {
  const [first, second, third, fourth, fifth] = items;

  return (
    <div>
      <div className="grid auto-rows-auto grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {first && <PlusCard {...first} className="lg:col-span-3 lg:row-span-2" />}
        {second && <PlusCard {...second} className="lg:col-span-2 lg:row-span-2" />}
        {third && <PlusCard {...third} className="lg:col-span-4 lg:row-span-1" />}
        {fourth && <PlusCard {...fourth} className="lg:col-span-2 lg:row-span-1" />}
        {fifth && <PlusCard {...fifth} className="lg:col-span-2 lg:row-span-1" />}
      </div>

      {/* Right-aligned closing statement, tucked up beside the last row. */}
      <div className="mt-8 ml-auto max-w-2xl text-right lg:-mt-20">
        <h2 className="font-display mb-4 text-3xl leading-tight font-semibold tracking-tight text-balance text-navy-950 md:text-5xl">
          {heading}
        </h2>
        <p className="text-lg leading-relaxed text-pretty text-navy-950/60">{lead}</p>
      </div>
    </div>
  );
}

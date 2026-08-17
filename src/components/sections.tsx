import { Icon } from "./Icon";
import { Button, Cell, CellGrid, Container, Eyebrow, Section } from "./ui";
import { LiquidMetalButton } from "./ui/liquid-metal-button";
import { site, stats } from "@/lib/site";

/** Navy banner used at the top of every page except home. */
export function PageHero({
  eyebrow,
  title,
  highlight,
  lead,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  lead: string;
}) {
  return (
    <section className="mesh-dots relative overflow-hidden border-b border-white/12 bg-navy-950">
      <div className="mesh-bg absolute inset-0 opacity-90" aria-hidden="true" />
      <div
        className="absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl"
        aria-hidden="true"
      />
      <Container tone="dark" className="relative py-20 lg:py-28">
        <div className="flex max-w-3xl flex-col items-start gap-6">
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
          <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.5rem]">
            {title} {highlight ? <span className="text-electric-400">{highlight}</span> : null}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-pretty text-white/65">{lead}</p>
        </div>
      </Container>
    </section>
  );
}

/** Stat cells divided by the page's hairline grid. */
export function StatsBar({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <Section tone={tone} containerClassName="py-16 lg:py-20">
      <CellGrid tone={tone}>
        {stats.map((stat) => (
          <Cell key={stat.label} tone={tone} className="flex flex-col gap-5 p-6 sm:gap-10 sm:p-7">
            <span
              className={`font-display text-4xl font-semibold tracking-tight lg:text-5xl ${
                tone === "dark" ? "text-white" : "text-navy-950"
              }`}
            >
              {stat.value}
            </span>
            <span
              className={`text-sm ${tone === "dark" ? "text-white/55" : "text-navy-950/55"}`}
            >
              {stat.label}
            </span>
          </Cell>
        ))}
      </CellGrid>
    </Section>
  );
}

/** Closing conversion band, repeated at the foot of every page. */
export function CtaBand({
  title = "Let's Build Your Next Digital Product Together",
  lead = "Tell us what you're trying to achieve. We'll come back with a clear plan, a timeline and a fixed quote — no obligation.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="mesh-dots relative overflow-hidden border-b border-white/12 bg-navy-950">
      <div
        className="absolute -top-32 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-brand-600/25 blur-3xl"
        aria-hidden="true"
      />
      <Container tone="dark" className="relative py-20 text-center lg:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
          <Eyebrow tone="dark">Ready when you are</Eyebrow>
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="text-lg leading-relaxed text-pretty text-white/65">{lead}</p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <LiquidMetalButton href="/contact" label="Book a Free Demo" />
            <Button href={`mailto:${site.email}`} variant="ghost" size="lg">
              <Icon name="mail" className="size-4" />
              {site.email}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

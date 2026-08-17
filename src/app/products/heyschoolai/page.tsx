import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/Icon";
import { CtaBand } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { BentoGridShowcase } from "@/components/ui/bento-product-features";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import {
  Button,
  Cell,
  CellGrid,
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";
import {
  heySchoolAiFeatures,
  heySchoolBadges,
  heySchoolCopilot,
  heySchoolModuleGroups,
  heySchoolStats,
  products,
} from "@/lib/site";

const product = products.find((p) => p.slug === "heyschoolai")!;

export const metadata: Metadata = {
  title: "HeySchoolAI — AI school management",
  description: product.summary,
};

/** Tall left slot: the Command Centre, with the headline numbers inside it. */
function CommandCentreCard() {
  return (
    <Card className="flex h-full flex-col justify-between bg-navy-950 text-white">
      <div className="p-6">
        <span className="text-electric-400">
          <Icon name="workflow" className="size-8" strokeWidth={1.5} />
        </span>
        <CardTitle className="mt-5 text-xl text-white">Command Centre</CardTitle>
        <CardDescription className="mt-2 text-white/60">
          The whole school on one screen — students, attendance, fees collected and open
          issues, live. Every branch side by side in the Group Cockpit.
        </CardDescription>
      </div>
      <div className="grid grid-cols-2 gap-px border-t border-white/12 bg-white/12">
        {heySchoolStats.map((stat) => (
          <div key={stat.label} className="bg-navy-950 p-5">
            <span className="font-display text-2xl font-semibold text-white">{stat.value}</span>
            <p className="mt-1 text-xs leading-snug text-white/50">{stat.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

/** Big-number slot. */
function ModulesStatCard() {
  return (
    <Card className="relative h-full w-full overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.12]"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(var(--color-navy-950) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <CardContent className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center">
        <span className="font-display text-6xl font-semibold text-navy-950">25</span>
        <p className="mt-2 text-sm text-navy-950/55">connected modules, one login</p>
      </CardContent>
    </Card>
  );
}

/** Remaining slots, driven by heySchoolAiFeatures. */
function FeatureCard({ index, wide = false }: { index: number; wide?: boolean }) {
  const feature = heySchoolAiFeatures[index];
  return (
    <Card className="h-full transition-colors duration-300 hover:border-brand-600/40 hover:bg-brand-50/40">
      <CardContent
        className={`flex h-full flex-col p-6 ${wide ? "justify-center gap-3 md:flex-row md:items-center md:justify-between md:gap-8" : "justify-between gap-4"}`}
      >
        <div className={wide ? "max-w-md" : undefined}>
          <span className="text-brand-600">
            <Icon name={feature.icon as IconName} className="size-7" strokeWidth={1.5} />
          </span>
          <CardTitle className="mt-4 text-lg">{feature.title}</CardTitle>
        </div>
        <CardDescription className={wide ? "max-w-md md:text-right" : undefined}>
          {feature.blurb}
        </CardDescription>
      </CardContent>
    </Card>
  );
}

export default function HeySchoolAiPage() {
  return (
    <>
      {/* Hero */}
      <section className="mesh-dots relative overflow-hidden border-b border-white/12 bg-navy-950">
        <div className="mesh-bg absolute inset-0 opacity-90" aria-hidden="true" />
        <div
          className="absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-brand-600/20 blur-3xl"
          aria-hidden="true"
        />
        <Container tone="dark" className="relative py-20 lg:py-28">
          <div className="flex max-w-3xl flex-col items-start gap-6">
            <Eyebrow tone="dark">Our flagship product</Eyebrow>
            <h1 className="font-display text-4xl leading-[1.08] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.5rem]">
              HeySchoolAI — run your entire school.{" "}
              <span className="text-electric-400">Then just ask.</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-pretty text-white/65">
              {product.summary}
            </p>

            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button href={product.external} variant="gold" size="lg" target="_blank" rel="noreferrer">
                Explore the live product
                <Icon name="arrow" className="size-4" strokeWidth={2.2} />
              </Button>
              <Button href="/contact" variant="ghost" size="lg">
                Book a demo
              </Button>
            </div>

            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {heySchoolBadges.map((badge) => (
                <li key={badge} className="flex items-center gap-2 text-sm text-white/55">
                  <Icon name="check" className="size-4 text-electric-400" strokeWidth={2.4} />
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Headline numbers */}
      <Section containerClassName="py-16 lg:py-20">
        <CellGrid>
          {heySchoolStats.map((stat) => (
            <Cell key={stat.label} className="flex flex-col gap-5 p-6 sm:gap-10 sm:p-7">
              <span className="font-display text-4xl font-semibold tracking-tight text-navy-950 lg:text-5xl">
                {stat.value}
              </span>
              <span className="text-sm text-navy-950/55">{stat.label}</span>
            </Cell>
          ))}
        </CellGrid>
      </Section>

      {/* The Copilot — the thing that makes it different. */}
      <Section tone="dark" containerClassName="py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <div className="flex flex-col items-start gap-6">
            <Eyebrow tone="dark">The Copilot</Eyebrow>
            <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
              {heySchoolCopilot.title}
            </h2>
            <p className="max-w-lg text-lg leading-relaxed text-pretty text-white/65">
              {heySchoolCopilot.blurb}
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {heySchoolCopilot.guarantees.map((guarantee) => (
                <li key={guarantee.label} className="text-sm text-white/55">
                  <span className="font-semibold text-electric-400">{guarantee.label}</span>{" "}
                  · {guarantee.detail}
                </li>
              ))}
            </ul>
          </div>

          <Reveal>
            <p className="text-xs font-semibold tracking-[0.14em] text-white/40 uppercase">
              Try asking
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {heySchoolCopilot.examples.map((example) => (
                <li
                  key={example}
                  className="rounded-xl border border-white/12 bg-white/5 px-5 py-4 text-sm text-white/75 transition-colors hover:border-electric-400/40 hover:bg-white/10"
                >
                  {example}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Where AI does the work, as a bento. */}
      <Section containerClassName="py-20 lg:py-28">
        <SectionHeading
          eyebrow="AI that works, not just talks"
          title="Where the AI does"
          highlight="the actual job"
          lead="Not a chatbot bolted onto a dashboard. Each of these replaces work someone was doing by hand."
        />

        <div className="mt-14">
          <BentoGridShowcase
            integration={<CommandCentreCard />}
            trackers={<FeatureCard index={0} />}
            statistic={<ModulesStatCard />}
            focus={<FeatureCard index={1} />}
            productivity={<FeatureCard index={2} />}
            shortcuts={<FeatureCard index={3} wide />}
          />
        </div>
      </Section>

      {/* All 25 modules. */}
      <Section tone="dark" containerClassName="py-20 lg:py-28">
        <SectionHeading
          eyebrow="The platform"
          title="One login."
          highlight="Your whole school."
          tone="dark"
          lead="25 deeply-connected modules — not 15 separate tools you have to stitch together yourself."
        />

        <div className="mt-14 flex flex-col gap-10">
          {heySchoolModuleGroups.map((group) => (
            <Reveal key={group.group}>
              <div className="flex items-center gap-3">
                <span className="text-electric-400">
                  <Icon name={group.icon as IconName} className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{group.group}</h3>
                <span className="text-xs text-white/40">
                  {group.modules.length} module{group.modules.length === 1 ? "" : "s"}
                </span>
              </div>

              <CellGrid tone="dark" className="mt-5" cols="sm:grid-cols-2 lg:grid-cols-4">
                {group.modules.map((module) => (
                  <Cell
                    key={module.name}
                    tone="dark"
                    className="flex flex-col gap-1.5 p-5 hover:bg-white/5"
                  >
                    <span className="font-display text-sm font-semibold text-white">
                      {module.name}
                    </span>
                    <span className="text-xs leading-relaxed text-white/50">{module.detail}</span>
                  </Cell>
                ))}
              </CellGrid>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Go and look at it. */}
      <Section containerClassName="py-16 lg:py-20">
        <Reveal className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl leading-tight font-semibold tracking-tight text-balance text-navy-950 sm:text-3xl">
              Go and have a look for yourself
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-pretty text-navy-950/60">
              The product site is open — walk through the modules, the Copilot and the pricing
              without talking to anyone first.
            </p>
          </div>
          <Button
            href={product.external}
            size="lg"
            className="shrink-0"
            target="_blank"
            rel="noreferrer"
          >
            Visit HeySchoolAI
            <Icon name="arrow" className="size-4" strokeWidth={2.2} />
          </Button>
        </Reveal>
      </Section>

      <CtaBand
        title="Ready to run your school with AI?"
        lead="Tell us your number of students, branches and boards, and we'll set up a sandbox on your own structure."
      />
    </>
  );
}

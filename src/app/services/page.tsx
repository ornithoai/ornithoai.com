import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { CtaBand, PageHero } from "@/components/sections";
import {
  Button,
  Cell,
  CellGrid,
  CheckList,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";
import { processSteps, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI solutions, school ERP, web and mobile app development, cloud, cybersecurity, UI/UX design and digital marketing — delivered by ORNITHOAI Soft Tech, Hyderabad.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Eight practices."
        highlight="One accountable team."
        lead="Most agencies hand you off between vendors. We keep strategy, design, engineering and growth under one roof — so nothing gets lost between them."
      />

      {/* Quick jump list, doubles as an overview of the full offering. */}
      <Section containerClassName="py-8">
        <ul className="flex flex-wrap justify-center gap-x-7 gap-y-3">
          {services.map((service) => (
            <li key={service.slug}>
              <a
                href={`#${service.slug}`}
                className="flex items-center gap-2 text-sm font-medium text-navy-950/60 transition-colors hover:text-brand-600"
              >
                <Icon name={service.icon as IconName} className="size-4" />
                {service.title}
              </a>
            </li>
          ))}
        </ul>
      </Section>

      {/* Alternating split rows, one per practice. */}
      {services.map((service, i) => (
        <Section key={service.slug} id={service.slug} containerClassName="scroll-mt-20 py-16 lg:py-20">
          <Reveal className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className={i % 2 === 1 ? "lg:order-2" : undefined}>
              <Eyebrow>
                {String(i + 1).padStart(2, "0")} — {service.title}
              </Eyebrow>
              <h2 className="font-display mt-5 text-2xl leading-tight font-semibold tracking-tight text-balance text-navy-950 sm:text-3xl lg:text-4xl">
                {service.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pretty text-navy-950/60">
                {service.detail}
              </p>
              <Button href="/contact" variant="outline" className="mt-7">
                Discuss your project
                <Icon name="arrow" className="size-4" strokeWidth={2.2} />
              </Button>
            </div>

            <div className={i % 2 === 1 ? "lg:order-1" : undefined}>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-navy-950/40 uppercase">
                What we deliver
              </h3>
              <div className="mt-5">
                <CheckList items={service.points} />
              </div>
            </div>
          </Reveal>
        </Section>
      ))}

      <Section tone="dark" containerClassName="py-20 lg:py-28">
        <SectionHeading
          eyebrow="How we work"
          title="Four steps from idea to"
          highlight="live"
          tone="dark"
          lead="Whichever service you engage us for, the shape of the work is the same."
        />
        <CellGrid tone="dark" className="mt-14">
          {processSteps.map((step, i) => (
            <Cell key={step.title} tone="dark" className="flex flex-col gap-5 p-6 sm:gap-10 sm:p-7">
              <span className="font-display text-4xl font-semibold text-white/20">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-white/60">{step.blurb}</p>
              </div>
            </Cell>
          ))}
        </CellGrid>
      </Section>

      <CtaBand />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { Icon, type IconName } from "@/components/Icon";
import { CtaBand, PageHero, StatsBar } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { Cell, CellGrid, Section, SectionHeading } from "@/components/ui";
import RuixenBentoCards from "@/components/ui/ruixen-bento-cards";
import { services, trustBadges, values } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Founded in Hyderabad, ORNITHOAI Soft Tech Pvt Ltd is a fast-growing technology company transforming businesses with mobile, web, AI and digital marketing solutions.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A Hyderabad team building"
        highlight="software that pays for itself"
        lead="ORNITHOAI Soft Tech Pvt Ltd is a fast-growing technology company transforming businesses with cutting-edge mobile, web and software solutions."
      />

      <StatsBar />

      <Section containerClassName="py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Our story"
              title="Founded in Hyderabad,"
              highlight="built for growing businesses"
            />
            <Reveal className="mt-6 flex flex-col gap-5 text-lg leading-relaxed text-pretty text-navy-950/60" delay={80}>
              <p>
                ORNITHOAI Soft Tech Pvt Ltd started with a straightforward observation: most
                businesses don&rsquo;t need more software, they need the right software.
                Off-the-shelf tools force you to change how you work; generic agencies hand
                you something that looks good and breaks in month three.
              </p>
              <p>
                Our mission is to provide customized, industry-focused technology that boosts
                efficiency, increases reach and drives measurable results. That means we start
                with your process, not our template — and we stay on after launch, because
                software that nobody maintains stops being an asset.
              </p>
              <p>
                Today we work across AI, ERP, web, mobile, cloud, security, design and digital
                marketing, with an experienced in-house team and 24×7 support behind every
                engagement.
              </p>
            </Reveal>

            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              {trustBadges.map((badge) => (
                <li
                  key={badge}
                  className="flex items-center gap-2.5 text-sm font-medium text-navy-950/60"
                >
                  <Icon name="check" className="size-4 text-brand-600" strokeWidth={2.4} />
                  {badge}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex justify-center">
            <div
              className="absolute inset-0 m-auto size-72 rounded-full bg-brand-500/10 blur-3xl lg:size-96"
              aria-hidden="true"
            />
            <Image
              src="/logo-bird.png"
              alt="ORNITHOAI low-poly bird emblem"
              width={468}
              height={542}
              className="animate-float relative w-52 sm:w-64 lg:w-72"
            />
          </div>
        </div>
      </Section>

      <Section containerClassName="py-20 lg:py-28">
        <SectionHeading
          eyebrow="What we value"
          title="Five things we refuse to"
          highlight="compromise on"
        />
        <Reveal className="mt-14">
          <RuixenBentoCards
            items={values.map((value) => ({
              title: value.title,
              description: value.blurb,
            }))}
            heading="Built for outcomes, not for the invoice."
            lead="Every one of these costs us something in the short term. They are the reason clients stay past the first project."
          />
        </Reveal>
      </Section>

      <Section containerClassName="py-20 lg:py-28">
        <SectionHeading
          eyebrow="Capabilities"
          title="An experienced team across"
          highlight="every layer of the stack"
          lead="We staff engagements from one bench, so your designer, your backend engineer and your marketer are already working together."
        />
        <CellGrid className="mt-14" cols="sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Cell key={service.slug} className="flex items-center gap-4 p-6 hover:bg-brand-50/60">
              <span className="text-brand-600">
                <Icon name={service.icon as IconName} className="size-7" strokeWidth={1.5} />
              </span>
              <h3 className="font-display text-sm font-semibold text-navy-950">
                {service.title}
              </h3>
            </Cell>
          ))}
        </CellGrid>
      </Section>

      <CtaBand
        title="Let's build your next digital product together"
        lead="Whether you have a detailed brief or a rough idea on a whiteboard, we're happy to take a look and tell you honestly what it would take."
      />
    </>
  );
}

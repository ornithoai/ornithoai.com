import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { HeroSection } from "@/components/ui/hero-section";
import { TechStackCard } from "@/components/ui/tech-stack";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";
import { CtaBand, StatsBar } from "@/components/sections";
import {
  Button,
  Cell,
  CellGrid,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";
import {
  aiCapabilities,
  aiModels,
  engagements,
  erpHighlights,
  processSteps,
  services,
  site,
  techStack,
  trustBadges,
} from "@/lib/site";

/** Thin strip of assurances, echoing the collateral's badge row. */
function TrustStrip() {
  return (
    <Section containerClassName="py-8">
      <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-center sm:gap-12">
        {trustBadges.map((badge) => (
          <span
            key={badge}
            className="flex items-center gap-2.5 text-sm font-medium text-navy-950/60"
          >
            <Icon name="check" className="size-4 text-brand-600" strokeWidth={2.4} />
            {badge}
          </span>
        ))}
      </div>
    </Section>
  );
}

/** The three engagement shapes — the first thing a visitor should self-select into. */
function Engagements() {
  return (
    <Section containerClassName="py-20 lg:py-28">
      <SectionHeading
        eyebrow="How we work with you"
        title="Three ways to work with us,"
        highlight="depending on where you are"
        lead="Whether you already have a product or are starting from a blank page, one of these will describe you."
      />
      <CellGrid className="mt-14" cols="lg:grid-cols-3">
        {engagements.map((engagement) => (
          <Cell key={engagement.title} className="flex flex-col gap-4 p-7 hover:bg-brand-50/60">
            <span className="text-brand-600">
              <Icon name={engagement.icon as IconName} className="size-8" strokeWidth={1.5} />
            </span>
            <h3 className="font-display text-lg font-semibold text-navy-950">
              {engagement.title}
            </h3>
            <p className="text-sm leading-relaxed text-navy-950/60">{engagement.blurb}</p>
          </Cell>
        ))}
      </CellGrid>
    </Section>
  );
}

/** AI capability preview, linking through to the dedicated page. */
function AiCapabilities() {
  return (
    <Section tone="dark" containerClassName="py-20 lg:py-28">
      <SectionHeading
        eyebrow="AI is in our name"
        title="Agents, retrieval and models"
        highlight="wired into real workflows"
        tone="dark"
        lead="We build AI that does the work — reading documents, answering from your own data, and running multi-step processes end to end."
      />
      <CellGrid tone="dark" className="mt-14" cols="sm:grid-cols-2 lg:grid-cols-4">
        {aiCapabilities.slice(0, 4).map((capability) => (
          <Cell
            key={capability.title}
            tone="dark"
            className="flex flex-col gap-4 p-7 hover:bg-white/5"
          >
            <span className="text-electric-400">
              <Icon name={capability.icon as IconName} className="size-7" strokeWidth={1.5} />
            </span>
            <h3 className="font-display text-base font-semibold text-white">
              {capability.title}
            </h3>
            <p className="text-sm leading-relaxed text-white/55">{capability.blurb}</p>
          </Cell>
        ))}
      </CellGrid>

      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-white/50">
          Built on Claude, GPT, Gemini, Llama and Mistral — chosen per project.
        </p>
        <Button href="/ai-solutions" variant="ghost">
          Explore AI Solutions
          <Icon name="arrow" className="size-4" strokeWidth={2.2} />
        </Button>
      </div>
    </Section>
  );
}

/** Models and stack, for the visitor deciding whether we are current. */
function StackAndModels() {
  return (
    <Section containerClassName="py-20 lg:py-28">
      <SectionHeading
        eyebrow="Technology"
        title="Current tools,"
        highlight="and the models behind them"
        lead="Mainstream, well-supported technology you could hire for yourself — so you are never locked into us to keep your own product running."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {techStack.map((group) => (
          <TechStackCard
            key={group.group}
            title={group.group}
            icon={group.icon as IconName}
            techStack={group.items}
          />
        ))}
      </div>

      <CellGrid className="mt-6" cols="sm:grid-cols-2 lg:grid-cols-4">
        {aiModels.map((model) => (
          <Cell key={model.name} className="flex flex-col gap-2 p-6 hover:bg-brand-50/60">
            <span className="flex items-center gap-2">
              <Icon name="model" className="size-4 text-brand-600" />
              <span className="font-display text-sm font-semibold text-navy-950">
                {model.name}
              </span>
              <span className="text-xs text-navy-950/40">{model.vendor}</span>
            </span>
            <p className="text-xs leading-relaxed text-navy-950/55">{model.use}</p>
          </Cell>
        ))}
      </CellGrid>
    </Section>
  );
}

function ServicesGrid() {
  return (
    <Section containerClassName="py-20 lg:py-28">
      <SectionHeading
        eyebrow="Our services"
        title="Everything you need to"
        highlight="ship and scale"
        lead="Eight practices under one roof, so your AI model, your ERP, your app and your campaigns are built by people who talk to each other."
      />

      <CellGrid className="mt-14" cols="sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Cell key={service.slug} className="group relative hover:bg-brand-50/60">
            <Link href={`/services#${service.slug}`} className="flex h-full flex-col gap-4 p-7">
              <span className="text-brand-600">
                <Icon name={service.icon as IconName} className="size-8" strokeWidth={1.5} />
              </span>
              <h3 className="font-display text-lg font-semibold text-navy-950">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-navy-950/60">{service.blurb}</p>
              <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-brand-600">
                Learn more
                <Icon
                  name="arrow"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </span>
            </Link>
          </Cell>
        ))}
      </CellGrid>
    </Section>
  );
}

function FlagshipErp() {
  return (
    <Section tone="dark" containerClassName="py-20 lg:py-28">
      <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <Eyebrow tone="dark">Our flagship product</Eyebrow>
          <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-white sm:text-4xl lg:text-5xl">
            HeySchoolAI — run your entire school.{" "}
            <span className="text-electric-400">Then just ask.</span>
          </h2>
          <p className="max-w-lg text-lg leading-relaxed text-pretty text-white/65">
            25 connected modules covering students, staff, attendance, fees, exams and
            transport — with a Copilot that answers questions from live school data in plain
            English.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <LiquidMetalButton href="/products/heyschoolai" label="Explore HeySchoolAI" />
            <Button href="/contact" variant="ghost" size="lg">
              Book a demo
            </Button>
          </div>
        </div>

        <CellGrid tone="dark" cols="sm:grid-cols-2">
          {erpHighlights.map((module) => (
            <Cell key={module.title} tone="dark" className="flex flex-col gap-3 p-6 hover:bg-white/5">
              <span className="text-electric-400">
                <Icon name={module.icon as IconName} className="size-6" strokeWidth={1.5} />
              </span>
              <h3 className="font-display text-sm font-semibold text-white">{module.title}</h3>
              <p className="text-xs leading-relaxed text-white/55">{module.blurb}</p>
            </Cell>
          ))}
        </CellGrid>
      </div>
    </Section>
  );
}

function Process() {
  return (
    <Section containerClassName="py-20 lg:py-28">
      <SectionHeading
        eyebrow="How we work"
        title="A process built to remove"
        highlight="surprises"
        lead="You see working software early and often, so there is never a six-week gap where you're wondering what we're building."
      />

      <CellGrid className="mt-14">
        {processSteps.map((step, i) => (
          <Cell key={step.title} className="flex flex-col gap-5 p-6 sm:gap-10 sm:p-7">
            <span className="font-display text-4xl font-semibold text-navy-950/15">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="flex flex-col gap-2">
              <h3 className="font-display text-lg font-semibold text-navy-950">{step.title}</h3>
              <p className="text-sm leading-relaxed text-navy-950/60">{step.blurb}</p>
            </div>
          </Cell>
        ))}
      </CellGrid>
    </Section>
  );
}

function ContactStrip() {
  const items = [
    { icon: "mail" as IconName, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: "phone" as IconName, label: "Phone", value: site.phone, href: `tel:${site.phoneHref}` },
    { icon: "clock" as IconName, label: "Support", value: "24×7 availability", href: "/contact" },
  ];
  return (
    <Section containerClassName="py-16 lg:py-20">
      <CellGrid cols="sm:grid-cols-3">
        {items.map((item) => (
          <Cell key={item.label} className="hover:bg-brand-50/60">
            <a href={item.href} className="group flex items-center gap-4 p-7">
              <span className="text-brand-600">
                <Icon name={item.icon} className="size-7" strokeWidth={1.5} />
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-xs font-medium tracking-[0.14em] text-navy-950/45 uppercase">
                  {item.label}
                </span>
                <span className="font-display text-base font-semibold text-navy-950 transition-colors group-hover:text-brand-600">
                  {item.value}
                </span>
              </span>
            </a>
          </Cell>
        ))}
      </CellGrid>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <StatsBar />
      <Engagements />
      <AiCapabilities />
      <ServicesGrid />
      <StackAndModels />
      <FlagshipErp />
      <Process />
      <ContactStrip />
      <CtaBand />
    </>
  );
}

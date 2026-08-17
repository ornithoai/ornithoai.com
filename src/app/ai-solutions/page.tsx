import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/Icon";
import { CtaBand, PageHero } from "@/components/sections";
import { Reveal } from "@/components/Reveal";
import { TechStackCard } from "@/components/ui/tech-stack";
import {
  Button,
  Cell,
  CellGrid,
  CheckList,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/ui";
import { aiCapabilities, aiModels, engagements, techStack } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Solutions",
  description:
    "AI agents, multi-agent workflows, RAG over your own data, document understanding and predictive models — built on Claude, GPT, Gemini, Llama and Mistral, and integrated into the software you already run.",
};

export default function AiSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Solutions"
        title="AI is in our name because it is"
        highlight="in the work"
        lead="We build AI into products people use every day — either inside the software you already run, or as something new from scratch. Practical features with measurable outcomes, not demos."
      />

      {/* How an engagement starts. */}
      <Section containerClassName="py-20 lg:py-28">
        <SectionHeading
          eyebrow="Where to start"
          title="Two ways in, depending on"
          highlight="what you already have"
          lead="Most clients arrive with one of these two situations. Both are normal starting points."
        />
        <CellGrid className="mt-14" cols="lg:grid-cols-3">
          {engagements.map((engagement) => (
            <Cell key={engagement.title} className="flex flex-col gap-5 p-7">
              <span className="text-brand-600">
                <Icon name={engagement.icon as IconName} className="size-8" strokeWidth={1.5} />
              </span>
              <h3 className="font-display text-xl font-semibold text-navy-950">
                {engagement.title}
              </h3>
              <p className="text-sm leading-relaxed text-navy-950/60">{engagement.blurb}</p>
              <div className="mt-auto pt-2">
                <CheckList items={engagement.points} />
              </div>
            </Cell>
          ))}
        </CellGrid>
      </Section>

      {/* What we can actually build. */}
      <Section id="capabilities" tone="dark" containerClassName="scroll-mt-24 py-20 lg:py-28">
        <SectionHeading
          eyebrow="Capabilities"
          title="What we build with AI,"
          highlight="in plain terms"
          tone="dark"
          lead="No jargon for its own sake. Each of these is something we have shipped into a real workflow."
        />
        <CellGrid tone="dark" className="mt-14" cols="sm:grid-cols-2 lg:grid-cols-4">
          {aiCapabilities.map((capability) => (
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
      </Section>

      {/* Models. */}
      <Section id="models" containerClassName="scroll-mt-24 py-20 lg:py-28">
        <SectionHeading
          eyebrow="Models we build on"
          title="We pick the model to fit the job,"
          highlight="not the other way round"
          lead="Cost, latency, accuracy and where your data is allowed to live all point at different models. We are not tied to one vendor, and we will tell you when the cheapest option is good enough."
        />

        <Reveal className="mt-14">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[42rem] border-collapse text-left">
              <thead>
                <tr className="border-y border-navy-950/10">
                  <th className="py-4 pr-6 text-xs font-semibold tracking-[0.14em] text-navy-950/45 uppercase">
                    Model family
                  </th>
                  <th className="py-4 pr-6 text-xs font-semibold tracking-[0.14em] text-navy-950/45 uppercase">
                    Provider
                  </th>
                  <th className="py-4 text-xs font-semibold tracking-[0.14em] text-navy-950/45 uppercase">
                    Typically used for
                  </th>
                </tr>
              </thead>
              <tbody>
                {aiModels.map((model) => (
                  <tr
                    key={model.name}
                    className="border-b border-navy-950/10 transition-colors hover:bg-brand-50/50"
                  >
                    <td className="py-4 pr-6">
                      <span className="flex items-center gap-3">
                        <Icon name="model" className="size-4 shrink-0 text-brand-600" />
                        <span className="font-display font-semibold text-navy-950">
                          {model.name}
                        </span>
                      </span>
                    </td>
                    <td className="py-4 pr-6 text-sm text-navy-950/55">{model.vendor}</td>
                    <td className="py-4 text-sm leading-relaxed text-navy-950/70">{model.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        <Reveal className="mt-8">
          <p className="max-w-3xl text-sm leading-relaxed text-navy-950/50">
            Model versions move fast, so we deliberately build against families rather than
            pinning to one release. Swapping the underlying model is a configuration change in
            our systems, not a rewrite — which is how it should be.
          </p>
        </Reveal>
      </Section>

      {/* Stack. */}
      <Section id="stack" tone="dark" containerClassName="scroll-mt-24 py-20 lg:py-28">
        <SectionHeading
          eyebrow="Our stack"
          title="Current tools,"
          highlight="chosen to last"
          tone="dark"
          lead="Everything here is mainstream, well supported and hireable for — so you are never locked into us to keep your own product running."
        />
        <Reveal className="mt-14">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {techStack.map((group) => (
              <TechStackCard
                key={group.group}
                title={group.group}
                icon={group.icon as IconName}
                techStack={group.items}
              />
            ))}
          </div>
        </Reveal>
      </Section>

      {/* Honest framing — what we will not do. */}
      <Section containerClassName="py-20 lg:py-24">
        <Reveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Eyebrow>How we approach it</Eyebrow>
            <h2 className="font-display mt-5 text-2xl leading-tight font-semibold tracking-tight text-balance text-navy-950 sm:text-3xl lg:text-4xl">
              We will tell you when you don&rsquo;t need AI
            </h2>
          </div>
          <div className="flex flex-col gap-5 text-lg leading-relaxed text-pretty text-navy-950/60">
            <p>
              Plenty of problems that get pitched as AI problems are really a missing report, a
              badly designed form, or a database query nobody wrote. Those are cheaper and more
              reliable to fix directly, and we would rather say so than sell you a model.
            </p>
            <p>
              Where AI genuinely wins — unstructured text, documents, images, conversation,
              prediction over messy history — we scope it against a number you care about, put
              evaluation in place before launch, and keep a human in the loop wherever a wrong
              answer would be expensive.
            </p>
            <Button href="/contact" variant="outline" className="mt-2 self-start">
              Talk through your use case
              <Icon name="arrow" className="size-4" strokeWidth={2.2} />
            </Button>
          </div>
        </Reveal>
      </Section>

      <CtaBand
        title="Tell us the problem, not the technology"
        lead="Describe the process that is slow, manual or error-prone. We'll come back on whether AI is the right answer, what it would take, and what it would cost."
      />
    </>
  );
}

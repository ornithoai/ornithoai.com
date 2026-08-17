import type { Metadata } from "next";
import Link from "next/link";
import { Icon, type IconName } from "@/components/Icon";
import { CtaBand, PageHero } from "@/components/sections";
import { Cell, CellGrid, Section, SectionHeading } from "@/components/ui";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Software we build and run ourselves. HeySchoolAI is our flagship — an AI school management platform with 25 connected modules and a Copilot that answers questions from live school data.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products"
        title="Software we build"
        highlight="and run ourselves"
        lead="Alongside client work, we ship our own products. Each one started as a problem we kept being asked to solve, and grew into a platform."
      />

      <Section containerClassName="py-20 lg:py-28">
        <SectionHeading
          eyebrow="Our products"
          title="Our flagship, with"
          highlight="more on the way"
          lead="Explore the live product, or talk to us about a demo on your own data."
        />

        <CellGrid className="mt-14" cols="lg:grid-cols-2">
          {products.map((product) => (
            <Cell key={product.slug} className="group hover:bg-brand-50/60">
              <Link
                href={`/products/${product.slug}`}
                className="flex h-full flex-col gap-5 p-8"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="text-brand-600">
                    <Icon name={product.icon as IconName} className="size-9" strokeWidth={1.4} />
                  </span>
                  <span className="rounded-full border border-brand-600/25 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                    {product.status === "live" ? "Live" : "Coming soon"}
                  </span>
                </span>

                <span className="text-xs font-medium tracking-[0.14em] text-navy-950/45 uppercase">
                  {product.category}
                </span>
                <h3 className="font-display text-2xl font-semibold text-navy-950">
                  {product.name}
                </h3>
                <p className="font-display text-lg text-brand-600">{product.tagline}</p>
                <p className="text-sm leading-relaxed text-navy-950/60">{product.summary}</p>

                <span className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-brand-600">
                  Explore {product.name}
                  <Icon
                    name="arrow"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={2.2}
                  />
                </span>
              </Link>
            </Cell>
          ))}

          {/* Placeholder so the grid reads as a growing shelf, not a dead end. */}
          <Cell className="flex flex-col justify-center gap-3 p-8">
            <span className="text-navy-950/25">
              <Icon name="sparkle" className="size-9" />
            </span>
            <h3 className="font-display text-xl font-semibold text-navy-950/45">
              More products in build
            </h3>
            <p className="text-sm leading-relaxed text-navy-950/45">
              We are building the next one now. If you have a problem in your industry that
              nobody has productised properly, we would like to hear about it.
            </p>
          </Cell>
        </CellGrid>
      </Section>

      <CtaBand
        title="Want to see a product on your own data?"
        lead="We'll set up a sandbox with your real structure so you can judge it properly, not from a generic demo."
      />
    </>
  );
}

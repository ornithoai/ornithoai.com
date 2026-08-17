import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/Icon";
import { PageHero } from "@/components/sections";
import { Cell, CellGrid, Section } from "@/components/ui";
import { addressLines, site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to ORNITHOAI Soft Tech Pvt Ltd — ${site.email}, ${site.phone}. Office at IDA Jeedimetla, Hyderabad, Telangana.`,
};

const mapQuery = encodeURIComponent(
  `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.postalCode}`,
);

const details: {
  icon: IconName;
  label: string;
  lines: string[];
  href?: string;
}[] = [
  { icon: "mail", label: "Email", lines: [site.email], href: `mailto:${site.email}` },
  { icon: "phone", label: "Phone", lines: [site.phone], href: `tel:${site.phoneHref}` },
  { icon: "pin", label: "Office", lines: addressLines },
  { icon: "clock", label: "Support", lines: ["24×7 for existing clients"] },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about"
        highlight="what you're building"
        lead="Send us a brief, a rough idea or a question. You'll get a real reply from someone technical — not a sales sequence."
      />

      {/* Contact details as grid cells, matching the rest of the site. */}
      <Section containerClassName="py-16 lg:py-20">
        <CellGrid>
          {details.map((detail) => {
            const body = (
              <div className="flex h-full flex-col gap-4 p-7">
                <span className="text-brand-600">
                  <Icon name={detail.icon} className="size-7" strokeWidth={1.5} />
                </span>
                <span className="text-xs font-medium tracking-[0.14em] text-navy-950/45 uppercase">
                  {detail.label}
                </span>
                <span className="font-medium text-navy-950">
                  {detail.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </div>
            );
            return (
              <Cell key={detail.label} className={detail.href ? "hover:bg-brand-50/60" : undefined}>
                {detail.href ? (
                  <a href={detail.href} className="block h-full transition-colors hover:text-brand-600">
                    {body}
                  </a>
                ) : (
                  body
                )}
              </Cell>
            );
          })}
        </CellGrid>
      </Section>

      <Section containerClassName="py-20 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <h2 className="font-display text-2xl leading-tight font-semibold tracking-tight text-navy-950 sm:text-3xl">
              Send us an enquiry
            </h2>
            <p className="mt-3 leading-relaxed text-navy-950/60">
              Fill this in and we&rsquo;ll come back with next steps, a rough timeline and an
              honest view on whether we&rsquo;re the right fit.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="overflow-hidden border border-navy-950/10">
              <iframe
                title={`Map showing the ${site.name} office in ${site.address.city}`}
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-96 w-full border-0"
              />
            </div>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 border border-navy-950/10 px-6 py-4 text-sm font-semibold text-navy-950 transition-colors hover:border-brand-600 hover:text-brand-600"
            >
              <Icon name="pin" className="size-4" />
              Open in Google Maps
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}

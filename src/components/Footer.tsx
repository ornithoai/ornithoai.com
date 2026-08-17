"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { FooterBackgroundGradient, TextHoverEffect } from "./ui/hover-footer";
import { addressLines, nav, services, site } from "@/lib/site";

const contactInfo = [
  { icon: Mail, text: site.email, href: `mailto:${site.email}` },
  { icon: Phone, text: site.phone, href: `tel:${site.phoneHref}` },
  { icon: MapPin, text: addressLines.join(", ") },
];

export function Footer() {
  return (
    <footer className="relative m-4 h-fit overflow-hidden rounded-3xl bg-navy-950 text-white/65 sm:m-6 lg:m-8">
      <FooterBackgroundGradient />

      <div className="relative z-40 mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 pb-12 md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:gap-16">
          {/* Brand */}
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo-bird.png" alt="" width={468} height={542} className="h-10 w-auto" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  ORNITHO<span className="text-electric-400">AI</span>
                </span>
                <span className="mt-1 text-[0.6rem] font-medium tracking-[0.18em] text-white/45 uppercase">
                  Soft Tech Pvt Ltd
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              {site.tagline}. A Hyderabad-based team building AI, ERP, web and mobile
              products that move real numbers for growing businesses.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display mb-6 text-lg font-semibold text-white">Company</h4>
            <ul className="space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-electric-400">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display mb-6 text-lg font-semibold text-white">Services</h4>
            <ul className="space-y-3 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="transition-colors hover:text-electric-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display mb-6 text-lg font-semibold text-white">Contact us</h4>
            <ul className="space-y-4 text-sm">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.text} className="flex items-start space-x-3">
                    <Icon size={18} className="mt-0.5 shrink-0 text-electric-400" />
                    {item.href ? (
                      <a href={item.href} className="transition-colors hover:text-electric-400">
                        {item.text}
                      </a>
                    ) : (
                      <address className="not-italic">{item.text}</address>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <hr className="my-8 border-t border-white/12" />

        <div className="flex flex-col items-center justify-between space-y-4 text-sm md:flex-row md:space-y-0">
          <a
            href={site.url}
            className="flex items-center gap-2 transition-colors hover:text-electric-400"
          >
            <Globe size={18} />
            www.ornithoai.com
          </a>
          <p className="text-center md:text-right">
            &copy; {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
        </div>
      </div>

      {/* Oversized wordmark sitting below the content. Decorative, and hidden
          below lg where there isn't room for it. */}
      <div className="relative z-40 hidden h-40 w-full px-4 pb-4 sm:h-52 lg:flex lg:h-64 lg:px-8 lg:pb-6">
        <TextHoverEffect text="ORNITHO" highlight="AI" scale={0.75} />
      </div>
    </footer>
  );
}

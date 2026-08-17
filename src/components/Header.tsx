"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { Icon } from "./Icon";
import { Button } from "./ui";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavGridCard,
  NavItemMobile,
  NavLargeItem,
  type NavItemType,
} from "./ui/navigation-menu";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./ui/sheet";
import { aiCapabilities, products, services, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Menus are built from the real site data, so they can never drift from it. */
const serviceLinks: NavItemType[] = services.map((service) => ({
  title: service.title,
  href: `/services#${service.slug}`,
  description: service.blurb,
  icon: service.icon as NavItemType["icon"],
}));

const productLinks: NavItemType[] = products.map((product) => ({
  title: product.name,
  href: `/products/${product.slug}`,
  description: product.tagline,
  icon: product.icon as NavItemType["icon"],
}));

const aiLinks: NavItemType[] = aiCapabilities.map((capability) => ({
  title: capability.title,
  href: "/ai-solutions#capabilities",
  description: capability.blurb,
  icon: capability.icon as NavItemType["icon"],
}));

/** Secondary entries in the AI Solutions menu — each goes somewhere different. */
const aiExtras: NavItemType[] = [
  {
    title: "All AI capabilities",
    href: "/ai-solutions#capabilities",
    description: "The full list, in plain terms",
    icon: "sparkle",
  },
  {
    title: "Models we build on",
    href: "/ai-solutions#models",
    description: "Claude, GPT, Gemini, Llama and more",
    icon: "model",
  },
  {
    title: "Our stack",
    href: "/ai-solutions#stack",
    description: "The tools behind the work",
    icon: "code",
  },
];

/** Secondary entries in the Services menu. */
const serviceExtras: NavItemType[] = [
  {
    title: "All services",
    href: "/services",
    description: "What each one covers, in detail",
    icon: "sparkle",
  },
  {
    title: "AI Solutions",
    href: "/ai-solutions",
    description: "Agents, retrieval and the models we build on",
    icon: "ai",
  },
];

/** Secondary entries in the Products menu, alongside the products themselves. */
const productExtras: NavItemType[] = [
  {
    title: "All products",
    href: "/products",
    description: "The full shelf, including what is in build",
    icon: "sparkle",
  },
  {
    title: "Book a demo",
    href: "/contact",
    description: "See it running on your own data",
    icon: "mail",
  },
];

const companyLinks: NavItemType[] = [
  {
    title: "About us",
    href: "/about",
    description: "Our story, mission and the team behind the work",
    icon: "staff",
  },
  {
    title: "Contact",
    href: "/contact",
    description: "Talk to someone technical, not a sales sequence",
    icon: "mail",
  },
  {
    title: "AI Solutions",
    href: "/ai-solutions",
    description: "Agents, retrieval and the models we build on",
    icon: "ai",
  },
  {
    title: "Book a free demo",
    href: "/contact",
    description: "See it running on your own data",
    icon: "sparkle",
  },
];

const mobileSections = [
  { id: "ai-solutions", name: "AI Solutions", list: [...aiLinks, ...aiExtras] },
  { id: "services", name: "Services", list: serviceLinks },
  { id: "products", name: "Products", list: [...productLinks, ...productExtras] },
  { id: "company", name: "Company", list: companyLinks },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Condense once the page has moved off the top. The read is deferred into an
  // animation frame — that both throttles it against scroll events and keeps
  // the initial sync out of the effect body (which would cascade renders).
  useEffect(() => {
    let raf = 0;
    const update = () => setCondensed(window.scrollY > 24);
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.split("#")[0]);

  return (
    <header
      data-condensed={condensed}
      className="sticky top-0 z-50 transition-[padding] duration-500 ease-out data-[condensed=true]:px-3 data-[condensed=true]:pt-3"
    >
      {/* Shell: full-width bar at rest, floating glass pill once scrolled. */}
      <div
        className={cn(
          "relative transition-all duration-500 ease-out",
          condensed
            ? "mx-auto w-full max-w-6xl rounded-full border border-white/15 bg-navy-950/55 shadow-[0_24px_60px_-24px_rgb(5_13_40/0.95)] backdrop-blur-2xl backdrop-saturate-150"
            : "w-full rounded-none border-b border-white/12 bg-navy-950",
        )}
      >
        {/* Nebula wash — only visible in the condensed state. */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full transition-opacity duration-500",
            "bg-[radial-gradient(120%_180%_at_20%_0%,rgb(115_20_212/0.30)_0%,transparent_55%),radial-gradient(120%_180%_at_85%_100%,rgb(0_194_255/0.25)_0%,transparent_55%)]",
            condensed ? "opacity-100" : "opacity-0",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "mesh-dots pointer-events-none absolute inset-0 rounded-full transition-opacity duration-500",
            condensed ? "opacity-60" : "opacity-0",
          )}
        />

        <div
          className={cn(
            "relative mx-auto flex items-center justify-between transition-all duration-500 ease-out",
            condensed
              ? "h-14 max-w-none gap-4 border-x-0 px-5"
              : "h-18 max-w-[1180px] gap-6 border-x border-white/12 px-6 sm:px-10 lg:px-14",
          )}
        >
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3"
            aria-label={`${site.name} home`}
          >
            <Image
              src="/logo-bird.png"
              alt=""
              width={468}
              height={542}
              priority
              className={cn(
                "w-auto shrink-0 transition-all duration-500 ease-out",
                condensed ? "h-7" : "h-9",
              )}
            />
            <span className="flex flex-col leading-none">
              <span
                className={cn(
                  "font-display font-bold tracking-tight whitespace-nowrap text-white transition-all duration-500 ease-out",
                  condensed ? "text-base" : "text-lg",
                )}
              >
                ORNITHO<span className="text-electric-400">AI</span>
              </span>
              {/* Collapses to zero height rather than unmounting, so the row
                  glides instead of snapping. */}
              <span
                className={cn(
                  "overflow-hidden text-[0.6rem] font-medium tracking-[0.18em] whitespace-nowrap text-white/45 uppercase transition-all duration-500 ease-out",
                  condensed
                    ? "mt-0 max-h-0 opacity-0"
                    : "mt-1 hidden max-h-4 opacity-100 sm:block",
                )}
              >
                Soft Tech Pvt Ltd
              </span>
            </span>
          </Link>

          <DesktopMenu isActive={isActive} />

          <div
            className={cn(
              "flex shrink-0 items-center transition-all duration-500 ease-out",
              condensed ? "gap-2" : "gap-3",
            )}
          >
            <a
              href={`tel:${site.phoneHref}`}
              className={cn(
                "items-center gap-2 overflow-hidden text-sm font-medium whitespace-nowrap text-white/65 transition-all duration-500 ease-out hover:text-electric-400",
                condensed ? "hidden" : "hidden xl:flex",
              )}
            >
              <Icon name="phone" className="size-4" />
              {site.phone}
            </a>
            <Button
              href="/contact"
              variant="gold"
              className={cn(
                "hidden whitespace-nowrap transition-all duration-500 ease-out sm:inline-flex",
                condensed ? "px-4 py-2 text-xs" : "px-5 py-2.5 text-sm",
              )}
            >
              Book a Free Demo
              <Icon name="arrow" className="size-4" strokeWidth={2.2} />
            </Button>
            <MobileNav open={open} onOpenChange={setOpen} isActive={isActive} />
          </div>
        </div>
      </div>
    </header>
  );
}

function DesktopMenu({ isActive }: { isActive: (href: string) => boolean }) {
  return (
    <NavigationMenu className="hidden lg:block">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink asChild active={isActive("/")}>
            <Link href="/" className="px-3 py-2 font-medium">
              Home
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* AI Solutions: three headline capabilities, then where to go next. */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>AI Solutions</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-full md:w-4xl md:grid-cols-[1fr_.4fr]">
              <ul className="grid grow gap-4 p-4 md:grid-cols-3 md:border-r md:border-white/10">
                {aiLinks.slice(0, 3).map((link) => (
                  <li key={link.title}>
                    <NavGridCard link={link} className="min-h-44" />
                  </li>
                ))}
              </ul>
              <ul className="space-y-2 p-4">
                {aiExtras.map((link) => (
                  <li key={link.title}>
                    <NavLargeItem link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Services: three featured practices, the rest as a compact list. */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Services</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-full md:w-4xl md:grid-cols-[1fr_.4fr]">
              <ul className="grid grow gap-4 p-4 md:grid-cols-3 md:border-r md:border-white/10">
                {serviceLinks.map((link) => (
                  <li key={link.href}>
                    <NavGridCard link={link} className="min-h-44" />
                  </li>
                ))}
              </ul>
              <ul className="space-y-2 p-4">
                {serviceExtras.map((link) => (
                  <li key={link.title}>
                    <NavLargeItem link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Products: the flagship, plus room for the ones still in build. */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid w-full md:w-3xl md:grid-cols-[1fr_.6fr]">
              <ul className="grid grow gap-4 p-4 md:border-r md:border-white/10">
                {productLinks.map((link) => (
                  <li key={link.title}>
                    <NavGridCard link={link} className="min-h-40" />
                  </li>
                ))}
              </ul>
              <ul className="space-y-2 p-4">
                {productExtras.map((link) => (
                  <li key={link.title}>
                    <NavLargeItem link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Company</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-full gap-2 p-4 md:w-lg md:grid-cols-2">
              {companyLinks.map((link) => (
                <li key={link.title}>
                  <NavLargeItem link={link} />
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MobileNav({
  open,
  onOpenChange,
  isActive,
}: {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  isActive: (href: string) => boolean;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md border border-white/20 text-white lg:hidden"
          aria-label="Open menu"
        >
          <MenuIcon className="size-5" />
        </button>
      </SheetTrigger>
      <SheetContent
        showClose={false}
        aria-label="Site navigation"
        className="w-full gap-0 sm:max-w-md"
      >
        <div className="flex h-18 shrink-0 items-center justify-between border-b border-white/12 px-4">
          <span className="font-display text-lg font-bold tracking-tight text-white">
            ORNITHO<span className="text-electric-400">AI</span>
          </span>
          <SheetClose asChild>
            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-md border border-white/20 text-white"
            >
              <XIcon className="size-5" />
              <span className="sr-only">Close</span>
            </button>
          </SheetClose>
        </div>

        <div className="grid gap-y-2 overflow-y-auto px-4 pt-4 pb-10">
          <SheetClose asChild>
            <Link
              href="/"
              className={`border-b border-white/10 py-4 text-base font-medium ${
                isActive("/") ? "text-electric-400" : "text-white"
              }`}
            >
              Home
            </Link>
          </SheetClose>

          <Accordion type="single" collapsible>
            {mobileSections.map((section) => (
              <AccordionItem key={section.id} value={section.id}>
                <AccordionTrigger>{section.name}</AccordionTrigger>
                <AccordionContent>
                  <ul className="grid gap-1">
                    {section.list.map((link) => (
                      <li key={`${section.id}-${link.title}`}>
                        <SheetClose asChild>
                          <NavItemMobile item={link} href={link.href} />
                        </SheetClose>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-6 flex flex-col gap-4">
            <a
              href={`tel:${site.phoneHref}`}
              className="flex items-center gap-2 text-sm font-medium text-white/65"
            >
              <Icon name="phone" className="size-4" />
              {site.phone}
            </a>
            <SheetClose asChild>
              <Button href="/contact" variant="gold" size="lg">
                Book a Free Demo
                <Icon name="arrow" className="size-4" strokeWidth={2.2} />
              </Button>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

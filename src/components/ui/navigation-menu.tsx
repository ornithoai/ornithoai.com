import * as React from "react";
import NextLink from "next/link";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { GridCard } from "@/components/ui/grid-card";
import { Icon, type IconName } from "@/components/Icon";

/**
 * Adapted from the 21st.dev navigation-menu.
 *
 * One deliberate deviation: `icon` is an IconName from the site's own inline
 * icon set rather than a lucide component. The service icons already appear on
 * the service cards, and mixing two icon families in one nav would read as
 * inconsistent. Lucide is still used for the chevron and arrow chrome.
 */
type NavItemType = {
  title: string;
  href: string;
  description?: string;
  icon?: IconName;
};

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean;
}) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn(
        "group/navigation-menu flex max-w-max flex-1 items-center justify-center",
        className,
      )}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("group flex flex-1 list-none items-center justify-center gap-1", className)}
      {...props}
    />
  );
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(
        "group focus-visible:ring-ring/50 inline-flex w-max cursor-pointer items-center justify-center rounded-md px-3 py-2 text-sm font-medium text-white/65 transition-colors outline-none hover:text-white focus-visible:ring-[3px] data-[state=open]:text-white disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}{" "}
      <ChevronDownIcon
        className="relative top-[1px] ml-1 size-3 transition duration-300 group-data-[state=open]:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 top-0 left-0 w-full md:absolute md:w-auto",
        "**:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuViewport({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    // The nearest positioned ancestor is the full-width sticky header, so
    // left-0 would pin the panel to the window edge. Centre it instead.
    <div className="absolute top-full left-1/2 isolate z-50 flex -translate-x-1/2 justify-center px-4">
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          "origin-top-center bg-navy-950/95 supports-[backdrop-filter]:bg-navy-950/85 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border border-white/12 text-white shadow-2xl backdrop-blur-xl md:w-[var(--radix-navigation-menu-viewport-width)]",
          className,
        )}
        {...props}
      />
    </div>
  );
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "focus-visible:ring-ring/50 flex flex-col justify-center gap-1 rounded-sm px-4 py-1 text-sm text-white/75 transition-all outline-none hover:bg-white/8 hover:text-white focus-visible:ring-[3px] data-[active=true]:bg-white/8 data-[active=true]:text-white [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-white/55",
        className,
      )}
      {...props}
    />
  );
}

function NavigationMenuIndicator({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn(
        "data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden",
        className,
      )}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-white/20 shadow-md" />
    </NavigationMenuPrimitive.Indicator>
  );
}

function NavGridCard({
  link,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  link: NavItemType;
}) {
  return (
    <NavigationMenuPrimitive.Link asChild>
      <NextLink href={link.href} className="block h-full">
        {/* GridCard defaults to justify-between, which strands the icon at the
            top of a min-height card. Keep icon and copy as one block instead. */}
        <GridCard seed={link.href} className={cn("justify-start gap-3", className)} {...props}>
          {link.icon && <Icon name={link.icon} className="relative size-5 text-electric-400" />}
          <div className="relative">
            <span className="text-sm font-medium text-white">{link.title}</span>
            {link.description && (
              <p className="mt-2 text-xs leading-relaxed text-white/55">{link.description}</p>
            )}
          </div>
        </GridCard>
      </NextLink>
    </NavigationMenuPrimitive.Link>
  );
}

function NavSmallItem({
  item,
  className,
}: {
  item: Omit<NavItemType, "description">;
  className?: string;
}) {
  return (
    <NavigationMenuLink asChild>
      <NextLink
        href={item.href}
        className={cn("group relative h-max flex-row items-center gap-x-3 px-2 py-2", className)}
      >
        {item.icon && <Icon name={item.icon} className="size-4 text-white/55" />}
        <p className="text-sm">{item.title}</p>
        <div className="relative ml-auto flex h-full w-4 items-center">
          <ArrowRightIcon className="size-4 -translate-x-2 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
        </div>
      </NextLink>
    </NavigationMenuLink>
  );
}

function NavLargeItem({
  link,
  className,
}: {
  link: NavItemType;
  className?: string;
}) {
  return (
    <NavigationMenuLink asChild>
      <NextLink
        href={link.href}
        className={cn(
          "group relative flex flex-col justify-center rounded-sm border border-white/10 bg-white/[0.02] p-0",
          className,
        )}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="space-y-1">
            <span className="text-sm leading-none font-medium text-white">{link.title}</span>
            {link.description && (
              <p className="line-clamp-1 text-xs text-white/55">{link.description}</p>
            )}
          </div>
          {link.icon && <Icon name={link.icon} className="size-6 shrink-0 text-white/50" />}
        </div>
      </NextLink>
    </NavigationMenuLink>
  );
}

function NavItemMobile({
  item,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  item: NavItemType;
}) {
  return (
    <a
      className={cn(
        "group relative flex gap-x-3 rounded-sm p-2 text-sm text-white/80 transition-all outline-none hover:bg-white/8 hover:text-white focus-visible:ring-[3px] focus-visible:ring-electric-400/50",
        className,
      )}
      {...props}
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
        {item.icon && <Icon name={item.icon} className="size-4 text-electric-400" />}
      </div>
      <div className="flex min-h-10 flex-col justify-center">
        <p className="text-sm">{item.title}</p>
        {item.description && (
          <span className="line-clamp-1 text-xs leading-snug text-white/50">
            {item.description}
          </span>
        )}
      </div>
    </a>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  NavGridCard,
  NavSmallItem,
  NavLargeItem,
  NavItemMobile,
  type NavItemType,
};

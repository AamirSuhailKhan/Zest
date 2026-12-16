"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  ChevronDown,
  GitBranch,
  Inbox,
  Kanban,
  Megaphone,
  Menu,
  PlayCircle,
  Scale,
  Sparkles,
  Users,
} from "lucide-react";

import { ZestLogo } from "@/components/brand/zest-logo";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLandingSession } from "@/hooks/use-landing-session";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { cn } from "@/lib/utils";

type DropdownKey = "product" | "solutions" | "resources" | null;

const PRODUCT_ITEMS = [
  {
    href: "/#inbox-showcase",
    title: "Shared Inbox",
    desc: "Manage every customer conversation across one team desk.",
    icon: Inbox,
  },
  {
    href: "/demo",
    title: "Contacts & CRM",
    desc: "Customer profiles, tags, and custom notes beside every chat.",
    icon: Users,
  },
  {
    href: "/#pipeline-showcase",
    title: "Sales Pipeline",
    desc: "Visual deal boards from first enquiry to closed booking.",
    icon: Kanban,
  },
  {
    href: "/#campaigns-showcase",
    title: "Campaigns",
    desc: "Compliant WhatsApp template outreach with delivery tracking.",
    icon: Megaphone,
  },
  {
    href: "/#automation-showcase",
    title: "Automations & Flows",
    desc: "Auto-assign enquiries, guide button menus, schedule follow-ups.",
    icon: GitBranch,
  },
  {
    href: "/#ai-showcase",
    title: "Optional AI Assistant",
    desc: "Suggested replies with your own API key and human handover.",
    icon: Bot,
  },
] as const;

const RESOURCE_ITEMS = [
  {
    href: "/demo",
    title: "Interactive Sandbox Demo",
    desc: "Try Zest live with sample Indian SMB leads — no signup needed.",
    icon: PlayCircle,
  },
  {
    href: "/help",
    title: "Setup & Help Center",
    desc: "Connect WhatsApp Cloud API, invite staff, and troubleshoot setup.",
    icon: BookOpen,
  },
  {
    href: "/compare",
    title: "Compare Alternatives",
    desc: "Direct Cloud API model vs per-message markup providers.",
    icon: Scale,
  },
  {
    href: "/concepts",
    title: "Creative Concept Studio",
    desc: "Compare the 3 editorial & interactive Zest hero concepts.",
    icon: Sparkles,
  },
] as const;

export function ZestNavbar() {
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onMouseDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, []);

  const toggleMenu = (key: Exclude<DropdownKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={navRef}
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-150",
        scrolled
          ? "border-border bg-background/90 supports-backdrop-filter:backdrop-blur-md"
          : "border-border/50 bg-background",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-7">
          <Link
            href="/"
            aria-label="Zest home"
            className="inline-flex min-h-[44px] items-center rounded-sm px-1 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none md:min-h-0"
          >
            <ZestLogo size="md" />
          </Link>

          <nav aria-label="Primary marketing" className="hidden items-center gap-1 lg:flex">
            {/* Product dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "product"}
                aria-haspopup="true"
                onClick={() => toggleMenu("product")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-sm px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                  openMenu === "product"
                    ? "bg-surface-muted text-foreground"
                    : "text-text-secondary hover:bg-surface-muted/70 hover:text-foreground",
                )}
              >
                <span>Product</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-150",
                    openMenu === "product" && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {openMenu === "product" ? (
                <div className="absolute top-full left-0 mt-2 w-[540px] rounded-xl border border-border bg-popover p-3 shadow-soft-2">
                  <div className="grid grid-cols-2 gap-1.5">
                    {PRODUCT_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                        >
                          <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
                            <Icon className="size-4" strokeWidth={1.6} aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-medium text-foreground">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-text-secondary">
                              {item.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>

            {/* Solutions dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "solutions"}
                aria-haspopup="true"
                onClick={() => toggleMenu("solutions")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-sm px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                  openMenu === "solutions"
                    ? "bg-surface-muted text-foreground"
                    : "text-text-secondary hover:bg-surface-muted/70 hover:text-foreground",
                )}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-150",
                    openMenu === "solutions" && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {openMenu === "solutions" ? (
                <div className="absolute top-full left-0 mt-2 w-[380px] rounded-xl border border-border bg-popover p-2.5 shadow-soft-2">
                  <div className="space-y-1">
                    {SOLUTIONS_CATALOG.map((vertical) => (
                      <Link
                        key={vertical.slug}
                        href={`/solutions/${vertical.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="block rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                      >
                        <span className="block text-sm font-medium text-foreground">
                          {vertical.shortLabel}
                        </span>
                        <span className="mt-0.5 block text-xs text-text-secondary">
                          {vertical.audience}
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 border-t border-border pt-2">
                    <Link
                      href="/solutions"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between rounded-md px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary-soft"
                    >
                      <span>View all industry workflows</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>

            <Link
              href="/pricing"
              className="rounded-sm px-3 py-1.5 text-sm font-medium text-text-secondary transition-colors duration-150 hover:bg-surface-muted/70 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
            >
              Pricing
            </Link>

            {/* Resources dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "resources"}
                aria-haspopup="true"
                onClick={() => toggleMenu("resources")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-sm px-3 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                  openMenu === "resources"
                    ? "bg-surface-muted text-foreground"
                    : "text-text-secondary hover:bg-surface-muted/70 hover:text-foreground",
                )}
              >
                <span>Resources</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-150",
                    openMenu === "resources" && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {openMenu === "resources" ? (
                <div className="absolute top-full left-0 mt-2 w-[360px] rounded-xl border border-border bg-popover p-2.5 shadow-soft-2">
                  <div className="space-y-1">
                    {RESOURCE_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href + item.title}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-surface-muted focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                        >
                          <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-surface-muted text-foreground">
                            <Icon className="size-3.5" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-medium text-foreground">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-text-secondary">
                              {item.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ModeToggle />

          {authCta.mode === "signedIn" ? (
            <Link
              href={authCta.primaryHref}
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden min-h-[36px] gap-1.5 px-3.5 sm:inline-flex",
              )}
            >
              <span>Open dashboard</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                href="/login"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "min-h-[36px] px-3",
                )}
              >
                Login
              </Link>
              <Link
                href="/signup"
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "min-h-[36px] gap-1.5 px-3.5",
                )}
              >
                <span>Get started</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-text-secondary transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none lg:hidden"
          >
            <Menu className="size-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-[88vw] max-w-sm gap-0 overflow-y-auto p-0">
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle>
              <ZestLogo size="sm" />
            </SheetTitle>
          </SheetHeader>

          <div className="space-y-6 p-5">
            <div className="space-y-1.5">
              <p className="px-2 text-xs font-semibold tracking-wider text-text-tertiary uppercase">
                Explore
              </p>
              <Link
                href="/demo"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                Interactive Demo
              </Link>
              <Link
                href="/pricing"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                Pricing (from ₹299/mo)
              </Link>
              <Link
                href="/help"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                Help Center
              </Link>
              <Link
                href="/compare"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                Compare Tools
              </Link>
            </div>

            <div className="space-y-1.5">
              <p className="px-2 text-xs font-semibold tracking-wider text-text-tertiary uppercase">
                Solutions
              </p>
              {SOLUTIONS_CATALOG.map((vertical) => (
                <Link
                  key={vertical.slug}
                  href={`/solutions/${vertical.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-md px-2.5 text-sm font-medium text-text-secondary hover:bg-surface-muted hover:text-foreground"
                >
                  {vertical.shortLabel}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-2.5 border-t border-border p-5">
            {authCta.mode === "signedIn" ? (
              <Link
                href={authCta.primaryHref}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  buttonVariants(),
                  "min-h-[44px] w-full justify-center gap-1.5 text-sm",
                )}
              >
                <span>Open dashboard</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    buttonVariants(),
                    "min-h-[44px] w-full justify-center gap-1.5 text-sm",
                  )}
                >
                  <span>Get started</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "min-h-[44px] w-full justify-center text-sm",
                  )}
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

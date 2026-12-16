"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Building2,
  ChevronDown,
  GitBranch,
  GraduationCap,
  Inbox,
  Kanban,
  Megaphone,
  Menu,
  PlayCircle,
  Scale,
  ShoppingBag,
  Sparkles,
  Store,
  Users,
  Workflow,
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

type DropdownKey = "platform" | "solutions" | "resources" | null;

const PLATFORM_ITEMS = [
  {
    href: "/#feature-tabs",
    title: "Shared Inbox",
    desc: "Multi-agent WhatsApp conversations with clear ownership.",
    icon: Inbox,
  },
  {
    href: "/demo",
    title: "Contacts",
    desc: "Unified buyer records, tags, custom fields & history.",
    icon: Users,
  },
  {
    href: "/#feature-tabs",
    title: "Sales CRM",
    desc: "Kanban opportunity tracking connected to every chat.",
    icon: Kanban,
  },
  {
    href: "/#feature-tabs",
    title: "Campaigns",
    desc: "Meta-approved template broadcasts with live delivery.",
    icon: Megaphone,
  },
  {
    href: "/#feature-tabs",
    title: "Automations",
    desc: "Rule-based assignment, tagging & timely follow-ups.",
    icon: GitBranch,
  },
  {
    href: "/#feature-tabs",
    title: "Flows",
    desc: "Visual branching menus & button responses (Beta).",
    icon: Workflow,
  },
  {
    href: "/#feature-tabs",
    title: "AI Agents",
    desc: "Optional BYO-key draft suggestions & human handover.",
    icon: Bot,
  },
] as const;

const RESOURCE_ITEMS = [
  {
    href: "/demo",
    title: "Interactive Sandbox",
    desc: "Try Zest live with fictional SMB workflows immediately.",
    icon: PlayCircle,
  },
  {
    href: "/help",
    title: "Documentation & Setup",
    desc: "WhatsApp Cloud API pairing, 24h rules & DB setup.",
    icon: BookOpen,
  },
  {
    href: "/compare",
    title: "Compare Alternatives",
    desc: "Direct Meta API connection vs markup resellers.",
    icon: Scale,
  },
  {
    href: "/about",
    title: "About Zest",
    desc: "Our mission, transparent approach & MIT core.",
    icon: Sparkles,
  },
] as const;

const SOLUTION_ICONS: Record<string, typeof Building2> = {
  "real-estate": Building2,
  coaching: GraduationCap,
  agencies: Megaphone,
  ecommerce: ShoppingBag,
  "local-businesses": Store,
};

interface ZestNavbarProps {
  /** True on dark Midnight Emerald hero routes so header starts transparent light-on-dark. */
  heroOverlay?: boolean;
}

export function ZestNavbar({ heroOverlay = false }: ZestNavbarProps) {
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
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

  const isTransparentHero = heroOverlay && !scrolled;

  const toggleMenu = (key: Exclude<DropdownKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={navRef}
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        isTransparentHero
          ? "bg-[#071F19] text-[#F6F5EF]"
          : scrolled
            ? "px-3 pt-2.5 sm:px-6"
            : "border-b border-border bg-background/95 text-foreground supports-backdrop-filter:backdrop-blur-md",
      )}
    >
      <div
        className={cn(
          "mx-auto flex items-center justify-between gap-4 transition-all duration-300",
          scrolled
            ? "h-14 max-w-6xl rounded-full border border-[#D8E1D8] bg-[#FFFFFF]/95 px-4 text-[#14221B] shadow-soft-2 supports-backdrop-filter:backdrop-blur-md dark:border-[#1D483B] dark:bg-[#0C2A22]/95 dark:text-[#F6F5EF] sm:px-6"
            : "h-16 max-w-6xl px-4 sm:px-6 lg:px-8",
        )}
      >
        <div className="flex items-center gap-7">
          <Link
            href="/"
            aria-label="Zest home"
            className="inline-flex min-h-[44px] items-center rounded-sm px-1 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none md:min-h-0"
          >
            <ZestLogo size="md" tone={isTransparentHero ? "inverse" : "default"} />
          </Link>

          <nav aria-label="Primary marketing" className="hidden items-center gap-1 lg:flex">
            {/* Platform mega-menu */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "platform"}
                aria-haspopup="true"
                onClick={() => toggleMenu("platform")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[15px] font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                  isTransparentHero
                    ? "text-[#F6F5EF]/90 hover:bg-white/10 hover:text-[#BDF9B5]"
                    : "text-foreground/80 hover:bg-surface-muted hover:text-foreground",
                )}
              >
                <span>Platform</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform duration-150",
                    openMenu === "platform" && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {openMenu === "platform" ? (
                <div className="absolute top-full left-0 mt-3 w-[560px] rounded-2xl border border-[#D8E1D8] bg-[#FFFFFF] p-3.5 text-[#14221B] shadow-soft-2 dark:border-[#1D483B] dark:bg-[#0C2A22] dark:text-[#F6F5EF]">
                  <div className="grid grid-cols-2 gap-1.5">
                    {PLATFORM_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F6F5EF] dark:hover:bg-[#11362C]"
                        >
                          <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E5F2EB] text-[#105641] dark:bg-[#11362C] dark:text-[#BDF9B5]">
                            <Icon className="size-4" strokeWidth={1.6} aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold">{item.title}</span>
                            <span className="mt-0.5 block text-xs leading-snug text-[#64736A] dark:text-[#A8BDB2]">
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

            {/* Solutions mega-menu */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "solutions"}
                aria-haspopup="true"
                onClick={() => toggleMenu("solutions")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[15px] font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                  isTransparentHero
                    ? "text-[#F6F5EF]/90 hover:bg-white/10 hover:text-[#BDF9B5]"
                    : "text-foreground/80 hover:bg-surface-muted hover:text-foreground",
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
                <div className="absolute top-full left-0 mt-3 w-[380px] rounded-2xl border border-[#D8E1D8] bg-[#FFFFFF] p-3 text-[#14221B] shadow-soft-2 dark:border-[#1D483B] dark:bg-[#0C2A22] dark:text-[#F6F5EF]">
                  <div className="space-y-1">
                    {SOLUTIONS_CATALOG.map((vertical) => {
                      const Icon = SOLUTION_ICONS[vertical.slug] ?? Building2;
                      return (
                        <Link
                          key={vertical.slug}
                          href={`/solutions/${vertical.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#F6F5EF] dark:hover:bg-[#11362C]"
                        >
                          <Icon
                            className="mt-0.5 size-4 shrink-0 text-[#105641] dark:text-[#BDF9B5]"
                            aria-hidden="true"
                          />
                          <span>
                            <span className="block text-sm font-semibold">
                              {vertical.shortLabel}
                            </span>
                            <span className="mt-0.5 block text-xs text-[#64736A] dark:text-[#A8BDB2]">
                              {vertical.audience}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>

            <Link
              href="/pricing"
              className={cn(
                "rounded-full px-3 py-1.5 text-[15px] font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                isTransparentHero
                  ? "text-[#F6F5EF]/90 hover:bg-white/10 hover:text-[#BDF9B5]"
                  : "text-foreground/80 hover:bg-surface-muted hover:text-foreground",
              )}
            >
              Pricing
            </Link>

            {/* Resources mega-menu */}
            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === "resources"}
                aria-haspopup="true"
                onClick={() => toggleMenu("resources")}
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[15px] font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                  isTransparentHero
                    ? "text-[#F6F5EF]/90 hover:bg-white/10 hover:text-[#BDF9B5]"
                    : "text-foreground/80 hover:bg-surface-muted hover:text-foreground",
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
                <div className="absolute top-full left-0 mt-3 w-[360px] rounded-2xl border border-[#D8E1D8] bg-[#FFFFFF] p-3 text-[#14221B] shadow-soft-2 dark:border-[#1D483B] dark:bg-[#0C2A22] dark:text-[#F6F5EF]">
                  <div className="space-y-1">
                    {RESOURCE_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href + item.title}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F6F5EF] dark:hover:bg-[#11362C]"
                        >
                          <Icon
                            className="mt-0.5 size-4 shrink-0 text-[#105641] dark:text-[#BDF9B5]"
                            aria-hidden="true"
                          />
                          <span>
                            <span className="block text-sm font-semibold">{item.title}</span>
                            <span className="mt-0.5 block text-xs leading-snug text-[#64736A] dark:text-[#A8BDB2]">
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

            <Link
              href="/about"
              className={cn(
                "rounded-full px-3 py-1.5 text-[15px] font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                isTransparentHero
                  ? "text-[#F6F5EF]/90 hover:bg-white/10 hover:text-[#BDF9B5]"
                  : "text-foreground/80 hover:bg-surface-muted hover:text-foreground",
              )}
            >
              Company
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <ModeToggle
            className={
              isTransparentHero
                ? "text-[#F6F5EF] hover:bg-white/10 hover:text-[#BDF9B5]"
                : undefined
            }
          />

          {authCta.mode === "signedIn" ? (
            <Link
              href={authCta.primaryHref}
              className={cn(
                "hidden min-h-[38px] items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors sm:inline-flex",
                isTransparentHero
                  ? "bg-[#BDF9B5] text-[#071F19] hover:bg-[#A4F39B]"
                  : "bg-[#105641] text-white hover:bg-[#0B4131]",
              )}
            >
              <span>Open dashboard</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href="/login"
                className={cn(
                  "inline-flex min-h-[38px] items-center rounded-full px-3.5 text-sm font-medium transition-colors",
                  isTransparentHero
                    ? "text-[#F6F5EF] hover:bg-white/10"
                    : "text-foreground hover:bg-surface-muted",
                )}
              >
                Login
              </Link>
              <Link
                href="/signup"
                className={cn(
                  "inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition-colors",
                  isTransparentHero
                    ? "bg-[#BDF9B5] text-[#071F19] hover:bg-[#A4F39B]"
                    : "bg-[#105641] text-white hover:bg-[#0B4131]",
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
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none lg:hidden",
              isTransparentHero
                ? "text-[#F6F5EF] hover:bg-white/10"
                : "text-foreground hover:bg-surface-muted",
            )}
          >
            <Menu className="size-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-[88vw] max-w-sm gap-0 overflow-y-auto p-0">
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle>
              <ZestLogo size="sm" />
            </SheetTitle>
          </SheetHeader>

          <div className="space-y-6 p-5">
            <div className="space-y-1">
              <p className="px-2 text-xs font-semibold tracking-wider text-text-tertiary uppercase">
                Platform &amp; Resources
              </p>
              {[
                { href: "/#platform-architecture", label: "Platform Overview" },
                { href: "/demo", label: "Interactive Demo" },
                { href: "/pricing", label: "Pricing (from ₹299/mo)" },
                { href: "/help", label: "Help & Documentation" },
                { href: "/compare", label: "Compare Options" },
                { href: "/about", label: "About Zest" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
                >
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="space-y-1">
              <p className="px-2 text-xs font-semibold tracking-wider text-text-tertiary uppercase">
                Solutions
              </p>
              {SOLUTIONS_CATALOG.map((vertical) => (
                <Link
                  key={vertical.slug}
                  href={`/solutions/${vertical.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-2.5 text-sm font-medium text-text-secondary hover:bg-surface-muted hover:text-foreground"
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
                className={cn(buttonVariants(), "min-h-[44px] w-full justify-center gap-1.5 rounded-full")}
              >
                <span>Open dashboard</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  href="/signup"
                  onClick={() => setMobileOpen(false)}
                  className={cn(buttonVariants(), "min-h-[44px] w-full justify-center gap-1.5 rounded-full")}
                >
                  <span>Get started</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className={cn(buttonVariants({ variant: "outline" }), "min-h-[44px] w-full justify-center rounded-full")}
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

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
} from "lucide-react";

import { ZestLogo } from "@/components/brand/zest-logo";
import { MagneticWrap } from "@/components/marketing/motion-primitives";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLandingSession } from "@/hooks/use-landing-session";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { EASING, SPRING, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type DropdownKey = "platform" | "solutions" | "resources" | null;

const PILLAR_NAV_ITEMS = [
  {
    index: "01",
    href: "/#workbench",
    title: "Shared Team Inbox",
    desc: "Multi-agent queues, 24h reply timer, private team notes & delivery ticks.",
    icon: Inbox,
  },
  {
    index: "02",
    href: "/#pillars",
    title: "Contacts & Kanban CRM",
    desc: "Phone-deduped CSV profiles, custom fields, and ₹ stage pipelines.",
    icon: Kanban,
  },
  {
    index: "03",
    href: "/#workbench",
    title: "Campaigns & Visual Flows",
    desc: "Meta-approved templates, interactive button menus & follow-up rules.",
    icon: GitBranch,
  },
  {
    index: "04",
    href: "/#pillars",
    title: "Cloud API, BYO AI & MCP",
    desc: "0% markup Cloud API, optional BYO OpenAI/Anthropic key & REST/MCP.",
    icon: Bot,
  },
] as const;

const RESOURCE_ITEMS = [
  {
    href: "/demo",
    title: "Interactive Sandbox",
    desc: "Test inbox, deals & rules in memory without signup.",
    icon: PlayCircle,
  },
  {
    href: "/pricing",
    title: "Transparent INR Pricing",
    desc: "Starter ₹299 to Agency ₹2,499 with 0% Meta markup.",
    icon: Scale,
  },
  {
    href: "/help",
    title: "Documentation & Setup",
    desc: "WABA keys, 24h Meta policy & Supabase schema setup.",
    icon: BookOpen,
  },
  {
    href: "/compare",
    title: "Direct API vs Resellers",
    desc: "See how self-owned Cloud API beats markup tiers.",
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
  /** Retained for prop compatibility across public pages. */
  heroOverlay?: boolean;
}

export function ZestNavbar({ heroOverlay = false }: ZestNavbarProps) {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
      data-hero-overlay={heroOverlay ? "true" : "false"}
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-200 supports-backdrop-filter:backdrop-blur-[14px]",
        scrolled
          ? "border-[#E2E6ED] bg-[#F5F6F8]/88 shadow-[0_6px_24px_-12px_rgba(14,17,22,0.08)]"
          : "border-[#E2E6ED]/80 bg-[#F5F6F8]/82",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            aria-label="Zest home"
            className="inline-flex min-h-[44px] items-center rounded-md px-1 focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none md:min-h-0"
          >
            <ZestLogo size="md" />
          </Link>

          <nav
            aria-label="Primary marketing"
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden items-center gap-1 lg:flex"
          >
            {/* 01-04 Platform Mega Dropdown */}
            <div className="relative" onMouseEnter={() => setHoveredNav("platform")}>
              <button
                type="button"
                aria-expanded={openMenu === "platform"}
                aria-haspopup="true"
                onClick={() => toggleMenu("platform")}
                className="relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium text-[#0E1116] transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
              >
                {hoveredNav === "platform" || openMenu === "platform" ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "zest-nav-hover-pill"}
                    transition={SPRING.snappy}
                    className="absolute inset-0 -z-10 rounded-full bg-[#EBEEF2]"
                  />
                ) : null}
                <span>Platform</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 text-[#4B5563] transition-transform duration-150",
                    openMenu === "platform" && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {openMenu === "platform" ? (
                  <motion.div
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASING.emphasizedOut }}
                    data-lenis-prevent
                    className="absolute top-full left-0 mt-3 w-[560px] overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white p-3 shadow-[0_24px_48px_-16px_rgba(14,17,22,0.14)]"
                  >
                    <div className="mb-2 flex items-center justify-between border-b border-[#E2E6ED] px-2.5 pb-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider text-[#8A94A6] uppercase">
                        Platform Pillars · 01 — 04
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0369A1]">
                        Cloud API Direct
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {PILLAR_NAV_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.index}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="group flex items-start gap-3 rounded-xl border border-transparent p-2.5 transition-colors hover:border-[#E2E6ED] hover:bg-[#F5F6F8]"
                          >
                            <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#BAE6FD] bg-[#EFF6FF] text-[#0369A1] transition-colors group-hover:border-[#FDE047] group-hover:bg-[#FEF9C3] group-hover:text-[#0E1116]">
                              <Icon className="size-4" strokeWidth={1.7} aria-hidden="true" />
                            </span>
                            <span className="min-w-0">
                              <span className="flex items-center gap-1.5">
                                <span className="font-mono text-[11px] font-semibold text-[#8A94A6] tabular-nums">
                                  {item.index}
                                </span>
                                <span className="text-sm font-semibold text-[#0E1116]">
                                  {item.title}
                                </span>
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-[#4B5563]">
                                {item.desc}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Solutions dropdown */}
            <div className="relative" onMouseEnter={() => setHoveredNav("solutions")}>
              <button
                type="button"
                aria-expanded={openMenu === "solutions"}
                aria-haspopup="true"
                onClick={() => toggleMenu("solutions")}
                className="relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium text-[#0E1116] transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
              >
                {hoveredNav === "solutions" || openMenu === "solutions" ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "zest-nav-hover-pill"}
                    transition={SPRING.snappy}
                    className="absolute inset-0 -z-10 rounded-full bg-[#EBEEF2]"
                  />
                ) : null}
                <span>Solutions</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 text-[#4B5563] transition-transform duration-150",
                    openMenu === "solutions" && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {openMenu === "solutions" ? (
                  <motion.div
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASING.emphasizedOut }}
                    data-lenis-prevent
                    className="absolute top-full left-0 mt-3 w-[360px] rounded-2xl border border-[#E2E6ED] bg-white p-2.5 shadow-[0_24px_48px_-16px_rgba(14,17,22,0.14)]"
                  >
                    {SOLUTIONS_CATALOG.map((vertical) => {
                      const Icon = SOLUTION_ICONS[vertical.slug] ?? Building2;
                      return (
                        <Link
                          key={vertical.slug}
                          href={`/solutions/${vertical.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F5F6F8]"
                        >
                          <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116] transition-colors group-hover:border-[#BAE6FD] group-hover:bg-[#E0F2FE] group-hover:text-[#0369A1]">
                            <Icon className="size-4" strokeWidth={1.7} aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-[#0E1116]">
                              {vertical.shortLabel}
                            </span>
                            <span className="mt-0.5 block text-xs text-[#4B5563]">
                              {vertical.audience}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <Link
              href="/pricing"
              onMouseEnter={() => setHoveredNav("pricing")}
              className="relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-[#0E1116] transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
            >
              {hoveredNav === "pricing" ? (
                <motion.span
                  layoutId={reducedMotion ? undefined : "zest-nav-hover-pill"}
                  transition={SPRING.snappy}
                  className="absolute inset-0 -z-10 rounded-full bg-[#EBEEF2]"
                />
              ) : null}
              <span>Pricing</span>
            </Link>

            <Link
              href="/demo"
              onMouseEnter={() => setHoveredNav("demo")}
              className="relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium text-[#0E1116] transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
            >
              {hoveredNav === "demo" ? (
                <motion.span
                  layoutId={reducedMotion ? undefined : "zest-nav-hover-pill"}
                  transition={SPRING.snappy}
                  className="absolute inset-0 -z-10 rounded-full bg-[#EBEEF2]"
                />
              ) : null}
              <span>Interactive Demo</span>
            </Link>

            {/* Resources dropdown */}
            <div className="relative" onMouseEnter={() => setHoveredNav("resources")}>
              <button
                type="button"
                aria-expanded={openMenu === "resources"}
                aria-haspopup="true"
                onClick={() => toggleMenu("resources")}
                className="relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium text-[#0E1116] transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
              >
                {hoveredNav === "resources" || openMenu === "resources" ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "zest-nav-hover-pill"}
                    transition={SPRING.snappy}
                    className="absolute inset-0 -z-10 rounded-full bg-[#EBEEF2]"
                  />
                ) : null}
                <span>Resources</span>
                <ChevronDown
                  className={cn(
                    "size-3.5 text-[#4B5563] transition-transform duration-150",
                    openMenu === "resources" && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {openMenu === "resources" ? (
                  <motion.div
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: EASING.emphasizedOut }}
                    data-lenis-prevent
                    className="absolute top-full left-0 mt-3 w-[340px] rounded-2xl border border-[#E2E6ED] bg-white p-2.5 shadow-[0_24px_48px_-16px_rgba(14,17,22,0.14)]"
                  >
                    {RESOURCE_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#F5F6F8]"
                        >
                          <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116] transition-colors group-hover:border-[#BAE6FD] group-hover:bg-[#E0F2FE] group-hover:text-[#0369A1]">
                            <Icon className="size-4" strokeWidth={1.7} aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-[#0E1116]">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-xs text-[#4B5563]">
                              {item.desc}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </nav>
        </div>

        {/* Desktop actions (no dark mode switch on public marketing bar) */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={authCta.secondaryHref}
            className="inline-flex min-h-[38px] items-center rounded-full px-3.5 text-sm font-medium text-[#4B5563] transition-colors hover:bg-[#EBEEF2] hover:text-[#0E1116]"
          >
            {authCta.mode === "signedIn" ? "Open inbox" : "Log in"}
          </Link>

          <MagneticWrap>
            <Link
              href={authCta.primaryHref}
              className="group inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[#0E1116] px-4.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#FACC15] hover:text-[#0E1116] focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
            >
              <span>{authCta.mode === "signedIn" ? "Open dashboard" : "Get started"}</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </MagneticWrap>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex size-11 items-center justify-center rounded-full border border-[#E2E6ED] bg-white text-[#0E1116] transition-colors hover:bg-[#EBEEF2] lg:hidden"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Drawer (44px touch targets + Lenis prevent) */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          data-lenis-prevent
          className="w-[88vw] max-w-sm border-l border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116]"
        >
          <SheetHeader className="border-b border-[#E2E6ED] pb-4 text-left">
            <SheetTitle>
              <ZestLogo size="md" />
            </SheetTitle>
          </SheetHeader>

          <div className="mt-5 flex flex-col gap-5 overflow-y-auto pb-8">
            <div className="space-y-1.5">
              <p className="px-2 font-mono text-[11px] font-semibold tracking-wider text-[#8A94A6] uppercase">
                Platform Pillars
              </p>
              {PILLAR_NAV_ITEMS.map((item) => (
                <Link
                  key={item.index}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#0E1116] hover:bg-white"
                >
                  <span>{item.title}</span>
                  <span className="font-mono text-xs text-[#8A94A6]">{item.index}</span>
                </Link>
              ))}
            </div>

            <div className="space-y-1.5 border-t border-[#E2E6ED] pt-4">
              <p className="px-2 font-mono text-[11px] font-semibold tracking-wider text-[#8A94A6] uppercase">
                Explore
              </p>
              {[
                { href: "/demo", label: "Interactive Demo" },
                { href: "/pricing", label: "Pricing (from ₹299/mo)" },
                { href: "/solutions", label: "Industry Solutions" },
                { href: "/compare", label: "Compare Tools" },
                { href: "/help", label: "Help & Setup Docs" },
                { href: "/about", label: "About Zest" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3 py-2 text-sm font-medium text-[#0E1116] hover:bg-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="space-y-2.5 border-t border-[#E2E6ED] pt-4">
              <Link
                href={authCta.secondaryHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#E2E6ED] bg-white px-4 text-sm font-semibold text-[#0E1116]"
              >
                {authCta.mode === "signedIn" ? "Open inbox" : "Log in"}
              </Link>
              <Link
                href={authCta.primaryHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#FACC15] px-4 text-sm font-semibold text-[#0E1116] ring-1 ring-[#EAB308]"
              >
                <span>{authCta.mode === "signedIn" ? "Open dashboard" : "Start free workspace"}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

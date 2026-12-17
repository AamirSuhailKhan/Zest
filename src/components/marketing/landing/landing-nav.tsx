"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";

import { ZestLogo } from "@/components/brand/zest-logo";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useLandingSession } from "@/hooks/use-landing-session";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { DURATION, EASING, SPRING, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type OpenMenu = "product" | "solutions" | null;

const PRODUCT_LINKS = [
  { href: "#connect", label: "Shared inbox", desc: "One team inbox with private notes and routing" },
  { href: "#organize", label: "Customer profiles", desc: "Full details, tags and history beside every chat" },
  { href: "#convert", label: "Sales pipeline", desc: "Track deals clearly from new enquiry to win" },
  { href: "#automate", label: "Automation & flows", desc: "Automatic routing with reply-window protection" },
] as const;

export function LandingNav() {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const cta = resolveLandingAuthCta(isAuthenticated);

  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 16);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-colors duration-200",
          scrolled
            ? "border-[#E2E6ED] bg-white/95 backdrop-blur-md"
            : "border-transparent bg-[#F5F6F8]/85 backdrop-blur-sm",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              aria-label="Go to Zest homepage"
              className="inline-flex min-h-[44px] items-center rounded-md focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none md:min-h-0"
            >
              <ZestLogo size="md" />
            </Link>

            <nav
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredKey(null)}
              className="hidden items-center gap-1 lg:flex"
            >
              {/* Product dropdown */}
              <div className="relative" onMouseEnter={() => setHoveredKey("product")}>
                <button
                  type="button"
                  aria-expanded={openMenu === "product"}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu((m) => (m === "product" ? null : "product"))}
                  className="relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-[#0E1116] transition-colors hover:text-[#0369A1] focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none"
                >
                  {hoveredKey === "product" || openMenu === "product" ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "landing-nav-indicator"}
                      transition={SPRING.snappy}
                      className="absolute inset-0 -z-10 rounded-md bg-white/90 ring-1 ring-[#E2E6ED]"
                    />
                  ) : null}
                  <span>Product</span>
                  <ChevronDown
                    className={cn(
                      "size-3.5 text-[#4B5563] transition-transform duration-150",
                      openMenu === "product" && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence>
                  {openMenu === "product" ? (
                    <motion.div
                      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      transition={{ duration: DURATION.fast, ease: EASING.emphasizedOut }}
                      className="absolute top-full left-0 mt-2.5 w-[480px] rounded-xl border border-[#E2E6ED] bg-white p-2 shadow-[0_18px_38px_-14px_rgba(14,17,22,0.12)]"
                    >
                      <div className="grid grid-cols-1 gap-1">
                        {PRODUCT_LINKS.map((item) => (
                          <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setOpenMenu(null)}
                            className="flex flex-col rounded-lg px-3 py-2.5 transition-colors hover:bg-[#F5F6F8]"
                          >
                            <span className="text-sm font-semibold text-[#0E1116]">
                              {item.label}
                            </span>
                            <span className="text-xs text-[#4B5563]">{item.desc}</span>
                          </a>
                        ))}
                      </div>
                      <div className="mt-1 border-t border-[#E2E6ED] pt-1">
                        <a
                          href="#workbench"
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold text-[#0369A1] hover:bg-[#E0F2FE]/55"
                        >
                          <span>Explore the 6-stage interactive demo</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              {/* Solutions dropdown */}
              <div className="relative" onMouseEnter={() => setHoveredKey("solutions")}>
                <button
                  type="button"
                  aria-expanded={openMenu === "solutions"}
                  aria-haspopup="true"
                  onClick={() => setOpenMenu((m) => (m === "solutions" ? null : "solutions"))}
                  className="relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-[#0E1116] transition-colors hover:text-[#0369A1] focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none"
                >
                  {hoveredKey === "solutions" || openMenu === "solutions" ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "landing-nav-indicator"}
                      transition={SPRING.snappy}
                      className="absolute inset-0 -z-10 rounded-md bg-white/90 ring-1 ring-[#E2E6ED]"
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
                      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      transition={{ duration: DURATION.fast, ease: EASING.emphasizedOut }}
                      className="absolute top-full left-0 mt-2.5 w-[320px] rounded-xl border border-[#E2E6ED] bg-white p-2 shadow-[0_18px_38px_-14px_rgba(14,17,22,0.12)]"
                    >
                      {SOLUTIONS_CATALOG.map((vertical) => (
                        <Link
                          key={vertical.slug}
                          href={`/solutions/${vertical.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="flex flex-col rounded-lg px-3 py-2 transition-colors hover:bg-[#F5F6F8]"
                        >
                          <span className="text-sm font-semibold text-[#0E1116]">
                            {vertical.shortLabel}
                          </span>
                          <span className="truncate text-xs text-[#4B5563]">
                            {vertical.audience}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>

              <a
                href="#pricing"
                onMouseEnter={() => {
                  setHoveredKey("pricing");
                  setOpenMenu(null);
                }}
                className="relative rounded-md px-3 py-1.5 text-sm font-medium text-[#0E1116] transition-colors hover:text-[#0369A1]"
              >
                {hoveredKey === "pricing" ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "landing-nav-indicator"}
                    transition={SPRING.snappy}
                    className="absolute inset-0 -z-10 rounded-md bg-white/90 ring-1 ring-[#E2E6ED]"
                  />
                ) : null}
                <span>Pricing</span>
              </a>

              <Link
                href="/help"
                onMouseEnter={() => {
                  setHoveredKey("resources");
                  setOpenMenu(null);
                }}
                className="relative rounded-md px-3 py-1.5 text-sm font-medium text-[#0E1116] transition-colors hover:text-[#0369A1]"
              >
                {hoveredKey === "resources" ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "landing-nav-indicator"}
                    transition={SPRING.snappy}
                    className="absolute inset-0 -z-10 rounded-md bg-white/90 ring-1 ring-[#E2E6ED]"
                  />
                ) : null}
                <span>Resources</span>
              </Link>
            </nav>
          </div>

          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              href={cta.secondaryHref}
              className="inline-flex h-9 items-center rounded-lg border border-[#E2E6ED] bg-white px-4 text-sm font-medium text-[#0E1116] transition-colors hover:border-[#BAE6FD] hover:bg-[#E0F2FE]/45 hover:text-[#0369A1]"
            >
              {isAuthenticated ? "Inbox" : "Login"}
            </Link>
            <motion.div
              whileHover={reducedMotion ? undefined : { y: -1 }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}
            >
              <Link
                href={cta.primaryHref}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#EAB308] bg-[#FACC15] px-4 text-sm font-semibold text-[#0E1116] transition-colors hover:bg-[#EAB308]"
              >
                <span>{isAuthenticated ? "Open dashboard" : "Get started"}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          <button
            type="button"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#E2E6ED] bg-white px-3 text-sm font-semibold text-[#0E1116] lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="size-4" aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="right"
          data-lenis-prevent
          className="w-[84vw]! max-w-[340px]! overflow-y-auto border-l border-[#E2E6ED] bg-[#F5F6F8] px-0 text-[#0E1116]"
        >
          <SheetHeader className="border-b border-[#E2E6ED] px-5 py-4 text-left">
            <SheetTitle>
              <Link
                href="/"
                aria-label="Go to Zest homepage"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center rounded-md focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none"
              >
                <ZestLogo size="md" />
              </Link>
            </SheetTitle>
          </SheetHeader>
          <nav aria-label="Mobile navigation" className="mt-3 grid gap-1.5 px-5 pb-6">
            {[
              { href: "#connect", label: "Product" },
              { href: "#workbench", label: "Interactive Demo" },
              { href: "#solutions", label: "Solutions" },
              { href: "/pricing", label: "Pricing" },
              { href: "/help", label: "Resources & Help" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-semibold text-[#0E1116] hover:bg-white"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 grid gap-2.5 border-t border-[#E2E6ED] pt-5">
              <Link
                href={cta.secondaryHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#E2E6ED] bg-white px-4 text-sm font-semibold text-[#0E1116]"
              >
                {isAuthenticated ? "Inbox" : "Login"}
              </Link>
              <Link
                href={cta.primaryHref}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#EAB308] bg-[#FACC15] px-4 text-sm font-semibold text-[#0E1116]"
              >
                <span>{isAuthenticated ? "Open dashboard" : "Get started"}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}

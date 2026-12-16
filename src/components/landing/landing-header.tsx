"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Menu, MessageSquare } from "lucide-react";
import { useTranslations } from "next-intl";

import { ModeToggle } from "@/components/layout/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { BRAND } from "@/lib/brand";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { cn } from "@/lib/utils";

interface LandingHeaderProps {
  isAuthenticated: boolean;
}

const NAV_ANCHORS = [
  { href: "#features", labelKey: "features" },
  { href: "#workflow", labelKey: "workflow" },
  { href: "#faq", labelKey: "faq" },
] as const;

export function LandingHeader({ isAuthenticated }: LandingHeaderProps) {
  const t = useTranslations("Landing.nav");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const authCta = resolveLandingAuthCta(isAuthenticated);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 border-b transition-colors duration-150",
        scrolled
          ? "border-border bg-background/85 supports-backdrop-filter:backdrop-blur-md"
          : "border-transparent bg-background",
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm px-1 text-sm font-semibold tracking-tight text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none md:min-h-0"
          >
            <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-soft-1">
              <MessageSquare className="size-3.5" aria-hidden="true" />
            </span>
            <span>{BRAND.name}</span>
          </Link>

          <nav aria-label={BRAND.name} className="hidden items-center gap-1 md:flex">
            {NAV_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-sm px-2.5 py-1.5 text-[0.8125rem] font-medium text-text-secondary transition-colors duration-150 hover:bg-surface-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
              >
                {t(item.labelKey)}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ModeToggle />

          {authCta.mode === "signedIn" ? (
            <Link
              href={authCta.primaryHref}
              className={cn(
                buttonVariants({ size: "sm" }),
                "hidden min-h-[34px] gap-1.5 px-3 sm:inline-flex",
              )}
            >
              <span>{t("openDashboard")}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          ) : (
            <div className="hidden items-center gap-1.5 sm:flex">
              <Link
                href={authCta.secondaryHref}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "min-h-[34px] px-3",
                )}
              >
                {t("signIn")}
              </Link>
              <Link
                href={authCta.primaryHref}
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "min-h-[34px] gap-1.5 px-3",
                )}
              >
                <span>{t("getStarted")}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label={t("openMenu")}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-text-secondary transition-colors duration-150 hover:bg-surface-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none md:hidden"
          >
            <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-[85vw] max-w-xs gap-0 p-0">
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle className="flex items-center gap-2 text-sm font-semibold">
              <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <MessageSquare className="size-3.5" aria-hidden="true" />
              </span>
              <span>{BRAND.name}</span>
            </SheetTitle>
          </SheetHeader>

          <nav className="flex flex-col gap-1 p-4" aria-label={BRAND.name}>
            {NAV_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-sm px-3 text-sm font-medium text-text-secondary transition-colors duration-150 hover:bg-surface-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
              >
                {t(item.labelKey)}
              </a>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-2 border-t border-border p-4">
            {authCta.mode === "signedIn" ? (
              <Link
                href={authCta.primaryHref}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  buttonVariants(),
                  "min-h-[44px] w-full justify-center gap-1.5 text-sm",
                )}
              >
                <span>{t("openDashboard")}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link
                  href={authCta.primaryHref}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    buttonVariants(),
                    "min-h-[44px] w-full justify-center gap-1.5 text-sm",
                  )}
                >
                  <span>{t("getStarted")}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href={authCta.secondaryHref}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "min-h-[44px] w-full justify-center text-sm",
                  )}
                >
                  {t("signIn")}
                </Link>
              </>
            )}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

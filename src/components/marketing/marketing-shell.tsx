import type { ReactNode } from "react";
import { ZestFooter } from "@/components/marketing/zest-footer";
import { ZestNavbar } from "@/components/marketing/zest-navbar";

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to main content
      </a>
      <ZestNavbar />
      <main id="main-content">{children}</main>
      <ZestFooter />
    </div>
  );
}

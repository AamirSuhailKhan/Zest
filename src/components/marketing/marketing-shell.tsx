import type { ReactNode } from "react";
import { LenisProvider } from "@/components/marketing/lenis-provider";
import { ZestFooter } from "@/components/marketing/zest-footer";
import { ZestNavbar } from "@/components/marketing/zest-navbar";

export function MarketingShell({
  children,
  heroOverlay = false,
}: {
  children: ReactNode;
  heroOverlay?: boolean;
}) {
  return (
    <LenisProvider>
      <div className="zest-marketing min-h-screen bg-[#F5F6F8] text-[#0E1116] selection:bg-[#FEF9C3] selection:text-[#0E1116]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#FACC15] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0E1116] focus:ring-2 focus:ring-[#0E1116]"
        >
          Skip to main content
        </a>
        <ZestNavbar heroOverlay={heroOverlay} />
        <main id="main-content">{children}</main>
        <ZestFooter />
      </div>
    </LenisProvider>
  );
}

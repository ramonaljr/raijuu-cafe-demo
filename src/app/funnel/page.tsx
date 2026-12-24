import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { HearthLogo } from "@/components/hearth-logo";
import { SiteFooter } from "@/components/site-footer";
import { FunnelWorkspace } from "@/components/funnel/funnel-workspace";
import { BRAND } from "@/lib/hearth-data";

export default function FunnelPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      {/* Cohesive Workspace Coffee One Charcoal Header */}
      <header data-funnel-chrome className="sticky top-0 z-40 border-b border-white/12 bg-charcoal/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-[72px] sm:px-8 lg:px-10">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <Link
              href="/"
              aria-label="Back to Hearth & Desk flagship"
              className="shrink-0"
            >
              <HearthLogo tone="light" compact />
            </Link>
            <span
              className="hidden h-5 w-px bg-white/15 sm:block"
              aria-hidden="true"
            />
            <span className="hidden items-center gap-1.5 rounded-full border border-terracotta/45 bg-terracotta/15 px-3 py-1 font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-stone sm:inline-flex">
              <span
                className="h-1.5 w-1.5 rounded-full bg-terracotta-light"
                aria-hidden="true"
              />
              Funnel + Hospitality CRM Demo
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <a
              href={BRAND.phoneHref}
              className="hidden items-center gap-1.5 font-mono text-xs font-medium text-white/85 transition-colors hover:text-terracotta-light md:inline-flex"
            >
              <Phone
                className="h-3.5 w-3.5 text-terracotta-light"
                aria-hidden="true"
              />
              {BRAND.phone}
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-terracotta-light hover:bg-terracotta"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Back to Flagship</span>
              <span className="sm:hidden">Home</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 bg-canvas">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-5 py-16 text-center font-mono text-xs text-muted-ink">
              Loading Hearth &amp; Desk qualifier &amp; CRM…
            </div>
          }
        >
          <FunnelWorkspace />
        </Suspense>
      </main>

      <div data-funnel-chrome>
        <SiteFooter tone="dark" />
      </div>
    </div>
  );
}

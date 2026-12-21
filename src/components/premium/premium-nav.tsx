"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { HearthLogo } from "@/components/hearth-logo";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import { BRAND } from "@/lib/hearth-data";

const NAV_LINKS = [
  { id: "passes", href: "#passes", label: "Coworking" },
  { id: "how-it-works", href: "#how-it-works", label: "How It Works" },
  { id: "menu", href: "#menu", label: "Coffee Bar" },
  { id: "rooms", href: "#rooms", label: "Meeting Rooms" },
  { id: "faq", href: "#faq", label: "FAQ" },
] as const;

export function PremiumNav() {
  const reducedMotion = useSafeReducedMotion();
  const [activeId, setActiveId] = useState<string>("passes");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Workspace Coffee One utility bar */}
      <div className="border-b border-line bg-stone text-charcoal">
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-4 px-5 text-[11px] sm:px-8 lg:px-10">
          <p className="truncate font-mono font-medium uppercase tracking-[0.14em] text-muted-ink">
            Coffee &amp; Coworking · {BRAND.city}
          </p>
          <div className="flex shrink-0 items-center gap-3 font-medium">
            <a
              href="#how-it-works"
              className="hidden text-muted-ink transition-colors hover:text-terracotta sm:inline"
            >
              First visit
            </a>
            <span
              className="hidden h-3 w-px bg-line-strong sm:block"
              aria-hidden="true"
            />
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tabular-nums text-charcoal transition-colors hover:text-terracotta"
            >
              <Phone className="h-3 w-3 text-terracotta" aria-hidden="true" />
              <span className="hidden sm:inline">Hotline:</span> {BRAND.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky editorial navigation */}
      <div
        className={`relative border-b border-line bg-canvas/95 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "shadow-[0_10px_30px_-20px_rgba(36,35,33,0.22)]" : ""
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            className="shrink-0 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
            aria-label={`${BRAND.name} home`}
          >
            <HearthLogo tone="dark" compact />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative py-2 text-[13px] font-semibold tracking-[-0.01em] whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-terracotta"
                      : "text-charcoal/80 hover:text-charcoal"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="premium-nav-active"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-terracotta"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              href="/funnel"
              className="hidden items-center gap-1.5 rounded-[2px] bg-charcoal px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap text-white transition-colors hover:bg-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:inline-flex"
            >
              Reserve a Seat
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="premium-mobile-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line bg-canvas text-charcoal transition-colors hover:border-charcoal lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* 2px terracotta scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-terracotta"
          style={reducedMotion ? { scaleX: 0 } : { scaleX: smoothProgress }}
        />

        {/* Accessible mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="premium-mobile-drawer"
              aria-label="Mobile navigation"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.2 }}
              className="border-t border-line bg-canvas px-5 py-5 shadow-xl lg:hidden"
            >
              <div className="flex flex-col divide-y divide-line">
                {NAV_LINKS.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between py-3.5 text-sm font-semibold ${
                        isActive ? "text-terracotta" : "text-charcoal"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                        Jump
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <Link
                  href="/funnel"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-terracotta px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-terracotta-hover"
                >
                  Reserve a Seat
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] border border-line bg-stone px-4 py-2.5 font-mono text-xs font-medium tabular-nums text-charcoal"
                >
                  <Phone className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  {BRAND.phone}
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

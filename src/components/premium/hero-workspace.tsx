"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Coffee, MapPin, Star, Wifi } from "lucide-react";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import { BRAND, LOCATIONS, MEDIA } from "@/lib/hearth-data";

const TICKER_ITEMS = [
  "Mon–Fri 7 AM–9 PM",
  "3 Dallas & Austin locations",
  "Gigabit Wi-Fi",
  "Espresso bar included",
  "Power at every oak seat",
  "Acoustic call booths",
  "Boardrooms for 4–12 guests",
  "Walk-ins always welcome",
] as const;

export function HeroWorkspace() {
  const reducedMotion = useSafeReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.07]);

  const totalOpenSeats = LOCATIONS.reduce((sum, loc) => sum + loc.openSeats, 0);

  return (
    <section
      ref={heroRef}
      aria-label="Hearth & Desk hero"
      className="relative w-full overflow-x-clip border-b border-line bg-canvas"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:h-[calc(100svh-105px)] lg:max-h-[820px] lg:min-h-[640px] lg:grid-cols-12 lg:overflow-hidden xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_52px]">
        {/* Left half: Full-bleed warm sunlit cafe photo with scroll-linked push-in */}
        <div className="relative min-h-[250px] overflow-hidden bg-charcoal sm:min-h-[420px] lg:col-span-6 lg:min-h-0 xl:col-span-1">
          <motion.div
            style={
              reducedMotion
                ? undefined
                : { y: mediaY, scale: mediaScale }
            }
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={MEDIA.heroCafe}
              alt="Sunlit Hearth & Desk interior with wooden tables, espresso bar, and remote workers on laptops"
              className="h-full w-full object-cover object-[50%_58%]"
            />
          </motion.div>

          {/* Subtle bottom editorial scrim for crisp photo badge legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal/75 via-charcoal/25 to-transparent"
          />

          <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-3 sm:inset-x-7 sm:bottom-7">
            <div className="inline-flex items-center gap-2 border border-white/25 bg-charcoal/85 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-terracotta-light" aria-hidden="true" />
              <span>Bishop Arts · East 6th · Uptown</span>
            </div>
            <div className="inline-flex items-center gap-1.5 border border-white/25 bg-charcoal/85 px-3 py-1.5 font-mono text-[11px] font-semibold tabular-nums text-white backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 fill-terracotta-light text-terracotta-light" aria-hidden="true" />
              {BRAND.rating} ({BRAND.reviewCount})
            </div>
          </div>
        </div>

        {/* Right half: Crisp white Workspace Coffee One editorial lockup */}
        <div className="flex flex-col justify-between bg-canvas px-5 py-7 sm:px-10 sm:py-12 lg:col-span-6 lg:px-12 lg:pt-8 lg:pb-20 xl:col-span-1 xl:px-14 xl:pt-10 xl:pb-20">
          <div className="my-auto max-w-[540px]">
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.45 }}
              className="inline-flex items-center gap-2 border border-terracotta/30 bg-terracotta-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
              Open Daily · Walk-Ins &amp; Bookings
            </motion.p>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }
              }
              className="mt-4 font-serif text-[clamp(2.05rem,3.6vw,3.3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-charcoal sm:mt-6"
            >
              A coffee shop where you can rent a workspace
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 0.14 }
              }
              className="mt-3.5 max-w-[46ch] text-[16px] leading-[1.68] text-muted-ink sm:mt-5 sm:text-[17px]"
            >
              Work for an hour or all day, with the coffee bar, power and Wi-Fi
              close at hand.
            </motion.p>

            {/* Primary CTA + Secondary Route */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 0.22 }
              }
              className="mt-6 flex flex-wrap items-center gap-4 sm:mt-8"
            >
              <ScrollcraftMagnet>
                <a
                  href="#passes"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-terracotta px-6 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white shadow-[0_14px_28px_-14px_rgba(180,52,24,0.65)] transition-colors hover:bg-terracotta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  Explore seats &amp; passes
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </ScrollcraftMagnet>

              <Link
                href="/funnel?space=private-meeting-room"
                className="inline-flex items-center gap-1.5 border-b border-charcoal/35 pb-1 text-[13px] font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
              >
                Reserve a meeting room
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Live Open-Seat Availability Strip */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 0.28 }
              }
              className="mt-8 border border-line bg-stone p-4"
            >
              <div className="flex items-center justify-between gap-3 border-b border-line pb-2.5">
                <div className="flex items-center gap-2 text-[12px] font-semibold text-charcoal">
                  <span className="relative flex h-2.5 w-2.5">
                    {!reducedMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terracotta opacity-60" />
                    )}
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-terracotta" />
                  </span>
                  <span className="tabular-nums">
                    {totalOpenSeats} open seats right now
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                  Live Snapshot
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {LOCATIONS.map((loc) => (
                  <a
                    key={loc.id}
                    href="#passes"
                    className="group min-w-0 pr-2 transition-colors hover:text-terracotta"
                  >
                    <p className="truncate text-[11px] font-semibold text-charcoal group-hover:text-terracotta">
                      {loc.neighborhood}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] tabular-nums text-muted-ink">
                      {loc.openSeats} open
                    </p>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Crisp Editorial Bottom Metric Row */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-5 lg:mt-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                Drop-In Rate
              </p>
              <p className="mt-1 font-serif text-lg font-bold tabular-nums text-terracotta">
                $9<span className="font-sans text-xs font-medium text-muted-ink">/hr</span>
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                Connection
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-charcoal">
                <Wifi className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                1 Gbps
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                Day Pass
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-charcoal">
                <Coffee className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                Drink incl.
              </p>
            </div>
          </div>
        </div>

        {/* Far right edge: Iconic Workspace Coffee One Vertical Scrolling Ticker Rail */}
        <aside
          aria-label="Hearth & Desk highlights ticker"
          className="relative hidden overflow-hidden border-l border-line bg-stone xl:block"
        >
          <div className="cafe-vertical-ticker absolute inset-x-0 top-0 items-center gap-8 py-6">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex flex-col items-center gap-5"
              >
                <span
                  className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-charcoal/80 whitespace-nowrap"
                  style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                >
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 bg-terracotta"
                />
              </div>
            ))}
          </div>

          {/* Soft bottom fade above DemoSwitcher clearance */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-stone via-stone/95 to-transparent"
          />
        </aside>
      </div>
    </section>
  );
}

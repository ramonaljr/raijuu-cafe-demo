"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  Coffee,
  PlugZap,
  Printer,
  Sparkles,
  Wifi,
} from "lucide-react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import {
  CAFE_MENU,
  CAFE_MENU_CATEGORIES,
  FIRST_VISIT_STEPS,
  MEDIA,
  MEETING_TIERS,
  SEAT_INCLUDES,
  type CafeMenuCategory,
} from "@/lib/hearth-data";

const PERK_ICONS = {
  power: PlugZap,
  wifi: Wifi,
  drink: Coffee,
  booths: Printer,
} as const;

function formatMenuPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function HowMenu() {
  const reducedMotion = useSafeReducedMotion();
  const [activeCategory, setActiveCategory] =
    useState<CafeMenuCategory>("Espresso Bar");

  const wipeRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: wipeProgress } = useScroll({
    target: wipeRef,
    offset: ["start end", "center center"],
  });

  const clipPath = useTransform(
    wipeProgress,
    [0, 1],
    ["inset(14% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]
  );
  const photoScale = useTransform(wipeProgress, [0, 1], [1.08, 1.0]);

  const filteredItems = CAFE_MENU.filter(
    (item) => item.category === activeCategory
  );

  return (
    <>
      {/* Act 3A: Dark Charcoal "First time here?" Split Architectural Card */}
      <section
        id="how-it-works"
        className="cafe-grid-dark scroll-mt-24 bg-charcoal py-16 text-white sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta-light">
                How It Works
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                First time here?
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted-inverse sm:text-[15px]">
              Zero awkward café table hunting and no annual contract required.
              Walk in for an hour, stay until close, or book a suite for your
              team.
            </p>
          </div>

          {/* Crisp White 3-Column Architectural Card */}
          <div className="grid grid-cols-1 divide-y divide-line border border-white/10 bg-canvas text-charcoal lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Column: Step 1 / 2 / 3 with Terracotta Outlined Pills */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div className="space-y-6">
                {FIRST_VISIT_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="border-b border-line pb-5 last:border-b-0 last:pb-0"
                  >
                    <span className="inline-flex items-center border border-terracotta px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                      {item.label}
                    </span>
                    <h3 className="mt-2.5 font-serif text-[18px] font-bold leading-snug text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-ink">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Center Column: Barista Check-In Photo w/ Continuous Scroll-Linked clipPath Wipe */}
            <div
              ref={wipeRef}
              className="relative flex flex-col justify-between bg-stone p-5 sm:p-6 lg:col-span-4"
            >
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-charcoal">
                <motion.div
                  style={
                    reducedMotion
                      ? undefined
                      : { clipPath, scale: photoScale }
                  }
                  className="h-full w-full will-change-transform"
                >
                  <img
                    src={MEDIA.baristaCheckin}
                    alt="Friendly Hearth & Desk barista welcoming a guest checking in at the espresso counter"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                  Barista Check-In Desk
                </span>
                <span className="font-mono text-[10.5px] text-muted-ink">
                  Avg. check-in: 30 sec
                </span>
              </div>
            </div>

            {/* Right Column: "What your seat includes" Icon List */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-4">
              <div>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                  Standard Amenities
                </p>
                <h3 className="mt-2 font-serif text-[22px] font-bold leading-snug text-charcoal">
                  What your seat includes
                </h3>

                <ul className="mt-6 space-y-5">
                  {SEAT_INCLUDES.map((perk) => {
                    const Icon =
                      PERK_ICONS[perk.id as keyof typeof PERK_ICONS] ?? Coffee;
                    return (
                      <li key={perk.id} className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-stone text-terracotta">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-[14px] font-bold text-charcoal">
                              {perk.title}
                            </p>
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-terracotta">
                              {perk.metric}
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] leading-relaxed text-muted-ink">
                            {perk.detail}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-7 border-t border-line pt-4">
                <a
                  href="#passes"
                  className="inline-flex items-center gap-1.5 text-[13px] font-bold text-charcoal transition-colors hover:text-terracotta"
                >
                  Compare hourly &amp; day pass rates
                  <ArrowUpRight className="h-4 w-4 text-terracotta" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Act 3B: Interactive Coffee Bar & Kitchen Menu */}
      <section
        id="menu"
        className="scroll-mt-24 border-b border-line bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 8 Cols: Heading + Tabs + Editorial Menu Rows */}
            <div className="lg:col-span-8">
              <div className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                    Specialty Bar &amp; Local Bakery
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
                    Coffee and a bite to eat
                  </h2>
                </div>

                {/* Category Tabs */}
                <div
                  role="tablist"
                  aria-label="Coffee bar menu categories"
                  className="inline-flex flex-wrap gap-1 border border-line bg-stone p-1"
                >
                  {CAFE_MENU_CATEGORIES.map((category) => {
                    const isActive = category === activeCategory;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(category)}
                        className={`relative px-3.5 py-2 text-[12px] font-semibold whitespace-nowrap transition-colors ${
                          isActive
                            ? "text-white"
                            : "text-charcoal/80 hover:text-charcoal"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="cafe-menu-tab-pill"
                            className="absolute inset-0 bg-charcoal"
                            transition={
                              reducedMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 420, damping: 34 }
                            }
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clean Two-Column Editorial Menu Rows */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={reducedMotion ? { duration: 0 } : { duration: 0.22 }}
                  className="mt-8 grid grid-cols-1 gap-x-10 gap-y-0 md:grid-cols-2"
                >
                  {filteredItems.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between border-b border-line py-5"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-serif text-[17px] font-bold text-charcoal">
                            {item.name}
                          </h3>
                          {item.featured && (
                            <span className="border border-terracotta/30 bg-terracotta-soft px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                              Favorite
                            </span>
                          )}
                          {item.dietary && (
                            <span className="border border-line bg-stone px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-ink">
                              {item.dietary}
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 font-mono text-[14px] font-bold tabular-nums text-terracotta">
                          {formatMenuPrice(item.priceUsd)}
                        </span>
                      </div>
                      <p className="mt-2 text-[13.5px] leading-relaxed text-muted-ink">
                        {item.note}
                      </p>
                    </article>
                  ))}
                </motion.div>
              </AnimatePresence>

              {/* Editorial footnote */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-stone p-4 text-[13px] text-charcoal">
                <p className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                  <span>
                    <strong className="font-bold">Full Day Pass perk:</strong>{" "}
                    First barista drink included + complimentary batch brew
                    refills all day.
                  </span>
                </p>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-ink">
                  Oat, Almond &amp; Whole Milk
                </span>
              </div>
            </div>

            {/* Right 4 Cols: Featured Portrait Latte & Pastry Card */}
            <div className="lg:col-span-4">
              <div className="flex h-full flex-col border border-line bg-stone">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-charcoal">
                  <img
                    src={MEDIA.coffeeLatte}
                    alt="Hand-poured latte art cortado beside a golden croissant on a warm oak cafe table"
                    className="h-full w-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-charcoal/80 to-transparent"
                  />
                  <span className="absolute bottom-4 left-4 border border-white/25 bg-charcoal/80 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                    Roasted Weekly in Texas
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                      From the Bar
                    </p>
                    <h3 className="mt-2 font-serif text-[20px] font-bold leading-snug text-charcoal">
                      Pulled fresh to your desk
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted-ink">
                      Order a cortado, Uji matcha, or warm breakfast taco when
                      you check in — or pre-load a group carafe for your meeting
                      suite.
                    </p>
                  </div>
                  <a
                    href="#rooms"
                    className="mt-5 inline-flex items-center gap-1.5 border-b border-charcoal/35 pb-1 self-start text-[12.5px] font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
                  >
                    See group coffee catering rates
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Act 4: Full-Bleed Meeting Room Rate Overlay */}
      <section
        id="rooms"
        className="relative scroll-mt-24 overflow-hidden bg-charcoal py-16 sm:py-24 lg:py-28"
      >
        <img
          src={MEDIA.meetingRoom}
          alt="Wood and glass Hearth & Desk private meeting suite configured for team sessions"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/45 to-charcoal/65"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            {/* Left subtle editorial caption */}
            <div className="text-white lg:col-span-6">
              <p className="inline-flex items-center gap-2 border border-white/25 bg-charcoal/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm">
                Private Suites · 4 to 12 Guests
              </p>
              <p className="mt-5 max-w-lg font-serif text-[clamp(1.6rem,2.6vw,2.25rem)] font-bold leading-[1.2] text-white">
                Boardrooms wired for quiet focus, client pitches &amp; offsites.
              </p>
              <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-white/85">
                4K AirPlay displays, full-wall glass whiteboards, dedicated
                Ethernet backup, and barista carafe service delivered on cue.
              </p>
            </div>

            {/* Right Floating Crisp White Rate Overlay Card */}
            <div className="border border-line bg-canvas p-6 shadow-[0_28px_70px_-20px_rgba(0,0,0,0.55)] sm:p-8 lg:col-span-6">
              <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                    Transparent Hourly Rates
                  </p>
                  <h2 className="mt-2 font-serif text-[clamp(1.5rem,2.3vw,2rem)] font-bold leading-tight text-charcoal">
                    Meeting rooms &amp; small events
                  </h2>
                </div>
              </div>

              <div className="divide-y divide-line">
                {MEETING_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div>
                      <p className="text-[15px] font-bold text-charcoal">
                        Up to {tier.guests} guests{" "}
                        <span className="font-normal text-muted-ink">
                          — {tier.roomName}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[12px] text-muted-ink">
                        {tier.specs}
                      </p>
                    </div>
                    <p className="shrink-0 font-mono text-[15px] font-bold tabular-nums text-terracotta">
                      ${tier.hourlyRateUsd} / hour
                    </p>
                  </div>
                ))}
              </div>

              {/* Group Coffee Bar Discount Note */}
              <div className="mt-5 border border-terracotta/25 bg-terracotta-soft px-4 py-3 text-[12.5px] leading-snug text-charcoal">
                <strong className="font-bold text-terracotta">
                  20% group coffee bar discount
                </strong>{" "}
                applied to espresso carafes &amp; bakery trays on every 3+ hour
                meeting room booking.
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/funnel?space=private-meeting-room&location=uptown-dallas"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-charcoal px-6 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.09em] text-white transition-colors hover:bg-terracotta sm:w-auto"
                >
                  Book a Room
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
                <span className="font-mono text-[11px] text-muted-ink">
                  Instant calendar hold · Free reschedule
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

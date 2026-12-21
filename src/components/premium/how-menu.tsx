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
  ChevronUp,
  Clock,
  DoorOpen,
  Droplets,
  LayoutGrid,
  Utensils,
  VolumeX,
} from "lucide-react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import {
  CAFE_MENU,
  CAFE_MENU_CATEGORIES,
  MEDIA,
  MEETING_TIERS,
  POPULAR_MENU_PICKS,
  WHY_WORK_BENEFITS,
  type CafeMenuCategory,
  type WhyWorkBenefit,
} from "@/lib/hearth-data";

const HOW_STEPS = [
  {
    num: "01",
    title: "Check in at the bar",
    description:
      "Tell the barista how long you plan to stay or scan your reservation QR code. Grab your Wi-Fi pass and optional coffee order in thirty seconds.",
  },
  {
    num: "02",
    title: "Pick your zone",
    description:
      "Settle into a sunlit shared oak table, claim a quiet low-volume desk, or head straight to your reserved solo acoustic booth or meeting suite.",
  },
  {
    num: "03",
    title: "Order whenever you like",
    description:
      "Stay focused without worrying about buying a drink every hour. Refill filtered water for free, or order espresso and light bites anytime.",
  },
] as const;

const BENEFIT_ICONS: Record<
  WhyWorkBenefit["icon"],
  typeof VolumeX
> = {
  volume: VolumeX,
  desk: LayoutGrid,
  clock: Clock,
  utensils: Utensils,
  droplets: Droplets,
  door: DoorOpen,
};

export function HowMenu() {
  const reducedMotion = useSafeReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] =
    useState<CafeMenuCategory>("Espresso Bar");

  const whyRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress: whyProgress } = useScroll({
    target: whyRef,
    offset: ["start end", "end start"],
  });
  const stickyPhotoScale = useTransform(whyProgress, [0, 0.5, 1], [1.06, 1.0, 1.04]);

  const roomsRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: roomsProgress } = useScroll({
    target: roomsRef,
    offset: ["start end", "end start"],
  });
  const roomsBgY = useTransform(roomsProgress, [0, 1], [-24, 24]);

  const filteredMenu = CAFE_MENU.filter(
    (item) => item.category === activeCategory
  );

  return (
    <>
      {/* Section 2: First time here? Here's how it works (Framed inside crisp charcoal #303030 border card) */}
      <section
        id="how-it-works"
        className="scroll-mt-24 bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="bg-charcoal p-4 sm:p-6 lg:p-10">
            <div className="bg-canvas p-6 sm:p-10 lg:p-12">
              <div className="flex flex-col gap-4 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                    Simple Check-In
                  </p>
                  <h2 className="mt-2 font-serif text-[clamp(1.8rem,2.8vw,2.5rem)] font-bold leading-[1.16] tracking-[-0.02em] text-charcoal">
                    First time here? Here&apos;s how it works
                  </h2>
                </div>
                <p className="max-w-md text-[14px] leading-relaxed text-muted-ink">
                  No contracts, no key fobs, and no awkward laptop guilt. Walk in
                  for an hour or stay until close.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
                {HOW_STEPS.map((item, idx) => (
                  <motion.div
                    key={item.num}
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { duration: 0.45, delay: idx * 0.08 }
                    }
                    className={`flex flex-col justify-between py-6 md:py-2 ${
                      idx === 0
                        ? "md:pr-8"
                        : idx === 1
                          ? "md:px-8"
                          : "md:pl-8"
                    }`}
                  >
                    <div>
                      <span className="inline-flex items-center border border-terracotta px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-terracotta">
                        {item.num}
                      </span>
                      <h3 className="mt-4 font-serif text-[20px] font-bold leading-snug text-charcoal">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.65] text-muted-ink">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Why people work here (Signature Scrollcraft Move: Sticky-left sunlit photo + 6 scrolling hairline benefit rows) */}
      <section
        id="why-here"
        ref={whyRef}
        className="scroll-mt-24 border-t border-line bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <h2 className="font-serif text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
              Why people work here
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-muted-ink">
              What you get that you won&apos;t find at home or in a regular café.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
            {/* Sticky-left sunlit cafe workspace photo */}
            <div className="lg:sticky lg:top-32 lg:col-span-6">
              <div className="overflow-hidden bg-stone-deep">
                <motion.div
                  style={
                    reducedMotion ? undefined : { scale: stickyPhotoScale }
                  }
                  className="aspect-[4/3] w-full will-change-transform"
                >
                  <img
                    src={MEDIA.zoneBooth}
                    alt="Warm sunlit workspace tables where guests work comfortably side by side on laptops"
                    className="h-full w-full object-cover object-center"
                  />
                </motion.div>
              </div>
            </div>

            {/* Right 6 scrolling crisp hairline benefit rows */}
            <div className="divide-y divide-line border-y border-line lg:col-span-6">
              {WHY_WORK_BENEFITS.map((benefit, idx) => {
                const Icon = BENEFIT_ICONS[benefit.icon];
                return (
                  <motion.div
                    key={benefit.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.45,
                            delay: Math.min(idx * 0.04, 0.2),
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                    className="group flex flex-col gap-3 py-7 transition-colors sm:py-8"
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-line bg-stone text-charcoal transition-colors group-hover:border-terracotta group-hover:text-terracotta">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-serif text-[20px] font-bold leading-snug text-charcoal">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 max-w-[46ch] text-[14.5px] leading-[1.65] text-muted-ink">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Coffee and a bite to eat */}
      <section
        id="menu"
        className="scroll-mt-24 border-t border-line bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <h2 className="font-serif text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
              Coffee and a bite to eat
            </h2>
            <p className="mt-3 text-[15px] leading-[1.65] text-muted-ink">
              Our coffee bar serves espresso, filter coffee, matcha, and light
              bites all day. You can take your drink back to your desk or sit
              down in the dining area for something to eat.
            </p>
          </div>

          {/* Asymmetric 2-photo espresso bar + pastry spread */}
          <div className="mt-10 grid grid-cols-1 items-end gap-5 md:grid-cols-12 md:gap-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.5 }}
              className="overflow-hidden bg-stone-deep md:col-span-4"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={MEDIA.coffeeLatte}
                  alt="Cortado with latte art beside a warm flaky croissant on an oak cafe table"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                reducedMotion ? { duration: 0 } : { duration: 0.55, delay: 0.08 }
              }
              className="overflow-hidden bg-stone-deep md:col-span-8"
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={MEDIA.baristaCheckin}
                  alt="Hearth & Desk baristas welcoming guests at the espresso and check-in counter"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </motion.div>
          </div>

          {/* Most popular picks: 3-column crisp menu grid */}
          <div className="mt-10">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
              Most popular picks
            </p>

            <div className="mt-4 grid grid-cols-1 gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {POPULAR_MENU_PICKS.map((item) => (
                <div
                  key={item.id}
                  className="border-b border-line py-5"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[15.5px] font-bold text-charcoal">
                      {item.name}
                    </h3>
                    <span className="font-mono text-[12.5px] font-semibold tabular-nums text-muted-ink">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-ink">
                    {item.note}
                  </p>
                </div>
              ))}

              {/* 6th slot: dark charcoal See the full menu toggle button matching reference */}
              <div className="flex items-center border-b border-line py-5">
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-expanded={menuOpen}
                  aria-controls="full-cafe-menu-drawer"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-charcoal px-5 py-3 text-[13px] font-semibold tracking-[0.02em] text-white transition-colors hover:bg-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  {menuOpen ? (
                    <>
                      Hide full menu
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      See the full menu
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Expandable Full Menu Drawer */}
            <AnimatePresence initial={false}>
              {menuOpen && (
                <motion.div
                  id="full-cafe-menu-drawer"
                  initial={
                    reducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, height: 0 }
                  }
                  animate={{ opacity: 1, height: "auto" }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, height: 0 }
                  }
                  transition={reducedMotion ? { duration: 0 } : { duration: 0.28 }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 border border-line bg-stone p-6 sm:p-8">
                    <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                          Full Bar &amp; Kitchen
                        </p>
                        <p className="mt-1 text-sm text-muted-ink">
                          Oat, almond, and whole milk available · 10% off for
                          members.
                        </p>
                      </div>

                      <div
                        role="tablist"
                        aria-label="Full cafe menu categories"
                        className="inline-flex flex-wrap gap-1 border border-line bg-canvas p-1"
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
                              className={`relative px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap transition-colors ${
                                isActive
                                  ? "bg-charcoal text-white"
                                  : "text-charcoal/80 hover:text-charcoal"
                              }`}
                            >
                              {category}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-x-10 md:grid-cols-2">
                      {filteredMenu.map((item) => (
                        <div
                          key={item.id}
                          className="border-b border-line py-4 last:border-b-0 md:last:border-b"
                        >
                          <div className="flex items-baseline justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-serif text-[16px] font-bold text-charcoal">
                                {item.name}
                              </h4>
                              {item.dietary && (
                                <span className="border border-line-strong bg-canvas px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-muted-ink">
                                  {item.dietary}
                                </span>
                              )}
                            </div>
                            <span className="shrink-0 font-mono text-[13.5px] font-bold tabular-nums text-terracotta">
                              ${item.priceUsd.toFixed(2)}
                            </span>
                          </div>
                          <p className="mt-1 text-[13px] leading-relaxed text-muted-ink">
                            {item.note}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Section 5: Meeting rooms & small events (Full-bleed photo + Floating crisp white right-aligned rate card) */}
      <section
        id="rooms"
        ref={roomsRef}
        className="relative scroll-mt-24 overflow-hidden bg-charcoal py-16 sm:py-24 lg:py-28"
      >
        <motion.div
          style={reducedMotion ? undefined : { y: roomsBgY }}
          className="absolute inset-[-32px] will-change-transform"
        >
          <img
            src={MEDIA.meetingRoom}
            alt="Sunlit architectural conference room with live-edge wood table at Hearth & Desk"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-charcoal/55 via-charcoal/25 to-charcoal/15"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex justify-end">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              }
              className="w-full max-w-[460px] bg-canvas p-7 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] sm:p-9"
            >
              <h2 className="font-serif text-[clamp(1.75rem,2.6vw,2.2rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
                Meeting rooms &amp; small events
              </h2>
              <p className="mt-3 text-[14px] leading-[1.6] text-muted-ink">
                Our private rooms are available by the hour for client meetings,
                team workshops, and small events. Each room has a screen, a
                whiteboard, and Wi-Fi.
              </p>

              <dl className="mt-6 divide-y divide-line border-t border-line">
                {MEETING_TIERS.map((tier) => (
                  <div
                    key={tier.id}
                    className="flex items-center justify-between gap-4 py-3.5 text-[14px]"
                  >
                    <dt className="font-medium text-charcoal">
                      Up to {tier.guests} guests
                    </dt>
                    <dd className="font-mono font-bold tabular-nums text-terracotta">
                      ${tier.hourlyRateUsd} / hour
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-[12.5px] leading-relaxed text-muted-ink">
                Drinks are optional. Everyone in your group gets 20% off drinks
                they order at the coffee bar.
              </p>

              <Link
                href="/funnel?space=private-meeting-room&location=uptown-dallas"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-charcoal px-5 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-white transition-colors hover:bg-terracotta"
              >
                Explore meeting &amp; event rooms
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

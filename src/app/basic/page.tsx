import Link from "next/link";
import { ArrowRight, Clock, MapPin, Star, Wifi } from "lucide-react";
import { HearthLogo } from "@/components/hearth-logo";
import { SiteFooter } from "@/components/site-footer";
import { BasicContactForm } from "@/components/basic/basic-contact-form";
import {
  BRAND,
  CAFE_MENU,
  CAFE_MENU_CATEGORIES,
  LOCATIONS,
  MEDIA,
  MEETING_TIERS,
  MEMBER_REVIEWS,
  WORKSPACE_PASSES,
} from "@/lib/hearth-data";

export default function BasicCafePage() {
  const topReviews = MEMBER_REVIEWS.slice(0, 3);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Clean Static Paper-White Header */}
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link href="/basic" className="shrink-0">
            <HearthLogo tone="dark" compact />
          </Link>

          <nav
            aria-label="Brochure navigation"
            className="hidden items-center gap-7 font-mono text-[12px] uppercase tracking-[0.14em] text-muted-ink md:flex"
          >
            <a href="#rates" className="transition-colors hover:text-charcoal">
              Rates
            </a>
            <a href="#menu" className="transition-colors hover:text-charcoal">
              Coffee Menu
            </a>
            <a href="#reviews" className="transition-colors hover:text-charcoal">
              Reviews
            </a>
            <a href="#inquiry" className="transition-colors hover:text-charcoal">
              Inquire
            </a>
          </nav>

          <a
            href="#inquiry"
            className="inline-flex shrink-0 items-center gap-2 rounded-[6px] bg-terracotta px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-terracotta-hover sm:px-5 sm:py-2.5"
          >
            Book a Room
          </a>
        </div>
      </header>

      <main>
        {/* Static Split Hero */}
        <section className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-[6px] border border-terracotta/25 bg-terracotta-soft px-3 py-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-terracotta">
                <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
                {BRAND.locationsCount} · Basic Brochure Tier
              </span>

              <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.12] tracking-[-0.02em] text-charcoal sm:text-5xl lg:text-[3.25rem]">
                Good coffee. Quiet desks.{" "}
                <span className="font-normal italic text-terracotta">
                  No rush.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-ink sm:text-lg">
                {BRAND.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#rates"
                  className="inline-flex items-center gap-2 rounded-[8px] bg-terracotta px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  View pass &amp; room rates
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-[8px] border border-line-strong bg-white px-5 py-3.5 text-sm font-medium text-charcoal transition-colors hover:bg-stone"
                >
                  Open interactive Premium site
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-xs text-muted-ink">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  {BRAND.city}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wifi className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  {BRAND.wifiSpec}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  {BRAND.hours}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[12px] border border-line bg-stone">
                <img
                  src={MEDIA.heroCafe}
                  alt="Warm sunlit Hearth & Desk coffee bar interior with oak tables and laptop worker"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pass & Room Rate Table */}
        <section id="rates" className="border-t border-line bg-stone py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-xl">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                  Workspace Rates
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-[-0.02em] text-charcoal sm:text-4xl">
                  Simple hourly, daily &amp; boardroom pricing.
                </h2>
              </div>
              <Link
                href="/"
                className="text-sm font-semibold text-terracotta underline underline-offset-4 transition-colors hover:text-terracotta-hover"
              >
                Estimate live total in Premium tier →
              </Link>
            </div>

            <div className="mt-10 overflow-x-auto rounded-[12px] border border-line bg-white">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-stone/60 font-mono text-[12px] uppercase tracking-[0.16em] text-muted-ink">
                    <th className="px-6 py-4 font-semibold">Pass / Space</th>
                    <th className="px-6 py-4 font-semibold">What&apos;s Included</th>
                    <th className="px-6 py-4 font-semibold text-right">Rate</th>
                    <th className="px-6 py-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {WORKSPACE_PASSES.map((pass) => (
                    <tr key={pass.id} className="transition-colors hover:bg-stone/35">
                      <td className="px-6 py-5 align-top">
                        <p className="font-semibold text-charcoal">{pass.name}</p>
                        <p className="mt-0.5 text-xs text-muted-ink">{pass.tagline}</p>
                      </td>
                      <td className="px-6 py-5 align-top text-xs leading-relaxed text-muted-ink">
                        {pass.perks.join(" · ")}
                      </td>
                      <td className="px-6 py-5 text-right align-top font-mono text-sm font-bold tabular-nums text-terracotta whitespace-nowrap">
                        {pass.rateLabel}
                      </td>
                      <td className="px-6 py-5 text-right align-top whitespace-nowrap">
                        <a
                          href="#inquiry"
                          className="text-xs font-semibold text-charcoal underline underline-offset-4 transition-colors hover:text-terracotta"
                        >
                          Inquire
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Meeting Room Tiers Strip */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {MEETING_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="rounded-[10px] border border-line bg-white px-5 py-4"
                >
                  <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-muted-ink">
                    {tier.roomName}
                  </p>
                  <p className="mt-1 text-sm font-bold text-charcoal">
                    {tier.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-ink">{tier.specs}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coffee Menu List */}
        <section id="menu" className="border-t border-line bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                  Coffee &amp; Bakery Bar
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold tracking-[-0.02em] text-charcoal sm:text-4xl">
                  Small-batch espresso &amp; fresh morning plates.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-ink">
                  Every Full Day Pass includes your first handcrafted drink, and
                  bottomless batch brew refills are complimentary while you work.
                </p>
                <div className="mt-6 overflow-hidden rounded-[12px] border border-line bg-stone">
                  <img
                    src={MEDIA.coffeeLatte}
                    alt="Cortado with latte art beside a warm croissant on an oak cafe table"
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                </div>
              </div>

              <div className="space-y-8 lg:col-span-7 lg:pl-4">
                {CAFE_MENU_CATEGORIES.map((category) => {
                  const items = CAFE_MENU.filter((m) => m.category === category);
                  return (
                    <div key={category}>
                      <h3 className="border-b border-charcoal/15 pb-2 font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                        {category}
                      </h3>
                      <ul className="divide-y divide-line">
                        {items.map((item) => (
                          <li
                            key={item.id}
                            className="flex items-start justify-between gap-4 py-3.5"
                          >
                            <div>
                              <p className="text-sm font-semibold text-charcoal">
                                {item.name}
                                {item.dietary ? (
                                  <span className="ml-2 rounded bg-stone px-1.5 py-0.5 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-muted-ink">
                                    {item.dietary}
                                  </span>
                                ) : null}
                              </p>
                              <p className="mt-0.5 text-xs leading-relaxed text-muted-ink">
                                {item.note}
                              </p>
                            </div>
                            <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-charcoal">
                              ${item.priceUsd.toFixed(2)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3 Member Reviews */}
        <section id="reviews" className="border-t border-line bg-stone py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Regulars &amp; Teams
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-[-0.02em] text-charcoal sm:text-4xl">
                Rated {BRAND.rating} across {BRAND.reviewCount}+ local workers.
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {topReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col rounded-[12px] border border-line bg-white p-6"
                >
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-terracotta text-terracotta"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/90">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
                    {review.avatar ? (
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="h-10 w-10 rounded-full object-cover object-top"
                      />
                    ) : (
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal font-mono text-xs font-semibold text-white">
                        {review.initials}
                      </span>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-charcoal">
                        {review.name}
                      </p>
                      <p className="font-mono text-[12px] text-muted-ink">
                        {review.role} · {review.planUsed}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Static Room Inquiry Form */}
        <section id="inquiry" className="border-t border-line bg-white py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Room &amp; Desk Inquiry
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-[-0.02em] text-charcoal sm:text-4xl">
                Hold a table or book a meeting suite.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-ink sm:text-base">
                Send us your preferred neighborhood, headcount, and coffee order.
                Want automated lead scoring &amp; instant SMS previews? Try the{" "}
                <Link
                  href="/funnel"
                  className="font-semibold text-terracotta underline underline-offset-4 hover:text-terracotta-hover"
                >
                  Funnel + CRM tier
                </Link>
                .
              </p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
                {LOCATIONS.map((loc) => (
                  <li key={loc.id} className="text-charcoal">
                    <span className="font-semibold">{loc.name}</span> —{" "}
                    <span className="text-muted-ink">{loc.address}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <BasicContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter tone="dark" />
    </div>
  );
}

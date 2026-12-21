"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, MapPin, Phone, Plus, Star } from "lucide-react";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import { BRAND, FAQS, LOCATIONS, MEMBER_REVIEWS } from "@/lib/hearth-data";

export function ReviewsFaq() {
  const reducedMotion = useSafeReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  return (
    <>
      {/* Act 6A: Photo-Backed Customer Reviews */}
      <section
        id="reviews"
        className="scroll-mt-24 border-b border-line bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Coworker Voices
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
                Regulars who made it their desk
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 self-start border border-line bg-stone px-4 py-2 font-mono text-[11.5px] font-semibold tabular-nums text-charcoal md:self-auto">
              <Star
                className="h-4 w-4 fill-terracotta text-terracotta"
                aria-hidden="true"
              />
              {BRAND.rating} average across {BRAND.reviewCount} local reviews
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {MEMBER_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col border border-line bg-stone sm:flex-row"
              >
                {/* Square Photo Left (or Architectural Monogram Square when no portrait) */}
                {review.avatar ? (
                  <div className="relative aspect-square w-full shrink-0 overflow-hidden bg-charcoal sm:w-[200px] xl:w-[220px]">
                    <img
                      src={review.avatar}
                      alt={`${review.name}, ${review.role}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="cafe-grid-dark flex aspect-[3/1] w-full shrink-0 flex-col items-center justify-center bg-charcoal p-6 text-white sm:aspect-square sm:w-[200px] xl:w-[220px]">
                    <span className="font-serif text-4xl font-bold tracking-tight text-white">
                      {review.initials}
                    </span>
                    <span className="mt-2 border border-white/20 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-terracotta-light">
                      {review.planUsed}
                    </span>
                  </div>
                )}

                {/* Quote Body Right */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        aria-hidden="true"
                        className="font-serif text-[52px] font-bold leading-[0.7] text-terracotta/80 select-none"
                      >
                        &rdquo;
                      </span>
                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-terracotta text-terracotta"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <blockquote className="mt-3 text-[14.5px] leading-[1.68] text-charcoal">
                      {review.quote}
                    </blockquote>
                  </div>

                  <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
                    <div>
                      <p className="text-[13.5px] font-bold text-terracotta">
                        {review.name},{" "}
                        <span className="font-semibold text-charcoal">
                          {review.role}
                        </span>
                      </p>
                      <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-muted-ink">
                        {review.location} · {review.planUsed}
                      </p>
                    </div>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Act 6B: Sticky 12-Col Editorial FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Sticky Left Heading Column */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                  Help &amp; House Policies
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.1vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em] text-charcoal">
                  Before you visit
                </h2>
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted-ink">
                  Straight answers on video calls, walk-ins, day pass drinks,
                  meeting room AV, and outside food.
                </p>

                <div className="mt-7 inline-flex flex-col gap-2 border border-line bg-stone p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-ink">
                    Need a quick room hold today?
                  </p>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2 font-mono text-sm font-bold tabular-nums text-charcoal transition-colors hover:text-terracotta"
                  >
                    <Phone className="h-4 w-4 text-terracotta" aria-hidden="true" />
                    {BRAND.phone}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Hairline-Divided Serif Accordion */}
            <div className="border-t border-line lg:col-span-7">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                      }
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                    >
                      <span className="font-serif text-[18px] font-bold leading-snug text-charcoal sm:text-[20px]">
                        {faq.question}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 28 }
                        }
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                          isOpen
                            ? "border-terracotta bg-terracotta text-white"
                            : "border-line bg-stone text-charcoal"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${faq.id}`}
                          role="region"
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
                          transition={
                            reducedMotion ? { duration: 0 } : { duration: 0.24 }
                          }
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-6 pr-12 text-[14.5px] leading-[1.7] text-muted-ink">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Act 6C: Closing Charcoal Neighborhood Visit Banner */}
      <section className="bg-canvas pb-10 pt-4 sm:pb-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <ScrollcraftSpotlightCard
            tilt={false}
            spotlightColor="rgba(180, 52, 24, 0.22)"
            className="cafe-grid-dark bg-charcoal p-8 text-white sm:p-12 lg:p-16"
          >
            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta-light">
                  Walk In or Reserve Online
                </p>
                <h2 className="mt-3 font-serif text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
                  Your table is waiting in Dallas &amp; Austin
                </h2>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-inverse sm:text-base">
                  Reserve a sunlit oak desk, soundproof call pod, or 12-seat
                  boardroom in under a minute — and preview our live automated
                  check-in SMS &amp; hospitality CRM workflow.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <ScrollcraftMagnet>
                    <Link
                      href="/funnel"
                      className="inline-flex items-center gap-2 rounded-[2px] bg-terracotta px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white shadow-[0_14px_30px_-14px_rgba(180,52,24,0.65)] transition-colors hover:bg-terracotta-hover"
                    >
                      Reserve your desk or room
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </ScrollcraftMagnet>

                  <Link
                    href="/basic"
                    className="inline-flex items-center gap-1.5 border border-white/25 px-5 py-4 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:border-white hover:bg-white/10"
                  >
                    View Basic Tier
                  </Link>
                </div>
              </div>

              {/* 3-Hub Quick Visit Directory */}
              <div className="divide-y divide-white/12 border border-white/12 bg-charcoal-elevated/85 p-5 sm:p-6 lg:col-span-5">
                {LOCATIONS.map((loc) => (
                  <div
                    key={loc.id}
                    className="flex items-start justify-between gap-4 py-4 first:pt-1 last:pb-1"
                  >
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-terracotta-light"
                          aria-hidden="true"
                        />
                        {loc.name}
                      </p>
                      <p className="mt-1 pl-5 text-xs text-muted-inverse">
                        {loc.address}
                      </p>
                    </div>
                    <span className="shrink-0 bg-terracotta/20 px-2 py-1 font-mono text-[10.5px] font-semibold tabular-nums text-terracotta-light">
                      {loc.openSeats} open
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollcraftSpotlightCard>
        </div>
      </section>
    </>
  );
}

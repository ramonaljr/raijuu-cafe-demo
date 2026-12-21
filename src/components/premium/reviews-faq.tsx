"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import {
  EDITORIAL_REVIEWS,
  MEDIA,
  MEMBERSHIP_HIGHLIGHTS,
  VISIT_FAQS,
} from "@/lib/hearth-data";

export function ReviewsFaq() {
  const reducedMotion = useSafeReducedMotion();
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  return (
    <>
      {/* Section 9: Reviews from our customers (Horizontal photo-backed editorial cards) */}
      <section
        id="reviews"
        className="scroll-mt-24 border-b border-line bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <h2 className="font-serif text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
              Reviews from our customers
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-ink">
              Whether they&apos;re studying, working or planning with a team,
              here&apos;s what people say.
            </p>
          </div>

        </div>

        <div
          className={`mt-10 ${reducedMotion ? "no-scrollbar overflow-x-auto" : "overflow-hidden"}`}
        >
          <div
            className={reducedMotion ? "flex w-max" : "cafe-reviews"}
            data-paused={reviewsPaused}
          >
            {(reducedMotion
              ? EDITORIAL_REVIEWS
              : [...EDITORIAL_REVIEWS, ...EDITORIAL_REVIEWS]
            ).map((review, idx) => (
              <article
                key={`${review.id}-${idx}`}
                aria-hidden={idx >= EDITORIAL_REVIEWS.length ? true : undefined}
                className="mr-6 flex w-[86vw] max-w-[400px] shrink-0 lg:mr-10 flex-row gap-4 sm:w-[390px] sm:gap-5"
              >
                <div className="relative h-[180px] w-[128px] shrink-0 overflow-hidden bg-stone-deep sm:h-[196px] sm:w-[148px]">
                  <img
                    src={review.image}
                    alt={review.alt}
                    className={`h-full w-full object-cover ${
                      review.objectPosition ?? "object-top"
                    }`}
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                  <div>
                    <span
                      aria-hidden="true"
                      className="block font-serif text-[34px] font-bold leading-[0.8] text-line-strong select-none"
                    >
                      &rdquo;
                    </span>
                    <blockquote className="mt-2 text-[13.5px] leading-[1.6] text-charcoal">
                      {review.quote}
                    </blockquote>
                  </div>

                  <p className="mt-4 text-[12px] font-semibold text-terracotta">
                    {review.author},{" "}
                    <span className="font-normal text-terracotta/85">
                      {review.role}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {!reducedMotion && (
          <div className="mx-auto mt-8 max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <button
              type="button"
              onClick={() => setReviewsPaused((v) => !v)}
              className="border border-line-strong px-4 py-2 text-[12.5px] font-semibold text-charcoal transition-colors hover:border-charcoal"
            >
              {reviewsPaused ? "Play reviews" : "Pause reviews"}
            </button>
          </div>
        )}
      </section>

      {/* Section 10: Before you visit (Split left serif heading + right hairline + accordion) */}
      <section
        id="faq"
        className="scroll-mt-24 bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-32">
                <h2 className="font-serif text-[clamp(1.9rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
                  Before you visit
                </h2>
              </div>
            </div>

            <div className="border-t border-line lg:col-span-8">
              {VISIT_FAQS.map((faq) => {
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
                      className="flex w-full items-center gap-4 py-5 text-left transition-colors hover:text-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta sm:py-6"
                    >
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 28 }
                        }
                        aria-hidden="true"
                        className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-charcoal"
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.75} />
                      </motion.span>
                      <span className="font-serif text-[17px] font-normal leading-snug text-charcoal sm:text-[19px]">
                        {faq.question}
                      </span>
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
                          <p className="max-w-2xl pb-6 pl-9 text-[14.5px] leading-[1.7] text-muted-ink">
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

      {/* Section 11: Join our Membership, get more from every visit (Soft grey #F7F7F7 split band) */}
      <section
        id="membership"
        className="scroll-mt-24 bg-stone py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left sunlit workspace photo */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.5 }}
              className="overflow-hidden bg-stone-deep lg:col-span-6"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={MEDIA.zoneQuiet}
                  alt="Calm sunlit window-counter desk ready for monthly members"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </motion.div>

            {/* Right $99 / month breakdown */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={
                reducedMotion ? { duration: 0 } : { duration: 0.5, delay: 0.08 }
              }
              className="lg:col-span-6"
            >
              <h2 className="font-serif text-[clamp(1.85rem,2.9vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
                Join our Membership, get more from every visit
              </h2>
              <p className="mt-4 max-w-[50ch] text-[15px] leading-[1.65] text-muted-ink">
                If you work here often, our $99 membership gives you time at
                shared tables and in private booths. You can use your hours at
                any of our three locations.
              </p>

              <ul className="mt-7 divide-y divide-line border-y border-line">
                {MEMBERSHIP_HIGHLIGHTS.map((row) => (
                  <li
                    key={row.metric}
                    className="grid grid-cols-[120px_1fr] items-baseline gap-4 py-3.5 text-[14px] sm:grid-cols-[140px_1fr]"
                  >
                    <span className="inline-flex items-center gap-2 font-semibold text-charcoal">
                      <Check
                        className="h-4 w-4 shrink-0 text-terracotta"
                        aria-hidden="true"
                      />
                      {row.metric}
                    </span>
                    <span className="text-muted-ink">{row.detail}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-[12.5px] text-muted-ink">
                The same desk and booth hours would cost $140 at regular hourly
                rates.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <p className="font-serif text-[26px] font-bold tabular-nums text-terracotta">
                  $99{" "}
                  <span className="font-serif text-[22px] font-normal text-terracotta/85">
                    / month
                  </span>
                </p>

                <Link
                  href="/funnel?space=monthly-membership"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-charcoal px-5 py-3 text-[13px] font-semibold tracking-[0.02em] text-white transition-colors hover:bg-terracotta"
                >
                  Ask about membership
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 12: Plan your first visit (Signature overlapping Burnt Terracotta #B8331C card) */}
      <section
        id="visit"
        className="scroll-mt-24 bg-canvas py-16 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-col lg:block">
            {/* Wide cafe workspace photograph */}
            <div className="overflow-hidden bg-stone-deep lg:ml-auto lg:w-[74%]">
              <div className="aspect-[16/10] w-full overflow-hidden lg:aspect-[16/9]">
                <img
                  src={MEDIA.heroCafe}
                  alt="Warm Hearth & Desk interior awaiting your first visit"
                  className="h-full w-full object-cover object-[50%_58%]"
                />
              </div>
            </div>

            {/* Overlapping Burnt Terracotta #B8331C Editorial Card */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              }
              className="relative z-10 -mt-10 mx-4 bg-[#B8331C] p-8 text-white shadow-[0_24px_60px_-24px_rgba(48,48,48,0.45)] sm:mx-8 sm:p-10 lg:absolute lg:left-0 lg:top-1/2 lg:mx-0 lg:mt-0 lg:w-[44%] lg:-translate-y-1/2 lg:p-12"
            >
              <h2 className="font-serif text-[clamp(1.9rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                Plan your first visit
              </h2>
              <p className="mt-4 max-w-[42ch] text-[14.5px] leading-[1.65] text-white/90 sm:text-[15px]">
                You can come by for an hour, spend the day with a Day Pass, or
                ask us about a free tour if you&apos;d like to look around
                first.
              </p>

              <Link
                href="/funnel"
                className="mt-7 inline-flex items-center gap-2 rounded-[2px] bg-white px-5 py-3 text-[13px] font-semibold tracking-[0.02em] text-charcoal transition-colors hover:bg-stone"
              >
                Find a location
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

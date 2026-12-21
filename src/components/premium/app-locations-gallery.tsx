"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import {
  DALLAS_LOCATIONS,
  GALLERY_TILES,
  MEDIA,
} from "@/lib/hearth-data";

export function AppLocationsGallery() {
  const reducedMotion = useSafeReducedMotion();
  const [selectedLocId, setSelectedLocId] = useState<string | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  return (
    <>
      {/* Section 6: Book from your phone (Dark charcoal #303030 split band) */}
      <section
        id="book-app"
        className="scroll-mt-24 bg-charcoal text-white"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center lg:grid-cols-12">
          <div className="px-5 py-16 sm:px-8 sm:py-20 lg:col-span-6 lg:px-12 lg:py-24 xl:px-16">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.5 }}
              className="max-w-md"
            >
              <h2 className="font-serif text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                Book from your phone
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-white/75">
                You can use our quick booking flow to get a Day Pass, book a
                booth or meeting room, and manage your membership.
              </p>

              <Link
                href="/funnel"
                className="mt-7 inline-flex items-center gap-2 rounded-[2px] bg-white px-5 py-3 text-[13px] font-semibold tracking-[0.02em] text-charcoal transition-colors hover:bg-terracotta hover:text-white"
              >
                Reserve in 60 seconds
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          <div className="h-full px-5 pb-12 sm:px-8 lg:col-span-6 lg:p-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal-elevated lg:aspect-[5/4] lg:h-full">
              <img
                src={MEDIA.zoneQuiet}
                alt="Guest desk with laptop, fresh coffee, and glasses prepared for mobile check-in"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Find a Hearth & Desk near you (3-column Dallas location cards) */}
      <section
        id="locations"
        className="scroll-mt-24 border-b border-line bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-lg">
            <h2 className="font-serif text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
              Find a Hearth &amp; Desk near you
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.6] text-muted-ink">
              Find the address, opening hours, and phone number for each Dallas
              café. For directions, choose a location below.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
            {DALLAS_LOCATIONS.map((loc, idx) => {
              const isExpanded = selectedLocId === loc.id;
              return (
                <motion.article
                  key={loc.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { duration: 0.45, delay: idx * 0.06 }
                  }
                  className="flex flex-col"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-deep">
                    <img
                      src={loc.image}
                      alt={loc.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col pt-5">
                    <h3 className="font-serif text-[20px] font-bold text-charcoal">
                      {loc.neighborhood}
                    </h3>

                    <ul className="mt-3 space-y-2 text-[13px] text-muted-ink">
                      <li className="flex items-start gap-2">
                        <MapPin
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-charcoal/60"
                          aria-hidden="true"
                        />
                        <span>{loc.address}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <Phone
                          className="h-3.5 w-3.5 shrink-0 text-charcoal/60"
                          aria-hidden="true"
                        />
                        <a
                          href={loc.phoneHref}
                          className="tabular-nums transition-colors hover:text-terracotta"
                        >
                          {loc.phone}
                        </a>
                      </li>
                      <li className="flex items-start gap-2">
                        <Clock
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-charcoal/60"
                          aria-hidden="true"
                        />
                        <span>{loc.hours}</span>
                      </li>
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedLocId((prev) =>
                            prev === loc.id ? null : loc.id
                          )
                        }
                        aria-expanded={isExpanded}
                        className={`inline-flex items-center gap-1.5 rounded-[2px] border px-4 py-2 text-[12.5px] font-semibold transition-colors ${
                          isExpanded
                            ? "border-charcoal bg-charcoal text-white"
                            : "border-line-strong bg-canvas text-charcoal hover:border-charcoal"
                        }`}
                      >
                        Get directions
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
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
                            reducedMotion ? { duration: 0 } : { duration: 0.22 }
                          }
                          className="overflow-hidden"
                        >
                          <div className="mt-4 border border-line bg-stone p-4 text-[12.5px] leading-relaxed text-charcoal">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                              Live Snapshot · {loc.openSeats} open seats ·{" "}
                              {loc.boothsOpen} booths
                            </p>
                            <p className="mt-1.5 text-muted-ink">
                              {loc.parkingNote}
                            </p>
                            <Link
                              href={`/funnel?location=${encodeURIComponent(loc.funnelLocationId)}`}
                              className="mt-3 inline-flex items-center gap-1 font-semibold text-charcoal underline underline-offset-4 transition-colors hover:text-terracotta"
                            >
                              Reserve a seat at {loc.neighborhood}
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 8: Inside Hearth & Desk (Asymmetric 6-photo architectural masonry gallery) */}
      <section
        id="gallery"
        className="scroll-mt-24 border-b border-line bg-canvas py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <h2 className="font-serif text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
              Inside Hearth &amp; Desk
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted-ink">
              A look at the shared tables, coffee bar, events and meeting rooms.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-12 md:gap-4">
            {GALLERY_TILES.map((tile, idx) => (
              <motion.figure
                key={tile.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.5, delay: Math.min(idx * 0.05, 0.25) }
                }
                className={`group relative overflow-hidden bg-stone-deep ${tile.rowSpanClass} h-[260px] sm:h-[290px] lg:h-[320px]`}
              >
                <img
                  src={tile.image}
                  alt={tile.alt}
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                    tile.objectPosition ?? "object-center"
                  }`}
                />
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/75 via-charcoal/25 to-transparent px-4 py-3 text-[11.5px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {tile.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>

          {/* Centered social pill buttons matching reference */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setSocialNotice(
                    "@hearthanddesk on Instagram — concept demo social handle"
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-line-strong bg-canvas px-4 py-2 text-[12.5px] font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-stone"
              >
                Follow us on Instagram
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setSocialNotice(
                    "@hearthanddesk on Threads — concept demo social handle"
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-line-strong bg-canvas px-4 py-2 text-[12.5px] font-semibold text-charcoal transition-colors hover:border-charcoal hover:bg-stone"
              >
                Follow us on Threads
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            {socialNotice && (
              <p className="font-mono text-[11px] text-terracotta">
                {socialNotice}
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

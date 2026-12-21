"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Coffee,
  MapPin,
} from "lucide-react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import {
  COFFEE_TAB_PER_PERSON_USD,
  DALLAS_LOCATIONS,
  estimateWorkspaceBooking,
  formatUsd,
  PREMIUM_PASS_CARDS,
  type WorkspacePassId,
} from "@/lib/hearth-data";

export function PassBuilder() {
  const reducedMotion = useSafeReducedMotion();
  const [selectedCardId, setSelectedCardId] = useState<
    WorkspacePassId | "membership"
  >("day-pass");
  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    DALLAS_LOCATIONS[0].id
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [addCoffeeTab, setAddCoffeeTab] = useState<boolean>(false);

  const estimatorPassId: WorkspacePassId =
    selectedCardId === "membership" ? "day-pass" : selectedCardId;

  const selectedLocation =
    DALLAS_LOCATIONS.find((l) => l.id === selectedLocationId) ??
    DALLAS_LOCATIONS[0];

  const estimate = useMemo(() => {
    if (selectedCardId === "membership") {
      return {
        label: "Monthly Membership · 40 desk hrs + 4 booth hrs",
        totalUsd: 99 + (addCoffeeTab ? COFFEE_TAB_PER_PERSON_USD : 0),
        spaceSubtotalUsd: 99,
        coffeeTabUsd: addCoffeeTab ? COFFEE_TAB_PER_PERSON_USD : 0,
        unitLabel: "month",
        billingUnit: "month" as const,
        maxQuantity: 1,
        note: "Same hours would cost $140 at regular hourly rates · 10% off drinks.",
      };
    }
    const base = estimateWorkspaceBooking(
      estimatorPassId,
      quantity,
      4,
      addCoffeeTab
    );
    return {
      label: base.summaryLine,
      totalUsd: base.totalUsd,
      spaceSubtotalUsd: base.spaceSubtotalUsd,
      coffeeTabUsd: base.coffeeTabUsd,
      unitLabel: base.unitLabel,
      billingUnit:
        estimatorPassId === "day-pass" ? ("day" as const) : ("hour" as const),
      maxQuantity:
        estimatorPassId === "day-pass" ? 5 : estimatorPassId === "booth" ? 6 : 8,
      note: base.includedDrinkNote,
    };
  }, [selectedCardId, estimatorPassId, quantity, addCoffeeTab]);

  function handleSelectCard(cardId: WorkspacePassId | "membership") {
    setSelectedCardId(cardId);
    if (cardId === "shared") setQuantity(3);
    else if (cardId === "booth") setQuantity(2);
    else setQuantity(1);
  }

  const funnelSpaceParam =
    selectedCardId === "membership"
      ? "monthly-membership"
      : "day-pass-individual";
  const funnelHref = `/funnel?space=${encodeURIComponent(
    funnelSpaceParam
  )}&location=${encodeURIComponent(selectedLocation.funnelLocationId)}`;

  return (
    <section
      id="passes"
      className="scroll-mt-24 border-b border-line bg-canvas py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[clamp(1.9rem,3vw,2.65rem)] font-bold leading-[1.16] tracking-[-0.02em] text-charcoal">
              Choose how you want to work
            </h2>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-muted-ink">
              Drop in by the hour, spend the day with coffee included, book a
              private booth, or lock in a monthly membership across all three
              Dallas cafés.
            </p>
          </div>

          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted-ink">
            Power &amp; 1 Gbps Wi-Fi included at every seat
          </p>
        </div>

        {/* Clean 4-column pass cards */}
        <div
          role="radiogroup"
          aria-label="Workspace pass options"
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PREMIUM_PASS_CARDS.map((card, idx) => {
            const isActive = card.id === selectedCardId;
            return (
              <motion.button
                key={card.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => handleSelectCard(card.id)}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: idx * 0.05 }
                }
                className={`group relative flex flex-col justify-between border p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
                  isActive
                    ? "border-terracotta bg-terracotta-soft/60"
                    : "border-line bg-canvas hover:border-charcoal/50"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="pass-card-active-bar"
                    className="absolute inset-x-0 top-0 h-[3px] bg-terracotta"
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 34 }
                    }
                  />
                )}

                <div>
                  <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden bg-stone-deep">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                    {card.badge && (
                      <span className="absolute left-2.5 top-2.5 bg-charcoal/90 px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white">
                        {card.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-[18px] font-bold leading-snug text-charcoal">
                      {card.title}
                    </h3>
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        isActive
                          ? "border-terracotta bg-terracotta text-white"
                          : "border-line-strong bg-canvas text-transparent"
                      }`}
                      aria-hidden="true"
                    >
                      <Check className="h-3 w-3" />
                    </span>
                  </div>

                  <p className="mt-1.5 flex items-baseline gap-1 font-serif text-[22px] font-bold tabular-nums text-terracotta">
                    {card.priceLabel}
                    <span className="font-sans text-[12px] font-medium text-muted-ink">
                      {card.unitLabel}
                    </span>
                  </p>

                  <p className="mt-2.5 text-[13px] leading-relaxed text-muted-ink">
                    {card.summary}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-line pt-3">
                  {card.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[12px] text-charcoal/85"
                    >
                      <Check
                        className="h-3.5 w-3.5 shrink-0 text-terracotta"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.button>
            );
          })}
        </div>

        {/* Compact Interactive Pass Cost Estimator */}
        <div className="mt-8 grid grid-cols-1 border border-line bg-stone lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-3 sm:p-7 lg:col-span-8 lg:items-center">
            {/* Location selector */}
            <div>
              <p className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-ink">
                <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                Location
              </p>
              <div className="flex flex-wrap gap-1.5">
                {DALLAS_LOCATIONS.map((loc) => {
                  const selected = loc.id === selectedLocationId;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => setSelectedLocationId(loc.id)}
                      aria-pressed={selected}
                      className={`rounded-[2px] border px-2.5 py-1.5 text-[12px] font-semibold transition-colors ${
                        selected
                          ? "border-charcoal bg-charcoal text-white"
                          : "border-line-strong bg-canvas text-charcoal hover:border-charcoal"
                      }`}
                    >
                      {loc.neighborhood}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 font-mono text-[10.5px] tabular-nums text-muted-ink">
                {selectedLocation.openSeats} open seats ·{" "}
                {selectedLocation.boothsOpen} booths
              </p>
            </div>

            {/* Duration slider (hidden for monthly flat rate) */}
            <div>
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="pass-duration-slider"
                  className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-ink"
                >
                  <Clock className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                  Duration
                </label>
                <span className="font-mono text-[12px] font-bold tabular-nums text-charcoal">
                  {selectedCardId === "membership"
                    ? "1 month"
                    : `${quantity} ${estimate.unitLabel}`}
                </span>
              </div>
              {selectedCardId === "membership" ? (
                <p className="rounded-[2px] border border-line bg-canvas px-3 py-2 text-[12px] text-muted-ink">
                  40 shared desk hrs + 4 booth hrs included every month.
                </p>
              ) : (
                <>
                  <input
                    id="pass-duration-slider"
                    type="range"
                    min={1}
                    max={estimate.maxQuantity}
                    step={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="cafe-slider"
                  />
                  <div className="mt-1.5 flex justify-between font-mono text-[10px] tabular-nums text-muted-ink">
                    <span>1 {estimate.billingUnit}</span>
                    <span>
                      {estimate.maxQuantity}{" "}
                      {estimate.billingUnit === "day" ? "days" : "hrs"}
                    </span>
                  </div>
                </>
              )}
            </div>

            {/* Optional Barista Tab */}
            <div>
              <p className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted-ink">
                <Coffee className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                Barista Tab
              </p>
              <button
                type="button"
                role="switch"
                aria-checked={addCoffeeTab}
                onClick={() => setAddCoffeeTab((prev) => !prev)}
                className={`flex w-full items-center justify-between gap-3 rounded-[2px] border px-3 py-2 text-left text-[12px] font-semibold transition-colors ${
                  addCoffeeTab
                    ? "border-terracotta bg-terracotta-soft text-terracotta"
                    : "border-line-strong bg-canvas text-charcoal hover:border-charcoal"
                }`}
              >
                <span>Add +${COFFEE_TAB_PER_PERSON_USD} credit</span>
                <span
                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                    addCoffeeTab ? "bg-terracotta" : "bg-line-strong"
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                      addCoffeeTab ? "translate-x-4.5" : "translate-x-1"
                    }`}
                  />
                </span>
              </button>
              <p className="mt-1.5 text-[11px] text-muted-ink">
                Optional espresso &amp; pastry credit.
              </p>
            </div>
          </div>

          {/* Right compact charcoal total strip */}
          <div className="flex flex-col justify-between gap-4 bg-charcoal p-6 text-white sm:flex-row sm:items-center sm:p-7 lg:col-span-4 lg:flex-col lg:items-stretch">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-inverse">
                Estimated Total · {selectedLocation.neighborhood}
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <motion.span
                  key={estimate.totalUsd}
                  data-testid="pass-total"
                  initial={reducedMotion ? false : { opacity: 0.4, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 360, damping: 28 }
                  }
                  className="font-serif text-[34px] font-bold leading-none tabular-nums text-white"
                >
                  {formatUsd(estimate.totalUsd)}
                </motion.span>
                <span className="text-xs text-muted-inverse">
                  {estimate.label.split("·")[0].trim()}
                </span>
              </div>
              <p className="mt-2 text-[11.5px] leading-snug text-white/75">
                {estimate.note}
              </p>
            </div>

            <Link
              href={funnelHref}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[2px] bg-white px-5 py-3 text-[12.5px] font-semibold text-charcoal transition-colors hover:bg-terracotta hover:text-white"
            >
              {selectedCardId === "membership"
                ? "Ask about membership"
                : "Reserve this pass"}
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

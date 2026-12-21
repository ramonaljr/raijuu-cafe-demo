"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Clock,
  Coffee,
  MapPin,
  Users,
  Wifi,
} from "lucide-react";
import {
  ScrollcraftMagnet,
  ScrollcraftSpotlightCard,
} from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import {
  COFFEE_TAB_PER_PERSON_USD,
  estimateWorkspaceBooking,
  formatUsd,
  LOCATIONS,
  MEETING_TIERS,
  WORKSPACE_PASSES,
  type WorkspacePassId,
} from "@/lib/hearth-data";

export function PassBuilder() {
  const reducedMotion = useSafeReducedMotion();
  const [selectedPassId, setSelectedPassId] =
    useState<WorkspacePassId>("day-pass");
  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    LOCATIONS[0].id
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [guests, setGuests] = useState<number>(6);
  const [addCoffeeTab, setAddCoffeeTab] = useState<boolean>(false);

  const selectedPass =
    WORKSPACE_PASSES.find((p) => p.id === selectedPassId) ?? WORKSPACE_PASSES[0];
  const selectedLocation =
    LOCATIONS.find((l) => l.id === selectedLocationId) ?? LOCATIONS[0];

  const estimate = useMemo(
    () =>
      estimateWorkspaceBooking(
        selectedPassId,
        quantity,
        guests,
        addCoffeeTab
      ),
    [selectedPassId, quantity, guests, addCoffeeTab]
  );

  function handleSelectPass(passId: WorkspacePassId) {
    const next = WORKSPACE_PASSES.find((p) => p.id === passId);
    setSelectedPassId(passId);
    if (next) {
      setQuantity(next.defaultQuantity);
    }
  }

  const funnelSpaceParam =
    selectedPassId === "meeting-room"
      ? "private-meeting-room"
      : "day-pass-individual";
  const funnelHref = `/funnel?space=${encodeURIComponent(
    funnelSpaceParam
  )}&location=${encodeURIComponent(selectedLocationId)}`;

  const availabilityBadge =
    selectedPassId === "meeting-room"
      ? `${selectedLocation.roomsOpen} ${
          selectedLocation.roomsOpen === 1 ? "room" : "rooms"
        } open`
      : selectedPassId === "booth"
        ? `${selectedLocation.boothsOpen} ${
            selectedLocation.boothsOpen === 1 ? "booth" : "booths"
          } open`
        : `${selectedLocation.openSeats} seats open`;

  const coffeeToggleLabel =
    selectedPassId === "meeting-room"
      ? `Add batch brew & pastry tray (+$${COFFEE_TAB_PER_PERSON_USD}/guest)`
      : selectedPass.includesDrink
        ? `Add extra bakery & espresso tab (+$${COFFEE_TAB_PER_PERSON_USD})`
        : `Add pre-paid barista coffee tab (+$${COFFEE_TAB_PER_PERSON_USD})`;

  return (
    <section
      id="passes"
      className="scroll-mt-24 border-b border-line bg-stone py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              Interactive Availability &amp; Rate Estimator
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
              Choose how you want to work
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-muted-ink sm:text-base">
              Pick a seating mode, neighborhood hub, and duration to preview an
              instant estimate before holding your spot.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start border border-line bg-canvas px-3.5 py-2 font-mono text-[11px] font-medium text-charcoal lg:self-auto">
            <Wifi className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            All passes include 1 Gbps Wi-Fi &amp; seat power
          </div>
        </div>

        {/* 4 Selectable Pass Cards */}
        <div
          role="radiogroup"
          aria-label="Workspace pass options"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WORKSPACE_PASSES.map((pass) => {
            const isActive = pass.id === selectedPassId;
            return (
              <button
                key={pass.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => handleSelectPass(pass.id)}
                className={`group relative flex flex-col justify-between border p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta ${
                  isActive
                    ? "border-terracotta bg-terracotta-soft shadow-[0_14px_30px_-18px_rgba(180,52,24,0.35)]"
                    : "border-line bg-canvas hover:border-charcoal/40"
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
                  <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden bg-stone-deep">
                    <img
                      src={pass.image}
                      alt={pass.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {pass.includesDrink && (
                      <span className="absolute left-2.5 top-2.5 bg-terracotta px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white">
                        Drink Included
                      </span>
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-[17px] font-bold leading-snug text-charcoal">
                      {pass.shortLabel}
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

                  <p className="mt-1 font-mono text-[13px] font-bold tabular-nums text-terracotta">
                    {pass.rateLabel}
                  </p>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-ink">
                    {pass.tagline}
                  </p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-line/80 pt-3">
                  {pass.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-2 text-[11.5px] font-medium text-charcoal/85"
                    >
                      <span
                        className="h-1 w-1 shrink-0 bg-terracotta"
                        aria-hidden="true"
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>

        {/* Configurator + Instant Pass Total Panel */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: Controls */}
          <div className="flex flex-col justify-between border border-line bg-canvas p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-8">
              {/* Location Pills */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal">
                    1 · Select Neighborhood Hub
                  </label>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tabular-nums text-terracotta">
                    <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                    {availabilityBadge} at {selectedLocation.neighborhood}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {LOCATIONS.map((loc) => {
                    const isSelected = loc.id === selectedLocationId;
                    const countLabel =
                      selectedPassId === "meeting-room"
                        ? `${loc.roomsOpen} ${loc.roomsOpen === 1 ? "room" : "rooms"}`
                        : selectedPassId === "booth"
                          ? `${loc.boothsOpen} ${loc.boothsOpen === 1 ? "booth" : "booths"}`
                          : `${loc.openSeats} seats`;

                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => setSelectedLocationId(loc.id)}
                        aria-pressed={isSelected}
                        className={`flex flex-col items-start border px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? "border-charcoal bg-charcoal text-white"
                            : "border-line bg-stone/60 text-charcoal hover:border-charcoal/50"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                          <MapPin
                            className={`h-3.5 w-3.5 ${
                              isSelected ? "text-terracotta-light" : "text-terracotta"
                            }`}
                            aria-hidden="true"
                          />
                          {loc.neighborhood}
                        </span>
                        <span
                          className={`mt-1 font-mono text-[11px] tabular-nums ${
                            isSelected ? "text-muted-inverse" : "text-muted-ink"
                          }`}
                        >
                          {loc.city} · {countLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Duration Slider */}
              <div>
                <div className="flex items-center justify-between gap-4">
                  <label
                    htmlFor="pass-duration-slider"
                    className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal"
                  >
                    <Clock className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                    2 · {selectedPass.billingUnit === "day" ? "Number of Days" : "Hours Needed"}
                  </label>
                  <span className="font-serif text-lg font-bold tabular-nums text-terracotta">
                    {quantity} {estimate.unitLabel}
                  </span>
                </div>

                <input
                  id="pass-duration-slider"
                  type="range"
                  min={1}
                  max={selectedPass.maxQuantity}
                  step={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="cafe-slider mt-4"
                />
                <div className="mt-2 flex justify-between font-mono text-[10px] tabular-nums text-muted-ink">
                  <span>
                    1 {selectedPass.billingUnit}
                  </span>
                  <span>
                    {selectedPass.maxQuantity}{" "}
                    {selectedPass.billingUnit === "day" ? "days" : "hrs"}
                  </span>
                </div>
              </div>

              {/* Meeting Room Guest Capacity */}
              <AnimatePresence initial={false}>
                {selectedPass.supportsGuests && (
                  <motion.div
                    key="guest-picker"
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                    transition={reducedMotion ? { duration: 0 } : { duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-1">
                      <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal">
                        <Users className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                        3 · Room Capacity
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {MEETING_TIERS.map((tier) => {
                          const isTierActive = guests === tier.guests;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => setGuests(tier.guests)}
                              aria-pressed={isTierActive}
                              className={`border px-3 py-2.5 text-left transition-colors ${
                                isTierActive
                                  ? "border-terracotta bg-terracotta-soft text-charcoal"
                                  : "border-line bg-canvas text-charcoal hover:border-charcoal/40"
                              }`}
                            >
                              <p className="text-xs font-bold tabular-nums">
                                Up to {tier.guests}
                              </p>
                              <p className="mt-0.5 font-mono text-[11px] font-semibold tabular-nums text-terracotta">
                                ${tier.hourlyRateUsd}/hr
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Optional Barista Coffee Tab Toggle */}
              <div className="border-t border-line pt-6">
                <button
                  type="button"
                  role="switch"
                  aria-checked={addCoffeeTab}
                  onClick={() => setAddCoffeeTab((prev) => !prev)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                        addCoffeeTab
                          ? "border-terracotta bg-terracotta text-white"
                          : "border-line bg-stone text-charcoal"
                      }`}
                    >
                      <Coffee className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-charcoal">
                        {coffeeToggleLabel}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-ink">
                        Skip the register line — pre-loaded espresso, cold brew,
                        matcha &amp; bakery credit waiting at check-in.
                      </p>
                    </div>
                  </div>

                  <span
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                      addCoffeeTab ? "bg-terracotta" : "bg-line-strong"
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-white shadow transition-transform ${
                        addCoffeeTab ? "translate-x-6" : "translate-x-1"
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Dark Charcoal Instant Pass Total */}
          <ScrollcraftSpotlightCard
            tilt={false}
            spotlightColor="rgba(180, 52, 24, 0.22)"
            className="cafe-grid-dark flex flex-col justify-between bg-charcoal p-6 text-white sm:p-8 lg:col-span-5"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-4">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-terracotta-light">
                  Instant Pass Total
                </p>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted-inverse">
                  No membership required
                </span>
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-muted-inverse">
                  {estimate.summaryLine}
                </p>
                <div className="mt-2 flex items-baseline gap-2.5">
                  <motion.span
                    key={estimate.totalUsd}
                    data-testid="pass-total"
                    initial={
                      reducedMotion ? false : { opacity: 0.4, y: 10, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 28 }
                    }
                    className="font-serif text-[clamp(2.6rem,4vw,3.6rem)] font-bold leading-none tabular-nums text-white"
                  >
                    {formatUsd(estimate.totalUsd)}
                  </motion.span>
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-muted-inverse">
                    est. total
                  </span>
                </div>
                <p className="mt-2 text-xs text-white/75">
                  {estimate.includedDrinkNote}
                </p>
              </div>

              {/* Itemized Breakdown */}
              <dl className="mt-7 space-y-3 border-y border-white/12 py-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-inverse">Location</dt>
                  <dd className="font-medium text-white">
                    {selectedLocation.name}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-inverse">
                    {selectedPass.shortLabel} (${estimate.unitRateUsd} × {estimate.quantity}{" "}
                    {estimate.unitLabel})
                  </dt>
                  <dd className="font-mono tabular-nums text-white">
                    {formatUsd(estimate.spaceSubtotalUsd)}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-inverse">Barista coffee tab</dt>
                  <dd className="font-mono tabular-nums text-white">
                    {estimate.coffeeTabUsd > 0
                      ? formatUsd(estimate.coffeeTabUsd)
                      : "A la carte"}
                  </dd>
                </div>
                {estimate.meetingRoomName && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-muted-inverse">Matched room</dt>
                    <dd className="font-semibold text-terracotta-light">
                      {estimate.meetingRoomName}
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="relative z-10 mt-7 space-y-3">
              <ScrollcraftMagnet className="w-full">
                <Link
                  href={funnelHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-terracotta px-6 py-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-terracotta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {selectedPassId === "meeting-room"
                    ? "Reserve Room"
                    : "Reserve Seat"}
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </ScrollcraftMagnet>

              <p className="text-center font-mono text-[10.5px] text-white/55">
                {selectedLocation.address} · Free cancellation up to 2 hrs prior
              </p>
            </div>
          </ScrollcraftSpotlightCard>
        </div>
      </div>
    </section>
  );
}

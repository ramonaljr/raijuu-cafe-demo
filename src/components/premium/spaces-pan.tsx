"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight, Users } from "lucide-react";
import { ScrollcraftSpotlightCard } from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import { SPACE_ZONES } from "@/lib/hearth-data";

export function SpacesPan() {
  const reducedMotion = useSafeReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [maxShift, setMaxShift] = useState(0);

  useEffect(() => {
    const measure = () => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const overflow = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setMaxShift(overflow);
    };

    measure();
    const observer = new ResizeObserver(measure);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reducedMotion]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  const cards = (
    <>
      {SPACE_ZONES.map((zone) => (
        <ScrollcraftSpotlightCard
          key={zone.id}
          tilt={!reducedMotion}
          maxTilt={3}
          spotlightColor="rgba(180, 52, 24, 0.14)"
          className={`flex flex-col border border-line bg-canvas ${
            reducedMotion
              ? "w-full"
              : "w-full shrink-0 lg:w-[430px] xl:w-[470px]"
          }`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-deep">
            <img
              src={zone.image}
              alt={zone.alt}
              className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
            />
            <span className="absolute left-3.5 top-3.5 bg-charcoal/85 px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-white backdrop-blur-sm">
              {zone.index} / 05
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-between p-6">
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-[21px] font-bold leading-snug text-charcoal">
                  {zone.title}
                </h3>
                <span className="shrink-0 font-mono text-[12px] font-bold text-terracotta">
                  {zone.rateLabel}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted-ink">
                {zone.capacityLabel}
              </p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted-ink">
                {zone.description}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              <a
                href="#passes"
                className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-charcoal transition-colors hover:text-terracotta"
              >
                Check availability
                <ArrowRight className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              </a>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-ink">
                3 Locations
              </span>
            </div>
          </div>
        </ScrollcraftSpotlightCard>
      ))}

      {/* 5th Dark Charcoal Closing Card */}
      <ScrollcraftSpotlightCard
        tilt={!reducedMotion}
        maxTilt={2.5}
        spotlightColor="rgba(180, 52, 24, 0.24)"
        className={`cafe-grid-dark flex flex-col justify-between border border-charcoal bg-charcoal p-8 text-white ${
          reducedMotion
            ? "w-full md:col-span-2 lg:col-span-1"
            : "w-full shrink-0 lg:w-[430px] xl:w-[470px]"
        }`}
      >
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <span className="border border-white/20 px-2.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-terracotta-light">
              05 / 05
            </span>
            <Users className="h-5 w-5 text-terracotta-light" aria-hidden="true" />
          </div>

          <p className="mt-8 font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-terracotta-light">
            Full Wing &amp; Half-Day Buyouts
          </p>
          <h3 className="mt-3 font-serif text-[28px] font-bold leading-[1.18] text-white">
            Book a Team Offsite
          </h3>
          <p className="mt-4 text-[14.5px] leading-relaxed text-muted-inverse">
            Reserve an entire mezzanine, podcast studio wing, or 12-seat
            Roastery Boardroom with dedicated barista service, warm breakfast
            tacos, and custom signage.
          </p>

          <ul className="mt-6 space-y-2 border-t border-white/15 pt-5 text-[13px] text-white/85">
            <li>• Groups from 8 to 20 guests</li>
            <li>• 20% off batch brew &amp; bakery catering</li>
            <li>• Instant quote &amp; tentative hold inside 60 seconds</li>
          </ul>
        </div>

        <div className="relative z-10 mt-8">
          <Link
            href="/funnel?space=team-offsite-workshop"
            className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-terracotta px-5 py-3.5 text-[12.5px] font-semibold uppercase tracking-[0.09em] text-white transition-colors hover:bg-terracotta-hover"
          >
            Build an Offsite Quote
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </ScrollcraftSpotlightCard>
    </>
  );

  // Clean flat grid fallback when prefers-reduced-motion is active
  if (reducedMotion) {
    return (
      <section
        id="spaces"
        className="scroll-mt-24 border-b border-line bg-stone py-16 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
              Community Spaces Tour
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
              Inside Hearth &amp; Desk
            </h2>
          </div>

          <div
            data-pan-rail="true"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {cards}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="spaces"
      className="relative scroll-mt-24 border-b border-line bg-stone lg:h-[230svh]"
    >
      {/* Mobile / Tablet clean grid */}
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:hidden">
        <div className="mb-8 max-w-xl">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            Community Spaces Tour
          </p>
          <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-charcoal">
            Inside Hearth &amp; Desk
          </h2>
          <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted-ink">
            Four distinct work atmospheres under one roof — built for quiet
            focus, crisp calls, and unhurried collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">{cards}</div>
      </div>

      {/* Desktop Scrollcraft Sticky Horizontal Pan */}
      <div className="hidden lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:overflow-hidden lg:pt-[104px] lg:pb-12">
        <div className="mx-auto w-full max-w-[1440px] px-10">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                Community Spaces Tour
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,2.8vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-charcoal">
                Inside Hearth &amp; Desk
              </h2>
            </div>

            <div className="flex flex-col items-end gap-2 pb-1">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted-ink">
                Scroll to pan across 5 zones
              </p>
              <div className="h-[2px] w-44 overflow-hidden bg-line-strong">
                <motion.div
                  className="h-full origin-left bg-terracotta"
                  style={{ scaleX: progressScale }}
                />
              </div>
            </div>
          </div>
        </div>

        <div
          ref={viewportRef}
          className="w-full overflow-hidden pl-10 pr-10"
        >
          <motion.div
            ref={trackRef}
            data-pan-rail="true"
            style={{ x }}
            className="flex w-max items-stretch gap-6 will-change-transform pr-12"
          >
            {cards}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Clock, MapPin, Wifi } from "lucide-react";
import { ScrollcraftMagnet } from "@/components/premium/scrollcraft-primitives";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import { MEDIA } from "@/lib/hearth-data";

const HERO_FRAMES = [
  {
    src: MEDIA.heroCafe,
    alt: "Warm sunlit Hearth & Desk coffee shop interior with wooden seating and remote worker on laptop",
    caption: "Deep Ellum · Main lounge & espresso counter",
    aspect: "aspect-[4/3] lg:aspect-[16/12]",
    position: "object-[50%_58%]",
  },
  {
    src: MEDIA.coffeeLatte,
    alt: "Hand-poured latte art cortado beside a golden croissant on a warm wooden cafe table",
    caption: "Espresso bar · Single-origin pulls & bakery",
    aspect: "aspect-[4/5]",
    position: "object-center",
  },
  {
    src: MEDIA.zoneBooth,
    alt: "Quiet shared oak workspace table where members work comfortably on laptops",
    caption: "Bishop Arts · Quiet focus tables",
    aspect: "aspect-[4/3]",
    position: "object-center",
  },
] as const;

export function HeroWorkspace() {
  const reducedMotion = useSafeReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const subtleShift = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label="Hearth & Desk hero"
      className="relative w-full border-b border-line bg-canvas"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2 lg:items-start">
        {/* Sticky-Left 50% Editorial Lockup */}
        <div className="flex flex-col justify-between bg-canvas px-5 pt-10 pb-8 sm:px-8 sm:pt-14 sm:pb-12 lg:sticky lg:top-[105px] lg:min-h-[calc(100svh-105px)] lg:px-12 lg:pt-16 lg:pb-24 xl:px-16">
          <div className="my-auto max-w-[520px]">
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.45 }}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-terracotta"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" aria-hidden="true" />
              Deep Ellum · Bishop Arts · Uptown
            </motion.p>

            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }
              }
              className="mt-5 font-serif text-[clamp(2.2rem,3.8vw,3.45rem)] font-bold leading-[1.12] tracking-[-0.025em] text-charcoal"
            >
              A coffee shop where you can rent a workspace
            </motion.h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 0.12 }
              }
              className="mt-5 max-w-[44ch] text-[16px] leading-[1.65] text-muted-ink sm:text-[17px]"
            >
              Work for an hour or all day, with the coffee bar, power and Wi-Fi
              close at hand.
            </motion.p>

            {/* Primary dark CTA + Outlined secondary */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { duration: 0.5, delay: 0.18 }
              }
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <ScrollcraftMagnet>
                <Link
                  href="/funnel"
                  className="inline-flex items-center gap-2 rounded-[2px] bg-charcoal px-6 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-white transition-colors hover:bg-terracotta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
                >
                  Book a desk
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </ScrollcraftMagnet>

              <a
                href="#passes"
                className="inline-flex items-center justify-center rounded-[2px] border border-line-strong bg-canvas px-6 py-3.5 text-[13px] font-semibold tracking-[0.02em] text-charcoal transition-colors hover:border-charcoal hover:bg-stone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
              >
                See passes
              </a>
            </motion.div>
          </div>

          {/* Quiet address / hours line cleanly clear of DemoSwitcher */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.55, delay: 0.24 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-[12px] text-muted-ink lg:mt-8"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              3 Dallas cafés
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              Mon–Fri 7am–6pm · Sat–Sun 8am–4pm
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              1 Gbps Wi-Fi &amp; seat power
            </span>
          </motion.div>
        </div>

        {/* Right 50%: Tall scrolling editorial photography stack */}
        <div className="bg-stone px-5 pb-10 pt-2 sm:px-8 sm:pb-12 lg:border-l lg:border-line lg:p-6 xl:p-8">
          <motion.div
            style={reducedMotion ? undefined : { y: subtleShift }}
            className="flex flex-col gap-5 sm:gap-6 will-change-transform"
          >
            {HERO_FRAMES.map((frame, index) => (
              <motion.figure
                key={frame.src}
                initial={
                  reducedMotion
                    ? false
                    : index === 0
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                }
                className="group relative overflow-hidden bg-stone-deep"
              >
                <div className={`w-full overflow-hidden ${frame.aspect}`}>
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${frame.position}`}
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 border-t border-line bg-canvas px-4 py-3 text-[11.5px] font-medium text-muted-ink">
                  <span>{frame.caption}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-terracotta">
                    0{index + 1} / 03
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

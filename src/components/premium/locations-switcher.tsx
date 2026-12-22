"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Clock, MapPin, Phone, Plus } from "lucide-react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import { DALLAS_LOCATIONS } from "@/lib/hearth-data";

/**
 * Pick a neighbourhood and the photo and details change with it.
 * Structure after "Hover Image List" on 21st.dev
 * (https://21st.dev/@educalvolpz/components/hover-image-list), written here.
 */
export function LocationsSwitcher() {
  const reduced = useSafeReducedMotion();
  const [openId, setOpenId] = useState(DALLAS_LOCATIONS[0].id);
  const active =
    DALLAS_LOCATIONS.find((loc) => loc.id === openId) ?? DALLAS_LOCATIONS[0];

  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-14">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-deep lg:col-span-7 lg:aspect-auto lg:min-h-[540px]">
        <AnimatePresence initial={false}>
          <motion.img
            key={active.id}
            src={active.image}
            alt={active.alt}
            initial={
              reduced
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 100% 0%)", scale: 1.08 }
            }
            animate={
              reduced
                ? { opacity: 1 }
                : { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }
            }
            exit={{ opacity: reduced ? 0 : 0.99 }}
            transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </div>

      <ul className="self-center border-t border-line-strong lg:col-span-5">
        {DALLAS_LOCATIONS.map((loc) => {
          const open = loc.id === openId;
          return (
            <li key={loc.id} className="border-b border-line-strong">
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`location-${loc.id}`}
                  onClick={() => setOpenId(loc.id)}
                  className={`flex w-full items-center justify-between gap-4 py-5 text-left font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-none tracking-[-0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal ${
                    open ? "text-charcoal" : "text-muted-ink hover:text-charcoal"
                  }`}
                >
                  {loc.neighborhood}
                  <Plus
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? "rotate-45" : ""}`}
                  />
                </button>
              </h3>
              <motion.div
                id={`location-${loc.id}`}
                inert={!open}
                initial={false}
                animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="space-y-2.5 pb-6 text-[14.5px] leading-relaxed text-muted-ink">
                  <p className="flex gap-2.5">
                    <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    {loc.address}
                  </p>
                  <p className="flex gap-2.5">
                    <Clock className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    {loc.hours}
                  </p>
                  <p className="flex gap-2.5">
                    <Phone className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <a href={loc.phoneHref} className="hover:text-charcoal">
                      {loc.phone}
                    </a>
                  </p>
                  <p>{loc.parkingNote}</p>
                  <Link
                    href={`/funnel?location=${encodeURIComponent(loc.funnelLocationId)}`}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-[2px] bg-charcoal px-5 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-charcoal-card"
                  >
                    Reserve a seat in {loc.neighborhood}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

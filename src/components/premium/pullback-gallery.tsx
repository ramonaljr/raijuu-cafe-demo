"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import { GALLERY_TILES, type GalleryTile } from "@/lib/hearth-data";

/**
 * Scroll-zoom gallery. One room fills the screen, then scrolling steps back
 * until it is the middle tile of the whole café.
 *
 * Adapted from "Mosaic Pullback Grid" on 21st.dev
 * (https://21st.dev/@systra-tools/components/mosaic-pullback-grid).
 * The original is a 15-cell sheet; this one is symmetrical around a wide
 * middle tile, so six photos are enough and none is repeated.
 */

const tile = (id: string) =>
  GALLERY_TILES.find((t) => t.id === id) ?? GALLERY_TILES[0];

const MAIN = tile("gal-6");
const PHONE_WIDTH = 768;

function Photo({
  item,
  opacity,
  className = "",
}: {
  item: GalleryTile;
  opacity?: MotionValue<number>;
  className?: string;
}) {
  return (
    <motion.figure
      style={opacity ? { opacity } : undefined}
      className={`relative m-0 min-h-0 min-w-0 flex-1 overflow-hidden bg-stone-deep ${className}`}
    >
      <img
        src={item.image}
        alt={item.alt}
        className={`h-full w-full object-cover ${item.objectPosition ?? "object-center"}`}
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-charcoal/85 to-transparent px-3 pb-2.5 pt-8 text-[12px] font-medium text-white sm:px-4 sm:pb-3">
        {item.caption}
      </figcaption>
    </motion.figure>
  );
}

function VisitTile({ opacity }: { opacity?: MotionValue<number> }) {
  return (
    <motion.div
      style={opacity ? { opacity } : undefined}
      className="flex min-h-0 flex-1 items-center justify-between gap-4 bg-charcoal px-5 text-white"
    >
      <p className="font-serif text-[clamp(1.05rem,1.7vw,1.6rem)] font-bold leading-tight">
        Come and pick your table.
      </p>
      <Link
        href="/funnel"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-[2px] bg-white px-4 py-2.5 text-[13px] font-semibold text-charcoal transition-colors hover:bg-stone-deep"
      >
        Book a visit
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
    </motion.div>
  );
}

export function PullbackGallery() {
  const reduced = useSafeReducedMotion();
  const runRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const mainRef = useRef<HTMLDivElement | null>(null);
  const [startScale, setStartScale] = useState(2.2);
  const [phone, setPhone] = useState(false);

  const { scrollYProgress } = useScroll({
    target: runRef,
    offset: ["start start", "end end"],
  });
  const run = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    mass: 0.5,
  });

  // The middle tile has to cover the stage at the start. How far that is
  // depends on the window, so it is measured instead of written down.
  useEffect(() => {
    const stage = stageRef.current;
    const main = mainRef.current;
    if (!stage || !main) return;
    const measure = () => {
      setPhone(window.innerWidth < PHONE_WIDTH);
      if (!main.offsetWidth || !main.offsetHeight) return;
      setStartScale(
        Math.max(
          stage.offsetWidth / main.offsetWidth,
          stage.offsetHeight / main.offsetHeight
        ) * 1.01
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(main);
    return () => observer.disconnect();
  }, [phone, reduced]);

  // The last fifth holds still, so the finished wall can be looked at.
  const scale = useTransform(run, [0, 0.78], [startScale, 1]);
  const around = useTransform(run, [0.03, 0.3], [0, 1]);
  const ring = reduced ? undefined : around;

  const main = (
    <div ref={mainRef} className="flex min-h-0 flex-[2.1]">
      <Photo item={MAIN} />
    </div>
  );

  return (
    <div
      ref={runRef}
      className={`relative mt-10 ${reduced ? "" : "h-[240vh] md:h-[280vh]"}`}
    >
      <div
        ref={stageRef}
        className={`flex w-full items-center justify-center overflow-hidden bg-canvas pt-20 md:pt-24 ${
          reduced ? "h-[86svh]" : "sticky top-0 h-svh"
        }`}
      >
        <motion.div
          // Remount when the setting changes, so no tile keeps a scroll value
          key={reduced ? "still" : "moving"}
          style={reduced ? undefined : { scale }}
          className="flex h-[72svh] w-[92%] max-w-[1344px] gap-2.5 md:gap-3.5"
        >
          {phone ? (
            <div className="flex min-w-0 flex-1 flex-col gap-2.5">
              <div className="flex min-h-0 flex-1 gap-2.5">
                <Photo item={tile("gal-3")} opacity={ring} />
                <Photo item={tile("gal-4")} opacity={ring} />
              </div>
              {main}
              <div className="flex min-h-0 flex-1 gap-2.5">
                <Photo item={tile("gal-1")} opacity={ring} />
                <Photo item={tile("gal-5")} opacity={ring} />
              </div>
            </div>
          ) : (
            <>
              <div className="flex min-w-0 flex-1 flex-col gap-3.5">
                <Photo item={tile("gal-3")} opacity={ring} />
                <Photo item={tile("gal-2")} opacity={ring} />
              </div>
              <div className="flex min-w-0 flex-[2.2] flex-col gap-3.5">
                <Photo item={tile("gal-4")} opacity={ring} />
                {main}
                <VisitTile opacity={ring} />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-3.5">
                <Photo item={tile("gal-1")} opacity={ring} />
                <Photo item={tile("gal-5")} opacity={ring} />
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}

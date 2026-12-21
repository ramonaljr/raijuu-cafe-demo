"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";

const TEXT =
  "Come in for one coffee or stay for the whole day. Take a shared table, a quiet booth or a room for six. Pay for the hours you use, and leave when the work is done.";
const WORDS = TEXT.split(" ");
const TICKER = [
  "Flat white",
  "Two quiet hours",
  "Booth for one",
  "Room for six",
  "Second espresso",
  "Fast Wi-Fi",
  "Window seat",
  "Closing time",
];

function Word({
  word,
  index,
  progress,
}: {
  word: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const start = index / WORDS.length;
  const opacity = useTransform(
    progress,
    [start, Math.min(1, start + 2.5 / WORDS.length)],
    [0.16, 1],
  );
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** The paragraph fills in as you scroll, beside a slow vertical ticker. */
export function DayInWords() {
  const reducedMotion = useSafeReducedMotion();
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section className="border-b border-line bg-stone py-20 sm:py-28 lg:py-36">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <p
          ref={ref}
          data-words
          className="font-serif text-[clamp(1.65rem,3.5vw,3.1rem)] leading-[1.28] tracking-[-0.02em] text-charcoal lg:col-span-8"
        >
          {reducedMotion ? (
            TEXT
          ) : (
            <>
              <span className="sr-only">{TEXT}</span>
              <span aria-hidden="true">
                {WORDS.map((word, i) => (
                  <Word
                    key={`${word}-${i}`}
                    word={word}
                    index={i}
                    progress={scrollYProgress}
                  />
                ))}
              </span>
            </>
          )}
        </p>

        <div
          aria-hidden="true"
          className="hidden h-[340px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)] lg:col-span-4 lg:block"
        >
          <div className="cafe-vertical-ticker motion-reduce:animate-none">
            {[...TICKER, ...TICKER].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="py-3 text-right font-serif text-[1.7rem] leading-none text-terracotta"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

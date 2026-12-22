"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/components/premium/premium-shell";
import { MEDIA, VISIT_FAQS } from "@/lib/hearth-data";

const THINK_MS = 700;

/**
 * The visit questions as a short chat: tap one, the bar answers.
 * Message shapes after "Bubble" on 21st.dev
 * (https://21st.dev/@keyframery/components/keyframery-bubble), written here.
 * The answers are the site's own fixed text, not a live chat or an AI.
 */
export function AskTheBar() {
  const reduced = useSafeReducedMotion();
  const logRef = useRef<HTMLDivElement | null>(null);
  const [asked, setAsked] = useState<string[]>([VISIT_FAQS[0].id]);
  const [thinking, setThinking] = useState(false);

  useEffect(() => {
    if (!thinking) return;
    const timer = window.setTimeout(() => setThinking(false), THINK_MS);
    return () => window.clearTimeout(timer);
  }, [thinking]);

  // Keep the newest message in view, inside the chat only.
  useEffect(() => {
    const log = logRef.current;
    if (!log || asked.length < 2) return;
    log.scrollTo({
      top: log.scrollHeight,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [asked, thinking, reduced]);

  const ask = (id: string) => {
    if (thinking) return;
    setAsked((list) => [...list.filter((x) => x !== id), id]);
    setThinking(!reduced);
  };

  const left = VISIT_FAQS.filter((f) => !asked.includes(f.id));

  return (
    <div className="border border-line-strong bg-canvas">
      <div className="flex items-center gap-3.5 border-b border-line px-5 py-4 sm:px-6">
        <img
          src={MEDIA.baristaCheckin}
          alt=""
          className="h-11 w-11 rounded-full object-cover object-[38%_30%]"
        />
        <div>
          <p className="font-serif text-[17px] font-bold leading-tight text-charcoal">
            Ask the bar
          </p>
          <p className="text-[13px] text-muted-ink">
            Common questions, already answered
          </p>
        </div>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-label="Questions and answers"
        tabIndex={0}
        className="flex h-[400px] flex-col gap-3 overflow-y-auto overscroll-contain bg-stone px-4 py-6 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-charcoal sm:px-6"
      >
        {asked.map((id, i) => {
          const faq = VISIT_FAQS.find((f) => f.id === id);
          if (!faq) return null;
          const waiting = thinking && i === asked.length - 1;
          return (
            <div key={id} className="flex flex-col gap-3">
              <motion.p
                initial={reduced || i === 0 ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-[82%] self-end rounded-[18px] rounded-br-[4px] bg-charcoal px-4.5 py-3 text-[15px] leading-snug text-white"
              >
                {faq.question}
              </motion.p>
              {waiting ? (
                <p className="flex gap-1.5 self-start rounded-[18px] rounded-bl-[4px] bg-white px-4.5 py-4">
                  <span className="sr-only">Answering</span>
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      aria-hidden="true"
                      animate={{ opacity: [0.25, 1, 0.25] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: dot * 0.14 }}
                      className="h-2 w-2 rounded-full bg-charcoal"
                    />
                  ))}
                </p>
              ) : (
                <motion.p
                  initial={reduced || i === 0 ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="max-w-[88%] self-start rounded-[18px] rounded-bl-[4px] bg-white px-4.5 py-3 text-[15px] leading-relaxed text-charcoal"
                >
                  {faq.answer}
                </motion.p>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-line p-4 sm:p-6">
        {left.map((faq) => (
          <button
            key={faq.id}
            type="button"
            aria-disabled={thinking}
            onClick={() => ask(faq.id)}
            className="rounded-full border border-line-strong px-4 py-2.5 text-left text-[14px] font-medium text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
          >
            {faq.question}
          </button>
        ))}
        {left.length === 0 && (
          <button
            type="button"
            onClick={() => setAsked([VISIT_FAQS[0].id])}
            className="rounded-full border border-line-strong px-4 py-2.5 text-[14px] font-medium text-charcoal transition-colors hover:border-charcoal"
          >
            Start again
          </button>
        )}
      </div>
    </div>
  );
}

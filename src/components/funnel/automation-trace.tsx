"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  CheckCircle2,
  ClipboardCopy,
  Database,
  MessageSquare,
  RotateCcw,
  Sparkles,
  Webhook,
  Wifi,
} from "lucide-react";

interface TraceStep {
  id: string;
  label: string;
  detail: string;
  latency: string;
  icon: typeof Webhook;
}

const TRACE_STEPS: TraceStep[] = [
  {
    id: "webhook",
    label: "Web / QR Booking Trigger",
    detail: "Captured space type, headcount, hub & catering payload",
    latency: "0.2s",
    icon: Webhook,
  },
  {
    id: "score",
    label: "AI Room & Catering Quote",
    detail: "Matched optimal suite, drink tab & lead priority score",
    latency: "0.9s",
    icon: Sparkles,
  },
  {
    id: "crm",
    label: "GHL Hospitality Pipeline",
    detail: "Upserted guest record & held tentative calendar slot",
    latency: "1.8s",
    icon: Database,
  },
  {
    id: "pos",
    label: "Barista POS + Wi-Fi Code",
    detail: "Queued welcome drink ticket & issued 1 Gbps guest pass",
    latency: "2.7s",
    icon: Wifi,
  },
  {
    id: "sms",
    label: "Instant SMS Dispatched",
    detail: "Confirmation, check-in code & reply link sent in demo preview",
    latency: "3.9s",
    icon: MessageSquare,
  },
];

interface AutomationTraceProps {
  payload: Record<string, unknown>;
  smsText: string;
  recipientPhone?: string;
  wifiCode?: string;
  compact?: boolean;
}

export function AutomationTrace({
  payload,
  smsText,
  recipientPhone = "(214) 555-0194",
  wifiCode = "HEARTH-GUEST-72",
  compact = false,
}: AutomationTraceProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [runId, setRunId] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const shouldReduce = mounted && Boolean(prefersReducedMotion);

  useEffect(() => {
    if (!mounted) return;
    if (shouldReduce) {
      setCompletedCount(TRACE_STEPS.length);
      return;
    }

    setCompletedCount(0);
    const timers: ReturnType<typeof setTimeout>[] = [];
    const delays = [250, 950, 1850, 2750, 3850];

    delays.forEach((delay, idx) => {
      timers.push(
        setTimeout(() => {
          setCompletedCount(idx + 1);
        }, delay)
      );
    });

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [mounted, shouldReduce, runId]);

  const jsonString = JSON.stringify(payload, null, 2);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(jsonString);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div
      className={`overflow-hidden rounded-[20px] border border-white/12 bg-charcoal text-white shadow-[0_24px_60px_-24px_rgba(36,35,33,0.55)] ${
        compact ? "" : "cafe-grid-dark"
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-terracotta-light" />
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-inverse">
              Live Automation Trace · 4s Simulation
            </p>
          </div>
          <h3 className="mt-1 font-sans text-sm font-semibold text-white sm:text-base">
            From Seat Qualifier → GHL CRM → Barista POS → Guest SMS
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setRunId((prev) => prev + 1)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] font-medium text-white transition-colors hover:border-terracotta-light hover:bg-terracotta hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Replay Trace
        </button>
      </div>

      {/* Body Grid */}
      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-12">
        {/* Left: Step timeline */}
        <div className="lg:col-span-7">
          <ol className="space-y-2.5">
            {TRACE_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isDone = completedCount > index;
              const isRunning = completedCount === index && !shouldReduce;

              return (
                <motion.li
                  key={`${step.id}-${runId}`}
                  initial={shouldReduce ? false : { opacity: 0.55, y: 4 }}
                  animate={{
                    opacity: isDone || isRunning ? 1 : 0.45,
                    y: 0,
                  }}
                  transition={{ duration: shouldReduce ? 0 : 0.25 }}
                  className={`flex items-start gap-3 rounded-[12px] border px-3.5 py-3 transition-colors ${
                    isDone
                      ? "border-terracotta/45 bg-charcoal-elevated"
                      : isRunning
                        ? "border-white/25 bg-white/[0.07]"
                        : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border ${
                      isDone
                        ? "border-terracotta bg-terracotta text-white"
                        : "border-white/15 bg-white/[0.06] text-muted-inverse"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-semibold text-white sm:text-sm">
                        {step.label}
                      </p>
                      <span className="shrink-0 font-mono text-[10px] tabular-nums text-muted-inverse">
                        {isDone ? step.latency : isRunning ? "running…" : "queued"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-inverse">
                      {step.detail}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>

          {/* Copyable Webhook JSON */}
          <div className="mt-4 overflow-hidden rounded-[12px] border border-white/12 bg-[#1A1917]">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-inverse">
                webhook_payload.json
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-[6px] border border-white/15 bg-white/[0.06] px-2.5 py-1 font-mono text-[10px] font-medium text-white/90 transition-colors hover:border-terracotta-light hover:bg-terracotta hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="h-3 w-3" aria-hidden="true" />
                    Copy JSON
                  </>
                )}
              </button>
            </div>
            <pre className="no-scrollbar max-h-48 overflow-auto p-3.5 font-mono text-[11px] leading-relaxed text-stone/90">
              {jsonString}
            </pre>
          </div>
        </div>

        {/* Right: Charcoal / Terracotta SMS Mockup */}
        <div className="flex flex-col lg:col-span-5">
          <div className="flex h-full flex-col overflow-hidden rounded-[22px] border border-white/15 bg-[#1B1A18] p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-terracotta-light">
                  SMS Preview · Demo
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  Hearth &amp; Desk Concierge
                </p>
                <p className="font-mono text-[10px] text-muted-inverse">
                  To: {recipientPhone}
                </p>
              </div>
              <span className="rounded-full border border-terracotta/40 bg-terracotta/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-terracotta-light">
                {completedCount >= 5 ? "Sent" : "Sending"}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between gap-4 pt-4">
              <div className="space-y-3">
                <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-terracotta/30 bg-terracotta px-4 py-3 text-xs leading-relaxed text-white shadow-sm sm:text-[13px]">
                  {smsText}
                </div>

                {/* Wi-Fi pass mini card inside phone preview */}
                <div className="rounded-[12px] border border-white/12 bg-charcoal-elevated px-3.5 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
                      <Wifi className="h-3.5 w-3.5 text-terracotta-light" aria-hidden="true" />
                      Guest Wi-Fi Pass
                    </span>
                    <span className="font-mono text-[10px] text-terracotta-light">
                      1 Gbps Fiber
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-sm font-bold tracking-[0.08em] text-white">
                    {wifiCode}
                  </p>
                </div>

                <div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm border border-white/12 bg-white/[0.08] px-3.5 py-2 text-xs text-stone/90">
                  Reply <span className="font-mono font-semibold text-white">1</span> to
                  lock room &amp; barista ticket
                </div>
              </div>

              <div className="rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-2 font-mono text-[10px] text-muted-inverse">
                Concept simulation — no SMS or charges triggered.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

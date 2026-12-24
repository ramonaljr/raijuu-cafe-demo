"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Compass, LayoutDashboard } from "lucide-react";
import { CRM_INITIAL_LEADS, type CrmLead } from "@/lib/hearth-data";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";
import { ingestLiveLead } from "@/components/crm/adapters";

type WorkspaceTab = "funnel" | "crm";

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const shouldReduce = mounted && Boolean(prefersReducedMotion);

  const initialView: WorkspaceTab =
    searchParams.get("view") === "crm" ? "crm" : "funnel";

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(initialView);
  const [leads, setLeads] = useState<CrmLead[]>(CRM_INITIAL_LEADS);
  const [focusedLeadId, setFocusedLeadId] = useState<string | null>(null);
  const [newBadgeCount, setNewBadgeCount] = useState(0);

  useEffect(() => {
    if (searchParams.get("view") === "crm") {
      setActiveTab("crm");
    }
  }, [searchParams]);

  const handleLeadSubmitted = useCallback(
    (lead: CrmLead, _sub: unknown, _scored: unknown, checkInSlot: string) => {
      setLeads((prev) => [{ ...lead, slot: checkInSlot, live: true }, ...prev]);
      setFocusedLeadId(lead.id);
      setNewBadgeCount((prev) => prev + 1);
      void ingestLiveLead(
        {
          id: lead.id,
          name: lead.name,
          company: lead.company,
          ...(lead.email ? { email: lead.email } : {}),
          ...(lead.phone ? { phone: lead.phone } : {}),
          title: lead.spaceLabel,
          value: lead.valueUsd,
          score: lead.score,
          stage: lead.stage,
          source: lead.source,
          age: lead.createdAtLabel,
          slot: checkInSlot,
          live: true,
        },
        "/cafe-demo",
      );
    },
    [],
  );

  const handleSlotHeld = useCallback((leadId: string, slot: string) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === leadId ? { ...lead, slot } : lead)),
    );
  }, []);

  function switchTab(next: WorkspaceTab) {
    setActiveTab(next);
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
      {/* Intro + Spring layoutId Perspective Switcher */}
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div data-hide-in-crm className="max-w-2xl">
          <h1 className="mt-2 font-serif text-3xl font-normal tracking-[-0.025em] text-charcoal sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Book a table or a room, then see it in the CRM.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-ink sm:text-base">
            Fill in the form as a guest. Your booking shows up in the
            Hospitality CRM tab.
          </p>
        </div>

        {/* Perspective Switcher */}
        <div
          role="tablist"
          aria-label="Perspective switcher"
          className="inline-flex w-fit max-w-full items-center gap-1 rounded-full border border-line bg-stone p-1.5 shadow-sm"
        >
          {(
            [
              {
                id: "funnel",
                label: "Seat & Room Funnel",
                icon: Compass,
              },
              {
                id: "crm",
                label: "Hospitality CRM",
                icon: LayoutDashboard,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => switchTab(tab.id)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors max-sm:px-3 sm:px-5 sm:text-sm ${
                  active ? "text-white" : "text-charcoal hover:text-terracotta"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hearth-perspective-pill"
                    transition={
                      shouldReduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-charcoal shadow-sm"
                  />
                )}
                <Icon
                  className="relative z-10 h-4 w-4 shrink-0 max-sm:hidden"
                  aria-hidden="true"
                />
                <span className="relative z-10">{tab.label}</span>
                {tab.id === "crm" && newBadgeCount > 0 && (
                  <span className="relative z-10 ml-0.5 inline-flex items-center rounded-full bg-terracotta px-2 py-0.5 font-mono text-[12px] font-bold text-white">
                    +{newBadgeCount} New
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Views */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
          exit={{ opacity: 0, y: -14, transition: { duration: 0.2 } }}
        >
          {activeTab === "funnel" ? (
            <FunnelFlow
              onLeadSubmitted={handleLeadSubmitted}
              onSlotHeld={handleSlotHeld}
              onInspectInCrm={() => setActiveTab("crm")}
            />
          ) : (
            <CrmDashboard
              leads={leads}
              focusedLeadId={focusedLeadId}
              onOpenFunnel={() => setActiveTab("funnel")}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

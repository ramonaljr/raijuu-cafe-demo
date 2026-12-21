"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Compass, LayoutDashboard } from "lucide-react";
import {
  CRM_INITIAL_LEADS,
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/hearth-data";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";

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
  const [liveLeadIds, setLiveLeadIds] = useState<string[]>([]);
  const [newBadgeCount, setNewBadgeCount] = useState(0);
  const [slotHolds, setSlotHolds] = useState<Record<string, string>>({});
  const simCursorRef = useRef(0);
  const leadsRef = useRef<CrmLead[]>(leads);

  useEffect(() => {
    leadsRef.current = leads;
  }, [leads]);

  useEffect(() => {
    if (searchParams.get("view") === "crm") {
      setActiveTab("crm");
    }
  }, [searchParams]);

  const handleLeadSubmitted = useCallback(
    (lead: CrmLead, _sub: unknown, _scored: unknown, checkInSlot: string) => {
      setLeads((prev) => [lead, ...prev]);
      setLiveLeadIds((prev) => [lead.id, ...prev]);
      setSlotHolds((prev) => ({ ...prev, [lead.id]: checkInSlot }));
      setNewBadgeCount((prev) => prev + 1);
    },
    []
  );

  const handleSlotHeld = useCallback((leadId: string, slot: string) => {
    setSlotHolds((prev) => ({ ...prev, [leadId]: slot }));
  }, []);

  const handleAdvanceStage = useCallback((leadId: string) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        const idx = CRM_STAGES.findIndex((s) => s.id === lead.stage);
        if (idx < 0 || idx >= CRM_STAGES.length - 1) return lead;
        return { ...lead, stage: CRM_STAGES[idx + 1].id };
      })
    );
  }, []);

  const handleSimulateInquiry = useCallback(() => {
    const template =
      CRM_SIMULATED_LEADS[simCursorRef.current % CRM_SIMULATED_LEADS.length];
    simCursorRef.current += 1;

    const added: CrmLead = {
      ...template,
      id: `hd-sim-${Date.now().toString().slice(-4)}-${simCursorRef.current}`,
      stage: "web-walkin",
      createdAtLabel: "Just now",
    };

    const currentLeads = leadsRef.current;
    const candidate = currentLeads.find((lead) => lead.stage === "web-walkin");
    const promotedName = candidate?.name;
    const candidateId = candidate?.id;

    const updated = currentLeads.map((lead) =>
      candidateId && lead.id === candidateId
        ? { ...lead, stage: "pass-matched" as const }
        : lead
    );
    const nextLeads = [added, ...updated];
    leadsRef.current = nextLeads;
    setLeads(nextLeads);

    setLiveLeadIds((prev) => [added.id, ...prev]);
    setNewBadgeCount((prev) => prev + 1);
    return { added, promotedName };
  }, []);

  function switchTab(next: WorkspaceTab) {
    setActiveTab(next);
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10">
      {/* Intro + Spring layoutId Perspective Switcher */}
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-terracotta">
            Interactive Booking &amp; CRM Experience
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal tracking-[-0.025em] text-charcoal sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
            Book the seat. Watch the{" "}
            <span className="italic text-terracotta">CRM run itself.</span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-ink sm:text-base">
            Switch perspectives between the guest-facing 4-step workspace qualifier
            and the live Hospitality GHL CRM dashboard powering instant SMS check-in
            passes, barista prep tickets, and room holds.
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
                label: "Hospitality GHL CRM",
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
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-5 sm:text-sm ${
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
                <Icon className="relative z-10 h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="relative z-10">{tab.label}</span>
                {tab.id === "crm" && newBadgeCount > 0 && (
                  <span className="relative z-10 ml-0.5 inline-flex items-center rounded-full bg-terracotta px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                    +{newBadgeCount} New
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Views */}
      {activeTab === "funnel" ? (
        <FunnelFlow
          onLeadSubmitted={handleLeadSubmitted}
          onSlotHeld={handleSlotHeld}
          onInspectInCrm={() => setActiveTab("crm")}
        />
      ) : (
        <CrmDashboard
          leads={leads}
          liveLeadIds={liveLeadIds}
          slotHolds={slotHolds}
          onAdvanceStage={handleAdvanceStage}
          onSimulateInquiry={handleSimulateInquiry}
        />
      )}
    </section>
  );
}

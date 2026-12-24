"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Compass, LayoutDashboard } from "lucide-react";
import { CRM_INITIAL_LEADS, type CrmLead } from "@/lib/hearth-data";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CRM_LOOK, CrmDashboard } from "@/components/funnel/crm-dashboard";
import { ingestLiveLead } from "@/components/crm/adapters";
import {
  EmbedModeBridge,
  attributionTags,
  attributionValues,
  captureUtmAttribution,
  formatAttributionSource,
  readUtmAttribution,
  useEmbedMode,
} from "@/components/crm/funnel";

export interface BookedSlotPayload {
  label: string;
  start: string;
  end: string;
  resource?: string;
}

type WorkspaceTab = "funnel" | "crm";

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const embed = useEmbedMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    captureUtmAttribution();
  }, []);

  const shouldReduce = mounted && Boolean(prefersReducedMotion);

  const initialView: WorkspaceTab =
    searchParams.get("view") === "crm" ? "crm" : "funnel";

  const [activeTab, setActiveTab] = useState<WorkspaceTab>(initialView);
  const [leads, setLeads] = useState<CrmLead[]>(CRM_INITIAL_LEADS);
  const [focusedLeadId, setFocusedLeadId] = useState<string | null>(null);
  const [newBadgeCount, setNewBadgeCount] = useState(0);

  useEffect(() => {
    if (!embed && searchParams.get("view") === "crm") {
      setActiveTab("crm");
    }
  }, [searchParams, embed]);

  const effectiveTab: WorkspaceTab = embed ? "funnel" : activeTab;

  const handleLeadSubmitted = useCallback(
    (lead: CrmLead, _sub: unknown, _scored: unknown, checkInSlot: string) => {
      const utm = readUtmAttribution();
      const sourceLabel = formatAttributionSource(lead.source, utm);
      const tags = attributionTags(utm);
      const utmVals = attributionValues(utm);
      const rawSpace = lead.spaceLabel.toLowerCase();
      const matchedSpace =
        rawSpace.includes("podcast") || rawSpace.includes("booth")
          ? "Podcast booth"
          : rawSpace.includes("workshop") || rawSpace.includes("offsite")
            ? "Workshop Wing"
            : rawSpace.includes("foundry")
              ? "Foundry Suite"
              : "Boardroom";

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
          source: sourceLabel,
          age: lead.createdAtLabel,
          slot: checkInSlot,
          ...(tags.length > 0 ? { tags } : {}),
          values: {
            location: lead.location.split(" — ")[0],
            group: Number.parseInt(lead.guests, 10) || undefined,
            food: lead.cateringNote,
            preferred: lead.preferredDate,
            notes: lead.notes ?? "",
            ...utmVals,
          },
          messages: lead.messages ?? [],
          live: true,
        },
        CRM_LOOK.basePath,
        {
          records: [
            {
              id: `bkg-${lead.id}`,
              object: "bookings",
              dealId: lead.id,
              values: {
                name: lead.spaceLabel,
                status: "Held",
                space: matchedSpace,
                date: new Date().toISOString().slice(0, 10),
                people: Number.parseInt(lead.guests, 10) || 1,
                total: lead.valueUsd,
              },
            },
          ],
        },
      );
    },
    [],
  );

  const handleSlotHeld = useCallback(
    (leadId: string, slotOrPayload: string | BookedSlotPayload) => {
      const slot =
        typeof slotOrPayload === "string"
          ? { label: slotOrPayload, start: "", end: "", resource: undefined }
          : slotOrPayload;
      const matchedLead = leads.find((l) => l.id === leadId);
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                slot: slot.label,
                ...(slot.start ? { bookedSlotStart: slot.start } : {}),
                ...(slot.end ? { bookedSlotEnd: slot.end } : {}),
                ...(slot.resource ? { bookedResource: slot.resource } : {}),
              }
            : lead,
        ),
      );
      if (matchedLead) {
        const rawSpace = `${matchedLead.spaceLabel} ${slot.resource ?? ""}`.toLowerCase();
        const matchedSpace =
          rawSpace.includes("podcast") || rawSpace.includes("booth")
            ? "Podcast booth"
            : rawSpace.includes("workshop") || rawSpace.includes("offsite")
              ? "Workshop Wing"
              : rawSpace.includes("foundry")
                ? "Foundry Suite"
                : "Boardroom";
        void ingestLiveLead(
          {
            id: leadId,
            name: matchedLead.name,
            slot: slot.label,
            live: true,
          },
          CRM_LOOK.basePath,
          {
            update: true,
            ...(slot.start && slot.end
              ? {
                  event: {
                    id: `evt-${leadId}`,
                    title: `${matchedLead.name} — ${matchedLead.spaceLabel}`,
                    start: slot.start,
                    end: slot.end,
                    dealId: leadId,
                    resource: matchedSpace,
                    status: "tentative",
                    notes: [matchedLead.guests, matchedLead.cateringNote, slot.label]
                      .filter(Boolean)
                      .join(" · "),
                  },
                }
              : {}),
            records: [
              {
                id: `bkg-${leadId}`,
                object: "bookings",
                dealId: leadId,
                values: {
                  name: matchedLead.spaceLabel,
                  status: "Held",
                  space: matchedSpace,
                  date: slot.start ? slot.start.slice(0, 10) : new Date().toISOString().slice(0, 10),
                  people: Number.parseInt(matchedLead.guests, 10) || 1,
                  total: matchedLead.valueUsd,
                },
              },
            ],
          },
        );
      }
    },
    [leads],
  );

  function switchTab(next: WorkspaceTab) {
    if (embed) return;
    setActiveTab(next);
  }

  return (
    <section
      data-funnel-embed-shell
      className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-12 lg:px-10"
    >
      <EmbedModeBridge />
      {/* Intro + Spring layoutId Perspective Switcher */}
      <div
        data-funnel-chrome
        className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
      >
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
        {!embed ? (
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
            const active = effectiveTab === tab.id;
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
        ) : null}
      </div>

      {/* Tab Views — keep FunnelFlow mounted so switching tabs preserves state */}
      <div className={effectiveTab === "funnel" ? "block" : "hidden"}>
        <FunnelFlow
          onLeadSubmitted={handleLeadSubmitted}
          onSlotHeld={handleSlotHeld}
          onInspectInCrm={() => {
            if (!embed) setActiveTab("crm");
          }}
        />
      </div>
      {effectiveTab === "crm" ? (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
        >
          <CrmDashboard
            leads={leads}
            focusedLeadId={focusedLeadId}
            onOpenFunnel={() => setActiveTab("funnel")}
          />
        </motion.div>
      ) : null}
    </section>
  );
}

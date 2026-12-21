"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Coffee,
  Database,
  GitBranch,
  KanbanSquare,
  MessageSquare,
  Plus,
  Send,
  Sparkles,
  Users,
  Webhook,
  Wifi,
  X,
} from "lucide-react";
import {
  buildSmsPreview,
  buildWebhookPayload,
  CRM_STAGES,
  formatUsd,
  type CrmLead,
  type CrmStageId,
} from "@/lib/hearth-data";
import { AutomationTrace } from "@/components/funnel/automation-trace";

type CrmSubTab = "opportunities" | "conversations" | "automations";

interface SmsMessage {
  id: string;
  sender: "ai" | "guest";
  text: string;
  timestamp: string;
}

const QUICK_REPLY_CHIPS = [
  {
    id: "wifi",
    prompt: "Send our guest Wi-Fi code",
    reply:
      "You're all set! Network: HearthDesk-Fiber (1 Gbps). Access code: HEARTH-2026-PASS. Just tap in at the espresso bar if you need an extra power adapter.",
  },
  {
    id: "catering",
    prompt: "Add 8 cortados & croissants to room",
    reply:
      "Added 8 house cortados + 8 twice-baked almond croissants (+$78) to your room ticket. Our barista will wheel the tray into your suite 10 minutes before start time.",
  },
  {
    id: "upgrade",
    prompt: "Switch me to Monthly Desk Plan",
    reply:
      "Love to have you onboard! The Monthly Desk Plan is $265/mo with unlimited weekday oak-desk access, 4 booth hours, and bottomless batch brew. Want me to text the onboarding link?",
  },
] as const;

const WORKFLOW_NODES = [
  {
    id: "trigger",
    step: "01",
    title: "Web/QR Booking Trigger",
    subtitle: "Funnel form, table QR, or walk-in kiosk",
    metric: "100% captured",
    icon: Webhook,
  },
  {
    id: "ai-quote",
    step: "02",
    title: "AI Room & Catering Quote",
    subtitle: "Matches room size, coffee tab & lead score",
    metric: "< 1.2s score",
    icon: Sparkles,
  },
  {
    id: "pipeline",
    step: "03",
    title: "GHL Hospitality Pipeline",
    subtitle: "Creates contact, assigns hub & holds slot",
    metric: "4 live stages",
    icon: Database,
  },
  {
    id: "pos",
    step: "04",
    title: "Barista POS Ticket",
    subtitle: "Sends espresso pre-order & tray count",
    metric: "Prep ready",
    icon: Coffee,
  },
  {
    id: "sms",
    step: "05",
    title: "Instant SMS + Wi-Fi Pass",
    subtitle: "2-way concierge thread & deposit link",
    metric: "22 sec avg",
    icon: Wifi,
  },
] as const;

interface CrmDashboardProps {
  leads: CrmLead[];
  liveLeadIds: string[];
  slotHolds: Record<string, string>;
  onAdvanceStage: (leadId: string) => void;
  onSimulateInquiry: () => { added: CrmLead; promotedName?: string };
}

export function CrmDashboard({
  leads,
  liveLeadIds,
  slotHolds,
  onAdvanceStage,
  onSimulateInquiry,
}: CrmDashboardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const shouldReduce = mounted && Boolean(prefersReducedMotion);

  const [subTab, setSubTab] = useState<CrmSubTab>("opportunities");
  const [selectedLeadId, setSelectedLeadId] = useState<string>(
    leads[0]?.id ?? "hd-101"
  );
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [simulationNotice, setSimulationNotice] = useState<string | null>(null);

  // 2-Way Guest SMS Inbox state keyed by lead ID
  const [threadsByLead, setThreadsByLead] = useState<Record<string, SmsMessage[]>>(
    () => ({})
  );
  const [composerText, setComposerText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  // Ensure newly submitted live lead is selected automatically
  useEffect(() => {
    if (liveLeadIds.length > 0) {
      setSelectedLeadId(liveLeadIds[0]);
    }
  }, [liveLeadIds]);

  const selectedLead =
    leads.find((l) => l.id === selectedLeadId) ?? leads[0] ?? null;

  const kpis = useMemo(() => {
    const pipelineValue = leads.reduce((sum, l) => sum + l.valueUsd, 0);
    const bookedOrMember = leads.filter(
      (l) => l.stage === "room-booked" || l.stage === "monthly-member"
    ).length;
    const occupancyPct = Math.min(
      96,
      Math.max(58, Math.round(52 + (bookedOrMember / Math.max(leads.length, 1)) * 42))
    );
    const monthlyMembers = leads.filter(
      (l) => l.stage === "monthly-member"
    ).length;

    return {
      pipelineValue,
      occupancyPct,
      monthlyMembers,
    };
  }, [leads]);

  function getThreadForLead(lead: CrmLead): SmsMessage[] {
    if (threadsByLead[lead.id]) return threadsByLead[lead.id];
    const slotNote = slotHolds[lead.id]
      ? ` Check-in held for ${slotHolds[lead.id]}.`
      : "";
    return [
      {
        id: `${lead.id}-welcome`,
        sender: "ai",
        text: `Hi ${lead.name.split(" ")[0]}! Hearth & Desk (${lead.location}) reserved a tentative hold for ${lead.spaceLabel} (${lead.guests}).${slotNote} Wi-Fi pass code: HEARTH-2026-PASS.`,
        timestamp: "Just now",
      },
      {
        id: `${lead.id}-deposit`,
        sender: "ai",
        text: `Menu & deposit link: hearthdesk-demo.example/hold/${lead.id} — reply anytime to add cortados, croissants, or upgrade to a Monthly Desk Plan.`,
        timestamp: "Just now",
      },
    ];
  }

  function triggerQuickReply(text: string, customAiReply?: string) {
    if (!selectedLead || !text.trim()) return;
    const leadId = selectedLead.id;
    const existing = getThreadForLead(selectedLead);
    const guestMsg: SmsMessage = {
      id: `${leadId}-g-${Date.now()}`,
      sender: "guest",
      text: text.trim(),
      timestamp: "Now",
    };

    setThreadsByLead((prev) => ({
      ...prev,
      [leadId]: [...existing, guestMsg],
    }));
    setComposerText("");
    setIsTyping(true);

    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      const replyBody =
        customAiReply ??
        `Got it! I logged "${text.trim()}" with our ${selectedLead.location} concierge & barista team. Anything else before check-in?`;
      const aiMsg: SmsMessage = {
        id: `${leadId}-a-${Date.now()}`,
        sender: "ai",
        text: replyBody,
        timestamp: "Now",
      };
      setThreadsByLead((prev) => ({
        ...prev,
        [leadId]: [...(prev[leadId] ?? [...existing, guestMsg]), aiMsg],
      }));
      setIsTyping(false);
    }, 750);
  }

  function handleSimulateClick() {
    const result = onSimulateInquiry();
    setSelectedLeadId(result.added.id);
    setSimulationNotice(
      result.promotedName
        ? `Added ${result.added.name} (${formatUsd(result.added.valueUsd)}) & auto-promoted ${result.promotedName} → Pass Matched`
        : `Added ${result.added.name} (${formatUsd(result.added.valueUsd)}) to Web / Walk-In`
    );
    setTimeout(() => setSimulationNotice(null), 5000);
  }

  const nextStageLabel = (stage: CrmStageId): string | null => {
    const idx = CRM_STAGES.findIndex((s) => s.id === stage);
    if (idx < 0 || idx >= CRM_STAGES.length - 1) return null;
    return CRM_STAGES[idx + 1].label;
  };

  const tracePayload = useMemo(
    () =>
      selectedLead
        ? buildWebhookPayload(
            {
              spaceId: "private-meeting-room",
              sizeId: "mid-team",
              locationId: selectedLead.location.toLowerCase().includes("austin")
                ? "east-6th"
                : selectedLead.location.toLowerCase().includes("uptown")
                  ? "uptown-dallas"
                  : "bishop-arts",
              cateringId: "pastry-spread",
              preferredDate: slotHolds[selectedLead.id]
                ? `Today · ${slotHolds[selectedLead.id]}`
                : "Tomorrow",
              fullName: selectedLead.name,
              email: `${selectedLead.name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
              phone: "(214) 555-0142",
              company: selectedLead.company,
            },
            {
              score: selectedLead.score,
              tier: selectedLead.tier,
              recommendedPass: selectedLead.spaceLabel,
              estimatedValueUsd: selectedLead.valueUsd,
              routingQueue: `${selectedLead.location} Concierge`,
              reasons: [selectedLead.guests, selectedLead.cateringNote],
            }
          )
        : {},
    [selectedLead, slotHolds]
  );

  const traceSms = useMemo(
    () =>
      selectedLead
        ? buildSmsPreview(
            {
              spaceId: "private-meeting-room",
              sizeId: "mid-team",
              locationId: "bishop-arts",
              cateringId: "pastry-spread",
              preferredDate: "Tomorrow",
              fullName: selectedLead.name,
              email: "guest@example.com",
              phone: "(214) 555-0142",
            },
            {
              score: selectedLead.score,
              tier: selectedLead.tier,
              recommendedPass: selectedLead.spaceLabel,
              estimatedValueUsd: selectedLead.valueUsd,
              routingQueue: `${selectedLead.location} Concierge`,
              reasons: [],
            }
          )
        : "",
    [selectedLead]
  );

  return (
    <div className="overflow-hidden rounded-[24px] border border-white/12 bg-charcoal text-white shadow-[0_28px_70px_-30px_rgba(36,35,33,0.68)]">
      {/* Command Bar */}
      <div className="cafe-grid-dark flex flex-wrap items-center justify-between gap-4 border-b border-white/12 px-5 py-5 sm:px-7">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-terracotta-light" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-inverse">
              Hospitality &amp; Coworking GHL Command Center
            </span>
          </div>
          <h2 className="mt-1 font-serif text-xl font-normal text-white sm:text-2xl">
            Hearth &amp; Desk{" "}
            <span className="italic text-terracotta-light">Live Pipeline</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={handleSimulateClick}
          className="inline-flex items-center gap-2 rounded-full bg-terracotta px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-terracotta-hover sm:text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Simulate Room Inquiry
        </button>
      </div>

      {/* Simulation Toast */}
      {simulationNotice && (
        <div className="flex items-center gap-2 border-b border-terracotta/40 bg-terracotta/15 px-5 py-2.5 font-mono text-[11px] font-medium text-stone sm:px-7">
          <CheckCircle2
            className="h-3.5 w-3.5 shrink-0 text-terracotta-light"
            aria-hidden="true"
          />
          {simulationNotice}
        </div>
      )}

      {/* 4-Card Live KPI Strip */}
      <div className="grid grid-cols-2 gap-3 border-b border-white/12 bg-[#1E1D1B] p-4 sm:gap-4 sm:p-6 lg:grid-cols-4">
        <div className="rounded-[14px] border border-white/10 bg-charcoal-elevated p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
            Active Bookings &amp; Membership
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
            {formatUsd(kpis.pipelineValue)}
          </p>
          <p className="mt-1 text-[11px] text-terracotta-light">
            {leads.length} active guest records
          </p>
        </div>

        <div className="rounded-[14px] border border-white/10 bg-charcoal-elevated p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
            Avg. Wi-Fi &amp; Check-In SMS
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
            22 sec
          </p>
          <p className="mt-1 text-[11px] text-muted-inverse">
            Instant auto-dispatch
          </p>
        </div>

        <div className="rounded-[14px] border border-white/10 bg-charcoal-elevated p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
            Room Occupancy
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
            {kpis.occupancyPct}%
          </p>
          <p className="mt-1 text-[11px] text-muted-inverse">
            Across 3 TX hubs
          </p>
        </div>

        <div className="rounded-[14px] border border-white/10 bg-charcoal-elevated p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-inverse">
            Monthly Members
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-white sm:text-3xl">
            {kpis.monthlyMembers}
          </p>
          <p className="mt-1 text-[11px] text-terracotta-light">
            Recurring desk plans
          </p>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/12 px-5 py-3.5 sm:px-7">
        {(
          [
            { id: "opportunities", label: "Opportunities", icon: KanbanSquare },
            { id: "conversations", label: "Conversations", icon: MessageSquare },
            { id: "automations", label: "Automations", icon: GitBranch },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                active ? "text-white" : "text-muted-inverse hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="hearth-crm-subtab"
                  transition={
                    shouldReduce
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-terracotta"
                />
              )}
              <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-tab content */}
      <div className="p-4 sm:p-6">
        {subTab === "opportunities" && (
          <div className="grid gap-4 lg:grid-cols-12">
            {/* 4-Column Kanban */}
            <div
              className={`grid gap-3 md:grid-cols-2 xl:grid-cols-4 ${
                inspectorOpen ? "lg:col-span-8" : "lg:col-span-12"
              }`}
            >
              {CRM_STAGES.map((stage) => {
                const stageLeads = leads.filter((l) => l.stage === stage.id);
                const stageSum = stageLeads.reduce((s, l) => s + l.valueUsd, 0);

                return (
                  <div
                    key={stage.id}
                    className="flex min-w-0 flex-col rounded-[16px] border border-white/10 bg-[#1B1A18] p-3"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-white">
                          {stage.label}
                        </p>
                        <p className="font-mono text-[10px] tabular-nums text-muted-inverse">
                          {formatUsd(stageSum)}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-white">
                        {stageLeads.length}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {stageLeads.map((lead) => {
                        const isLive = liveLeadIds.includes(lead.id);
                        const isSelected = selectedLead?.id === lead.id && inspectorOpen;
                        const heldSlot = slotHolds[lead.id];
                        return (
                          <button
                            key={lead.id}
                            type="button"
                            onClick={() => {
                              setSelectedLeadId(lead.id);
                              setInspectorOpen(true);
                            }}
                            className={`w-full rounded-[12px] border p-3 text-left transition-all ${
                              isSelected
                                ? "border-terracotta bg-charcoal-elevated ring-1 ring-terracotta"
                                : "border-white/10 bg-stone text-charcoal hover:border-terracotta"
                            }`}
                          >
                            {isLive && (
                              <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-terracotta px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-white">
                                LIVE SUBMISSION
                              </span>
                            )}
                            <p
                              className={`truncate text-sm font-bold ${
                                isSelected ? "text-white" : "text-charcoal"
                              }`}
                            >
                              {lead.name}
                            </p>
                            <p
                              className={`mt-0.5 truncate text-[11px] ${
                                isSelected ? "text-muted-inverse" : "text-muted-ink"
                              }`}
                            >
                              {lead.spaceLabel}
                            </p>
                            {heldSlot && (
                              <p
                                className={`mt-1 font-mono text-[10px] font-semibold ${
                                  isSelected ? "text-terracotta-light" : "text-terracotta"
                                }`}
                              >
                                Slot held: {heldSlot}
                              </p>
                            )}
                            <div
                              className={`mt-2.5 flex items-center justify-between gap-2 border-t pt-2 font-mono text-[11px] tabular-nums ${
                                isSelected
                                  ? "border-white/12 text-white"
                                  : "border-line text-charcoal"
                              }`}
                            >
                              <span className="font-bold whitespace-nowrap">
                                {formatUsd(lead.valueUsd)}
                              </span>
                              <span
                                className={`shrink-0 whitespace-nowrap rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                  lead.tier === "Hot"
                                    ? "bg-terracotta text-white"
                                    : isSelected
                                      ? "bg-white/15 text-white"
                                      : "bg-stone-deep text-charcoal"
                                }`}
                              >
                                {lead.tier} · {lead.score}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                      {stageLeads.length === 0 && (
                        <div className="rounded-[10px] border border-dashed border-white/12 px-3 py-6 text-center font-mono text-[10px] text-muted-inverse">
                          No leads in stage
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Guest Inspector Panel */}
            {inspectorOpen && selectedLead && (
              <div className="lg:col-span-4">
                <div className="rounded-[18px] border border-white/15 bg-stone p-5 text-charcoal">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                        Guest Inspector
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-normal text-charcoal">
                        {selectedLead.name}
                      </h3>
                      <p className="inline-flex items-center gap-1 text-xs text-muted-ink">
                        <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {selectedLead.company}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Close inspector"
                      onClick={() => setInspectorOpen(false)}
                      className="rounded-full border border-line bg-white p-1.5 text-muted-ink hover:text-charcoal"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <div className="rounded-[10px] border border-line bg-white p-3">
                      <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-ink">
                        Est. Value
                      </p>
                      <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-terracotta">
                        {formatUsd(selectedLead.valueUsd)}
                      </p>
                    </div>
                    <div className="rounded-[10px] border border-line bg-white p-3">
                      <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted-ink">
                        Lead Score
                      </p>
                      <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-charcoal">
                        {selectedLead.score}/99
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2 border-y border-line py-3.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted-ink">Space</dt>
                      <dd className="text-right font-semibold text-charcoal">
                        {selectedLead.spaceLabel}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted-ink">Hub</dt>
                      <dd className="text-right font-semibold text-charcoal">
                        {selectedLead.location}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted-ink">Group</dt>
                      <dd className="inline-flex items-center gap-1 font-semibold text-charcoal">
                        <Users className="h-3 w-3 text-terracotta" aria-hidden="true" />
                        {selectedLead.guests}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted-ink">Catering</dt>
                      <dd className="text-right font-semibold text-charcoal">
                        {selectedLead.cateringNote}
                      </dd>
                    </div>
                    {slotHolds[selectedLead.id] && (
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-ink">Check-In</dt>
                        <dd className="font-mono font-bold text-terracotta">
                          {slotHolds[selectedLead.id]}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted-ink">Source</dt>
                      <dd className="font-semibold text-charcoal">
                        {selectedLead.source}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-4 flex flex-col gap-2">
                    {nextStageLabel(selectedLead.stage) ? (
                      <button
                        type="button"
                        onClick={() => onAdvanceStage(selectedLead.id)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-terracotta px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-terracotta-hover"
                      >
                        Advance Stage → {nextStageLabel(selectedLead.stage)}
                      </button>
                    ) : (
                      <div className="rounded-[10px] border border-terracotta/30 bg-terracotta-soft px-3 py-2 text-center font-mono text-[11px] font-semibold text-terracotta">
                        Converted Monthly Member
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setSubTab("conversations")}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-charcoal bg-charcoal px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-charcoal-elevated"
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      Open SMS Thread
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {subTab === "conversations" && selectedLead && (
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Lead Inbox List */}
            <div className="space-y-2 lg:col-span-4">
              {leads.map((lead) => {
                const active = lead.id === selectedLead.id;
                const isLive = liveLeadIds.includes(lead.id);
                return (
                  <button
                    key={lead.id}
                    type="button"
                    onClick={() => setSelectedLeadId(lead.id)}
                    className={`flex w-full flex-col rounded-[12px] border p-3.5 text-left transition-colors ${
                      active
                        ? "border-terracotta bg-charcoal-elevated text-white"
                        : "border-white/10 bg-[#1B1A18] text-stone/90 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-semibold text-white">
                        {lead.name}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-muted-inverse">
                        {lead.createdAtLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-muted-inverse">
                      {lead.spaceLabel} · {lead.location}
                    </p>
                    {isLive && (
                      <span className="mt-1.5 inline-flex w-fit rounded-full bg-terracotta px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-white">
                        LIVE SUBMISSION
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active 2-Way SMS Thread */}
            <div className="flex flex-col overflow-hidden rounded-[18px] border border-white/12 bg-stone text-charcoal lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-white px-5 py-3.5">
                <div>
                  <p className="text-sm font-bold text-charcoal">
                    {selectedLead.name}
                  </p>
                  <p className="font-mono text-[11px] text-muted-ink">
                    {selectedLead.spaceLabel} · {selectedLead.location}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-terracotta">
                  <Wifi className="h-3 w-3" aria-hidden="true" />
                  2-Way AI SMS
                </span>
              </div>

              <div className="flex-1 space-y-3 p-5">
                {getThreadForLead(selectedLead).map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === "guest" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                        msg.sender === "guest"
                          ? "rounded-tr-sm bg-charcoal text-white"
                          : "rounded-tl-sm border border-terracotta/25 bg-white text-charcoal shadow-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 px-1 font-mono text-[10px] text-muted-ink">
                      {msg.sender === "guest" ? selectedLead.name.split(" ")[0] : "Hearth AI"} ·{" "}
                      {msg.timestamp}
                    </span>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-start">
                    <div className="rounded-2xl rounded-tl-sm border border-terracotta/25 bg-white px-4 py-2.5 font-mono text-xs text-terracotta">
                      Hearth AI is replying…
                    </div>
                  </div>
                )}
              </div>

              {/* 3 Quick-Reply Chips */}
              <div className="border-t border-line bg-white px-4 py-3">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-ink">
                  Simulate Guest Quick-Reply
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_REPLY_CHIPS.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => triggerQuickReply(chip.prompt, chip.reply)}
                      className="rounded-full border border-terracotta/30 bg-terracotta-soft px-3 py-1.5 text-xs font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-white"
                    >
                      {chip.prompt}
                    </button>
                  ))}
                </div>

                {/* Manual composer */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    triggerQuickReply(composerText);
                  }}
                  className="mt-3 flex gap-2"
                >
                  <input
                    type="text"
                    value={composerText}
                    onChange={(e) => setComposerText(e.target.value)}
                    placeholder="Type a simulated guest SMS..."
                    className="min-w-0 flex-1 rounded-[10px] border border-line bg-stone px-3.5 py-2 text-xs text-charcoal outline-none focus:border-terracotta focus:bg-white sm:text-sm"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-terracotta px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-terracotta-hover"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    Send
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {subTab === "automations" && (
          <div className="space-y-6">
            {/* 5-Node Hospitality Workflow Graph */}
            <div className="rounded-[18px] border border-white/12 bg-[#1B1A18] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-terracotta-light">
                    Active Workflow Blueprint · 5 Connected Nodes
                  </p>
                  <h3 className="mt-1 font-sans text-base font-bold text-white">
                    Hospitality Booking &amp; Barista Dispatch Pipeline
                  </h3>
                </div>
                <span className="rounded-full border border-terracotta/40 bg-terracotta/15 px-3 py-1 font-mono text-[10px] font-semibold text-terracotta-light">
                  Published · Demo
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-5">
                {WORKFLOW_NODES.map((node, index) => {
                  const Icon = node.icon;
                  return (
                    <div key={node.id} className="relative flex flex-col">
                      <div className="flex h-full flex-col justify-between rounded-[14px] border border-white/12 bg-charcoal-elevated p-4">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-terracotta text-white">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <span className="font-mono text-[10px] font-bold text-muted-inverse">
                              {node.step}
                            </span>
                          </div>
                          <p className="mt-3 text-sm font-bold leading-snug text-white">
                            {node.title}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-muted-inverse">
                            {node.subtitle}
                          </p>
                        </div>
                        <p className="mt-3 border-t border-white/10 pt-2 font-mono text-[10px] font-semibold text-terracotta-light">
                          {node.metric}
                        </p>
                      </div>
                      {index < WORKFLOW_NODES.length - 1 && (
                        <ArrowRight
                          className="absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 rounded-full bg-charcoal p-0.5 text-terracotta-light md:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <AutomationTrace
              compact
              payload={tracePayload}
              smsText={traceSms}
              recipientPhone="(214) 555-0142"
              wifiCode="HEARTH-2026-PASS"
            />
          </div>
        )}
      </div>
    </div>
  );
}

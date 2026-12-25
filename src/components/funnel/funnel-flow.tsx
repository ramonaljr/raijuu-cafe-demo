"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Coffee,
  MapPin,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import {
  buildSmsPreview,
  FUNNEL_CATERING_OPTIONS,
  FUNNEL_LOCATION_OPTIONS,
  FUNNEL_SIZE_OPTIONS,
  FUNNEL_SPACE_OPTIONS,
  BOOKING_LOCATIONS,
  scoreCafeLead,
  type CafeFunnelSubmission,
  type CafeLeadScoreResult,
  type CrmLead,
} from "@/lib/hearth-data";
import {
  StepHeading,
  StepPrompt,
  focusFirstInvalid,
  useStepGuide,
} from "@/components/funnel/step-guide";
import { NextSteps } from "@/components/crm/next-steps";
import { CRM_LOOK } from "@/components/funnel/crm-dashboard";
import {
  HoneypotField,
  clearFunnelDraft,
  fetchLiveBusyEvents,
  generateUpcomingSlots,
  isHoneypotTripped,
  loadFunnelDraft,
  readBusyEvents,
  saveFunnelDraft,
  subscribeBusyEvents,
  useFunnelCurrency,
  type SlotOption,
} from "@/components/crm/funnel";

const DRAFT_KEY = `${CRM_LOOK.storageKey}:funnel-draft`;

interface CafeDraft {
  step: number;
  spaceId: string;
  sizeId: string;
  durationId: string;
  locationId: string;
  cateringId: string;
  preferredDate: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  notes: string;
}

interface BookedSlotPayload {
  label: string;
  start: string;
  end: string;
  resource?: string;
}

function getNextBusinessDayLabel(): string {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + 1);
  while (d.getDay() === 0 || d.getDay() === 6) {
    d.setDate(d.getDate() + 1);
  }
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(d);
}

const CHECKIN_SLOTS = [
  "8:00 AM",
  "9:30 AM",
  "11:00 AM",
  "1:00 PM",
  "2:30 PM",
  "4:00 PM",
] as const;

const DURATION_OPTIONS = [
  { id: "2h", label: "2 hours" },
  { id: "4h", label: "Half day (4h)" },
  { id: "8h", label: "Full day (8h)" },
  { id: "monthly", label: "Monthly plan" },
] as const;

function mapSpaceParam(raw: string | null): string {
  if (!raw) return "private-meeting-room";
  const normalized = raw.toLowerCase();
  if (FUNNEL_SPACE_OPTIONS.some((o) => o.id === normalized)) return normalized;
  if (normalized === "shared" || normalized === "day-pass")
    return "day-pass-individual";
  if (normalized === "booth") return "day-pass-individual";
  if (normalized === "meeting-room" || normalized === "room")
    return "private-meeting-room";
  if (normalized === "membership" || normalized === "monthly")
    return "monthly-membership";
  if (normalized === "offsite" || normalized === "event")
    return "team-offsite-workshop";
  return "private-meeting-room";
}

function mapLocationParam(raw: string | null): string {
  if (!raw) return "bishop-arts";
  const normalized = raw.toLowerCase();
  const exact = FUNNEL_LOCATION_OPTIONS.find((o) => o.id === normalized);
  if (exact) return exact.id;
  if (normalized.includes("ellum")) return "deep-ellum";
  if (normalized.includes("uptown")) return "uptown-dallas";
  return "bishop-arts";
}

interface FunnelFlowProps {
  onLeadSubmitted: (
    lead: CrmLead,
    submission: CafeFunnelSubmission,
    scored: CafeLeadScoreResult,
    checkInSlot: string,
  ) => void;
  onSlotHeld: (leadId: string, slot: string | BookedSlotPayload) => void;
  onInspectInCrm: () => void;
}

const STEP_META = [
  { index: 1, title: "Workspace Type", short: "Space" },
  { index: 2, title: "Group Size & Hours", short: "Group" },
  { index: 3, title: "Location & Coffee Catering", short: "Location" },
  { index: 4, title: "Guest Contact", short: "Contact" },
] as const;

/** What each step needs before the guest can move on */
const STEP_QUESTIONS: Record<number, Record<string, string>> = {
  1: { space: "a workspace" },
  2: { size: "a group size", duration: "how long you need" },
  3: { location: "a location", catering: "a catering option" },
};

export function FunnelFlow({
  onLeadSubmitted,
  onSlotHeld,
  onInspectInCrm,
}: FunnelFlowProps) {
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const { formatMoney } = useFunnelCurrency(CRM_LOOK.storageKey);

  useEffect(() => {
    setMounted(true);
  }, []);

  const shouldReduce = mounted && Boolean(prefersReducedMotion);

  const initialSpace = mapSpaceParam(searchParams.get("space"));
  const initialLocation = mapLocationParam(searchParams.get("location"));

  const guide = useStepGuide();
  const { pick } = guide;
  const [step, setStep] = useState(1);
  const [spaceId, setSpaceId] = useState(initialSpace);
  const [sizeId, setSizeId] = useState(
    initialSpace === "day-pass-individual" ||
      initialSpace === "monthly-membership"
      ? "solo"
      : "mid-team",
  );
  const [durationId, setDurationId] = useState<string>(
    initialSpace === "monthly-membership" ? "monthly" : "4h",
  );
  const [locationId, setLocationId] = useState(initialLocation);
  const [cateringId, setCateringId] = useState("pastry-spread");
  const [preferredDate, setPreferredDate] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [draftRestored, setDraftRestored] = useState(false);
  const [draftChecked, setDraftChecked] = useState(false);
  const [dynamicSlots, setDynamicSlots] = useState<SlotOption[]>([]);
  const [selectedSlotObj, setSelectedSlotObj] = useState<SlotOption | null>(null);
  const [error, setError] = useState("");
  const [upcomingDateLabel, setUpcomingDateLabel] = useState("Next business day");

  const [submittedState, setSubmittedState] = useState<{
    leadId: string;
    submission: CafeFunnelSubmission;
    scored: CafeLeadScoreResult;
    checkInSlot: string;
    slotConfirmed: boolean;
  } | null>(null);

  useEffect(() => {
    setUpcomingDateLabel(getNextBusinessDayLabel());
    const saved = loadFunnelDraft<CafeDraft>(DRAFT_KEY);
    if (saved) {
      if (typeof saved.step === "number" && saved.step >= 1 && saved.step <= 4) setStep(saved.step);
      if (saved.spaceId) setSpaceId(saved.spaceId);
      if (saved.sizeId) setSizeId(saved.sizeId);
      if (saved.durationId) setDurationId(saved.durationId);
      if (saved.locationId) setLocationId(saved.locationId);
      if (saved.cateringId) setCateringId(saved.cateringId);
      if (saved.preferredDate) setPreferredDate(saved.preferredDate);
      if (saved.fullName) setFullName(saved.fullName);
      if (saved.email) setEmail(saved.email);
      if (saved.phone) setPhone(saved.phone);
      if (saved.company) setCompany(saved.company);
      if (saved.notes) setNotes(saved.notes);
      setDraftRestored(true);
    }
    setDraftChecked(true);
  }, []);

  useEffect(() => {
    if (!draftChecked || submittedState) return;
    if (step > 1 || fullName || email || phone || notes) {
      saveFunnelDraft<CafeDraft>(DRAFT_KEY, {
        step,
        spaceId,
        sizeId,
        durationId,
        locationId,
        cateringId,
        preferredDate,
        fullName,
        email,
        phone,
        company,
        notes,
      });
    }
  }, [
    draftChecked,
    submittedState,
    step,
    spaceId,
    sizeId,
    durationId,
    locationId,
    cateringId,
    preferredDate,
    fullName,
    email,
    phone,
    company,
    notes,
  ]);

  useEffect(() => {
    if (!mounted) return;
    let active = true;
    const build = (events: ReturnType<typeof readBusyEvents>) => {
      const groups = generateUpcomingSlots({
        days: 1,
        includeWeekends: false,
        times: CHECKIN_SLOTS,
        durationMinutes: durationId === "8h" ? 240 : durationId === "4h" ? 120 : 60,
        busyEvents: events,
      });
      if (active) {
        setDynamicSlots(groups[0]?.slots ?? []);
      }
    };
    const refresh = () => {
      const localBusy = readBusyEvents(CRM_LOOK.storageKey);
      build(localBusy);
      void fetchLiveBusyEvents(CRM_LOOK.basePath).then((live) => {
        if (active && live.length > 0) build([...localBusy, ...live]);
      });
    };
    refresh();
    const unsubscribe = subscribeBusyEvents(CRM_LOOK.storageKey, refresh);
    return () => {
      active = false;
      unsubscribe();
    };
  }, [mounted, durationId]);

  useEffect(() => {
    const paramSpace = searchParams.get("space");
    const paramLoc = searchParams.get("location");
    if (paramSpace) {
      const mapped = mapSpaceParam(paramSpace);
      setSpaceId(mapped);
      pick("space");
      if (mapped === "day-pass-individual" || mapped === "monthly-membership") {
        setSizeId("solo");
      }
      if (mapped === "monthly-membership") {
        setDurationId("monthly");
      }
    }
    if (paramLoc) {
      setLocationId(mapLocationParam(paramLoc));
      pick("location");
    }
  }, [searchParams, pick]);

  const draftSubmission: CafeFunnelSubmission = useMemo(
    () => ({
      spaceId,
      sizeId,
      locationId,
      cateringId,
      preferredDate,
      fullName: fullName.trim() || "Guest",
      email: email.trim() || "guest@example.com",
      phone: phone.trim() || "(214) 555-0194",
      company: company.trim() || undefined,
      notes: notes.trim() || undefined,
    }),
    [
      spaceId,
      sizeId,
      locationId,
      cateringId,
      preferredDate,
      fullName,
      email,
      phone,
      company,
      notes,
    ],
  );

  const liveScore = useMemo(
    () => scoreCafeLead(draftSubmission),
    [draftSubmission],
  );

  // Catering is only added to the running total once the guest picks it
  const cateringUsd =
    FUNNEL_CATERING_OPTIONS.find((c) => c.id === cateringId)
      ?.estimatedValueUsd ?? 0;

  const chosen = [
    guide.picked("size") &&
      FUNNEL_SIZE_OPTIONS.find((o) => o.id === sizeId)?.label,
    guide.picked("duration") &&
      DURATION_OPTIONS.find((o) => o.id === durationId)?.label,
    guide.picked("location") &&
      FUNNEL_LOCATION_OPTIONS.find((o) => o.id === locationId)?.label,
    guide.picked("catering") &&
      FUNNEL_CATERING_OPTIONS.find((o) => o.id === cateringId)?.label,
  ].filter((label): label is string => Boolean(label));

  function handlePrefillSample() {
    setFullName("Maya Callahan");
    setEmail("maya.callahan@brightleaf.example");
    setPhone("(214) 555-0194");
    setCompany("Brightleaf Design Studio");
    setPreferredDate(upcomingDateLabel);
    setNotes(
      "Need 4K wireless screen + oat cortados ready before our 9:30 AM client review.",
    );
    setError("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fullName.trim()) {
      setError("Please enter your name or click “Prefill sample member”.");
      focusFirstInvalid(event.currentTarget);
      return;
    }
    if (!email.trim().includes("@")) {
      setError("Please enter a valid email address.");
      focusFirstInvalid(event.currentTarget);
      return;
    }
    if (phone.trim().length < 7) {
      setError("Please enter a phone number for the demo SMS preview.");
      focusFirstInvalid(event.currentTarget);
      return;
    }
    setError("");

    const finalSubmission: CafeFunnelSubmission = {
      spaceId,
      sizeId,
      locationId,
      cateringId,
      preferredDate: preferredDate.trim() || "Flexible",
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim() || undefined,
      notes: notes.trim() || undefined,
    };

    const scored = scoreCafeLead(finalSubmission);
    const locationObj =
      BOOKING_LOCATIONS.find((l) => l.id === finalSubmission.locationId) ??
      BOOKING_LOCATIONS[0];
    const sizeObj = FUNNEL_SIZE_OPTIONS.find(
      (s) => s.id === finalSubmission.sizeId,
    );
    const cateringObj = FUNNEL_CATERING_OPTIONS.find(
      (c) => c.id === finalSubmission.cateringId,
    );
    const leadId = `hd-live-${Date.now().toString().slice(-4)}`;
    const defaultSlot = "9:30 AM";

    if (isHoneypotTripped(honeypot)) {
      clearFunnelDraft(DRAFT_KEY);
      setSubmittedState({
        leadId,
        submission: finalSubmission,
        scored,
        checkInSlot: defaultSlot,
        slotConfirmed: false,
      });
      return;
    }

    const newLead: CrmLead = {
      id: leadId,
      name: finalSubmission.fullName,
      company: finalSubmission.company || "Independent Guest",
      email: finalSubmission.email,
      phone: finalSubmission.phone,
      preferredDate: finalSubmission.preferredDate,
      notes: finalSubmission.notes,
      location: locationObj.name,
      spaceLabel: scored.recommendedPass,
      guests: sizeObj?.label ?? "1 guest",
      cateringNote: cateringObj?.label ?? "Order at espresso bar",
      valueUsd: scored.estimatedValueUsd,
      score: scored.score,
      tier: scored.tier,
      stage: scored.tier === "Hot" ? "pass-matched" : "web-walkin",
      source: "Seat & Room Funnel",
      createdAtLabel: "Just now",
      smsSent: true,
    };

    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    setSelectedSlotObj(null);
    setSubmittedState({
      leadId,
      submission: finalSubmission,
      scored,
      checkInSlot: defaultSlot,
      slotConfirmed: false,
    });
    onLeadSubmitted(newLead, finalSubmission, scored, defaultSlot);
  }

  function handleSelectSlot(slot: string | SlotOption) {
    if (!submittedState) return;
    const label = typeof slot === "string" ? slot : slot.label;
    setSelectedSlotObj(typeof slot === "string" ? null : slot);
    setSubmittedState((prev) =>
      prev ? { ...prev, checkInSlot: label, slotConfirmed: true } : prev,
    );
    onSlotHeld(
      submittedState.leadId,
      typeof slot === "string"
        ? label
        : { label: slot.label, start: slot.start, end: slot.end, resource: slot.resource },
    );
  }

  function handleStartOver() {
    clearFunnelDraft(DRAFT_KEY);
    setDraftRestored(false);
    setHoneypot("");
    setSelectedSlotObj(null);
    setSubmittedState(null);
    setStep(1);
    setPreferredDate("");
    setFullName("");
    setEmail("");
    setPhone("");
    setCompany("");
    setNotes("");
    setError("");
    guide.reset();
  }

  if (submittedState) {
    const smsText = buildSmsPreview(
      submittedState.submission,
      submittedState.scored,
    );
    const locObj =
      BOOKING_LOCATIONS.find((l) => l.id === submittedState.submission.locationId) ??
      BOOKING_LOCATIONS[0];

    return (
      <div className="space-y-6">
        {/* Top Instant Estimate Card */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: shouldReduce ? 0 : 0.35 }}
          className="overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_24px_60px_-30px_rgba(36,35,33,0.18)]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Estimate summary */}
            <div className="p-6 sm:p-8 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-terracotta-soft px-3 py-1 text-[12px] font-semibold text-terracotta">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Sent to the CRM
              </div>

              <StepHeading ready={guide.ready} className="mt-4 font-serif text-2xl font-normal tracking-[-0.02em] text-charcoal sm:text-3xl">
                {submittedState.scored.recommendedPass}{" "}
                <span className="text-terracotta">matched</span> for{" "}
                {submittedState.submission.fullName.split(" ")[0]}.
              </StepHeading>

              <p className="mt-2.5 text-sm leading-relaxed text-muted-ink">
                We have your request for {locObj.name}. You can also see it in the
                CRM tab.
              </p>

              {/* Metrics row */}
              <div className="mt-6 grid grid-cols-3 gap-3">
                <div className="rounded-[14px] border border-line bg-stone p-3.5">
                  <p className="text-[12px] text-muted-ink">Est. Booking</p>
                  <p className="mt-1 text-xl font-bold tabular-nums text-terracotta sm:text-2xl">
                    {formatMoney(submittedState.scored.estimatedValueUsd)}
                  </p>
                </div>
                <div className="rounded-[14px] border border-line bg-stone p-3.5">
                  <p className="text-[12px] text-muted-ink">Group</p>
                  <p className="mt-1 text-base font-bold text-charcoal sm:text-lg">
                    {FUNNEL_SIZE_OPTIONS.find(
                      (s) => s.id === submittedState.submission.sizeId,
                    )?.label ?? "1 guest"}
                  </p>
                </div>
                <div className="rounded-[14px] border border-line bg-stone p-3.5">
                  <p className="text-[12px] text-muted-ink">Day</p>
                  <p className="mt-1 text-base font-bold text-charcoal sm:text-lg">
                    {submittedState.submission.preferredDate}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {submittedState.scored.reasons.map((reason) => (
                  <span
                    key={reason}
                    className="rounded-full border border-line bg-stone px-3 py-1 text-xs text-ink"
                  >
                    {reason}
                  </span>
                ))}
              </div>
            </div>

            {/* Check-In Time Picker */}
            <div className="border-t border-line bg-stone p-6 sm:p-8 lg:col-span-5 lg:border-l lg:border-t-0">
              <div className="flex items-center gap-2 text-charcoal">
                <CalendarClock
                  className="h-4 w-4 text-terracotta"
                  aria-hidden="true"
                />
                <h3 className="font-sans text-sm font-bold">
                  Hold a Check-In Time Slot
                </h3>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-ink">
                {locObj.name} · {submittedState.submission.preferredDate}. Tap
                the time you plan to arrive.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {dynamicSlots.length > 0
                  ? dynamicSlots.map((slot) => {
                      const isSelected = submittedState.checkInSlot === slot.label;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          aria-pressed={isSelected}
                          disabled={slot.busy}
                          onClick={() => handleSelectSlot(slot)}
                          className={`rounded-[10px] border px-2.5 py-2.5 text-xs font-semibold transition-colors ${
                            slot.busy
                              ? "cursor-not-allowed border-line/60 bg-stone text-muted-ink line-through opacity-60"
                              : isSelected
                                ? "border-terracotta bg-terracotta text-white shadow-sm"
                                : "border-line bg-white text-charcoal hover:border-terracotta/50 hover:text-terracotta"
                          }`}
                        >
                          {slot.busy ? "Booked" : slot.timeLabel}
                        </button>
                      );
                    })
                  : CHECKIN_SLOTS.map((slot) => {
                      const isSelected = submittedState.checkInSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleSelectSlot(slot)}
                          className={`rounded-[10px] border px-2.5 py-2.5 text-xs font-semibold transition-colors ${
                            isSelected
                              ? "border-terracotta bg-terracotta text-white shadow-sm"
                              : "border-line bg-white text-charcoal hover:border-terracotta/50 hover:text-terracotta"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
              </div>

              {submittedState.slotConfirmed && (
                <p className="mt-3 flex items-center gap-1.5 text-[12px] font-semibold text-terracotta">
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  {submittedState.checkInSlot} check-in held
                </p>
              )}

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onInspectInCrm}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-terracotta px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  See it in the CRM
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleStartOver}
                  className="inline-flex w-full items-center justify-center rounded-[10px] border border-line bg-white px-4 py-2.5 text-xs font-semibold text-charcoal transition-colors hover:border-charcoal"
                >
                  Start another qualifier
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <NextSteps
          {...CRM_LOOK}
          basePath={CRM_LOOK.basePath}
          name={submittedState.submission.fullName.split(" ")[0]}
          message={smsText}
          recipientEmail={submittedState.submission.email}
          recipientPhone={submittedState.submission.phone}
          calendarInvite={
            selectedSlotObj
              ? {
                  title: `Hearth & Desk — ${submittedState.scored.recommendedPass}`,
                  start: selectedSlotObj.start,
                  end: selectedSlotObj.end,
                  description: `Guest: ${submittedState.submission.fullName}\nLocation: ${locObj.name}\nPreferred day: ${submittedState.submission.preferredDate}`,
                  location: locObj.name,
                  attendeeName: submittedState.submission.fullName,
                  attendeeEmail: submittedState.submission.email,
                }
              : null
          }
          receipt={{
            title: "Hearth & Desk Booking Summary",
            referenceId: submittedState.leadId,
            summaryLines: [
              { label: "Guest", value: submittedState.submission.fullName },
              { label: "Space", value: submittedState.scored.recommendedPass },
              { label: "Location", value: locObj.name },
              { label: "Preferred Day", value: submittedState.submission.preferredDate },
              { label: "Check-In", value: submittedState.checkInSlot },
              { label: "Est. Booking", value: formatMoney(submittedState.scored.estimatedValueUsd) },
            ],
            footer: "Check in at the espresso bar on arrival for your Wi-Fi card.",
          }}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main 4-step card */}
      <div className="lg:col-span-8">
        <div className="overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_20px_54px_-32px_rgba(36,35,33,0.18)]">
          {/* Progress bar */}
          <div className="border-b border-line bg-stone px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 sm:gap-2">
                {STEP_META.map((meta) => {
                  const isActive = step === meta.index;
                  const isComplete = step > meta.index;
                  return (
                    <button
                      key={meta.index}
                      type="button" aria-current={isActive ? "step" : undefined}
                      onClick={() => {
                        if (meta.index <= step) setStep(meta.index);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-terracotta text-white"
                          : isComplete
                            ? "bg-charcoal text-white"
                            : "bg-white text-muted-ink hover:text-charcoal"
                      }`}
                    >
                      <span className="text-[12px]">0{meta.index}</span>
                      <span className="hidden sm:inline">{meta.short}</span>
                    </button>
                  );
                })}
              </div>
              <span className="text-[12px] text-muted-ink">
                Step {step} of 4
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <HoneypotField value={honeypot} onChange={setHoneypot} />
            {draftRestored ? (
              <div className="mb-4 flex items-center justify-between gap-3 rounded-[10px] border border-line bg-stone px-3.5 py-2 text-xs text-muted-ink">
                <span>Draft restored</span>
                <button
                  type="button"
                  onClick={handleStartOver}
                  className="font-semibold text-terracotta underline underline-offset-4 hover:text-terracotta-hover"
                >
                  Start over
                </button>
              </div>
            ) : null}
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={shouldReduce ? false : { opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduce ? undefined : { opacity: 0, x: -10 }}
                transition={{ duration: shouldReduce ? 0 : 0.22 }}
              >
                {step === 1 && (
                  <div>
                    <p className="text-[12px] font-semibold text-terracotta">
                      Step 01 · Choose Your Mode
                    </p>
                    <StepHeading ready={guide.ready} className="mt-2 font-serif text-2xl font-normal tracking-[-0.02em] text-charcoal sm:text-3xl">
                      What kind of{" "}
                      <span className="text-terracotta">workspace</span> do you
                      need?
                    </StepHeading>
                    <div role="group" aria-label="Workspace" className="mt-6 grid gap-3 sm:grid-cols-2">
                      {FUNNEL_SPACE_OPTIONS.map((option) => {
                        const selected = guide.picked("space") && spaceId === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button" aria-pressed={selected}
                            onClick={() => { setSpaceId(option.id); guide.pick("space"); }}
                            className={`flex flex-col items-start rounded-[16px] border p-4 text-left transition-all ${
                              selected
                                ? "border-terracotta bg-terracotta-soft ring-1 ring-terracotta"
                                : "border-line bg-white hover:border-line-strong hover:bg-stone/60"
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <span className="text-sm font-bold text-charcoal">
                                {option.label}
                              </span>
                              {option.badge && (
                                <span
                                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                                    selected
                                      ? "bg-terracotta text-white"
                                      : "bg-stone text-terracotta"
                                  }`}
                                >
                                  {option.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                              {option.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <p className="text-[12px] font-semibold text-terracotta">
                      Step 02 · Capacity &amp; Window
                    </p>
                    <StepHeading ready={guide.ready} className="mt-2 font-serif text-2xl font-normal tracking-[-0.02em] text-charcoal sm:text-3xl">
                      How many <span className="text-terracotta">guests</span>{" "}
                      &amp; for how long?
                    </StepHeading>

                    <div role="group" aria-label="Group size" className="mt-6 grid gap-3 sm:grid-cols-2">
                      {FUNNEL_SIZE_OPTIONS.map((option) => {
                        const selected = guide.picked("size") && sizeId === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button" aria-pressed={selected}
                            onClick={() => { setSizeId(option.id); guide.pick("size"); }}
                            className={`flex flex-col items-start rounded-[16px] border p-4 text-left transition-all ${
                              selected
                                ? "border-terracotta bg-terracotta-soft ring-1 ring-terracotta"
                                : "border-line bg-white hover:border-line-strong hover:bg-stone/60"
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <Users
                                className={`h-4 w-4 ${
                                  selected
                                    ? "text-terracotta"
                                    : "text-muted-ink"
                                }`}
                                aria-hidden="true"
                              />
                              <span className="text-sm font-bold text-charcoal">
                                {option.label}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-muted-ink">
                              {option.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="mb-2 text-[12px] font-semibold text-muted-ink">
                          Duration
                        </p>
                        <div role="group" aria-label="Duration" className="grid grid-cols-2 gap-2">
                          {DURATION_OPTIONS.map((d) => {
                            const selected = guide.picked("duration") && durationId === d.id;
                            return (
                              <button
                                key={d.id}
                                type="button" aria-pressed={selected}
                                onClick={() => { setDurationId(d.id); guide.pick("duration"); }}
                                className={`rounded-[10px] border px-3 py-2 text-xs font-semibold transition-colors ${
                                  selected
                                    ? "border-charcoal bg-charcoal text-white"
                                    : "border-line bg-stone text-charcoal hover:border-line-strong"
                                }`}
                              >
                                {d.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="funnel-preferred-date"
                          className="mb-2 block text-[12px] font-semibold text-muted-ink"
                        >
                          Preferred Day
                        </label>
                        <input
                          id="funnel-preferred-date"
                          type="text"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          placeholder="e.g. Tomorrow or May 14"
                          className="w-full rounded-[10px] border border-line bg-stone px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <p className="text-[12px] font-semibold text-terracotta">
                      Step 03 · Hub &amp; Espresso Bar
                    </p>
                    <StepHeading ready={guide.ready} className="mt-2 font-serif text-2xl font-normal tracking-[-0.02em] text-charcoal sm:text-3xl">
                      Pick a{" "}
                      <span className="text-terracotta">neighborhood</span>{" "}
                      &amp; coffee catering.
                    </StepHeading>

                    <p className="mt-6 text-[12px] font-semibold text-muted-ink">
                      Location
                    </p>
                    <div role="group" aria-label="Location" className="mt-2.5 grid gap-3 sm:grid-cols-2">
                      {FUNNEL_LOCATION_OPTIONS.map((option) => {
                        const selected = guide.picked("location") && locationId === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button" aria-pressed={selected}
                            onClick={() => { setLocationId(option.id); guide.pick("location"); }}
                            className={`flex flex-col items-start rounded-[14px] border p-3.5 text-left transition-all ${
                              selected
                                ? "border-terracotta bg-terracotta-soft ring-1 ring-terracotta"
                                : "border-line bg-white hover:border-line-strong hover:bg-stone/60"
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-charcoal">
                              <MapPin
                                className="h-3.5 w-3.5 shrink-0 text-terracotta"
                                aria-hidden="true"
                              />
                              {option.label}
                            </span>
                            <p className="mt-1.5 text-[12px] leading-relaxed text-muted-ink">
                              {option.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-6 text-[12px] font-semibold text-muted-ink">
                      Coffee &amp; Bakery Catering
                    </p>
                    <div role="group" aria-label="Catering" className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                      {FUNNEL_CATERING_OPTIONS.map((option) => {
                        const selected = guide.picked("catering") && cateringId === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button" aria-pressed={selected}
                            onClick={() => { setCateringId(option.id); guide.pick("catering"); }}
                            className={`flex flex-col items-start rounded-[14px] border p-3.5 text-left transition-all ${
                              selected
                                ? "border-terracotta bg-terracotta-soft ring-1 ring-terracotta"
                                : "border-line bg-white hover:border-line-strong hover:bg-stone/60"
                            }`}
                          >
                            <div className="flex w-full items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-charcoal">
                                <Coffee
                                  className="h-3.5 w-3.5 shrink-0 text-terracotta"
                                  aria-hidden="true"
                                />
                                {option.label}
                              </span>
                              {option.badge && (
                                <span className="text-[12px] font-semibold text-terracotta">
                                  {option.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-1 text-[12px] text-muted-ink">
                              {option.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="text-[12px] font-semibold text-terracotta">
                          Your details
                        </p>
                        <StepHeading ready={guide.ready} className="mt-2 font-serif text-2xl font-normal tracking-[-0.02em] text-charcoal sm:text-3xl">
                          Where should we send your{" "}
                          <span className="text-terracotta">
                            pass &amp; Wi-Fi
                          </span>{" "}
                          code?
                        </StepHeading>
                      </div>

                      <button
                        type="button"
                        onClick={handlePrefillSample}
                        className="inline-flex items-center gap-1.5 rounded-full border border-terracotta/35 bg-terracotta-soft px-3.5 py-1.5 text-[12px] font-semibold text-terracotta transition-colors hover:bg-terracotta hover:text-white"
                      >
                        <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                        Prefill sample member
                      </button>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="funnel-name"
                          className="mb-1.5 block text-[12px] font-semibold text-muted-ink"
                        >
                          Full Name *
                        </label>
                        <input
                          id="funnel-name"
 aria-invalid={Boolean(error) && !fullName.trim()}
 aria-describedby={Boolean(error) && !fullName.trim() ? "funnel-error" : undefined}
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Maya Callahan"
                          className="w-full rounded-[10px] border border-line bg-stone px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="funnel-company"
                          className="mb-1.5 block text-[12px] font-semibold text-muted-ink"
                        >
                          Team / Company
                        </label>
                        <input
                          id="funnel-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Brightleaf Design Studio"
                          className="w-full rounded-[10px] border border-line bg-stone px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="funnel-email"
                          className="mb-1.5 block text-[12px] font-semibold text-muted-ink"
                        >
                          Email *
                        </label>
                        <input
                          id="funnel-email"
 aria-invalid={Boolean(error) && !email.trim().includes("@")}
 aria-describedby={Boolean(error) && !email.trim().includes("@") ? "funnel-error" : undefined}
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@studio.com"
                          className="w-full rounded-[10px] border border-line bg-stone px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="funnel-phone"
                          className="mb-1.5 block text-[12px] font-semibold text-muted-ink"
                        >
                          Mobile for SMS Pass *
                        </label>
                        <input
                          id="funnel-phone"
 aria-invalid={Boolean(error) && phone.trim().length < 7}
 aria-describedby={Boolean(error) && phone.trim().length < 7 ? "funnel-error" : undefined}
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="(214) 555-0194"
                          className="w-full rounded-[10px] border border-line bg-stone px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-terracotta focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor="funnel-notes"
                        className="mb-1.5 block text-[12px] font-semibold text-muted-ink"
                      >
                        AV / Espresso Preferences
                      </label>
                      <textarea
                        id="funnel-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Monitor requests, oat milk cortados, arrival instructions..."
                        className="w-full resize-none rounded-[10px] border border-line bg-stone px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-terracotta focus:bg-white"
                      />
                    </div>

                    {error && (
                      <p id="funnel-error" role="alert" className="mt-3 rounded-[10px] border border-terracotta/30 bg-terracotta-soft px-3.5 py-2 text-xs font-medium text-terracotta">
                        {error}
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <StepPrompt className="mt-5 text-terracotta">{guide.prompt}</StepPrompt>

            {/* Navigation Footer */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((prev) => Math.max(1, prev - 1))}
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-line bg-white px-4 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </button>
              ) : (
                <span className="text-[12px] text-muted-ink">
                  This is a demo
                </span>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (guide.check(STEP_QUESTIONS[step]))
                      setStep((prev) => Math.min(4, prev + 1));
                  }}
                  className="inline-flex items-center gap-2 rounded-[10px] bg-terracotta px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-terracotta px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-terracotta-hover"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  See my estimate
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Live Preview Sidebar */}
      <aside className="lg:col-span-4">
        <div className="cafe-grid-dark sticky top-24 rounded-[24px] border border-white/12 bg-charcoal p-6 text-white shadow-[0_24px_60px_-28px_rgba(36,35,33,0.6)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-semibold text-terracotta-light">
              Your quote so far
            </span>
          </div>

          <h3 className="mt-4 font-serif text-2xl font-normal leading-snug text-white">
            {guide.picked("space")
              ? liveScore.recommendedPass
              : "Choose a workspace to start"}
          </h3>

          <div className="mt-5 flex items-baseline justify-between border-y border-white/12 py-4">
            <span className="text-[12px] text-muted-inverse">
              Estimated Total
            </span>
            <span className="text-3xl font-bold tabular-nums text-white">
              {guide.picked("space", "size")
                ? formatMoney(liveScore.estimatedValueUsd - (guide.picked("catering") ? 0 : cateringUsd))
                : "Not yet"}
            </span>
          </div>

          <ul className="mt-5 space-y-2.5 text-xs text-stone/85">
            {chosen.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta-light"
                  aria-hidden="true"
                />
                <span>{r}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}

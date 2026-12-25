"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import {
  addTask,
  companyKey,
  day,
  say,
  setRecord,
} from "@/components/crm/store";
import {
  formatMoney,
  type CrmConfig,
  type CrmProps,
  type CrmState,
} from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/hearth-data";

const ODDS = [0.1, 0.35, 0.65, 0.85];

/** Seed leads have no thread, so every one starts with the confirmation text */
function messagesFor(lead: CrmLead): NonNullable<CrmLead["messages"]> {
  return (
    lead.messages ?? [
      {
        id: `${lead.id}-hello`,
        role: "auto",
        text: `Hi ${lead.name.split(" ")[0]}, we have your request for ${lead.spaceLabel} (${lead.guests}).${lead.slot ? ` You are down for ${lead.slot}.` : ""} Reply here if anything changes.`,
        time: lead.createdAtLabel,
      },
    ]
  );
}

function formatEventWindow(start: string, end?: string): string {
  const s = new Date(start);
  if (Number.isNaN(s.getTime())) return start;
  const datePart = s.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  const timeFmt = (d: Date) =>
    d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const e = end ? new Date(end) : null;
  if (e && !Number.isNaN(e.getTime())) {
    return `${datePart} · ${timeFmt(s)} – ${timeFmt(e)}`;
  }
  return `${datePart} · ${timeFmt(s)}`;
}

function buildPrepSheet(state: CrmState): string {
  const today = day(0);
  const upcomingEvents = state.events
    .filter((e) => e.status !== "cancelled" && e.start.slice(0, 10) >= today)
    .sort((a, b) => a.start.localeCompare(b.start));

  const barRe =
    /coffee|carafe|pastry|tartine|barista|latte|matcha|food|espresso|tea|bakery|tray/i;
  const avRe = /av|screen|display|monitor|tv|whiteboard/i;
  const dietRe = /gluten|vegan|vegetarian|dairy|nut|allerg|oat|decaf|diet/i;

  const dealById = new Map(state.deals.map((d) => [d.id, d]));
  let barCount = 0;
  let avCount = 0;
  let dietCount = 0;

  const eventLines = upcomingEvents.length
    ? upcomingEvents.map((e, i) => {
        const deal = e.dealId ? dealById.get(e.dealId) : undefined;
        const notes = e.notes ?? "";
        const food = deal?.values.food ? String(deal.values.food) : "";
        const diet = deal?.values.diet ? String(deal.values.diet) : "";
        const needsScreen =
          Boolean(deal?.values.screen) || avRe.test(notes);
        const hasBar = Boolean(food) || barRe.test(notes);
        const hasDiet = Boolean(diet) || dietRe.test(notes) || dietRe.test(food);

        if (hasBar) barCount += 1;
        if (needsScreen) avCount += 1;
        if (hasDiet) dietCount += 1;

        const location = deal?.values.location
          ? String(deal.values.location)
          : undefined;
        const group = deal?.values.group ? `${deal.values.group} guests` : undefined;
        const statusLabel = e.status === "tentative" ? "Tentative" : "Confirmed";

        const details = [
          `   Space: ${e.resource ?? "TBD"}${location ? ` (${location})` : ""}${group ? ` · ${group}` : ""} · [${statusLabel}]`,
          `   Coffee & Food Trays: ${food || (hasBar ? "See event notes" : "None requested")}`,
          `   Dietary Needs: ${diet || (hasDiet ? "Check notes / confirm with guest" : "None noted")}`,
          `   AV / Screen: ${needsScreen ? "REQUIRED — test display & HDMI/cast" : "Not required"}`,
          notes ? `   Notes: ${notes}` : "",
        ].filter(Boolean);

        return `${i + 1}. ${formatEventWindow(e.start, e.end)}\n   ${e.title}\n${details.join("\n")}`;
      })
    : ["No upcoming space bookings scheduled."];

  const eventDealIds = new Set(
    upcomingEvents.map((e) => e.dealId).filter((id): id is string => Boolean(id)),
  );
  const unscheduledPrepLeads = state.deals.filter(
    (d) =>
      !eventDealIds.has(d.id) &&
      (Boolean(d.values.food) ||
        Boolean(d.values.diet) ||
        Boolean(d.values.screen)),
  );

  const bookingRecords = state.records
    .filter(
      (r) =>
        r.object === "bookings" &&
        String(r.values.status ?? "") !== "Done" &&
        String(r.values.date ?? "") >= today,
    )
    .sort((a, b) =>
      String(a.values.date ?? "").localeCompare(String(b.values.date ?? "")),
    );

  const sections = [
    "HEARTH & DESK — DAILY BAR & CATERING PREP SHEET",
    `Generated: ${new Date().toLocaleString("en-US")}`,
    `Summary: ${upcomingEvents.length} upcoming bookings · ${barCount} bar/catering · ${avCount} AV/screen · ${dietCount} dietary flags`,
    "",
    "--- UPCOMING SPACE BOOKINGS (CHRONOLOGICAL) ---",
    ...eventLines,
  ];

  if (bookingRecords.length > 0) {
    sections.push(
      "",
      "--- BOOKING RECORDS LOG ---",
      ...bookingRecords.map((r) => {
        const people = r.values.people ? `${r.values.people} guests` : "TBD guests";
        return `• ${String(r.values.date ?? "TBD")} — ${String(r.values.name ?? r.id)} (${String(r.values.space ?? "TBD")}, ${people}) [${String(r.values.status ?? "Held")}]`;
      }),
    );
  }

  if (unscheduledPrepLeads.length > 0) {
    sections.push(
      "",
      "--- OPEN LEADS WITH CATERING / DIETARY / AV REQUESTS (UNSCHEDULED) ---",
      ...unscheduledPrepLeads.map((d) => {
        const parts = [
          d.values.food ? `Food: ${String(d.values.food)}` : "",
          d.values.diet ? `Diet: ${String(d.values.diet)}` : "",
          d.values.screen ? "AV/Screen: Required" : "",
        ].filter(Boolean);
        return `• ${d.name} (${d.title}) — ${parts.join(" · ")}`;
      }),
    );
  }

  return sections.join("\n");
}

const CONFIG: CrmConfig<CrmLead> = {
  basePath: "/cafe-demo",
  brand: "Hearth & Desk",
  greetingName: "Rosa",
  person: "guest",
  people: "guests",
  valueLabel: "Booking value",
  monthly: [
    14200, 15800, 17100, 18900, 18200, 19700, 21400, 22800, 21900, 24600, 26100,
    17300,
  ],
  monthlyTarget: 20000,
  stages: [
    ...CRM_STAGES.map((s, i) => ({
      id: s.id,
      label: s.label,
      odds: ODDS[i],
      kind: "open" as const,
    })),
    {
      id: "active-member",
      label: "Active Member",
      odds: 1,
      kind: "won" as const,
    },
    { id: "churned", label: "Churned", odds: 0, kind: "lost" as const },
  ],
  theme: {
    bg: "#efeeec",
    card: "#ffffff",
    ink: "#222120",
    muted: "#64615d",
    line: "#e1ded8",
    a: ["#b8331c", "#ffffff"],
    b: ["#e9a998", "#222120"],
    dark: ["#303030", "#ffffff"],
    hi: ["#fbe6e1", "#222120"],
    chart: "#b8331c",
    radius: 2,
    pill: 2,
    headingFont: "var(--font-serif)",
  },
  steps: [
    {
      title: "The form is finished",
      detail: "The guest picks a space, a group size and any food.",
    },
    {
      title: "A space is matched",
      detail: "Group size and timing point to a seat, booth or room.",
    },
    {
      title: "A contact and a deal are created",
      detail: "The space, food notes and value stay on one card.",
    },
    {
      title: "The bar gets a note",
      detail: "Drinks and trays are listed with the start time.",
    },
    {
      title: "A text goes out",
      detail: "It confirms the hold and shares the check-in details.",
    },
  ],
  asks: [
    {
      text: "What is the Wi-Fi code?",
      reply: (d) =>
        "The code is on your check-in card at the bar. We will hand it to you when you arrive.",
    },
    {
      text: "Can we add coffee for eight?",
      reply: (d) =>
        `Yes. We will add coffee for eight to ${d.title} and bring it over before you start.`,
    },
    {
      text: "Can I switch to a monthly plan?",
      reply: (d) =>
        "Yes. We can move you over from the next billing date. Would you like the details?",
    },
  ],
  fields: [
    {
      id: "location",
      label: "Location",
      type: "choice",
      options: ["Bishop Arts", "Deep Ellum", "Uptown"],
    },
    { id: "group", label: "People", type: "number" },
    { id: "food", label: "Food and drink", type: "text" },
    { id: "preferred", label: "Preferred date", type: "text" },
    { id: "date", label: "Event date", type: "date" },
    { id: "diet", label: "Dietary needs", type: "text" },
    { id: "screen", label: "Needs a screen", type: "yesno" },
    { id: "notes", label: "Notes from the form", type: "text" },
  ],
  objects: [
    {
      id: "bookings",
      label: "Space bookings",
      single: "Space booking",
      fields: [
        { id: "name", label: "Booking", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Held", "Deposit paid", "Confirmed", "Done"],
        },
        {
          id: "space",
          label: "Space",
          type: "choice",
          options: [
            "Boardroom",
            "Foundry Suite",
            "Workshop Wing",
            "Podcast booth",
          ],
        },
        { id: "date", label: "Date", type: "date" },
        { id: "people", label: "People", type: "number" },
        { id: "total", label: "Total", type: "money" },
      ],
    },
    {
      id: "passes",
      label: "Desk passes",
      single: "Desk pass",
      fields: [
        { id: "name", label: "Pass", type: "text" },
        {
          id: "status",
          label: "Status",
          type: "choice",
          options: ["Trial", "Active", "Paused", "Ended"],
        },
        { id: "price", label: "Monthly price", type: "money" },
        { id: "days", label: "Days left", type: "number" },
        { id: "renews", label: "Renews on", type: "date" },
      ],
    },
  ],
  records: () => [
    {
      object: "bookings",
      person: "Rachel Alvarez",
      values: {
        name: "Design team offsite",
        status: "Deposit paid",
        space: "Boardroom",
        date: day(8),
        people: 12,
        total: 1180,
      },
    },
    {
      object: "bookings",
      person: "Jordan Pike",
      values: {
        name: "Investor pitch",
        status: "Confirmed",
        space: "Foundry Suite",
        date: day(3),
        people: 6,
        total: 1120,
      },
    },
    {
      object: "bookings",
      person: "Camille Laurent",
      values: {
        name: "Saturday flower workshop",
        status: "Held",
        space: "Workshop Wing",
        date: day(17),
        people: 18,
        total: 1850,
      },
    },
    {
      object: "passes",
      person: "Devon Brooks",
      values: {
        name: "Booth and desk plan",
        status: "Active",
        price: 680,
        days: 14,
        renews: day(14),
      },
    },
    {
      object: "passes",
      person: "Mina Takahashi",
      values: {
        name: "Dedicated desk",
        status: "Active",
        price: 99,
        days: 22,
        renews: day(22),
      },
    },
    {
      object: "passes",
      person: "Tariq Al-Mansoor",
      values: {
        name: "Team day passes",
        status: "Trial",
        price: 320,
        days: 2,
        renews: day(2),
      },
    },
  ],
  companies: {
    fields: [
      { id: "team", label: "Team size", type: "number" },
      {
        id: "billing",
        label: "Billing",
        type: "choice",
        options: ["Card", "Monthly invoice"],
      },
      {
        id: "invoiceTotal",
        label: "Corporate Invoice Total",
        type: "formula",
        computed: true,
        formula: (row, state) => {
          const cur = state.settings?.currency ?? "USD";
          if (row.billing !== "Monthly invoice") return formatMoney(0, cur);
          const key = companyKey(row.name);
          const matchingDeals = state.deals.filter(
            (d) => companyKey(d.company) === key,
          );
          const dealIds = new Set(matchingDeals.map((d) => d.id));
          const bookingsSum = matchingDeals.reduce(
            (sum, d) => sum + Number(d.value ?? 0),
            0,
          );
          const passesSum = state.records
            .filter(
              (r) =>
                r.object === "passes" &&
                r.values.status === "Active" &&
                r.dealId &&
                dealIds.has(r.dealId),
            )
            .reduce((sum, r) => sum + Number(r.values.price ?? 0), 0);
          return formatMoney(bookingsSum + passesSum, cur);
        },
      },
    ],
    records: () => [
      {
        name: "Northstar Design Co.",
        values: {
          status: "Active",
          industry: "Design",
          team: 12,
          billing: "Monthly invoice",
        },
      },
      {
        name: "Signal Audio Podcast",
        values: {
          status: "Active",
          industry: "Media",
          team: 4,
          billing: "Card",
        },
      },
      {
        name: "Maison Flora Studio",
        values: {
          status: "Prospect",
          industry: "Florist",
          team: 6,
          billing: "Card",
        },
      },
      {
        name: "Red River Ventures",
        values: {
          status: "Prospect",
          industry: "Investment",
          team: 18,
          billing: "Monthly invoice",
        },
      },
    ],
  },
  rules: [
    {
      when: { type: "created" },
      if: { field: "group", op: "more", value: "8" },
      steps: [{ type: "task", title: "Send {name} a food quote", days: 0 }],
    },
    {
      when: { type: "stage", stage: "room-booked" },
      steps: [{ type: "task", title: "Set up the room for {name}", days: 1 }],
    },
    {
      when: { type: "stage", stage: "monthly-member" },
      steps: [
        {
          type: "message",
          text: "Welcome, {name}. Your member pass is on. The first coffee is on us.",
        },
        { type: "wait", amount: 2, unit: "days" },
        {
          type: "check",
          filter: { field: "stage", op: "is", value: "monthly-member" },
        },
        {
          type: "task",
          title: "Check how the first week went for {name}",
          days: 0,
        },
      ],
    },
    {
      when: {
        type: "objectUpdated",
        object: "passes",
        field: "days",
        value: "2",
      },
      steps: [
        {
          type: "message",
          channel: "sms",
          text: "Hi {name}, your Hearth & Desk pass has 2 days left. Reply RENEW to top up credits or ask about upgrading to our $99/mo Membership.",
        },
        {
          type: "task",
          title: "Send pass renewal offer to {name}",
          days: 0,
        },
      ],
    },
  ],
  calendarResource: {
    label: "Space",
    objectId: "bookings",
    field: "space",
    options: ["Boardroom", "Foundry Suite", "Workshop Wing", "Podcast booth"],
  },
  events: [
    {
      title: "Investor pitch — Red River Ventures",
      start: `${day(1)}T10:00`,
      end: `${day(1)}T12:00`,
      dealId: "hd-106",
      resource: "Foundry Suite",
      status: "confirmed",
      notes: "6 guests · Coffee carafe + pastry & tartine spread · AV screen on.",
    },
    {
      title: "Quarterly Product Sprint — Vektor Labs",
      start: `${day(2)}T09:00`,
      end: `${day(2)}T16:00`,
      dealId: "hd-104",
      resource: "Boardroom",
      status: "tentative",
      notes: "8 guests · Batch brew & matcha carafe · Dual 65\" AV screens.",
    },
    {
      title: "Design team offsite — Northstar Design Co.",
      start: `${day(3)}T09:30`,
      end: `${day(3)}T15:30`,
      dealId: "hd-101",
      resource: "Boardroom",
      status: "confirmed",
      notes: "12 guests · Carafe + pastry & tartine spread · Whiteboard & AV ready.",
    },
    {
      title: "Signal Audio — Podcast recording session",
      start: `${day(4)}T13:00`,
      end: `${day(4)}T15:00`,
      dealId: "hd-102",
      resource: "Podcast booth",
      status: "confirmed",
      notes: "2 members · Espresso bar tab included · Ethernet backup check.",
    },
    {
      title: "Saturday flower workshop — Maison Flora Studio",
      start: `${day(5)}T10:00`,
      end: `${day(5)}T14:00`,
      dealId: "hd-103",
      resource: "Workshop Wing",
      status: "confirmed",
      notes: "18 guests · Dedicated barista & latte tab · Tables cleared for stems.",
    },
  ],
  templates: [
    {
      name: "Wi-Fi & Check-In",
      channel: "sms",
      body: "Hi {name}, welcome to Hearth & Desk! Check in at the coffee bar when you arrive for your Wi-Fi card and complimentary first drink credit for {title}.",
    },
    {
      name: "Catering Quote",
      channel: "email",
      body: "Hi {name}, here is your coffee and bakery quote for {title} ({value}). Batch brew carafes start at $65 and pastry/tartine spreads are $180 — reply to lock in headcount.",
    },
    {
      name: "Pass Renewal",
      channel: "sms",
      body: "Hi {name}, you're running low on Hearth & Desk pass days. Reply RENEW to extend your desk credits seamlessly before your next visit.",
    },
    {
      name: "Monthly Upgrade",
      channel: "email",
      body: "Hi {name}, ready for a home base? Our $99/mo Membership covers 40 shared desk hours, 4 private booth hours, and 10% off the bar across all three Dallas locations.",
    },
  ],
  savedViews: [
    {
      scope: "deals",
      name: "Bishop Arts",
      mode: "board",
      filters: [{ field: "location", op: "is", value: "Bishop Arts" }],
      sort: null,
      hidden: [],
    },
    {
      scope: "deals",
      name: "Deep Ellum",
      mode: "board",
      filters: [{ field: "location", op: "is", value: "Deep Ellum" }],
      sort: null,
      hidden: [],
    },
    {
      scope: "deals",
      name: "Uptown",
      mode: "board",
      filters: [{ field: "location", op: "is", value: "Uptown" }],
      sort: null,
      hidden: [],
    },
    {
      scope: "passes",
      name: "Low Pass Credits",
      mode: "table",
      filters: [{ field: "days", op: "less", value: "3" }],
      sort: { field: "days", desc: false },
      hidden: [],
    },
    {
      scope: "companies",
      name: "Monthly Invoice Teams",
      mode: "table",
      filters: [{ field: "billing", op: "is", value: "Monthly invoice" }],
      sort: { field: "team", desc: true },
      hidden: [],
    },
  ],
  recordActions: [
    {
      id: "check-in-pass",
      label: "Check In (-1 Day)",
      objectId: "passes",
      run: (record, state) => {
        const currentDays = Number(record.values.days ?? 0);
        const nextDays = Math.max(0, currentDays - 1);
        const passName = String(record.values.name ?? "Desk pass");
        let next = setRecord(
          state,
          record.id,
          (r) => ({ ...r, values: { ...r.values, days: nextDays } }),
          { rules: false },
        );
        if (nextDays <= 2) {
          const linkedDeal = record.dealId
            ? next.deals.find((d) => d.id === record.dealId)
            : undefined;
          const label = linkedDeal?.name ?? passName;
          next = addTask(next, {
            title: `Renew ${passName} for ${label} (${nextDays} day${nextDays === 1 ? "" : "s"} left)`,
            due: day(0),
            dealId: linkedDeal?.id,
          });
          if (linkedDeal) {
            const first = linkedDeal.name.split(" ")[0] || linkedDeal.name;
            next = say(
              next,
              linkedDeal.id,
              "auto",
              `Hi ${first}, thanks for checking in! You have ${nextDays} day${nextDays === 1 ? "" : "s"} left on your ${passName}. Reply RENEW to top up or upgrade to our $99/mo Membership.`,
              { channel: "sms" },
            );
          }
        }
        return next;
      },
    },
  ],
  overviewExtras: [
    {
      id: "bar-catering-prep",
      label: "Bar & Catering Prep Summary",
      tone: "warning",
      value: (state) => {
        const today = day(0);
        const upcomingEvents = state.events.filter(
          (e) => e.status !== "cancelled" && e.start.slice(0, 10) >= today,
        );
        const foodCount = upcomingEvents.filter((e) =>
          /coffee|carafe|pastry|tartine|barista|latte|matcha|food|espresso/i.test(
            e.notes ?? "",
          ),
        ).length;
        const screenCount = upcomingEvents.filter((e) =>
          /av|screen|display|monitor|tv|whiteboard/i.test(e.notes ?? ""),
        ).length;
        return `${upcomingEvents.length} bookings · ${foodCount} bar · ${screenCount} AV`;
      },
      detail: (state) => {
        const dealFood = state.deals.filter(
          (d) =>
            Boolean(d.values.food) ||
            Boolean(d.values.screen),
        ).length;
        return `${dealFood} leads with catering or AV screen requests`;
      },
      action: {
        label: "Print Prep Sheet",
        run: (state) => ({
          title: "Daily Bar & Catering Prep Sheet",
          content: buildPrepSheet(state),
        }),
      },
    },
    {
      id: "corporate-invoice-total",
      label: "Corporate Invoice Total",
      tone: "positive",
      value: (state) => {
        const cur = state.settings?.currency ?? "USD";
        const invoiceCompanies = new Set(
          state.records
            .filter(
              (r) =>
                r.object === "companies" &&
                r.values.billing === "Monthly invoice",
            )
            .map((r) => companyKey(r.values.name)),
        );
        const dealsSum = state.deals
          .filter((d) => invoiceCompanies.has(companyKey(d.company)))
          .reduce((sum, d) => sum + Number(d.value ?? 0), 0);
        const passesSum = state.records
          .filter((r) => r.object === "passes" && r.values.status === "Active")
          .reduce((sum, r) => sum + Number(r.values.price ?? 0), 0);
        return formatMoney(dealsSum + passesSum, cur);
      },
      detail: (state) => {
        const teamCount = state.records.filter(
          (r) =>
            r.object === "companies" && r.values.billing === "Monthly invoice",
        ).length;
        const activePasses = state.records.filter(
          (r) => r.object === "passes" && r.values.status === "Active",
        ).length;
        return `${teamCount} monthly invoice teams + ${activePasses} active passes`;
      },
    },
  ],
  toDeal: (lead) => ({
    id: lead.id,
    name: lead.name,
    // Freelancers write their job here, which is not a company
    company: /^independent/i.test(lead.company ?? "")
      ? undefined
      : lead.company,
    email: lead.email,
    phone: lead.phone,
    title: lead.spaceLabel,
    value: lead.valueUsd,
    score: lead.score,
    stage: lead.stage,
    owner: lead.location.split(" — ")[0],
    source: lead.source,
    age: lead.createdAtLabel,
    slot: lead.slot,
    live: lead.live,
    ...((lead as CrmLead & { tags?: string[] }).tags?.length
      ? { tags: [...(lead as CrmLead & { tags?: string[] }).tags!] }
      : {}),
    values: {
      location: lead.location.split(" — ")[0],
      group: Number.parseInt(lead.guests, 10) || undefined,
      food: lead.cateringNote,
      preferred: lead.preferredDate,
      notes: lead.notes,
    },
    messages: messagesFor(lead).map((m) => ({ ...m })),
  }),
  onFunnelLead: (lead, deal) => {
    const ext = lead as CrmLead & {
      bookedSlotStart?: string;
      bookedSlotEnd?: string;
      bookedResource?: string;
    };
    const rawSpace = `${lead.spaceLabel} ${ext.bookedResource ?? ""}`.toLowerCase();
    const matchedSpace = rawSpace.includes("podcast") || rawSpace.includes("booth")
      ? "Podcast booth"
      : rawSpace.includes("workshop") || rawSpace.includes("offsite")
        ? "Workshop Wing"
        : rawSpace.includes("foundry")
          ? "Foundry Suite"
          : "Boardroom";
    const slotStart = ext.bookedSlotStart || `${day(1)}T09:30:00.000Z`;
    const slotEnd = ext.bookedSlotEnd || `${day(1)}T11:30:00.000Z`;
    const bookedDate = slotStart.slice(0, 10);
    const hasSlot = Boolean(lead.slot || ext.bookedSlotStart);
    const loc = lead.location.split(" — ")[0];
    return {
      values: {
        ...(deal.values ?? {}),
        location: loc,
        group: Number.parseInt(lead.guests, 10) || undefined,
        food: lead.cateringNote,
        preferred: lead.preferredDate,
        date: bookedDate,
        notes: lead.notes,
      },
      ...(hasSlot
        ? {
            event: {
              id: `evt-${lead.id}`,
              title: `${lead.name} — ${lead.spaceLabel}`,
              start: slotStart,
              end: slotEnd,
              dealId: lead.id,
              resource: matchedSpace,
              status: "tentative" as const,
              notes: [lead.guests, lead.cateringNote, lead.notes]
                .filter(Boolean)
                .join(" · "),
            },
          }
        : {}),
      records: [
        {
          id: `bkg-${lead.id}`,
          object: "bookings",
          values: {
            name: lead.spaceLabel,
            status: "Held",
            space: matchedSpace,
            date: bookedDate,
            people: Number.parseInt(lead.guests, 10) || 1,
            total: lead.valueUsd,
          },
        },
      ],
    };
  },
  sample: (n, id) => ({
    ...CRM_SIMULATED_LEADS[n % CRM_SIMULATED_LEADS.length],
    id,
    stage: "web-walkin",
    createdAtLabel: "Just now",
    live: true,
  }),
};

export function CrmDashboard(props: CrmProps<CrmLead>) {
  return <CrmShell config={CONFIG} {...props} />;
}

/** Shared with the form, so both sides show the same steps and colours */
export const CRM_LOOK = {
  steps: CONFIG.steps,
  theme: CONFIG.theme,
  storageKey: "crm:Hearth & Desk",
  basePath: CONFIG.basePath,
};

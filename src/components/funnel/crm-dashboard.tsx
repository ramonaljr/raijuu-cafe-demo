"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import { day } from "@/components/crm/store";
import type { CrmConfig, CrmProps } from "@/components/crm/types";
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

const CONFIG: CrmConfig<CrmLead> = {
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
  stages: CRM_STAGES.map((s, i) => ({
    id: s.id,
    label: s.label,
    odds: ODDS[i],
  })),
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
    values: {
      location: lead.location.split(" — ")[0],
      group: Number.parseInt(lead.guests, 10) || undefined,
      food: lead.cateringNote,
      preferred: lead.preferredDate,
      notes: lead.notes,
    },
    messages: messagesFor(lead).map((m) => ({ ...m })),
  }),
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
export const CRM_LOOK = { steps: CONFIG.steps, theme: CONFIG.theme };

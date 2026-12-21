"use client";

import { CrmShell } from "@/components/crm/crm-shell";
import type { CrmConfig, CrmProps, MessageRole } from "@/components/crm/types";
import {
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
  type CrmStageId,
} from "@/lib/hearth-data";

const newId = (id: string) =>
  `${id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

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
  toDeal: (lead) => ({
    id: lead.id,
    name: lead.name,
    company: lead.company,
    title: lead.spaceLabel,
    value: lead.valueUsd,
    score: lead.score,
    stage: lead.stage,
    owner: lead.location.split(" — ")[0],
    source: lead.source,
    age: lead.createdAtLabel,
    slot: lead.slot,
    live: lead.live,
    fields: [
      { label: "Location", value: lead.location.replace(" — ", ", ") },
      { label: "Group", value: lead.guests },
      { label: "Food and drink", value: lead.cateringNote },
    ],
    messages: messagesFor(lead).map((m) => ({ ...m })),
  }),
  move: (lead, stage) => ({ ...lead, stage: stage as CrmStageId }),
  addMessage: (lead, role: MessageRole, text) => ({
    ...lead,
    messages: [
      ...messagesFor(lead),
      { id: newId(lead.id), role, text, time: "Just now" },
    ],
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

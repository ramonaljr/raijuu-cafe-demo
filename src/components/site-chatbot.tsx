"use client";

import { usePathname } from "next/navigation";
import {
  DemoChatbot,
  type DemoChatbotConfig,
} from "@/components/crm/chatbot";

const config: DemoChatbotConfig = {
  brand: "Hearth & Desk",
  basePath: "/cafe-demo",
  assistantName: "Rowan",
  roleLabel: "Host AI",
  launcherLabel: "Ask Rowan",
  headline: "Find your seat, your booth, your room.",
  greeting:
    "I'm Rowan, your host at Hearth & Desk. Ask about passes, memberships, meeting rooms, or which Dallas location has open seats.",
  placeholder: "Ask about seats, rooms, or hours…",
  accent: "#b8331c",
  launcherBg: "#303030",
  funnelCta: { label: "Reserve a seat or room", href: "/funnel" },
  suggestions: [
    {
      prompt: "What do passes cost?",
      reply:
        "Shared Table Seat is $9/hour, a Full Day Pass is $32/day (barista drink included), a Solo Soundproof Booth is $18/hour, and Private Meeting Rooms run $35–$75/hour. Monthly Membership is $99/month.",
      followUps: ["Tell me about memberships", "Meeting rooms"],
    },
    {
      prompt: "Book a meeting room",
      reply:
        "Our glass-walled boardrooms seat 4 to 12, with 4K wireless casting, full-wall whiteboards and optional batch-brew coffee service. The 12-person boardroom suite is at Uptown. Reserve in a minute online.",
      followUps: ["What do passes cost?", "Where are you located?"],
      action: { label: "Reserve a room", href: "/funnel" },
    },
    {
      prompt: "Which location has seats open?",
      reply:
        "Right now Uptown has the most room (18 open seats, 3 booths, 2 meeting rooms), then Deep Ellum (16 seats) and Bishop Arts (14 seats, with the sunlit patio). Tell me your neighborhood and I'll point you to the best fit.",
      followUps: ["Opening hours", "Book a meeting room"],
      action: { label: "Reserve a seat", href: "/funnel" },
    },
  ],
  intents: [
    {
      id: "pricing",
      keywords: [
        "price", "prices", "pricing", "cost", "how much", "rate", "rates", "fee",
        "pay", "per hour", "hourly", "day pass", "plans", "budget", "cheap",
      ],
      reply:
        "Shared Table Seat $9/hr, Full Day Pass $32/day (includes a barista drink, 90 min of call booth time, printing & lockers), Solo Booth $18/hr, Meeting Rooms $35–$75/hr, and a $99/month Membership that works at all three locations.",
      followUps: ["Tell me about memberships", "Meeting rooms"],
    },
    {
      id: "spaces",
      keywords: [
        "space", "spaces", "desk", "seat", "seats", "table", "booth", "soundproof",
        "quiet", "library", "zone", "wifi", "wi-fi", "outlet", "power", "internet",
        "coffee", "espresso", "latte", "barista", "drink",
      ],
      reply:
        "Pick from sunlit oak shared tables, a quiet library corner, soundproof solo booths (STC-38 isolation, 27\" USB-C display, key light), or private meeting rooms. Every seat has power outlets and 1 Gbps symmetrical Wi-Fi, and the espresso bar is a few steps away.",
      followUps: ["What do passes cost?", "Which location has seats open?"],
      action: { label: "Reserve a seat", href: "/funnel" },
    },
    {
      id: "booking",
      keywords: [
        "book", "booking", "reserve", "reservation", "available", "availability",
        "open seat", "walk in", "walk-in", "schedule", "tomorrow", "today", "tour",
      ],
      reply:
        "Reserve a desk, booth or meeting suite online in about a minute, or just walk in and check the live open-seat board. You'll check in at the coffee bar, grab your Wi-Fi card and settle in.",
      followUps: ["Which location has seats open?", "Meeting rooms"],
      action: { label: "Reserve now", href: "/funnel" },
    },
    {
      id: "location-hours",
      keywords: [
        "where", "location", "locations", "address", "hours", "open", "close",
        "closing", "weekend", "saturday", "sunday", "dallas", "deep ellum",
        "bishop arts", "uptown", "parking", "directions",
      ],
      reply:
        "We're at Deep Ellum (2600 Elm St), Bishop Arts (400 N Bishop Ave) and Uptown (2500 McKinney Ave), all in Dallas. Deep Ellum and Bishop Arts: Mon–Fri 7 AM–6 PM, Sat–Sun 8 AM–4 PM. Uptown closes an hour earlier: Mon–Fri 7 AM–5 PM, Sat–Sun 8 AM–3 PM.",
      followUps: ["Which location has seats open?", "Talk to a person"],
    },
    {
      id: "memberships-rooms",
      keywords: [
        "member", "membership", "monthly", "subscription", "meeting", "meeting room",
        "boardroom", "conference", "team", "workshop", "whiteboard", "guests",
        "unused", "dedicated desk", "all locations",
      ],
      reply:
        "The $99/month Membership works across Deep Ellum, Bishop Arts and Uptown, with unused shared-table hours resetting each billing month and discounted drop-in rates for booths. Meeting rooms host 4 to 12 people with 4K casting and glass whiteboards, billed at $35–$75/hr.",
      followUps: ["What do passes cost?", "Book a meeting room"],
      action: { label: "Reserve a room", href: "/funnel" },
    },
    {
      id: "human-contact",
      keywords: [
        "human", "person", "phone", "call", "contact", "email", "agent", "speak",
        "talk", "someone", "manager", "help", "event", "private event",
      ],
      reply:
        "Happy to connect you with the team: call (214) 555-0142 or email hello@hearthdesk-demo.example during opening hours. Each location also has its own line at the coffee bar.",
      followUps: ["Opening hours", "Which location has seats open?"],
    },
  ],
  fallbackReply:
    "I can help with passes and pricing, memberships, meeting rooms, seat availability across our three Dallas locations, or opening hours. Or call us at (214) 555-0142.",
};

export function SiteChatbot() {
  const pathname = usePathname();
  return <DemoChatbot config={config} pathname={pathname} />;
}

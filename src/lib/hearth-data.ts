export const BASE_PATH = "/cafe-demo";

export const BRAND = {
  name: "Hearth & Desk",
  wordmark: "HEARTH & DESK",
  subtitle: "COFFEE & WORKSPACE",
  tagline: "Specialty Coffee Bar & Quiet Coworking across Dallas & Austin",
  description:
    "Single-origin espresso, warm oak desks, acoustic call booths, and bookable meeting suites designed for unhurried deep work, pay by the hour, the day, or the month.",
  city: "Dallas & Austin",
  phone: "(214) 555-0142",
  phoneHref: "tel:+12145550142",
  email: "hello@hearthdesk-demo.example",
  hours: "Mon–Fri 7 AM–9 PM · Sat–Sun 8 AM–7 PM",
  locationsCount: "3 Neighborhood Locations",
  rating: "4.9",
  reviewCount: "820",
  wifiSpec: "1 Gbps Symmetrical Wi-Fi",
  disclosureShort: "Concept Demo",
} as const;

export const MEDIA = {
  heroCafe: `${BASE_PATH}/media/hero-cafe.jpg`,
  baristaCheckin: `${BASE_PATH}/media/barista-checkin.jpg`,
  meetingRoom: `${BASE_PATH}/media/meeting-room.jpg`,
  coffeeLatte: `${BASE_PATH}/media/coffee-latte.jpg`,
  zoneQuiet: `${BASE_PATH}/media/zone-quiet.jpg`,
  zoneBooth: `${BASE_PATH}/media/zone-booth.jpg`,
  reviewer1: `${BASE_PATH}/media/reviewer-1.jpg`,
  reviewer2: `${BASE_PATH}/media/reviewer-2.jpg`,
} as const;

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/* -------------------------------------------------------------------------- */
/* Workspace Passes & Live Booking Estimator                                  */
/* -------------------------------------------------------------------------- */

export type WorkspacePassId = "shared" | "day-pass" | "booth" | "meeting-room";

export interface WorkspacePass {
  id: WorkspacePassId;
  name: string;
  shortLabel: string;
  billingUnit: "hour" | "day";
  unitLabel: string;
  rateLabel: string;
  baseRateUsd: number;
  maxQuantity: number;
  defaultQuantity: number;
  includesDrink: boolean;
  supportsGuests: boolean;
  tagline: string;
  description: string;
  perks: string[];
  image: string;
}

export const WORKSPACE_PASSES: WorkspacePass[] = [
  {
    id: "shared",
    name: "Shared Table Seat",
    shortLabel: "Shared Seat",
    billingUnit: "hour",
    unitLabel: "hr",
    rateLabel: "$9 / hour",
    baseRateUsd: 9,
    maxQuantity: 8,
    defaultQuantity: 3,
    includesDrink: false,
    supportsGuests: false,
    tagline: "Walk in or reserve a sunlit oak seat",
    description:
      "Wide oak communal tables with recessed AC/USB-C outlets at every chair, warm task lamps, and direct sightline to the espresso bar.",
    perks: ["Power outlet at every seat", "1 Gbps symmetrical Wi-Fi", "Quiet-music zone"],
    image: MEDIA.heroCafe,
  },
  {
    id: "day-pass",
    name: "Full Day Pass",
    shortLabel: "Day Pass",
    billingUnit: "day",
    unitLabel: "day",
    rateLabel: "$32 / day",
    baseRateUsd: 32,
    maxQuantity: 5,
    defaultQuantity: 1,
    includesDrink: true,
    supportsGuests: false,
    tagline: "Open-to-close focus with coffee included",
    description:
      "All-day access to shared tables, the quiet library corner, 90 minutes of phone booth credits, and one complimentary handcrafted barista drink.",
    perks: [
      "1 barista drink included",
      "90 min call booth access",
      "Printing & lockers included",
    ],
    image: MEDIA.zoneQuiet,
  },
  {
    id: "booth",
    name: "Solo Soundproof Booth",
    shortLabel: "Solo Booth",
    billingUnit: "hour",
    unitLabel: "hr",
    rateLabel: "$18 / hour",
    baseRateUsd: 18,
    maxQuantity: 6,
    defaultQuantity: 2,
    includesDrink: false,
    supportsGuests: false,
    tagline: "Acoustic privacy for client calls & podcasts",
    description:
      "Ventilated timber-lined booths with key-light sconces, adjustable monitor arms, studio acoustic felt, and hardwired Ethernet backup.",
    perks: ["STC-38 acoustic isolation", "27\" USB-C display", "Key light for video calls"],
    image: MEDIA.zoneBooth,
  },
  {
    id: "meeting-room",
    name: "Private Meeting Room",
    shortLabel: "Meeting Room",
    billingUnit: "hour",
    unitLabel: "hr",
    rateLabel: "$35–$75 / hr",
    baseRateUsd: 45,
    maxQuantity: 8,
    defaultQuantity: 2,
    includesDrink: false,
    supportsGuests: true,
    tagline: "Boardrooms & workshop suites for 4 to 12",
    description:
      "Glass-walled wood boardrooms equipped with 4K wireless casting, glass whiteboards, batch-brew carafes on request, and concierge check-in.",
    perks: ["4K display & AirPlay", "Full-wall whiteboard", "Optional coffee carafe service"],
    image: MEDIA.meetingRoom,
  },
];

export interface MeetingTier {
  id: string;
  guests: number;
  label: string;
  hourlyRateUsd: number;
  roomName: string;
  specs: string;
}

export const MEETING_TIERS: MeetingTier[] = [
  {
    id: "tier-4",
    guests: 4,
    label: "Up to 4 guests · $35 / hour",
    hourlyRateUsd: 35,
    roomName: "Cedar Huddle",
    specs: "Round oak table · 43\" 4K screen · Whiteboard",
  },
  {
    id: "tier-6",
    guests: 6,
    label: "Up to 6 guests · $45 / hour",
    hourlyRateUsd: 45,
    roomName: "Kiln Studio",
    specs: "Walnut table · 55\" display · Barista intercom",
  },
  {
    id: "tier-8",
    guests: 8,
    label: "Up to 8 guests · $55 / hour",
    hourlyRateUsd: 55,
    roomName: "Foundry Suite",
    specs: "Conference oak table · 65\" screen · Video bar",
  },
  {
    id: "tier-12",
    guests: 12,
    label: "Up to 12 guests · $75 / hour",
    hourlyRateUsd: 75,
    roomName: "Roastery Boardroom",
    specs: "Dual 65\" displays · Credenza & carafe counter",
  },
];

export const COFFEE_TAB_PER_PERSON_USD = 12;

export interface WorkspaceEstimate {
  passId: WorkspacePassId;
  passName: string;
  unitRateUsd: number;
  quantity: number;
  unitLabel: string;
  guests: number;
  spaceSubtotalUsd: number;
  coffeeTabUsd: number;
  totalUsd: number;
  summaryLine: string;
  includedDrinkNote: string;
  meetingRoomName?: string;
}

export function estimateWorkspaceBooking(
  passId: WorkspacePassId,
  hoursOrDays: number,
  guests = 4,
  addCoffeeTab = false
): WorkspaceEstimate {
  const pass = WORKSPACE_PASSES.find((p) => p.id === passId) ?? WORKSPACE_PASSES[0];
  const qty = Math.max(1, Math.min(pass.maxQuantity, Math.round(hoursOrDays)));

  if (passId === "meeting-room") {
    const tier =
      MEETING_TIERS.find((t) => guests <= t.guests) ??
      MEETING_TIERS[MEETING_TIERS.length - 1];
    const spaceSubtotalUsd = tier.hourlyRateUsd * qty;
    const coffeeTabUsd = addCoffeeTab ? tier.guests * COFFEE_TAB_PER_PERSON_USD : 0;
    const totalUsd = spaceSubtotalUsd + coffeeTabUsd;
    return {
      passId,
      passName: pass.name,
      unitRateUsd: tier.hourlyRateUsd,
      quantity: qty,
      unitLabel: qty === 1 ? "hr" : "hrs",
      guests: tier.guests,
      spaceSubtotalUsd,
      coffeeTabUsd,
      totalUsd,
      summaryLine: `${tier.roomName} · up to ${tier.guests} guests × ${qty} ${
        qty === 1 ? "hr" : "hrs"
      }`,
      includedDrinkNote: addCoffeeTab
        ? `Batch brew & pastry tray added (+$${coffeeTabUsd})`
        : "Order drinks a la carte at the bar",
      meetingRoomName: tier.roomName,
    };
  }

  const spaceSubtotalUsd = pass.baseRateUsd * qty;
  const coffeeTabUsd = addCoffeeTab ? COFFEE_TAB_PER_PERSON_USD : 0;
  const totalUsd = spaceSubtotalUsd + coffeeTabUsd;
  const unitLabel =
    pass.billingUnit === "day"
      ? qty === 1
        ? "day"
        : "days"
      : qty === 1
        ? "hr"
        : "hrs";

  return {
    passId,
    passName: pass.name,
    unitRateUsd: pass.baseRateUsd,
    quantity: qty,
    unitLabel,
    guests: 1,
    spaceSubtotalUsd,
    coffeeTabUsd,
    totalUsd,
    summaryLine: `${pass.name} · ${qty} ${unitLabel}`,
    includedDrinkNote: pass.includesDrink
      ? "1 handcrafted barista drink included per day"
      : addCoffeeTab
        ? "Pre-paid $12 espresso & bakery tab applied"
        : "Walk up to the bar anytime for espresso or tea",
  };
}

/* -------------------------------------------------------------------------- */
/* Locations                                                                  */
/* -------------------------------------------------------------------------- */

export interface LocationItem {
  id: string;
  name: string;
  city: string;
  neighborhood: string;
  address: string;
  phone: string;
  hours: string;
  openSeats: number;
  totalSeats: number;
  boothsOpen: number;
  roomsOpen: number;
  vibeNote: string;
  mapTag: string;
}

export const LOCATIONS: LocationItem[] = [
  {
    id: "bishop-arts",
    name: "Bishop Arts — Dallas",
    city: "Dallas",
    neighborhood: "Bishop Arts",
    address: "412 N Bishop Ave, Dallas, TX 75208",
    phone: "(214) 555-0142",
    hours: "Mon–Fri 7 AM–9 PM · Sat–Sun 8 AM–7 PM",
    openSeats: 14,
    totalSeats: 48,
    boothsOpen: 2,
    roomsOpen: 1,
    vibeNote: "Sunlit patio benches, pour-over bar & brick courtyard",
    mapTag: "Flagship",
  },
  {
    id: "east-6th",
    name: "East 6th — Austin",
    city: "Austin",
    neighborhood: "East 6th",
    address: "1804 E 6th St, Suite 100, Austin, TX 78702",
    phone: "(512) 555-0188",
    hours: "Mon–Fri 7 AM–9 PM · Sat–Sun 8 AM–7 PM",
    openSeats: 9,
    totalSeats: 42,
    boothsOpen: 1,
    roomsOpen: 2,
    vibeNote: "Podcast booth wing, roastery tasting bar & bike racks",
    mapTag: "Roastery Hub",
  },
  {
    id: "uptown-dallas",
    name: "Uptown — Dallas",
    city: "Dallas",
    neighborhood: "Uptown",
    address: "2910 McKinney Ave, Dallas, TX 75204",
    phone: "(214) 555-0165",
    hours: "Mon–Fri 7 AM–8 PM · Sat–Sun 8 AM–6 PM",
    openSeats: 18,
    totalSeats: 56,
    boothsOpen: 3,
    roomsOpen: 2,
    vibeNote: "12-person boardroom suite & quiet deep-work mezzanine",
    mapTag: "Boardroom Suite",
  },
];

/** Every café the booking form can reserve. The Basic page lists LOCATIONS only. */
export const BOOKING_LOCATIONS: LocationItem[] = [
  ...LOCATIONS,
  {
    id: "deep-ellum",
    name: "Deep Ellum — Dallas",
    city: "Dallas",
    neighborhood: "Deep Ellum",
    address: "2600 Elm St, Dallas, TX 75226",
    phone: "(214) 555-0142",
    hours: "Mon–Fri 7 AM–6 PM · Sat–Sun 8 AM–4 PM",
    openSeats: 16,
    totalSeats: 48,
    boothsOpen: 2,
    roomsOpen: 1,
    vibeNote: "Espresso bar, big plants & wide shared tables",
    mapTag: "Main lounge",
  },
];

/* -------------------------------------------------------------------------- */
/* First Visit Steps & Seat Perks                                             */
/* -------------------------------------------------------------------------- */

export interface FirstVisitStep {
  step: string;
  label: string;
  title: string;
  description: string;
}

export const FIRST_VISIT_STEPS: FirstVisitStep[] = [
  {
    step: "01",
    label: "Step 1",
    title: "Pick a seat or walk in",
    description:
      "Reserve a desk, soundproof booth, or meeting suite online, or simply stroll in and check the live open-seat board.",
  },
  {
    step: "02",
    label: "Step 2",
    title: "Check in at the coffee bar",
    description:
      "Tap in with our baristas, pick up your Wi-Fi card, and order your morning cortado, shaken oat latte, or ceremonial matcha.",
  },
  {
    step: "03",
    label: "Step 3",
    title: "Plug in & stay focused",
    description:
      "Settle into a sunlit oak chair with recessed power, 1 Gbps symmetrical Wi-Fi, and zero pressure to pack up your laptop.",
  },
];

export interface SeatPerk {
  id: string;
  title: string;
  detail: string;
  metric: string;
}

export const SEAT_INCLUDES: SeatPerk[] = [
  {
    id: "power",
    title: "Power outlets at every seat",
    detail: "Flush-mounted AC + 65W USB-C ports built into every oak table rail.",
    metric: "100% wired",
  },
  {
    id: "wifi",
    title: "1 Gbps symmetrical Wi-Fi",
    detail: "Dual-ISP fiber with automatic failover so client calls never freeze.",
    metric: "1 Gbps up/down",
  },
  {
    id: "drink",
    title: "Barista drink included w/ Day Pass",
    detail: "Choose any espresso classic, cold brew, or ceremonial matcha at check-in.",
    metric: "$6 value",
  },
  {
    id: "booths",
    title: "Print & phone booth access",
    detail: "Complimentary scanning, B&W printing, and drop-in acoustic call pods.",
    metric: "Zero add-ons",
  },
];

/* -------------------------------------------------------------------------- */
/* Cafe Menu                                                                  */
/* -------------------------------------------------------------------------- */

export type CafeMenuCategory = "Espresso Bar" | "Cold & Matcha" | "Bakery & Bites";

export interface CafeMenuItem {
  id: string;
  category: CafeMenuCategory;
  name: string;
  priceUsd: number;
  note: string;
  featured?: boolean;
  dietary?: string;
}

export const CAFE_MENU_CATEGORIES: CafeMenuCategory[] = [
  "Espresso Bar",
  "Cold & Matcha",
  "Bakery & Bites",
];

export const CAFE_MENU: CafeMenuItem[] = [
  {
    id: "cortado",
    category: "Espresso Bar",
    name: "Cortado",
    priceUsd: 4.5,
    note: "Equal parts house espresso & velvety steamed milk in warm glass.",
    featured: true,
  },
  {
    id: "flat-white",
    category: "Espresso Bar",
    name: "Single-Origin Flat White",
    priceUsd: 5.5,
    note: "Rotating Colombia/Ethiopia pull with microfoam and cocoa finish.",
  },
  {
    id: "cardamom-latte",
    category: "Espresso Bar",
    name: "Honey Cardamom Latte",
    priceUsd: 6.25,
    note: "Local wildflower honey, cracked green cardamom, silky oat or whole milk.",
  },
  {
    id: "batch-pour",
    category: "Espresso Bar",
    name: "Bottomless Batch Brew",
    priceUsd: 4.0,
    note: "Free mug refills during any active workspace pass or room booking.",
    featured: true,
  },
  {
    id: "brown-sugar-oat",
    category: "Cold & Matcha",
    name: "Brown Sugar Shaken Oat Latte",
    priceUsd: 6.5,
    note: "Double ristretto shaken over ice with muscovado syrup & cinnamon dust.",
    featured: true,
    dietary: "Vegan",
  },
  {
    id: "ceremonial-matcha",
    category: "Cold & Matcha",
    name: "Ceremonial Matcha",
    priceUsd: 6.5,
    note: "First-harvest Uji matcha whisked to order, served hot or iced.",
    dietary: "GF",
  },
  {
    id: "espresso-tonic",
    category: "Cold & Matcha",
    name: "Citrus Espresso Tonic",
    priceUsd: 6.0,
    note: "Bright washed espresso layered over botanical tonic and orange peel.",
    dietary: "Vegan",
  },
  {
    id: "breakfast-taco",
    category: "Bakery & Bites",
    name: "Breakfast Taco",
    priceUsd: 6.75,
    note: "Warm flour tortilla, pasture eggs, charred poblano, aged cheddar & salsa.",
    featured: true,
  },
  {
    id: "almond-croissant",
    category: "Bakery & Bites",
    name: "Almond Croissant",
    priceUsd: 5.25,
    note: "Twice-baked laminated pastry filled with toasted almond frangipane.",
  },
  {
    id: "sourdough-tartine",
    category: "Bakery & Bites",
    name: "Sourdough Tartine",
    priceUsd: 9.5,
    note: "Whipped ricotta, heirloom tomato, flaky sea salt & chili honey drizzle.",
    dietary: "Veg",
  },
];

/* -------------------------------------------------------------------------- */
/* Space Zones (Horizontal Showcase)                                          */
/* -------------------------------------------------------------------------- */

export interface SpaceZone {
  id: string;
  index: string;
  title: string;
  rateLabel: string;
  capacityLabel: string;
  description: string;
  image: string;
  alt: string;
}

export const SPACE_ZONES: SpaceZone[] = [
  {
    id: "sunlit-tables",
    index: "01",
    title: "Sunlit Shared Tables",
    rateLabel: "$9 / hour",
    capacityLabel: "Open seating · 24–32 desks",
    description:
      "Long white-oak tables bathed in morning light, wide elbow room, and recessed power strips built into the spine.",
    image: MEDIA.heroCafe,
    alt: "Warm sunlit Hearth & Desk coffee bar with oak seating and remote worker on laptop",
  },
  {
    id: "call-booths",
    index: "02",
    title: "Acoustic Call Booths",
    rateLabel: "$18 / hour",
    capacityLabel: "1–2 guests · Bookable on the hour",
    description:
      "Sound-treated focus booths with warm sconce lighting, 27-inch monitors, and crisp audio isolation for calls.",
    image: MEDIA.zoneQuiet,
    alt: "Minimalist wooden desk corner with laptop and coffee cup in soft daylight",
  },
  {
    id: "espresso-bar",
    index: "03",
    title: "Espresso & Pastry Bar",
    rateLabel: "Included w/ Day Pass",
    capacityLabel: "Check-in & specialty bar",
    description:
      "Where your morning starts, friendly barista check-in, single-origin espresso, and flaky local viennoiserie.",
    image: MEDIA.coffeeLatte,
    alt: "Fresh cortado with latte art beside a golden croissant on a warm wooden cafe table",
  },
  {
    id: "boardroom-suite",
    index: "04",
    title: "Boardroom & Workshop Suite",
    rateLabel: "$35–$75 / hour",
    capacityLabel: "4 to 12 guests · 4K AV ready",
    description:
      "Private wood-and-glass suites wired for pitches, sprint planning, and quarterly offsites with optional coffee carafes.",
    image: MEDIA.meetingRoom,
    alt: "Clean wood and glass conference room built for focused team meetings",
  },
];

/* -------------------------------------------------------------------------- */
/* Member Reviews                                                             */
/* -------------------------------------------------------------------------- */

export interface MemberReview {
  id: string;
  name: string;
  role: string;
  location: string;
  planUsed: string;
  rating: number;
  quote: string;
  initials: string;
  avatar?: string;
}

export const MEMBER_REVIEWS: MemberReview[] = [
  {
    id: "rev-1",
    name: "Hannah Mercer",
    role: "Product Designer",
    location: "Bishop Arts — Dallas",
    planUsed: "Full Day Pass",
    rating: 5,
    quote:
      "Finally a coffee shop where I don't feel guilty working four hours straight. The Wi-Fi never drops, the oak tables have real elbow room, and the cardamom latte rivals every roaster in Dallas.",
    initials: "HM",
    avatar: MEDIA.reviewer1,
  },
  {
    id: "rev-2",
    name: "David Castellano",
    role: "Founder, Oakline Studio",
    location: "East 6th — Austin",
    planUsed: "Private Meeting Room",
    rating: 5,
    quote:
      "We moved all our client kickoffs to the Foundry Suite. Check-in takes ten seconds, a batch-brew carafe is waiting on the credenza, and our guests actually comment on the calm vibe.",
    initials: "DC",
    avatar: MEDIA.reviewer2,
  },
  {
    id: "rev-3",
    name: "Priya Subramanian",
    role: "Engineering Manager",
    location: "Uptown — Dallas",
    planUsed: "Solo Soundproof Booth",
    rating: 5,
    quote:
      "Booked a solo booth between two back-to-back architecture reviews. Dead quiet inside, great key light on camera, and a fresh almond croissant waiting when I stepped out.",
    initials: "PS",
  },
  {
    id: "rev-4",
    name: "Samir Haddad",
    role: "Independent Consultant",
    location: "Bishop Arts — Dallas",
    planUsed: "Monthly Desk Member",
    rating: 5,
    quote:
      "Cheaper than an office lease and ten times warmer than a corporate coworking floor. It has the rhythm of a neighborhood cafe with the discipline of a real studio.",
    initials: "SH",
  },
];

/* -------------------------------------------------------------------------- */
/* FAQs                                                                       */
/* -------------------------------------------------------------------------- */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "wifi-calls",
    question: "Can I take video calls from the shared tables?",
    answer:
      "Quick check-ins with headphones are welcome at the sunlit oak tables. For client pitches, interviews, or calls longer than 15 minutes, we recommend hopping into one of our Solo Soundproof Booths ($18/hr) or booking a private room.",
  },
  {
    id: "walk-in",
    question: "Do I need a reservation, or can I just walk in?",
    answer:
      "Shared table seats and Day Passes welcome walk-ins all day across Dallas and Austin. Meeting rooms and acoustic booths fill quickly between 9 AM and 2 PM, so reserving online guarantees your slot.",
  },
  {
    id: "day-pass-drink",
    question: "What drink is included with the $32 Full Day Pass?",
    answer:
      "Your first handcrafted espresso drink, cold brew, shaken oat latte, or ceremonial matcha is included when you check in at the bar. Refills on bottomless batch brew are complimentary all day.",
  },
  {
    id: "outside-food",
    question: "Is outside food allowed inside the workspace?",
    answer:
      "Sealed water bottles and personal snacks are always fine. Because our espresso bar and bakery fund our quiet seating model, we kindly ask that outside hot meals and outside coffee stay outside.",
  },
  {
    id: "meeting-av",
    question: "What equipment comes inside the private meeting rooms?",
    answer:
      "Every room includes a 4K display with wireless AirPlay/Chromecast and HDMI cables, a full-wall glass whiteboard with markers, high-speed Ethernet backup, and power outlets at every chair.",
  },
  {
    id: "concept-demo",
    question: "Is Hearth & Desk a real coffee shop booking site?",
    answer:
      "No, Hearth & Desk is an interactive concept demo built to showcase hospitality website tiers, a live pass & room estimator, and an automated event-qualifier + CRM workflow. No real payments, bookings, or emails are processed.",
  },
];

/* -------------------------------------------------------------------------- */
/* Funnel Qualifier (4-Step Workspace / Private Event Intake)                 */
/* -------------------------------------------------------------------------- */

export interface FunnelOption {
  id: string;
  label: string;
  description: string;
  badge?: string;
  scoreWeight: number;
  estimatedValueUsd?: number;
}

export const FUNNEL_SPACE_OPTIONS: FunnelOption[] = [
  {
    id: "day-pass-individual",
    label: "Solo Day Pass or Desk",
    description: "Drop-in deep work with barista coffee included",
    badge: "$32 / day",
    scoreWeight: 18,
    estimatedValueUsd: 32,
  },
  {
    id: "monthly-membership",
    label: "Monthly Desk Membership",
    description: "Unlimited weekday seating, mail & booth credits",
    badge: "$265 / mo",
    scoreWeight: 32,
    estimatedValueUsd: 265,
  },
  {
    id: "private-meeting-room",
    label: "Private Meeting Suite",
    description: "Boardroom for 4–12 guests with 4K AV & whiteboards",
    badge: "$35–$75 / hr",
    scoreWeight: 28,
    estimatedValueUsd: 240,
  },
  {
    id: "team-offsite-workshop",
    label: "Team Offsite / Full Wing",
    description: "Half- or full-day buyout with espresso catering",
    badge: "Custom Quote",
    scoreWeight: 35,
    estimatedValueUsd: 950,
  },
];

export const FUNNEL_SIZE_OPTIONS: FunnelOption[] = [
  {
    id: "solo",
    label: "Just me (1 guest)",
    description: "Focus seat or solo soundproof booth",
    scoreWeight: 10,
  },
  {
    id: "small-team",
    label: "2–4 guests",
    description: "Cedar Huddle room or paired oak booth",
    scoreWeight: 20,
  },
  {
    id: "mid-team",
    label: "5–8 guests",
    description: "Foundry Suite with video conferencing bar",
    scoreWeight: 26,
  },
  {
    id: "large-group",
    label: "9–20 guests",
    description: "Roastery Boardroom or private workshop wing",
    scoreWeight: 32,
  },
];

export const FUNNEL_LOCATION_OPTIONS: FunnelOption[] = [
  {
    id: "bishop-arts",
    label: "Bishop Arts — Dallas",
    description: "412 N Bishop Ave · 14 open seats right now",
    scoreWeight: 12,
  },
  {
    id: "east-6th",
    label: "East 6th — Austin",
    description: "1804 E 6th St · Roastery & podcast booth wing",
    scoreWeight: 12,
  },
  {
    id: "uptown-dallas",
    label: "Uptown — Dallas",
    description: "2910 McKinney Ave · 12-seat boardroom suite",
    scoreWeight: 14,
  },
  {
    id: "deep-ellum",
    label: "Deep Ellum — Dallas",
    description: "2600 Elm St · Main lounge & espresso bar",
    scoreWeight: 12,
  },
];

export const FUNNEL_CATERING_OPTIONS: FunnelOption[] = [
  {
    id: "a-la-carte",
    label: "Order at the espresso bar",
    description: "Individual tabs as guests arrive",
    scoreWeight: 8,
    estimatedValueUsd: 0,
  },
  {
    id: "batch-carafe",
    label: "Batch brew & matcha carafe",
    description: "Self-serve urns replenished every 2 hours",
    badge: "+$65",
    scoreWeight: 18,
    estimatedValueUsd: 65,
  },
  {
    id: "pastry-spread",
    label: "Carafe + pastry & tartine spread",
    description: "Almond croissants, breakfast tacos & seasonal fruit",
    badge: "+$180",
    scoreWeight: 26,
    estimatedValueUsd: 180,
  },
  {
    id: "barista-cart",
    label: "Dedicated barista & latte tab",
    description: "Pre-paid espresso bar tab for your entire group",
    badge: "+$320",
    scoreWeight: 32,
    estimatedValueUsd: 320,
  },
];

export interface CafeFunnelSubmission {
  spaceId: string;
  sizeId: string;
  locationId: string;
  cateringId: string;
  preferredDate: string;
  fullName: string;
  email: string;
  phone: string;
  company?: string;
  notes?: string;
}

export interface CafeLeadScoreResult {
  score: number;
  tier: "Hot" | "Warm" | "Nurture";
  recommendedPass: string;
  estimatedValueUsd: number;
  routingQueue: string;
  reasons: string[];
}

export function scoreCafeLead(input: CafeFunnelSubmission): CafeLeadScoreResult {
  const space = FUNNEL_SPACE_OPTIONS.find((o) => o.id === input.spaceId);
  const size = FUNNEL_SIZE_OPTIONS.find((o) => o.id === input.sizeId);
  const location = FUNNEL_LOCATION_OPTIONS.find((o) => o.id === input.locationId);
  const catering = FUNNEL_CATERING_OPTIONS.find((o) => o.id === input.cateringId);

  const rawScore =
    (space?.scoreWeight ?? 15) +
    (size?.scoreWeight ?? 10) +
    (location?.scoreWeight ?? 10) +
    (catering?.scoreWeight ?? 8) +
    (input.phone.trim().length >= 7 ? 6 : 0) +
    (input.company && input.company.trim().length > 1 ? 5 : 0);

  const score = Math.min(99, Math.max(32, rawScore));
  const tier: CafeLeadScoreResult["tier"] =
    score >= 76 ? "Hot" : score >= 56 ? "Warm" : "Nurture";

  const sizeMultiplier =
    input.sizeId === "large-group"
      ? 1.65
      : input.sizeId === "mid-team"
        ? 1.25
        : input.sizeId === "small-team"
          ? 1.0
          : 1.0;

  const baseValue = Math.round(
    (space?.estimatedValueUsd ?? 120) * (space?.id === "monthly-membership" ? 1 : sizeMultiplier)
  );
  const estimatedValueUsd = baseValue + (catering?.estimatedValueUsd ?? 0);

  const recommendedPass =
    space?.id === "team-offsite-workshop"
      ? "Private Workshop Buyout"
      : space?.id === "monthly-membership"
        ? "Monthly Dedicated Desk"
        : space?.id === "private-meeting-room"
          ? size?.id === "large-group"
            ? "Roastery Boardroom (12 guests)"
            : size?.id === "mid-team"
              ? "Foundry Suite (8 guests)"
              : "Cedar Huddle (4 guests)"
          : "Full Day Pass + Barista Credit";

  const routingQueue =
    tier === "Hot"
      ? `${location?.label ?? "Bishop Arts"} Events Lead (< 5 min SMS)`
      : tier === "Warm"
        ? `${location?.label ?? "Bishop Arts"} Front Desk Concierge`
        : "Auto-Pass Booking Link + Coffee Credit";

  const reasons: string[] = [];
  if (space) reasons.push(`Space intent: ${space.label}`);
  if (size) reasons.push(`Headcount fit: ${size.label}`);
  if (catering && catering.id !== "a-la-carte") {
    reasons.push(`Catering add-on: ${catering.label}`);
  }
  if (location) reasons.push(`Preferred hub: ${location.label}`);

  return {
    score,
    tier,
    recommendedPass,
    estimatedValueUsd,
    routingQueue,
    reasons,
  };
}

export function buildWebhookPayload(
  input: CafeFunnelSubmission,
  scored: CafeLeadScoreResult
) {
  return {
    event: "hearth_desk.booking_qualified",
    demoMode: true,
    timestamp: new Date().toISOString(),
    lead: {
      name: input.fullName,
      email: input.email,
      phone: input.phone,
      company: input.company || null,
      preferredDate: input.preferredDate || "Flexible",
      location: input.locationId,
      spaceType: input.spaceId,
      groupSize: input.sizeId,
      catering: input.cateringId,
    },
    scoring: {
      score: scored.score,
      tier: scored.tier,
      recommendedPass: scored.recommendedPass,
      estimatedValueUsd: scored.estimatedValueUsd,
      routingQueue: scored.routingQueue,
    },
    actions: [
      "upsert_crm_contact",
      "hold_tentative_room_calendar",
      scored.tier === "Hot" ? "alert_events_lead_slack" : "send_self_serve_pass_link",
      "dispatch_confirmation_sms_preview",
    ],
  };
}

export function buildSmsPreview(
  input: CafeFunnelSubmission,
  scored: CafeLeadScoreResult
): string {
  const firstName = input.fullName.trim().split(/\s+/)[0] || "there";
  const loc =
    BOOKING_LOCATIONS.find((l) => l.id === input.locationId)?.name ?? "Hearth & Desk";
  const datePart = input.preferredDate ? ` for ${input.preferredDate}` : "";
  return `Hi ${firstName}! This is Hearth & Desk (${loc}). We matched you with ${scored.recommendedPass}${datePart} — est. ${formatUsd(scored.estimatedValueUsd)}. Reply 1 to hold the space or ask for our espresso carafe menu. (Demo preview — no SMS sent.)`;
}

/* -------------------------------------------------------------------------- */
/* CRM Pipeline Seed Data                                                     */
/* -------------------------------------------------------------------------- */

export type CrmStageId =
  | "web-walkin"
  | "pass-matched"
  | "room-booked"
  | "monthly-member";

export interface CrmStage {
  id: CrmStageId;
  label: string;
  shortLabel: string;
  accentClass: string;
}

export const CRM_STAGES: CrmStage[] = [
  {
    id: "web-walkin",
    label: "Web / Walk-In",
    shortLabel: "Walk-In",
    accentClass: "bg-stone text-charcoal border-line",
  },
  {
    id: "pass-matched",
    label: "Pass Matched",
    shortLabel: "Matched",
    accentClass: "bg-terracotta-soft text-terracotta border-terracotta/25",
  },
  {
    id: "room-booked",
    label: "Seat / Room Booked",
    shortLabel: "Booked",
    accentClass: "bg-charcoal text-white border-charcoal",
  },
  {
    id: "monthly-member",
    label: "Monthly Member",
    shortLabel: "Member",
    accentClass: "bg-terracotta text-white border-terracotta",
  },
];

export interface CrmLead {
  id: string;
  name: string;
  company: string;
  location: string;
  spaceLabel: string;
  guests: string;
  cateringNote: string;
  valueUsd: number;
  score: number;
  tier: "Hot" | "Warm" | "Nurture";
  stage: CrmStageId;
  source: string;
  createdAtLabel: string;
  smsSent: boolean;
  slot?: string;
  live?: boolean;
  messages?: {
    id: string;
    role: "in" | "out" | "auto" | "system";
    text: string;
    time: string;
  }[];
}

export const CRM_INITIAL_LEADS: CrmLead[] = [
  {
    id: "hd-101",
    name: "Rachel Alvarez",
    company: "Northstar Design Co.",
    location: "Bishop Arts — Dallas",
    spaceLabel: "Roastery Boardroom Offsite",
    guests: "12 guests",
    cateringNote: "Carafe + pastry & tartine spread",
    valueUsd: 1180,
    score: 94,
    tier: "Hot",
    stage: "room-booked",
    source: "Event Qualifier",
    createdAtLabel: "18m ago",
    smsSent: true,
  },
  {
    id: "hd-102",
    name: "Devon Brooks",
    company: "Signal Audio Podcast",
    location: "East 6th — Austin",
    spaceLabel: "Monthly Booth + Desk Plan",
    guests: "2 members",
    cateringNote: "Barista credit included",
    valueUsd: 680,
    score: 88,
    tier: "Hot",
    stage: "monthly-member",
    source: "Walk-In Check-In",
    createdAtLabel: "1h ago",
    smsSent: true,
  },
  {
    id: "hd-103",
    name: "Camille Laurent",
    company: "Maison Flora Studio",
    location: "Uptown — Dallas",
    spaceLabel: "Saturday Workshop Wing",
    guests: "18 guests",
    cateringNote: "Dedicated barista & latte tab",
    valueUsd: 1850,
    score: 91,
    tier: "Hot",
    stage: "pass-matched",
    source: "Web Funnel",
    createdAtLabel: "2h ago",
    smsSent: true,
  },
  {
    id: "hd-104",
    name: "Tariq Al-Mansoor",
    company: "Vektor Labs",
    location: "Uptown — Dallas",
    spaceLabel: "Quarterly Product Sprint (2 Days)",
    guests: "8 guests",
    cateringNote: "Batch brew & matcha carafe",
    valueUsd: 1320,
    score: 84,
    tier: "Hot",
    stage: "web-walkin",
    source: "Google Local",
    createdAtLabel: "3h ago",
    smsSent: false,
  },
  {
    id: "hd-105",
    name: "Mina Takahashi",
    company: "Independent Product Lead",
    location: "Bishop Arts — Dallas",
    spaceLabel: "Dedicated Monthly Desk",
    guests: "1 member",
    cateringNote: "Unlimited batch brew perk",
    valueUsd: 265,
    score: 79,
    tier: "Warm",
    stage: "monthly-member",
    source: "Day Pass Upgrade",
    createdAtLabel: "Yesterday",
    smsSent: true,
  },
  {
    id: "hd-106",
    name: "Jordan Pike",
    company: "Red River Ventures",
    location: "East 6th — Austin",
    spaceLabel: "Foundry Suite Investor Pitch",
    guests: "6 guests",
    cateringNote: "Carafe + pastry & tartine spread",
    valueUsd: 1120,
    score: 86,
    tier: "Hot",
    stage: "room-booked",
    source: "Referral",
    createdAtLabel: "Yesterday",
    smsSent: true,
  },
];

export const CRM_SIMULATED_LEADS: Omit<CrmLead, "id" | "createdAtLabel">[] = [
  {
    name: "Elena Kovalenko",
    company: "Kovalenko Architecture",
    location: "Bishop Arts — Dallas",
    spaceLabel: "Foundry Suite Client Review",
    guests: "7 guests",
    cateringNote: "Carafe + almond croissant tray",
    valueUsd: 495,
    score: 85,
    tier: "Hot",
    stage: "web-walkin",
    source: "Web Funnel",
    smsSent: true,
  },
  {
    name: "Marcus Sterling",
    company: "Sterling Copy Co.",
    location: "East 6th — Austin",
    spaceLabel: "Full Day Pass + Booth Add-on",
    guests: "1 guest",
    cateringNote: "Brown sugar oat latte included",
    valueUsd: 68,
    score: 62,
    tier: "Warm",
    stage: "pass-matched",
    source: "Instagram Bio",
    smsSent: true,
  },
  {
    name: "Sofia Navarro",
    company: "Lumen Growth Team",
    location: "Uptown — Dallas",
    spaceLabel: "Team Offsite (Full Day)",
    guests: "12 guests",
    cateringNote: "Dedicated barista & breakfast tacos",
    valueUsd: 1420,
    score: 96,
    tier: "Hot",
    stage: "web-walkin",
    source: "Event Qualifier",
    smsSent: true,
  },
];

/* -------------------------------------------------------------------------- */
/* Workspace Coffee One 12-Section Editorial Data                             */
/* -------------------------------------------------------------------------- */

export interface PremiumPassCard {
  id: WorkspacePassId | "membership";
  title: string;
  priceLabel: string;
  unitLabel: string;
  summary: string;
  highlights: string[];
  image: string;
  badge?: string;
}

export const PREMIUM_PASS_CARDS: PremiumPassCard[] = [
  {
    id: "shared",
    title: "Hourly Desk",
    priceLabel: "$9",
    unitLabel: "/ hour",
    summary: "Pay only for the time you sit — wide oak tables, power & gigabit Wi-Fi.",
    highlights: ["Power at every seat", "1 Gbps symmetrical Wi-Fi", "Free water refills"],
    image: MEDIA.heroCafe,
  },
  {
    id: "day-pass",
    title: "Day Pass",
    priceLabel: "$32",
    unitLabel: "/ day",
    summary: "Open-to-close seating with one handcrafted barista drink included.",
    highlights: ["1 drink included", "90 min booth credit", "Lockers & B&W printing"],
    image: MEDIA.zoneQuiet,
    badge: "Most popular",
  },
  {
    id: "booth",
    title: "Private Booth",
    priceLabel: "$18",
    unitLabel: "/ hour",
    summary: "Sound-treated solo booth for client calls, interviews, and deep focus.",
    highlights: ["STC-38 acoustic walls", "27\" USB-C display", "Warm key-light sconce"],
    image: MEDIA.zoneBooth,
  },
  {
    id: "membership",
    title: "Monthly Membership",
    priceLabel: "$99",
    unitLabel: "/ month",
    summary: "40 shared desk hours, 4 private booth hours & 10% off the coffee bar.",
    highlights: ["All 3 Dallas locations", "40 shared desk hrs", "4 private booth hrs"],
    image: MEDIA.meetingRoom,
    badge: "Best value",
  },
];

export interface WhyWorkBenefit {
  id: string;
  icon: "volume" | "desk" | "clock" | "utensils" | "droplets" | "door";
  title: string;
  description: string;
}

export const WHY_WORK_BENEFITS: WhyWorkBenefit[] = [
  {
    id: "quiet",
    icon: "volume",
    title: "Work without the café noise",
    description:
      "Low-volume zones at every location, built for reading, study and deep work.",
  },
  {
    id: "space",
    icon: "desk",
    title: "Space to spread out",
    description:
      "Tables sized for a laptop, a notebook and your chargers, with room left for your coffee.",
  },
  {
    id: "pay-time",
    icon: "clock",
    title: "Pay for time, not for a drink",
    description:
      "With hourly seating, you pay for the time you use. You can order a drink whenever you feel like one.",
  },
  {
    id: "dining",
    icon: "utensils",
    title: "A Separate Dining Area",
    description:
      "Eat in the separate dining area, and ask our team to watch your seat while you step away. Keep valuables with you.",
  },
  {
    id: "water",
    icon: "droplets",
    title: "Free water refills",
    description:
      "Filtered water is available throughout your visit, and refills are free.",
  },
  {
    id: "booth",
    icon: "door",
    title: "A booth or room when needed",
    description:
      "If you have a longer call or need to meet with your team, you can book a private booth or meeting room without leaving the café.",
  },
];

export interface PopularMenuPick {
  id: string;
  name: string;
  note: string;
  price: string;
}

export const POPULAR_MENU_PICKS: PopularMenuPick[] = [
  {
    id: "honey-oat-latte",
    name: "Honey oat latte",
    note: "Espresso with steamed oat milk and honey.",
    price: "$6.25",
  },
  {
    id: "batch-brew",
    name: "Batch brew",
    note: "A rotating filter coffee, brewed at the counter.",
    price: "$4.00",
  },
  {
    id: "iced-matcha",
    name: "Iced matcha",
    note: "Whisked matcha over ice with milk.",
    price: "$6.50",
  },
  {
    id: "breakfast-taco",
    name: "Breakfast taco",
    note: "Egg, cheddar and salsa in a warm flour tortilla.",
    price: "$6.75",
  },
  {
    id: "almond-croissant",
    name: "Almond croissant",
    note: "Buttery croissant filled with almond cream.",
    price: "$5.25",
  },
];

export interface DallasLocationCard {
  id: string;
  funnelLocationId: string;
  neighborhood: string;
  address: string;
  phone: string;
  phoneHref: string;
  hours: string;
  openSeats: number;
  boothsOpen: number;
  roomsOpen: number;
  parkingNote: string;
  image: string;
  alt: string;
}

export const DALLAS_LOCATIONS: DallasLocationCard[] = [
  {
    id: "deep-ellum",
    funnelLocationId: "deep-ellum",
    neighborhood: "Deep Ellum",
    address: "2600 Elm St, Dallas, TX 75226, USA",
    phone: "(214) 555-0142",
    phoneHref: "tel:+12145550142",
    hours: "Mon–Fri 7am–6pm · Sat–Sun 8am–4pm",
    openSeats: 16,
    boothsOpen: 2,
    roomsOpen: 1,
    parkingNote: "Validated 2-hr garage on Commerce St & bike racks out front.",
    image: MEDIA.heroCafe,
    alt: "Deep Ellum Hearth & Desk espresso bar and wide wooden coworking tables",
  },
  {
    id: "bishop-arts",
    funnelLocationId: "bishop-arts",
    neighborhood: "Bishop Arts",
    address: "400 N Bishop Ave, Dallas, TX 75208, USA",
    phone: "(214) 555-0173",
    phoneHref: "tel:+12145550173",
    hours: "Mon–Fri 7am–6pm · Sat–Sun 8am–4pm",
    openSeats: 14,
    boothsOpen: 2,
    roomsOpen: 1,
    parkingNote: "Free neighborhood street parking along N Bishop & W 7th St.",
    image: MEDIA.zoneBooth,
    alt: "Bishop Arts shared oak tables with remote workers in natural daylight",
  },
  {
    id: "uptown",
    funnelLocationId: "uptown-dallas",
    neighborhood: "Uptown",
    address: "2500 McKinney Ave, Dallas, TX 75204, USA",
    phone: "(214) 555-0126",
    phoneHref: "tel:+12145550126",
    hours: "Mon–Fri 7am–5pm · Sat–Sun 8am–3pm",
    openSeats: 18,
    boothsOpen: 3,
    roomsOpen: 2,
    parkingNote: "Underground deck access off Fairmount St; M-Line trolley stop outside.",
    image: MEDIA.meetingRoom,
    alt: "Uptown sunlit boardroom overlooking the Dallas skyline",
  },
];

export interface GalleryTile {
  id: string;
  image: string;
  alt: string;
  caption: string;
  rowSpanClass: string;
  objectPosition?: string;
}

export const GALLERY_TILES: GalleryTile[] = [
  {
    id: "gal-1",
    image: MEDIA.zoneBooth,
    alt: "Shared oak work table with laptops and natural daylight",
    caption: "Shared tables · Bishop Arts",
    rowSpanClass: "md:col-span-6",
    objectPosition: "object-center",
  },
  {
    id: "gal-2",
    image: MEDIA.zoneQuiet,
    alt: "Overhead view of laptop, coffee cup, and glasses on walnut desk",
    caption: "Quiet focus desks",
    rowSpanClass: "md:col-span-3",
    objectPosition: "object-center",
  },
  {
    id: "gal-3",
    image: MEDIA.baristaCheckin,
    alt: "Two baristas welcoming guests at the check-in counter",
    caption: "Check-in & espresso bar",
    rowSpanClass: "md:col-span-3",
    objectPosition: "object-top",
  },
  {
    id: "gal-4",
    image: MEDIA.coffeeLatte,
    alt: "Cortado with latte art and warm croissant on wooden round table",
    caption: "Morning pour & pastry",
    rowSpanClass: "md:col-span-3",
    objectPosition: "object-center",
  },
  {
    id: "gal-5",
    image: MEDIA.meetingRoom,
    alt: "Sunlit private meeting suite with live-edge wood table",
    caption: "Private meeting rooms",
    rowSpanClass: "md:col-span-3",
    objectPosition: "object-center",
  },
  {
    id: "gal-6",
    image: MEDIA.heroCafe,
    alt: "Full cafe view with barista counter, greenery, and work seating",
    caption: "Main lounge · Deep Ellum",
    rowSpanClass: "md:col-span-6",
    objectPosition: "object-[50%_58%]",
  },
];

export interface EditorialReviewCard {
  id: string;
  quote: string;
  author: string;
  role: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export const EDITORIAL_REVIEWS: EditorialReviewCard[] = [
  {
    id: "ed-rev-1",
    quote:
      "I had a proposal due at noon. I found a quiet corner, ordered a cortado and finished the draft before lunch.",
    author: "Maya R.",
    role: "Marketing consultant",
    image: MEDIA.reviewer1,
    alt: "Portrait of Maya R., marketing consultant",
    objectPosition: "object-top",
  },
  {
    id: "ed-rev-2",
    quote:
      "I teach online between appointments. Having a one-person booth I can reserve makes those gaps in my day useful.",
    author: "Eli M.",
    role: "Online tutor",
    image: MEDIA.reviewer2,
    alt: "Portrait of Eli M., online tutor",
    objectPosition: "object-top",
  },
  {
    id: "ed-rev-3",
    quote:
      "I usually only need two quiet hours. Paying for a seat by the hour lets me come in without committing to a whole day.",
    author: "Andy P.",
    role: "Communications lead",
    image: MEDIA.baristaCheckin,
    alt: "Guests welcomed at the Hearth & Desk coffee bar",
    objectPosition: "object-[30%_25%]",
  },
  {
    id: "ed-rev-4",
    quote:
      "We moved our Tuesday design reviews into the six-person room. Everyone gets 20% off drinks and the TV cast just works.",
    author: "Priya S.",
    role: "Product manager",
    image: MEDIA.zoneBooth,
    alt: "Small team working together at a wooden table",
    objectPosition: "object-center",
  },
];

export const VISIT_FAQS: FaqItem[] = [
  {
    id: "book-ahead",
    question: "Do I need to book ahead?",
    answer:
      "Shared tables welcome walk-ins all day across all three Dallas cafés. If you need a private booth or a meeting room, booking ahead online guarantees your exact time slot.",
  },
  {
    id: "all-three-locations",
    question: "Can I work from all three locations?",
    answer:
      "Yes. Day Passes and our $99 monthly Membership work seamlessly across Deep Ellum, Bishop Arts, and Uptown, check in at the coffee bar at whichever neighborhood fits your day.",
  },
  {
    id: "unused-hours",
    question: "What happens to unused Membership hours?",
    answer:
      "Unused shared table hours reset each billing month, keeping membership simple and affordable at $99/month. Need extra booth or desk time? Members receive discounted drop-in rates.",
  },
  {
    id: "calls-shared-table",
    question: "Can I take calls at a shared table?",
    answer:
      "Brief check-ins with headphones are welcome. For client presentations, interviews, or calls longer than 15 minutes, step into a solo acoustic booth ($18/hr) or reserve a small meeting room.",
  },
  {
    id: "outside-food-drinks",
    question: "Can I bring outside food or drinks?",
    answer:
      "Reusable water bottles are always welcome and filtered refills are free. Because our coffee bar and kitchen support the calm seating model, we ask that outside coffee and hot meals stay outside.",
  },
  {
    id: "change-visit",
    question: "What if I need to change my visit?",
    answer:
      "You can reschedule or cancel any Day Pass, booth, or meeting room hold up to 2 hours before your start time at no charge right from your confirmation link.",
  },
  {
    id: "parking-nearby",
    question: "Is there parking nearby?",
    answer:
      "Deep Ellum offers validated 2-hour garage parking on Commerce St, Bishop Arts has free neighborhood street parking along W 7th St, and Uptown includes underground deck access plus an M-Line trolley stop right outside.",
  },
];

export const MEMBERSHIP_HIGHLIGHTS = [
  { metric: "40 hours", detail: "At shared tables across all three locations" },
  { metric: "4 hours", detail: "In a private booth at any location" },
  { metric: "10% off", detail: "Drinks from the coffee bar" },
] as const;

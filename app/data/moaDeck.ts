export type IntroStat = {
  value: string;
  label: string;
};

export type DeckCta = {
  label: string;
  href: string;
  intent: "leasing" | "sponsorship" | "events";
};

export type DeckSection = {
  id: string;
  eyebrow: string;
  title: string;
  narrative: string;
  proof: IntroStat[];
  action: string;
};

export type PartnerPath = {
  audience: string;
  pitch: string;
  proof: string;
};

export type SourceLink = {
  label: string;
  url: string;
};

export type MallUnitStatus = "open" | "available" | "concept";

export type MallMapUnit = {
  id: string;
  brandName: string;
  category: string;
  level: number;
  wing: string;
  suite: string;
  timing: string;
  spaceSqFt: number;
  status: MallUnitStatus;
  description: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type MallFloor = {
  level: number;
  name: string;
  theme: string;
  totalShops: number;
  availableSpaces: number;
  units: MallMapUnit[];
};

export type BrochureRequestResponse =
  | {
      intent: "brochure-request";
      ok: true;
      mode: "sent" | "demo";
      message: string;
    }
  | {
      intent: "brochure-request";
      ok: false;
      message: string;
    };

export type TurfSlot = {
  id: string;
  label: string;
  period: string;
};

export type TurfBooking = {
  id: string;
  date: string;
  slotId: string;
  slotLabel: string;
  name: string;
  email: string;
  organization: string;
  createdAt: string;
};

export type TurfBookingSnapshot = {
  dates: string[];
  slots: TurfSlot[];
  bookings: TurfBooking[];
};

export type TurfBookingResponse =
  | {
      intent: "turf-booking";
      ok: true;
      message: string;
      booking: TurfBooking;
      snapshot: TurfBookingSnapshot;
    }
  | {
      intent: "turf-booking";
      ok: false;
      message: string;
      snapshot: TurfBookingSnapshot;
    };

export type RouteActionResponse = BrochureRequestResponse | TurfBookingResponse;

export const introMedia = {
  poster: "/media/moa-cinematic-poster.jpg",
  video:
    "https://videos.pexels.com/video-files/4750076/4750076-hd_1920_1080_25fps.mp4",
  videoCredit:
    "Pexels stock mall footage by Anvar Tushakov, used as ambient placeholder motion.",
  posterCredit:
    "AI-generated cinematic poster inspired by large-scale retail destinations; not official Mall of America photography.",
};

export const introStats: IntroStat[] = [
  { value: "32M+", label: "annual visits" },
  { value: "Nearly 500", label: "stores" },
  { value: "400+", label: "annual events" },
  { value: "7-acre", label: "indoor theme park" },
  { value: "Minutes", label: "from MSP Airport" },
];

export const introCtas: DeckCta[] = [
  { label: "Lease Space", href: "#leasing", intent: "leasing" },
  { label: "Sponsor an Activation", href: "#sponsorship", intent: "sponsorship" },
  { label: "Host an Event", href: "#events", intent: "events" },
];

export const deckSections: DeckSection[] = [
  {
    id: "why",
    eyebrow: "Why this property",
    title: "A destination with the gravity of a city center.",
    narrative:
      "Mall of America compresses retail, entertainment, hotels, dining, attractions, media moments, and tourism into one walkable platform minutes from MSP Airport.",
    proof: [
      { value: "5.6M", label: "square feet" },
      { value: "520+", label: "stores cited in global visitor materials" },
      { value: "2", label: "connected hotels" },
    ],
    action: "Use the property as a launch market, not just a storefront.",
  },
  {
    id: "leasing",
    eyebrow: "Retail leasing",
    title: "Turn foot traffic into a flagship moment.",
    narrative:
      "From permanent retail to pop-ups and category pilots, the pitch is visibility, dwell time, and a visitor base that arrives ready to shop, dine, play, and share.",
    proof: [
      { value: "No tax", label: "on clothing + shoes in Minnesota" },
      { value: "4 levels", label: "of retail circulation" },
      { value: "Flagship", label: "scale brand storytelling" },
    ],
    action: "Lead with audience reach, then tailor by category.",
  },
  {
    id: "luxury",
    eyebrow: "Luxury + lifestyle",
    title: "Premium can live inside high-energy.",
    narrative:
      "The strongest story is contrast: a property with mass reach that can still carve out elevated hospitality, curated retail, and quiet premium moments.",
    proof: [
      { value: "Hotels", label: "directly connected" },
      { value: "Tourism", label: "domestic + international draw" },
      { value: "High dwell", label: "destination behavior" },
    ],
    action: "Position luxury as a hosted experience, not a hallway.",
  },
  {
    id: "dining",
    eyebrow: "Dining + lifestyle",
    title: "Food extends the visit and widens the audience.",
    narrative:
      "Dining is treated as part of the destination rhythm: a reason to arrive earlier, stay longer, meet after work, and bundle retail with entertainment.",
    proof: [
      { value: "50+", label: "restaurants cited in visitor materials" },
      { value: "Family", label: "group-friendly demand" },
      { value: "Evening", label: "post-work + event traffic" },
    ],
    action: "Make food part of the leasing and event story.",
  },
  {
    id: "attractions",
    eyebrow: "Attractions",
    title: "The differentiator is built into the building.",
    narrative:
      "Nickelodeon Universe, SEA LIFE, FlyOver America, Crayola Experience, and other attractions make the property more than retail: they create reasons to visit that no tenant has to generate alone.",
    proof: [
      { value: "7 acres", label: "Nickelodeon Universe" },
      { value: "SEA LIFE", label: "aquarium attraction" },
      { value: "All-day", label: "family itinerary" },
    ],
    action: "Bundle tenants and sponsors into existing visitor intent.",
  },
  {
    id: "events",
    eyebrow: "Events platform",
    title: "A live media channel disguised as real estate.",
    narrative:
      "Celebrity appearances, product launches, concerts, signings, conventions, and brand activations turn the property into a recurring stage for attention.",
    proof: [
      { value: "400+", label: "annual events" },
      { value: "Rotunda", label: "signature activation space" },
      { value: "Always-on", label: "programming calendar" },
    ],
    action: "Sell the event, then extend it into sponsorship and retail conversion.",
  },
];

export const partnerPaths: PartnerPath[] = [
  {
    audience: "Retail tenants",
    pitch:
      "Launch a store, pop-up, or seasonal concept where tourism, family traffic, and shopping intent already overlap.",
    proof: "Use reach, tax-free apparel positioning, attractions, and connected hospitality as the opening proof stack.",
  },
  {
    audience: "Brand sponsors",
    pitch:
      "Own a moment inside a destination where campaigns can move from awareness to experience to shareable memory.",
    proof: "Tie signage, sampling, live events, and attraction adjacency into one measurable activation path.",
  },
  {
    audience: "Event producers",
    pitch:
      "Book a venue that brings its own audience, infrastructure, dining, hotels, and press-friendly energy.",
    proof: "Position MOA as an event platform with built-in foot traffic instead of a standalone hall.",
  },
];

export const sourceLinks: SourceLink[] = [
  { label: "Mall of America press kit", url: "https://mallofamerica.com/presskit" },
  { label: "Mall of America media resources", url: "https://mallofamerica.com/media" },
  { label: "Mall of America leasing", url: "https://mallofamerica.com/leasing" },
  {
    label: "Mall of America partnership opportunities",
    url: "https://www.mallofamerica.com/partnership-opportunities",
  },
  { label: "Mall of America events", url: "https://www.mallofamerica.com/events" },
  {
    label: "Mall of America transportation",
    url: "https://www.mallofamerica.com/plan-your-trip/transportation",
  },
  {
    label: "Pexels mall video placeholder",
    url: "https://www.pexels.com/video/people-walking-inside-a-shopping-mall-4750076/",
  },
];

const mallHours = "Mon-Sat 10 am-9 pm, Sun 11 am-7 pm";

export const mallFloors: MallFloor[] = [
  {
    level: 1,
    name: "Level 1",
    theme: "Flagship retail, arrivals, family traffic, and apparel demand.",
    totalShops: 138,
    availableSpaces: 3,
    units: [
      {
        id: "l1-nordstrom",
        brandName: "Nordstrom",
        category: "Department store",
        level: 1,
        wing: "West Court",
        suite: "1000 NW Court",
        timing: mallHours,
        spaceSqFt: 225000,
        status: "open",
        description: "Large anchor draw for fashion, beauty, and hospitality traffic.",
        x: 5,
        y: 13,
        width: 20,
        height: 28,
      },
      {
        id: "l1-aritzia",
        brandName: "Aritzia",
        category: "Contemporary fashion",
        level: 1,
        wing: "South Avenue",
        suite: "Demo suite S118",
        timing: mallHours,
        spaceSqFt: 7800,
        status: "open",
        description: "Premium apparel tenant used to frame modern retail demand.",
        x: 36,
        y: 14,
        width: 16,
        height: 16,
      },
      {
        id: "l1-popmart",
        brandName: "POP MART",
        category: "Collectibles",
        level: 1,
        wing: "East Broadway",
        suite: "Demo suite E122",
        timing: mallHours,
        spaceSqFt: 4100,
        status: "open",
        description: "High-energy specialty retail with social and collector appeal.",
        x: 62,
        y: 16,
        width: 15,
        height: 16,
      },
      {
        id: "l1-lease-market",
        brandName: "Available flagship box",
        category: "Lease opportunity",
        level: 1,
        wing: "North Garden",
        suite: "L1-NG-14",
        timing: "Available by leasing appointment",
        spaceSqFt: 9600,
        status: "available",
        description: "Grayed-out demo vacancy for a premium apparel, footwear, or electronics launch.",
        x: 30,
        y: 56,
        width: 18,
        height: 22,
      },
      {
        id: "l1-lego",
        brandName: "LEGO Store",
        category: "Family retail",
        level: 1,
        wing: "South Avenue",
        suite: "Demo suite S160",
        timing: mallHours,
        spaceSqFt: 9800,
        status: "open",
        description: "Family destination retail that benefits from attraction adjacency.",
        x: 68,
        y: 58,
        width: 17,
        height: 20,
      },
    ],
  },
  {
    level: 2,
    name: "Level 2",
    theme: "Fashion, beauty, accessories, and high-volume specialty retail.",
    totalShops: 142,
    availableSpaces: 4,
    units: [
      {
        id: "l2-apple-demo",
        brandName: "Apple",
        category: "Technology",
        level: 2,
        wing: "South Avenue",
        suite: "Demo suite S220",
        timing: mallHours,
        spaceSqFt: 9200,
        status: "open",
        description: "Technology anchor for high-intent repeat visits.",
        x: 10,
        y: 16,
        width: 18,
        height: 19,
      },
      {
        id: "l2-coach",
        brandName: "Coach",
        category: "Accessories",
        level: 2,
        wing: "West Market",
        suite: "274 West Market",
        timing: mallHours,
        spaceSqFt: 5200,
        status: "open",
        description: "Accessible luxury tenant for premium positioning.",
        x: 36,
        y: 13,
        width: 15,
        height: 17,
      },
      {
        id: "l2-sephora",
        brandName: "Sephora",
        category: "Beauty",
        level: 2,
        wing: "East Broadway",
        suite: "Demo suite E250",
        timing: mallHours,
        spaceSqFt: 6800,
        status: "open",
        description: "Beauty destination suited to sampling and brand activation.",
        x: 62,
        y: 15,
        width: 17,
        height: 18,
      },
      {
        id: "l2-lease-beauty",
        brandName: "Available inline retail",
        category: "Lease opportunity",
        level: 2,
        wing: "East Broadway",
        suite: "L2-EB-31",
        timing: "Available by leasing appointment",
        spaceSqFt: 3600,
        status: "available",
        description: "Grayed-out demo vacancy for beauty, wellness, or accessories.",
        x: 58,
        y: 56,
        width: 16,
        height: 18,
      },
      {
        id: "l2-macys",
        brandName: "Macy's",
        category: "Department store",
        level: 2,
        wing: "East Court",
        suite: "Demo anchor E200",
        timing: mallHours,
        spaceSqFt: 186000,
        status: "open",
        description: "Department-store anchor supporting broad apparel demand.",
        x: 76,
        y: 50,
        width: 18,
        height: 30,
      },
    ],
  },
  {
    level: 3,
    name: "Level 3",
    theme: "Dining, entertainment, attractions, and longer dwell-time behavior.",
    totalShops: 128,
    availableSpaces: 2,
    units: [
      {
        id: "l3-sealife",
        brandName: "SEA LIFE",
        category: "Attraction",
        level: 3,
        wing: "East Broadway",
        suite: "Demo attraction E300",
        timing: "Hours vary by ticketing",
        spaceSqFt: 52000,
        status: "open",
        description: "Ticketed attraction that expands the mall from shopping to itinerary.",
        x: 8,
        y: 14,
        width: 22,
        height: 25,
      },
      {
        id: "l3-dining-hall",
        brandName: "Dining cluster",
        category: "Food + beverage",
        level: 3,
        wing: "North Garden",
        suite: "Demo dining district",
        timing: "Restaurant hours vary",
        spaceSqFt: 34000,
        status: "open",
        description: "Clustered F&B demand for event pre-game and family traffic.",
        x: 38,
        y: 14,
        width: 22,
        height: 21,
      },
      {
        id: "l3-crayola",
        brandName: "Crayola Experience",
        category: "Attraction",
        level: 3,
        wing: "South Avenue",
        suite: "Demo attraction S320",
        timing: "Hours vary by ticketing",
        spaceSqFt: 60000,
        status: "open",
        description: "Family attraction suited to sponsorship and school-break campaigns.",
        x: 66,
        y: 14,
        width: 22,
        height: 24,
      },
      {
        id: "l3-lease-food",
        brandName: "Available restaurant shell",
        category: "Lease opportunity",
        level: 3,
        wing: "West Market",
        suite: "L3-WM-09",
        timing: "Available by leasing appointment",
        spaceSqFt: 7200,
        status: "available",
        description: "Grayed-out demo vacancy for a chef-led or entertainment dining concept.",
        x: 24,
        y: 58,
        width: 18,
        height: 19,
      },
      {
        id: "l3-flyover",
        brandName: "FlyOver America",
        category: "Attraction",
        level: 3,
        wing: "West Market",
        suite: "Demo attraction W330",
        timing: "Hours vary by ticketing",
        spaceSqFt: 18000,
        status: "open",
        description: "Immersive ride experience for tourism and destination storytelling.",
        x: 58,
        y: 58,
        width: 19,
        height: 18,
      },
    ],
  },
  {
    level: 4,
    name: "Final Floor",
    theme: "Event, wellness, sports, and botanical concepts for future expansion.",
    totalShops: 92,
    availableSpaces: 5,
    units: [
      {
        id: "l4-turf",
        brandName: "MOA Turf Arena",
        category: "Sports concept",
        level: 4,
        wing: "West Event Deck",
        suite: "Concept T-400",
        timing: "Bookable 8 am-11 pm",
        spaceSqFt: 42000,
        status: "concept",
        description: "Indoor turf for youth sports, brand tournaments, clinics, and sponsor-led events.",
        x: 7,
        y: 13,
        width: 30,
        height: 32,
      },
      {
        id: "l4-garden",
        brandName: "North Garden Conservatory",
        category: "Indoor botanical garden",
        level: 4,
        wing: "North Garden",
        suite: "Concept G-410",
        timing: "Daily 9 am-8 pm",
        spaceSqFt: 36000,
        status: "concept",
        description: "A greenhouse-style botanical garden for wellness programming, private dinners, and brand activations.",
        x: 48,
        y: 12,
        width: 35,
        height: 31,
      },
      {
        id: "l4-event",
        brandName: "Event studio",
        category: "Venue",
        level: 4,
        wing: "East Event Deck",
        suite: "Demo venue E430",
        timing: "Bookable by event inquiry",
        spaceSqFt: 18500,
        status: "open",
        description: "Flexible studio for launches, creator events, and corporate programming.",
        x: 12,
        y: 58,
        width: 22,
        height: 21,
      },
      {
        id: "l4-lease-wellness",
        brandName: "Available wellness suite",
        category: "Lease opportunity",
        level: 4,
        wing: "Garden Walk",
        suite: "L4-GW-05",
        timing: "Available by leasing appointment",
        spaceSqFt: 8400,
        status: "available",
        description: "Grayed-out demo vacancy for wellness, spa, activewear, or recovery retail.",
        x: 45,
        y: 60,
        width: 18,
        height: 19,
      },
      {
        id: "l4-food",
        brandName: "Garden cafe",
        category: "Food + beverage concept",
        level: 4,
        wing: "North Garden",
        suite: "Concept G-420",
        timing: "Daily 9 am-9 pm",
        spaceSqFt: 6200,
        status: "concept",
        description: "Light dining concept supporting garden visits, turf events, and private bookings.",
        x: 72,
        y: 60,
        width: 16,
        height: 18,
      },
    ],
  },
];

export function getMallUnitById(unitId: string) {
  for (const floor of mallFloors) {
    const unit = floor.units.find((candidate) => candidate.id === unitId);

    if (unit) {
      return unit;
    }
  }

  return undefined;
}

export function canRequestBrochure(unit: MallMapUnit) {
  return unit.status === "available" || unit.status === "concept";
}

export type TransformationCategory =
  | "websites"
  | "websites-apps"
  | "applications"
  | "automation";

export interface TransformationImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Optional tiny base64 preview shown while the full image loads — a quiet, premium placeholder instead of an empty rectangle. */
  blurDataURL?: string;
  /**
   * "full" renders this image full-width, standalone, instead of squeezed into the default
   * half-width pairing with text. Use for a section capture whose real content is naturally
   * tall/portrait — forcing that into a narrow column would distort its presentation.
   * Defaults to the standard paired treatment when omitted.
   */
  layout?: "paired" | "full";
  /** Optional short caption shown beneath the image — what the visual is evidence of. */
  caption?: string;
}

export interface TransformationEntry {
  slug: string;
  category: TransformationCategory;
  title: string;
  /** Short, plain-language descriptor of what kind of business/project this is. */
  type: string;
  /** Large editorial one-line statement of what the transformation was about. */
  oneLiner: string;
  status: "live" | "concept";
  statusLabel: string;
  /** One line: what kind of business is this. */
  businessContext: string;
  /** What needed to improve. */
  challenge: string;
  /** What was actually built. */
  solution: string;
  /** How it helps the business — qualitative, never a fabricated metric. */
  value: string;
  /** Short list of real, existing capabilities — not a technology stack dump. */
  capabilities: string[];
  visitorSteps?: string[];
  /** 2–6 curated images, in narrative order. Omit for automation entries that use a diagram instead. */
  images: TransformationImage[];
  /**
   * Optional bespoke callouts for a capability specific to this one project — e.g. an
   * owner-managed content system or a direct inquiry channel. Not every project needs
   * these; only present when there's something genuinely distinct to explain.
   */
  highlights?: { label: string; text: string }[];
  /** Real, verified destination only. No CTA is rendered when this is null — never a "#" placeholder. */
  liveUrl: string | null;
  /** Required only when liveUrl is set — there is nothing to label otherwise. */
  ctaLabel?: string;
  /**
   * When true, the Approach section renders as text only — no paired/full-width visual —
   * and every image after the Business Need visual flows into the closing image grid instead.
   * Defaults to false (unchanged behavior) for every entry that omits it.
   */
  skipApproachVisual?: boolean;
}

export interface TransformationCategoryMeta {
  id: TransformationCategory;
  number: string;
  navLabel: string;
  title: string;
  description: string;
  /** The dedicated case-study route for this category — URL-safe, no spaces. */
  route: string;
}

export const transformationCategories: TransformationCategoryMeta[] = [
  {
    id: "websites",
    number: "01",
    navLabel: "Websites",
    title: "Websites",
    description: "People see what you offer and can ask for a quote.",
    route: "/transformations/website",
  },
  {
    id: "websites-apps",
    number: "02",
    navLabel: "Websites + Custom Applications",
    title: "Websites + Custom Applications",
    description: "Artists share a piece once and visitors see it in the gallery.",
    route: "/transformations/website-plus-applications",
  },
  {
    id: "applications",
    number: "03",
    navLabel: "Custom Applications",
    title: "Custom Applications",
    description: "Your team sees each client, task and bill in one place.",
    route: "/transformations/custom-applications",
  },
  {
    id: "automation",
    number: "04",
    navLabel: "Automations",
    title: "Automations",
    description: "Buyers get a quick reply and the right person gets the details.",
    route: "/transformations/automations",
  },
];

// Single source of truth for the Transformations section. Every fact here is drawn from the
// real project repositories already audited in this workspace — no invented clients,
// metrics, or URLs. Entries with no verified live URL render no live-experience CTA.
export const transformationEntries: TransformationEntry[] = [
  // ---------------------------------------------------------------------
  // 01 — WEBSITES
  // ---------------------------------------------------------------------
  {
    slug: "paper-museum",
    visitorSteps: ["Open the catalogue", "Choose a category", "Compare photos", "Pick a gift", "Ask the shop on WhatsApp"],
    category: "websites",
    title: "Paper Museum",
    type: "Stationery & Creative Products · Retail Website",
    oneLiner: "Shoppers find the right gift.",
    status: "live",
    statusLabel: "Live Project",
    businessContext: "The shop sells pens, notebooks, art supplies and gifts.",
    challenge: "Customers want to compare many choices.",
    solution: "Photos and clear groups bring similar items together.",
    value: "People can go straight to gifts or browse popular picks.",
    capabilities: [
      "Featured collection & category-led homepage",
      "Full product catalogue by category",
      "\"Popular Picks\" bestseller section",
      "Customer testimonials & brand story",
      "WhatsApp enquiry and contact",
    ],
    images: [
      { src: "/paper-museum-hero.jpg", alt: "Paper Museum homepage hero — featured stationery collection", width: 1400, height: 875 },
      { src: "/paper-museum-products.jpg", alt: "Paper Museum product catalogue organized by category", width: 1440, height: 900 },
      { src: "/paper-museum-story.jpg", alt: "Paper Museum brand values section — Crafted for Perfection", width: 1440, height: 600 },
      { src: "/paper-museum-picks.jpg", alt: "Paper Museum Popular Picks bestseller section", width: 1400, height: 875 },
    ],
    liveUrl: "https://paper-musium.vercel.app",
    ctaLabel: "View Live Website",
  },
  {
    slug: "privet-jets",
    visitorSteps: ["See the fleet", "Compare three aircraft", "Look inside a cabin", "Open a flight request", "Send trip details"],
    category: "websites",
    title: "Privet Jets",
    type: "Private Aviation · Charter Membership Website",
    oneLiner: "Travellers can plan a private flight.",
    status: "live",
    statusLabel: "Live Project",
    businessContext: "The charter team helps people choose an aircraft.",
    challenge: "A traveller wants to see what a flight feels like.",
    solution: "Photos show the cabins and a clear link opens a request.",
    value: "Travellers can share their plans with the team.",
    capabilities: [
      "Cinematic full-motion hero",
      "Fleet showcase — three aircraft with dedicated detail pages",
      "Membership-style flight request flow",
      "Concierge enquiry form",
      "Client trust section and press mentions",
    ],
    images: [
      { src: "/privet-jets-hero.jpg", alt: "Privet Jets homepage hero — private jet in flight above the clouds", width: 1440, height: 900 },
      { src: "/privet-jets-manifesto.jpg", alt: "Privet Jets brand positioning — Private Access, Open Horizons", width: 1400, height: 632 },
      { src: "/privet-jets-fleet.jpg", alt: "Privet Jets fleet showcase — three aircraft presented as a curated collection", width: 1400, height: 1021 },
      { src: "/privet-jets-booking.jpg", alt: "Privet Jets flight request form", width: 1400, height: 778 },
    ],
    liveUrl: "https://privet-jet.vercel.app",
    ctaLabel: "View Live Website",
  },
  {
    slug: "sweet-dishes",
    visitorSteps: ["See the dining room", "Open the menu", "Compare dishes", "Choose a dining option", "Request a table"],
    category: "websites",
    title: "Sweet Dishes",
    type: "Fine Dining · Restaurant Website",
    oneLiner: "Guests get a feel for the restaurant.",
    status: "live",
    statusLabel: "Live Project",
    businessContext: "Sweet Dishes brings food and atmosphere together.",
    challenge: "Guests want to see what is on the menu.",
    solution: "The site pairs food photos with a simple menu.",
    value: "Guests can pick a dish and plan a visit.",
    capabilities: [
      "Dark, atmosphere-led homepage",
      "Philosophy & Executive Chef feature",
      "Nine-course tasting menu journey",
      "Signature Selections showcase",
      "Private VIP dining path",
      "Reservation flow with VIP enquiry path",
    ],
    images: [
      { src: "/sweet-dishes-hero.jpg", alt: "Sweet Dishes homepage hero — dark, atmospheric restaurant interior", width: 1440, height: 900 },
      { src: "/sweet-dishes-philosophy.jpg", alt: "Sweet Dishes philosophy section featuring the executive chef", width: 1400, height: 826 },
      { src: "/sweet-dishes-tasting.jpg", alt: "Sweet Dishes tasting menu section with a plated signature dish", width: 1440, height: 900 },
      { src: "/sweet-dishes-menu.jpg", alt: "Sweet Dishes Signature Selections menu grid", width: 1400, height: 875 },
      { src: "/sweet-dishes-vip.jpg", alt: "Sweet Dishes Inner Circle VIP private dining section", width: 1400, height: 632 },
    ],
    liveUrl: "https://restaurants-vert-six.vercel.app",
    ctaLabel: "View Live Website",
  },
  {
    slug: "blueice",
    visitorSteps: ["Find the homestay", "View rooms", "Explore nearby trips", "Contact the host", "Ask about dates"],
    category: "websites",
    title: "Lakhey Lachen Homestay",
    type: "Himalayan Hospitality · Homestay Website",
    oneLiner: "Guests can picture their stay.",
    status: "live",
    statusLabel: "Live Project",
    businessContext: "The family runs a homestay in Munsong, Kalimpong.",
    challenge: "Guests want to see the rooms, views and nearby places.",
    solution: "The family shares photos and a direct way to ask about dates.",
    value: "Guests can talk to their host and plan their trip.",
    capabilities: [
      "Destination-led homepage with real location & elevation storytelling",
      "Dedicated Stays, Experiences, Our Story and Contact pages",
      "Curated experience showcase (sunrise views, bonfire evenings, tea garden trails, mountain waterfalls)",
      "Direct WhatsApp and phone inquiry",
      "Bilingual navigation (English / Bengali)",
    ],
    images: [
      {
        src: "/blueice-hero.jpg",
        alt: "BlueIce Lakhey Lachen Homestay homepage hero — Himalayan mountain view at sunrise with reservation panel",
        width: 1800,
        height: 1013,
        caption: "The homepage hero — the first impression a visitor gets.",
        blurDataURL: "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAJABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAgMEBf/EAB8QAAICAgEFAAAAAAAAAAAAAAECAAMRExIUMTJBgf/EABUBAQEAAAAAAAAAAAAAAAAAAAEC/8QAFhEBAQEAAAAAAAAAAAAAAAAAABIB/9oADAMBAAIRAxEAPwDFrNOpWNIb73h7qVDHp1C4GRyxIKfcTb5QnFU//9k=",
      },
      {
        src: "/blueice-business-need.jpg",
        alt: "BlueIce destination storytelling section — Slow Down, You've Reached the Ridge, with elevation and location detail",
        width: 1600,
        height: 1158,
        caption: "How the site communicates the destination and atmosphere.",
        blurDataURL: "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAMABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAEG/8QAHxABAAICAgIDAAAAAAAAAAAAAQIDABESIQQxQVFx/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAH/xAAVEQEBAAAAAAAAAAAAAAAAAAAAAf/aAAwDAQACEQMRAD8Aysa2ZHgLKToPvG+ZRVTVKLQ12nXc17/MBzkAcnQ7D4Ms7Z2yZTdr7yFj/9k=",
      },
      {
        src: "/blueice-stay.jpg",
        alt: "BlueIce Stays page hero — A Cedar Sanctuary, Wrapped in Mountain Silence",
        width: 1600,
        height: 679,
        caption: "The Stays page — how the accommodation itself is presented.",
        blurDataURL: "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAHABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAdEAACAgEFAAAAAAAAAAAAAAABAgADESEiMkFh/8QAFAEBAAAAAAAAAAAAAAAAAAAAAf/EABYRAQEBAAAAAAAAAAAAAAAAAAEAEf/aAAwDAQACEQMRAD8Amq7lrTgrNjvMWOj1bwS590ERBVkMv//Z",
      },
      {
        src: "/blueice-story.jpg",
        alt: "BlueIce \"Not a Hotel. A Home That Remembers You\" section — the property's philosophy and identity",
        width: 1600,
        height: 887,
        caption: "The Story section — how the site communicates the homestay's identity.",
        blurDataURL: "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAJABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAECBv/EABwQAAICAgMAAAAAAAAAAAAAAAABAhESIkFhgf/EABQBAQAAAAAAAAAAAAAAAAAAAAL/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwDLxUK2ck+hPHi/SQAT/9k=",
      },
      {
        src: "/blueice-contact.jpg",
        alt: "BlueIce Contact page hero — A Seat by the Fire, Always Waiting for You",
        width: 1600,
        height: 679,
        caption: "The Contact page — how a visitor moves toward a direct inquiry.",
        blurDataURL: "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAHABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIG/8QAHBAAAQUBAQEAAAAAAAAAAAAAEQABAgMSFCIx/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABcRAQEBAQAAAAAAAAAAAAAAAAEAAiH/2gAMAwEAAhEDEQA/AM/11tXiuAk49D4rlzvmy2WpAgOERFWZ5f/Z",
      },
    ],
    highlights: [
      {
        label: "Owner-Controlled Content",
        text: "Behind the public experience is a content system the owner manages directly — stays, photos and property information can be kept current without waiting on a developer for every small change.",
      },
      {
        label: "A Direct Line To The Host",
        text: "The site connects a visitor straight into a WhatsApp or phone conversation with the host — as the site itself puts it: \"no middlemen, no automated portals, just personal Sikkim warmth from the moment you inquire.\"",
      },
    ],
    liveUrl: "https://blueices-v2.vercel.app",
    ctaLabel: "View Live Website",
    skipApproachVisual: true,
  },

  // ---------------------------------------------------------------------
  // 02 — WEBSITES + CUSTOM APPLICATIONS
  // ---------------------------------------------------------------------
  {
    slug: "rongdhonu",
    category: "websites-apps",
    title: "Rongdhonu Operating System",
    type: "Cultural Organization · Public Website + Internal Management System",
    oneLiner: "Artists reach a wider audience.",
    status: "live",
    statusLabel: "Live Project",
    businessContext: "Rongdhonu runs art shows.",
    challenge: "The team uses each picture in several places.",
    solution: "One gallery holds the art and artist details.",
    value: "Visitors can explore each show online.",
    capabilities: [
      "Public gallery, exhibitions & artist showcase",
      "Member management",
      "Artist portal & artwork catalogue",
      "Exhibition workflow tools",
      "Administrative dashboard & archive",
    ],
    images: [
      { src: "/rongdhonu-public-website.png", alt: "Rongdhonu public website and gallery", width: 1904, height: 953 },
      { src: "/rongdhonu-dashboard.png", alt: "Rongdhonu administrative dashboard for managing members, artists and exhibitions", width: 1920, height: 946 },
    ],
    liveUrl: "https://rong-dhonu.vercel.app/en",
    ctaLabel: "View Live Experience",
  },

  // ---------------------------------------------------------------------
  // 03 — CUSTOM APPLICATIONS
  // ---------------------------------------------------------------------
  {
    slug: "agencyos",
    category: "applications",
    title: "AgencyOS",
    type: "Custom Business Operations Platform",
    oneLiner: "The team sees each job in one place.",
    status: "live",
    statusLabel: "Live Project",
    businessContext: "AgencyOS brings the studio’s work together.",
    challenge: "Teams check several tools to plan the day.",
    solution: "One view connects clients, tasks and bills.",
    value: "The next task is clear.",
    capabilities: [
      "Client & contract management",
      "Project workspace & task tracking",
      "Invoicing & proposals",
      "Team messaging & file sharing",
      "Centralized reporting dashboard",
    ],
    images: [
      { src: "/agencyos-dashboard.png", alt: "AgencyOS unified dashboard", width: 1906, height: 953 },
      { src: "/agencyos-client-redacted.png", alt: "AgencyOS client and contract management", width: 1920, height: 948 },
      { src: "/agencyos-projects.png", alt: "AgencyOS project management and delivery", width: 1920, height: 948 },
    ],
    liveUrl: "https://agency-application-fckg.vercel.app",
    ctaLabel: "Explore The System",
  },

  // ---------------------------------------------------------------------
  // 04 — AUTOMATIONS
  // ---------------------------------------------------------------------
  {
    slug: "lead-routing",
    category: "automation",
    title: "Who calls the buyer back?",
    type: "Sales requests",
    oneLiner: "Buyers reach the right person sooner.",
    status: "concept",
    statusLabel: "Internal Demonstration",
    businessContext: "This studio demo follows a new sales request.",
    challenge: "People send questions throughout the day. A team member reads each message to see who can help.",
    solution: "Chat asks what the buyer needs and when. A team member gets the details in one place.",
    value: "The team can start with the buyer’s main question.",
    capabilities: [
      "Read new messages",
      "Collect dates and contact details",
      "Check timing and budget",
      "Save to the customer list",
      "Notify the sales team",
    ],
    images: [],
    liveUrl: null,
  },
];

export function getCategoryMeta(id: TransformationCategory): TransformationCategoryMeta {
  const meta = transformationCategories.find((c) => c.id === id);
  if (!meta) throw new Error(`Unknown transformation category: ${id}`);
  return meta;
}

export function getEntriesByCategory(id: TransformationCategory): TransformationEntry[] {
  return transformationEntries.filter((e) => e.category === id);
}

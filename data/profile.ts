/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, projects and timelines —
 * every section of the site reads from here.
 */

export const profile = {
  name: "Shaik Dawood Ahmed",
  shortName: "Dawood",
  photo: "/dawood.jpg",
  firstName: "DAWOOD",
  lastName: "AHMED",
  location: "Bengaluru, India",
  timelineRef: "BLR-2019-SDA",
  email: "dawoodshaik21m@gmail.com",
  linkedin: "https://www.linkedin.com/in/dawood9133",
  linkedinHandle: "in/dawood9133",
  // Add a phone / WhatsApp number here if you want it shown publicly, e.g. "+91 9XXXXXXXXX"
  phone: "",
  roles: [
    "Ops Team Lead",
    "Event Manager",
    "Video Editor",
    "Graphic Designer",
    "Photo Editor",
    "Social Media Manager",
    "PR Strategist",
  ],
};

export type VariantKey = "operator" | "creator";

export const variants: Record<
  VariantKey,
  { label: string; code: string; hours: string; title: string; summary: string }
> = {
  operator: {
    label: "The Operator",
    code: "VARIANT 01",
    hours: "09:00 – 17:00",
    title: "Team Lead, Onboarding & Operations @ Pazcare",
    summary:
      "6+ years across InsurTech, B2B SaaS, customer operations and relationship management. I lead a 5-member onboarding team, run end-to-end client onboarding and policy operations, and turn messy workflows into clean, fast, escalation-free journeys.",
  },
  creator: {
    label: "The Creator",
    code: "VARIANT 02",
    hours: "17:00 onwards",
    title: "Events · Video · Design · Photo · Social · PR",
    summary:
      "When the workday ends, the second shift starts. I plan and run events, cut videos that hold attention, design graphics, retouch photos, manage social media for brands and handle PR. Same discipline as the day job, pointed at stories.",
  },
};

export const stats = [
  { value: 6, suffix: "+", label: "years in operations" },
  { value: 2500, suffix: "+", label: "onboarding journeys delivered" },
  { value: 50, suffix: "%", label: "faster onboarding (2 days → 1)" },
  { value: 100, suffix: "%", label: "escalations resolved" },
  { value: 15, prefix: "₹", suffix: "Cr+", label: "in client accounts managed" },
  { value: 5, suffix: "", label: "people on the team I lead" },
];

export type CareerEntry = {
  company: string;
  role: string;
  period: string;
  /** Year the branch started, shown on the timeline node. */
  year: string;
  /** One line describing this nexus event. */
  nexus: string;
  place?: string;
  tag: string;
  current?: boolean;
  points: string[];
};

export const career: CareerEntry[] = [
  {
    company: "Pazcare",
    year: "2023",
    nexus: "Stepped into leadership: took the onboarding desk at an InsurTech and made it twice as fast.",
    role: "Team Lead, Onboarding & Operations",
    period: "Nov 2023 – Present",
    place: "Bengaluru",
    tag: "InsurTech",
    current: true,
    points: [
      "Lead and mentor a 5-member onboarding team: workflow, performance, quality and priorities.",
      "Own 2,500+ client onboarding journeys from first data intake to final Go-Live.",
      "Cut onboarding TAT from 2 days to 1 day through workflow redesign and tighter coordination.",
      "100% escalation resolution by owning complex client issues through cross-functional closure.",
      "Manage client accounts worth ₹15+ crore; run kickoff calls for premium & enterprise clients.",
      "Partner with Engineering to automate repetitive onboarding workflows and cut manual effort.",
      "Oversee policy additions, deletions, endorsements, coverage changes and insurer reconciliation.",
    ],
  },
  {
    company: "FloBiz · myBillBook",
    year: "2023",
    nexus: "Crossed into B2B SaaS: product onboarding, data migrations, early-churn defence.",
    role: "Senior Onboarding Specialist",
    period: "Jan 2023 – Nov 2023",
    tag: "B2B SaaS",
    points: [
      "Delivered personalised product onboarding and training for retail, wholesale and distribution businesses.",
      "Ran secure data migrations from Excel, Tally and other software; fixed early technical issues.",
      "Worked with Product and CS on onboarding bottlenecks to drive adoption and reduce early churn.",
    ],
  },
  {
    company: "Udaan",
    year: "2021",
    nexus: "Scaled up: ran a full support operation for a B2B commerce marketplace.",
    role: "Senior Customer Service Manager",
    period: "Oct 2021 – Nov 2022",
    tag: "B2B Commerce",
    points: [
      "Owned daily support operations and ticket pipelines: SLA, FCR, CSAT and turnaround time.",
      "Handled escalations on B2B payments, credit terms, shipments, inventory and fulfilment.",
      "Worked with logistics, warehousing, category and tech teams to fix systemic issues.",
    ],
  },
  {
    company: "NoBroker.com",
    year: "2021",
    nexus: "Branched into relationships: premium accounts, negotiations, targets.",
    role: "Relationship Manager",
    period: "Mar 2021 – Sep 2021",
    tag: "PropTech",
    points: [
      "Managed premium client accounts, property visits and negotiations.",
      "Drove conversions against monthly and quarterly targets while keeping renewals and referrals high.",
    ],
  },
  {
    company: "Cogent E Services",
    year: "2019",
    nexus: "Timeline origin: insurance verification under IRDAI guidelines.",
    role: "Authorized Insurance Verifier",
    period: "Jul 2019 – Dec 2020",
    tag: "Insurance",
    points: [
      "Verified KYC, policy terms and premiums for Axis Bank customers under IRDAI tele-calling guidelines.",
      "Handled renewals, endorsements and service requests with a first-call-resolution focus.",
    ],
  },
];

export const education = {
  degree: "Bachelor of Commerce in Computer Application",
  school: "Acharya Nagarjuna University",
  period: "Jul 2020 – Dec 2023",
};

export const awards = [
  { title: "Maverick Certificate of Achievement", org: "Pazcare", date: "Jul 2025" },
  { title: "Certificate of Appreciation", org: "Pazcare", date: "May 2025" },
  { title: "Focus on Delivering Results", org: "FloBiz", date: "Nov 2023" },
];

export type ServiceKey = "events" | "video" | "design" | "photo" | "social" | "pr";

/**
 * The creative "side-hustle" universes.
 * Tools are a starting point — edit them to match the exact software used.
 */
export const services: {
  key: ServiceKey;
  name: string;
  universe: string;
  blurb: string;
  deliverables: string[];
  tools: string[];
}[] = [
  {
    key: "events",
    name: "Event Management",
    universe: "U-01",
    blurb:
      "Concept to curtain call: planning, vendors, run-of-show and on-ground execution, with the calm of someone who runs operations for a living.",
    deliverables: ["Event planning", "Vendor coordination", "Run-of-show", "On-ground execution"],
    tools: ["Notion", "Google Sheets", "WhatsApp Ops"],
  },
  {
    key: "video",
    name: "Video Editing",
    universe: "U-02",
    blurb:
      "Reels, event after-movies, brand films and talking-head edits. Paced for retention, cut on the beat, graded to feel premium.",
    deliverables: ["Reels & shorts", "Event after-movies", "Brand films", "Colour & sound"],
    tools: ["Premiere Pro", "After Effects", "CapCut"],
  },
  {
    key: "design",
    name: "Graphic Design",
    universe: "U-03",
    blurb:
      "Posters, social creatives, decks and brand kits that stay consistent across every post and every screen.",
    deliverables: ["Social creatives", "Posters & flyers", "Brand kits", "Pitch decks"],
    tools: ["Photoshop", "Illustrator", "Canva"],
  },
  {
    key: "photo",
    name: "Photo Editing",
    universe: "U-04",
    blurb:
      "Retouching, colour grading and batch edits for events, portraits and products. Natural, clean, on-brand.",
    deliverables: ["Retouching", "Colour grading", "Batch event edits", "Product photos"],
    tools: ["Lightroom", "Photoshop", "Snapseed"],
  },
  {
    key: "social",
    name: "Social Media Marketing",
    universe: "U-05",
    blurb:
      "Content calendars, posting, community and growth, handled end to end like an operations pipeline, with numbers reviewed every week.",
    deliverables: ["Content calendar", "Account management", "Community", "Insights & reporting"],
    tools: ["Meta Business Suite", "Instagram", "LinkedIn"],
  },
  {
    key: "pr",
    name: "Public Relations",
    universe: "U-06",
    blurb:
      "Story angles, press outreach, launch announcements and reputation care, so the right people hear the right story.",
    deliverables: ["Press outreach", "Launch comms", "Media relations", "Reputation care"],
    tools: ["Press kits", "Media lists", "Email outreach"],
  },
];

/**
 * Each creative service is paired with one Infinity Stone.
 * `color` is the stone's core colour, `glow` its light edge (used for highlights and glows).
 */
export type StoneKey = "space" | "reality" | "soul" | "time" | "power" | "mind";

export const stones: Record<
  ServiceKey,
  { key: StoneKey; name: string; color: string; glow: string; power: string; sides: number; stretch: number }
> = {
  events: {
    key: "space",
    name: "Space Stone",
    color: "#2f7bff",
    glow: "#9cc9ff",
    power: "Bends space. Venues, vendors and two hundred guests end up exactly where they should be.",
    sides: 6,
    stretch: 1,
  },
  video: {
    key: "reality",
    name: "Reality Stone",
    color: "#e3263b",
    glow: "#ff9aa5",
    power: "Rewrites reality one cut at a time. Raw footage goes in, a story comes out.",
    sides: 10,
    stretch: 0.82,
  },
  design: {
    key: "soul",
    name: "Soul Stone",
    color: "#ff7a1a",
    glow: "#ffc48f",
    power: "Finds the soul of a brand and keeps it the same on every poster, post and slide.",
    sides: 12,
    stretch: 1.18,
  },
  photo: {
    key: "time",
    name: "Time Stone",
    color: "#21b45c",
    glow: "#9df0bd",
    power: "Freezes a moment, then fixes the light, the colour and the stray hair in it.",
    sides: 8,
    stretch: 1,
  },
  social: {
    key: "power",
    name: "Power Stone",
    color: "#8b3dff",
    glow: "#cfa8ff",
    power: "Raw amplification. Calendars, consistency and community turn a quiet account into a loud one.",
    sides: 8,
    stretch: 1.3,
  },
  pr: {
    key: "mind",
    name: "Mind Stone",
    color: "#f5c400",
    glow: "#fff08a",
    power: "Changes how people think about you. The right story, to the right people, at the right time.",
    sides: 6,
    stretch: 1.35,
  },
};

/**
 * Case files for the showcase grid.
 * These are SAMPLE SLOTS describing the kind of work offered — replace each one
 * with a real project (title, summary, link, and optionally an image in /public/work).
 */
export const caseFiles: {
  id: string;
  category: ServiceKey;
  title: string;
  summary: string;
  meta: string;
  link?: string;
  image?: string;
}[] = [
  { id: "CF-101", category: "events", title: "Corporate Offsite", summary: "End-to-end planning and on-ground management for a team offsite: venue, agenda, vendors and run-of-show.", meta: "Planning · Execution" },
  { id: "CF-102", category: "events", title: "Community Meetup", summary: "Hosting, logistics and promotion for a community meetup, from invite list to post-event recap.", meta: "Logistics · Promotion" },
  { id: "CF-201", category: "video", title: "Event After-Movie", summary: "A fast-paced recap film cut from multi-camera event footage, synced to music.", meta: "Edit · Grade · Sound" },
  { id: "CF-202", category: "video", title: "Reels Series", summary: "A series of short-form vertical videos built for retention: hooks, captions, motion text.", meta: "Short-form · Motion" },
  { id: "CF-301", category: "design", title: "Brand Kit", summary: "Logo usage, colour palette, type and social templates for a consistent brand look.", meta: "Identity · Templates" },
  { id: "CF-302", category: "design", title: "Event Poster Set", summary: "Poster, stories and banner set for an event launch across print and social.", meta: "Print · Social" },
  { id: "CF-401", category: "photo", title: "Event Photo Edit", summary: "Batch colour grading and selective retouching for a full event shoot.", meta: "Batch · Retouch" },
  { id: "CF-402", category: "photo", title: "Product Shots", summary: "Clean background, colour-accurate product imagery for social and catalogues.", meta: "Product · Clean-up" },
  { id: "CF-501", category: "social", title: "Account Growth Sprint", summary: "Content calendar, posting cadence and engagement routine for a brand account.", meta: "Strategy · Management" },
  { id: "CF-502", category: "social", title: "Launch Campaign", summary: "Teasers, launch-day posts and follow-ups coordinated across platforms.", meta: "Campaign · Analytics" },
  { id: "CF-601", category: "pr", title: "Launch Announcement", summary: "Press note, media list and outreach for a product or event launch.", meta: "Press · Outreach" },
  { id: "CF-602", category: "pr", title: "Founder Story", summary: "Story angle, narrative and placements to build a founder's public profile.", meta: "Narrative · Media" },
];

export const skills = {
  operations: [
    "Team Leadership",
    "Client Onboarding",
    "Insurance Ops",
    "B2B SaaS",
    "Workflow Design",
    "Escalations",
    "CRM",
    "Policy Admin",
    "Endorsements",
    "Reconciliation",
    "QA",
    "SLA / TAT",
    "Automation",
  ],
  creative: [
    "Event Mgmt",
    "Video Editing",
    "Graphic Design",
    "Photo Editing",
    "Social Media",
    "PR",
    "Storytelling",
    "Content Strategy",
  ],
};

// Footer credit for the person who built this site.
export const credit = {
  name: "Nitin Arya",
  links: [
    { emoji: "🌐", label: "Portfolio", href: "https://nitin-portfolio-mauve.vercel.app" },
    { emoji: "🐙", label: "GitHub", href: "https://github.com/nitinarya1" },
  ],
};

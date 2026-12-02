// Everything brand-, owner- or account-specific lives here.
// Change a value, rebuild, and the whole site follows.

export const site = {
  name: "PickedForWork",
  domain: "pickedforwork.com",
  url: "https://pickedforwork.com",
  tagline: "AI tools picked for one job at a time",
  description:
    "Plain, dated comparisons of AI tools for small businesses, developers, realtors, accountants, teachers and meeting-heavy teams. Every price has a checked-on date and a source.",
  locale: "en_US",
  contactEmail: "hello@pickedforwork.com",
  // Fill these in once the accounts exist. Empty = feature switched off.
  adsenseClient: "", // e.g. "ca-pub-1234567890123456"
  ga4Id: "", // e.g. "G-XXXXXXXXXX"
  author: {
    slug: "amit",
    name: "Amit",
    role: "Founder and editor",
    bio: "Amit runs ZeeTech, a product studio in Dhaka that builds web apps, AI agents and automation for clients. He has an MSc in Computer Science and Engineering from Jahangirnagar University and spends his working week inside the tools this site compares.",
    company: "ZeeTech",
    companyUrl: "https://zeetech.bd",
    linkedin: "https://www.linkedin.com/in/amitzeetech",
  },
} as const;

export type HubSlug =
  | "ai-tools-for-small-business"
  | "ai-coding-assistants"
  | "ai-meeting-assistants"
  | "ai-tools-for-realtors"
  | "ai-tools-for-accountants"
  | "ai-tools-for-teachers";

export type Hub = {
  slug: HubSlug;
  name: string;
  short: string;
  audience: string;
  intro: string;
  accent: string; // block colour for cards, covers and hub banners
  ink: string; // text colour that reads on the accent block
  icon: "briefcase" | "code" | "video" | "house" | "calculator" | "graduation-cap";
  job: string; // how the tool finder names this reader: "I'm a ___"
};

export const hubs: Hub[] = [
  {
    slug: "ai-tools-for-small-business",
    name: "AI tools for small business",
    short: "Small business",
    audience: "Owners and solo operators running sales, support and admin themselves.",
    intro:
      "Tools that take repeat work off a small team: answering customers, writing offers, chasing follow-ups and keeping the books tidy. Each pick says what it costs at your size, not at enterprise scale.",
    accent: "#FF8A3D",
    ink: "#2B1300",
    icon: "briefcase",
    job: "small business owner",
  },
  {
    slug: "ai-coding-assistants",
    name: "AI coding assistants",
    short: "Coding",
    audience: "Developers, indie hackers and people building their first app.",
    intro:
      "Editors, agents and app builders compared on the jobs people actually give them: fixing a bug, adding a feature to an existing codebase, or turning a prompt into a working app.",
    accent: "#2F6BFF",
    ink: "#FFFFFF",
    icon: "code",
    job: "developer",
  },
  {
    slug: "ai-meeting-assistants",
    name: "AI meeting assistants",
    short: "Meetings",
    audience: "Remote teams, founders and sales reps who live on calls.",
    intro:
      "Note-takers compared on what matters after the call: how accurate the transcript is, whether a bot joins, how many free minutes you really get, and where the notes end up.",
    accent: "#FFD23F",
    ink: "#2B2100",
    icon: "video",
    job: "remote or sales team member",
  },
  {
    slug: "ai-tools-for-realtors",
    name: "AI tools for realtors",
    short: "Realtors",
    audience: "Solo agents and small brokerages.",
    intro:
      "Listing copy, lead follow-up, virtual staging and CRM help, judged on whether they save an agent time this week without breaking MLS or fair-housing rules.",
    accent: "#3CCFB4",
    ink: "#04302A",
    icon: "house",
    job: "realtor",
  },
  {
    slug: "ai-tools-for-accountants",
    name: "AI tools for accountants",
    short: "Accountants",
    audience: "Bookkeepers, solo accountants and small firms.",
    intro:
      "Receipt capture, categorisation, invoice chasing and client communication. We compare tools and workflows only; nothing here is tax or financial advice.",
    accent: "#C6F432",
    ink: "#1B1464",
    icon: "calculator",
    job: "accountant or bookkeeper",
  },
  {
    slug: "ai-tools-for-teachers",
    name: "AI tools for teachers",
    short: "Teachers",
    audience: "K-12 and college teachers.",
    intro:
      "Lesson planning, levelled reading, quiz building and feedback, compared on free limits, classroom privacy and how well they fit into Google Classroom or your LMS.",
    accent: "#FF8FB1",
    ink: "#3A0A1C",
    icon: "graduation-cap",
    job: "teacher",
  },
];

export const hubBySlug = (slug: string) => hubs.find((h) => h.slug === slug);

export const formats = {
  pillar: "Pillar guide",
  "head-to-head": "Head-to-head",
  "best-for": "Best for the job",
  "how-to": "How-to",
  "free-picks": "Free picks",
  templates: "Templates",
} as const;

export type FormatKey = keyof typeof formats;

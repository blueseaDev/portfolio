/**
 * Site-wide profile content.
 *
 * Everything personal on the site is driven from the files in `src/content/`.
 * Replace the placeholder values below with your own details.
 */

/** Contact email, shown in the contact section and linked as Gmail. */
const email = "homeguard2222@gmail.com";
/** Telegram username, without the @. Replace with yours. */
const telegram = "your_handle";

export const site = {
  name: "Omon Fazilov",
  firstName: "Omon",
  initials: "OF",
  role: "Senior Full-Stack Engineer",
  yearsOfExperience: 12,
  careerStartYear: 2014,
  location: "Tashkent, Uzbekistan",
  /** IANA time zone, used for the live local-time readout. */
  timeZone: "Asia/Tashkent",
  email,
  telegram,
  /** Canonical URL. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** Optional link to a CV/résumé (e.g. "/cv.pdf" placed in /public). Leave empty to hide. */
  resumeUrl: "",

  availability: {
    open: true,
    label: "Available for senior & staff roles — early 2027",
  },

  description:
    "Senior full-stack engineer with 12 years of experience designing, building and scaling web products — from database schema to pixel-perfect interfaces.",

  intro:
    "I'm a senior full-stack engineer who has spent the last 12 years turning ambiguous problems into fast, well-tested products. I work across the stack — TypeScript, React and Next.js up front; Node.js, Go and PostgreSQL behind it — and I care just as much about the team and the codebase I leave behind.",

  /** Hero headline: the first line is white, the second red. */
  heroTitle: ["Dependable software,", "from database to pixel."],
  /** Bold line under the hero headline. */
  heroLead: "Turning ambiguous problems into fast, well-tested products.",
  /** Short supporting line under the lead. */
  heroDetail: "TypeScript, React and Next.js up front. Node.js, Go and PostgreSQL behind it.",

  about: [
    "I started out building websites for local businesses and never stopped being curious about what happens after you hit deploy. Since then I've worked in agencies, scale-ups and regulated industries — fintech, healthcare and logistics — usually at the point where a product has found its market and the software needs to grow up quickly.",
    "These days I split my time between hands-on engineering and technical leadership: shaping architecture, untangling legacy systems, setting up the paved roads that let teams ship safely, and mentoring engineers into their next role.",
    "Outside of work you'll find me running along the river, tinkering with keyboards, or reading about distributed systems failures so I don't have to cause them myself.",
  ],

  stats: [
    { value: "12+", label: "Years shipping production software" },
    { value: "30+", label: "Products launched end to end" },
    { value: "4", label: "Industries — fintech, health, logistics, platform" },
    { value: "20+", label: "Engineers hired & mentored" },
  ],

  currently: [
    { label: "Focus", value: "Platform & product engineering" },
    { label: "Open to", value: "Senior / Staff / Lead roles, remote or hybrid" },
    { label: "Exploring", value: "Local-first sync, edge data, AI-assisted tooling" },
  ],

  /** Links in the contact section and the footer. Icons are matched by label in icons.tsx. */
  socials: [
    { label: "GitHub", href: "https://github.com/", handle: "@your-handle" },
    { label: "Gmail", href: `mailto:${email}`, handle: email },
    { label: "Telegram", href: `https://t.me/${telegram}`, handle: `@${telegram}` },
  ],

  nav: [
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "stack", label: "Stack" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],
} as const;

export type Social = (typeof site.socials)[number];

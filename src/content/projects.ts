import type { CategoryId } from "./categories";

/**
 * Case studies. Each project gets a card in the Work section and its own page at
 * /work/[slug].
 *
 * SAMPLE CONTENT: these projects are placeholders written to show the layout. Replace
 * them with your own work (titles, numbers and descriptions) before publishing.
 *
 * - `categories` decides which workspace tabs show the project (see `categories.ts`).
 * - `stack` lists the skills used; a skill card links to projects whose `stack`
 *   contains exactly the same name.
 */

export type ProjectVisual =
  | "store"
  | "dashboard"
  | "mobile"
  | "phones"
  | "chart"
  | "terminal"
  | "components"
  | "timeline"
  | "network"
  | "game"
  | "hex";

/** Lines for the "terminal" illustration. */
export type TerminalArt = {
  title: string;
  command: string;
  rows: { mark: string; key: string; value: string; meta?: string }[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  industry: string;
  year: string;
  role: string;
  duration: string;
  team: string;
  categories: CategoryId[];
  /** Accent colour used by the project's illustration. */
  color: string;
  visual: ProjectVisual;
  terminal?: TerminalArt;
  /** Skills used on the project. */
  stack: string[];
  metrics: { value: string; label: string }[];
  links?: { live?: string; repo?: string };
  context: string;
  challenge: string;
  approach: { title: string; body: string }[];
  architecture: string[];
  outcome: string[];
};

export const projects: Project[] = [
  {
    slug: "tradepost",
    title: "Tradepost",
    tagline: "A multi-vendor marketplace for 2,400 independent sellers.",
    summary:
      "Built the storefront, seller tools and payments platform for a marketplace of independent makers, with split payouts, fast search and a checkout that converts on mobile.",
    industry: "Marketplace",
    year: "2024",
    role: "Lead Full-Stack Engineer",
    duration: "16 months",
    team: "6 engineers, 2 designers",
    categories: ["web", "commerce", "backend", "ui-ux"],
    color: "#ff3b30",
    visual: "store",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Redis", "Stripe Connect", "Elasticsearch", "Figma"],
    metrics: [
      { value: "+34%", label: "mobile checkout conversion" },
      { value: "2,400", label: "active sellers" },
      { value: "120 ms", label: "median search response" },
    ],
    context:
      "The marketplace had outgrown a hosted store builder. Sellers were paid out by hand each week, search results were poor, and most shoppers abandoned checkout on their phones.",
    challenge:
      "Move every seller, product and order to a new platform without a sales freeze, automate split payments, and make the shopping experience feel as quick as the big retailers.",
    approach: [
      {
        title: "Server-rendered storefront",
        body: "Next.js pages render on the server and are cached at the edge, so product and category pages load quickly even on slow mobile connections.",
      },
      {
        title: "Payments that pay sellers automatically",
        body: "Stripe Connect handles each seller's account, split payments and payouts, with a ledger in PostgreSQL that reconciles every order.",
      },
      {
        title: "Search that understands shoppers",
        body: "Elasticsearch with synonyms, typo tolerance and filters, tuned weekly against real search logs.",
      },
    ],
    architecture: [
      "Seller dashboard and storefront share one design system built in Figma and React.",
      "Order events processed by background workers with retries and dead-letter queues.",
      "Redis caches for carts, sessions and hot product data.",
    ],
    outcome: [
      "Mobile checkout conversion rose 34% in the first quarter.",
      "Seller payouts went from a weekly manual job to automatic daily transfers.",
      "Search-driven revenue roughly doubled within six months.",
    ],
  },
  {
    slug: "ledgerline",
    title: "Ledgerline",
    tagline: "Real-time reconciliation for a payments platform moving $2.4B a year.",
    summary:
      "Replaced a nightly batch process with an event-driven ledger that matches transactions across banks and card processors in seconds, plus a web console and analytics for the finance team.",
    industry: "Fintech",
    year: "2023",
    role: "Principal Engineer · Tech lead",
    duration: "14 months",
    team: "7 engineers, 1 designer, 1 PM",
    categories: ["web", "backend", "data-ai"],
    color: "#f97316",
    visual: "dashboard",
    stack: ["TypeScript", "Next.js", "React", "Go", "gRPC", "PostgreSQL", "Kafka", "Python", "dbt"],
    metrics: [
      { value: "−78%", label: "manual reconciliation time" },
      { value: "< 4 s", label: "p95 match latency" },
      { value: "99.99%", label: "uptime over 12 months" },
    ],
    context:
      "The finance team reconciled every transaction by hand each morning using exports from six providers. As volume tripled, discrepancies were routinely found a week late.",
    challenge:
      "Build a system of record that ingests very different provider data, guarantees exactly-once accounting and earns the trust of a non-technical team — without pausing the business.",
    approach: [
      {
        title: "Double-entry ledger at the core",
        body: "Every movement of money is an immutable, balanced journal entry in PostgreSQL. Corrections are new entries, never edits, which made audits simple.",
      },
      {
        title: "Streaming ingestion with replay",
        body: "Provider adapters publish to Kafka; any day can be replayed exactly, which turned risky data fixes into routine work.",
      },
      {
        title: "Analytics the team can trust",
        body: "dbt models in Python and SQL turn ledger data into daily reports and anomaly alerts, shown in a Next.js console.",
      },
    ],
    architecture: [
      "Matching engine in Go, talking to other services over gRPC.",
      "Outbox pattern for reliable events from PostgreSQL to Kafka.",
      "Property-based tests asserting that every entry balances.",
    ],
    outcome: [
      "Manual reconciliation time fell by 78%.",
      "Discrepancies are now found within minutes instead of days.",
      "The ledger became the base for two new revenue products.",
    ],
  },
  {
    slug: "squadlink",
    title: "Squadlink",
    tagline: "A companion app and live-ops dashboard for a multiplayer game.",
    summary:
      "Built the iOS and Android companion app that shows players their stats and squad, and the web dashboard the live-ops team uses to run events — both backed by one GraphQL API.",
    industry: "Gaming · Live ops",
    year: "2022",
    role: "Senior Full-Stack Engineer",
    duration: "14 months",
    team: "4 engineers, 1 designer",
    categories: ["web", "backend", "android", "ios", "cross-platform"],
    color: "#34d399",
    visual: "mobile",
    stack: ["TypeScript", "React", "React Native", "Expo", "Node.js", "GraphQL", "PostgreSQL", "Redis"],
    metrics: [
      { value: "1.8M", label: "app installs on iOS and Android" },
      { value: "< 1 s", label: "for live-ops changes to reach players" },
      { value: "+23%", label: "weekly returning players" },
    ],
    context:
      "Weekend events were configured by editing files and shipping a server patch. Players had no way to check their stats or organise their squad away from the console.",
    challenge:
      "Let a non-technical live-ops team run events safely, and give players a fast, reliable companion app on both iPhone and Android from a small team.",
    approach: [
      {
        title: "Events as data",
        body: "Events, rewards and playlists became versioned configuration edited in a React dashboard, with previews and scheduled publishing.",
      },
      {
        title: "One API for app and dashboard",
        body: "A typed GraphQL API on Node.js, with PostgreSQL for records and Redis for live counters, serves both the app and the dashboard.",
      },
      {
        title: "One app for two platforms",
        body: "React Native with Expo let one codebase ship to the App Store and Google Play, with over-the-air updates for quick fixes.",
      },
    ],
    architecture: [
      "Configuration changes pushed to game servers in under a second, with instant rollback.",
      "Offline cache so stats appear immediately even on slow connections.",
      "Shared TypeScript types between API, dashboard and app.",
    ],
    outcome: [
      "Live-ops ran weekly events without engineering help.",
      "Weekly returning players rose 23% after the app launched.",
      "The dashboard was adopted by a second game at the studio.",
    ],
  },
  {
    slug: "pulsecare",
    title: "Pulsecare",
    tagline: "Native iOS and Android apps for remote patient monitoring.",
    summary:
      "Designed and built native apps that collect readings from health devices, remind patients about check-ins and alert care teams when something looks wrong.",
    industry: "Healthtech",
    year: "2023",
    role: "Lead Mobile Engineer",
    duration: "12 months",
    team: "4 mobile engineers, 1 designer",
    categories: ["android", "ios", "ui-ux"],
    color: "#7dd3fc",
    visual: "phones",
    stack: ["Swift", "SwiftUI", "HealthKit", "Kotlin", "Jetpack Compose", "Firebase", "Figma", "Accessibility"],
    metrics: [
      { value: "4.8★", label: "average store rating" },
      { value: "+52%", label: "daily check-in completion" },
      { value: "AA", label: "WCAG accessibility level" },
    ],
    context:
      "Patients with chronic conditions were asked to log readings on paper. Many forgot, and care teams only saw problems at the next appointment.",
    challenge:
      "Build apps that older patients find easy, that work with the devices they already own, and that keep health data private.",
    approach: [
      {
        title: "Truly native on each platform",
        body: "SwiftUI with HealthKit on iPhone and Jetpack Compose with Health Connect on Android, so readings sync automatically from existing devices.",
      },
      {
        title: "Designed with patients",
        body: "Prototyped in Figma and tested with patients over 65: large type, clear steps and reminders that adapt to each person's routine.",
      },
      {
        title: "Alerts that reach the right person",
        body: "Readings outside a patient's range trigger alerts to their care team through Firebase, with escalation if nobody responds.",
      },
    ],
    architecture: [
      "Shared design tokens keep both apps consistent while following each platform's conventions.",
      "End-to-end encryption for readings, with audit logs for every access.",
      "Snapshot and UI tests on both platforms in CI.",
    ],
    outcome: [
      "Daily check-in completion rose 52% compared with paper logs.",
      "Both apps hold a 4.8-star average rating.",
      "Met WCAG 2.2 AA on iOS and Android.",
    ],
  },
  {
    slug: "forecastly",
    title: "Forecastly",
    tagline: "Demand forecasting that cut overstock for 180 grocery stores.",
    summary:
      "Built a forecasting pipeline and web dashboard that predicts demand for every product in every store, and tells buyers how much to order each day.",
    industry: "Retail analytics",
    year: "2024",
    role: "Senior Engineer · Data & ML",
    duration: "10 months",
    team: "3 engineers, 2 data scientists",
    categories: ["data-ai", "backend", "web"],
    color: "#a78bfa",
    visual: "chart",
    stack: ["Python", "pandas", "scikit-learn", "PyTorch", "Airflow", "FastAPI", "PostgreSQL", "React", "TypeScript"],
    metrics: [
      { value: "−21%", label: "overstock and waste" },
      { value: "1.4M", label: "forecasts every night" },
      { value: "92%", label: "of orders accepted as suggested" },
    ],
    context:
      "Buyers ordered stock from spreadsheets and experience. Fresh products were often over-ordered and thrown away, while popular items ran out at weekends.",
    challenge:
      "Forecast demand for 8,000 products across 180 stores every night, explain the numbers to buyers, and fit into how they already worked.",
    approach: [
      {
        title: "Models that fit the data",
        body: "Gradient-boosted models for most products and a PyTorch sequence model for fresh goods, using sales, weather, holidays and promotions.",
      },
      {
        title: "Reliable nightly pipeline",
        body: "Airflow runs data checks, training and forecasting each night, and stops with a clear alert if the input data looks wrong.",
      },
      {
        title: "Suggestions buyers understand",
        body: "A React dashboard backed by FastAPI shows each suggested order with the main reasons behind it, and buyers can adjust it in one click.",
      },
    ],
    architecture: [
      "Feature engineering in pandas, with features stored and versioned in PostgreSQL.",
      "Backtesting against two years of history before any model change goes live.",
      "Buyer adjustments fed back as training signals.",
    ],
    outcome: [
      "Overstock and waste fell 21% in the first season.",
      "Buyers accepted 92% of suggested orders without changes.",
      "Ordering time per store dropped from hours to minutes.",
    ],
  },
  {
    slug: "shipyard",
    title: "Shipyard",
    tagline: "An internal developer platform with preview environments for every pull request.",
    summary:
      "Created the paved road for 120 engineers: templated services, preview environments for every pull request and a deploy pipeline that turned releases into a non-event.",
    industry: "Developer platform",
    year: "2023",
    role: "Principal Engineer",
    duration: "9 months",
    team: "3 engineers",
    categories: ["devops", "backend"],
    color: "#c4b5fd",
    visual: "terminal",
    terminal: {
      title: "~/shipyard — zsh",
      command: "shipyard deploy --pr 1284",
      rows: [
        { mark: "✓", key: "build", value: "api, web, worker", meta: "42s" },
        { mark: "✓", key: "test", value: "1,284 passed", meta: "1m 08s" },
        { mark: "✓", key: "preview", value: "pr-1284.preview.app" },
        { mark: "↗", key: "canary", value: "5% → 25% → 100%" },
        { mark: "●", key: "healthy", value: "error budget 99.98%" },
      ],
    },
    stack: ["Go", "Docker", "Kubernetes", "Terraform", "AWS", "Argo CD", "GitHub Actions", "OpenTelemetry"],
    metrics: [
      { value: "14×", label: "more deploys per week" },
      { value: "6 min", label: "pull request to preview URL" },
      { value: "−62%", label: "change failure rate" },
    ],
    context:
      "Shipping a change meant waiting for a shared staging environment, a manual QA window and a weekly release train. Teams batched work, and big releases broke in interesting ways.",
    challenge:
      "Make it safe and boring to deploy many times a day without rewriting 40 services, and without adding work every team had to pay for.",
    approach: [
      {
        title: "Golden-path templates",
        body: "A small Go CLI scaffolds services with logging, tracing, health checks and CI already wired in.",
      },
      {
        title: "Preview environments",
        body: "Every pull request gets its own Kubernetes namespace with seeded data and a shareable URL, removed automatically on merge.",
      },
      {
        title: "Progressive delivery",
        body: "Canary releases with automatic rollback when error rates rise replaced the manual release train.",
      },
    ],
    architecture: [
      "GitOps with Argo CD: the cluster always matches what is in the repository.",
      "Terraform modules for databases, queues and buckets on AWS.",
      "OpenTelemetry everywhere, with traces linked from every deploy.",
    ],
    outcome: [
      "Deploy frequency grew 14× while the change failure rate dropped by 62%.",
      "Designers and PMs review real builds instead of screenshots.",
      "New engineers ship to production in two days instead of two weeks.",
    ],
  },
  {
    slug: "forge",
    title: "Forge",
    tagline: "A build and test pipeline that delivers a playable console build every night.",
    summary:
      "Built a game studio's build farm and automated test pipeline: every commit is compiled, packaged, smoke-tested on devkits and checked against platform requirements.",
    industry: "Game studio tooling",
    year: "2024",
    role: "Build & Tools Engineer → Lead",
    duration: "12 months",
    team: "3 engineers",
    categories: ["devops"],
    color: "#fb923c",
    visual: "terminal",
    terminal: {
      title: "~/forge — nightly",
      command: "forge build --nightly --cl 4128",
      rows: [
        { mark: "✓", key: "compile", value: "ps5, ps4 · 214 targets", meta: "12m" },
        { mark: "✓", key: "cook", value: "assets · shared cache 91%", meta: "18m" },
        { mark: "✓", key: "smoke", value: "devkits · 6 routes passed", meta: "9m" },
        { mark: "✓", key: "cert", value: "suspend, sign-out, trophies" },
        { mark: "●", key: "ready", value: "build 4128 → QA devkits" },
      ],
    },
    stack: ["Python", "Jenkins", "Docker", "AWS", "Automated testing", "Crash reporting", "Perforce"],
    metrics: [
      { value: "45 min", label: "commit to playable devkit build" },
      { value: "−70%", label: "certification issues found late" },
      { value: "3×", label: "faster crash triage" },
    ],
    context:
      "Console builds were made by hand once or twice a week. Certification problems were found only weeks before submission, and crash reports arrived as screenshots.",
    challenge:
      "Give 80 developers a reliable, playable build every day, and catch platform-requirement problems as soon as they are introduced.",
    approach: [
      {
        title: "Incremental builds on a farm",
        body: "Compiling and asset cooking spread across Jenkins agents with shared caches, triggered on every Perforce submit.",
      },
      {
        title: "Smoke tests on real devkits",
        body: "Each build boots on devkits, plays scripted routes and checks frame time, memory and save/load before anyone downloads it.",
      },
      {
        title: "Platform checks every night",
        body: "Automated checks for suspend/resume, sign-out and trophy rules report the exact commit that broke them.",
      },
    ],
    architecture: [
      "Python orchestration with build steps defined and reviewed as code.",
      "Crash dumps collected automatically, symbolicated and grouped by call stack.",
      "Build agents in Docker on AWS, scaled with the commit queue.",
    ],
    outcome: [
      "A playable build every night, and on demand within 45 minutes of a commit.",
      "Late certification issues dropped by 70%.",
      "Crash triage went from days to hours.",
    ],
  },
  {
    slug: "atlas",
    title: "Atlas",
    tagline: "A design system shared by 9 product teams and 4 apps.",
    summary:
      "Led the design system that unified four products: design tokens in Figma, an accessible React component library, and visual tests that catch regressions before release.",
    industry: "SaaS · Design systems",
    year: "2022",
    role: "Staff Frontend Engineer",
    duration: "11 months",
    team: "2 engineers, 2 designers",
    categories: ["ui-ux", "web"],
    color: "#f472b6",
    visual: "components",
    stack: ["Figma", "Design tokens", "React", "TypeScript", "Tailwind CSS", "Storybook", "Accessibility", "Playwright"],
    metrics: [
      { value: "140+", label: "documented components" },
      { value: "−40%", label: "time to build a new screen" },
      { value: "0", label: "critical accessibility issues" },
    ],
    context:
      "Four products had four slightly different versions of every button, form and colour. Design changes took weeks to reach all of them, and accessibility was inconsistent.",
    challenge:
      "Create one system that designers and engineers both trust, adopt it across nine teams without stopping feature work, and make accessibility the default.",
    approach: [
      {
        title: "Tokens as the single source",
        body: "Colours, spacing and type live as design tokens in Figma and are exported automatically to code on every change.",
      },
      {
        title: "Accessible components",
        body: "React components with keyboard support, focus management and screen-reader labels built in, documented in Storybook.",
      },
      {
        title: "Adoption, not mandates",
        body: "Migration guides, office hours and codemods helped teams switch one screen at a time.",
      },
    ],
    architecture: [
      "Visual regression tests in Playwright for every component and theme.",
      "Tailwind CSS preset generated from the design tokens.",
      "Versioned releases with automated changelogs.",
    ],
    outcome: [
      "All four products moved to the system within a year.",
      "New screens are built about 40% faster.",
      "No critical accessibility issues in the last two external audits.",
    ],
  },
  {
    slug: "clipdesk",
    title: "Clipdesk",
    tagline: "A cross-platform desktop app for reviewing video with frame-accurate comments.",
    summary:
      "Built a lightweight desktop app for Windows, macOS and Linux where editors and clients review cuts together, leave comments on exact frames and export notes.",
    industry: "Media tools",
    year: "2025",
    role: "Lead Engineer",
    duration: "8 months",
    team: "3 engineers, 1 designer",
    categories: ["desktop", "cross-platform"],
    color: "#facc15",
    visual: "timeline",
    stack: ["Tauri", "Rust", "TypeScript", "React", "SQLite", "FFmpeg"],
    metrics: [
      { value: "12 MB", label: "installer size" },
      { value: "3", label: "platforms from one codebase" },
      { value: "< 1 s", label: "to open a 4K clip" },
    ],
    context:
      "The studio reviewed cuts by emailing timecodes back and forth. Existing review tools were heavy, browser-based and struggled with large local files.",
    challenge:
      "Make a fast, small desktop app that opens huge video files instantly, works offline, and runs the same on Windows, macOS and Linux.",
    approach: [
      {
        title: "Tauri instead of a bundled browser",
        body: "A Rust core with a React interface keeps the app small and quick to start, using each system's own web view.",
      },
      {
        title: "Video handled in Rust",
        body: "FFmpeg decoding and thumbnail generation run in Rust, so scrubbing stays smooth even on 4K footage.",
      },
      {
        title: "Offline first",
        body: "Comments are stored in SQLite and sync when a connection is available, so reviews can happen anywhere.",
      },
    ],
    architecture: [
      "Signed builds and automatic updates for all three platforms.",
      "Frame-accurate comment anchors that survive re-exports of the same cut.",
      "End-to-end tests running on Windows, macOS and Linux in CI.",
    ],
    outcome: [
      "Review rounds per project fell from five to three on average.",
      "The installer is 12 MB, compared with 150 MB+ for the previous tool.",
      "Adopted by two partner studios within months of launch.",
    ],
  },
  {
    slug: "stocktake",
    title: "Stocktake",
    tagline: "A Windows point-of-sale and inventory app for 60 retail shops.",
    summary:
      "Replaced an ageing till system with a modern Windows app that keeps selling when the internet drops and syncs stock with the online shop in real time.",
    industry: "Retail",
    year: "2021",
    role: "Senior Software Engineer",
    duration: "13 months",
    team: "4 engineers",
    categories: ["desktop", "commerce"],
    color: "#38bdf8",
    visual: "dashboard",
    stack: ["C#", ".NET", "WPF", "SQLite", "Offline sync", "Stripe Terminal", "PostgreSQL"],
    metrics: [
      { value: "0", label: "lost sales during internet outages" },
      { value: "8 s", label: "average checkout time" },
      { value: "60", label: "shops rolled out" },
    ],
    context:
      "Shops used a 15-year-old till system that stopped working when the internet went down, and stock levels in the online shop were often wrong.",
    challenge:
      "Build a till staff could learn in minutes, that never stops selling, and that keeps shop and online stock in sync.",
    approach: [
      {
        title: "Offline by design",
        body: "Each till keeps its own SQLite database and syncs with the central PostgreSQL store whenever it is online, resolving conflicts automatically.",
      },
      {
        title: "Fast, touch-friendly interface",
        body: "A WPF interface designed with shop staff: large buttons, barcode scanning and a checkout in a few taps.",
      },
      {
        title: "Card payments built in",
        body: "Stripe Terminal readers connect directly to the till, with receipts and refunds handled in the same flow.",
      },
    ],
    architecture: [
      "Event-based sync with idempotent operations, safe to retry after any outage.",
      "Automatic updates pushed to all shops overnight.",
      "Remote diagnostics so support can help a shop without visiting.",
    ],
    outcome: [
      "No sales lost during internet outages since launch.",
      "Average checkout time fell to 8 seconds.",
      "Rolled out to 60 shops with half a day of training each.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length];
}

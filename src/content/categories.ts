/**
 * Technical categories for the Work section ("workspace").
 *
 * Each category appears as a small card above the workspace. Selecting it shows the
 * category's skills as small cards and every project whose `categories` list includes
 * its id (see `projects.ts`). With nothing selected, the first category is shown.
 *
 * A skill links to the category's projects whose `stack` contains exactly the same name.
 */

export type CategoryId =
  | "web"
  | "commerce"
  | "backend"
  | "android"
  | "ios"
  | "cross-platform"
  | "data-ai"
  | "devops"
  | "ui-ux"
  | "desktop";

export type CategoryIcon =
  | "globe"
  | "bag"
  | "server"
  | "phone"
  | "phone-notch"
  | "devices"
  | "chart"
  | "cloud"
  | "pen"
  | "monitor";

export type Category = {
  id: CategoryId;
  title: string;
  icon: CategoryIcon;
  description: string;
  skills: string[];
};

/** Shown when no category is selected. */
export const DEFAULT_CATEGORY: CategoryId = "web";

export const categories: Category[] = [
  {
    id: "web",
    title: "Web Applications",
    icon: "globe",
    description: "Fast, accessible web apps — from the first sketch to production traffic.",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS", "GraphQL", "Redis"],
  },
  {
    id: "commerce",
    title: "E-commerce & Marketplace",
    icon: "bag",
    description: "Storefronts, marketplaces and checkouts that keep money and stock in sync.",
    skills: ["Next.js", "Stripe Connect", "Stripe Terminal", "Elasticsearch", "PostgreSQL", ".NET", "Offline sync"],
  },
  {
    id: "backend",
    title: "Backend & API Development",
    icon: "server",
    description: "APIs and services that are fast, observable and boring in the best way.",
    skills: ["Node.js", "Go", "Python", "FastAPI", "GraphQL", "gRPC", "PostgreSQL", "Kafka", "Redis"],
  },
  {
    id: "android",
    title: "Android Applications",
    icon: "phone",
    description: "Native and React Native apps that feel at home on Android.",
    skills: ["Kotlin", "Jetpack Compose", "React Native", "Expo", "Firebase"],
  },
  {
    id: "ios",
    title: "iOS Applications",
    icon: "phone-notch",
    description: "Polished iPhone apps built with Swift and SwiftUI or React Native.",
    skills: ["Swift", "SwiftUI", "HealthKit", "React Native", "Expo", "Firebase"],
  },
  {
    id: "cross-platform",
    title: "Cross-Platform Applications",
    icon: "devices",
    description: "One codebase for phones and desktops, without feeling like a compromise.",
    skills: ["React Native", "Expo", "Tauri", "Rust", "TypeScript", "React"],
  },
  {
    id: "data-ai",
    title: "Data Analytics & AI",
    icon: "chart",
    description: "Pipelines, forecasting models and dashboards people actually use.",
    skills: ["Python", "pandas", "scikit-learn", "PyTorch", "Airflow", "dbt", "Kafka"],
  },
  {
    id: "devops",
    title: "DevOps & Cloud Engineering",
    icon: "cloud",
    description: "Infrastructure as code, CI/CD and observability for safe, frequent releases.",
    skills: ["Docker", "Kubernetes", "Terraform", "AWS", "GitHub Actions", "Argo CD", "Jenkins", "OpenTelemetry"],
  },
  {
    id: "ui-ux",
    title: "UI/UX & Frontend Design",
    icon: "pen",
    description: "Design systems and interfaces that are clear, consistent and accessible.",
    skills: ["Figma", "Design tokens", "Storybook", "Accessibility", "Tailwind CSS", "Playwright"],
  },
  {
    id: "desktop",
    title: "Desktop Applications",
    icon: "monitor",
    description: "Reliable desktop software for Windows, macOS and Linux.",
    skills: ["Tauri", "Rust", "C#", ".NET", "WPF", "SQLite", "FFmpeg"],
  },
];

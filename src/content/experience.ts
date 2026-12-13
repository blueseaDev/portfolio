/**
 * Career history, most recent first. Sample content — replace with your own.
 */

export type Role = {
  company: string;
  role: string;
  start: string;
  end: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "Northwind Payments",
    role: "Principal Engineer",
    start: "2022",
    end: "Present",
    location: "Remote · EU",
    summary:
      "Technical lead for the money-movement platform. I set architecture direction across four teams and still ship code most days.",
    highlights: [
      "Led the design and delivery of an event-driven ledger reconciling $2.4B in annual volume.",
      "Built an internal developer platform that took deploys from weekly to dozens per day.",
      "Introduced an RFC process and architecture review that cut cross-team rework noticeably.",
      "Mentored six engineers, three of whom were promoted to senior or staff.",
    ],
    stack: ["TypeScript", "Go", "PostgreSQL", "Kafka", "AWS", "Kubernetes"],
  },
  {
    company: "Meridian Health",
    role: "Senior Full-Stack Engineer",
    start: "2019",
    end: "2022",
    location: "Lisbon · Hybrid",
    summary:
      "Owned the patient booking product and the EHR integration layer used by more than 300 clinics.",
    highlights: [
      "Rebuilt the booking flow, lifting completion by 41% and reaching WCAG 2.2 AA.",
      "Designed a contract-tested adapter layer for five EHR vendors.",
      "Led the shared design system adopted by web and mobile teams.",
    ],
    stack: ["React", "React Native", "GraphQL", "Node.js", "PostgreSQL", "GCP"],
  },
  {
    company: "Atlas Logistics",
    role: "Full-Stack Engineer → Team Lead",
    start: "2016",
    end: "2019",
    location: "Porto",
    summary:
      "Joined as the fourth engineer on the telematics team and grew it to nine while building real-time fleet tooling.",
    highlights: [
      "Architected the telemetry pipeline handling 40k events per second.",
      "Shipped a live dispatch map and route-suggestion engine that cut distance driven by 11%.",
      "Hired and onboarded five engineers and ran the team's on-call rotation.",
    ],
    stack: ["TypeScript", "React", "Node.js", "TimescaleDB", "Redis", "Kubernetes"],
  },
  {
    company: "Brightwork Studio",
    role: "Software Engineer",
    start: "2014",
    end: "2016",
    location: "Porto",
    summary:
      "Built websites, e-commerce stores and internal tools for 25+ clients at a small product agency.",
    highlights: [
      "Delivered projects end to end — from client workshops to hosting and support.",
      "Introduced automated testing and CI to the studio's workflow.",
    ],
    stack: ["JavaScript", "PHP", "MySQL", "Backbone", "Sass"],
  },
];

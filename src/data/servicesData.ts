import type { Service } from "../types/service.types";

export const services = [
  {
    title: "Residential Construction",
    description:
      "End-to-end home construction grounded in careful detailing, honest materials and daily site stewardship.",
  },
  {
    title: "Commercial Construction",
    description:
      "Durable, high-performing environments planned around the needs of people, operations and future growth.",
  },
  {
    title: "Architectural Design",
    description:
      "Context-led design that translates your aspirations into spaces of clarity, comfort and lasting character.",
  },
  {
    title: "Structural Engineering",
    description:
      "Responsible structural thinking with an emphasis on safety, buildability and material efficiency.",
  },
  {
    title: "Renovation & Remodeling",
    description:
      "Thoughtful transformation of existing spaces while respecting what is valuable and improving how they work.",
  },
  {
    title: "Planning & Consultancy",
    description:
      "Clear early-stage guidance on scope, feasibility, budgets, approvals, sequencing and project risk.",
  },
] satisfies Service[];

export const constructionProcess: readonly string[] = [
  "Consultation & Planning",
  "Architectural Design",
  "Engineering & Estimation",
  "Foundation & Structure",
  "Construction & Execution",
  "Final Handover",
];

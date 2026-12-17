import type { BlogCategory } from "../types/blog.types";

export const BLOG_CATEGORIES_STORAGE_KEY = "aadharshila-blog-categories";

export const blogCategories: BlogCategory[] = [
  {
    id: "cat-architecture",
    name: "Architecture & Design",
    slug: "architecture-design",
    description: "Context, planning and ideas that shape meaningful architecture.",
  },
  {
    id: "cat-construction",
    name: "Construction Tips",
    slug: "construction-tips",
    description: "Practical guidance for a clearer and better-managed building process.",
  },
  {
    id: "cat-home",
    name: "Home Design Ideas",
    slug: "home-design-ideas",
    description: "Thoughtful approaches to comfortable and enduring homes.",
  },
  {
    id: "cat-interior",
    name: "Interior Design",
    slug: "interior-design",
    description: "Materials, light and detail at the scale of everyday experience.",
  },
  {
    id: "cat-materials",
    name: "Building Materials",
    slug: "building-materials",
    description: "A closer look at material character, performance and craft.",
  },
  {
    id: "cat-company",
    name: "Company Updates",
    slug: "company-updates",
    description: "Notes from the Aadharshila studio and construction sites.",
  },
];

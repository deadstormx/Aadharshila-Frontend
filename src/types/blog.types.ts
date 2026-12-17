export type BlogStatus = "Draft" | "Published" | "Scheduled" | "Archived";

export interface BlogSEO {
  title: string;
  metaDescription: string;
  focusKeyword: string;
  openGraphImage: string;
  canonicalUrl: string;
}

export interface BlogAuthor {
  id: string;
  name: string;
  role: string;
  biography: string;
  image: string;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface BlogImage {
  url: string;
  alt: string;
  caption: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  subtitle: string;
  excerpt: string;
  categoryId: string;
  authorId: string;
  featuredImage: BlogImage;
  featured: boolean;
  status: BlogStatus;
  publishedAt: string;
  scheduledAt: string;
  updatedAt: string;
  readingTime: number;
  keywords: string[];
  bodyHtml: string;
  inlineImages: BlogImage[];
  seo: BlogSEO;
  demo: boolean;
}

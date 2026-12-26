import type { ReactNode } from "react";

export type PublishStatus = "Published" | "Draft" | "Hidden";
export type InquiryStatus = "New" | "Contacted" | "In Discussion" | "Completed" | "Archived";
export type AdminProjectStatus = "Completed" | "Ongoing";
export type AdminProjectCategory = "Residential" | "Commercial" | "Renovation";

export interface AdminImage {
  id: string;
  url: string;
  caption: string;
  isCover: boolean;
}

export interface AdminProject {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  description: string;
  category: AdminProjectCategory;
  location: string;
  status: AdminProjectStatus;
  completionDate: string;
  images: AdminImage[];
  featured: boolean;
  publishStatus: Exclude<PublishStatus, "Hidden">;
  updatedAt: string;
  demo: boolean;
}

export interface ProgressUpdate {
  id: string;
  projectId: string;
  title: string;
  description: string;
  percentage: number;
  updateDate: string;
  photos: AdminImage[];
}

export interface AdminService {
  id: string;
  title: string;
  description: string;
  image: string;
  order: number;
  publishStatus: PublishStatus;
  demo: boolean;
}

export interface AdminTestimonial {
  id: string;
  clientName: string;
  projectType: string;
  feedback: string;
  photo: string;
    location?: string;
      photoCutout?: boolean;
  publishStatus: PublishStatus;
  verified: boolean;
  demo: boolean;
}

export interface AdminInquiry {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  budget: string;
  message: string;
  submittedAt: string;
  status: InquiryStatus;
  demo: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  biography: string;
  image: string;
      portfolioUrl?: string;
  order: number;
  publishStatus: PublishStatus;
  demo: boolean;
}

export interface DashboardActivity {
  id: string;
  title: string;
  detail: string;
  time: string;
  type: "project" | "inquiry" | "content";
}

export interface AdminNavItem {
  label: string;
  to: string;
  icon: string;
}

export interface AdminTableColumn<T> {
  key: string;
  label: string;
  render: (row: T) => ReactNode;
  className?: string;
}

export interface WebsiteContent {
  heroHeading: string;
  heroDescription: string;
  heroImage: string;
    ctaImage?: string;
  heroCta: string;
  introHeading: string;
  introDescription: string;
  featuredProjectIds: string[];
  companyDescription: string;
  mission: string;
  vision: string;
  values: string;
  phone: string;
  email: string;
  address: string;
  mapsUrl: string;
  instagram: string;
  facebook: string;
}

export interface CompanySettings {
  companyName: string;
  logo: string;
  tagline: string;
  registration: string;
  phone: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
    extraLinks?: { id: string; label: string; url: string }[];
      achievements?: { id: string; value: number; suffix: string; label: string }[];
        adminPhoto?: string;
  metaTitle: string;
  metaDescription: string;
  adminName: string;
  adminEmail: string;
}

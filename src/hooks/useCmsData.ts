import {
  adminInquiries,
  adminProjects,
  adminServices,
  adminTestimonials,
  initialCompanySettings,
  initialWebsiteContent,
  progressUpdates,
  teamMembers,
} from "../admin/data/adminMockData";
import { useLocalStorage } from "../admin/hooks/useLocalStorage";

export const cmsStorageKeys = {
  projects: "aadharshila-admin-projects",
  progress: "aadharshila-admin-progress",
  services: "aadharshila-admin-services",
  testimonials: "aadharshila-admin-testimonials",
  inquiries: "aadharshila-admin-inquiries",
  team: "aadharshila-admin-team",
  websiteContent: "aadharshila-admin-website-content",
  settings: "aadharshila-admin-settings",
} as const;

export const useProjectsData = () =>
  useLocalStorage(cmsStorageKeys.projects, adminProjects);

export const useProgressUpdatesData = () =>
  useLocalStorage(cmsStorageKeys.progress, progressUpdates);

export const useServicesData = () =>
  useLocalStorage(cmsStorageKeys.services, adminServices);

export const useTestimonialsData = () =>
  useLocalStorage(cmsStorageKeys.testimonials, adminTestimonials);

export const useInquiriesData = () =>
  useLocalStorage(cmsStorageKeys.inquiries, adminInquiries);

export const useTeamData = () =>
  useLocalStorage(cmsStorageKeys.team, teamMembers);

export const useWebsiteContentData = () =>
  useLocalStorage(cmsStorageKeys.websiteContent, initialWebsiteContent);

export const useCompanySettingsData = () =>
  useLocalStorage(cmsStorageKeys.settings, initialCompanySettings);

export type ProjectCategory = "Residential" | "Commercial" | "Renovation";
export type ProjectStatus = "Completed" | "Ongoing";

export interface Project {
  slug: string;
  name: string;
  location: string;
  category: ProjectCategory;
  status: ProjectStatus;
  image: string;
  ratio: "portrait" | "wide" | "landscape" | "square";
  summary: string;
}

export type ProjectFilter = "All Projects" | ProjectCategory | ProjectStatus;

export interface ProjectCardProps {
  project: Project;
  index?: number;
}

export interface ProjectGridProps {
  limit?: number;
}

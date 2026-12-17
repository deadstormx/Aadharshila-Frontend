import { Link, useLocation } from "react-router";

const labels: Record<string, string> = {
  dashboard: "Overview",
  projects: "Projects",
  create: "Create project",
  edit: "Edit project",
  services: "Services",
  testimonials: "Testimonials",
  inquiries: "Inquiries",
  team: "Team",
  "website-content": "Website content",
  settings: "Settings",
  "festival-manager": "Festival Manager",
  "completed-projects": "Completed Projects",
  "architectural-designs": "Architectural Designs",
  "featured-designs": "Featured Designs",
  "ongoing-construction": "Under Construction",
  "design-reality": "Design vs Reality",
  "company-story": "Company Story",
};

export default function AdminBreadcrumb() {
  const { pathname } = useLocation();
  const segments = pathname.split("/").filter(Boolean).slice(1);

  return (
    <nav className="admin-breadcrumb" aria-label="Breadcrumb">
      <Link to="/admin/dashboard">Admin</Link>
      {segments.map((segment, index) => {
        const isId = index > 0 && segments[index - 1] === "edit";
        const inFestivalManager = segments[0] === "festival-manager";
        const contextualLabel =
          inFestivalManager && segment === "create"
            ? "Create campaign"
            : inFestivalManager && segment === "edit"
              ? "Edit campaign"
              : isId && inFestivalManager
                ? "Campaign"
                : isId
                  ? "Project"
                  : (labels[segment] ?? segment);
        return (
          <span key={`${segment}-${index}`}>
            <i>/</i>
            <span>{contextualLabel}</span>
          </span>
        );
      })}
    </nav>
  );
}

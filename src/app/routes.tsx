import { ADMIN_LOGIN_PATH, ADMIN_RESET_PATH } from "../config/adminPaths";
import { lazy, Suspense, type ComponentType } from "react";
import { createBrowserRouter, type RouteObject } from "react-router";
import MainLayout from "../layouts/MainLayout";
import HomePage from "../pages/HomePage";
import RouteFallback from "../components/common/RouteFallback";

function lazyRoute(loader: () => Promise<{ default: ComponentType }>) {
  const LazyComponent = lazy(loader);
  return function LazyRouteWrapper() {
    return (
      <Suspense fallback={<RouteFallback />}>
        <LazyComponent />
      </Suspense>
    );
  };
}

const AdminLayout = lazyRoute(() => import("../admin/layouts/AdminLayout"));
const AdminLoginPage = lazyRoute(() => import("../admin/pages/AdminLoginPage"));
const AdminResetPasswordPage = lazyRoute(() => import("../admin/pages/AdminResetPasswordPage"));
const AdminDashboardPage = lazyRoute(() => import("../admin/pages/AdminDashboardPage"));
const AdminProjectsPage = lazyRoute(() => import("../admin/pages/AdminProjectsPage"));
const AdminCreateProjectPage = lazyRoute(() => import("../admin/pages/AdminCreateProjectPage"));
const AdminEditProjectPage = lazyRoute(() => import("../admin/pages/AdminEditProjectPage"));
const AdminBlogsPage = lazyRoute(() => import("../admin/pages/AdminBlogsPage"));
const AdminCreateBlogPage = lazyRoute(() => import("../admin/pages/AdminCreateBlogPage"));
const AdminEditBlogPage = lazyRoute(() => import("../admin/pages/AdminEditBlogPage"));
const AdminBlogCategoriesPage = lazyRoute(() => import("../admin/pages/AdminBlogCategoriesPage"));
const AdminServicesPage = lazyRoute(() => import("../admin/pages/AdminServicesPage"));
const AdminTestimonialsPage = lazyRoute(() => import("../admin/pages/AdminTestimonialsPage"));
const AdminInquiriesPage = lazyRoute(() => import("../admin/pages/AdminInquiriesPage"));
const AdminTeamPage = lazyRoute(() => import("../admin/pages/AdminTeamPage"));
const AdminWebsiteContentPage = lazyRoute(() => import("../admin/pages/AdminWebsiteContentPage"));
const AdminCompletedProjectsPage = lazyRoute(
  () => import("../admin/pages/AdminCompletedProjectsPage"),
);
const AdminArchitecturalDesignsPage = lazyRoute(
  () => import("../admin/pages/AdminArchitecturalDesignsPage"),
);
const AdminFeaturedDesignsPage = lazyRoute(() => import("../admin/pages/AdminFeaturedDesignsPage"));
const AdminOngoingProjectsPage = lazyRoute(() => import("../admin/pages/AdminOngoingProjectsPage"));
const AdminDesignRealityPage = lazyRoute(() => import("../admin/pages/AdminDesignRealityPage"));
const AdminCompanyStoryPage = lazyRoute(() => import("../admin/pages/AdminCompanyStoryPage"));
const AdminFestivalManagerPage = lazyRoute(() => import("../admin/pages/AdminFestivalManagerPage"));
const AdminCreateFestivalPage = lazyRoute(() => import("../admin/pages/AdminCreateFestivalPage"));
const AdminEditFestivalPage = lazyRoute(() => import("../admin/pages/AdminEditFestivalPage"));
const AdminSettingsPage = lazyRoute(() => import("../admin/pages/AdminSettingsPage"));

const AboutPage = lazyRoute(() => import("../pages/AboutPage"));
const ServicesPage = lazyRoute(() => import("../pages/ServicesPage"));
const ProjectsPage = lazyRoute(() => import("../pages/ProjectsPage"));
const ProjectDetailsPage = lazyRoute(() => import("../pages/ProjectDetailsPage"));
const ConstructionProjectsPage = lazyRoute(() => import("../pages/ConstructionProjectsPage"));
const ConstructionProjectDetailsPage = lazyRoute(
  () => import("../pages/ConstructionProjectDetailsPage"),
);
const ArchitecturalDesignsPage = lazyRoute(() => import("../pages/ArchitecturalDesignsPage"));
const ArchitecturalDesignDetailsPage = lazyRoute(
  () => import("../pages/ArchitecturalDesignDetailsPage"),
);
const UnderConstructionPage = lazyRoute(() => import("../pages/UnderConstructionPage"));
const VisionToRealityPage = lazyRoute(() => import("../pages/VisionToRealityPage"));
const BlogPage = lazyRoute(() => import("../pages/BlogPage"));
const BlogDetailsPage = lazyRoute(() => import("../pages/BlogDetailsPage"));
const ContactPage = lazyRoute(() => import("../pages/ContactPage"));
const NotFoundPage = lazyRoute(() => import("../pages/NotFoundPage"));

const routes: RouteObject[] = [
  {
    path: ADMIN_LOGIN_PATH,
    Component: AdminLoginPage,
  },
  {
    path: ADMIN_RESET_PATH,
    Component: AdminResetPasswordPage,
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboardPage },
      { path: "dashboard", Component: AdminDashboardPage },
      { path: "projects", Component: AdminProjectsPage },
      { path: "projects/create", Component: AdminCreateProjectPage },
      { path: "projects/edit/:id", Component: AdminEditProjectPage },
      { path: "blogs", Component: AdminBlogsPage },
      { path: "blogs/create", Component: AdminCreateBlogPage },
      { path: "blogs/edit/:id", Component: AdminEditBlogPage },
      { path: "blogs/categories", Component: AdminBlogCategoriesPage },
      { path: "services", Component: AdminServicesPage },
      { path: "testimonials", Component: AdminTestimonialsPage },
      { path: "inquiries", Component: AdminInquiriesPage },
      { path: "team", Component: AdminTeamPage },
      { path: "website-content", Component: AdminWebsiteContentPage },
      { path: "completed-projects", Component: AdminCompletedProjectsPage },
      { path: "architectural-designs", Component: AdminArchitecturalDesignsPage },
      { path: "featured-designs", Component: AdminFeaturedDesignsPage },
      { path: "ongoing-construction", Component: AdminOngoingProjectsPage },
      { path: "design-reality", Component: AdminDesignRealityPage },
      { path: "company-story", Component: AdminCompanyStoryPage },
      { path: "festival-manager", Component: AdminFestivalManagerPage },
      { path: "festival-manager/create", Component: AdminCreateFestivalPage },
      { path: "festival-manager/edit/:id", Component: AdminEditFestivalPage },
      { path: "settings", Component: AdminSettingsPage },
    ],
  },
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "services", Component: ServicesPage },
      { path: "projects", Component: ProjectsPage },
      { path: "projects/:slug", Component: ProjectDetailsPage },
      { path: "construction-projects", Component: ConstructionProjectsPage },
      { path: "construction-projects/:slug", Component: ConstructionProjectDetailsPage },
      { path: "designs", Component: ArchitecturalDesignsPage },
      { path: "designs/:slug", Component: ArchitecturalDesignDetailsPage },
      { path: "under-construction", Component: UnderConstructionPage },
      { path: "vision-to-reality", Component: VisionToRealityPage },
      { path: "blog", Component: BlogPage },
      { path: "blog/:slug", Component: BlogDetailsPage },
      { path: "contact", Component: ContactPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
];

export const router = createBrowserRouter(routes);

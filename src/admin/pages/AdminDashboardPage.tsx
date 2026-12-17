import { useMemo, type CSSProperties } from "react";
import { Link } from "react-router";
import AdminDataTable from "../components/AdminDataTable";
import DashboardStatCard from "../components/DashboardStatCard";
import StatusBadge from "../components/StatusBadge";
import { useBlogPosts } from "../../hooks/useBlogData";
import { useInquiries } from "../../hooks/useInquiries";
import {
  useCompanySettingsData,
  useProgressUpdatesData,
  useProjectsData,
  useServicesData,
  useTestimonialsData,
} from "../../hooks/useCmsData";
import type { AdminInquiry, AdminTableColumn, DashboardActivity } from "../types/admin.types";

export default function AdminDashboardPage() {
  const [projects] = useProjectsData();
  const [progressUpdates] = useProgressUpdatesData();
  const [services] = useServicesData();
  const [testimonials] = useTestimonialsData();
  const { inquiries } = useInquiries();
  const [blogs] = useBlogPosts();
  const [settings] = useCompanySettingsData();

  const inquiryColumns: AdminTableColumn<AdminInquiry>[] = [
    {
      key: "customer",
      label: "Customer",
      render: (row) => (
        <div className="admin-primary-cell">
          <strong>{row.customerName}</strong>
          <span>{row.email}</span>
        </div>
      ),
    },
    { key: "service", label: "Service", render: (row) => row.service },
    { key: "date", label: "Received", render: (row) => row.submittedAt },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
  ];

  const completed = projects.filter((project) => project.status === "Completed").length;
  const ongoingProjects = projects.filter((project) => project.status === "Ongoing");
  const draftProjects = projects.filter((project) => project.publishStatus === "Draft").length;
  const publishedProjects = projects.filter((project) => project.publishStatus === "Published").length;
  const completionPct = projects.length > 0 ? Math.round((completed / projects.length) * 100) : 0;

  const freshInquiries = inquiries.filter((inquiry) => inquiry.status === "New").length;
  const publishedServices = services.filter((service) => service.publishStatus === "Published").length;
  const publishedBlogs = blogs.filter((post) => post.status === "Published").length;
  const publishedTestimonials = testimonials.filter(
    (item) => item.publishStatus === "Published",
  ).length;

  const ongoingProgressRows = useMemo(
    () =>
      ongoingProjects.map((project) => {
        const latest = [...progressUpdates]
          .filter((item) => item.projectId === project.id)
          .sort((a, b) => b.updateDate.localeCompare(a.updateDate))[0];
        return {
          id: project.id,
          title: project.title,
          percentage: latest?.percentage ?? 0,
        };
      }),
    [ongoingProjects, progressUpdates],
  );

  const recentActivities = useMemo<DashboardActivity[]>(() => {
    const projectItems: DashboardActivity[] = projects.map((project) => ({
      id: `prj-${project.id}`,
      title: project.title,
      detail: `${project.status} · ${project.publishStatus}`,
      time: project.updatedAt || "Recent",
      type: "project",
    }));
    const inquiryItems: DashboardActivity[] = inquiries.map((inquiry) => ({
      id: `inq-${inquiry.id}`,
      title: `Inquiry from ${inquiry.customerName}`,
      detail: inquiry.service,
      time: inquiry.submittedAt || "Recent",
      type: "inquiry",
    }));
    const blogItems: DashboardActivity[] = blogs.map((post) => ({
      id: `blg-${post.id}`,
      title: post.title,
      detail: `Journal · ${post.status}`,
      time: post.updatedAt || "Recent",
      type: "content",
    }));

    return [...inquiryItems, ...projectItems, ...blogItems]
      .sort((a, b) => b.time.localeCompare(a.time))
      .slice(0, 5);
  }, [blogs, inquiries, projects]);

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-kicker">WORKSPACE OVERVIEW</span>
          <h1>Good morning, {settings.adminName || "Demo Admin"}.</h1>
          <p>Live overview across projects, services, testimonials, journal posts and inquiries.</p>
        </div>
        <div className="admin-heading-actions">
          <Link className="admin-button secondary" to="/admin/website-content">
            Edit website
          </Link>
          <Link className="admin-button primary" to="/admin/projects/create">
            + Add project
          </Link>
        </div>
      </div>

      <div className="admin-demo-strip">
        <strong>Synced local workspace</strong>
        <span>All counts and tables below update automatically from localStorage changes.</span>
      </div>

      <section className="admin-stats">
        <DashboardStatCard
          label="Total projects"
          value={projects.length}
          detail={`${publishedProjects} published · ${completed} completed`}
          code="PR"
        />
        <DashboardStatCard
          label="Services"
          value={services.length}
          detail={`${publishedServices} published`}
          code="SV"
          delay={0.04}
        />
        <DashboardStatCard
          label="Testimonials"
          value={testimonials.length}
          detail={`${publishedTestimonials} published`}
          code="TE"
          delay={0.08}
        />
        <DashboardStatCard
          label="Blog articles"
          value={blogs.length}
          detail={`${publishedBlogs} published`}
          code="BL"
          delay={0.12}
        />
        <DashboardStatCard
          label="New inquiries"
          value={freshInquiries}
          detail={`${inquiries.length} total inquiries`}
          code="IN"
          delay={0.16}
        />
      </section>

      <div className="admin-dashboard-grid">
        <section className="admin-panel admin-activity-panel">
          <div className="admin-panel-head">
            <div>
              <span className="admin-kicker">ACTIVITY</span>
              <h2>Recent updates</h2>
            </div>
            <Link to="/admin/projects">View projects →</Link>
          </div>
          <div className="admin-activity-list">
            {recentActivities.map((activity) => (
              <div key={activity.id}>
                <span className={`admin-activity-code ${activity.type}`}>
                  {activity.type.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <strong>{activity.title}</strong>
                  <p>{activity.detail}</p>
                </div>
                <time>{activity.time}</time>
              </div>
            ))}
          </div>
        </section>
        <section className="admin-panel admin-status-panel">
          <div className="admin-panel-head">
            <div>
              <span className="admin-kicker">PORTFOLIO</span>
              <h2>Project status</h2>
            </div>
          </div>
          <div className="admin-status-chart">
            <div style={{ "--progress": `${completionPct}%` } as CSSProperties}>
              <span>{completionPct}%</span>
            </div>
            <ul>
              <li>
                <i className="completed" /> Completed <strong>{completed}</strong>
              </li>
              <li>
                <i className="ongoing" /> Ongoing <strong>{ongoingProjects.length}</strong>
              </li>
              <li>
                <i className="draft" /> Draft <strong>{draftProjects}</strong>
              </li>
            </ul>
          </div>
          {ongoingProgressRows.map((row) => (
            <div className="admin-progress-row" key={row.id}>
              <span>{row.title}</span>
              <strong>{row.percentage}%</strong>
              <i>
                <b style={{ width: `${row.percentage}%` }} />
              </i>
            </div>
          ))}
        </section>
      </div>

      <section className="admin-panel">
        <div className="admin-panel-head">
          <div>
            <span className="admin-kicker">CUSTOMER CONTACT</span>
            <h2>Latest inquiries</h2>
          </div>
          <Link to="/admin/inquiries">View all inquiries →</Link>
        </div>
        <AdminDataTable columns={inquiryColumns} rows={inquiries.slice(0, 3)} />
      </section>

      <section className="admin-quick-actions">
        <div>
          <span className="admin-kicker">QUICK ACTIONS</span>
          <h2>Continue managing</h2>
        </div>
        <Link to="/admin/projects/create">
          <span>01</span>
          <strong>Create project</strong>
          <i>→</i>
        </Link>
        <Link to="/admin/inquiries">
          <span>02</span>
          <strong>Review inquiries</strong>
          <i>→</i>
        </Link>
        <Link to="/admin/website-content">
          <span>03</span>
          <strong>Update homepage</strong>
          <i>→</i>
        </Link>
      </section>
    </div>
  );
}

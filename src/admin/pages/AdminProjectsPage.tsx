import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router";
import {
  useProgressUpdatesData,
  useProjectsData,
  useWebsiteContentData,
} from "../../hooks/useCmsData";
import AdminDataTable from "../components/AdminDataTable";
import AdminImageUploader from "../components/AdminImageUploader";
import AdminModal from "../components/AdminModal";
import StatusBadge from "../components/StatusBadge";
import type { AdminProject, AdminTableColumn, ProgressUpdate } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";

const filters = ["All Projects", "Residential", "Commercial", "Renovation", "Completed", "Ongoing"] as const;

export default function AdminProjectsPage() {
  const [projects, setProjects] = useProjectsData();
  const [progressUpdates, setProgressUpdates] = useProgressUpdatesData();
  const [, setWebsiteContent] = useWebsiteContentData();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All Projects");
  const [search, setSearch] = useState("");
  const [deleteProject, setDeleteProject] = useState<AdminProject | null>(null);
  const [showProgress, setShowProgress] = useState(false);
  const [progress, setProgress] = useState<ProgressUpdate>({
    id: "",
    projectId: "",
    title: "",
    description: "",
    percentage: 50,
    updateDate: new Date().toISOString().slice(0, 10),
    photos: [],
  });

  const ongoingProjects = useMemo(
    () => projects.filter((project) => project.status === "Ongoing"),
    [projects],
  );

  const visible = useMemo(
    () =>
      projects.filter((project) => {
        const matchesFilter =
          filter === "All Projects" || project.category === filter || project.status === filter;
        return (
          matchesFilter &&
          `${project.title} ${project.location}`.toLowerCase().includes(search.toLowerCase())
        );
      }),
    [filter, projects, search],
  );

  const columns: AdminTableColumn<AdminProject>[] = [
    {
      key: "project",
      label: "Project",
      render: (row) => {
        const coverUrl =
          row.images.find((image) => image.isCover)?.url ?? row.images[0]?.url;
        return (
          <div className="admin-project-cell">
            {coverUrl ? (
              <img src={coverUrl} alt="" />
            ) : (
              <span
                style={{
                  width: 56,
                  height: 44,
                  display: "grid",
                  placeItems: "center",
                  background: "var(--admin-surface)",
                  border: "1px solid var(--admin-border)",
                  fontSize: "0.7rem",
                }}
              >
                PR
              </span>
            )}
            <div>
              <strong>{row.title}</strong>
              <span>{row.location}</span>
            </div>
          </div>
        );
      },
    },
    { key: "category", label: "Category", render: (row) => row.category },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { key: "visibility", label: "Visibility", render: (row) => <StatusBadge status={row.publishStatus} /> },
    { key: "date", label: "Updated", render: (row) => row.updatedAt },
    {
      key: "actions",
      label: "Actions",
      className: "actions",
      render: (row) => (
        <div className="admin-row-actions">
          <Link
            to={`/projects/${row.slug}${row.publishStatus === "Draft" ? "?preview=1" : ""}`}
            target="_blank"
          >
            View
          </Link>
          <Link to={`/admin/projects/edit/${row.id}`}>Edit</Link>
          <button onClick={() => setDeleteProject(row)}>Delete</button>
        </div>
      ),
    },
  ];

  const openProgressModal = () => {
    setProgress({
      id: "",
      projectId: ongoingProjects[0]?.id ?? "",
      title: "",
      description: "",
      percentage: 50,
      updateDate: new Date().toISOString().slice(0, 10),
      photos: [],
    });
    setShowProgress(true);
  };

  const addProgress = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!progress.projectId || !progress.title.trim()) return;
    setProgressUpdates((current) => [
      ...current,
      { ...progress, id: crypto.randomUUID(), title: progress.title.trim() },
    ]);
    setShowProgress(false);
    notifyAdmin("Construction progress update added.");
  };

  const confirmDelete = () => {
    if (!deleteProject) return;
    const deletedId = deleteProject.id;
    setProjects((current) => current.filter((item) => item.id !== deletedId));
    setProgressUpdates((current) => current.filter((item) => item.projectId !== deletedId));
    setWebsiteContent((current) => ({
      ...current,
      featuredProjectIds: current.featuredProjectIds.filter((id) => id !== deletedId),
    }));
    setDeleteProject(null);
    notifyAdmin("Project deleted from demo data.", "warning");
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-kicker">PORTFOLIO MANAGEMENT</span>
          <h1>Projects</h1>
          <p>Manage portfolio content, publishing and construction progress.</p>
        </div>
        <div className="admin-heading-actions">
          <button className="admin-button secondary" onClick={openProgressModal}>
            + Progress update
          </button>
          <Link className="admin-button primary" to="/admin/projects/create">
            + Add project
          </Link>
        </div>
      </div>
      <section className="admin-panel">
        <div className="admin-toolbar">
          <label className="admin-list-search">
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search projects..."
            />
          </label>
          <div className="admin-filter-tabs">
            {filters.map((item) => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <span className="admin-result-count">{visible.length} results</span>
        </div>
        <AdminDataTable
          columns={columns}
          rows={visible}
          emptyTitle="No matching projects"
          emptyText="Change the search or active filter."
        />
      </section>
      <section className="admin-panel admin-progress-manager">
        <div className="admin-panel-head">
          <div>
            <span className="admin-kicker">SITE PROGRESS</span>
            <h2>Ongoing project progress</h2>
          </div>
          <button onClick={openProgressModal}>Add update →</button>
        </div>
        {progressUpdates.length > 0 ? (
          <div className="admin-progress-cards">
            {progressUpdates.map((update) => {
              const project = projects.find((item) => item.id === update.projectId);
              return (
                <article key={update.id}>
                  <div>
                    <strong>{project?.title ?? "Project"}</strong>
                    <span>{update.updateDate}</span>
                  </div>
                  <h3>{update.title}</h3>
                  <p>{update.description}</p>
                  <div className="admin-progress-bar">
                    <i>
                      <b style={{ width: `${update.percentage}%` }} />
                    </i>
                    <strong>{update.percentage}%</strong>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="admin-empty-state">
            <span>PR</span>
            <h3>No progress updates yet</h3>
            <p>Add a site update for an ongoing project.</p>
          </div>
        )}
      </section>
      <AdminModal
        open={deleteProject !== null}
        title={`Delete ${deleteProject?.title ?? "project"}?`}
        description="This removes the item from this local demo workspace. The action cannot be undone."
        confirmLabel="Delete project"
        tone="danger"
        onClose={() => setDeleteProject(null)}
        onConfirm={confirmDelete}
      />
      <AdminModal
        open={showProgress}
        title="Add construction progress"
        onClose={() => setShowProgress(false)}
      >
        {ongoingProjects.length > 0 ? (
          <form className="admin-modal-form" onSubmit={addProgress}>
            <label className="admin-field">
              <span>Ongoing project</span>
              <select
                value={progress.projectId}
                onChange={(event) => setProgress({ ...progress, projectId: event.target.value })}
              >
                {ongoingProjects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.title}
                  </option>
                ))}
              </select>
            </label>
            <label className="admin-field">
              <span>Progress title</span>
              <input
                value={progress.title}
                onChange={(event) => setProgress({ ...progress, title: event.target.value })}
                required
              />
            </label>
            <label className="admin-field">
              <span>Description</span>
              <textarea
                rows={3}
                value={progress.description}
                onChange={(event) => setProgress({ ...progress, description: event.target.value })}
              />
            </label>
            <div className="admin-form-grid">
              <label className="admin-field">
                <span>Percentage: {progress.percentage}%</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progress.percentage}
                  onChange={(event) =>
                    setProgress({ ...progress, percentage: Number(event.target.value) })
                  }
                />
              </label>
              <label className="admin-field">
                <span>Update date</span>
                <input
                  type="date"
                  value={progress.updateDate}
                  onChange={(event) => setProgress({ ...progress, updateDate: event.target.value })}
                />
              </label>
            </div>
            <AdminImageUploader
              images={progress.photos}
              onChange={(photos) => setProgress({ ...progress, photos })}
            />
            <button className="admin-button primary" type="submit">
              Save progress update
            </button>
          </form>
        ) : (
          <p>No ongoing projects are available. Create or mark a project as Ongoing first.</p>
        )}
      </AdminModal>
    </div>
  );
}

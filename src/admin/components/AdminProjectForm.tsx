import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { useProjectsData } from "../../hooks/useCmsData";
import type { AdminProject } from "../types/admin.types";
import { notifyAdmin } from "../utils/adminNotifications";
import AdminImageUploader from "./AdminImageUploader";

interface AdminProjectFormProps {
  initialProject: AdminProject;
  submitLabel: string;
  onSubmit: (project: AdminProject) => void;
}

function toSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminProjectForm({
  initialProject,
  submitLabel,
  onSubmit,
}: AdminProjectFormProps) {
  const [projects] = useProjectsData();
  const [project, setProject] = useState<AdminProject>(initialProject);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const navigate = useNavigate();

  const update = <K extends keyof AdminProject>(key: K, value: AdminProject[K]) => {
    setProject((current) => ({ ...current, [key]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedSlug = toSlug(project.slug);
    const nextErrors: Record<string, string> = {};
    if (!project.title.trim()) nextErrors.title = "Project title is required.";
    if (!trimmedSlug) nextErrors.slug = "A valid URL slug is required.";
    if (projects.some((item) => item.slug === trimmedSlug && item.id !== project.id)) {
      nextErrors.slug = "Another project already uses this URL slug.";
    }
    if (!project.location.trim()) nextErrors.location = "Project location is required.";
    if (!project.shortDescription.trim()) nextErrors.shortDescription = "Add a short description.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      ...project,
      title: project.title.trim(),
      slug: trimmedSlug,
      location: project.location.trim(),
      shortDescription: project.shortDescription.trim(),
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    notifyAdmin(`${project.title.trim()} saved successfully.`);
    navigate("/admin/projects");
  };

  return (
    <form className="admin-project-form" onSubmit={submit} noValidate>
      <div className="admin-form-main">
        <section className="admin-panel admin-form-section">
          <div className="admin-form-section-head"><span>01</span><div><h2>Project information</h2><p>Core information displayed in the portfolio.</p></div></div>
          <div className="admin-form-grid">
            <label className="admin-field span-2">
              <span>Project title *</span>
              <input
                value={project.title}
                onChange={(event) => {
                  const nextTitle = event.target.value;
                  setProject((current) => ({
                    ...current,
                    title: nextTitle,
                    slug: initialProject.id ? current.slug : toSlug(nextTitle),
                  }));
                }}
              />
              {errors.title && <small className="error">{errors.title}</small>}
            </label>
            <label className="admin-field">
              <span>Project slug *</span>
              <div className="admin-input-prefix">
                <i>/projects/</i>
                <input value={project.slug} onChange={(event) => update("slug", event.target.value)} />
              </div>
              {errors.slug && <small className="error">{errors.slug}</small>}
            </label>
            <label className="admin-field">
              <span>Location *</span>
              <input value={project.location} onChange={(event) => update("location", event.target.value)} placeholder="City, Nepal" />
              {errors.location && <small className="error">{errors.location}</small>}
            </label>
            <label className="admin-field span-2">
              <span>Short description *</span>
              <textarea rows={3} maxLength={180} value={project.shortDescription} onChange={(event) => update("shortDescription", event.target.value)} />
              <small>{project.shortDescription.length} / 180 characters</small>
              {errors.shortDescription && <small className="error">{errors.shortDescription}</small>}
            </label>
            <label className="admin-field span-2">
              <span>Full project description</span>
              <textarea rows={7} value={project.description} onChange={(event) => update("description", event.target.value)} />
            </label>
          </div>
        </section>
        <section className="admin-panel admin-form-section">
          <div className="admin-form-section-head"><span>02</span><div><h2>Project gallery</h2><p>Upload, caption, reorder and select a cover image.</p></div></div>
          <AdminImageUploader images={project.images} onChange={(images) => update("images", images)} />
        </section>
      </div>
      <aside className="admin-form-side">
        <section className="admin-panel admin-form-section">
          <h2>Publishing</h2>
          <label className="admin-field"><span>Visibility</span><select value={project.publishStatus} onChange={(event) => update("publishStatus", event.target.value as AdminProject["publishStatus"])}><option>Published</option><option>Draft</option></select></label>
          <label className="admin-switch"><input type="checkbox" checked={project.featured} onChange={(event) => update("featured", event.target.checked)} /><span /><div><strong>Featured project</strong><small>Show prominently on the homepage</small></div></label>
        </section>
        <section className="admin-panel admin-form-section">
          <h2>Classification</h2>
          <label className="admin-field"><span>Category</span><select value={project.category} onChange={(event) => update("category", event.target.value as AdminProject["category"])}><option>Residential</option><option>Commercial</option><option>Renovation</option></select></label>
          <label className="admin-field"><span>Project status</span><select value={project.status} onChange={(event) => update("status", event.target.value as AdminProject["status"])}><option>Completed</option><option>Ongoing</option></select></label>
          <label className="admin-field"><span>Completion date</span><input type="date" value={project.completionDate} onChange={(event) => update("completionDate", event.target.value)} /></label>
        </section>
        <div className="admin-form-submit">
          <button className="admin-button secondary" type="button" onClick={() => navigate("/admin/projects")}>Cancel</button>
          <button className="admin-button primary" type="submit">{submitLabel}</button>
        </div>
      </aside>
    </form>
  );
}

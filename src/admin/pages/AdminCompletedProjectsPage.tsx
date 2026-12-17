import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import AdminImageUploader from "../components/AdminImageUploader";
import AdminModal from "../components/AdminModal";
import StatusBadge from "../components/StatusBadge";
import { useConstructionProjects } from "../../hooks/usePortfolioContent";
import type { ConstructionProject } from "../../types/portfolio.types";
import { notifyAdmin } from "../utils/adminNotifications";

const emptyProject: ConstructionProject = {
  id: "", slug: "", name: "", location: "", category: "Residential", landArea: "",
  builtUpArea: "", floors: 1, description: "", images: [], completionDate: "",
  projectStatus: "Completed", publishStatus: "Draft", featured: false, order: 1, verified: false,
};

export default function AdminCompletedProjectsPage() {
  const [projects, setProjects] = useConstructionProjects();
  const [editing, setEditing] = useState<ConstructionProject | null>(null);
  const [pendingDelete, setPendingDelete] = useState<ConstructionProject | null>(null);

  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!editing?.name.trim()) return;
    const project = { ...editing, id: editing.id || crypto.randomUUID(), slug: editing.slug || editing.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") };
    setProjects(projects.some((item) => item.id === project.id) ? projects.map((item) => item.id === project.id ? project : item) : [...projects, project]);
    setEditing(null);
    notifyAdmin("Completed construction record saved.");
  };

  return (
    <div className="admin-page">
      <div className="admin-page-heading"><div><span className="admin-kicker">PORTFOLIO / VERIFIED WORK</span><h1>Completed Projects Management</h1><p>Only publish records supported by verified project details and actual construction photographs.</p></div><button className="admin-button primary" onClick={() => setEditing({ ...emptyProject, order: projects.length + 1 })}>+ Add completed project</button></div>
      <div className="admin-demo-strip warning"><strong>Verification required</strong><span>Unverified records remain hidden from the public completed-construction archive even if marked Published.</span></div>
      <section className="admin-portfolio-grid">
        {projects.map((project) => <article className="admin-panel admin-portfolio-card" key={project.id}><div className="admin-portfolio-thumb">{project.images[0] ? <img src={project.images.find((item) => item.isCover)?.url ?? project.images[0].url} alt="" /> : <span>NO VERIFIED IMAGE</span>}</div><div><span className="admin-kicker">{project.category} / ORDER {project.order}</span><h2>{project.name}</h2><p>{project.location}</p><div className="admin-portfolio-status"><StatusBadge status={project.publishStatus} /><StatusBadge status={project.verified ? "Verified" : "Unverified"} /></div></div><div className="admin-card-actions"><Link to={`/construction-projects/${project.slug}?preview=1`} target="_blank">Preview</Link><button onClick={() => setEditing(project)}>Edit</button><button className="danger-link" onClick={() => setPendingDelete(project)}>Delete</button></div></article>)}
      </section>
      <AdminModal open={editing !== null} title={editing?.id ? "Edit completed project" : "Add completed project"} onClose={() => setEditing(null)}>
        {editing && <form className="admin-modal-form" onSubmit={save}><div className="admin-form-grid"><label className="admin-field span-2"><span>Project name</span><input value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} required /></label><label className="admin-field"><span>Location</span><input value={editing.location} onChange={(e) => setEditing({ ...editing, location: e.target.value })} /></label><label className="admin-field"><span>Category</span><input value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} /></label><label className="admin-field"><span>Land area</span><input value={editing.landArea} onChange={(e) => setEditing({ ...editing, landArea: e.target.value })} /></label><label className="admin-field"><span>Built-up area</span><input value={editing.builtUpArea} onChange={(e) => setEditing({ ...editing, builtUpArea: e.target.value })} /></label><label className="admin-field"><span>Number of floors</span><input type="number" value={editing.floors} onChange={(e) => setEditing({ ...editing, floors: Number(e.target.value) })} /></label><label className="admin-field"><span>Completion date</span><input type="date" value={editing.completionDate} onChange={(e) => setEditing({ ...editing, completionDate: e.target.value })} /></label><label className="admin-field span-2"><span>Project description</span><textarea rows={5} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></label><label className="admin-field"><span>Display order</span><input type="number" value={editing.order} onChange={(e) => setEditing({ ...editing, order: Number(e.target.value) })} /></label><label className="admin-field"><span>Publishing</span><select value={editing.publishStatus} onChange={(e) => setEditing({ ...editing, publishStatus: e.target.value as ConstructionProject["publishStatus"] })}><option>Draft</option><option>Published</option></select></label></div><label className="admin-switch"><input type="checkbox" checked={editing.verified} onChange={(e) => setEditing({ ...editing, verified: e.target.checked })} /><span /><div><strong>Verified construction record</strong><small>Confirms details and images represent actual constructed work</small></div></label><label className="admin-switch"><input type="checkbox" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /><span /><div><strong>Featured project</strong><small>Prioritize within the archive</small></div></label><AdminImageUploader images={editing.images} onChange={(images) => setEditing({ ...editing, images })} /><button className="admin-button primary" type="submit">Save project</button></form>}
      </AdminModal>
      <AdminModal open={pendingDelete !== null} title={`Delete ${pendingDelete?.name ?? "project"}?`} confirmLabel="Delete project" tone="danger" onClose={() => setPendingDelete(null)} onConfirm={() => { if (pendingDelete) setProjects(projects.filter((item) => item.id !== pendingDelete.id)); setPendingDelete(null); notifyAdmin("Completed project deleted.", "warning"); }} />
    </div>
  );
}

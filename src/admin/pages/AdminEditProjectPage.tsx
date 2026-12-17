import { Navigate, useParams } from "react-router";
import AdminProjectForm from "../components/AdminProjectForm";
import { useProjectsData } from "../../hooks/useCmsData";
import type { AdminProject } from "../types/admin.types";

export default function AdminEditProjectPage() {
  const { id } = useParams<"id">();
  const [projects, setProjects] = useProjectsData();
  const project = projects.find((item) => item.id === id);

  if (!project) return <Navigate to="/admin/projects" replace />;

  const save = (updated: AdminProject) =>
    setProjects((current) =>
      current.map((item) => (item.id === updated.id ? updated : item)),
    );

  return (
    <div className="admin-page">
      <div className="admin-page-heading compact">
        <div>
          <span className="admin-kicker">PROJECT MANAGEMENT</span>
          <h1>Edit {project.title}</h1>
          <p>Update project information, media and publishing settings.</p>
        </div>
      </div>
      <AdminProjectForm initialProject={project} submitLabel="Save changes" onSubmit={save} />
    </div>
  );
}

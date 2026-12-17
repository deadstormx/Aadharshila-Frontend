import AdminProjectForm from "../components/AdminProjectForm";
import { useProjectsData } from "../../hooks/useCmsData";
import type { AdminProject } from "../types/admin.types";

const emptyProject: AdminProject = {
  id: "",
  title: "",
  slug: "",
  shortDescription: "",
  description: "",
  category: "Residential",
  location: "",
  status: "Ongoing",
  completionDate: "",
  images: [],
  featured: false,
  publishStatus: "Draft",
  updatedAt: "",
  demo: false,
};

export default function AdminCreateProjectPage() {
  const [, setProjects] = useProjectsData();
  const save = (project: AdminProject) =>
    setProjects((current) => [...current, { ...project, id: crypto.randomUUID() }]);

  return (
    <div className="admin-page">
      <div className="admin-page-heading compact">
        <div>
          <span className="admin-kicker">PROJECT MANAGEMENT</span>
          <h1>Create a new project</h1>
          <p>Add portfolio details, gallery images and publishing settings.</p>
        </div>
      </div>
      <AdminProjectForm initialProject={emptyProject} submitLabel="Create project" onSubmit={save} />
    </div>
  );
}

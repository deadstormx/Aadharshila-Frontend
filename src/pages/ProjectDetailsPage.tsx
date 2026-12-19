import { Link, useLocation, useParams } from "react-router";
import courtyardImage from "../assets/images/courtyard.webp";
import SectionHeading from "../components/common/SectionHeading";
import ProjectCard from "../components/projects/ProjectCard";
import { useProgressUpdatesData, useProjectsData } from "../hooks/useCmsData";
import type { Project } from "../types/project.types";

const ratios: Project["ratio"][] = ["portrait", "wide", "landscape", "square"];

export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const { search } = useLocation();
  const preview = new URLSearchParams(search).get("preview") === "1";
  const [adminProjects] = useProjectsData();
  const [progressUpdates] = useProgressUpdatesData();

  const project = adminProjects.find(
    (item) => item.slug === slug && (preview || item.publishStatus === "Published"),
  );

  if (!project) {
    return (
      <section className="portfolio-not-found section">
        <p className="eyebrow">PROJECT NOT AVAILABLE</p>
        <h1>This project could not be found or is not yet published.</h1>
        <Link className="text-link" to="/projects">
          Return to all projects
        </Link>
      </section>
    );
  }

  const coverImage =
    project.images.find((item) => item.isCover)?.url ??
    project.images[0]?.url ??
    courtyardImage;

  const galleryImages =
    project.images.length > 0
      ? project.images
      : [{ id: "fallback", url: courtyardImage, caption: project.title, isCover: true }];

  const projectProgress = progressUpdates.filter((item) => item.projectId === project.id);

  const related: Project[] = adminProjects
    .filter((item) => item.id !== project.id && item.publishStatus === "Published")
    .slice(0, 2)
    .map((item, index) => ({
      slug: item.slug,
      name: item.title,
      location: item.location,
      category: item.category,
      status: item.status,
      image: item.images.find((img) => img.isCover)?.url ?? item.images[0]?.url ?? courtyardImage,
      ratio: ratios[index % ratios.length],
      summary: item.shortDescription,
    }));

  return (
    <>
      <section className="detail-hero">
        <img src={coverImage} alt={`${project.title} architectural view`} />
        <div className="detail-title">
          <p className="eyebrow">
            {project.category.toUpperCase()} / {project.status.toUpperCase()}
          </p>
          <h1>{project.title}</h1>
          <p>{project.location}</p>
        </div>
      </section>
      <section className="detail-overview section">
        <div>
          <p className="eyebrow">PROJECT OVERVIEW</p>
          <h2>{project.shortDescription}</h2>
        </div>
        <dl>
          <div>
            <dt>Category</dt>
            <dd>{project.category}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>Completion</dt>
            <dd>{project.completionDate || (project.status === "Ongoing" ? "In progress" : "Completed")}</dd>
          </div>
        </dl>
      </section>
      <section className="detail-gallery">
        {galleryImages.map((image) => (
          <img
            key={image.id}
            src={image.url}
            alt={image.caption || `${project.title} view`}
            loading="lazy"
            decoding="async"
          />
        ))}
      </section>
      <section className="detail-notes section">
        <p className="eyebrow">DESIGN & CONSTRUCTION</p>
        <div>
          <h2>Crafted around material, climate and everyday life.</h2>
          <p>{project.description || project.shortDescription}</p>
          {projectProgress.length > 0 && (
            <div style={{ marginTop: "2rem", display: "grid", gap: "1rem" }}>
              {projectProgress.map((update) => (
                <div
                  key={update.id}
                  style={{
                    borderTop: "1px solid var(--line)",
                    paddingTop: "1rem",
                  }}
                >
                  <strong>
                    {update.title} — {update.percentage}%
                  </strong>
                  <p style={{ marginTop: "0.35rem" }}>{update.description}</p>
                  <small style={{ color: "var(--sage)" }}>Updated {update.updateDate}</small>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {related.length > 0 && (
        <section className="related section">
          <SectionHeading label="CONTINUE EXPLORING" title="Related projects" />
          <div className="project-grid">
            {related.map((item, index) => (
              <ProjectCard project={item} index={index} key={item.slug} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

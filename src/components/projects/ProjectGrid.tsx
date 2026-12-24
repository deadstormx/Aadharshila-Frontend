import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import courtyardImage from "../../assets/images/courtyard.webp";
import { useProjectsData, useWebsiteContentData } from "../../hooks/useCmsData";
import type { Project, ProjectFilter, ProjectGridProps } from "../../types/project.types";
import ProjectCard from "./ProjectCard";

const filters: ProjectFilter[] = [
  "All Projects",
  "Residential",
  "Commercial",
  "Renovation",
  "Completed",
  "Ongoing",
];

const ratios: Project["ratio"][] = ["portrait", "wide", "landscape", "square"];

export default function ProjectGrid({ limit }: ProjectGridProps) {
  const reducedMotion = useReducedMotion();
  const [adminProjects] = useProjectsData();
  const [websiteContent] = useWebsiteContentData();
  const [filter, setFilter] = useState<ProjectFilter>("All Projects");

  const mappedProjects = useMemo<Project[]>(() => {
    const published = adminProjects.filter((project) => project.publishStatus === "Published");
    const sorted = limit
      ? [...published].sort((a, b) => {
          const aFeatured =
            a.featured || websiteContent.featuredProjectIds.includes(a.id) ? 1 : 0;
          const bFeatured =
            b.featured || websiteContent.featuredProjectIds.includes(b.id) ? 1 : 0;
          if (aFeatured !== bFeatured) return bFeatured - aFeatured;
          return b.updatedAt.localeCompare(a.updatedAt);
        })
      : published;

    return sorted.map((project, index) => ({
      slug: project.slug,
      name: project.title,
      location: project.location,
      category: project.category,
      status: project.status,
      image:
        project.images.find((item) => item.isCover)?.url ??
        project.images[0]?.url ??
        courtyardImage,
      ratio: ratios[index % ratios.length],
      summary: project.shortDescription,
    }));
  }, [adminProjects, limit, websiteContent.featuredProjectIds]);

  const visible = mappedProjects
    .filter(
      (project) =>
        filter === "All Projects" || project.category === filter || project.status === filter,
    )
    .slice(0, limit);

  return (
    <>
      <div className="filters" aria-label="Project filters">
                      {filters.map((item) => (
          <button
            key={item}
            className={item === filter ? "active" : ""}
            aria-pressed={item === filter}
            onClick={() => setFilter(item)}
          >
            {item === filter && (
              <motion.i
                layoutId="filter-pill-projects"
                className="filter-pill"
                transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span>{item}</span>
          </button>
        ))}
      </div>
      {visible.length > 0 ? (
        <motion.div
          className="project-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.13 } },
          }}
        >
          {visible.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </motion.div>
      ) : (
        <div className="portfolio-public-empty">
          <span>NO MATCHING PROJECTS</span>
          <h2>No published projects in this category yet.</h2>
          <p>Try another filter or publish a project from the admin workspace.</p>
        </div>
      )}
    </>
  );
}

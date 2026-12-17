import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router";
import type { ProjectCardProps } from "../../types/project.types";
import Arrow from "../common/Arrow";

const MotionLink = motion.create(Link);

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <MotionLink
      to={`/projects/${project.slug}`}
      className={`project-card ${project.ratio}`}
      whileHover="hover"
      variants={{
        hidden: reducedMotion ? { opacity: 1 } : { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: reducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] },
        },
      }}
    >
      <motion.div
        className="project-image-wrap"
        variants={{
          hidden: reducedMotion
            ? { clipPath: "inset(0 0 0% 0)" }
            : { clipPath: "inset(0 0 100% 0)" },
          visible: {
            clipPath: "inset(0 0 0% 0)",
            transition: { duration: reducedMotion ? 0 : 1.05, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        <motion.img
          src={project.image}
          alt={`${project.name} — ${project.location}`}
          loading="lazy"
          decoding="async"
          variants={{
            hidden: reducedMotion ? { scale: 1 } : { scale: 1.06 },
            visible: {
              scale: 1,
              transition: { duration: reducedMotion ? 0 : 1.25, ease: [0.22, 1, 0.36, 1] },
            },
            hover: {
              scale: reducedMotion ? 1 : 1.035,
              transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
            },
          }}
        />
        <div className="project-hover">
          <span>View project</span>
          <Arrow diagonal />
        </div>
      </motion.div>
      <div className="project-meta">
        <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>{project.name}</h3>
          <p>{project.location}</p>
        </div>
        <div className="project-tags">
          <span>{project.category}</span>
          <span className={project.status === "Ongoing" ? "status-live" : ""}>
            {project.status}
          </span>
        </div>
      </div>
    </MotionLink>
  );
}

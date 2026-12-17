import { useLocation } from "react-router";
import PageHero from "../components/common/PageHero";
import { useOngoingProjects } from "../hooks/usePortfolioContent";

const stages = ["Planning", "Foundation", "Structure", "Brickwork", "Roofing", "Finishing", "Completed"];

export default function UnderConstructionPage() {
  const [projects] = useOngoingProjects();
  const { search } = useLocation();
  const previewId = new URLSearchParams(search).get("preview");
  const published = projects.filter((project) => project.id === previewId || (project.publishStatus === "Published" && project.verified && project.images.length > 0)).sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHero label="UNDER CONSTRUCTION" title={<>Progress made<br /><em>visible.</em></>} text="Verified ongoing projects with genuine site photography, current stages and accountable progress updates." />
      <section className="ongoing-index section">
        {published.length > 0 ? published.map((project) => (
          <article className="ongoing-card" key={project.id}>
            <div className="ongoing-image"><img src={project.images.find((item) => item.isCover)?.url ?? project.images[0]?.url} alt={`${project.name} construction progress`} /><span>{project.progress}% COMPLETE</span></div>
            <div><p className="eyebrow">{project.location}</p><h2>{project.name}</h2><p>{project.latestUpdate}</p><div className="ongoing-progress"><i><b style={{ width: `${project.progress}%` }} /></i><span>{project.stage}</span></div><ol>{stages.map((stage) => <li className={stages.indexOf(stage) <= stages.indexOf(project.stage) ? "complete" : ""} key={stage}>{stage}</li>)}</ol><small>Estimated completion: {project.estimatedCompletion || "To be confirmed"}</small></div>
          </article>
        )) : <div className="portfolio-public-empty"><span>VERIFIED UPDATES ONLY</span><h2>No ongoing projects are currently published.</h2><p>Projects will appear here when current site information and genuine progress photography have been verified.</p></div>}
      </section>
    </>
  );
}

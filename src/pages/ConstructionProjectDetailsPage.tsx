import { Link, useLocation, useParams } from "react-router";
import { useConstructionProjects } from "../hooks/usePortfolioContent";

export default function ConstructionProjectDetailsPage() {
  const { slug } = useParams();
  const { search } = useLocation();
  const [projects] = useConstructionProjects();
  const preview = new URLSearchParams(search).get("preview") === "1";
  const project = projects.find((item) => item.slug === slug && (preview || (item.publishStatus === "Published" && item.verified && item.images.length > 0)));

  if (!project) {
    return <section className="portfolio-not-found section"><p className="eyebrow">PROJECT NOT AVAILABLE</p><h1>This construction record is not published or verified.</h1><Link className="text-link" to="/construction-projects">Return to completed construction</Link></section>;
  }

  return (
    <article className="portfolio-detail">
      <header>
        <img src={project.images.find((item) => item.isCover)?.url ?? project.images[0]?.url} alt={`${project.name} completed project`} />
        <div><p className="eyebrow">VERIFIED COMPLETED CONSTRUCTION</p><h1>{project.name}</h1><span>{project.location}</span></div>
      </header>
      <section className="portfolio-detail-overview section">
        <div><p className="eyebrow">PROJECT OVERVIEW</p><h2>{project.description}</h2></div>
        <dl>
          <div><dt>Category</dt><dd>{project.category}</dd></div>
          <div><dt>Land area</dt><dd>{project.landArea}</dd></div>
          <div><dt>Built-up area</dt><dd>{project.builtUpArea}</dd></div>
          <div><dt>Floors</dt><dd>{project.floors}</dd></div>
          <div><dt>Completion</dt><dd>{project.completionDate}</dd></div>
          <div><dt>Status</dt><dd>{project.projectStatus}</dd></div>
        </dl>
      </section>
      <section className="portfolio-gallery section">
        {project.images.map((item) => <figure key={item.id}><img src={item.url} alt={item.caption} /><figcaption>{item.caption}</figcaption></figure>)}
      </section>
    </article>
  );
}

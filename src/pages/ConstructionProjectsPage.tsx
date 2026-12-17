import { Link } from "react-router";
import PageHero from "../components/common/PageHero";
import { useConstructionProjects } from "../hooks/usePortfolioContent";

export default function ConstructionProjectsPage() {
  const [projects] = useConstructionProjects();
  const published = projects
    .filter((project) => project.publishStatus === "Published" && project.verified && project.images.length > 0)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHero
        label="COMPLETED CONSTRUCTION"
        title={<>Built by Aadharshila.<br /><em>Verified in place.</em></>}
        text="A dedicated record of houses and buildings confirmed as constructed by our team, shown only with verified project information and actual photography."
      />
      <section className="portfolio-index section">
        <div className="portfolio-index-head">
          <p className="eyebrow">OUR PROJECTS / CONSTRUCTED WORK</p>
          <p>Architectural concepts are maintained separately in Our Designs.</p>
        </div>
        {published.length > 0 ? (
          <div className="construction-grid">
            {published.map((project, index) => (
              <Link to={`/construction-projects/${project.slug}`} className="construction-card" key={project.id}>
                <div>
                  <img src={project.images.find((item) => item.isCover)?.url ?? project.images[0]?.url} alt={`${project.name} completed construction`} />
                  <span>VERIFIED CONSTRUCTION</span>
                </div>
                <p>0{index + 1} / {project.location}</p>
                <h2>{project.name}</h2>
                <dl><span>{project.category}</span><span>{project.completionDate}</span></dl>
              </Link>
            ))}
          </div>
        ) : (
          <div className="portfolio-public-empty">
            <span>VERIFICATION FIRST</span>
            <h2>Completed work will appear here when verified.</h2>
            <p>We do not present conceptual imagery or unconfirmed records as completed construction. Verified project photography and details can be published through the admin dashboard.</p>
          </div>
        )}
      </section>
    </>
  );
}

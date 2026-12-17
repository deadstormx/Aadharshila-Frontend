import { Link } from "react-router";
import PageHero from "../components/common/PageHero";
import DesignRealitySlider from "../components/portfolio/DesignRealitySlider";
import { useDesignRealityComparisons } from "../hooks/usePortfolioContent";

export default function VisionToRealityPage() {
  const [comparisons] = useDesignRealityComparisons();
  const published = comparisons.filter((item) => item.publishStatus === "Published").sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHero label="DESIGN VS REALITY" title={<>From Vision<br /><em>to Reality.</em></>} text="An interactive comparison of architectural intent and built result. Verified pairs are clearly identified; demonstrations never claim fictional work." />
      <section className="reality-index section">
        {published.map((comparison) => (
          <article className="reality-entry" key={comparison.id}>
            {comparison.demonstration && <div className="portfolio-demo-label">INTERACTION DEMONSTRATION — IMAGES DO NOT REPRESENT THE SAME PROPERTY</div>}
            <DesignRealitySlider comparison={comparison} />
            <div><p className="eyebrow">{comparison.verifiedPair ? "VERIFIED DESIGN / BUILD PAIR" : "DEMONSTRATION CONTENT"}</p><h2>{comparison.title}</h2><span>{comparison.location}</span><p>{comparison.description}</p>{comparison.projectSlug && <Link className="button" to={`/construction-projects/${comparison.projectSlug}`}>View Full Project <span>↗</span></Link>}</div>
          </article>
        ))}
      </section>
    </>
  );
}

import { Link } from "react-router";
import Reveal from "../../components/animations/Reveal";
import Arrow from "../../components/common/Arrow";

const paths = [
  {
    index: "01",
    title: "Completed construction",
    text: "Verified houses and buildings constructed by Aadharshila.",
    to: "/construction-projects",
  },
  {
    index: "02",
    title: "Architectural designs",
    text: "House concepts, visualizations, plans and technical thinking.",
    to: "/designs",
  },
  {
    index: "03",
    title: "Under construction",
    text: "Genuine site progress, milestones and current construction stages.",
    to: "/under-construction",
  },
  {
    index: "04",
    title: "From vision to reality",
    text: "Compare an original design with its verified completed result.",
    to: "/vision-to-reality",
  },
];

export default function PortfolioGatewaySection() {
  return (
    <section className="portfolio-gateway section">
      <Reveal>
        <div className="split-heading">
          <div className="section-heading">
            <p className="eyebrow">EXPLORE OUR PRACTICE / 03</p>
            <h2>Built work and design thinking, clearly distinguished.</h2>
          </div>
          <p>
            Explore verified construction separately from architectural concepts, ongoing work and
            design-to-build comparisons.
          </p>
        </div>
        <div className="portfolio-gateway-grid">
          {paths.map((path) => (
            <Link to={path.to} key={path.to}>
              <span>{path.index}</span>
              <h3>{path.title}</h3>
              <p>{path.text}</p>
              <Arrow />
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

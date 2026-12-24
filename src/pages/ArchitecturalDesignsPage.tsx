import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router";
import PageHero from "../components/common/PageHero";
import { useArchitecturalDesigns } from "../hooks/usePortfolioContent";

const categories = ["All Designs", "3 Aana House Designs", "4 Aana House Designs", "5 Aana House Designs", "Modern Residential Designs", "Duplex House Designs", "Contemporary Architecture", "Minimalist House Designs"];

export default function ArchitecturalDesignsPage() {
  const [designs] = useArchitecturalDesigns();
  const [filter, setFilter] = useState("All Designs");
  const published = designs
    .filter((design) => design.publishStatus === "Published" && (filter === "All Designs" || design.category === filter))
    .sort((a, b) => a.order - b.order);

  return (
    <>
      <PageHero
        label="OUR DESIGNS"
        title={<>Ideas shaped for<br /><em>modern living.</em></>}
        text="Architectural concepts, house designs and visualizations presented separately from completed construction."
      />
      <section className="design-index section">
        <div className="filters">
         {categories.map((category) => (
  <button
    key={category}
    className={filter === category ? "active" : ""}
    aria-pressed={filter === category}
    onClick={() => setFilter(category)}
  >
    {filter === category && (
      <motion.i
        layoutId="filter-pill-designs"
        className="filter-pill"
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
      />
    )}
    <span>{category}</span>
  </button>
))}
        </div>
        <div className="design-grid">
          {published.map((design, index) => (
            <Link to={`/designs/${design.slug}`} className="design-card" key={design.id}>
              <div><img src={design.exteriorRenders.find((item) => item.isCover)?.url ?? design.exteriorRenders[0]?.url} alt={`${design.name} architectural concept`} /><span>ARCHITECTURAL CONCEPT</span></div>
              <p>0{index + 1} / {design.category}</p>
              <h2>{design.name}</h2>
              <footer><span>{design.landArea}</span><span>{design.floors} floors</span></footer>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

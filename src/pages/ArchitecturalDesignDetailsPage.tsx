import { Link, useLocation, useParams } from "react-router";
import { useArchitecturalDesigns } from "../hooks/usePortfolioContent";

export default function ArchitecturalDesignDetailsPage() {
  const { slug } = useParams();
  const { search } = useLocation();
  const [designs] = useArchitecturalDesigns();
  const preview = new URLSearchParams(search).get("preview") === "1";
  const design = designs.find((item) => item.slug === slug && (preview || item.publishStatus === "Published"));

  if (!design) {
    return <section className="portfolio-not-found section"><p className="eyebrow">DESIGN NOT AVAILABLE</p><h1>This architectural concept is not published.</h1><Link className="text-link" to="/designs">Return to our designs</Link></section>;
  }

  const cover = design.exteriorRenders.find((item) => item.isCover) ?? design.exteriorRenders[0];

  return (
    <article className="design-detail">
      <header className="design-detail-hero">
        <img src={cover?.url} alt={cover?.caption ?? `${design.name} concept render`} />
        <span>ARCHITECTURAL DESIGN CONCEPT / NOT CONFIRMED AS CONSTRUCTED</span>
        <div><p className="eyebrow">{design.category}</p><h1>{design.name}</h1></div>
      </header>
      <section className="design-concept section">
        <div><p className="eyebrow">DESIGN PHILOSOPHY / 01</p><h2>{design.concept}</h2></div>
        <div><p>{design.description}</p><dl><span>Land requirement <strong>{design.landArea}</strong></span><span>Plot dimensions <strong>{design.plotDimensions}</strong></span><span>Floors <strong>{design.floors}</strong></span></dl></div>
      </section>
      <section className="design-drawings section">
        <div className="section-heading"><p className="eyebrow">PLANNING / 02</p><h2>Space shaped floor by floor.</h2></div>
        <div className="plan-grid">
          {design.roomDetails.map((room, index) => <article key={room}><span>LEVEL 0{index + 1}</span><div className="plan-diagram"><i /><i /><i /><i /></div><p>{room}</p></article>)}
        </div>
      </section>
      {design.exteriorRenders.length > 0 && <section className="portfolio-gallery section">{design.exteriorRenders.map((item) => <figure key={item.id}><img src={item.url} alt={item.caption} /><figcaption>{item.caption}</figcaption></figure>)}</section>}
      {(design.floorPlans.length > 0 || design.elevations.length > 0) && <section className="design-document-gallery section"><div className="section-heading"><p className="eyebrow">DRAWING SET / 03</p><h2>Plans and elevations.</h2></div><div className="portfolio-gallery">{[...design.floorPlans, ...design.elevations].map((item) => <figure key={item.id}><img src={item.url} alt={item.caption} /><figcaption>{item.caption}</figcaption></figure>)}</div></section>}
      <section className="design-specifications section">
        <p className="eyebrow">DESIGN SPECIFICATIONS / 04</p>
        <div>{design.specifications.map((item, index) => <p key={item}><span>0{index + 1}</span>{item}</p>)}</div>
      </section>
    </article>
  );
}

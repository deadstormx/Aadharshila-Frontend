import { Link } from "react-router";
import { useArchitecturalDesigns } from "../../hooks/usePortfolioContent";
import { notifyAdmin } from "../utils/adminNotifications";

export default function AdminFeaturedDesignsPage() {
  const [designs, setDesigns] = useArchitecturalDesigns();
  const sortedDesigns = [...designs].sort((a, b) => a.order - b.order);

  return (
    <div className="admin-page">
      <div className="admin-page-heading">
        <div>
          <span className="admin-kicker">DESIGN CURATION</span>
          <h1>Featured Designs Management</h1>
          <p>Control which architectural concepts receive featured placement and their display order.</p>
        </div>
        <Link className="admin-button primary" to="/admin/architectural-designs">
          Manage all designs
        </Link>
      </div>
      <section className="admin-panel admin-featured-design-list">
        {sortedDesigns.map((design) => (
          <article key={design.id}>
            <img src={design.exteriorRenders[0]?.url} alt="" />
            <div>
              <span className="admin-kicker">ORDER {design.order}</span>
              <h2>{design.name}</h2>
              <p>{design.category}</p>
            </div>
            <label className="admin-switch">
              <input
                type="checkbox"
                checked={design.featured}
                onChange={(event) => {
                  setDesigns(
                    designs.map((item) =>
                      item.id === design.id ? { ...item, featured: event.target.checked } : item,
                    ),
                  );
                  notifyAdmin(
                    event.target.checked
                      ? "Design featured."
                      : "Design removed from featured selection.",
                  );
                }}
              />
              <span />
              <div>
                <strong>{design.featured ? "Featured" : "Not featured"}</strong>
                <small>Public curation status</small>
              </div>
            </label>
            <label className="admin-field">
              <span>Display order</span>
              <input
                type="number"
                value={design.order}
                onChange={(event) =>
                  setDesigns(
                    designs.map((item) =>
                      item.id === design.id ? { ...item, order: Number(event.target.value) } : item,
                    ),
                  )
                }
              />
            </label>
            <Link to={`/designs/${design.slug}`} target="_blank">
              Preview ↗
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}

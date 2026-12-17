import { Link } from "react-router";
import { useCompanySettingsData, useWebsiteContentData } from "../../hooks/useCmsData";
import Brand from "../common/Brand";
import ButtonLink from "../common/ButtonLink";

const DEFAULT_INSTAGRAM = "https://www.instagram.com/aadharshila.construction/";

export default function Footer() {
  const [content] = useWebsiteContentData();
  const [settings] = useCompanySettingsData();

  const address = (content.address || settings.address || "Nepal").trim();
  const phone = (content.phone || settings.phone || "").trim();
  const email = (content.email || settings.email || "").trim();
  const instagram = (content.instagram || settings.instagram || DEFAULT_INSTAGRAM).trim();
  const facebook = (content.facebook || settings.facebook || "").trim();

  return (
    <footer className="footer">
      <div className="footer-lead">
        <p className="eyebrow clay">BUILD WITH INTENT</p>
        <h2>A strong foundation starts with a clear conversation.</h2>
        <ButtonLink to="/contact" light>
          Start your project
        </ButtonLink>
      </div>
      <div className="footer-grid">
        <div className="footer-brand">
          <Brand />
          <p>Architecture, engineering and construction shaped for life in Nepal.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <span>{address}</span>
          {phone && <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>}
          {email && <a href={`mailto:${email}`}>{email}</a>}
          {!phone && !email && <Link to="/contact">Project inquiry form →</Link>}
        </div>
        <div>
          <h3>Connect</h3>
          {instagram && (
            <a href={instagram} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
          )}
          {facebook && (
            <a href={facebook} target="_blank" rel="noreferrer">
              Facebook ↗
            </a>
          )}
          {settings.extraLinks
  ?.filter((link) => link.label.trim() && /^https?:\/\//i.test(link.url.trim()))
  .map((link) => (
    <a key={link.id} href={link.url.trim()} target="_blank" rel="noreferrer">
      {link.label} ↗
    </a>
  ))}
          <Link to="/designs">Architectural Designs</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {settings.companyName || "Aadharshila Construction"}
        </span>
        <span>{settings.tagline || "Architecture, Engineering & Construction"}</span>
      </div>
    </footer>
  );
}

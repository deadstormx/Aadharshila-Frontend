import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaLink, FaLinkedinIn, FaTiktok, FaWhatsapp, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { Link } from "react-router";
import { useCompanySettingsData, useWebsiteContentData } from "../../hooks/useCmsData";
import Brand from "../common/Brand";
import ButtonLink from "../common/ButtonLink";

const DEFAULT_INSTAGRAM = "https://www.instagram.com/aadharshila.construction/";

const BRANDS: { match: (label: string) => boolean; icon: IconType; className: string }[] = [
  { match: (l) => l.includes("instagram"), icon: FaInstagram, className: "instagram" },
  { match: (l) => l.includes("facebook"), icon: FaFacebookF, className: "facebook" },
  { match: (l) => l.includes("tiktok"), icon: FaTiktok, className: "tiktok" },
  { match: (l) => l.includes("youtube"), icon: FaYoutube, className: "youtube" },
  { match: (l) => l.includes("linkedin"), icon: FaLinkedinIn, className: "linkedin" },
  { match: (l) => l.includes("whatsapp"), icon: FaWhatsapp, className: "whatsapp" },
  { match: (l) => l === "x" || l.includes("twitter"), icon: FaXTwitter, className: "x" },
];

const brandFor = (label: string) =>
  BRANDS.find((brand) => brand.match(label.trim().toLowerCase())) ?? { icon: FaLink, className: "generic" };

const isWebLink = (url: string) => /^https?:\/\//i.test(url.trim());

export default function Footer() {
  const [content] = useWebsiteContentData();
  const [settings] = useCompanySettingsData();

  const address = (content.address || settings.address || "Nepal").trim();
  const phone = (content.phone || settings.phone || "").trim();
  const email = (content.email || settings.email || "").trim();
  const instagram = (content.instagram || settings.instagram || DEFAULT_INSTAGRAM).trim();
  const facebook = (content.facebook || settings.facebook || "").trim();

  const socials = [
    { label: "Instagram", url: instagram },
    { label: "Facebook", url: facebook },
    ...(settings.extraLinks ?? []).map((link) => ({ label: link.label, url: link.url })),
  ].filter((link) => link.label.trim() && isWebLink(link.url));

  return (
    <footer className="footer">
      <div className="footer-lead">
        <p className="eyebrow clay">BUILD WITH INTENT</p>
        <h2>A strong foundation starts with a clear conversation.</h2>
        <ButtonLink to="/contact" light>
          Start your project
        </ButtonLink>
      </div>

      <div className="fm">
        <div className="fm-brand">
          <Brand />
          <p>Architecture, engineering and construction shaped for life in Nepal.</p>

          {socials.length > 0 && (
            <ul className="fm-social" aria-label="Social media">
              {socials.map((link) => {
                const { icon: SocialIcon, className } = brandFor(link.label);
                return (
                  <li key={`${link.label}-${link.url}`}>
                    <a
                      className={className}
                      href={link.url.trim()}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      title={link.label}
                    >
                      <SocialIcon aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <nav className="fm-col" aria-label="Explore">
          <h3>Explore</h3>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/designs">Architectural Designs</Link>
          <Link to="/vision-to-reality">Design vs Reality</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="fm-col fm-contact">
          <h3>Contact</h3>

          <div>
            <small>Visit</small>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {address}
            </a>
          </div>
          {phone && (
            <div>
              <small>Call</small>
              <a href={`tel:${phone.replace(/\s+/g, "")}`}>{phone}</a>
            </div>
          )}
          {email && (
            <div>
              <small>Email</small>
              <a href={`mailto:${email}`}>{email}</a>
            </div>
          )}
          {!phone && !email && (
            <div>
              <small>Write to us</small>
              <Link to="/contact">Project inquiry form</Link>
            </div>
          )}
        </div>
      </div>

      <div className="fm-bottom">
        <span>
          © {new Date().getFullYear()} {settings.companyName || "Aadharshila Construction"}. All rights reserved.
        </span>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </div>
    </footer>
  );
}
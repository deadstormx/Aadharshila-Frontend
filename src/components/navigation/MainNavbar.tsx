import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import Arrow from "../common/Arrow";
import Brand from "../common/Brand";

const navigation: ReadonlyArray<readonly [path: string, label: string]> = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Services"],
  ["/projects", "Projects"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

export default function MainNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const home = pathname === "/";

  useEffect(() => {
    setOpen(false);
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className={`site-header ${home && !scrolled ? "header-overlay" : "header-solid"}`}>
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === "/"}>
            {label}
          </NavLink>
        ))}
      </nav>
      <Link className="nav-cta" to="/contact">
        Start Your Project <Arrow diagonal />
      </Link>
      <button
        className="menu-toggle"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
      >
        <span />
        <span />
      </button>
      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-head">
          <span>Navigate</span>
          <button onClick={() => setOpen(false)} aria-label="Close menu">
            Close
          </button>
        </div>
        <nav>
          {navigation.map(([to, label], index) => (
            <NavLink key={to} to={to} end={to === "/"}>
              <small>0{index + 1}</small>
              {label}
              <Arrow />
            </NavLink>
          ))}
        </nav>
        <p>Thoughtfully designed. Carefully engineered. Built to endure.</p>
      </div>
    </header>
  );
}

import { motion } from "framer-motion";
import { Fragment, useEffect, useState, type ReactNode } from "react";
import { NavLink } from "react-router";
import logo from "../../assets/images/logo.png";

const ICONS: Record<string, ReactNode> = {
  overview: (<><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>),
  projects: (<><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /><path d="M16 9h2a2 2 0 0 1 2 2v10" /><path d="M3 21h18" /><path d="M8 7h4M8 11h4M8 15h4" /></>),
  blog: (<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /><path d="M9 13h6M9 17h4" /></>),
  services: (<><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>),
  testimonials: (<><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /><path d="M9 10h6M9 14h4" /></>),
  inquiries: (<><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 6 8-6" /></>),
  team: (<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17.5" cy="9" r="2.6" /><path d="M17 14.5a5 5 0 0 1 4.5 5" /></>),
  website: (<><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18M8 9v11" /></>),
  completed: (<><circle cx="12" cy="12" r="9" /><path d="m8 12.5 2.8 2.8L16 9.5" /></>),
  designs: (<><path d="M4 4v16h16z" /><path d="M8 12v4h4" /></>),
  featured: (<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />),
  ongoing: (<><path d="M3 21h18" /><path d="M6 21V8l12-4v4" /><path d="M6 8h12" /><path d="M14 8v6" /><rect x="12.5" y="14" width="3" height="3" rx=".5" /></>),
  compare: (<><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M12 4v16" /></>),
  story: (<><path d="M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z" /><path d="M12 6v14" /></>),
  festival: (<><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="m6 6 2 2M16 16l2 2M18 6l-2 2M8 16l-2 2" /></>),
  settings: (<><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></>),
  shield: (<><path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></>),
};

const Icon = ({ name }: { name: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {ICONS[name]}
  </svg>
);

const navigation = [
  { label: "Overview", to: "/admin/dashboard", icon: "overview" },
  { label: "Projects", to: "/admin/projects", icon: "projects" },
  { label: "Blog Management", to: "/admin/blogs", icon: "blog" },
  { label: "Services", to: "/admin/services", icon: "services" },
  { label: "Testimonials", to: "/admin/testimonials", icon: "testimonials" },
  { label: "Inquiries", to: "/admin/inquiries", icon: "inquiries" },
  { label: "Team", to: "/admin/team", icon: "team" },
  { label: "Website Content", to: "/admin/website-content", icon: "website" },
  { label: "Completed Projects", to: "/admin/completed-projects", icon: "completed", group: "PORTFOLIO EXPANSION" },
  { label: "Architectural Designs", to: "/admin/architectural-designs", icon: "designs" },
  { label: "Featured Designs", to: "/admin/featured-designs", icon: "featured" },
  { label: "Under Construction", to: "/admin/ongoing-construction", icon: "ongoing" },
  { label: "Design vs Reality", to: "/admin/design-reality", icon: "compare" },
  { label: "Company Story", to: "/admin/company-story", icon: "story" },
  { label: "Festival Manager", to: "/admin/festival-manager", icon: "festival", group: "MARKETING & CAMPAIGNS" },
  { label: "Settings", to: "/admin/settings", icon: "settings" },
];

interface AdminSidebarProps {
  open: boolean;
  collapsed: boolean;
  onClose: () => void;
}

export default function AdminSidebar({ open, collapsed, onClose }: AdminSidebarProps) {
  const [tip, setTip] = useState<{ label: string; top: number } | null>(null);

  useEffect(() => setTip(null), [collapsed]);

  const showTip = (label: string, element: HTMLElement) => {
    if (!collapsed || window.innerWidth <= 900) return;
    const rect = element.getBoundingClientRect();
    setTip({ label, top: rect.top + rect.height / 2 });
  };

  return (
    <>
      {open && <button className="admin-sidebar-backdrop" onClick={onClose} aria-label="Close navigation" />}
      <motion.aside
        className={`admin-sidebar as ${open ? "is-open" : ""} ${collapsed ? "is-collapsed" : ""}`}
        animate={{ width: collapsed ? 84 : 264 }}
        transition={{ duration: 0.22 }}
      >
        <div className="as-brand">
          <span className="as-logo">
            <img src={logo} alt="Aadharshila" />
          </span>
          <span className="as-brand-copy as-fade">
            <strong>AADHARSHILA</strong>
            <small>ADMIN CONSOLE</small>
          </span>
        </div>

        <div className="as-status" title="Connected">
          <i />
          <span className="as-fade">Connected</span>
        </div>

        <nav className="as-nav" aria-label="Admin navigation">
          {navigation.map((item) => (
            <Fragment key={item.to}>
              {item.group && (
                <div className="as-group">
                  <span>{item.group}</span>
                </div>
              )}
              <NavLink
                to={item.to}
                onClick={onClose}
                aria-label={item.label}
                className={({ isActive }) => (isActive ? "active" : "")}
                onMouseEnter={(event) => showTip(item.label, event.currentTarget)}
                onFocus={(event) => showTip(item.label, event.currentTarget)}
                onMouseLeave={() => setTip(null)}
                onBlur={() => setTip(null)}
              >
                {({ isActive }) => (
                  <>
                    {isActive && <motion.i layoutId="as-active" className="as-active" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
                    <span className="as-icon">
                      <Icon name={item.icon} />
                    </span>
                    <span className="as-label as-fade">{item.label}</span>
                  </>
                )}
              </NavLink>
            </Fragment>
          ))}
        </nav>

        <div className="as-foot">
          <span className="as-foot-icon">
            <Icon name="shield" />
          </span>
          <span className="as-fade">
            <strong>Aadharshila</strong>
            <small>Admin workspace</small>
          </span>
        </div>

        {tip && (
          <div className="as-tip" style={{ top: tip.top }} role="tooltip">
            {tip.label}
          </div>
        )}
      </motion.aside>
    </>
  );
}
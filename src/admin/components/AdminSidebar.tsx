import { motion } from "framer-motion";
import { NavLink } from "react-router";
import type { AdminNavItem } from "../types/admin.types";
import logo from "../../assets/images/logo.png";

const navigation: AdminNavItem[] = [
  { label: "Overview", to: "/admin/dashboard", icon: "OV" },
  { label: "Projects", to: "/admin/projects", icon: "PR" },
  { label: "Blog Management", to: "/admin/blogs", icon: "BL" },
  { label: "Services", to: "/admin/services", icon: "SV" },
  { label: "Testimonials", to: "/admin/testimonials", icon: "TE" },
  { label: "Inquiries", to: "/admin/inquiries", icon: "IN" },
  { label: "Team", to: "/admin/team", icon: "TM" },
  { label: "Website Content", to: "/admin/website-content", icon: "WC" },
  { label: "Completed Projects", to: "/admin/completed-projects", icon: "CP" },
  { label: "Architectural Designs", to: "/admin/architectural-designs", icon: "AD" },
  { label: "Featured Designs", to: "/admin/featured-designs", icon: "FD" },
  { label: "Under Construction", to: "/admin/ongoing-construction", icon: "UC" },
  { label: "Design vs Reality", to: "/admin/design-reality", icon: "DR" },
  { label: "Company Story", to: "/admin/company-story", icon: "CS" },
  { label: "Festival Manager", to: "/admin/festival-manager", icon: "FM" },
  { label: "Settings", to: "/admin/settings", icon: "ST" },
];

interface AdminSidebarProps {
  open: boolean;
  collapsed: boolean;
  onClose: () => void;
}

export default function AdminSidebar({ open, collapsed, onClose }: AdminSidebarProps) {
  return (
    <>
      {open && <button className="admin-sidebar-backdrop" onClick={onClose} aria-label="Close navigation" />}
      <motion.aside
        className={`admin-sidebar ${open ? "is-open" : ""} ${collapsed ? "is-collapsed" : ""}`}
        animate={{ width: collapsed ? 84 : 264 }}
        transition={{ duration: 0.22 }}
      >
        <div className="admin-brand">
          <span className="admin-brand-mark">
  <img src={logo} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
</span>
          <span className="admin-brand-copy">
            <strong>AADHARSHILA</strong>
            <small>ADMIN CONSOLE</small>
          </span>
        </div>
        <div className="admin-environment">
          <i />
          <span>Connected to AADHARSHILA</span>
        </div>
        <nav aria-label="Admin navigation">
          {navigation.map((item) => (
            <span className="admin-nav-entry" key={item.to}>
              {item.to === "/admin/festival-manager" && (
                <small className="admin-nav-group admin-nav-label">MARKETING & CAMPAIGNS</small>
              )}
              {item.to === "/admin/completed-projects" && (
                <small className="admin-nav-group admin-nav-label">PORTFOLIO EXPANSION</small>
              )}
              <NavLink
                to={item.to}
                onClick={onClose}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                <span className="admin-nav-icon">{item.icon}</span>
                <span className="admin-nav-label">{item.label}</span>
              </NavLink>
            </span>
          ))}
        </nav>
        <div className="admin-sidebar-foot">
          <span className="admin-nav-icon">WS</span>
          <span className="admin-nav-label">
            <strong>Aadharshila</strong>
            <small>Aadharshila</small>
          </span>
        </div>
      </motion.aside>
    </>
  );
}

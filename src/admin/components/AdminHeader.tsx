import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCompanySettingsData } from "../../hooks/useCmsData";
import { useInquiries } from "../../hooks/useInquiries";
import { useAdminAuth } from "../hooks/useAdminAuth";

interface AdminHeaderProps {
  onMenuClick: () => void;
  onCollapseClick: () => void;
}

export default function AdminHeader({ onMenuClick, onCollapseClick }: AdminHeaderProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAdminAuth();
 const { inquiries } = useInquiries();
  const [settings] = useCompanySettingsData();

  const newInquiriesCount = inquiries.filter((item) => item.status === "New").length;
  const adminName = settings.adminName || "Demo Admin";
  const initials = adminName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button className="admin-mobile-menu" onClick={onMenuClick} aria-label="Open admin menu">
          <span />
          <span />
          <span />
        </button>
        <button className="admin-collapse" onClick={onCollapseClick} aria-label="Collapse sidebar">
          ←
        </button>
        <label className="admin-search">
          <span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search the workspace" aria-label="Search workspace" />
          <kbd>⌘ K</kbd>
        </label>
      </div>
      <div className="admin-header-actions">
        <Link to="/" className="admin-view-site">
          View website ↗
        </Link>
        <button
          className="admin-notification"
          aria-label={`${newInquiriesCount} new inquiries`}
          onClick={() => navigate("/admin/inquiries")}
        >
          <span>{newInquiriesCount}</span>
          N
        </button>
        <div className="admin-profile">
          <button onClick={() => setProfileOpen((value) => !value)} aria-expanded={profileOpen}>
            <span className="admin-avatar">{initials || "AD"}</span>
            <span className="admin-profile-copy">
              <strong>{adminName}</strong>
              <small>Administrator</small>
            </span>
            <span>⌄</span>
          </button>
          {profileOpen && (
            <div className="admin-profile-menu">
              <Link to="/admin/settings" onClick={() => setProfileOpen(false)}>
                Profile settings
              </Link>
              <button onClick={handleLogout}>Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCompanySettingsData } from "../../hooks/useCmsData";
import { useInquiries } from "../../hooks/useInquiries";
import { useAdminAuth } from "../hooks/useAdminAuth";
import { ADMIN_LOGIN_PATH } from "../../config/adminPaths";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface AdminHeaderProps {
  onMenuClick: () => void;
  onCollapseClick: () => void;
}

const PAGES = [
  { label: "Dashboard", path: "/admin/dashboard", keys: "home overview" },
  { label: "Inquiries", path: "/admin/inquiries", keys: "contact leads messages customers" },
  { label: "Projects", path: "/admin/projects", keys: "portfolio work" },
  { label: "Blogs", path: "/admin/blogs", keys: "posts articles news" },
  { label: "Services", path: "/admin/services", keys: "offer" },
  { label: "Testimonials", path: "/admin/testimonials", keys: "reviews clients feedback" },
  { label: "Team", path: "/admin/team", keys: "staff people employees" },
  { label: "Website content", path: "/admin/website-content", keys: "homepage hero text contact map" },
  { label: "Completed projects", path: "/admin/completed-projects", keys: "construction finished" },
  { label: "Ongoing construction", path: "/admin/ongoing-construction", keys: "progress sites" },
  { label: "Architectural designs", path: "/admin/architectural-designs", keys: "plans drawings" },
  { label: "Featured designs", path: "/admin/featured-designs", keys: "highlight" },
  { label: "Design vs reality", path: "/admin/design-reality", keys: "comparison slider" },
  { label: "Company story", path: "/admin/company-story", keys: "about history" },
  { label: "Festival manager", path: "/admin/festival-manager", keys: "banner dashain tihar greeting" },
  { label: "Settings", path: "/admin/settings", keys: "password security social achievements seo" },
];

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const SearchIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" {...icon}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
const BellIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" {...icon}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" /><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" /></svg>
);
const PanelIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...icon}><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" /></svg>
);
const GlobeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...icon}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
);
const ChevronIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...icon}><path d="m6 9 6 6 6-6" /></svg>
);
const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...icon}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
);
const LogoutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" {...icon}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></svg>
);

const popup = {
  initial: { opacity: 0, y: -8, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6, scale: 0.98 },
  transition: { duration: 0.18, ease: "easeOut" as const },
};

const EMPTY_NOTES = { seen: [] as string[], read: [] as string[] };
export default function AdminHeader({ onMenuClick, onCollapseClick }: AdminHeaderProps) {
  const [menu, setMenu] = useState<"bell" | "profile" | null>(null);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const { logout } = useAdminAuth();
  const { inquiries } = useInquiries();
  const [settings] = useCompanySettingsData();
  const searchRef = useRef<HTMLInputElement>(null);
  const searchBox = useRef<HTMLDivElement>(null);
  const actions = useRef<HTMLDivElement>(null);

    const [notes, setNotes] = useLocalStorage("aadharshila-admin-notifications", EMPTY_NOTES);
  const readSet = new Set(notes.read);
  const seenSet = new Set(notes.seen);
  const latest = inquiries.slice(0, 6);
  const unreadCount = inquiries.filter((item) => !readSet.has(item.id)).length;
  const badgeCount = inquiries.filter((item) => !seenSet.has(item.id)).length;

  const saveNotes = (next: { seen: string[]; read: string[] }) => {
    const existing = new Set(inquiries.map((item) => item.id));
    setNotes({
      seen: next.seen.filter((id) => existing.has(id)),
      read: next.read.filter((id) => existing.has(id)),
    });
  };

  const toggleBell = () => {
    const opening = menu !== "bell";
    setMenu(opening ? "bell" : null);
    // opening the bell clears the red number
    if (opening && badgeCount > 0) saveNotes({ ...notes, seen: inquiries.map((item) => item.id) });
  };

  const markRead = (ids: string[]) =>
    saveNotes({
      seen: [...new Set([...notes.seen, ...ids])],
      read: [...new Set([...notes.read, ...ids])],
    });
  const adminName = settings.adminName || "Admin";
  const initials = adminName.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const isMac = typeof navigator !== "undefined" && /Mac/i.test(navigator.platform);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PAGES.slice(0, 6);
    return PAGES.filter((page) => `${page.label} ${page.keys}`.toLowerCase().includes(q)).slice(0, 7);
  }, [query]);

  // Ctrl/Cmd + K focuses the search
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Click outside closes popups
  useEffect(() => {
    const onDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!actions.current?.contains(target)) setMenu(null);
      if (!searchBox.current?.contains(target)) setSearchOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const go = (path: string) => {
    setQuery("");
    setSearchOpen(false);
    setMenu(null);
    searchRef.current?.blur();
    navigate(path);
  };

  const onSearchKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((value) => Math.min(value + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((value) => Math.max(value - 1, 0));
    } else if (event.key === "Enter" && results[active]) {
      go(results[active].path);
    } else if (event.key === "Escape") {
      setSearchOpen(false);
      searchRef.current?.blur();
    }
  };

   const handleLogout = () => {
    logout();
    navigate(ADMIN_LOGIN_PATH);
  };

  return (
    <header className="admin-header ah">
      <div className="ah-left">
        <button className="admin-mobile-menu" onClick={onMenuClick} aria-label="Open admin menu">
          <span />
          <span />
          <span />
        </button>
        <button className="admin-collapse ah-collapse" onClick={onCollapseClick} aria-label="Collapse sidebar">
          <PanelIcon />
        </button>

        <div className="ah-search" ref={searchBox}>
          <SearchIcon />
          <input
            ref={searchRef}
            type="search"
            placeholder="Search or jump to a page…"
            aria-label="Search workspace"
            value={query}
            onFocus={() => setSearchOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
              setSearchOpen(true);
            }}
            onKeyDown={onSearchKey}
          />
          <kbd>{isMac ? "⌘ K" : "Ctrl K"}</kbd>

          <AnimatePresence>
            {searchOpen && (
              <motion.div className="ah-pop ah-results" {...popup}>
                <span className="ah-pop-title">{query.trim() ? "Pages" : "Quick links"}</span>
                {results.length === 0 && <p className="ah-empty">No pages match “{query}”.</p>}
                {results.map((page, index) => (
                  <button
                    key={page.path}
                    className={index === active ? "active" : ""}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => go(page.path)}
                  >
                    {page.label}
                    <small>↵</small>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="ah-actions" ref={actions}>
        <Link to="/" className="ah-site" target="_blank" rel="noreferrer">
          <GlobeIcon />
          <span>View website</span>
        </Link>

               <div className="ah-anchor">
          <button
            className={`ah-bell${badgeCount > 0 ? " ring" : ""}`}
            aria-label={`${badgeCount} new notifications`}
            aria-expanded={menu === "bell"}
            onClick={toggleBell}
          >
            <BellIcon />
            {badgeCount > 0 && <span className="ah-badge">{badgeCount > 9 ? "9+" : badgeCount}</span>}
          </button>

          <AnimatePresence>
            {menu === "bell" && (
              <motion.div className="ah-pop ah-notes" {...popup}>
                <div className="ah-pop-head">
                  <strong>Notifications</strong>
                  {unreadCount > 0 ? (
                    <button type="button" className="ah-markall" onClick={() => markRead(inquiries.map((item) => item.id))}>
                      Mark all as read
                    </button>
                  ) : (
                    <span>All read</span>
                  )}
                </div>

                {latest.length === 0 ? (
                  <p className="ah-empty">No inquiries yet.</p>
                ) : (
                  latest.map((item) => {
                    const unread = !readSet.has(item.id);
                    return (
                      <button
                        key={item.id}
                        className={unread ? "unread" : ""}
                        onClick={() => {
                          markRead([item.id]);
                          go("/admin/inquiries");
                        }}
                      >
                        <i>{item.customerName.charAt(0)}</i>
                        <span>
                          <b>{item.customerName}</b>
                          <small>
                            {item.service} · {item.submittedAt}
                          </small>
                        </span>
                        {unread && <em aria-label="Unread" />}
                      </button>
                    );
                  })
                )}

                <button className="ah-all" onClick={() => go("/admin/inquiries")}>
                  View all inquiries →
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="ah-anchor">
          <button
            className="ah-profile"
            onClick={() => setMenu(menu === "profile" ? null : "profile")}
            aria-expanded={menu === "profile"}
          >
            <span className="ah-avatar">
  {settings.adminPhoto ? <img src={settings.adminPhoto} alt="" /> : initials || "AD"}
</span>
            <span className="ah-profile-copy">
              <strong>{adminName}</strong>
              <small>Administrator</small>
            </span>
            <span className={`ah-chevron${menu === "profile" ? " open" : ""}`}>
              <ChevronIcon />
            </span>
          </button>

          <AnimatePresence>
            {menu === "profile" && (
              <motion.div className="ah-pop ah-menu" {...popup}>
                <button onClick={() => go("/admin/settings")}>
                  <UserIcon /> Profile settings
                </button>
                <button className="danger" onClick={handleLogout}>
                  <LogoutIcon /> Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}